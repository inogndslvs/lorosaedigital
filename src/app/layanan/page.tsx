import type { Metadata } from "next";
import { HomeNavbar } from "@/components/home/home-navbar";
import { ServicesCards } from "@/components/services/services-cards";
import { ServicesCta } from "@/components/services/services-cta";
import { ServicesFooter } from "@/components/services/services-footer";
import { ServicesHero } from "@/components/services/services-hero";
import { ServicesPricing } from "@/components/services/services-pricing";
import { ServicesProcess } from "@/components/services/services-process";

export const metadata: Metadata = {
  title: "Layanan",
  description: "Layanan Lorosae Digital untuk pengembangan website, desain, dan strategi digital.",
};

export default function LayananPage() {
  return (
    <main className="min-h-screen bg-[#F6F8F7] text-slate-900">
      <HomeNavbar />
      <ServicesHero />
      <ServicesCards />
      <ServicesProcess />
      <ServicesPricing />
      <ServicesCta />
      <ServicesFooter />
    </main>
  );
}
