import { Link } from "react-router-dom";
import PageShell from "../components/layout/PageShell";

const imgFeatured = "https://www.figma.com/api/mcp/asset/4ff824d9-70da-4240-aa60-69d1832719ca";
const imgRailway = "https://www.figma.com/api/mcp/asset/d72bdfcb-944b-45fb-8a4e-88fed16b3d97";
const imgUrban = "https://www.figma.com/api/mcp/asset/6c73ce7a-e1e9-49c9-83a1-dd6e8109990e";
const imgTraffic = "https://www.figma.com/api/mcp/asset/c058c811-0336-4b89-999d-a30b5b3d9809";
const imgPulseIcon = "https://www.figma.com/api/mcp/asset/8097f987-95a4-44f6-a9f0-a5a4eefbb990";
const imgArrow = "https://www.figma.com/api/mcp/asset/f346e203-aeff-481e-addf-2907030c2df2";
const imgSecondaryIcon = "https://www.figma.com/api/mcp/asset/4852d7db-33fa-49fd-895b-2541077bc699";
const imgSecondaryIcon2 = "https://www.figma.com/api/mcp/asset/07f00efd-3b79-4adc-b2dc-8f16daa0291a";
const imgCtaSymbol = "https://www.figma.com/api/mcp/asset/fece08de-8eab-4857-8dd8-39e39393375d";

const categories = ["Tất cả", "Thông báo", "Workshop", "Dự án", "Đường sắt", "Hạ tầng đô thị"];

const scienceNews = [
  {
    image: imgRailway,
    tag: "Công nghệ đường sắt",
    title: "Công nghệ đệm từ trường trong giao thông vận tải hiện đại",
    read: "5 phút đọc",
  },
  {
    image: imgUrban,
    tag: "Hạ tầng đô thị",
    title: "Thành phố 15 phút: Mô hình hạ tầng cho tương lai bền vững",
    read: "8 phút đọc",
  },
  {
    image: imgTraffic,
    tag: "Giao thông thông minh",
    title: "Ứng dụng Digital Twin trong quản lý lưu lượng giao thông",
    read: "12 phút đọc",
  },
];

