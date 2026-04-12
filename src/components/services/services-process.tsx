const processes = [
  {
    number: "01",
    title: "Deskuberta",
    description: "Analiza necessidade feature no estrutura navigasaun ita nia website.",
  },
  {
    number: "02",
    title: "Dezenhu UI/UX",
    description: "Dezenha aparensia website ne'ebe modernu no fasil uza.",
  },
  {
    number: "03",
    title: "Koding",
    description: "Dezenvolvimentu front-end no back-end ho teknologia foun.",
  },
  {
    number: "04",
    title: "Go-Live",
    description: "Setup hosting, domain, no otimiza SEO inisial antes release.",
  },
];

export function ServicesProcess() {
  return (
    <section className="bg-[#F0F4F3] py-16 md:py-20 reveal-up reveal-up-delay-2">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div>
          <h2 className="text-[1.9rem] font-semibold leading-tight tracking-tight sm:text-[2.3rem]">
            Proses Serbisu Ami
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-500">
            Metodologia ne'ebe klaru atu garante susesu website husi konseitu to'o online.
          </p>
        </div>

        <div className="relative mt-14">
          <div className="absolute left-0 right-0 top-6 hidden h-0.5 bg-[#7AD7C6] md:block" />

          <div className="grid gap-8 md:grid-cols-4">
            {processes.map((item, index) => (
              <div
                key={item.number}
                className="relative reveal-up"
                style={{ animationDelay: `${0.08 + index * 0.08}s` }}
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#DDE9E6] bg-white text-sm font-semibold text-[#1E9B84] shadow-[0_8px_20px_rgba(15,23,42,0.08)]">
                  {item.number}
                </div>

                <h3 className="mt-5 text-base font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 max-w-55 text-xs leading-6 text-slate-500 sm:text-sm">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
