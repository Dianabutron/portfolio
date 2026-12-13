# 03 — Visión y objetivos

> Independent product exercise. Built with public and synthetic data; not affiliated with any employer.

*Caso: Una billetera móvil challenger para Bolivia*

## Visión

> **Una billetera a la que la gente le confía más que su cambio: transparente con cada boliviano, confiable cuando algo sale mal y tan simple que se usa sin pensar, hasta convertirse en la billetera que la gente recomienda.**

La sostienen tres palabras, y cada una responde a una hipótesis de `02-users.md` sobre por qué hoy los montos grandes no van a las billeteras:

| Principio | Qué significa para el usuario | Hipótesis que responde |
|---|---|---|
| **Transparente** | Siempre sé mi saldo, mis límites y qué pasó con cada boliviano | "Los límites no son claros o son muy bajos" |
| **Confiable** | Si algo sale mal, lo puedo arreglar y sé cómo | "No hay forma de recuperar una transferencia equivocada" |
| **Simple** | Pagar, enviar y consultar toma segundos, sin curva de aprendizaje | "La billetera se siente como plata para gastar, no como mi plata" |

## North Star

**Valor movido por usuario activo al mes**: el total de bolivianos que cada usuario activo envía, paga y guarda en la billetera.

Por qué valor y no número de transferencias: las billeteras ya ganan en cantidad (42% de las operaciones minoristas en Bolivia), pero no en dinero (menos del 8%). Contar transferencias premiaría más pagos pequeños, que el mercado ya tiene. El valor premia justo el cambio para el que está diseñada esta billetera: que la gente le confíe montos más grandes.

## Objetivos del MVP

Cada objetivo tiene una métrica. Las metas son **propuestas**, fijadas antes del lanzamiento para contrastarlas con datos reales; no son resultados.

| # | Objetivo | Métrica | Meta propuesta |
|---|---|---|---|
| 1 | **Transparente:** ningún movimiento es una sorpresa | Contactos a soporte por un movimiento no reconocido, por cada 1.000 usuarios activos al mes | Menos de 5 |
| 2 | **Confiable:** los usuarios confían lo suficiente para dejar dinero | Proporción de usuarios activos con saldo en la billetera a fin de mes | 40% |
| 3 | **Simple:** el primer pago ocurre el primer día | Proporción de usuarios nuevos que hacen una primera operación dentro de las 24 horas del registro | 60% |
| 4 | **Mover montos más grandes**, que es la tesis | Valor promedio por operación, frente al promedio del mercado de unos BOB 104 *(BCB 2025, derivado)* | Más de BOB 150 |

**La meta de referencia** (convertirse en la billetera que la gente recomienda) se sigue con NPS y con la proporción de usuarios nuevos que llegan por referido. Es un resultado de los objetivos 1 a 3, no algo que se construye directamente, así que no tiene meta en el MVP.

## Fuera del alcance del MVP

- Depósito de sueldo y pagos por familiares: quedan fuera hasta que el discovery los valide (ver `05-mvp-scope.md`)
- Pago directo de servicios básicos y pensiones escolares: necesita una integración por proveedor
- Carga y retiro de efectivo con agentes físicos
- Crédito, préstamos o intereses sobre el ahorro: requieren otra licencia
- Herramientas para comercios (segmento C)
