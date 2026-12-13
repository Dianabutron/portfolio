# 02 — Usuarios: para quién es la billetera

> Independent product exercise. Built with public and synthetic data; not affiliated with any employer.

*Caso: Una billetera móvil challenger para Bolivia*

**Estado: hipótesis.** Estos segmentos salen de los datos de mercado de `01-market.md`, no de una investigación. Cada uno termina con cómo ponerlo a prueba. Ninguno debe presentarse como hallazgo hasta que se valide.

**Decisión: el MVP atiende a los segmentos A y B.** El segmento C se consideró y quedó para una versión posterior (ver el final de este documento).

La pregunta de diseño a la que responden:

> ¿Cómo podría una billetera móvil nueva convertirse en el lugar donde la gente guarda y mueve montos más grandes (sueldo y cuentas del hogar) sin perder la rapidez que le ganó los pagos pequeños?

Por eso cada segmento se define por una sola cosa: **el movimiento de dinero más grande que hoy hace fuera de la billetera, y por qué.**

---

## Segmento A — El usuario cotidiano de QR

**Quién:** urbano, de 18 a 34 años, ya paga con QR varias veces por semana. Tiene una cuenta bancaria y una billetera, muchas veces del mismo banco.

**Tarea (job to be done):** *Cuando me pagan, quiero mi dinero donde lo gasto, para no tener que pensar en moverlo.*

**Hoy:** el sueldo cae en una cuenta bancaria. Pasa montos pequeños a la billetera, o paga con QR directo desde la app del banco. El ahorro, el alquiler y las transferencias grandes se quedan en el banco.

**Por qué los montos grandes no van a la billetera (hipótesis):**
- La billetera se siente como "plata para gastar", no como "mi plata"
- Límites poco claros, o demasiado bajos para pagar el alquiler
- No hay protección visible ni forma de recuperar una transferencia equivocada

**Qué lo cambiaría:** depósito del sueldo directo en la billetera; bolsillos de ahorro separados del dinero para gastar; límites visibles y un proceso claro de reclamo.

**Para validar:** preguntar a 5 usuarios dónde cae su sueldo y qué hacen con él en las primeras 48 horas. Buscar el momento en que el dinero pasa del banco a la billetera, y por qué.

---

## Segmento B — Quien gestiona las cuentas del hogar

**Quién:** de 30 a 55 años, maneja los pagos de un hogar: servicios básicos, teléfono e internet, pensiones escolares, transferencias a la familia. Muchas veces paga por más de una persona.

**Tarea (job to be done):** *Cuando vencen las cuentas, quiero pagarlas todas en un solo lugar y saber que no se me pasó ninguna.*

**Hoy:** paga por varios canales: app del banco, efectivo en agencias, la app de cada proveedor. Lleva la cuenta de memoria o en papel.

**Por qué los montos grandes no van a la billetera (hipótesis):**
- No todos los proveedores están disponibles en una sola billetera
- No hay calendario ni recordatorio de lo que vence
- Pagar por otros (padres, hijos) no está pensado en el producto

**Qué lo cambiaría:** todas las cuentas recurrentes en un solo lugar, con recordatorios e historial; pagos a nombre de otros miembros del hogar.

**Para validar:** pedir a 5 personas que gestionan su hogar que listen cada cuenta que pagaron el mes pasado y dónde pagaron cada una. Contar los canales.

---

## Segmento C — El micro-comerciante *(fuera del alcance del MVP)*

**Quién:** pequeño vendedor: tienda de barrio, puesto de mercado, venta de comida, repartidor. Recibe muchos pagos QR al día, en su mayoría pequeños.

**Tarea (job to be done):** *Cuando vendo, quiero que el dinero esté listo para pagar a mis proveedores, sin ir al banco.*

**Hoy:** recibe QR en una billetera o cuenta, y luego retira efectivo o transfiere al banco para pagar a sus proveedores, muchas veces en efectivo. El dinero solo está en la billetera entre la venta y el retiro.

**Por qué los montos grandes no van a la billetera (hipótesis):**
- Los proveedores quieren efectivo o transferencia bancaria
- No hay una vista clara de lo vendido en el día frente a lo disponible
- Miedo a tener todo el dinero del negocio en una app del teléfono

**Qué lo cambiaría:** pagos a proveedores desde la billetera; un resumen diario de ventas; un saldo separado para el negocio.

**Para validar:** pedir a 3 comerciantes que repasen el dinero de ayer: qué entró, por qué canal y a dónde fue después.

---

## Por qué A y B, y no C

| | A — Usuario de QR | B — Gestor del hogar | C — Micro-comerciante |
|---|---|---|---|
| Movimiento grande hoy | Sueldo, alquiler, ahorro | Cuentas mensuales, transferencias a la familia | Pagos a proveedores, ventas |
| Dónde ocurre hoy | Banco | Varios canales | Efectivo y banco |
| Tamaño | El más grande | Grande | Grande, fragmentado |
| Qué debe construir la billetera | Depósito de sueldo, ahorro, señales de confianza | Red de proveedores, recordatorios, pagar por otros | Herramientas para comercios, red de proveedores, saldo de negocio |
| En el MVP | Sí | Sí | No |

**A y B juntos** porque muchas veces son la misma persona en distintos momentos: el sueldo que llega (A) es el dinero que paga las cuentas del hogar (B). Atender a los dos cierra el ciclo: el dinero entra y sale sin dejar la billetera. Atender solo a uno deja la otra mitad del ciclo en el banco.

**C queda afuera** porque necesita otro producto (herramientas para comercios y una red de proveedores) que no reutiliza lo que requieren A y B. Es candidato para una versión posterior, cuando la billetera ya guarde saldos.

**Lo que cuesta esta decisión:** dos segmentos significan más operaciones compitiendo por el MVP. La priorización de `04-prioritization.md` tiene que mostrar qué operaciones de A y B importan más, no solo listar todo lo que ambos querrían.
