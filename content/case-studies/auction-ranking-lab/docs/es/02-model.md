# 02 — Modelo: el mundo sintético y la subasta

> Independent product exercise. Built with public and synthetic data; not affiliated with any employer.

*Caso: Laboratorio de ranking por subasta*

Todo lo que sigue es sintético y se genera con semillas fijas, así que cada corrida da los mismos números. Los valores son supuestos elegidos para ser plausibles, no mediciones de ninguna plataforma real. El código está en [`sim/`](../../sim/).

---

## 1. El mundo sintético

**Tráfico.** 20.000 visitas a una pantalla con **3 espacios patrocinados**. Cada visita pertenece a uno de seis segmentos de audiencia:

| Segmento | Proporción de visitas |
|---|---|
| Jóvenes profesionales | 24% |
| Estudiantes | 22% |
| Padres y madres | 18% |
| Personas que viajan al trabajo | 14% |
| Gamers | 12% |
| Dueños de pequeños negocios | 10% |

**Anunciantes.** 40 anunciantes en ocho categorías (delivery de comida, planes móviles, moda, finanzas personales, juegos, educación, viajes, hogar).

| | Grandes (11) | Pequeños (29) |
|---|---|---|
| Puja promedio por clic | BOB 1,89 | BOB 0,94 |
| Segmentos a los que apuntan | 4, elegidos en forma amplia | 1–2, los que mejor encajan con su categoría |
| Calidad creativa promedio | 0,93 | 0,89 |

Esa división es la tensión que el ranking tiene que manejar: los anunciantes grandes pujan el doble pero apuntan de forma amplia; los pequeños pujan menos pero llegan a la gente a la que su oferta le encaja.

**Relevancia.** Una tabla da el encaje de cada categoría con cada segmento, de 0 a 1 (juegos para gamers: 1,0; juegos para dueños de pequeños negocios: 0,1).

**Clics.** La probabilidad de que una persona haga clic en un anuncio es:

```
CTR = CTR del espacio × (0,15 + 0,85 × encaje) × calidad creativa
```

con CTR por espacio de 5,0%, 3,0% y 1,8%, de arriba hacia abajo, para un anuncio perfectamente relevante.

## 2. La subasta

En cada visita compiten los anuncios que apuntan a ese segmento:

```
puntaje = puja × relevancia prevista ^ alfa
```

- **alfa = 0**: se ordena solo por puja.
- **alfa = 1**: Ad Rank, puja × relevancia.
- **alfa entre 0 y 1**: la relevancia cuenta, pero menos que el dinero.

Los tres puntajes más altos ganan los espacios. Cada ganador paga el **segundo precio generalizado (GSP)**: la puja más baja con la que habría mantenido su posición (puntaje siguiente ÷ relevancia propia ^ alfa), nunca más que su propia puja.

**Piso de relevancia (opcional).** Los anuncios cuya relevancia prevista para el segmento está por debajo de un mínimo no se muestran, aunque pujen más.

**Error de predicción.** La plataforma nunca conoce la relevancia real. Su estimación es la real multiplicada por un error log-normal; el error es fijo por anunciante y segmento, como un modelo que se equivoca siempre con los mismos pares. El error por defecto es 0,25 (desviación estándar del error en logaritmos); el experimento 3 lo varía de 0 a 1.

## 3. Métricas

Todas las métricas son **simuladas**. Son valores esperados (probabilidad de clic × precio) en lugar de clics al azar, así que dos mecanismos corridos sobre las mismas visitas se comparan sin ruido de muestreo.

| Métrica | Qué representa |
|---|---|
| Clics y CTR | Valor para los usuarios: ¿los anuncios son lo bastante útiles como para hacer clic? |
| Ingresos de la plataforma y costo promedio por clic | Valor para la plataforma |
| Relevancia promedio de los anuncios mostrados | Calidad de la pantalla |
| Participación de los anunciantes pequeños en los clics | Qué tan abierto es el mercado |
| Excedente de los anunciantes | Valor para los anunciantes: lo que valen los clics para ellos menos lo que pagaron |
| Tasa de llenado | Proporción de espacios ocupados; baja cuando un piso de relevancia deja espacios vacíos |

## 4. Supuestos y límites

| Supuesto | Por qué importa | Qué cambiaría con datos reales |
|---|---|---|
| Los anunciantes mantienen las mismas pujas con cualquier regla | En la realidad vuelven a pujar cuando cambian los precios; los ingresos a largo plazo podrían ser distintos | Correr cada regla el tiempo suficiente para que las pujas se estabilicen, o modelar el comportamiento de puja |
| Los usuarios reaccionan solo a los anuncios que tienen enfrente | Mejores anuncios podrían hacer que los usuarios vuelvan más seguido; la simulación no lo cuenta | Medir retención y visitas de regreso en un experimento |
| La relevancia es una tabla fija por segmento y categoría | La relevancia real varía según la persona y el momento | Estimarla con datos de clics observados |
| Una pantalla, tres espacios, un día de tráfico | Sin presupuestos, ritmo de gasto ni competencia entre pantallas | Sumar presupuestos y varias ubicaciones |

Por estos límites, los resultados son una forma de razonar la decisión, no un pronóstico.
