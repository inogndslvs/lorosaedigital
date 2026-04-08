import { ArrowRight, Check, Globe, GraduationCap, LayoutTemplate, MonitorPlay } from "lucide-react";

const serviceCards = [
  {
    title: "Website Company Profile",
    description:
      "Membangun kredibilitas perusahaan Anda dengan website profesional yang informatif dan elegan.",
    icon: LayoutTemplate,
    points: ["Corporate Branding", "Responsive Design"],
  },
  {
    title: "Landing Page & Microsite",
    description:
      "Website satu halaman yang dioptimalkan khusus untuk kampanye pemasaran dan konversi tinggi.",
    icon: Globe,
    points: ["High Conversion Rate", "Campaign Focused"],
  },
  {
    title: "Website Sekolah & Edukasi",
    description:
      "Solusi portal informasi pendidikan lengkap dengan fitur manajemen pengumuman dan akademik.",
    icon: GraduationCap,
    points: ["School Management", "Portal Berita & Galeri"],
  },
  {
    title: "Custom Web Application",
    description:
      "Aplikasi berbasis web kustom untuk kebutuhan bisnis spesifik seperti ERP, CRM, atau Dashboard.",
    icon: MonitorPlay,
    points: ["Tailored Architecture", "API & DB Integration"],
  },
];

export function ServicesCards() {
  return (
    <section className="py-16 md:py-20 reveal-up reveal-up-delay-1">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <h2 className="text-[1.9rem] font-semibold leading-tight tracking-tight sm:text-[2.3rem]">
            Layanan Pembuatan Website
          </h2>
          <div className="mt-4 h-1 w-16 rounded-full bg-[#1E9B84]" />
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {serviceCards.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-3xl border border-[#E6ECEA] bg-white p-6 shadow-[0_10px_24px_rgba(15,23,42,0.03)] reveal-up"
                style={{ animationDelay: `${0.08 + index * 0.08}s` }}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF5F2] text-[#1E9B84]">
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="mt-6 text-[1.5rem] font-medium leading-snug text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-500">{item.description}</p>

                <div className="mt-6 space-y-2">
                  {item.points.map((point) => (
                    <div key={point} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1E9B84]" />
                      <span className="text-xs leading-6 text-slate-500">{point}</span>
                    </div>
                  ))}
                </div>

                <a href="#cta" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#1E9B84]">
                  Learn More
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
