# 01 — Problema: ¿quién se queda con el espacio patrocinado?

> Independent product exercise. Built with public and synthetic data; not affiliated with any employer.

*Caso: Laboratorio de ranking por subasta*

**En una línea:** cuando un espacio patrocinado se lo lleva quien más puja, la plataforma cobra el precio por clic más alto, pero muestra anuncios en los que la gente no hace clic, y los anunciantes pequeños nunca ganan. Este laboratorio mide, con datos sintéticos, cuánto cuesta ordenar por relevancia.

---

## 1. Contexto

Muchas apps de consumo venden unos pocos **espacios patrocinados** en pantallas que la gente ve todos los días: el inicio de un feed, una página de resultados de búsqueda, una lista de categorías. Cada vez que se carga la pantalla, la app decide qué anunciantes ocupan esos espacios, en qué orden y cuánto paga cada uno.

La mayoría de las plataformas lo decide con una **subasta**: los anunciantes dicen cuánto es lo máximo que pagarían por un clic (su puja), y una regla de ranking convierte las pujas en posiciones. La regla es una decisión de producto, no un detalle técnico. Decide:

- **Qué ven los usuarios.** Un anuncio irrelevante en el primer lugar es una pantalla peor.
- **Cuánto gana la plataforma.** Precios por clic más altos, o más clics a precios más bajos.
- **Quién puede competir.** Si un anunciante pequeño con una oferta relevante puede ganarle alguna vez a uno grande con más presupuesto.

## 2. El problema

Ordenar solo por puja es simple y fácil de explicar a los anunciantes, pero optimiza un solo lado. Quien más puja suele ser un anunciante grande que apunta a todos, con un anuncio que encaja poco con cada persona.

La alternativa clásica es **Ad Rank**: multiplicar la puja por la relevancia prevista del anuncio para esa persona. Así un anuncio relevante con una puja menor puede ganar. Pero tiene sus propios costos: los precios por clic bajan, los ingresos dependen de qué tan buena sea la predicción de relevancia, y la regla es más difícil de entender para los anunciantes.

Un product owner que elige entre las dos necesita números, no eslóganes: **¿cuántos clics suma la relevancia, cuántos ingresos cuesta y qué tan buena tiene que ser la predicción?**

## 3. Preguntas que responde este laboratorio

1. **Solo puja versus Ad Rank:** ¿qué cambia en clics, ingresos, relevancia y alcance de los anunciantes pequeños, con el mismo tráfico?
2. **¿Cuánto peso debería tener la relevancia?** ¿Hay un punto entre "solo puja" y "Ad Rank completo" que mantenga casi todo el beneficio a un costo menor?
3. **¿Qué tan buena tiene que ser la predicción de relevancia** para que Ad Rank siga valiendo la pena?

Cada respuesta sale de una simulación con datos sintéticos. Los resultados muestran cómo se comportan los mecanismos bajo los supuestos declarados; no son resultados de negocio. Los supuestos están en [`02-model.md`](../02-model.md).
