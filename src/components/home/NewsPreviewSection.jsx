import { Link } from "react-router-dom";
import { newsHighlights } from "../../data/siteContent";

const delays = ["[animation-delay:100ms]", "[animation-delay:190ms]", "[animation-delay:280ms]"];

export default function NewsPreviewSection() {
  return (
    <section className="mx-auto w-full max-w-[1280px] px-4 py-20 sm:px-8">
      <div className="flex flex-col items-start justify-between gap-8 opacity-0 motion-safe:animate-fade-in-up [animation-fill-mode:forwards] sm:flex-row sm:items-end">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-[#161c23] sm:text-4xl">Góc nhìn mới nhất</h2>
          <p className="pt-3 text-base text-[#4f6073]">Cập nhật theo thời gian thực từ mạng lưới phòng thí nghiệm sống.</p>
        </div>
        <Link to="/hoat-dong-tin-tuc" className="text-sm font-bold text-neab-primary transition-opacity hover:opacity-80 sm:text-base">
          Xem tất cả tin tức
        </Link>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-12">
        {newsHighlights.map((news, index) => (
          <article
            key={news.title}
            className={`group flex cursor-pointer flex-col gap-4 opacity-0 transition-transform duration-300 hover:-translate-y-1 motion-safe:animate-fade-in-up [animation-fill-mode:forwards] ${delays[index]}`}
          >
            <div className="overflow-hidden rounded-2xl">
              <img src={news.image} alt={news.title} className="h-52 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[210px]" />
            </div>
            <p className="pt-1 text-xs font-bold uppercase tracking-[1.2px] text-neab-primary">{news.tag}</p>
            <h3 className="text-xl font-bold leading-snug text-[#161c23] transition-colors group-hover:text-neab-primary">{news.title}</h3>
            <p className="text-sm leading-relaxed text-[#4f6073]">{news.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
