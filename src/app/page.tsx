import { HomeBenefits } from "@/components/home/home-benefits";
import { HomeCta } from "@/components/home/home-cta";
import { HomeFooter } from "@/components/home/home-footer";
import { HomeHero } from "@/components/home/home-hero";
import { HomeNavbar } from "@/components/home/home-navbar";
import { HomeServices } from "@/components/home/home-services";
import { HomeWhyUs } from "@/components/home/home-why-us";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#F4F7F6] text-slate-900">
      <HomeNavbar />
      <HomeHero />
      <HomeBenefits />
      <HomeServices />
      <HomeWhyUs />
      <HomeCta />
      <HomeFooter />
    </main>
  );
}
