import type { NavItem, PortfolioItem, ServiceItem } from "@/types/site";

export const companyProfile = {
  name: "Lorosae Digital",
  tagline: "Parceiru digital ba biznes ne'ebe hakarak kresi konsistente.",
  email: "hello@lorosaedigital.com",
  phone: "+62 812 0000 0000",
  location: "Kupang, Nusa Tenggara Timur",
};

export const navItems: NavItem[] = [
  { label: "Uma", href: "/" },
  { label: "Servisu", href: "/layanan" },
  { label: "Portofolio", href: "/portofolio" },
  { label: "Kona-ba Ami", href: "/tentang-kami" },
  { label: "Kontaktu", href: "/kontak" },
];

export const serviceItems: ServiceItem[] = [
  {
    title: "Dezenvolvimentu Website",
    description:
      "Hakiak website perfil kompania, landing page, no portal biznes ne'ebe rapidu, responsivu, no SEO-friendly.",
  },
  {
    title: "Brand no Dezenhu Visual",
    description:
      "Halo identidade visual ne'ebe konsistente atu brand haree profisional iha kanal digital hotu.",
  },
  {
    title: "Estratejia Digital",
    description:
      "Hakiak estratejia kontentu no funnel digital atu atividade online bele medida no diretu.",
  },
];

export const portfolioItems: PortfolioItem[] = [
  {
    name: "Website Perfil Kompania - Industria Kreativu",
    category: "Web Development",
    summary:
      "Redesign website ho foku ba klaridade servisu no hasa'e konversaun lead.",
  },
  {
    name: "Landing Page Kampanha - Edukasaun",
    category: "Campaign Page",
    summary:
      "Halo landing page ba kampanha registrasaun ho dalan simple no rapidu.",
  },
  {
    name: "Brand Refresh - UMKM Lokal",
    category: "Brand Design",
    summary:
      "Atualiza identidade visual atu hasa'e kredibilidade no konsistensia brand.",
  },
];
