# Portfolio

Portafolio personal de Diana Butrón, hecho con [Next.js](https://nextjs.org) (App Router), TypeScript y Tailwind CSS, y desplegado en [Vercel](https://vercel.com).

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
│   ├── layout.tsx    # Layout raíz, fuentes y metadatos
│   ├── page.tsx      # Página principal (inicio, proyectos, sobre mí, contacto)
│   └── globals.css   # Tailwind y colores del tema
└── data/
    └── proyectos.ts  # Lista de proyectos que se muestran en la página
```

Para añadir o editar proyectos, modifica `src/data/proyectos.ts`.

## Despliegue en Vercel

1. En [vercel.com/new](https://vercel.com/new), importa el repositorio `Dianabutron/portfolio`.
2. Vercel detecta Next.js automáticamente; no hace falta cambiar la configuración.
3. Cada push a `main` despliega a producción, y cada pull request genera una vista previa.

## Licencia

© Diana Butrón. Todos los derechos reservados.
