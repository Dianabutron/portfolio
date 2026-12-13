import Link from "next/link";
import { LanguageSwitch } from "@/components/language-switch";
import { ThemeToggle } from "@/components/theme-toggle";
import { localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";

export function SiteHeader({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).nav;
  const nav = [
    { href: localePath(locale, "/projects"), label: t.projects },
    { href: `${localePath(locale)}#experience`, label: t.experience },
    { href: `${localePath(locale)}#contact`, label: t.contact },
  ];

  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/70 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-4 py-3 sm:px-6">
        <Link
          href={localePath(locale)}
          className="min-w-0 truncate text-sm font-semibold whitespace-nowrap min-[400px]:text-base"
        >
          Diana <span className="text-accent">Butron-Callisaya</span>
        </Link>
        <div className="flex shrink-0 items-center gap-2 sm:gap-5">
          <ul className="hidden gap-6 text-sm text-muted md:flex">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-accent-strong">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={nav[0].href}
            className="hidden text-sm text-muted transition-colors hover:text-accent-strong min-[480px]:block md:hidden"
          >
            {t.projects}
          </Link>
          <LanguageSwitch current={locale} label={t.language} />
          <ThemeToggle label={t.theme} />
        </div>
      </div>
    </header>
  );
}
