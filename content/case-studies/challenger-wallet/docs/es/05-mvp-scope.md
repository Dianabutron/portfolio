# 05 — Alcance del MVP: 19 operaciones

> Independent product exercise. Built with public and synthetic data; not affiliated with any employer.

*Caso: Una billetera móvil challenger para Bolivia*

**Decisión:** el MVP son las **19 primeras operaciones según RICE**. Ese corte incluye las 8 operaciones exigidas por la regulación o básicas en cualquier billetera, y le da a cada segmento objetivo el núcleo de su tarea: el segmento A puede recibir, guardar y mover dinero; el segmento B puede seguir las cuentas del hogar.

## Cómo se hizo el corte

1. **Primer corte en el puesto 12.** Solo tenía operaciones compartidas y del segmento A. Nada atendía la tarea del segmento B (gestionar las cuentas del hogar), aunque el MVP apunta a los dos segmentos.
2. **El corte pasó al puesto 17.** Los puestos 14 a 17 son las cuatro operaciones más baratas del segmento B, cada una con esfuerzo 2 de 5. Incluirlas hace que el MVP sea coherente con la decisión de segmentos, a bajo costo.
3. **Revisión de las obligatorias.** Las dos operaciones obligatorias que seguían debajo de la línea estaban en los puestos 18 y 19. Incluirlas deja el MVP en exactamente las 19 primeras, sin excepciones al orden.

## En el MVP

| Puesto | Operación | Atiende a | Por qué entra |
|---|---|---|---|
| 1 | Pantalla de límites visibles | A+B | RICE más alto; responde a la hipótesis de "límites muy bajos" |
| 2 | Comprobantes y constancia de pago para compartir | A+B | Básica en cualquier billetera; confianza |
| 3 | Notificación instantánea de cada movimiento | A+B | Por puntaje; confianza. No la exige el BCB: es una decisión de producto |
| 4 | Transferencia a otro usuario de la misma billetera | A+B | Por puntaje |
| 5 | Carga de saldo por transferencia bancaria | A+B | Básica en cualquier billetera; así se fondea |
| 6 | Congelar la billetera si se pierde el teléfono | A+B | Por puntaje; seguridad. No la exige el BCB: es una decisión de producto |
| 7 | Transferencia a otro emisor o a una cuenta bancaria | A+B | Por puntaje; necesaria para sacar montos grandes |
| 8 | Niveles de cuenta con límites según el nivel de KYC | A+B | Probablemente exigida por las reglas de niveles de cuenta (a verificar) |
| 9 | Bolsillos de ahorro separados del dinero para gastar | A | Por puntaje; núcleo de la tarea del segmento A |
| 10 | Ingreso con PIN y biometría | A+B | Exigida: contraseña y doble factor (BCB CIEX 8/2021) |
| 11 | Recibir un pago QR desde cualquier billetera | A+B | Básica en cualquier billetera; interoperabilidad |
| 12 | Recibir una transferencia de otro emisor o banco | A+B | Por puntaje |
| 13 | Pagar con QR interoperable | A+B | Básica en cualquier billetera; interoperabilidad |
| 14 | Recarga de telefonía móvil | B | Sumada por el segmento B; crea el hábito de pago |
| 15 | Recordatorios y fechas de vencimiento de cuentas | B | Sumada por el segmento B |
| 16 | Proveedores guardados y lista de cuentas del hogar | B | Sumada por el segmento B |
| 17 | Resumen mensual e historial de cuentas | B | Sumada por el segmento B |
| 18 | Reportar una transferencia equivocada y seguir el reclamo | A+B | Canal de reclamos de protección al consumidor (a verificar con ASFI) |
| 19 | Registro con documento de identidad y selfie (KYC) | A+B | Exigida: cuenta con identidad verificada (BCB CIEX 8/2021) |

## Después

| Versión | Operaciones | Condición para construirla |
|---|---|---|
| **Siguiente** | Pagar servicios básicos · Pagar internet y telefonía · Pagos programados y recurrentes · Vincular una cuenta bancaria · Metas de ahorro | Primeras integraciones con proveedores firmadas; datos de retención del MVP |
| **Después del discovery** | Depósito de sueldo · Pagar una cuenta a nombre de un miembro del hogar · Lista de miembros de confianza del hogar · Pagar pensiones escolares | Hipótesis del sueldo y del hogar validadas en entrevistas |
| **No planificadas** | Pedir dinero con un enlace · Ahorro por redondeo · Categorías de gasto · Dividir una cuenta · Carga y retiro de efectivo con agentes | RICE bajo; los agentes necesitan una red física |

## Qué prueba y qué no prueba este MVP

**Prueba si la confianza mueve dinero.** Todas las funciones de confianza están adentro. Si los usuarios con límites claros, comprobantes, notificaciones y un canal de reclamos mueven más por operación que el promedio del mercado (unos BOB 104) y mantienen saldo entre operaciones, la hipótesis de confianza se sostiene.

**No prueba las apuestas centrales.** El depósito de sueldo y los pagos por familiares quedan fuera hasta que el discovery los valide. El MVP está hecho para aprender si vale la pena construirlas, no para apostar a ciegas.

**Al segmento B se lo atiende gestionando cuentas, no pagándolas.** Los usuarios pueden seguir todas sus cuentas en un solo lugar, pero en la billetera solo pagan recargas; las demás cuentas se pagan por QR o transferencia. Pagar a cada proveedor directamente requiere una integración por proveedor y llega en la siguiente versión.

## Tamaño

19 operaciones con un esfuerzo combinado de 41 puntos en la escala de 1 a 5. 13 de las 19 tienen esfuerzo 1 o 2. Cinco tienen esfuerzo 3 (transferencias salientes, transferencias entrantes, niveles de cuenta, bolsillos de ahorro y el flujo de reclamos) y la más pesada es el registro con KYC (4).
