import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, PhoneCall } from "lucide-react";
import { homeFooter } from "@/data/home";

export function HomeFooter() {
  return (
    <footer className="border-t border-slate-200 bg-[#DDE7E3] reveal-up reveal-up-delay-2">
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
            {homeFooter.description}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-900">Servisu Prinsipal</h3>
          <ul className="mt-5 space-y-3 text-sm text-slate-500">
            {homeFooter.mainServices.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-900">Navigasaun</h3>
          <ul className="mt-5 space-y-3 text-sm text-slate-500">
            {homeFooter.navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-[#1E9B84]">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-900">Kontaktu Ami</h3>
          <ul className="mt-5 space-y-4 text-sm text-slate-500">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 text-[#1E9B84]" />
              <span>{homeFooter.contact.location}</span>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 text-[#1E9B84]" />
              <span>{homeFooter.contact.email}</span>
            </li>
            <li className="flex items-start gap-3">
              <PhoneCall className="mt-0.5 h-4 w-4 text-[#1E9B84]" />
              <span>{homeFooter.contact.phone}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-300/80">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-6 text-xs text-slate-500 sm:px-6 sm:text-sm lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p>{homeFooter.copyright}</p>
          <div className="flex items-center gap-4">
            {homeFooter.socials.map((social) => (
              <a key={social} href="#" className="hover:text-[#1E9B84]">
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
