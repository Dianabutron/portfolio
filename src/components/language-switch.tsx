"use client";

import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/i18n/config";

/**
 * EN | ES switch that keeps the visitor on the same page in the other language.
 * Plain links (not <Link>): the language is part of the root layout, so the page
 * reloads and the theme script applies the saved light/dark mode again.
 */
export function LanguageSwitch({ current, label }: { current: Locale; label: string }) {
  const pathname = usePathname() ?? `/${current}`;
  const rest = pathname.replace(/^\/(en|es)(?=\/|$)/, "");

  return (
    <nav aria-label={label} className="flex shrink-0 rounded-full border border-border p-0.5 font-mono text-xs">
      {locales.map((locale) => {
        const active = locale === current;
        return (
          <a
            key={locale}
            href={`/${locale}${rest}`}
            hrefLang={locale}
            lang={locale}
            aria-current={active ? "page" : undefined}
            className={`rounded-full px-2 py-1 uppercase transition ${
              active
                ? "bg-gradient-to-r from-accent-light via-accent to-accent-deep font-semibold text-on-accent"
                : "text-muted hover:text-foreground"
            }`}
          >
            {locale}
          </a>
        );
      })}
    </nav>
  );
}
