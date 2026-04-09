import { partners } from "../../data/siteContent";

const delays = ["[animation-delay:80ms]", "[animation-delay:150ms]", "[animation-delay:220ms]", "[animation-delay:290ms]", "[animation-delay:360ms]"];

export default function PartnersSection() {
  return (
    <section className="bg-[#e8eef8] px-4 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto w-full max-w-[1280px]">
        <h2 className="text-center text-xs font-bold uppercase tracking-[1.2px] text-[#4f6073] opacity-0 motion-safe:animate-fade-in-up [animation-fill-mode:forwards]">
          Đối tác tổ chức
        </h2>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 opacity-60">
          {partners.map((partner, index) => (
            <p
              key={partner}
              className={`text-lg font-extrabold italic text-[#161c23] opacity-0 transition-transform duration-300 hover:-translate-y-1 motion-safe:animate-fade-in-up [animation-fill-mode:forwards] sm:text-2xl ${delays[index]}`}
            >
              {partner}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
