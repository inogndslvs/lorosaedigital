import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CirclePlus } from "lucide-react";
import { homeServices } from "@/data/home";

export function HomeServices() {
  return (
    <section id="layanan" className="py-16 md:py-20 reveal-up reveal-up-delay-2">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-lg font-medium text-[#1E9B84]">{homeServices.eyebrow}</p>
            <h2 className="mt-1 text-[1.9rem] font-semibold leading-tight tracking-tight text-slate-900 sm:text-[2.3rem]">
              {homeServices.title}
            </h2>
          </div>

          <Link href={homeServices.allServicesLink.href} className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E9B84]">
            {homeServices.allServicesLink.label}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {homeServices.items.map((item, index) => (
            <div
              key={item.title}
              className="group relative overflow-hidden rounded-[22px] bg-slate-900 shadow-[0_20px_30px_rgba(15,23,42,0.12)] reveal-up"
              style={{ animationDelay: `${0.15 + index * 0.08}s` }}
            >
              <Image
                src={item.image}
                alt={item.title}
                width={1200}
                height={900}
                className="h-75 w-full object-cover transition duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/25 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="text-[1.55rem] font-medium leading-snug text-white">{item.title}</h3>

                <button className="mt-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#1E9B84] text-white transition hover:scale-105">
                  <CirclePlus className="h-5 w-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
