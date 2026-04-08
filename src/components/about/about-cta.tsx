import { PhoneCall } from "lucide-react";

export function AboutCta() {
  return (
    <section id="cta" className="overflow-hidden bg-[#1E9B84] py-16 text-white md:py-20 reveal-up reveal-up-delay-2">
      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute -left-16 top-0 h-40 w-40 rounded-full bg-white/10 blur-sm" />
        <div className="pointer-events-none absolute -bottom-10 right-0 h-48 w-72 rounded-full bg-white/10 blur-sm" />

        <div className="relative mx-auto max-w-4xl text-center">
          <h2 className="text-[2rem] font-semibold leading-tight tracking-tight sm:text-[2.5rem] md:text-[2.9rem]">
            Siap Membangun Website atau Solusi Digital untuk Bisnis Anda?
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-sm leading-7 text-white/85 sm:text-base">
            Konsultasikan kebutuhan bisnis atau lembaga Anda bersama Lorosae Digital. Kami siap
            membantu Anda memiliki website dan solusi digital yang profesional, modern, dan sesuai
            kebutuhan.
          </p>

          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center justify-center gap-3 rounded-xl bg-white px-6 py-4 text-sm font-semibold text-slate-900 shadow-lg transition hover:-translate-y-px"
          >
            <PhoneCall className="h-4 w-4" />
            Chat WhatsApp Kami
          </a>
        </div>
      </div>
    </section>
  );
}
