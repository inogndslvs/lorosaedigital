import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function AboutHero() {
  return (
    <section className="overflow-hidden reveal-up">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-20">
        <div className="order-2 lg:order-1 reveal-up reveal-up-delay-1">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#E7F7F2] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1E9B84]">
            <span className="h-2 w-2 rounded-full bg-[#1E9B84]" />
            Established 2015
          </div>

          <h1 className="max-w-2xl text-[2rem] font-semibold leading-[1.12] tracking-tight text-slate-900 sm:text-[2.5rem] md:text-[3.2rem]">
            Membangun Masa Depan <span className="text-[#1E9B84]">Digital Bersama Kami</span>
          </h1>

          <p className="mt-5 max-w-xl text-[15px] leading-7 text-slate-600 sm:text-base">
            Lorosae Digital adalah mitra teknologi yang berdedikasi untuk membantu bisnis
            bertransformasi melalui solusi perangkat lunak yang inovatif, efisien, dan tepat
            sasaran.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#cta"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1E9B84] px-5 py-4 text-sm font-semibold text-white shadow-[0_12px_24px_rgba(30,155,132,0.22)] transition hover:opacity-90"
            >
              Konsultasi Gratis
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="#team"
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Lihat Portfolio
            </Link>
          </div>
        </div>

        <div className="order-1 lg:order-2 reveal-up reveal-up-delay-2">
          <div className="mx-auto max-w-md lg:ml-auto lg:mr-0 lg:max-w-120">
            <div className="overflow-hidden rounded-[22px] bg-white shadow-[0_25px_60px_rgba(15,23,42,0.12)]">
              <Image
                src="/Body.png"
                alt="Lorosae Digital about hero"
                width={1000}
                height={840}
                className="h-70 w-full object-cover object-center sm:h-85 lg:h-105"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
