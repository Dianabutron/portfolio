export type Proyecto = {
  titulo: string;
  descripcion: string;
  tecnologias: string[];
  enlace?: string;
  repositorio?: string;
};

// Reemplaza estos ejemplos con tus proyectos reales.
export const proyectos: Proyecto[] = [
  {
    titulo: "Proyecto uno",
    descripcion: "Descripción breve del proyecto, el problema que resuelve y tu papel en él.",
    tecnologias: ["Next.js", "TypeScript", "Tailwind CSS"],
    enlace: "#",
    repositorio: "#",
  },
  {
    titulo: "Proyecto dos",
    descripcion: "Descripción breve del proyecto, el problema que resuelve y tu papel en él.",
    tecnologias: ["React", "Node.js"],
    enlace: "#",
  },
  {
    titulo: "Proyecto tres",
    descripcion: "Descripción breve del proyecto, el problema que resuelve y tu papel en él.",
    tecnologias: ["Figma", "Diseño UX"],
  },
];
