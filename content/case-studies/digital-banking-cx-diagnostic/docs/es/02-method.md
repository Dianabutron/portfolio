# 02 — Método: datos, taxonomía y clasificación

> Independent product exercise. Built with public and synthetic data; not affiliated with any employer.

*Caso: Diagnóstico de CX de banca digital con clasificación por LLM*

Cada paso es un script en [`scripts/`](../../scripts/). Corridos en orden, reconstruyen todas las cifras del caso.

---

## 1. Recolección y limpieza

| Paso | Script | Qué hace |
|---|---|---|
| Recolectar | `collect.py` | Descarga todas las reseñas en español de Google Play para Bolivia desde el 1 de diciembre de 2025, y el feed público de reseñas de App Store para Bolivia (las últimas 500 por app) |
| Limpiar | `clean.py` | Quita nombres de quienes escriben e ids de las tiendas; reemplaza nombres de bancos, apps, productos y billeteras por `[banco]` (el banco reseñado) u `[otra entidad]` (cualquier otro); quita correos, enlaces, números largos y nombres de personas; elimina duplicados exactos; conserva diez meses completos, del 1 de diciembre de 2025 al 30 de septiembre de 2026 |

Los ids de las cinco apps están en un archivo local que no se publica (`config/apps.local.json`; el formato está en `config/apps.example.json`), así que el dataset no permite identificar a ningún banco.

Después de la limpieza: **2.193 reseñas**, publicadas en [`data/reviews.csv`](../../data/reviews.csv).

| Banco | Reseñas |
|---|---|
| A | 840 |
| B | 445 |
| C | 313 |
| D | 315 |
| E | 280 |

## 2. Taxonomía

Cada reseña recibe cuatro etiquetas. Las definiciones están en [`scripts/taxonomy.py`](../../scripts/taxonomy.py) y las comparten el prompt del LLM y el análisis.

**Tema: uno por reseña, el problema principal.** Si una reseña menciona varios, gana el que más daño le hace al cliente.

| Tema | Abarca |
|---|---|
| `access_login` | Contraseña o PIN, ingreso biométrico, usuario bloqueado, códigos de un solo uso |
| `enrollment_device` | Registro, activación de la app, vincular o cambiar el celular, verificación de identidad, abrir una cuenta en línea |
| `stability_performance` | Se cierra, no abre, se congela, lentitud, errores genéricos, sistema caído |
| `updates_compatibility` | Falla después de una actualización, celular o sistema no compatible, bloqueos por "dispositivo inseguro", actualizaciones obligatorias |
| `transfers` | Transferencias fallidas, pendientes o lentas, límites, contactos guardados |
| `qr_payments` | Generar, escanear, pagos QR que fallan o llegan tarde |
| `cards_fx` | Bloqueo o habilitación de tarjetas, compras en línea y en el exterior, compra o envío de dólares |
| `other_services` | Pago de servicios, recargas, créditos, extractos, ahorro |
| `customer_support` | Call center, chat, tener que ir a una agencia, falta de respuesta |
| `usability` | Navegación, pantallas confusas, información faltante, diseño |
| `security_fraud` | Fraude, movimientos no autorizados, la app se siente insegura |
| `general_praise` / `general_complaint` | Positiva o negativa sin un tema específico |

**Sentimiento:** positivo, neutral o negativo.

**Severidad (impacto en el cliente):**

| Nivel | Significado |
|---|---|
| 0 | No describe ningún problema |
| 1 | Baja: molestia o sugerencia; la tarea igual se completa |
| 2 | Media: la tarea se demora o necesita un rodeo |
| 3 | Alta: no puede entrar, usar la app o completar una operación con dinero |
| 4 | Crítica: dinero perdido, desaparecido o retenido, o fraude |

**Pide función:** verdadero cuando la reseña pide algo que la app todavía no ofrece.

## 3. Clasificación con LLM, sin etiquetado manual

El objetivo es un proceso que un equipo pueda repetir cada mes sin que nadie lea reseñas a mano, así que ninguna reseña se etiqueta manualmente.

