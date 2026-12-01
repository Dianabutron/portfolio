export const idiomas = ["es", "en"] as const;
export type Idioma = (typeof idiomas)[number];
export const idiomaPorDefecto: Idioma = "es";

export const esIdioma = (valor: string): valor is Idioma =>
  (idiomas as readonly string[]).includes(valor);
