import type { Metadata } from "next";
import { AboutCoreValues } from "@/components/about/about-core-values";
import { AboutCta } from "@/components/about/about-cta";
import { AboutFooter } from "@/components/about/about-footer";
import { AboutHero } from "@/components/about/about-hero";
import { AboutHistory } from "@/components/about/about-history";
import { AboutTeam } from "@/components/about/about-team";
import { AboutVisionMission } from "@/components/about/about-vision-mission";
import { HomeNavbar } from "@/components/home/home-navbar";

export const metadata: Metadata = {
  title: "Kona-ba Ami",
  description: "Profil no maneira serbisu tim Lorosae Digital.",
};

export default function TentangKamiPage() {
  return (
    <main className="min-h-screen bg-[#F4F7F6] text-slate-900">
      <HomeNavbar />
      <AboutHero />
      <AboutHistory />
      <AboutVisionMission />
      <AboutCoreValues />
      <AboutTeam />
      <AboutCta />
      <AboutFooter />
    </main>
  );
}
