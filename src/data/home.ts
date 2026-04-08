export const homeNavItems = [
  { label: "Beranda", href: "/" },
  { label: "Tentang Kami", href: "/tentang-kami" },
  { label: "Layanan", href: "/layanan" },
  { label: "Portofolio", href: "/portofolio" },
  { label: "Kontak", href: "/kontak" },
] as const;

export const homeHero = {
  badge: "Solusi Digital Terpercaya",
  title: "Website Profesional dan Solusi Digital untuk",
  highlight: "Bisnis Anda",
  description:
    "Kami membantu bisnis Anda tumbuh lebih cepat dengan kehadiran digital yang modern, responsif, dan terpercaya. Mulai transformasi digital Anda hari ini.",
  primaryCta: { label: "Konsultasi Gratis", href: "/kontak" },
  secondaryCta: { label: "Lihat Portfolio", href: "/portofolio" },
  image: {
    src: "/Body.png",
    alt: "Preview interior workspace",
  },
  stat: {
    title: "100+ Proyek Selesai",
    subtitle: "Kepuasan Client 100%",
  },
} as const;

export const homeBenefits = {
  title: "Mengapa Bisnis Anda Membutuhkan Website?",
  items: [
    {
      icon: "shield-check",
      title: "Meningkatkan Kredibilitas",
      desc: "Bisnis dengan website terlihat lebih profesional dan lebih dipercaya oleh calon pelanggan.",
    },
    {
      icon: "globe",
      title: "Jangkauan Pasar Luas",
      desc: "Website memungkinkan bisnis Anda diakses dari mana saja, tanpa batas geografis.",
    },
    {
      icon: "clock",
      title: "Tersedia 24/7",
      desc: "Website bekerja untuk Anda siang dan malam, meski pelanggan belum sempat menghubungi Anda.",
    },
    {
      icon: "arrow-right",
      title: "Pemasaran Efektif",
      desc: "Sarana promosi yang jauh lebih mudah dan terukur dibanding media cetak konvensional.",
    },
  ],
} as const;

export const homeServices = {
  eyebrow: "Layanan Kami",
  title: "Solusi Digital End-to-End",
  allServicesLink: { label: "Semua Layanan", href: "/layanan" },
  items: [
    {
      title: "Company Profile",
      image:
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Hotel & Resort",
      image:
        "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Sekolah & Kampus",
      image:
        "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Custom App",
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80",
    },
  ],
} as const;

export const homeWhyUs = {
  title: "Mengapa Memilih Lorosae Digital?",
  description:
    "Kami tidak hanya membangun website, kami membangun identitas digital yang berorientasi pada hasil dan pertumbuhan bisnis Anda.",
  items: [
    {
      icon: "sparkles",
      title: "Desain Eksklusif",
      desc: "Setiap desain dibuat khusus untuk mencerminkan karakter unik brand Anda.",
    },
    {
      icon: "layout-grid",
      title: "Performa Tinggi",
      desc: "Website cepat dan ringan, dioptimalkan untuk skor Google PageSpeed yang maksimal.",
    },
    {
      icon: "monitor",
      title: "Responsive Design",
      desc: "Tampilan sempurna di semua perangkat, mulai dari smartphone hingga desktop layar lebar.",
    },
    {
      icon: "wrench",
      title: "Support Lifetime",
      desc: "Bantuan teknis yang responsif dan pemeliharaan berkala untuk menjaga website tetap aman.",
    },
  ],
} as const;

export const homeCta = {
  title: "Siap Untuk Meningkatkan Bisnis Anda ke Level Berikutnya?",
  description:
    "Ayo diskusikan proyek impian Anda dengan tim ahli kami. Konsultasi pertama sepenuhnya gratis tanpa komitmen apa pun.",
  whatsappLink: "https://wa.me/6281234567890",
  whatsappLabel: "Chat WhatsApp Kami",
} as const;

export const homeFooter = {
  description:
    "Software House profesional yang berbasis di Indonesia, fokus pada kualitas, inovasi, dan hasil nyata bagi klien kami.",
  mainServices: ["Web Development", "Mobile App Dev", "UI/UX Design", "Digital Marketing"],
  navigation: [
    { label: "Tentang Kami", href: "/tentang-kami" },
    { label: "Portofolio", href: "/portofolio" },
    { label: "Layanan", href: "/layanan" },
    { label: "Kontak", href: "/kontak" },
  ],
  contact: {
    location: "Jakarta, Indonesia",
    email: "hello@lorosaedigital.com",
    phone: "+62 812 3456 7890",
  },
  socials: ["Instagram", "LinkedIn", "Behance"],
  copyright: "© 2026 Lorosae Digital. Seluruh Hak Cipta Dilindungi.",
} as const;
