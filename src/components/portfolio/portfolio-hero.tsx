export function PortfolioHero() {
  return (
    <section className="border-b border-slate-200/60 bg-[#F6F8F7] reveal-up">
      <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 md:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-[#E8F5F1] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1E9B84]">
          <span className="h-2 w-2 rounded-full bg-[#1E9B84]" />
          Project Showcase
        </div>

        <h1 className="mx-auto mt-6 max-w-4xl text-[2rem] font-semibold leading-[1.12] tracking-tight sm:text-[2.6rem] md:text-[3.25rem]">
          Karya Kami yang <span className="text-[#1E9B84]">Menginspirasi</span>
        </h1>

        <p className="mx-auto mt-6 max-w-4xl text-sm leading-7 text-slate-500 sm:text-base">
          Kami menghadirkan solusi digital inovatif dengan kualitas terbaik untuk membantu
          pertumbuhan bisnis Anda melalui website yang modern, responsif, dan performa tinggi.
        </p>
      </div>
    </section>
  );
}
