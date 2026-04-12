"use client";

import { FormEvent, useMemo, useState } from "react";
import Script from "next/script";
import { companyProfile } from "@/data/site";
import {
  Globe,
  Mail,
  MapPin,
  Phone,
  Send,
  Share2,
} from "lucide-react";

type ContactContentProps = {
  initialSubject?: string;
};

export function ContactContent({ initialSubject }: ContactContentProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  const buttonLabel = useMemo(() => {
    if (status === "loading") {
      return "Manda...";
    }

    return "Manda Mensajen";
  }, [status]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setFeedback("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      subject: String(formData.get("subject") ?? ""),
      message: String(formData.get("message") ?? ""),
      website: String(formData.get("website") ?? ""),
      turnstileToken: String(formData.get("cf-turnstile-response") ?? ""),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message || "La konsege manda mensajen. Favor koko fila.");
      }

      setStatus("success");
      setFeedback(result.message || "Mensajen manda ona. Tim ami sei kontaktu ita lalais.");
      form.reset();
    } catch (error) {
      setStatus("error");
      setFeedback(
        error instanceof Error
          ? error.message
          : "Iha problema kiik bainhira manda mensajen. Favor koko iha tempu seluk.",
      );
    }
  }

  return (
    <section className="py-14 md:py-20 reveal-up reveal-up-delay-1">
      {turnstileSiteKey ? (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js"
          strategy="afterInteractive"
          async
          defer
        />
      ) : null}

      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.6fr] lg:px-8">
        <aside className="reveal-up" style={{ animationDelay: "0.08s" }}>
          <h2 className="text-[1.9rem] font-semibold leading-tight tracking-tight sm:text-[2.3rem]">
            Informasaun Kontaktu
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-7 text-slate-500 sm:text-base">
            Favor kontaktu ami liu husi kanal sira ne'e ba konsultasaun gratis.
          </p>

          <div className="mt-8 space-y-7">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E7F7F2] text-[#1E9B84]">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-[#1E9B84]">Eskritorio Prinsipal</h3>
                <p className="mt-1 text-sm leading-7 text-slate-500 sm:text-base">
                  Jl. Sudirman No. 123, SCBD, Jakarta Selatan, Indonesia
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E7F7F2] text-[#1E9B84]">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-[#1E9B84]">Email Ami</h3>
                <p className="mt-1 text-sm leading-7 text-slate-500 sm:text-base">
                  {companyProfile.email}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E7F7F2] text-[#1E9B84]">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-[#1E9B84]">Telefona</h3>
                <p className="mt-1 text-sm leading-7 text-slate-500 sm:text-base">
                  +62 (21) 555-0123
                  <br />
                  WhatsApp: +62 812-3456-7890
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-slate-200 pt-7">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-400">Tuir Ami</p>

            <div className="mt-5 flex items-center gap-3">
              <a
                href="#"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition hover:border-[#1E9B84] hover:text-[#1E9B84]"
              >
                <Share2 className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition hover:border-[#1E9B84] hover:text-[#1E9B84]"
              >
                <Globe className="h-4 w-4" />
              </a>
            </div>
          </div>
        </aside>

        <div
          className="rounded-[28px] border border-[#E4EBE8] bg-white p-6 shadow-[0_16px_40px_rgba(15,23,42,0.04)] sm:p-8 md:p-10 reveal-up"
          style={{ animationDelay: "0.16s" }}
        >
          <h2 className="text-[1.8rem] font-semibold tracking-tight text-[#1E9B84]">Manda Mensajen</h2>

          <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-3 block text-sm font-semibold text-slate-700">
                  Naran kompletu
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Hatama ita nia naran"
                  required
                  minLength={2}
                  maxLength={80}
                  className="h-14 w-full rounded-2xl border border-[#E3E8EF] bg-[#F7F8FC] px-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-[#1E9B84] focus:bg-white"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-3 block text-sm font-semibold text-slate-700">
                  Endereso email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="nama@perusahaan.com"
                  required
                  maxLength={120}
                  className="h-14 w-full rounded-2xl border border-[#E3E8EF] bg-[#F7F8FC] px-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-[#1E9B84] focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="mb-3 block text-sm font-semibold text-slate-700">
                  Subjek
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                defaultValue={initialSubject}
                  placeholder="Ita hakarak koalia kona-ba saida?"
                required
                minLength={3}
                maxLength={120}
                className="h-14 w-full rounded-2xl border border-[#E3E8EF] bg-[#F7F8FC] px-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-[#1E9B84] focus:bg-white"
              />
            </div>

            <div>
              <label htmlFor="message" className="mb-3 block text-sm font-semibold text-slate-700">
                  Mensajen
              </label>
              <textarea
                id="message"
                name="message"
                rows={7}
                placeholder="Hakerek detallu projetu ka pergunta ita..."
                required
                minLength={10}
                maxLength={2000}
                className="w-full rounded-2xl border border-[#E3E8EF] bg-[#F7F8FC] px-4 py-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-[#1E9B84] focus:bg-white"
              />
            </div>

            {turnstileSiteKey ? (
              <div
                className="cf-turnstile"
                data-sitekey={turnstileSiteKey}
                data-theme="light"
                data-size="normal"
              />
            ) : null}

            {feedback ? (
              <p
                className={`text-sm ${
                  status === "success" ? "text-emerald-700" : "text-rose-600"
                }`}
                role="status"
              >
                {feedback}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={status === "loading"}
              className="inline-flex items-center gap-2 rounded-xl bg-[#1E9B84] px-8 py-4 text-sm font-semibold text-white shadow-[0_12px_24px_rgba(30,155,132,0.22)] transition hover:opacity-90"
            >
              {buttonLabel}
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
