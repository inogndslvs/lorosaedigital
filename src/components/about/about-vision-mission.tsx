import { Check, Eye, Zap } from "lucide-react";

const missionItems = [
  "Memberikan solusi perangkat lunak yang berkualitas tinggi dan mudah digunakan.",
  "Terus berinovasi mengikuti perkembangan tren teknologi global.",
  "Membangun kemitraan jangka panjang yang didasarkan pada kepercayaan dan kesuksesan bersama.",
];

export function AboutVisionMission() {
  return (
    <section className="bg-[#EEF1F1] py-16 md:py-20 reveal-up reveal-up-delay-2">
      <div className="mx-auto grid w-full max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="rounded-[28px] bg-white p-6 shadow-[0_12px_30px_rgba(15,23,42,0.05)] sm:p-8 md:p-10 reveal-up" style={{ animationDelay: "0.12s" }}>
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E7F7F2] text-[#1E9B84]">
            <Eye className="h-6 w-6" />
          </div>

          <h3 className="text-[1.5rem] font-semibold tracking-tight text-slate-900">Visi Kami</h3>

          <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
            Menjadi pemimpin dalam transformasi digital di wilayah ini, memberdayakan setiap
            entitas bisnis dan organisasi melalui teknologi yang inklusif, berkelanjutan, dan
            kelas dunia.
          </p>
        </div>

        <div className="rounded-[28px] bg-white p-6 shadow-[0_12px_30px_rgba(15,23,42,0.05)] sm:p-8 md:p-10 reveal-up" style={{ animationDelay: "0.22s" }}>
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E7F7F2] text-[#1E9B84]">
            <Zap className="h-6 w-6" />
          </div>

          <h3 className="text-[1.5rem] font-semibold tracking-tight text-slate-900">Misi Kami</h3>

          <div className="mt-5 space-y-4">
            {missionItems.map((item) => (
              <div key={item} className="flex items-start gap-3">
                <Check className="mt-1 h-4 w-4 shrink-0 text-slate-700" />
                <p className="text-sm leading-7 text-slate-500 sm:text-base">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
