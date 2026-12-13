import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectCard } from "@/components/project-card";
import { getExperience } from "@/content/experience";
import { getProfile } from "@/content/profile";
import { featuredProjects } from "@/content/projects";
import { isLocale, localePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang).home;
  const profile = getProfile(lang);
  const experience = getExperience(lang);
  const [first, ...rest] = featuredProjects(lang);

  return (
    <>
      <section id="top" className="relative overflow-hidden">
        {/* Soft background glows */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 right-[-10%] h-[28rem] w-[28rem] rounded-full bg-accent/30 blur-[120px] flotar" />
          <div className="absolute top-40 left-[-15%] h-[22rem] w-[36rem] rotate-[-12deg] rounded-full bg-accent-light/25 blur-[100px] dark:bg-accent-light/15 flotar-lento" />
          <div className="absolute right-1/4 bottom-[-8rem] h-64 w-[30rem] rounded-full bg-accent-deep/20 blur-[110px] dark:bg-accent-deep/40 flotar" />
          <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-background" />
        </div>

        <div className="relative mx-auto max-w-5xl px-4 pt-20 pb-16 sm:px-6 sm:pt-28">
          <p className="entrada font-mono text-sm tracking-widest text-accent-strong uppercase" style={{ "--i": 0 } as React.CSSProperties}>{profile.headline}</p>
          <h1 style={{ "--i": 1 } as React.CSSProperties} className="entrada titulo-brillo mt-3 text-5xl font-bold tracking-tight sm:text-7xl">
            Diana <span className="texto-degradado brillo">Butron-Callisaya</span>
          </h1>
          <p className="entrada mt-6 max-w-2xl text-lg text-muted" style={{ "--i": 2 } as React.CSSProperties}>{profile.tagline}</p>
          <ul className="entrada mt-6 flex flex-col gap-1.5 text-sm text-muted" style={{ "--i": 3 } as React.CSSProperties}>
            <li>{profile.current}</li>
            <li>{profile.education}</li>
            <li className="flex flex-wrap items-center gap-x-2">
              <span>{profile.location}</span>
              <span aria-hidden>·</span>
              <span className="font-medium text-accent-strong">{profile.availability}</span>
            </li>
          </ul>
          <div className="entrada mt-10 flex flex-wrap gap-3" style={{ "--i": 4 } as React.CSSProperties}>
            <a
              href="#case-studies"
              className="rounded-full bg-gradient-to-r from-accent-light via-accent to-accent-deep px-6 py-3 text-sm font-semibold text-on-accent shadow-[0_0_30px_-6px_var(--accent)] transition hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_0_40px_-4px_var(--accent)]"
            >
              {t.viewCases}
            </a>
            <a
              href="#contact"
              className="rounded-full border border-accent/40 bg-surface/60 px-6 py-3 text-sm font-medium transition hover:border-accent hover:text-accent-strong"
            >
              {t.contact}
            </a>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <section id="case-studies" className="scroll-mt-20 py-12">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="titulo-brillo text-3xl font-semibold">{t.caseStudies}</h2>
            <Link href={localePath(lang, "/projects")} className="text-sm font-medium text-accent-strong hover:text-accent">
              {t.allProjects}
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {first && (
              <div className="revelar sm:col-span-3">
                <ProjectCard project={first} locale={lang} highlight />
              </div>
            )}
            {rest.map((project) => (
              <div key={project.slug} className="revelar">
                <ProjectCard project={project} locale={lang} />
              </div>
            ))}
          </div>
        </section>

        <section id="experience" className="scroll-mt-20 py-12">
          <h2 className="titulo-brillo text-3xl font-semibold">{t.experience}</h2>
          <ol className="mt-8 divide-y divide-border border-y border-border">
            {experience.map((job) => (
              <li key={job.company} className="revelar grid gap-2 py-5 sm:grid-cols-[14rem_1fr] sm:gap-6">
                <div>
                  <p className="font-medium">{job.role}</p>
                  {job.scope && <p className="text-sm font-medium text-accent-strong">{job.scope}</p>}
                  <p className="text-sm text-muted">{job.company}</p>
                  <p className="mt-1 font-mono text-xs text-muted">{job.period}</p>
                </div>
                <ul className="space-y-1.5 text-sm text-muted">
                  {job.impact.map((line) => (
                    <li key={line} className="flex gap-2">
                      <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        <section id="contact" className="scroll-mt-20 py-12">
          <div className="revelar relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent-light via-accent to-accent-deep p-8 text-on-accent sm:p-12">
            <div aria-hidden className="pointer-events-none absolute -right-20 -bottom-24 h-72 w-72 rounded-full bg-black/25 blur-3xl" />
            <h2 className="relative text-3xl font-semibold">{t.letsTalk}</h2>
            <p className="relative mt-4 max-w-xl font-medium text-on-accent/80">
              {profile.location} · {profile.availability}. {t.openTo}
            </p>
            <div className="relative mt-6 flex flex-wrap gap-3 text-sm">
              {profile.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-full bg-on-accent px-5 py-2.5 font-medium text-white transition hover:bg-on-accent/85"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
