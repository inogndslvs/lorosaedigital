import Link from "next/link";
import { Check } from "lucide-react";

const pricingPlans = [
  {
    name: "Landing & Promo",
    description: "Diak liu ba lansamentu produtu ka kampanha badak.",
    price: "Kustom",
    features: [
      "Dezenhu responsivu pajina 1",
      "Otimiza copywriting",
      "Manutensaun fulan 6",
    ],
    featured: false,
  },
  {
    name: "Corporate Web",
    description: "Solusaun website kompletu ba identidade ita nia biznes.",
    price: "Kustom",
    features: [
      "Website korporativu multi-pajina",
      "Content Management System",
      "Integrasaun SEO basiku",
      "Suporte no update tinan 1",
    ],
    featured: true,
    badge: "Mais Popular",
  },
  {
    name: "Enterprise Portal",
    description: "Aplikasaun web custom ho feature komplexu.",
    price: "Kustom",
    features: [
      "Logika custom no DB kompletu",
      "Backend performansa aas",
      "Audit API no seguransa",
      "Suporte tekniku prioridade",
    ],
    featured: false,
  },
];

export function ServicesPricing() {
  return (
    <section className="py-16 md:py-20 reveal-up reveal-up-delay-1">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <h2 className="text-[1.9rem] font-semibold leading-tight tracking-tight sm:text-[2.3rem]">
            Paket Hakiak Website
          </h2>
          <div className="mt-4 h-1 w-16 rounded-full bg-[#1E9B84]" />
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-500">
            Hili paket ne'ebe diak liu ba ita nia objetivu digital.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3 lg:items-start">
          {pricingPlans.map((plan, index) => (
            <div
              key={plan.name}
              className={`group relative rounded-[26px] border p-6 shadow-[0_12px_24px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1.5 sm:p-8 reveal-up ${
                plan.featured
                  ? "border-[#0A5F4E] bg-[#065A48] text-white shadow-[0_18px_40px_rgba(6,90,72,0.18)] hover:shadow-[0_24px_52px_rgba(6,90,72,0.28)]"
                  : "border-[#E3EAE8] bg-white text-slate-900 hover:border-[#BCD8D1] hover:shadow-[0_18px_36px_rgba(15,23,42,0.10)]"
              }`}
              style={{ animationDelay: `${0.08 + index * 0.1}s` }}
            >
              {plan.featured && plan.badge ? (
                <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2AAE97] px-4 py-1.5 text-xs font-semibold text-white shadow-md">
                  {plan.badge}
                </div>
              ) : null}

              <h3 className="text-[1.45rem] font-semibold">{plan.name}</h3>
              <p className={`mt-3 text-sm leading-7 ${plan.featured ? "text-white/80" : "text-slate-500"}`}>
                {plan.description}
              </p>

              <div className="mt-6 text-[2rem] font-semibold tracking-tight">{plan.price}</div>

              <div className="mt-8 space-y-4">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <Check
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        plan.featured ? "text-[#7BE2D0]" : "text-[#1E9B84]"
                      }`}
                    />
                    <span className={`text-sm leading-6 ${plan.featured ? "text-white/85" : "text-slate-600"}`}>
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <Link
                href={`/kontak?paket=${encodeURIComponent(plan.name)}`}
                className={`mt-8 inline-flex w-full items-center justify-center rounded-xl px-5 py-3.5 text-sm font-semibold transition ${
                  plan.featured
                    ? "bg-[#2AAE97] text-white hover:opacity-90"
                    : "border border-[#1E9B84] bg-white text-[#1E9B84] hover:bg-[#F3FBF8]"
                }`}
              >
                Hili Paket
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
