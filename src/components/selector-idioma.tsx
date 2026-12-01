import { idiomas, type Idioma } from "@/i18n/config";

// Enlaces normales (no <Link>): al cambiar de idioma se recarga la página para que
// el script del tema vuelva a aplicar el modo elegido.

export function SelectorIdioma({ actual, etiqueta }: { actual: Idioma; etiqueta: string }) {
  return (
    <nav aria-label={etiqueta} className="flex rounded-full border border-border p-0.5 font-mono text-xs">
      {idiomas.map((idioma) => {
        const activo = idioma === actual;
        return (
          <a
            key={idioma}
            href={`/${idioma}`}
            hrefLang={idioma}
            aria-current={activo ? "page" : undefined}
            className={`rounded-full px-2.5 py-1 uppercase transition ${
              activo
                ? "bg-gradient-to-r from-accent-light via-accent to-accent-deep font-semibold text-on-accent"
                : "text-muted hover:text-foreground"
            }`}
          >
            {idioma}
          </a>
        );
      })}
    </nav>
  );
}
