import { Link } from "react-router-dom";
import { galleryPreviewImages } from "../../data/siteContent";

export default function GalleryPreviewSection() {
  return (
    <section className="mx-auto w-full max-w-[1280px] px-4 py-20 sm:px-8">
      <div className="text-center opacity-0 motion-safe:animate-fade-in-up [animation-fill-mode:forwards]">
        <h2 className="text-3xl font-bold tracking-tight text-[#161c23] sm:text-4xl">Thư viện phòng thí nghiệm</h2>
        <p className="pt-3 text-base text-[#4f6073]">Ghi lại tiến trình nghiên cứu và triển khai của chúng tôi trên toàn cầu.</p>
      </div>

      <div className="mt-12 grid h-auto grid-cols-1 gap-4 md:h-[600px] md:grid-cols-4 md:grid-rows-2">
        <article className="group overflow-hidden rounded-3xl opacity-0 motion-safe:animate-fade-in-up [animation-delay:80ms] [animation-fill-mode:forwards] md:col-span-2 md:row-span-2">
          <img src={galleryPreviewImages[0]} alt="Phòng thí nghiệm" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        </article>

        <article className="group overflow-hidden rounded-3xl opacity-0 motion-safe:animate-fade-in-up [animation-delay:150ms] [animation-fill-mode:forwards]">
          <img src={galleryPreviewImages[1]} alt="Thiết bị máy chủ" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        </article>

        <article className="group overflow-hidden rounded-3xl opacity-0 motion-safe:animate-fade-in-up [animation-delay:220ms] [animation-fill-mode:forwards]">
          <img src={galleryPreviewImages[2]} alt="Bản đồ dữ liệu" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        </article>

        <article className="group overflow-hidden rounded-3xl opacity-0 motion-safe:animate-fade-in-up [animation-delay:290ms] [animation-fill-mode:forwards] md:col-span-2">
          <img src={galleryPreviewImages[3]} alt="Không gian phân tích" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        </article>
      </div>

      <div className="mt-10 text-center opacity-0 motion-safe:animate-fade-in-up [animation-delay:320ms] [animation-fill-mode:forwards]">
        <Link
          to="/thu-vien"
          className="inline-flex rounded-full border border-neab-primary px-6 py-3 text-sm font-semibold text-neab-primary transition-all hover:-translate-y-0.5 hover:bg-neab-primary hover:text-white"
        >
          Xem toàn bộ thư viện
        </Link>
      </div>
    </section>
  );
}
