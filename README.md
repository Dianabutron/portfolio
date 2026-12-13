# Portfolio

Portafolio personal de Diana Butron-Callisaya, hecho con [Next.js](https://nextjs.org) (App Router), TypeScript y Tailwind CSS, y desplegado en [Vercel](https://vercel.com).

## Desarrollo local

Requisitos: Node.js 20.9 o superior.

```bash
npm install
npm run dev
```

Abre http://localhost:3000.

## Scripts

| Comando         | Qué hace                              |
| --------------- | ------------------------------------- |
| `npm run dev`   | Servidor de desarrollo                |
| `npm run build` | Build de producción                   |
| `npm run start` | Sirve el build de producción          |
| `npm run lint`  | Revisa el código con ESLint           |

## Estructura

```
src/
├── proxy.ts                       # Redirige / a /en o /es (cookie "lang", luego idioma del navegador)
├── app/
│   ├── globals.css                # Tailwind y paletas de modo claro y oscuro
│   └── [lang]/                    # Todas las páginas existen en /en y en /es
│       ├── layout.tsx             # Layout raíz: cabecera con selector EN/ES, pie, metadatos, tema
│       ├── page.tsx               # Portada: presentación, 4 casos destacados, experiencia, contacto
│       └── projects/
│           ├── page.tsx           # Listado de los 7 casos
│           └── [slug]/page.tsx    # Plantilla de cada caso de estudio
├── i18n/
│   ├── config.ts                  # Idiomas (en, es), idioma por defecto y localePath()
│   └── dictionary.ts              # Textos de la interfaz en inglés y español
├── components/                    # Cabecera, selector de idioma, pie, tarjetas, botón de tema…
└── content/
    ├── profile.ts                 # Nombre, titular, ubicación, disponibilidad y enlaces (en + es)
    ├── experience.ts              # Experiencia (cargo, empresa, 2 líneas de impacto) (en + es)
    ├── projects.ts                # Los 7 casos de estudio (inglés) y el orden de la portada
    └── projects.es.ts             # Textos en español que reemplazan a los de projects.ts
docs/
└── case-study-repo-README-template.md   # Plantilla de README para los repos de cada caso
```

## Contenido

El sitio está en inglés y en español. El selector EN/ES de la cabecera cambia de idioma sin salir de la página.

- **Textos de la interfaz:** en `src/i18n/dictionary.ts`.
- **Textos de los casos:** en inglés en `projects.ts`; en español en `projects.es.ts`, que solo reemplaza los campos traducidos (lo que falte se muestra en inglés).
- **Documentos y gráficos en español:** `content/case-studies/<slug>/docs/es/` y `charts/es/`. Cada documento en español conserva los mismos encabezados `## ` en el mismo orden que el inglés, porque las secciones se asignan por posición. Los gráficos en español se generan con `node scripts/charts/translate-es.mjs` a partir de los SVG en inglés.

- **Casos de estudio:** en `src/content/projects.ts`. Cada caso sigue el orden Context → Problem → Discovery → Decisions & trade-offs → Results → Learnings & next steps. Mientras un caso tenga `status: "draft"`, se muestra como borrador. Al completarlo, cambia a `"published"`.
- **Documentos de un caso:** los análisis en Markdown van en `content/case-studies/<slug>/`, con sus gráficos en `charts/`. En `projects.ts`, el campo `documents` indica qué secciones numeradas (`## 1. …`) van a cada parte de la plantilla. Los SVG locales se insertan en la página y siguen el tema claro/oscuro si usan las variables `--chart-*`.
- **Gráficos del caso 1:** se generan con `node scripts/charts/challenger-wallet.mjs` a partir de las tablas de `docs/01-market.md` (mismos datos del BCB que el repo del caso). Los documentos de `content/case-studies/challenger-wallet/docs/` son copia de https://github.com/Dianabutron/challenger-wallet: si cambian allá, se vuelven a copiar aquí.
- **Casos destacados en la portada:** se definen en `FEATURED_SLUGS`, dentro del mismo archivo.
- **Métricas:** cada resultado lleva un tipo (`business`, `simulated`, `analysis` o `test`). Las de simuladores se etiquetan como "Simulated · not a business result" ("Simulado · no es un resultado de negocio").
- **Reglas:** nunca nombres de empleadores ni de productos internos en los casos. Los casos 1 a 4 muestran la nota de ejercicio independiente.

## Tema claro y oscuro

La primera vez se usa el tema del sistema. Si el visitante lo cambia con el botón, su elección se guarda en el navegador.

## Despliegue en Vercel

1. En [vercel.com/new](https://vercel.com/new), importa el repositorio `Dianabutron/portfolio`.
2. Vercel detecta Next.js automáticamente; no hace falta cambiar la configuración.
3. Cada push a `main` despliega a producción, y cada pull request genera una vista previa.

## Licencia

© Diana Butron-Callisaya. Todos los derechos reservados.
