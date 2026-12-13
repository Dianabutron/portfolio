# 04 — Backlog y medición

> Independent product exercise. Built with public and synthetic data; not affiliated with any employer.

*Caso: Diagnóstico de CX de banca digital con clasificación por LLM*

El ranking y la línea base vienen de [`results/backlog.csv`](../../results/backlog.csv) y [`results/baseline.csv`](../../results/baseline.csv). Las épicas y metas de abajo son **propuestas** para un equipo de producto, no resultados.

---

## 1. Ranking por impacto

```
impacto = reseñas negativas del tema × su severidad promedio
```

| Puesto | Tema | Reseñas negativas | Severidad promedio | Proporción del impacto total | Entre los 3 primeros problemas en los bancos |
|---|---|---|---|---|---|
| 1 | Estabilidad y velocidad | 252 | 2,58 | 37,3% | A, B, C, D, E |
| 2 | Actualizaciones y compatibilidad | 160 | 2,39 | 21,9% | A, B, C, E |
| 3 | Pagos QR | 56 | 2,52 | 8,1% | D |
| 4 | Ingreso y acceso | 52 | 2,65 | 7,9% | C, E |
| 5 | Otros servicios | 44 | 2,32 | 5,9% | D |
| 6 | Transferencias | 37 | 2,73 | 5,8% | — |
| 7 | Registro y dispositivo | 31 | 2,81 | 5,0% | A |

*Fuente: `results/backlog.csv`.*

Los dos primeros temas concentran el 59,2% del impacto (*derivado*: 37,3% + 21,9%). El orden es un punto de partida para conversar el backlog: no sabe cuánto cuesta cada arreglo.

## 2. Épicas propuestas

Lo que los clientes describen, con sus palabras, convertido en trabajo que un equipo puede asumir.

| # | Épica | Qué describen las reseñas | Primeros pasos (propuesta) |
|---|---|---|---|
| 1 | **Una app que abre y se mantiene en pie** | Pantalla de carga infinita, falsos errores de "sin conexión a internet" (a menudo solo con Wi-Fi), congelamientos al ingresar, servicio caído de noche y en feriados | Medir el tiempo de inicio y las sesiones sin cierres por versión; mostrar un aviso claro durante las caídas planificadas; resolver primero el error de ingreso con Wi-Fi, que tiene una firma clara |
| 2 | **Actualizaciones que nunca dejan afuera al cliente** | Actualización obligatoria antes de ingresar mientras la tienda todavía no la muestra; versiones nuevas que dejan fuera celulares antiguos sin aviso | Lanzamientos escalonados; mantener la versión anterior funcionando durante un periodo de gracia; anunciar las versiones mínimas de sistema antes del lanzamiento, no después |
| 3 | **Pagos QR que terminan** | Se quitó el escaneo desde la galería; pagos que quedan "pendientes"; el código de un solo uso que confirma el pago QR llega tarde o nunca | Devolver el escaneo desde la galería; mostrar el comprobante en la pantalla de confirmación; monitorear el tiempo hasta recibir el código del pago |
| 4 | **Volver a entrar sin ir a una agencia** | Usuarios bloqueados tras un solo intento fallido; ingreso biométrico roto tras una actualización; recuperación que pide una tarjeta que el cliente no tiene | Desbloqueo autoservicio con verificación de identidad; conservar la biometría registrada entre actualizaciones |
| 5 | **Responder las reseñas** | El 42,4% de las reseñas negativas de Google Play recibe respuesta (`results/overview.csv`) | Responder cada reseña negativa que nombra un problema, con la solución o el estado |

## 3. Línea base

Medida en los últimos tres meses completos, **julio a septiembre de 2026 (739 reseñas)**, agregando los cinco bancos.

| Métrica | Línea base |
|---|---|
| Estrellas promedio | 3,48 |
| Reseñas negativas | 39,1% |
| Reseñas negativas sobre Estabilidad y velocidad (% de todas las reseñas) | 13,3% |
| Reseñas negativas sobre Actualizaciones y compatibilidad | 6,6% |
| Reseñas negativas sobre Ingreso y acceso | 4,2% |
| Reseñas negativas sobre Pagos QR | 3,2% |
| Reseñas negativas sobre Otros servicios | 2,0% |

*Fuente: `results/baseline.csv`.*

El equipo de producto de un banco calcularía la misma tabla solo para su app: las cifras agregadas mezclan cinco productos.

## 4. Cómo medir el avance (propuesta)

- **Repetir cada mes.** Recolectar, limpiar, clasificar y analizar; el costo de la clasificación está en [02-method.md](../02-method.md), sección 4.
- **Leer un trimestre, no un mes.** Comparar cada nueva ventana de tres meses con la línea base.
- **Metas por épica, como cambios relativos.** Por ejemplo: reducir a la mitad la proporción de reseñas negativas sobre Actualizaciones y compatibilidad dentro de dos trimestres después de adoptar lanzamientos escalonados. Una meta es una hipótesis sobre la épica; si la proporción no se mueve, la épica no atacó lo que siente el cliente.
- **Combinar con datos internos.** Las reseñas muestran lo que el cliente nota. La tasa de cierres, los tiempos de inicio y los tickets de soporte muestran con qué frecuencia pasa. Una baja en las reseñas sin una baja en los cierres es ruido.
