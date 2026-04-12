"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { homeNavItems } from "@/data/home";

export function HomeNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-[#F4F7F6]/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logo.svg" alt="Logo Lorosae Digital" width={36} height={36} className="h-9 w-9 object-contain" priority />
          <div className="text-lg font-semibold tracking-tight">
            <span className="text-slate-700">Lorosae</span>
            <span className="text-[#1E9B84]">Digital</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {homeNavItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition ${
                isActive(item.href)
                  ? "text-[#1E9B84]"
                  : "text-slate-700 hover:text-[#1E9B84]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link
            href="/kontak"
            className="inline-flex items-center rounded-xl bg-[#1E9B84] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_20px_rgba(30,155,132,0.25)] transition hover:opacity-90"
          >
            Hahu Projetu
          </Link>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 md:hidden"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
            {homeNavItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-3 text-sm font-medium transition ${
                  isActive(item.href)
                    ? "bg-[#E7F7F2] text-[#1E9B84]"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/kontak"
              className="mt-2 inline-flex items-center justify-center rounded-xl bg-[#1E9B84] px-4 py-3 text-sm font-semibold text-white"
              onClick={() => setMobileMenuOpen(false)}
            >
              Hahu Projetu
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
