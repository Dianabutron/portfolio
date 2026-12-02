import { profile } from "@/content/profile";

export function SiteFooter() {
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
