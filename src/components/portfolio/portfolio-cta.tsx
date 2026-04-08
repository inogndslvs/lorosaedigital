import { MessageSquareText } from "lucide-react";

export function PortfolioCta() {
  return (
    <section id="cta" className="py-16 md:py-24 reveal-up reveal-up-delay-2">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-4xl bg-linear-to-br from-[#0F8D79] to-[#0B6F63] px-6 py-12 text-center text-white shadow-[0_30px_60px_rgba(15,23,42,0.16)] sm:px-10 md:px-16 md:py-16">
          <h2 className="mx-auto max-w-3xl text-[1.9rem] font-semibold leading-tight tracking-tight sm:text-[2.3rem] md:text-[2.7rem]">
            Siap Untuk Meningkatkan Bisnis Anda ke Level Berikutnya?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/85 sm:text-base">
            Ayo diskusikan proyek impian Anda dengan tim ahli kami. Konsultasi pertama sepenuhnya
            gratis tanpa komitmen apa pun.
          </p>

          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center justify-center gap-3 rounded-xl bg-white px-6 py-4 text-sm font-semibold text-slate-900 shadow-lg transition hover:-translate-y-px"
          >
            <MessageSquareText className="h-4 w-4" />
            Chat WhatsApp Kami
          </a>
        </div>
      </div>
    </section>
  );
}
