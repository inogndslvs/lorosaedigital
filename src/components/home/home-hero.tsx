import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { homeHero } from "@/data/home";

export function HomeHero() {
  return (
    <section id="beranda" className="relative overflow-hidden reveal-up">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-20">
        <div className="order-2 lg:order-1 reveal-up reveal-up-delay-1">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#E7F7F2] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1E9B84]">
            <span className="h-2 w-2 rounded-full bg-[#1E9B84]" />
            {homeHero.badge}
          </div>

          <h1 className="max-w-2xl text-[2rem] font-semibold leading-[1.12] tracking-tight text-slate-900 sm:text-[2.5rem] md:text-[3.2rem]">
            {homeHero.title} <span className="text-[#1E9B84]">{homeHero.highlight}</span>
          </h1>

          <p className="mt-5 max-w-xl text-[15px] leading-7 text-slate-600 sm:text-base">
            {homeHero.description}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href={homeHero.primaryCta.href}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1E9B84] px-5 py-4 text-sm font-semibold text-white shadow-[0_12px_24px_rgba(30,155,132,0.22)] transition hover:opacity-90"
            >
              {homeHero.primaryCta.label}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={homeHero.secondaryCta.href}
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              {homeHero.secondaryCta.label}
            </Link>
          </div>
        </div>

        <div className="order-1 lg:order-2 reveal-up reveal-up-delay-2">
          <div className="relative mx-auto max-w-md lg:ml-auto lg:mr-0 lg:max-w-lg">
            <div className="overflow-hidden rounded-[28px] border-4 border-white bg-white shadow-[0_30px_60px_rgba(15,23,42,0.12)]">
              <Image
                src={homeHero.image.src}
                alt={homeHero.image.alt}
                width={1000}
                height={860}
                className="h-auto w-full object-contain"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 70vw, 520px"
                priority
              />
            </div>

            <div className="absolute -bottom-6 left-4 right-4 rounded-2xl bg-white p-4 shadow-[0_20px_40px_rgba(15,23,42,0.16)] sm:left-auto sm:right-6 sm:w-62.5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E7F7F2] text-[#1E9B84]">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-900">{homeHero.stat.title}</div>
                  <div className="mt-1 text-xs text-slate-500">{homeHero.stat.subtitle}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
