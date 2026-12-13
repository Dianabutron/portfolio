# 03 — Resultados

> Independent product exercise. Built with public and synthetic data; not affiliated with any employer.

*Caso: Diagnóstico de CX de banca digital con clasificación por LLM*

Todas las cifras vienen de [`results/`](../../results/), producidas por `scripts/analyze.py` a partir de las etiquetas de `data/labels_llm.csv`. Las etiquetas no se contrastaron con etiquetas manuales (ver [02-method.md](../02-method.md), sección 6).

---

## 1. Panorama

| Métrica | Valor |
|---|---|
| Reseñas analizadas | 2.193 (cinco bancos, 1 dic 2025 a 30 sep 2026) |
| Estrellas promedio | 3,59 |
| Reseñas negativas | 35,0% |
| Reseñas negativas que nombran un problema específico | 93,0% |
| Reseñas que describen un problema alto o crítico (severidad 3–4) | 18,1% |
| Reseñas que piden una función nueva | 2,7% |
| Reseñas negativas de Google Play que el banco respondió | 42,4% |

*Fuente: `results/overview.csv`.*

Destacan dos cosas. Casi todas las reseñas negativas son específicas: dicen qué se rompió, lo que las vuelve útiles como insumo del backlog y no solo como termómetro de ánimo. Y los clientes casi no piden funciones nuevas; piden que las que existen funcionen.

## 2. Qué duele: dos temas son la mayor parte del problema

![Proporción de reseñas con problema por tema](../../charts/es/01-problem-topics.svg)

| Tema | Reseñas negativas | Proporción de reseñas con problema | Severidad promedio | Severidad 3–4 |
|---|---|---|---|---|
| Estabilidad y velocidad | 252 | 35,3% | 2,58 | 147 |
| Actualizaciones y compatibilidad | 160 | 22,4% | 2,39 | 96 |
| Pagos QR | 56 | 7,8% | 2,52 | 28 |
| Ingreso y acceso | 52 | 7,3% | 2,65 | 37 |
| Otros servicios | 44 | 6,2% | 2,32 | 22 |
| Usabilidad | 39 | 5,5% | 1,15 | 0 |
| Transferencias | 37 | 5,2% | 2,73 | 24 |

*Fuente: `results/topics.csv`. Las "reseñas con problema" son reseñas negativas con un tema específico.*

- **Estabilidad y actualizaciones suman el 57,7% de las reseñas con problema** (*derivado*: 35,3% + 22,4%). La app no abre, se congela, dice "sin conexión" cuando la conexión funciona, o deja de funcionar tras una actualización. Muchas reseñas de actualizaciones describen la misma trampa: la app exige una actualización que la tienda todavía no ofrece, o la nueva versión deja fuera el celular del cliente.
- **La usabilidad es común pero leve.** La mencionan 200 reseñas, sobre todo para elogiar lo fácil que es usar la app; las 39 negativas tienen la severidad más baja (1,15). Es un tema de diseño, no de caídas.
- **Transferencias y registro son raros pero graves** (2,73 y 2,81 de severidad promedio): cuando fallan, el dinero o el acceso quedan trabados.

## 3. Frecuencia contra severidad

![Reseñas negativas contra severidad promedio por tema](../../charts/es/02-frequency-severity.svg)

La mayoría de los temas con problemas están entre 2,3 y 2,8 de severidad promedio; lo que los separa es el volumen. Estabilidad y velocidad es a la vez el más frecuente y está por encima del promedio en severidad, lo que lo deja solo en la esquina superior derecha.

## 4. Cada banco tiene un primer problema distinto

| Banco | Reseñas | Negativas | Tema con más problemas (proporción de las reseñas con problema del banco) |
|---|---|---|---|
| A | 840 | 11,3% | Estabilidad y velocidad (28,0%), luego Registro y dispositivo (15,1%) y Actualizaciones (15,1%) |
| B | 445 | 34,8% | Actualizaciones y compatibilidad (44,4%) |
| C | 313 | 74,4% | Estabilidad y velocidad (45,7%) |
| D | 315 | 51,4% | Estabilidad y velocidad (36,9%), con Pagos QR en 14,1%, la cifra más alta de todos los bancos |
| E | 280 | 43,9% | Estabilidad y velocidad (32,8%), luego Actualizaciones (28,4%) |

*Fuente: `results/topics_by_bank.csv`.*

Un backlog agregado escondería esto. El problema del banco B es cómo publica sus actualizaciones; el del banco C, que la app se mantenga en pie; los clientes del banco D sienten las fallas de QR más que nadie. El mismo pipeline, corrido por banco, le da a cada product owner un primer ítem distinto.

## 5. En el tiempo

![Reseñas negativas por mes](../../charts/es/03-monthly-negative.svg)

| Mes | Reseñas | Negativas |
|---|---|---|
| 2025-12 | 456 | 12,1% |
| 2026-01 | 176 | 54,5% |
| 2026-04 | 274 | 31,8% |
| 2026-07 | 156 | 58,3% |
| 2026-09 | 338 | 30,5% |

*Fuente: `results/monthly.csv` (meses seleccionados).*

La proporción mensual varía mucho. Diciembre de 2025 es bajo por una ráfaga de reseñas de cinco estrellas para un banco, no porque las apps funcionaran mejor ese mes. Como un solo mes se mueve tanto, la línea base de [04](../04-backlog-and-measurement.md) usa tres meses, y un seguimiento real miraría cada banco por separado y marcaría sus fechas de lanzamiento en el gráfico.
