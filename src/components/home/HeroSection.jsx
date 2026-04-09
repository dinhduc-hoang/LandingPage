import { Link } from "react-router-dom";
import { homeHero } from "../../data/siteContent";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden px-4 pb-28 pt-12 sm:px-8 lg:pb-24 lg:pt-20">
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="order-2 flex items-center lg:order-1">
          <div className="flex flex-col gap-6">
            <div className="inline-flex w-fit items-center rounded-full bg-[#31e193] px-4 py-1.5 opacity-0 motion-safe:animate-slide-up [animation-delay:80ms] [animation-fill-mode:forwards]">
              <span className="text-xs font-bold uppercase tracking-[1.2px] text-[#002111]">{homeHero.badge}</span>
            </div>

            <h1 className="text-balance text-5xl font-extrabold leading-[1.02] tracking-[-0.04em] text-[#161c23] opacity-0 motion-safe:animate-slide-up sm:text-6xl lg:text-7xl [animation-delay:180ms] [animation-fill-mode:forwards]">
              <span className="block">{homeHero.titleLines[0]}</span>
              <span className="block">{homeHero.titleLines[1]}</span>
              <span className="block text-neab-primary">{homeHero.titleLines[2]}</span>
            </h1>

            <p className="max-w-[38rem] text-base leading-relaxed text-[#4f6073] opacity-0 motion-safe:animate-slide-up sm:text-lg [animation-delay:280ms] [animation-fill-mode:forwards]">
              {homeHero.description}
            </p>

            <div className="flex flex-wrap gap-4 pt-2 opacity-0 motion-safe:animate-slide-up [animation-delay:360ms] [animation-fill-mode:forwards]">
              <Link
                to="/hoat-dong-tin-tuc"
                className="rounded-full bg-neab-primary px-8 py-4 text-sm font-bold text-white shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)] transition-transform hover:scale-[1.02] hover:bg-[#055f3b]"
              >
                Khám phá hoạt động
              </Link>
              <Link
                to="/gioi-thieu"
                className="rounded-full border-[3px] border-neab-primary bg-[#eef4fe] px-8 py-4 text-sm font-bold text-neab-primary transition-colors hover:bg-[#dfe8f8]"
              >
                Tìm hiểu mạng lưới
              </Link>
            </div>
          </div>
        </div>

        <div className="order-1 flex items-center lg:order-2">
          <div className="relative w-full">
            <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-emerald-400/30 blur-3xl" />
            <div className="overflow-hidden rounded-3xl bg-white shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)]">
              <img src={homeHero.image} alt="Tòa nhà hạ tầng thông minh" className="h-[420px] w-full object-cover sm:h-[500px] lg:h-[576px]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
