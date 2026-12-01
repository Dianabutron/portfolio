import { notFound } from "next/navigation";
import { BotonTema } from "@/components/boton-tema";
import { SelectorIdioma } from "@/components/selector-idioma";
import { proyectos } from "@/data/proyectos";
import { esIdioma } from "@/i18n/config";
import { obtenerDiccionario } from "@/i18n/diccionarios";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!esIdioma(lang)) notFound();
  const t = obtenerDiccionario(lang);

  const secciones = [
    { id: "proyectos", nombre: t.nav.proyectos },
    { id: "sobre-mi", nombre: t.nav.sobreMi },
    { id: "contacto", nombre: t.nav.contacto },
  ];

  return (
    <>
      <header className="sticky top-0 z-20 border-b border-border bg-background/70 backdrop-blur">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-6">
          <a href="#inicio" className="shrink-0 text-sm font-semibold whitespace-nowrap min-[360px]:text-base">
            Diana <span className="text-accent">Butron-Callisaya</span>
          </a>
          <div className="flex items-center gap-2 min-[360px]:gap-3 sm:gap-6">
            <ul className="hidden gap-6 text-sm text-muted sm:flex">
              {secciones.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="transition-colors hover:text-accent-strong">
                    {s.nombre}
                  </a>
                </li>
              ))}
            </ul>
            <SelectorIdioma actual={lang} etiqueta={t.controles.idioma} />
            <BotonTema etiqueta={t.controles.cambiarTema} />
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section id="inicio" className="relative overflow-hidden">
          {/* Brillos difuminados de fondo */}
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute -top-32 right-[-10%] h-[28rem] w-[28rem] rounded-full bg-accent/30 blur-[120px] dark:bg-accent/30" />
            <div className="absolute top-40 left-[-15%] h-[22rem] w-[36rem] rotate-[-12deg] rounded-full bg-accent-light/25 blur-[100px] dark:bg-accent-light/15" />
            <div className="absolute bottom-[-8rem] right-1/4 h-64 w-[30rem] rounded-full bg-accent-deep/20 blur-[110px] dark:bg-accent-deep/40" />
            <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-background" />
          </div>

          <div className="relative mx-auto max-w-4xl px-4 py-24 sm:px-6 sm:py-32">
            <p className="font-mono text-sm tracking-widest text-accent-strong uppercase">{t.inicio.saludo}</p>
            <h1 className="titulo-brillo mt-3 text-5xl font-bold tracking-tight sm:text-7xl">
              Diana <span className="texto-degradado">Butron-Callisaya</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted">{t.inicio.frase}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#proyectos"
                className="rounded-full bg-gradient-to-r from-accent-light via-accent to-accent-deep px-6 py-3 text-sm font-semibold text-on-accent shadow-[0_0_30px_-6px_var(--accent)] transition hover:brightness-110"
              >
                {t.inicio.verProyectos}
              </a>
              <a
                href="#contacto"
                className="rounded-full border border-accent/40 bg-surface/60 px-6 py-3 text-sm font-medium transition hover:border-accent hover:text-accent-strong"
              >
                {t.inicio.contacto}
              </a>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <section id="proyectos" className="scroll-mt-20 py-16">
            <h2 className="titulo-brillo text-3xl font-semibold">{t.proyectos.titulo}</h2>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2">
              {proyectos.map((p) => {
                const texto = p.texto[lang];
                return (
                  <li
                    key={texto.titulo}
                    className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface p-6 shadow-sm transition hover:border-accent/60 dark:shadow-none"
                  >
                    <div
                      aria-hidden
                      className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-accent/0 blur-3xl transition group-hover:bg-accent/25"
                    />
                    <h3 className="relative text-lg font-medium">{texto.titulo}</h3>
                    <p className="relative mt-2 flex-1 text-sm text-muted">{texto.descripcion}</p>
                    <ul className="relative mt-4 flex flex-wrap gap-2">
                      {p.tecnologias.map((tec) => (
                        <li
                          key={tec}
                          className="rounded-full border border-accent/25 bg-accent/10 px-2.5 py-1 font-mono text-xs text-accent-strong"
                        >
                          {tec}
                        </li>
                      ))}
                    </ul>
                    {(p.enlace || p.repositorio) && (
                      <div className="relative mt-5 flex gap-4 text-sm">
                        {p.enlace && (
                          <a href={p.enlace} className="font-medium text-accent-strong hover:text-accent">
                            {t.proyectos.verProyecto} →
                          </a>
                        )}
                        {p.repositorio && (
                          <a href={p.repositorio} className="text-muted hover:text-foreground">
                            {t.proyectos.codigo}
                          </a>
                        )}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>

          <section id="sobre-mi" className="scroll-mt-20 py-16">
            <h2 className="titulo-brillo text-3xl font-semibold">{t.sobreMi.titulo}</h2>
            <div className="mt-6 max-w-2xl space-y-4 text-muted">
              {t.sobreMi.parrafos.map((parrafo) => (
                <p key={parrafo}>{parrafo}</p>
              ))}
            </div>
          </section>

          <section id="contacto" className="scroll-mt-20 py-16">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent-light via-accent to-accent-deep p-8 text-on-accent sm:p-12">
              <div aria-hidden className="pointer-events-none absolute -right-20 -bottom-24 h-72 w-72 rounded-full bg-black/25 blur-3xl" />
              <h2 className="relative text-3xl font-semibold">{t.contacto.titulo}</h2>
              <p className="relative mt-4 max-w-xl font-medium text-on-accent/80">{t.contacto.texto}</p>
              <div className="relative mt-6 flex flex-wrap gap-3 text-sm">
                <a
                  href="https://github.com/Dianabutron"
                  className="rounded-full bg-on-accent px-5 py-2.5 font-medium text-white transition hover:bg-on-accent/85"
                >
                  GitHub
                </a>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t border-border">
        <p className="mx-auto max-w-4xl px-4 py-8 text-sm text-muted sm:px-6">© Diana Butron-Callisaya</p>
      </footer>
    </>
  );
}
