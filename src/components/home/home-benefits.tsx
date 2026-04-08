import { ArrowRight, Clock3, Globe, ShieldCheck } from "lucide-react";
import { homeBenefits } from "@/data/home";

const iconMap = {
  "shield-check": ShieldCheck,
  globe: Globe,
  clock: Clock3,
  "arrow-right": ArrowRight,
} as const;

export function HomeBenefits() {
  return (
    <section className="py-16 md:py-20 reveal-up reveal-up-delay-1">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="text-[1.9rem] font-semibold leading-tight tracking-tight text-slate-900 sm:text-[2.3rem]">
            {homeBenefits.title}
          </h2>
          <div className="mt-4 h-1 w-16 rounded-full bg-[#1E9B84]" />
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {homeBenefits.items.map((item, index) => {
            const Icon = iconMap[item.icon];
            return (
              <div
                key={item.title}
                className="rounded-3xl bg-[#EAF4F1] p-6 shadow-[0_8px_20px_rgba(15,23,42,0.04)] reveal-up"
                style={{ animationDelay: `${0.1 + index * 0.08}s` }}
              >
                <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#1E9B84]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="max-w-45 text-[1.35rem] font-medium leading-snug text-slate-900">{item.title}</h3>
                <p className="mt-4 text-sm leading-6 text-slate-500">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
