import { getProfile } from "@/content/profile";
import type { Locale } from "@/i18n/config";

export function SiteFooter({ locale }: { locale: Locale }) {
  const profile = getProfile(locale);
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>© {profile.name}</p>
        <p>
          {profile.location} · {profile.availability}
        </p>
      </div>
    </footer>
  );
}