export default function ActivitiesNewsPage() {
  return (
    <PageShell>
      <section className="px-4 pb-12 pt-10 sm:px-8 sm:pb-14">
        <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-8 border-b border-[rgba(186,203,189,0.2)] pb-8 opacity-0 motion-safe:animate-fade-in-up [animation-fill-mode:forwards] lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <p className="text-xs font-bold uppercase tracking-[1.2px] text-[#006d43]">Trung tâm thông tin</p>
            <h1 className="pt-2 text-5xl font-bold leading-[0.94] tracking-[-0.03em] text-[#161c23] sm:text-6xl lg:text-7xl">
              <span className="block">Phòng thí nghiệm sống</span>
              <span className="block text-[#006d43]">đang chuyển động.</span>
            </h1>
            <p className="max-w-[44rem] pt-6 text-base leading-relaxed text-[#3c4a40] sm:text-lg">
              Cập nhật những chuyển động mới nhất từ mạng lưới hạ tầng thông minh, các công trình nghiên cứu khoa học và hoạt
              động kết nối cộng đồng.
            </p>
          </div>

          <aside className="relative rounded-xl bg-[#e3e9f3] p-8 shadow-[0_12px_40px_0_rgba(1,18,34,0.06)] lg:col-span-4 lg:self-end">
            <div className="pointer-events-none absolute -bottom-4 -right-4 h-28 w-28 rounded-full bg-[rgba(0,109,67,0.1)] blur-2xl" />
            <h2 className="relative text-2xl font-bold text-[#161c23]">32+ Dự án mới</h2>
            <p className="relative pt-2 text-sm leading-relaxed text-[#161c23]/70">Được triển khai trong quý này tại các khu đô thị vệ tinh.</p>
            <img src={imgPulseIcon} alt="Biểu tượng cập nhật" className="relative mt-5 h-7 w-7" />
          </aside>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1280px] px-4 pb-12 sm:px-8 sm:pb-16">
        <div className="flex flex-wrap gap-3 opacity-0 motion-safe:animate-fade-in-up [animation-fill-mode:forwards] [animation-delay:120ms]">
          {categories.map((item, index) => (
            <button
              key={item}
              type="button"
              className={`rounded-full px-6 py-2.5 text-sm font-medium transition-colors ${
                index === 0 ? "bg-[#006d43] text-white shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)]" : "bg-[#eef4fe] text-[#3c4a40] hover:bg-[#e3e9f3]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1280px] px-4 pb-16 sm:px-8 sm:pb-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="opacity-0 motion-safe:animate-fade-in-up [animation-fill-mode:forwards] [animation-delay:180ms] lg:col-span-8">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-bold tracking-tight text-[#161c23]">Hoạt động tiêu điểm</h2>
              <Link to="#" className="inline-flex items-center gap-2 text-sm font-bold text-[#006d43]">
                Xem tất cả
                <img src={imgArrow} alt="Mũi tên" className="h-2.5 w-2.5" />
              </Link>
            </div>

            <div className="mt-8">
              <article className="overflow-hidden rounded-xl">
                <div className="relative h-[260px] overflow-hidden rounded-xl sm:h-[320px] lg:h-[340px]">
                  <img src={imgFeatured} alt="Workshop hạ tầng đường sắt" className="h-full w-full object-cover" />
                  <span className="absolute left-4 top-4 rounded-full bg-[#006d43] px-4 py-1.5 text-xs font-bold uppercase tracking-[1.2px] text-white">
                    Sự kiện sắp tới
                  </span>
                </div>

                <div className="pt-6">
                  <p className="text-sm font-medium text-[#3c4a40]">12 Tháng 10, 2024 • Workshop Quốc tế</p>
                  <h3 className="pt-3 text-3xl font-bold leading-tight text-[#161c23]">
                    Hội thảo: Tương lai của hệ thống đường sắt đô thị thông minh 4.0
                  </h3>
                  <p className="pt-4 text-base leading-relaxed text-[#3c4a40]">
                    Khám phá các giải pháp tích hợp AI trong vận hành mạng lưới đường sắt hiện đại cùng các chuyên gia hàng
                    đầu từ Châu Âu và Nhật Bản.
                  </p>
                </div>
              </article>

              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <article className="rounded-xl bg-white p-6 shadow-[0_12px_40px_0_rgba(1,18,34,0.06)]">
                  <p className="text-xs font-bold uppercase tracking-[0.6px] text-[#006d43]">Dự án nghiên cứu</p>
                  <h4 className="pt-3 text-2xl font-bold leading-snug text-[#161c23]">Triển khai cảm biến IoT tại nút giao thông Cầu Giấy</h4>
                  <p className="pt-3 text-sm leading-relaxed text-[#3c4a40]">
                    Theo dõi lưu lượng thực tế và tối ưu hóa đèn tín hiệu tự động bằng thuật toán Deep Learning.
                  </p>
                  <div className="mt-6 flex items-center justify-between border-t border-[rgba(186,203,189,0.2)] pt-4">
                    <span className="text-xs font-medium text-[#161c23]/60">Tháng 9, 2024</span>
                    <img src={imgSecondaryIcon} alt="Liên kết" className="h-3.5 w-5" />
                  </div>
                </article>

                <article className="rounded-xl bg-white p-6 shadow-[0_12px_40px_0_rgba(1,18,34,0.06)]">
                  <p className="text-xs font-bold uppercase tracking-[0.6px] text-[#006d43]">Thông báo</p>
                  <h4 className="pt-3 text-2xl font-bold leading-snug text-[#161c23]">Kêu gọi thành viên tham gia nhóm chuyên gia Hạ tầng Xanh</h4>
                  <p className="pt-3 text-sm leading-relaxed text-[#3c4a40]">
                    Mở rộng mạng lưới cộng tác viên cho dự án thiết kế cảnh quan đô thị bền vững khu vực phía Tây.
                  </p>
                  <div className="mt-6 flex items-center justify-between border-t border-[rgba(186,203,189,0.2)] pt-4">
                    <span className="text-xs font-medium text-[#161c23]/60">Vừa cập nhật</span>
                    <img src={imgSecondaryIcon2} alt="Biểu tượng cập nhật" className="h-4 w-6" />
                  </div>
                </article>
              </div>
            </div>
          </div>

          <aside className="space-y-10 opacity-0 motion-safe:animate-fade-in-up [animation-fill-mode:forwards] [animation-delay:240ms] lg:col-span-4">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-[#161c23]">Tin khoa học</h2>
              <div className="mt-8 space-y-7">
                {scienceNews.map((item) => (
                  <article key={item.title} className="flex gap-4">
                    <div className="h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-[#e8eef8]">
                      <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-bold uppercase text-[#00639b]">{item.tag}</p>
                      <h3 className="pt-1 text-sm font-bold leading-snug text-[#161c23]">{item.title}</h3>
                      <p className="pt-2 text-xs text-[#3c4a40]">{item.read}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <article className="rounded-2xl border-l-4 border-[#006d43] bg-[rgba(0,109,67,0.05)] px-7 py-8">
              <h3 className="text-2xl font-bold text-[#161c23]">Nhịp nghiên cứu</h3>
              <p className="pt-3 text-sm leading-relaxed text-[#3c4a40]">
                Đăng ký nhận bản tin hàng tuần về những đột phá mới nhất trong lĩnh vực hạ tầng thông minh.
              </p>
              <div className="pt-5">
                <input
                  type="email"
                  placeholder="Email của bạn"
                  className="w-full rounded-lg bg-white px-4 py-3 text-sm text-[#161c23] placeholder:text-[#6b7280] outline-none"
                />
                <button type="button" className="mt-3 w-full rounded-lg bg-[#006d43] py-3 text-sm font-bold text-white transition-colors hover:bg-[#005636]">
                  Tham gia mạng lưới
                </button>
              </div>
            </article>

            <article className="rounded-xl bg-[#e8eef8] px-10 py-12 text-center">
              <p className="text-5xl font-extrabold leading-none text-[#006d43]">94%</p>
              <p className="pt-2 text-xs font-bold uppercase tracking-[1.2px] text-[#3c4a40]">Độ chính xác dữ liệu AI</p>
            </article>
          </aside>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-8 sm:pb-24">
        <div className="relative mx-auto flex w-full max-w-[1280px] flex-col gap-10 overflow-hidden rounded-3xl bg-[#2b3138] px-8 py-12 opacity-0 motion-safe:animate-fade-in-up [animation-fill-mode:forwards] [animation-delay:300ms] sm:px-12 sm:py-14 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-16 lg:py-16">
          <div className="max-w-3xl">
            <h2 className="text-4xl font-bold leading-tight text-[#ebf1fb] sm:text-5xl">
              Cùng kiến tạo hạ tầng tương
              <br className="hidden sm:block" />
              lai.
            </h2>
            <p className="pt-5 text-base leading-relaxed text-[#ebf1fb]/80 sm:text-lg">
              Bạn là nhà khoa học, kỹ sư hay đơn vị quản lý đô thị? Hãy trở thành một phần của hệ sinh thái đổi mới sáng tạo
              của chúng tôi.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                className="rounded-full bg-[#006d43] px-8 py-3 text-sm font-bold text-white shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1)] transition-colors hover:bg-[#005636]"
              >
                Gửi đề xuất hợp tác
              </button>
              <button
                type="button"
                className="rounded-full border border-[rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.1)] px-8 py-3 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-[rgba(255,255,255,0.2)]"
              >
                Tìm hiểu thêm
              </button>
            </div>
          </div>

          <div className="relative hidden w-72 justify-center lg:flex">
            <div className="absolute h-60 w-60 rounded-full bg-gradient-to-tr from-[#006d43] to-[#00639b] opacity-30 blur-[34px]" />
            <img src={imgCtaSymbol} alt="Biểu tượng cột mốc" className="relative h-40 w-32 opacity-20" />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
