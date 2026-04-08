import { companyProfile } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="mt-12 border-t border-black/10 py-8 text-sm text-(--foreground)/75">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <p>{companyProfile.name}</p>
        <p>
          {companyProfile.location} · {companyProfile.email}
        </p>
      </div>
    </footer>
  );
}
