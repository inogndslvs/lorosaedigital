import Image from "next/image";
import { ArrowRight, Building2 } from "lucide-react";

export function ContactMap() {
  return (
    <section className="pb-0 reveal-up reveal-up-delay-2">
      <div className="mx-auto max-w-400">
        <div className="relative overflow-hidden">
          <Image
            src="/Body.png"
            alt="Kunjungi kantor kami"
            width={1800}
            height={1080}
            className="h-80 w-full object-cover sm:h-105 lg:h-140"
          />

          <div className="absolute bottom-5 left-4 right-4 rounded-3xl border border-white/70 bg-white/95 p-5 shadow-[0_16px_40px_rgba(15,23,42,0.14)] backdrop-blur sm:bottom-8 sm:left-8 sm:max-w-md sm:p-6">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E7F7F2] text-[#1E9B84]">
                <Building2 className="h-5 w-5" />
              </div>

              <div>
                <h3 className="text-xl font-semibold text-slate-900">Kunjungi Kami</h3>
                <p className="mt-3 text-sm leading-7 text-slate-500">
                  Kami berada di lokasi strategis pusat bisnis Jakarta untuk memudahkan kolaborasi.
                </p>

                <a href="#" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#1E9B84]">
                  Buka di Google Maps
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
