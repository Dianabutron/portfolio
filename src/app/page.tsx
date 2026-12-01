import { proyectos } from "@/data/proyectos";

const secciones = [
  { id: "proyectos", nombre: "Proyectos" },
  { id: "sobre-mi", nombre: "Sobre mí" },
  { id: "contacto", nombre: "Contacto" },
];

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur">
        <nav className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4 sm:px-6">
          <a href="#inicio" className="font-semibold">
            Diana Butrón
          </a>
          <ul className="flex gap-4 text-sm text-muted sm:gap-6">
            {secciones.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="hover:text-foreground">
                  {s.nombre}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 sm:px-6">
        <section id="inicio" className="py-24 sm:py-32">
          <p className="font-mono text-sm text-muted">Hola, soy</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-6xl">Diana Butrón</h1>
          <p className="mt-6 max-w-2xl text-lg text-muted">
            Escribe aquí una frase que resuma a qué te dedicas y qué tipo de trabajo te interesa.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#proyectos"
              className="rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background hover:opacity-90"
            >
              Ver proyectos
            </a>
            <a
              href="#contacto"
              className="rounded-full border border-border px-5 py-2.5 text-sm font-medium hover:bg-foreground/5"
            >
              Contacto
            </a>
          </div>
        </section>

        <section id="proyectos" className="scroll-mt-20 py-16">
          <h2 className="text-2xl font-semibold">Proyectos</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2">
            {proyectos.map((p) => (
              <li key={p.titulo} className="flex flex-col rounded-2xl border border-border p-6">
                <h3 className="text-lg font-medium">{p.titulo}</h3>
                <p className="mt-2 flex-1 text-sm text-muted">{p.descripcion}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {p.tecnologias.map((t) => (
                    <li key={t} className="rounded-full bg-foreground/5 px-2.5 py-1 font-mono text-xs">
                      {t}
                    </li>
                  ))}
                </ul>
                {(p.enlace || p.repositorio) && (
                  <div className="mt-4 flex gap-4 text-sm">
                    {p.enlace && (
                      <a href={p.enlace} className="underline underline-offset-4 hover:text-muted">
                        Ver proyecto
                      </a>
                    )}
                    {p.repositorio && (
                      <a href={p.repositorio} className="underline underline-offset-4 hover:text-muted">
                        Código
                      </a>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section id="sobre-mi" className="scroll-mt-20 py-16">
          <h2 className="text-2xl font-semibold">Sobre mí</h2>
          <div className="mt-6 max-w-2xl space-y-4 text-muted">
            <p>Cuenta aquí tu trayectoria: dónde has trabajado o estudiado y qué te motiva.</p>
            <p>Puedes mencionar tus habilidades principales y lo que estás aprendiendo ahora.</p>
          </div>
        </section>

        <section id="contacto" className="scroll-mt-20 py-16">
          <h2 className="text-2xl font-semibold">Contacto</h2>
          <p className="mt-6 max-w-2xl text-muted">
            ¿Tienes un proyecto o una propuesta? Escríbeme.
          </p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            <a
              href="https://github.com/Dianabutron"
              className="underline underline-offset-4 hover:text-muted"
            >
              GitHub
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <p className="mx-auto max-w-4xl px-4 py-8 text-sm text-muted sm:px-6">© Diana Butrón</p>
      </footer>
    </>
  );
}
