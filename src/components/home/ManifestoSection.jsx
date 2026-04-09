import { manifesto } from "../../data/siteContent";

export default function ManifestoSection() {
  return (
    <section className="mx-auto w-full max-w-[1280px] px-4 py-20 sm:px-8 sm:py-28">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-[#161c23] opacity-0 motion-safe:animate-fade-in-up [animation-fill-mode:forwards] sm:text-4xl">
            Tuyên ngôn khoa học của chúng tôi
          </h2>

          <div className="mt-10 space-y-8">
            <article className="flex gap-5 opacity-0 motion-safe:animate-fade-in-up [animation-delay:80ms] [animation-fill-mode:forwards]">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#00d084] text-white">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#161c23]">Tầm nhìn</h3>
                <p className="pt-1 text-base leading-relaxed text-[#4f6073]">{manifesto.vision}</p>
              </div>
            </article>

            <article className="flex gap-5 opacity-0 motion-safe:animate-fade-in-up [animation-delay:180ms] [animation-fill-mode:forwards]">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#3fadfe] text-white">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18m9-9H3" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#161c23]">Sứ mệnh</h3>
                <p className="pt-1 text-base leading-relaxed text-[#4f6073]">{manifesto.mission}</p>
              </div>
            </article>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="pt-12 opacity-0 motion-safe:animate-fade-in-up [animation-delay:200ms] [animation-fill-mode:forwards]">
            <div className="h-full min-h-[260px] overflow-hidden rounded-2xl">
              <img src={manifesto.imageLeft} alt="Không gian nghiên cứu" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
            </div>
          </div>
          <div className="opacity-0 motion-safe:animate-fade-in-up [animation-delay:280ms] [animation-fill-mode:forwards]">
            <div className="h-full min-h-[260px] overflow-hidden rounded-2xl">
              <img src={manifesto.imageRight} alt="Chuyên gia hiện trường" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
