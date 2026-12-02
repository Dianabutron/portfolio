import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";

const nav = [
  { href: "/projects", label: "Projects" },
  { href: "/#experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/70 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="shrink-0 text-sm font-semibold whitespace-nowrap min-[360px]:text-base">
          Diana <span className="text-accent">Butron-Callisaya</span>
        </Link>
        <div className="flex items-center gap-3 sm:gap-6">
          <ul className="hidden gap-6 text-sm text-muted sm:flex">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-accent-strong">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/projects" className="text-sm text-muted transition-colors hover:text-accent-strong sm:hidden">
            Projects
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
