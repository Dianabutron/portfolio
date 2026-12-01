import type { Idioma } from "@/i18n/config";

export type Proyecto = {
  texto: Record<Idioma, { titulo: string; descripcion: string }>;
  tecnologias: string[];
  enlace?: string;
  repositorio?: string;
};

// Reemplaza estos ejemplos con tus proyectos reales (texto en español e inglés).
export const proyectos: Proyecto[] = [
  {
    texto: {
      es: {
        titulo: "Proyecto uno",
        descripcion: "Descripción breve del proyecto, el problema que resuelve y tu papel en él.",
      },
      en: {
        titulo: "Project one",
        descripcion: "A short description of the project, the problem it solves and your role in it.",
      },
    },
    tecnologias: ["Next.js", "TypeScript", "Tailwind CSS"],
    enlace: "#",
    repositorio: "#",
  },
  {
    texto: {
      es: {
        titulo: "Proyecto dos",
        descripcion: "Descripción breve del proyecto, el problema que resuelve y tu papel en él.",
      },
      en: {
        titulo: "Project two",
        descripcion: "A short description of the project, the problem it solves and your role in it.",
      },
    },
    tecnologias: ["React", "Node.js"],
    enlace: "#",
  },
  {
    texto: {
      es: {
        titulo: "Proyecto tres",
        descripcion: "Descripción breve del proyecto, el problema que resuelve y tu papel en él.",
      },
      en: {
        titulo: "Project three",
        descripcion: "A short description of the project, the problem it solves and your role in it.",
      },
    },
    tecnologias: ["Figma", "UX Design"],
  },
];
