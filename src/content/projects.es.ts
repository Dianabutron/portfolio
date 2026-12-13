import type { Project } from "./projects";

/**
 * Spanish text for each project. Fields left out keep the English value (slugs, links,
 * repos). Case documents in Spanish live next to the English ones, in docs/es/.
 */
type Override = Partial<Omit<Project, "slug" | "documents" | "repo" | "independent" | "status">>;

const PENDIENTE = "Por definir";

export const projectsEs: Record<string, Override> = {
  "challenger-wallet": {
    title: "Una billetera móvil challenger para Bolivia",
    summary:
      "De datos del banco central a un MVP comprobable: dimensionamiento del mercado, dos segmentos objetivo, 34 operaciones priorizadas con RICE, un PRD y un backlog de 13 historias de usuario.",
    role: "Product Owner (individual)",
    type: "Ejercicio de producto independiente",
    duration: "5 días",
    outcome: "MVP de 19 operaciones, PRD y backlog de 13 historias",
    artifacts: [
      "Dimensionamiento del mercado (datos del BCB)",
      "Segmentos de usuarios",
      "Priorización RICE · 34 operaciones",
      "Alcance del MVP",
      "PRD",
      "Criterios de aceptación en Gherkin",
      "Backlog en GitHub",
    ],
    links: [
      { label: "Repositorio", href: "https://github.com/Dianabutron/challenger-wallet" },
      { label: "Backlog (Issues)", href: "https://github.com/Dianabutron/challenger-wallet/issues" },
    ],
    decisions: [
      {
        decision: "Atender dos segmentos: el usuario cotidiano de QR y quien gestiona las cuentas del hogar.",
        tradeoff: "Más operaciones compiten por entrar al MVP; los micro-comerciantes esperan a una versión posterior.",
      },
      {
        decision: "Priorizar las 34 operaciones con RICE y tratar las obligatorias por regulación como alcance fijo.",
        tradeoff: "Una escala común que cualquiera puede cuestionar, a costa de puntajes que dependen del criterio.",
      },
      {
        decision: "El MVP son las 19 primeras operaciones: todas las de confianza adentro, el depósito de sueldo afuera.",
        tradeoff: "Prueba si la confianza mueve dinero, no las apuestas centrales, que primero pasan por discovery.",
      },
      {
        decision: "North Star: valor movido por usuario activo al mes, no número de transferencias.",
        tradeoff: "Premia montos más altos, que es la tesis, pero crece más lento que un conteo de transacciones.",
      },
      {
        decision: "Cumplir el doble factor con una llave ligada al dispositivo y desbloqueada con biometría.",
        tradeoff: "Mantiene el pago rápido, pero depende de que el regulador lo acepte; la alternativa es un código tipeado.",
      },
    ],
    results: [
      { label: "Operaciones evaluadas con RICE", value: "34", kind: "analysis" },
      { label: "Operaciones en el MVP, 13 de ellas con esfuerzo 1–2 de 5", value: "19", kind: "analysis" },
      { label: "Requisitos funcionales y no funcionales en el PRD", value: "20 + 15", kind: "analysis" },
      {
        label: "Historias de usuario con criterios de aceptación, como escenarios Gherkin",
        value: "13 · 16",
        kind: "analysis",
        note: "Cada historia es un Issue de GitHub vinculado a su requisito y a su lugar en RICE.",
      },
      {
        label: "Valor promedio por transacción con billetera, la línea base que el MVP debe superar",
        value: "BOB 104",
        kind: "analysis",
        note: "Derivado de cifras del BCB de 2025. Meta propuesta para el MVP: más de BOB 150.",
      },
    ],
  },
  "auction-ranking-lab": {
    title: "Laboratorio de ranking por subasta: puja vs. relevancia en espacios patrocinados",
    summary:
      "Un simulador que corre una subasta real de segundo precio sobre tráfico sintético para responder una pregunta de producto: ¿cuánto cuesta y qué se gana al ordenar anuncios por relevancia y no solo por puja?",
    role: "Product Owner · simulación (individual)",
    type: "Desarrollo independiente · simulador",
    duration: "1 semana",
    outcome: "Simulador de código abierto + recomendación de lanzamiento",
    artifacts: ["Repo público", "Generador de datos sintéticos", "Motor de subasta GSP", "3 experimentos", "Pruebas unitarias", "Recomendación"],
    links: [{ label: "Repositorio", href: "https://github.com/Dianabutron/auction-ranking-lab" }],
    decisions: [
      {
        decision: "Lanzar con un peso moderado de relevancia (alfa 0,5), no con Ad Rank completo.",
        tradeoff: "+22% de clics con −0,4% de ingresos, pero menos relevancia que con Ad Rank completo (simulado).",
      },
      {
        decision: "No lanzar todavía el piso de relevancia.",
        tradeoff: "Cuesta 19% de los ingresos por un beneficio que la simulación no puede valorar: que los usuarios vuelvan.",
      },
      {
        decision: "Subir alfa solo cuando la predicción de relevancia mejore de forma medible.",
        tradeoff: "Un camino más lento hacia la pantalla más relevante, porque los ingresos solo se sostienen con buena predicción.",
      },
      {
        decision: "Usar precio de segundo precio generalizado (GSP) en todos los experimentos, para que solo cambie el ranking.",
        tradeoff: "Una comparación más limpia, pero deja fuera las subastas de primer precio.",
      },
    ],
    results: [
      { label: "Clics vs. solo puja con peso de relevancia 0,5, con −0,4% de ingresos", value: "+22%", kind: "simulated" },
      { label: "Ad Rank completo vs. solo puja: clics e ingresos", value: "+24% / −11%", kind: "simulated" },
      { label: "Participación de anunciantes pequeños en los clics, solo puja → Ad Rank", before: "0%", after: "12%", kind: "simulated" },
      {
        label: "Ad Rank con predicción de relevancia perfecta: clics e ingresos",
        value: "+39% / +5%",
        kind: "simulated",
        note: "Con un error de predicción realista, lo primero que cae son los ingresos.",
      },
    ],
  },
  "digital-banking-cx-diagnostic": {
    title: "Diagnóstico de CX de banca digital con clasificación por LLM",
    summary:
      "Reseñas públicas de apps bancarias, clasificadas por tema, sentimiento y severidad, convertidas en un tablero de métricas, un backlog priorizado y un plan de medición con línea base.",
    role: "Analista de producto (individual)",
    type: "Investigación y analítica independiente",
    duration: PENDIENTE,
    outcome: "Backlog priorizado + línea base de medición",
    artifacts: ["Dataset de reseñas (Play Store, App Store)", "Pipeline de clasificación con LLM", "Tablero de métricas", "Backlog priorizado", "Plan de medición"],
    context: ["Qué apps y qué periodo se analizaron, y por qué las reseñas son una señal útil de CX."],
    problem: ["Qué pregunta de CX responde el diagnóstico y quién actuaría sobre ella."],
    discovery: [
      "Cómo se recolectaron y limpiaron las reseñas; la taxonomía de tema, sentimiento y severidad; cómo se contrastaron las etiquetas del LLM con una muestra etiquetada a mano.",
    ],
    decisions: [
      { decision: "Taxonomía de clasificación.", tradeoff: "Granularidad vs. consistencia del etiquetado." },
      { decision: "Método de priorización del backlog.", tradeoff: "Frecuencia vs. severidad de cada problema." },
    ],
    results: [
      { label: "Reseñas clasificadas", kind: "analysis" },
      { label: "Coincidencia con etiquetas manuales", kind: "analysis" },
      { label: "Proporción de reseñas en los 3 problemas principales", kind: "analysis" },
    ],
    learnings: ["Límites de las reseñas públicas como muestra, y cómo se seguiría la línea base en el tiempo."],
  },
  "ai-requirements-tool": {
    title: "Documentación de requerimientos asistida por IA",
    summary:
      "Una herramienta pública que recibe un problema de negocio y devuelve una especificación con historias de usuario y criterios de aceptación.",
    role: "Producto y desarrollo (individual)",
    type: "Desarrollo independiente · herramienta de IA",
    duration: PENDIENTE,
    outcome: "Herramienta pública + repo",
    artifacts: ["Repo público", "Demo en vivo", "Diseño de prompts", "Plantilla de salida", "Set de evaluación"],
    context: ["Por qué escribir especificaciones es lento e inconsistente, y para quién es la herramienta."],
    problem: ["Qué debe contener una buena especificación y cómo se juzga si la salida de la herramienta es suficientemente buena."],
    discovery: ["Cómo se diseñaron la plantilla de salida y los prompts, y los problemas de prueba usados para evaluarlos."],
    decisions: [
      { decision: "Estructura de la especificación generada.", tradeoff: "Completitud vs. legibilidad." },
      { decision: "Dónde revisa una persona la salida.", tradeoff: "Velocidad vs. precisión." },
    ],
    results: [
      { label: "Tiempo hasta el primer borrador de especificación", kind: "test" },
      { label: "Historias aceptadas sin cambios mayores", kind: "test" },
    ],
    learnings: ["Fallas encontradas en las pruebas y qué mejorarías después."],
  },
  "whatsapp-booking-assistant": {
    title: "Asistente de reservas por WhatsApp para un negocio local",
    summary:
      "Un asistente de WhatsApp que responde a los clientes y agenda citas para un negocio local real, medido antes y después del lanzamiento.",
    role: "Product Owner y desarrollo",
    type: "Proyecto con cliente · negocio real",
    duration: PENDIENTE,
    outcome: "Resultados antes/después con un cliente real",
    artifacts: ["Flujos de conversación", "Decisiones de alcance", "Métricas antes/después", "Testimonio del cliente"],
    context: ["El negocio (tipo y tamaño, sin datos privados), cómo lo contactaban los clientes antes y por qué importaba."],
    problem: ["Qué fallaba: mensajes sin responder, respuestas lentas, reservas perdidas. Aquí van las cifras de línea base."],
    discovery: ["Cómo conociste el proceso actual: conversaciones con el dueño, historial de mensajes, preguntas más frecuentes."],
    decisions: [
      { decision: "Qué atiende el asistente de forma automática.", tradeoff: "Qué queda en manos de una persona, y por qué." },
      { decision: "Diseño del flujo de conversación.", tradeoff: "Menos pasos vs. capturar los datos necesarios para reservar." },
    ],
    results: [
      { label: "Mensajes recibidos", kind: "business" },
      { label: "Tiempo mediano de respuesta", kind: "business" },
      { label: "Mensajes sin responder", kind: "business" },
      { label: "Mensajes convertidos en reservas", kind: "business" },
    ],
    learnings: ["Qué te sorprendió después del lanzamiento y qué cambiarías después."],
  },
  "product-teardown": {
    title: "Teardown de producto: [app pública]",
    summary:
      "Un teardown de una app pública: mapa del recorrido, puntos de fricción a partir de reseñas con versión y fecha, hipótesis y una propuesta priorizada con métricas de éxito.",
    role: "Analista de producto (individual)",
    type: "Teardown de producto",
    duration: PENDIENTE,
    outcome: "Propuesta priorizada con métricas de éxito",
    artifacts: ["Mapa del recorrido", "Análisis de reseñas (versiones y fechas)", "Hipótesis", "Propuesta priorizada", "Métricas de éxito"],
    context: ["Qué app, quién la usa y por qué vale la pena un teardown."],
    problem: ["Los principales puntos de fricción, respaldados por reseñas con versión de la app y fecha."],
    discovery: ["Mapa del recorrido y cómo cada punto de fricción corresponde a un paso."],
    decisions: [{ decision: "Qué fricción atacar primero.", tradeoff: "Impacto vs. esfuerzo para el equipo." }],
    results: [
      { label: "Reseñas analizadas", kind: "analysis" },
      { label: "Puntos de fricción ubicados en el recorrido", kind: "analysis" },
      { label: "Métrica de éxito de la propuesta principal", kind: "analysis" },
    ],
    learnings: ["Qué probarías primero si estuvieras en el equipo."],
  },
  "discovery-end-to-end": {
    title: "Discovery de producto de punta a punta",
    summary:
      "Discovery desde cinco entrevistas reales hasta hallazgos, personas, oportunidades, un PRD con criterios de aceptación y un tablero de historias de usuario.",
    role: "Product Owner (individual)",
    type: "Discovery de producto · entrevistas reales",
    duration: PENDIENTE,
    outcome: "PRD + tablero de historias priorizado",
    artifacts: ["Guía de entrevista", "5 entrevistas", "Hallazgos", "Personas", "Mapa de oportunidades", "PRD", "Criterios de aceptación", "Tablero de historias"],
    context: ["El espacio del problema y por qué lo elegiste."],
    problem: ["La pregunta que el discovery buscaba responder."],
    discovery: ["A quién entrevistaste (sin datos personales), la guía de entrevista y los hallazgos principales."],
    decisions: [{ decision: "Qué oportunidad perseguir.", tradeoff: "Oportunidades descartadas y por qué." }],
    results: [
      { label: "Entrevistas", kind: "analysis" },
      { label: "Oportunidades identificadas", kind: "analysis" },
      { label: "Historias con criterios de aceptación", kind: "analysis" },
    ],
    learnings: ["Qué validarías después y cómo."],
  },
};
