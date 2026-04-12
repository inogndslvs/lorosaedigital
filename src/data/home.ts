export const homeNavItems = [
  { label: "Uma", href: "/" },
  { label: "Kona-ba Ami", href: "/tentang-kami" },
  { label: "Servisu", href: "/layanan" },
  { label: "Portofolio", href: "/portofolio" },
  { label: "Kontaktu", href: "/kontak" },
] as const;

export const homeHero = {
  badge: "Solusaun digital ne'ebe konfiavel",
  title: "Website profisional no solusaun digital ba",
  highlight: "Ita nia biznes",
  description:
    "Ami ajuda ita nia biznes kresi liu lalais ho prezensa digital ne'ebe modernu, responsivu, no konfiavel. Hahu transformasaun digital agora.",
  primaryCta: { label: "Konsultasaun gratis", href: "/kontak" },
  secondaryCta: { label: "Haree portofolio", href: "/portofolio" },
  image: {
    src: "/Body.png",
    alt: "Preview interior workspace",
  },
  stat: {
    title: "Projetu 100+ remata",
    subtitle: "Satisfasaun kliente 100%",
  },
} as const;

export const homeBenefits = {
  title: "Tansaa ita nia biznes presiza website?",
  items: [
    {
      icon: "shield-check",
      title: "Hasae kredibilidade",
      desc: "Biznes ho website haree profisional no konfiavel ba kliente foun.",
    },
    {
      icon: "globe",
      title: "Alkanse merkadu luas",
      desc: "Website permite ema buka informasaun husi fatin hotu, la iha limitasaun geografia.",
    },
    {
      icon: "clock",
      title: "Disponivel 24/7",
      desc: "Website servisu loron no kalan, maski kliente seidauk kontaktu ita.",
    },
    {
      icon: "arrow-right",
      title: "Marketing efetivu",
      desc: "Meiu promosaun ne'ebe fasil no bele medida, diak liu media print konvensional.",
    },
  ],
} as const;

export const homeServices = {
  eyebrow: "Ami Nia Servisu",
  title: "Solusaun digital kompletu",
  allServicesLink: { label: "Servisu hotu", href: "/layanan" },
  items: [
    {
      title: "Perfil Kompania",
      image:
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Hotel no Resort",
      image:
        "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Eskola no Kampus",
      image:
        "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "App kustom",
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
    },
  ],
} as const;

export const homeWhyUs = {
  title: "Tansaa hili Lorosae Digital?",
  description:
    "Ami la deit halo website, ami halo identidade digital ne'ebe fó rezultadu no kresimentu ba ita nia biznes.",
  items: [
    {
      icon: "sparkles",
      title: "Dezenhu eksklusivu",
      desc: "Dezenhu ida-idak halo khusus atu hatudu karakter unik ita nia brand.",
    },
    {
      icon: "layout-grid",
      title: "Performansa aas",
      desc: "Website lalais no ringan, otimiza ba skor Google PageSpeed ne'ebe boot.",
    },
    {
      icon: "monitor",
      title: "Dezenhu responsivu",
      desc: "Haree diak iha dispozitivu hotu, husi smartphone to'o desktop ekran boot.",
    },
    {
      icon: "wrench",
      title: "Suporte kontinyu",
      desc: "Ajuda tekniku ne'ebe responsivu no manutensaun regular atu website hela seguru.",
    },
  ],
} as const;

export const homeCta = {
  title: "Prontu atu hasa'e ita nia biznes ba nivel ida seluk?",
  description:
    "Mai ita koalia kona-ba ita nia projetu. Konsultasaun primeiru gratis, la iha obrigasaun.",
  whatsappLink: "https://wa.me/6281234567890",
  whatsappLabel: "Koalia iha WhatsApp",
} as const;

export const homeFooter = {
  description:
    "Software house profisional ne'ebe baseada iha Indonesia, foku ba kualidade, inovasaun, no rezultadu real ba kliente.",
  mainServices: [
    "Perfil Empreza",
    "Hotel no Resort",
    "Eskola no Kampus",
    "Aplikasaun Tuir Presiza",
  ],
  navigation: [
    { label: "Kona-ba Ami", href: "/tentang-kami" },
    { label: "Portofolio", href: "/portofolio" },
    { label: "Servisu", href: "/layanan" },
    { label: "Kontaktu", href: "/kontak" },
  ],
  contact: {
    location: "Jakarta, Indonesia",
    email: "hello@lorosaedigital.com",
    phone: "+62 812 3456 7890",
  },
  socials: ["Instagram", "LinkedIn", "Behance"],
  copyright: "© 2026 Lorosae Digital. Direitu hotu protejidu.",
} as const;
