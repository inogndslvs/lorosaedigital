import Image from "next/image";

const teamMembers = [
  {
    name: "Alexandre Guterres",
    role: "Founder & CEO",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Maria Silva",
    role: "Technical Director",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Joao Santos",
    role: "Lead Designer",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Bella Costa",
    role: "Fullstack Developer",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=900&q=80",
  },
];

export function AboutTeam() {
  return (
    <section id="team" className="bg-[#EEF1F1] py-16 md:py-20 reveal-up reveal-up-delay-1">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <h2 className="text-[2rem] font-semibold leading-tight tracking-tight text-slate-900 sm:text-[2.5rem]">
            Tim Dibalik Layar
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {teamMembers.map((member, index) => (
            <div
              key={member.name}
              className="reveal-up"
              style={{ animationDelay: `${0.1 + index * 0.08}s` }}
            >
              <div className="overflow-hidden rounded-[18px] bg-slate-300 shadow-[0_12px_24px_rgba(15,23,42,0.08)]">
                <Image
                  src={member.image}
                  alt={member.name}
                  width={900}
                  height={1160}
                  className="h-72.5 w-full object-cover"
                />
              </div>

              <h3 className="mt-4 text-base font-semibold text-slate-900">{member.name}</h3>
              <p className="mt-1 text-sm text-[#1E9B84]">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
