# 04 — Priorización: 34 operaciones, ordenadas con RICE

> Independent product exercise. Built with public and synthetic data; not affiliated with any employer.

*Caso: Una billetera móvil challenger para Bolivia*

**El resultado en una línea:** las funciones de confianza más baratas quedan arriba, y las dos funciones de las que más depende la tesis (depósito de sueldo y pagar a nombre de la familia) quedan cerca del final. RICE está diciendo que todavía no están listas para construirse: primero hay que validarlas.

La lista completa ordenada está en [`operations_scored.csv`](../../data/operations_scored.csv).

---

## Método

Las 34 operaciones de los segmentos A y B se puntuaron con **RICE**:

```
RICE = (Alcance × Impacto × Confianza) ÷ Esfuerzo
```

| Factor | Escala | Qué mide aquí |
|---|---|---|
| Alcance (Reach) | 1–5 | Proporción de usuarios de A y B que la usarían |
| Impacto | 1–5 | Cuánto mueve la tesis: que los usuarios guarden y muevan montos más grandes en la billetera |
| Confianza | Alta 100% · Media 80% · Baja 50% | Cuánta evidencia respalda el alcance y el impacto. Baja para todo lo que se apoya en una hipótesis sin validar |
| Esfuerzo | 1–5 | Costo relativo de construirla, incluidas las integraciones con terceros |

**Por qué RICE:** es el método de priorización más usado en equipos de producto, así que cualquiera puede leer y cuestionar el orden. Su factor de confianza además deja ver qué apuestas tienen evidencia y cuáles no.

**Lo que RICE no hace:** ordena valor, no obligaciones. Ocho operaciones son exigidas por la regulación o básicas en cualquier billetera: registro con verificación de identidad, contraseña y doble factor, niveles de cuenta, carga de saldo, y pagar y cobrar con QR interoperable. Se puntuaron igual que el resto para mantener una sola escala, pero entran al MVP sin importar su lugar. El registro con verificación de identidad queda en el puesto 19, y la billetera no puede existir sin él.

## Las 10 primeras

| Puesto | Operación | Segmento | RICE |
|---|---|---|---|
| 1 | Pantalla de límites visibles (cuánto puedo mover hoy) | A+B | 16,0 |
| 2 | Comprobantes y constancia de pago para compartir | A+B | 15,0 |
| 3 | Notificación instantánea de cada movimiento | A+B | 15,0 |
| 4 | Transferencia a otro usuario de la misma billetera | A+B | 8,0 |
| 5 | Carga de saldo por transferencia bancaria | A+B | 7,5 |
| 6 | Congelar la billetera si se pierde el teléfono | A+B | 7,5 |
| 7 | Transferencia a otro emisor o a una cuenta bancaria | A+B | 6,7 |
| 8 | Niveles de cuenta con límites según el nivel de KYC | A+B | 5,3 |
| 9 | Bolsillos de ahorro separados del dinero para gastar | A | 5,3 |
| 10 | Ingreso con PIN y biometría | A+B | 5,0 |

## Lo que dice el orden

**1. La confianza va primero, y es barata.** Los tres primeros puestos son señales de confianza: límites claros, constancia de pago y una notificación por cada movimiento. Llegan a todos los usuarios, cuestan poco y responden directo a la hipótesis de que la gente no deja montos grandes en la billetera porque no se siente segura.

**2. Las apuestas centrales no están listas para construirse.** El depósito de sueldo queda en el puesto 30 y pagar a nombre de un miembro del hogar en el 29. Las dos tienen alto impacto en la tesis, pero baja confianza y alto esfuerzo. El orden no dice que sean malas ideas; dice que no están probadas. Por eso son lo primero que tiene que poner a prueba el discovery.

**3. Las cuentas necesitan una estrategia de integración, no una función.** Recordatorios de cuentas, proveedores guardados y el resumen mensual quedan entre los puestos 15 y 17, antes de pagar servicios básicos (22). Las herramientas para gestionar cuentas son baratas; pagarlas necesita una integración por proveedor. Eso sugiere un orden: primero ayudar a seguir las cuentas, después sumar el pago proveedor por proveedor.

**4. La red de agentes físicos queda afuera.** La carga y el retiro de efectivo con agentes quedan últimos. Para un actor nuevo sin red, el costo es demasiado alto para el MVP. La carga de saldo llega por transferencias bancarias y por QR recibidos.

## Qué cambiaría el orden

- **Si el discovery confirma la hipótesis del sueldo:** la confianza en el depósito de sueldo pasa de baja a alta. Su puntaje se duplica a 3,75 y sube del puesto 30 al 19 aproximadamente.
- **Si el discovery lo confirma y un proveedor de planillas acepta integrarse:** la confianza pasa a alta y el esfuerzo baja de 4 a 2. Su puntaje llega a 7,5 y empata en el puesto 5.
- **Si a los usuarios no les importa la constancia de pago:** los comprobantes salen de los tres primeros.

Los puntajes son un punto de partida para la discusión, no una respuesta. Cada calificación está en el CSV y se puede cuestionar línea por línea.
