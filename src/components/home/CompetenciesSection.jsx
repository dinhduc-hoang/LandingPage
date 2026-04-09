import { competencies } from "../../data/siteContent";

export default function CompetenciesSection() {
  return (
    <section className="mx-auto w-full max-w-[1280px] px-4 py-20 sm:px-8">
      <div className="space-y-4 opacity-0 motion-safe:animate-fade-in-up [animation-fill-mode:forwards]">
        <h2 className="text-3xl font-bold tracking-tight text-[#161c23] sm:text-4xl">Năng lực cốt lõi</h2>
        <div className="h-1.5 w-20 rounded-full bg-neab-primary" />
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        <article className="overflow-hidden rounded-3xl bg-white opacity-0 shadow-[0_12px_40px_0_rgba(1,18,34,0.06)] transition-transform duration-300 hover:-translate-y-1 motion-safe:animate-fade-in-up [animation-delay:80ms] [animation-fill-mode:forwards] lg:col-span-2">
          <div className="grid h-full md:grid-cols-2">
            <div className="flex flex-col gap-4 p-8 sm:p-10">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-100 text-neab-primary">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 18h18M5 18V6l4 2 4-3 6 3v10" />
                </svg>
              </div>

              <h3 className="pt-2 text-2xl font-bold text-[#161c23]">{competencies.featured.title}</h3>
              <p className="text-base leading-relaxed text-[#4f6073]">{competencies.featured.description}</p>

              <a href="#" className="inline-flex items-center gap-2 pt-2 text-sm font-bold text-neab-primary">
                Tìm hiểu thêm
                <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className="h-full min-h-[260px] overflow-hidden">
              <img src={competencies.featured.image} alt={competencies.featured.title} className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
            </div>
          </div>
        </article>

        <article className="flex flex-col justify-between rounded-3xl bg-white p-8 opacity-0 shadow-[0_12px_40px_0_rgba(1,18,34,0.06)] transition-transform duration-300 hover:-translate-y-1 motion-safe:animate-fade-in-up [animation-delay:160ms] [animation-fill-mode:forwards] sm:p-10">
          <div>
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-sky-100 text-sky-600">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 20V10m8 10V4m8 16v-7" />
              </svg>
            </div>
            <h3 className="pt-4 text-2xl font-bold text-[#161c23]">{competencies.side.title}</h3>
            <p className="pt-2 text-base leading-relaxed text-[#4f6073]">{competencies.side.description}</p>
          </div>

          <div className="mt-6 border-t border-slate-100 pt-6">
            <div className="flex -space-x-3">
              <div className="h-10 w-10 rounded-full border-2 border-white bg-slate-200" />
              <div className="h-10 w-10 rounded-full border-2 border-white bg-slate-300" />
              <div className="h-10 w-10 rounded-full border-2 border-white bg-slate-400" />
            </div>
          </div>
        </article>

        <article className="rounded-3xl bg-white p-8 opacity-0 shadow-[0_12px_40px_0_rgba(1,18,34,0.06)] transition-transform duration-300 hover:-translate-y-1 motion-safe:animate-fade-in-up [animation-delay:240ms] [animation-fill-mode:forwards] sm:p-10">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-100 text-neab-primary">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 19V5m7 7H5" />
            </svg>
          </div>
          <h3 className="pt-4 text-2xl font-bold text-[#161c23]">{competencies.traffic.title}</h3>
          <p className="pt-2 text-base leading-relaxed text-[#4f6073]">{competencies.traffic.description}</p>
        </article>

        <article className="rounded-3xl bg-gradient-to-br from-[#006d43] to-[#59fead] p-8 text-white opacity-0 shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)] motion-safe:animate-fade-in-up [animation-delay:320ms] [animation-fill-mode:forwards] sm:p-10 lg:col-span-2">
          <h3 className="text-3xl font-extrabold leading-tight">{competencies.transform.title}</h3>
          <p className="pt-3 text-lg/relaxed text-white/90">{competencies.transform.description}</p>

          <div className="mt-6 flex flex-wrap gap-3">
            {competencies.transform.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-white/20 px-4 py-2 text-xs font-bold uppercase tracking-[1.2px]">
                {tag}
              </span>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
