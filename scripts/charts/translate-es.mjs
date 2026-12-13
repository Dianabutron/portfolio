// Builds the Spanish versions of the case-study charts from the English SVGs.
// Run after any chart changes: node scripts/charts/translate-es.mjs
//
// Only visible text, <title> tooltips and aria-labels change. Phrases are replaced longest
// first, then numbers switch to Spanish format (1,036.4 → 1.036,4; 0.25 → 0,25).

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "../../content/case-studies");

const CASES = {
  "challenger-wallet": {
    files: ["01-wallet-value.svg", "02-transactions-by-instrument.svg", "04-retail-payment-share.svg"],
    phrases: {
      "Mobile wallet transaction value in Bolivia, 2022 to 2025, in BOB billions:":
        "Valor de las transacciones con billetera móvil en Bolivia, 2022 a 2025, en miles de millones de BOB:",
      "Transactions by instrument in Bolivia, 2022 vs 2025, in millions:":
        "Transacciones por instrumento en Bolivia, 2022 frente a 2025, en millones:",
      "electronic fund transfers": "transferencias electrónicas de fondos",
      "mobile wallet": "billetera móvil",
      "electronic cards": "tarjetas electrónicas",
      "Mobile wallet share of retail payments in Bolivia:":
        "Participación de la billetera móvil en los pagos minoristas en Bolivia:",
      "share of transactions": "participación en transacciones",
      "share of value": "participación en valor",
      "Share of transactions": "Participación en transacciones",
      "Share of value": "Participación en valor",
      "Electronic transfers": "Transferencias electrónicas",
      "Electronic cards": "Tarjetas electrónicas",
      "Mobile wallet": "Billetera móvil",
      "BOB billions": "Miles de millones de BOB",
      "million transactions": "millones de transacciones",
      "million": "millones",
      "H1 2025": "1S 2025",
      "H1 2026": "1S 2026",
      " in 1S ": " en el 1S ",
      "4.5, 12.3, 27.5 and 72.0": "4.5; 12.3; 27.5 and 72.0",
      " to ": " a ",
      " and ": " y ",
    },
  },
  "auction-ranking-lab": {
    files: ["01-mechanisms.svg", "02-relevance-weight.svg", "03-prediction-error.svg"],
    phrases: {
      "Simulated change against ranking by bid only.": "Cambio simulado frente a ordenar solo por puja.",
      "Simulated clicks and platform revenue as relevance weight alpha goes from 0 to 2, indexed to bid only = 100. At alpha 2: clicks 140, revenue 78.":
        "Clics e ingresos de la plataforma simulados cuando el peso de la relevancia alfa va de 0 a 2, con índice solo puja = 100. Con alfa 2: clics 140, ingresos 78.",
      "Simulated change of Ad Rank against bid only as relevance prediction error grows from 0 to 1. With perfect prediction: clicks +39%, revenue +5%. With error 1.0: clicks +12%, revenue -26%.":
        "Cambio simulado de Ad Rank frente a solo puja cuando el error de predicción de relevancia crece de 0 a 1. Con predicción perfecta: clics +39%, ingresos +5%. Con error 1.0: clics +12%, ingresos -26%.",
      "Prediction error (std. dev. of log error)": "Error de predicción (desv. estándar del error en logaritmos)",
      "Relevance weight (alpha)": "Peso de la relevancia (alfa)",
      "Ad Rank + relevance floor": "Ad Rank + piso de relevancia",
      "Platform revenue": "Ingresos de la plataforma",
      "Avg relevance": "Relevancia promedio",
      "Clicks": "Clics",
      " at ": " con ",
    },
  },
  "digital-banking-cx-diagnostic": {
    files: ["01-problem-topics.svg", "02-frequency-severity.svg", "03-monthly-negative.svg"],
    padLeft: { "01-problem-topics.svg": 48 },
    phrases: {
      "Share of negative reviews that name a specific problem:":
        "Proporción de reseñas negativas que nombran un problema específico:",
      "Average severity (0-4) against negative reviews:": "Severidad promedio (0-4) frente a reseñas negativas:",
      "(%) by month:": "(%) por mes:",
      "Average severity (0-4)": "Severidad promedio (0-4)",
      "negative reviews, severity": "reseñas negativas, severidad",
      "Negative reviews (%)": "Reseñas negativas (%)",
      "Negative reviews": "Reseñas negativas",
      "Stability &amp; speed": "Estabilidad y velocidad",
      "Updates &amp; compatibility": "Actualizaciones y compatibilidad",
      "QR payments": "Pagos QR",
      "Login &amp; access": "Ingreso y acceso",
      "Other services": "Otros servicios",
      "Usability": "Usabilidad",
      "Transfers": "Transferencias",
      "Enrollment &amp; device": "Registro y dispositivo",
      "Cards &amp; FX": "Tarjetas y divisas",
      "Customer support": "Atención al cliente",
      "Security &amp; fraud": "Seguridad y fraude",
    },
  },
};

function toSpanishNumbers(text) {
  return text.replace(/\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+\.\d+/g, (n) =>
    n.replace(/[.,]/g, (c) => (c === "," ? "." : ",")),
  );
}

function translate(text, phrases) {
  let out = text;
  for (const en of Object.keys(phrases).sort((a, b) => b.length - a.length)) {
    out = out.split(en).join(phrases[en]);
  }
  return toSpanishNumbers(out);
}

// padLeft: extra room (px) on the left of a chart whose Spanish labels run longer.
function widenLeft(svg, px) {
  if (!px) return svg;
  return svg.replace(/viewBox="(\S+) (\S+) (\S+) (\S+)"/, (_, x, y, w, h) =>
    `viewBox="${Number(x) - px} ${y} ${Number(w) + px} ${h}"`);
}

for (const [slug, { files, phrases, padLeft = {} }] of Object.entries(CASES)) {
  const outDir = join(ROOT, slug, "charts/es");
  mkdirSync(outDir, { recursive: true });
  for (const file of files) {
    const svg = readFileSync(join(ROOT, slug, "charts", file), "utf8");
    const es = widenLeft(svg, padLeft[file])
      .replace(/aria-label="([^"]*)"/g, (_, t) => `aria-label="${translate(t, phrases)}"`)
      .replace(/>([^<>]+)</g, (_, t) => `>${translate(t, phrases)}<`);
    writeFileSync(join(outDir, file), es);
    console.log(`wrote ${slug}/charts/es/${file}`);
  }
}
