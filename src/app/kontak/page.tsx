import type { Metadata } from "next";
import { ContactContent } from "@/components/contact/contact-content";
import { ContactFooter } from "@/components/contact/contact-footer";
import { ContactHero } from "@/components/contact/contact-hero";
import { ContactMap } from "@/components/contact/contact-map";
import { HomeNavbar } from "@/components/home/home-navbar";

export const metadata: Metadata = {
  title: "Kontaktu",
  description: "Kontaktu Lorosae Digital atu diskute ita nia kebutuhan digital biznes.",
};

type KontakPageProps = {
  searchParams?: Promise<{
    paket?: string | string[];
  }>;
};

export default async function KontakPage({ searchParams }: KontakPageProps) {
  const resolvedSearchParams = await searchParams;
  const paketParam = resolvedSearchParams?.paket;
  const selectedPackage = Array.isArray(paketParam) ? paketParam[0] : paketParam;
  const initialSubject = selectedPackage
    ? `Konsultasi Paket: ${selectedPackage}`
    : undefined;

  return (
    <main className="min-h-screen bg-[#F4F7F6] text-slate-900">
      <HomeNavbar />
      <ContactHero />
      <ContactContent initialSubject={initialSubject} />
      <ContactMap />
      <ContactFooter />
    </main>
  );
}
