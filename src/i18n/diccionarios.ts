import type { Idioma } from "./config";

const es = {
  meta: {
    titulo: "Diana Butron-Callisaya — Portafolio",
    descripcion: "Portafolio personal de Diana Butron-Callisaya: proyectos, experiencia y contacto.",
  },
  nav: { proyectos: "Proyectos", sobreMi: "Sobre mí", contacto: "Contacto" },
  inicio: {
    saludo: "Hola, soy",
    frase: "Escribe aquí una frase que resuma a qué te dedicas y qué tipo de trabajo te interesa.",
    verProyectos: "Ver proyectos",
    contacto: "Contacto",
  },
  proyectos: { titulo: "Proyectos", verProyecto: "Ver proyecto", codigo: "Código" },
  sobreMi: {
    titulo: "Sobre mí",
    parrafos: [
      "Cuenta aquí tu trayectoria: dónde has trabajado o estudiado y qué te motiva.",
      "Puedes mencionar tus habilidades principales y lo que estás aprendiendo ahora.",
    ],
  },
  contacto: { titulo: "Contacto", texto: "¿Tienes un proyecto o una propuesta? Escríbeme." },
  controles: {
    idioma: "Idioma",
    cambiarTema: "Cambiar entre modo claro y oscuro",
  },
};

export type Diccionario = typeof es;

const en: Diccionario = {
  meta: {
    titulo: "Diana Butron-Callisaya — Portfolio",
    descripcion: "Diana Butron-Callisaya's personal portfolio: projects, experience and contact.",
  },
  nav: { proyectos: "Projects", sobreMi: "About", contacto: "Contact" },
  inicio: {
    saludo: "Hi, I'm",
    frase: "Write a sentence here that sums up what you do and the kind of work you're interested in.",
    verProyectos: "View projects",
    contacto: "Contact",
  },
  proyectos: { titulo: "Projects", verProyecto: "View project", codigo: "Code" },
  sobreMi: {
    titulo: "About me",
    parrafos: [
      "Tell your story here: where you've worked or studied and what drives you.",
      "You can mention your main skills and what you're learning right now.",
    ],
  },
  contacto: { titulo: "Contact", texto: "Have a project or an opportunity? Get in touch." },
  controles: {
    idioma: "Language",
    cambiarTema: "Toggle light and dark mode",
  },
};

const diccionarios: Record<Idioma, Diccionario> = { es, en };

export const obtenerDiccionario = (idioma: Idioma) => diccionarios[idioma];
