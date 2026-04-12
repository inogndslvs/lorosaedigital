"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

type Category =
  | "Hotu"
  | "Perfil Kompania"
  | "Landing Page"
  | "E-commerce"
  | "Website Eskola";

type PortfolioItem = {
  category: Exclude<Category, "Hotu">;
  tag: string;
  title: string;
  description: string;
  image: string;
};

const categories: Category[] = [
  "Hotu",
  "Perfil Kompania",
  "Landing Page",
  "E-commerce",
  "Website Eskola",
];

const portfolioItems: PortfolioItem[] = [
  {
    category: "Perfil Kompania",
    tag: "PERFIL KOMPANIA",
    title: "Corporate Web Solutions",
    description:
      "Website korporativu ho dezenhu elegante atu hasa'e kredibilidade brand iha kliente nia matan.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
  },
  {
    category: "Landing Page",
    tag: "LANDING PAGE",
    title: "Modern SaaS Landing",
    description:
      "Otimiza konversaun aas ba startup teknologia ho antarmuka intuitivu no atrativu.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
  },
  {
    category: "E-commerce",
    tag: "E-COMMERCE",
    title: "EcoCommerce Platform",
    description:
      "Platform sosa online ne'ebe diak ba ambiente ho sistema pagamentu integradu ne'ebe seguru.",
    image:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    category: "Website Eskola",
    tag: "WEBSITE ESKOLA",
    title: "Green Valley School",
    description:
      "Sistema informasaun eskola integradu ne'ebe fasilita komunikasaun entre professor, estudante, no pais.",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80",
  },
  {
    category: "Landing Page",
    tag: "LANDING PAGE",
    title: "TechHub Developer Portal",
    description:
      "Sentru dokumentasaun no portal dezenvolvedor ho feature buka lalais no navigasaun ne'ebe rapi.",
    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80",
  },
  {
    category: "E-commerce",
    tag: "E-COMMERCE",
    title: "Vogue Fashion Store",
    description:
      "Loja fashion online minimalista ho experientia sosa ne'ebe diak no estrutura produtu ne'ebe klaru.",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
  },
];

export function PortfolioList() {
  const [activeCategory, setActiveCategory] = useState<Category>("Hotu");

  const filteredItems = useMemo(() => {
    if (activeCategory === "Hotu") {
      return portfolioItems;
    }

    return portfolioItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section className="py-16 md:py-20 reveal-up reveal-up-delay-1">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="text-[1.9rem] font-semibold leading-tight tracking-tight sm:text-[2.3rem]">
            Buka Portofolio
          </h2>

          <div className="flex flex-wrap gap-3">
            {categories.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                    isActive
                      ? "bg-[#1E9B84] text-white shadow-[0_10px_20px_rgba(30,155,132,0.18)]"
                      : "bg-[#E8EDF0] text-slate-700 hover:bg-[#DDE7E3]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredItems.map((item, index) => (
            <article
              key={`${item.title}-${index}`}
              className="overflow-hidden rounded-3xl border border-[#E3EAE8] bg-white shadow-[0_10px_24px_rgba(15,23,42,0.04)] reveal-up transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(15,23,42,0.12)]"
              style={{ animationDelay: `${0.06 + (index % 6) * 0.06}s` }}
            >
              <div className="overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={1200}
                  height={900}
                  className="h-60 w-full object-cover transition duration-500 hover:scale-105 sm:h-65"
                />
              </div>

              <div className="p-5 sm:p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1E9B84]">{item.tag}</p>

                <h3 className="mt-3 text-[1.45rem] font-semibold leading-snug text-slate-900">{item.title}</h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">{item.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-xl border border-[#1E9B84] bg-transparent px-8 py-3.5 text-sm font-semibold text-[#1E9B84] transition hover:bg-[#F3FBF8]"
          >
            Haree Projetu Seluk
          </button>
        </div>
      </div>
    </section>
  );
}
