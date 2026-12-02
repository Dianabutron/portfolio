// Builds the SVG charts for the wallet-module-concept case study.
// Data: the tables in content/case-studies/wallet-module-concept/01-market.md (source: BCB).
// Run: node scripts/charts/wallet-module-concept.mjs
//
// Colors use the site's CSS variables (the SVGs are inlined in the page, so they follow
// light/dark mode) with hex fallbacks for viewing the files on their own.
// Palette validated with the dataviz validator (light and dark surfaces).

import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "../../content/case-studies/wallet-module-concept/charts");

const C = {
  latest: "var(--chart-1, #e8590c)",
  earlier: "var(--chart-2, #2f74c8)",
  text: "var(--chart-text, #6e6058)",
  strong: "var(--chart-text-strong, #1c130e)",
  grid: "var(--chart-grid, #ecdfd3)",
  surface: "var(--chart-surface, #ffffff)",
};

const W = 640;
const H = 340;
const M = { top: 56, right: 16, bottom: 44, left: 52 };
const PW = W - M.left - M.right;
const PH = H - M.top - M.bottom;
const FONT = `font-family="inherit" font-size="12"`;

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Bar with a 4px rounded top, anchored square to the baseline. */
function bar(x, y, w, h, fill, title) {
  const r = Math.min(4, w / 2, h);
  const d = `M${x},${y + h} V${y + r} Q${x},${y} ${x + r},${y} H${x + w - r} Q${x + w},${y} ${x + w},${y + r} V${y + h} Z`;
  return `<path d="${d}" style="fill:${fill}"><title>${esc(title)}</title></path>`;
}

function yAxis(max, step, fmt) {
  let s = "";
  for (let v = 0; v <= max; v += step) {
    const y = M.top + PH - (v / max) * PH;
    s += `<line x1="${M.left}" x2="${W - M.right}" y1="${y}" y2="${y}" style="stroke:${C.grid}" stroke-width="1" />`;
    s += `<text x="${M.left - 8}" y="${y + 4}" text-anchor="end" style="fill:${C.text}" ${FONT}>${fmt(v)}</text>`;
  }
  return s;
}

function legend(items) {
  let x = M.left;
  return items
    .map(([label, color]) => {
      const out = `<rect x="${x}" y="${M.top - 30}" width="12" height="12" rx="3" style="fill:${color}" /><text x="${x + 18}" y="${M.top - 20}" style="fill:${C.text}" ${FONT}>${esc(label)}</text>`;
      x += 18 + label.length * 7 + 20;
      return out;
    })
    .join("");
}

function svg(label, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}">\n${body}\n</svg>\n`;
}

/** Single series over time. */
function chartValue() {
  const data = [
    ["2022", 4519],
    ["2023", 12349],
    ["2024", 27501],
    ["2025", 71980],
  ];
  const max = 80000;
  const band = PW / data.length;
  const bw = Math.min(72, band * 0.55);
  let body = yAxis(max, 20000, (v) => (v === 0 ? "0" : `${v / 1000}`));
  body += `<text x="${M.left}" y="${M.top - 20}" style="fill:${C.text}" ${FONT}>BOB billions</text>`;
  data.forEach(([year, v], i) => {
    const x = M.left + band * i + (band - bw) / 2;
    const h = (v / max) * PH;
    const y = M.top + PH - h;
    body += bar(x, y, bw, h, C.latest, `${year}: BOB ${v.toLocaleString("en-US")} million`);
    body += `<text x="${x + bw / 2}" y="${M.top + PH + 20}" text-anchor="middle" style="fill:${C.text}" ${FONT}>${year}</text>`;
    if (i === 0 || i === data.length - 1) {
      body += `<text x="${x + bw / 2}" y="${y - 8}" text-anchor="middle" font-weight="600" style="fill:${C.strong}" ${FONT}>${(v / 1000).toFixed(1)}</text>`;
    }
  });
  return svg("Mobile wallet transaction value in Bolivia, 2022 to 2025, in BOB billions: 4.5, 12.3, 27.5 and 72.0.", body);
}

/** Grouped bars: two periods per category, one y-axis. */
function chartGrouped({ label, categories, series, max, step, fmt, valueFmt, unit, labelSeries }) {
  const band = PW / categories.length;
  const bw = Math.min(56, (band * 0.7) / series.length);
  const gap = 2;
  const groupW = bw * series.length + gap * (series.length - 1);
  let body = yAxis(max, step, fmt);
  body += legend(series.map((s) => [s.name, s.color]));
  categories.forEach((cat, ci) => {
    const gx = M.left + band * ci + (band - groupW) / 2;
    series.forEach((s, si) => {
      const v = s.values[ci];
      const x = gx + si * (bw + gap);
      const h = (v / max) * PH;
      const y = M.top + PH - h;
      body += bar(x, y, bw, h, s.color, `${cat} · ${s.name}: ${valueFmt(v)}${unit}`);
      if (labelSeries.includes(si)) {
        body += `<text x="${x + bw / 2}" y="${y - 8}" text-anchor="middle" font-weight="600" style="fill:${C.strong}" ${FONT}>${valueFmt(v)}</text>`;
      }
    });
    body += `<text x="${M.left + band * ci + band / 2}" y="${M.top + PH + 20}" text-anchor="middle" style="fill:${C.text}" ${FONT}>${esc(cat)}</text>`;
  });
  return svg(label, body);
}

const charts = {
  "01-valor-billetera-movil.svg": chartValue(),
  "02-operaciones-por-instrumento.svg": chartGrouped({
    label:
      "Transactions by instrument in Bolivia, 2022 vs 2025, in millions: electronic fund transfers 141.1 to 1,036.4; mobile wallet 62.4 to 691.3; electronic cards 83.3 to 76.6.",
    categories: ["Electronic transfers", "Mobile wallet", "Electronic cards"],
    series: [
      { name: "2022", color: C.earlier, values: [141.1, 62.4, 83.3] },
      { name: "2025", color: C.latest, values: [1036.4, 691.3, 76.6] },
    ],
    max: 1200,
    step: 300,
    fmt: (v) => v.toLocaleString("en-US"),
    valueFmt: (v) => v.toLocaleString("en-US", { maximumFractionDigits: 1 }),
    unit: " million transactions",
    labelSeries: [0, 1],
  }),
  "04-participacion-pagos-minoristas.svg": chartGrouped({
    label:
      "Mobile wallet share of retail payments in Bolivia: share of transactions 37.0% in H1 2025 and 41.8% in H1 2026; share of value 4.2% and 7.7%.",
    categories: ["Share of transactions", "Share of value"],
    series: [
      { name: "H1 2025", color: C.earlier, values: [37.0, 4.2] },
      { name: "H1 2026", color: C.latest, values: [41.8, 7.7] },
    ],
    max: 50,
    step: 10,
    fmt: (v) => `${v}%`,
    valueFmt: (v) => `${v.toFixed(1)}%`,
    unit: "",
    labelSeries: [0, 1],
  }),
};

for (const [name, content] of Object.entries(charts)) {
  writeFileSync(join(OUT, name), content);
  console.log("wrote", name);
}
