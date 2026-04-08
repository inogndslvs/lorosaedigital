import { Globe, LayoutGrid, MonitorSmartphone, Sparkles, Wrench } from "lucide-react";
import { homeWhyUs } from "@/data/home";

const iconMap = {
  sparkles: Sparkles,
  "layout-grid": LayoutGrid,
  monitor: MonitorSmartphone,
  wrench: Wrench,
} as const;

export function HomeWhyUs() {
  return (
    <section id="tentang" className="relative overflow-hidden bg-[#1E9B84] py-16 text-white md:py-20 reveal-up">
      <div className="pointer-events-none absolute -right-10 top-8 hidden opacity-10 md:block">
        <Globe className="h-70 w-70" strokeWidth={1} />
      </div>

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <h2 className="text-[1.9rem] font-semibold leading-tight tracking-tight sm:text-[2.3rem]">
            {homeWhyUs.title}
          </h2>
          <p className="mt-5 max-w-3xl text-[15px] leading-7 text-white/80 sm:text-base">
            {homeWhyUs.description}
          </p>
        </div>

        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          {homeWhyUs.items.map((item, index) => {
            const Icon = iconMap[item.icon];
            return (
              <div
                key={item.title}
                className="flex items-start gap-4 reveal-up"
                style={{ animationDelay: `${0.1 + index * 0.08}s` }}
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/12 text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/80">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
