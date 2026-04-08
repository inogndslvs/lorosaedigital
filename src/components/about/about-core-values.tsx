import { ShieldCheck, Sparkles, Zap } from "lucide-react";

const coreValues = [
  {
    title: "Inovasi",
    description:
      "Menciptakan solusi baru untuk setiap tantangan digital yang dihadapi klien kami.",
    icon: Sparkles,
  },
  {
    title: "Integritas",
    description:
      "Menjunjung tinggi etika kerja, kejujuran, dan transparansi dalam setiap proyek.",
    icon: ShieldCheck,
  },
  {
    title: "Kualitas",
    description:
      "Memberikan standar pengerjaan terbaik untuk kepuasan maksimal pengguna.",
    icon: Zap,
  },
];

export function AboutCoreValues() {
  return (
    <section className="py-16 md:py-20 reveal-up reveal-up-delay-1">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <h2 className="text-[1.9rem] font-semibold leading-tight tracking-tight text-[#184F49] sm:text-[2.3rem]">
            Nilai Utama Kami
          </h2>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {coreValues.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-3xl border border-[#E7ECEA] bg-white p-8 shadow-[0_10px_24px_rgba(15,23,42,0.04)] reveal-up"
                style={{ animationDelay: `${0.1 + index * 0.08}s` }}
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EAF4F1] text-[#1E9B84]">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="mt-6 text-[1.4rem] font-medium text-slate-900">{item.title}</h3>

                <p className="mt-4 max-w-xs text-sm leading-7 text-slate-500">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
