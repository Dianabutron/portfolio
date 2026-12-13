# 01 — Contexto y problema

> Independent product exercise. Built with public and synthetic data; not affiliated with any employer.

*Caso: Diagnóstico de CX de banca digital con clasificación por LLM*

**En una línea:** las reseñas de las tiendas de apps son el mayor registro público de lo que falla en la banca móvil boliviana, pero nadie lee miles de ellas. Este diagnóstico clasifica cada reseña con un LLM, sin etiquetado manual, y convierte el resultado en un backlog priorizado y una línea base para medir.

---

## 1. Contexto

La banca móvil es donde hoy la mayoría de los clientes bancarios en Bolivia se encuentra con su banco: entran a la app, pagan con QR, transfieren y pagan servicios. Cuando la app falla, el cliente no puede pagar, y la única alternativa es la fila de una agencia.

Las reseñas de las tiendas son una señal imperfecta pero útil de esa experiencia:

- **Son públicas y continuas.** Cualquiera puede leerlas, de cualquier banco, todos los días, sin acceso a datos internos.
- **Describen la falla con las palabras del cliente.** "El pago QR tarda cuatro minutos en llegar" es más concreto que un puntaje de satisfacción.
- **Están sesgadas.** La gente escribe cuando algo se rompe o la sorprende. Las reseñas miden lo que duele lo suficiente como para quejarse, no qué tan común es un problema entre todos los clientes.

El caso usa las apps de cinco bancos, llamados A a E. Los bancos son anónimos a propósito: el objetivo es un método que un equipo de producto pueda aplicar a su propia app, no un ranking de marcas.

| | |
|---|---|
| Bancos | 5 bancos bolivianos con app de banca móvil (A–E) |
| Tiendas | Google Play (español, Bolivia) y App Store (Bolivia) |
| Periodo | 1 de diciembre de 2025 a 30 de septiembre de 2026 (diez meses completos) |
| Reseñas después de la limpieza | 2.193 (2.009 de Google Play, 184 de App Store) |
| Reseñas de 1–2 estrellas | 33,2% |
| Largo mediano | 5 palabras |

## 2. Problema

El product owner de una app bancaria escucha de problemas por muchos lados a la vez: el call center, el personal de agencias, las redes sociales, la gerencia y las tiendas de apps. Cada fuente grita algo distinto. Sin un conteo común, el backlog sigue a quien habló último.

La pregunta que responde este diagnóstico:

> **¿Qué problemas les duelen más a los clientes de banca móvil, qué tan graves son y qué línea base mostraría que resolverlos funcionó?**

Está pensado para quien ordena el backlog: el product owner o product manager de una app bancaria, junto con los líderes de CX e ingeniería que actuarían sobre él.

## 3. Qué necesita una respuesta útil

1. **Todas las reseñas clasificadas igual.** Una sola taxonomía de tema, sentimiento y severidad, aplicada a las 2.193 reseñas.
2. **Sin etiquetado manual.** La idea es un proceso que un equipo pueda repetir cada mes a bajo costo. Un LLM etiqueta cada reseña con una taxonomía fija; las etiquetas solo pueden tomar valores válidos y el costo de cada corrida se conoce de antemano.
3. **Un ranking que pese frecuencia contra severidad.** Veinte reseñas sobre un detalle estético no deberían ganarle a diez sobre dinero que nunca llegó.
4. **Una línea base.** Las mismas métricas, congeladas para un periodo reciente, para que las reseñas del siguiente trimestre muestren si algo cambió.

El método está en [`02-method.md`](../02-method.md).
