# 03 — Resultados: cuánto cuesta y qué se gana al ordenar por relevancia

> Independent product exercise. Built with public and synthetic data; not affiliated with any employer.

*Caso: Laboratorio de ranking por subasta*

**Todos los resultados son simulados** sobre el mundo sintético de [`02-model.md`](../02-model.md). Muestran cómo se comportan los mecanismos bajo esos supuestos; no son resultados de negocio. Los números completos están en [`results/`](../../results/); se reconstruyen con `python -m sim.run`.

---

## 1. Solo puja versus Ad Rank

Mismas 20.000 visitas, error de predicción 0,25:

| Métrica simulada | Solo puja | Ad Rank | Ad Rank + piso de relevancia (0,6) |
|---|---|---|---|
| Clics | 1.128 | 1.396 | 1.544 |
| Tasa de clics (CTR) | 1,88% | 2,33% | 2,57% |
| Ingresos de la plataforma (BOB) | 2.474 | 2.200 | 2.003 |
| Costo promedio por clic (BOB) | 2,19 | 1,58 | 1,30 |
| Relevancia promedio de los anuncios mostrados | 0,49 | 0,57 | 0,69 |
| Participación de anunciantes pequeños en los clics | 0% | 12,3% | 26,8% |
| Excedente de los anunciantes (BOB) | 1.275 | 2.010 | 2.209 |
| Espacios ocupados | 100% | 100% | 100% |

![Cambio simulado frente a solo puja](../../charts/es/01-mechanisms.svg)

- **Ad Rank suma 24% más clics y cuesta 11% de los ingresos.** Los precios por clic bajan 28%, porque el GSP permite que un anuncio relevante mantenga su lugar pagando menos.
- **Con solo puja, los anunciantes pequeños no reciben ningún clic.** Con Ad Rank reciben el 12% de los clics; con el piso, el 27%.
- **El piso de relevancia va más lejos en las dos direcciones:** 37% más clics que solo puja y 19% menos ingresos. Con 40 anunciantes siempre hubo alguien por encima del piso, así que ningún espacio quedó vacío.

## 2. Cuánto peso debería tener la relevancia

Cambiando alfa de 0 (solo puja) a 2 (la relevancia cuenta el doble):

![Clics e ingresos simulados según el peso de la relevancia](../../charts/es/02-relevance-weight.svg)

| Peso de la relevancia (alfa) | Clics vs. solo puja | Ingresos vs. solo puja | Participación de anunciantes pequeños en los clics |
|---|---|---|---|
| 0 — solo puja | — | — | 0% |
| 0,25 | +6% | −0,3% | 0% |
| **0,5** | **+22%** | **−0,4%** | **9%** |
| 0,75 | +25% | −5% | 12% |
| 1 — Ad Rank | +24% | −11% | 12% |
| 2 | +40% | −22% | 35% |

**El hallazgo que importa:** la curva no es un intercambio lineal. Con alfa 0,5, el ranking consigue **casi toda la ganancia de clics de Ad Rank (+22% frente a +24%) casi sin costo en ingresos (−0,4% frente a −11%)**. A partir de ahí, cada punto extra de clics cuesta ingresos.

## 3. Qué tan buena tiene que ser la predicción de relevancia

Ad Rank frente a solo puja, a medida que crece el error de predicción:

![Cambio simulado de Ad Rank frente a solo puja según el error de predicción](../../charts/es/03-prediction-error.svg)

| Error de predicción | Clics vs. solo puja | Ingresos vs. solo puja |
|---|---|---|
| 0 — perfecta | +39% | +5% |
| 0,25 | +24% | −11% |
| 0,5 | +18% | −20% |
| 1,0 | +12% | −26% |

- **Con predicción perfecta, Ad Rank gana en los dos lados:** más clics y más ingresos.
- **Lo primero que se rompe son los ingresos.** Los errores suben los anuncios equivocados y ponen mal precio a los espacios, así que los ingresos se vuelven negativos apenas la predicción es imperfecta, mientras la ganancia en clics se achica pero sigue siendo positiva.
- **El modelo de relevancia es parte del producto.** El caso de negocio de Ad Rank depende de invertir en predecir clics, no solo de cambiar la fórmula del ranking.

## 4. Recomendación

**Lanzar con un peso moderado de relevancia (alfa 0,5), no con Ad Rank completo, y subirlo solo a medida que mejore la predicción.**

| Decisión | Por qué | Trade-off aceptado |
|---|---|---|
| Ordenar por puja × relevancia^0,5 | +22% de clics y los anunciantes pequeños entran a la subasta, con −0,4% de ingresos (simulado) | Menos relevancia que con Ad Rank completo; los anunciantes pequeños reciben 9% de los clics en lugar de 12% |
| No lanzar todavía el piso de relevancia | Su −19% en ingresos es un costo alto por un beneficio que la simulación no puede valorar: la retención de usuarios | Algunos anuncios con poco encaje se siguen mostrando |
| Atar cualquier aumento de alfa a una baja medida del error de predicción | Experimento 3: los ingresos solo se sostienen cuando la predicción es buena | Un camino más lento hacia la pantalla más relevante |
| Explicar la regla a los anunciantes como "la relevancia baja tu precio" | Con GSP, los anuncios relevantes pagan menos por clic; ese es el mensaje que hace aceptable el cambio | Más que explicar que "gana la puja más alta" |

## 5. Lo que el simulador no puede decir

- **Cómo vuelven a pujar los anunciantes.** Si bajan los precios por clic, algunos subirán su puja; la diferencia de ingresos podría cerrarse con el tiempo.
- **Si mejores anuncios hacen que los usuarios vuelvan.** La ganancia en clics es la señal de corto plazo; la retención es el resultado que justificaría un piso de relevancia.
- **El error de predicción real.** Hay que medirlo con los datos de clics de la propia plataforma antes de elegir alfa.

**Siguiente paso:** un test A/B con tráfico real (solo puja versus alfa 0,5) que mida clics, ingresos por cada mil visitas y, durante varias semanas, las visitas de regreso.