**El camino de producción es `classify.py`.** Envía las reseñas a la API de Claude en grupos de 25. Un esquema JSON obliga a que la respuesta use exactamente los valores de la taxonomía (salidas estructuradas), así que toda etiqueta es válida por construcción. La corrida completa usa la Message Batches API, a mitad del precio estándar. El prompt le da al modelo la taxonomía, le avisa que los nombres de bancos están ocultos y le dice que el texto manda sobre las estrellas: una reseña de cinco estrellas que describe una falla sigue tratando de esa falla.

**Cómo se hicieron las etiquetas de este repositorio.** Para que el ejercicio fuera gratis, las 2.193 etiquetas de [`data/labels_llm.csv`](../../data/labels_llm.csv) las produjo Claude dentro de una sesión de trabajo de Claude Code, con la misma taxonomía, las mismas reglas y el mismo formato de salida que `classify.py`, en lugar de llamadas pagadas a la API. Se leyeron todas las reseñas. Las que solo tenían un elogio genérico ("excelente app") recibieron la etiqueta por defecto `general_praise`, positiva, severidad 0; el resto se etiquetó una por una. Una pasada final listó cada reseña de 1–2 estrellas que seguía como elogio y corrigió la única que era una queja. Correr `classify.py` con una clave de API reemplaza el archivo por etiquetas de la API en el mismo formato; todo lo que sigue funciona igual.

## 4. Cuánto cuesta repetirlo

`estimate_cost.py` arma las mismas solicitudes de 25 reseñas que `classify.py`, mide su tamaño y aplica precios de lista. Es una estimación, y sus supuestos están escritos al inicio del script (unos 3,5 caracteres por token en español, unos 35 tokens de salida por etiqueta, un poco de razonamiento por solicitud, sin descuento por caché).

| Modelo | Solicitudes | Costo estimado, Batches API | Costo estimado, estándar |
|---|---|---|---|
| Claude Opus 5.5 | 88 | $1,40 | $2,81 |
| Claude Sonnet 5.5 | 88 | $0,70 | $1,40 |
| Claude Haiku 5.5 | 88 | $0,04 | $0,09 |

*Fuente: [`results/cost_estimate.csv`](../../results/cost_estimate.csv); precios de lista a diciembre de 2026.*

Elegir modelo es un equilibrio entre costo y criterio. Tema y sentimiento se parecen a buscar palabras clave; la severidad exige criterio (¿el dinero está retenido o solo atrasado?). Un equipo etiquetaría una vez con el modelo más fuerte, repetiría el mismo mes con uno más barato y se quedaría con el barato solo si el orden del backlog no cambia.

## 5. De etiquetas a backlog

`analyze.py` ordena los temas con problemas por un **puntaje de impacto**:

```
impacto = reseñas negativas del tema × su severidad promedio
```

La frecuencia sola favorecería las molestias comunes; la severidad sola, los desastres raros. El producto de ambas las pone en una misma escala. Es un orden inicial para conversar el backlog, no un caso de negocio: no sabe cuánto cuesta cada arreglo.

## 6. Límites

| Límite | Efecto | Qué lo resolvería |
|---|---|---|
| Sin revisión manual de las etiquetas | No hay una precisión medida; algunas etiquetas son decisiones de criterio, sobre todo entre `stability_performance` y `updates_compatibility`, y entre severidad 2 y 3 | Etiquetar a mano una vez una pequeña muestra aleatoria, o comparar dos modelos sobre el mismo mes |
| Quienes escriben reseñas se autoseleccionan | Las proporciones describen quejas, no a toda la base de clientes | Combinar con encuestas dentro de la app o tickets de soporte |
| El feed de App Store solo devuelve las últimas 500 reseñas por app | iOS está subrepresentado (184 de 2.193) | Usar una exportación de App Store Connect para la app propia |
| Un tema por reseña | No se cuentan los problemas secundarios | Permitir varios temas por reseña |
| Los volúmenes por banco difieren (A tiene 3× las reseñas de E) | Las proporciones agregadas se inclinan hacia el banco A | Los resultados por banco se reportan por separado |
