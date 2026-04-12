import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, PhoneCall } from "lucide-react";

export function AboutFooter() {
  return (
    <footer className="border-t border-slate-200 bg-[#DDE7E3]">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo.svg" alt="Logo Lorosae Digital" width={36} height={36} className="h-9 w-9 object-contain" />
            <div className="text-lg font-semibold tracking-tight">
              <span className="text-slate-700">Lorosae</span>
              <span className="text-[#1E9B84]">Digital</span>
            </div>
          </Link>

          <p className="mt-5 max-w-xs text-sm leading-7 text-slate-500">
            Software house profisional ne'ebe baseada iha Indonesia, foku ba kualidade, inovasaun,
            no rezultadu real ba kliente.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-900">Servisu Prinsipal</h3>
          <ul className="mt-5 space-y-3 text-sm text-slate-500">
            <li>Perfil Empreza</li>
            <li>Hotel no Resort</li>
            <li>Eskola no Kampus</li>
            <li>Aplikasaun Tuir Presiza</li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-900">Navigasaun</h3>
          <ul className="mt-5 space-y-3 text-sm text-slate-500">
            <li>
              <Link href="/tentang-kami" className="hover:text-[#1E9B84]">
                Kona-ba Ami
              </Link>
            </li>
            <li>
              <Link href="/portofolio" className="hover:text-[#1E9B84]">
                Portofolio
              </Link>
            </li>
            <li>
              <Link href="/layanan" className="hover:text-[#1E9B84]">
                Servisu
              </Link>
            </li>
            <li>
              <Link href="/kontak" className="hover:text-[#1E9B84]">
                Kontaktu
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-900">Kontaktu Ami</h3>
          <ul className="mt-5 space-y-4 text-sm text-slate-500">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 text-[#1E9B84]" />
              <span>Jakarta, Indonesia</span>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 text-[#1E9B84]" />
              <span>hello@lorosaedigital.com</span>
            </li>
            <li className="flex items-start gap-3">
              <PhoneCall className="mt-0.5 h-4 w-4 text-[#1E9B84]" />
              <span>+62 812 3456 7890</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-300/80">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-6 text-xs text-slate-500 sm:px-6 sm:text-sm lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p>© 2026 Lorosae Digital. Direitu hotu protejidu.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-[#1E9B84]">
              Instagram
            </a>
            <a href="#" className="hover:text-[#1E9B84]">
              LinkedIn
            </a>
            <a href="#" className="hover:text-[#1E9B84]">
              Behance
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
