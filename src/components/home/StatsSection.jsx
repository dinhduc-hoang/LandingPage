import { homeStats } from "../../data/siteContent";

const delays = ["[animation-delay:0ms]", "[animation-delay:80ms]", "[animation-delay:160ms]", "[animation-delay:240ms]"];

export default function StatsSection() {
  return (
    <section className="bg-[#eef4fe] px-4 py-14 sm:px-8 sm:py-24">
      <div className="mx-auto w-full max-w-[1280px]">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-8">
          {homeStats.map((stat, i) => (
            <article
              key={stat.label}
              className={`rounded-2xl bg-white p-6 opacity-0 shadow-[0_12px_40px_0_rgba(1,18,34,0.06)] transition-transform duration-300 hover:-translate-y-1 motion-safe:animate-fade-in-up [animation-fill-mode:forwards] ${delays[i]}`}
            >
              <p className="text-3xl font-extrabold leading-tight text-[#31e193] sm:text-[36px]">{stat.value}</p>
              <p className="pt-1 text-xs font-bold uppercase tracking-[1.2px] text-[#4f6073]">{stat.label}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
