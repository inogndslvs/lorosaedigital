import type { Metadata } from "next";
import { HomeNavbar } from "@/components/home/home-navbar";
import { PortfolioCta } from "@/components/portfolio/portfolio-cta";
import { PortfolioFooter } from "@/components/portfolio/portfolio-footer";
import { PortfolioHero } from "@/components/portfolio/portfolio-hero";
import { PortfolioList } from "@/components/portfolio/portfolio-list";

export const metadata: Metadata = {
  title: "Portofolio",
  description: "Contoh proyek yang pernah dikerjakan Lorosae Digital.",
};

export default function PortofolioPage() {
  return (
    <main className="min-h-screen bg-[#F6F8F7] text-slate-900">
      <HomeNavbar />
      <PortfolioHero />
      <PortfolioList />
      <PortfolioCta />
      <PortfolioFooter />
    </main>
  );
}
