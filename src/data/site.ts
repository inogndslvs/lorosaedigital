import type { NavItem, PortfolioItem, ServiceItem } from "@/types/site";

export const companyProfile = {
  name: "Lorosae Digital",
  tagline: "Digital Partner untuk bisnis yang ingin tumbuh konsisten.",
  email: "hello@lorosaedigital.com",
  phone: "+62 812 0000 0000",
  location: "Kupang, Nusa Tenggara Timur",
};

export const navItems: NavItem[] = [
  { label: "Beranda", href: "/" },
  { label: "Layanan", href: "/layanan" },
  { label: "Portofolio", href: "/portofolio" },
  { label: "Tentang Kami", href: "/tentang-kami" },
  { label: "Kontak", href: "/kontak" },
];

export const serviceItems: ServiceItem[] = [
  {
    title: "Website Development",
    description:
      "Membangun website company profile, landing page, dan portal bisnis yang cepat, responsif, dan SEO-friendly.",
  },
  {
    title: "Brand & Visual Design",
    description:
      "Merancang identitas visual yang konsisten agar brand tampil profesional di semua kanal digital.",
  },
  {
    title: "Digital Strategy",
    description:
      "Menyusun strategi konten dan funnel digital agar aktivitas online lebih terarah dan terukur.",
  },
];

export const portfolioItems: PortfolioItem[] = [
  {
    name: "Website Company Profile - Industri Kreatif",
    category: "Web Development",
    summary:
      "Redesign website dengan fokus pada kejelasan layanan dan peningkatan konversi lead.",
  },
  {
    name: "Landing Page Campaign - Edukasi",
    category: "Campaign Page",
    summary:
      "Membuat landing page untuk kampanye pendaftaran dengan alur yang sederhana dan cepat.",
  },
  {
    name: "Brand Refresh - UMKM Lokal",
    category: "Brand Design",
    summary:
      "Penyegaran identitas visual untuk meningkatkan kredibilitas dan konsistensi brand.",
  },
];
