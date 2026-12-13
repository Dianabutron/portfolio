# 01 — Mercado: billeteras móviles en Bolivia

*Caso: Una billetera móvil challenger para Bolivia*

> Independent product exercise. Built with public and synthetic data; not affiliated with any employer.

**La oportunidad en una línea:** las billeteras móviles ya mueven cerca de 4 de cada 10 pagos minoristas en Bolivia, pero menos del 8% del dinero. Ganaron el pago pequeño de todos los días, no el lugar donde la gente guarda su plata. Esa brecha es para lo que está diseñada esta billetera.

Todas las cifras vienen del Banco Central de Bolivia (BCB). Las marcadas como *derivadas* son cálculos propios sobre cifras del BCB. Las fuentes están al final.

---

## 1. El mercado crece a tasas de tres dígitos

| Billetera móvil | 2022 | 2023 | 2024 | 2025 |
|---|---|---|---|---|
| Valor de las operaciones (millones de BOB) | 4.519 | 12.349 | 27.501 | 71.980 |
| Número de operaciones (millones) | 62,4 | 105,4 | 337,6 | 691,3 |

- El valor se multiplicó por **16 en tres años**: una tasa de crecimiento anual compuesta de alrededor de **152%** *(derivada)*.
- Las operaciones se multiplicaron por **11** en el mismo periodo, cerca de **123%** al año *(derivada)*.
- Las billeteras emitidas llegaron a **6,7 millones en 2025**, frente a 4,4 millones en 2024, y **+319% en cinco años**.
- La tendencia siguió en 2026: el valor de las operaciones llegó a **BOB 58.181 millones a junio de 2026, +110%** interanual.

![Valor de las operaciones con billetera móvil, 2022–2025](../../charts/es/01-wallet-value.svg)

## 2. Las tarjetas pierden terreno mientras las transferencias digitales se aceleran

| Operaciones (millones) | 2022 | 2025 | Cambio |
|---|---|---|---|
| Transferencias electrónicas (OETF) | 141,1 | 1.036,4 | +634% *(derivado)* |
| Billetera móvil | 62,4 | 691,3 | +1.007% *(derivado)* |
| Tarjetas electrónicas | 83,3 | 76,6 | −8% *(derivado)* |

- Las operaciones con tarjeta **cayeron 23% solo en 2025**.
- Los pagos QR instantáneos procesaron **892 millones de operaciones en 2025 (+131%)**, unas 28 por segundo, y ya son el **86% de todas las transferencias electrónicas**.
- El QR es interoperable por regulación, así que una billetera nueva no necesita construir su propia red de comercios para ser útil desde el primer día.

![Operaciones por instrumento, 2022–2025](../../charts/es/02-transactions-by-instrument.svg)

## 3. La brecha: las billeteras ganaron en cantidad, no en valor

| Participación de la billetera móvil en los pagos minoristas | 1er sem. 2025 | 1er sem. 2026 |
|---|---|---|
| Participación en el número de operaciones | 37,0% | 41,8% |
| Participación en el valor | 4,2% | 7,7% |

Las billeteras mueven **el 42% de las operaciones minoristas, pero menos del 8% de su valor**. La operación promedio con billetera en 2025 fue de unos **BOB 104** *(derivado: valor ÷ operaciones)*.

Mi lectura: la gente usa la billetera para pagos pequeños y frecuentes (el QR en la tienda de la esquina, dividir una cuenta) y deja los movimientos más grandes y menos frecuentes en canales bancarios. Es una hipótesis, no un hallazgo: los datos del BCB muestran la brecha, no su causa. El discovery (ver `02-users.md`) es donde se pone a prueba.

![Participación de la billetera móvil en los pagos minoristas](../../charts/es/04-retail-payment-share.svg)

## 4. Pocos emisores

Solo **cinco entidades** están autorizadas para emitir billeteras móviles:

| Tipo de emisor | Cantidad | Nota |
|---|---|---|
| Banco | 4 | Uno se sumó en julio de 2024 |
| Empresa de servicios de pago móvil (ESPM) | 1 | El único emisor que no es banco |

Cuatro de cinco son bancos. Sus billeteras son una extensión de una cuenta bancaria: el producto gira alrededor de la cuenta, no de la vida diaria del usuario fuera del banco.

## 5. Dónde puede competir una billetera nueva

Las cuatro billeteras bancarias se construyeron como extensión de una cuenta: su pantalla principal es un saldo y una lista de movimientos. Ganaron los pagos QR pequeños porque el QR era rápido, no porque la billetera estuviera diseñada alrededor de cómo la gente maneja su dinero.

Una billetera nueva y no bancaria empieza sin base de usuarios ni la confianza de un banco. Lo que puede hacer distinto es diseñarse alrededor de las tareas del usuario con su dinero, no alrededor de la cuenta:

1. **Dónde cae el sueldo**, y qué pasa con él en las primeras 48 horas
2. **Qué paga el hogar cada mes**: servicios, pensiones escolares, transferencias a la familia
3. **Para qué ahorra el usuario**, separado del dinero para gastar

Eso define la pregunta de diseño de este caso:

> **¿Cómo podría una billetera móvil nueva convertirse en el lugar donde la gente guarda y mueve montos más grandes (sueldo y cuentas del hogar) sin perder la rapidez que le ganó los pagos pequeños?**

## 6. Preguntas abiertas antes del PRD

- [ ] **Regulación.** El Decreto Supremo 5384 (7 de mayo de 2025) y la Resolución ASFI 540/2025 (3 de julio de 2025) cambiaron las reglas para los participantes del sistema de pagos. Hay que leer su texto antes de escribir los requisitos no funcionales.
- [ ] **Datos de 2024.** El BCB advierte que las cifras de billetera móvil de 2024 varían porque los emisores reclasificaron operaciones. Las comparaciones interanuales que usan 2024 deben llevar esa salvedad.
- [ ] **Vía de licencia.** El único emisor no bancario hoy es una empresa de servicios de pago móvil (ESPM). Antes de definir el alcance hay que confirmar qué necesita un nuevo actor para obtener licencia de emisor.
- [ ] **La brecha de valor.** ¿Es por confianza, límites, casos de uso o costumbre? Se prueba en el discovery.

---

## Fuentes

Consultado el 1 de diciembre de 2026.

- Banco Central de Bolivia — [Informe de Vigilancia del Sistema de Pagos 2025](https://www.bcb.gob.bo/webdocs/publicacionesbcb/2026/05/24/IVSP%202025vf.pdf) (billeteras emitidas, emisores, totales 2025, QR)
- Banco Central de Bolivia — [Informe de Estabilidad Financiera, julio 2026](https://www.bcb.gob.bo/webdocs/politicasbcb/IEF%20jul26%20VF.pdf) (participaciones del primer semestre de 2026)
- Banco Central de Bolivia — [Boletín mensual, diciembre 2025](https://www.bcb.gob.bo/webdocs/sistema_pagos/Bolet%C3%ADn%20mensual%20Diciembre%202025.pdf) y [junio 2026](https://www.bcb.gob.bo/webdocs/sistema_pagos/Bolet%C3%ADn%20mensual%20Junio%202026.pdf) (series anuales por instrumento)
