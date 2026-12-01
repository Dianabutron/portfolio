# Portfolio

Portafolio personal de Diana Butron Callisaya, hecho con [Next.js](https://nextjs.org) (App Router), TypeScript y Tailwind CSS, y desplegado en [Vercel](https://vercel.com).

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
├── app/
│   ├── favicon.ico
│   └── [lang]/
│       ├── layout.tsx         # Layout raíz: idioma, metadatos y script del tema
│       ├── page.tsx           # Página principal (inicio, proyectos, sobre mí, contacto)
│       └── globals.css        # Tailwind y paletas de modo claro y oscuro
├── components/
│   ├── boton-tema.tsx         # Botón para alternar modo claro/oscuro
│   ├── script-tema.tsx        # Aplica el tema guardado antes de pintar la página
│   └── selector-idioma.tsx    # Selector ES / EN
├── data/
│   └── proyectos.ts           # Proyectos (texto en español e inglés)
├── i18n/
│   ├── config.ts              # Idiomas disponibles e idioma por defecto
│   └── diccionarios.ts        # Textos de la página en español e inglés
└── proxy.ts                   # Redirige "/" a /es o /en según el navegador
```

- **Textos:** edítalos en `src/i18n/diccionarios.ts`.
- **Proyectos:** edítalos en `src/data/proyectos.ts`.

## Idiomas

La página está en español (`/es`) e inglés (`/en`). Al entrar en `/`, se redirige al último idioma elegido o, si no hay, al idioma del navegador (español por defecto).

## Tema claro y oscuro

La primera vez se usa el tema del sistema. Si el visitante lo cambia con el botón, su elección se guarda en el navegador.

## Despliegue en Vercel

1. En [vercel.com/new](https://vercel.com/new), importa el repositorio `Dianabutron/portfolio`.
2. Vercel detecta Next.js automáticamente; no hace falta cambiar la configuración.
3. Cada push a `main` despliega a producción, y cada pull request genera una vista previa.

## Licencia

© Diana Butron Callisaya. Todos los derechos reservados.
