# 06 — PRD: billetera móvil challenger, MVP

> Independent product exercise. Built with public and synthetic data; not affiliated with any employer.

Traducción para el portafolio de las secciones del PRD que se muestran en la página del caso. Las secciones sin texto aquí están completas, en inglés, en el repositorio.

---

## 1. Problema

Las billeteras móviles en Bolivia mueven **el 42% de las operaciones minoristas, pero menos del 8% de su valor** (BCB, primer semestre de 2026). La gente las usa para pagos pequeños y frecuentes, y deja el dinero más grande (sueldo, alquiler, cuentas del hogar) en canales bancarios.

Cuatro de los cinco emisores autorizados son bancos, y sus billeteras se construyeron como extensión de una cuenta bancaria. Ninguna está diseñada alrededor de cómo la gente maneja su dinero, desde que llega hasta que se gasta.

**Nuestra hipótesis:** los montos grandes no van a las billeteras principalmente por falta de confianza: límites poco claros, ninguna forma de corregir un error y la sensación de que la billetera es para gastar, no para guardar. *Es una hipótesis a probar; ver las preguntas abiertas.*

## 2. Usuarios

## 3. Objetivos y métricas

## 4. Alcance

## 5. Requisitos funcionales

## 6. Requisitos no funcionales

## 7. El trade-off central: reglas de seguridad versus "simple"

La visión promete una billetera tan simple que se usa sin pensar. La regulación exige un segundo factor de autenticación, de un solo uso, en **cada orden de pago**, y un cierre de sesión a los **60 segundos** de inactividad. Tomado al pie de la letra, cada pago QR suma un paso extra, y quien se detiene a leer una cuenta queda fuera de la sesión.

Cómo lo resuelve el MVP:

1. **Hacer invisible el segundo factor donde la regla lo permite.** Una llave criptográfica ligada al dispositivo, desbloqueada con la biometría del usuario, puede generar el factor de un solo uso sin que el usuario escriba un código. *Hay que confirmar con el regulador, antes de construir, si esto cumple con III.4.* Si no cumple, la alternativa es un código por SMS o en la app, y es probable que el objetivo 3 (primera operación dentro de las 24 horas) caiga.
2. **Usar la excepción a propósito.** Las recargas de hasta BOB 20 no necesitan segundo factor. Son frecuentes y crean el hábito: se convierten en el flujo más rápido de la app.
3. **Diseñar para sesiones de 60 segundos.** Cada tarea central (ver el saldo, pagar con QR, ver los límites) tiene que caber en una sesión. Las pantallas de lectura, como el resumen mensual de cuentas, mantienen su contenido visible cuando la sesión termina y piden autenticación solo para actuar.
4. **Aceptar el costo donde la regla no deja margen.** Agregar o cambiar un beneficiario requiere dos factores según III.4, y también cada pago posterior a ese beneficiario. El diseño tiene que hacer ese paso rápido, no saltárselo.

Este trade-off es el insumo principal para los flujos y el prototipo.

## 8. Dependencias

## 9. Riesgos y supuestos

## 10. Preguntas abiertas

- [ ] ¿Qué licencia necesita un nuevo emisor no bancario y cuánto tarda? *(Revisar el Decreto Supremo 5384 del 7 de mayo de 2025 y la Resolución ASFI 540/2025.)*
- [ ] ¿Una llave criptográfica ligada al dispositivo cumple con el factor de un solo uso de III.4?
- [ ] ¿Cuáles son los límites regulados para cada nivel de cuenta?
- [ ] ¿Cuáles son las reglas de ASFI para atender reclamos de clientes, y sus plazos?
- [ ] ¿La hipótesis de confianza es correcta? Se prueba en el discovery antes de construir las funciones de sueldo y hogar.

## Fuentes

- Banco Central de Bolivia — [Circular CIEX N° 8/2021, Requerimientos operativos mínimos de seguridad para instrumentos electrónicos de pago](https://www.bcb.gob.bo/webdocs/circulares_externas/CIEX%20N%C2%B0%208%202021.pdf), sección III, Billeteras móviles. Consultado el 1 de diciembre de 2026.
- Cifras de mercado: ver `01-market.md`.
