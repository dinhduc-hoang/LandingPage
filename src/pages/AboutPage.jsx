import { Link } from "react-router-dom";
import PageShell from "../components/layout/PageShell";

const imgSmartCityBuilding = "https://www.figma.com/api/mcp/asset/76490e77-38fc-4423-b068-37b9a11b7644";
const imgLaboratoryResearch = "https://www.figma.com/api/mcp/asset/5128a25c-5832-48a6-a6c2-f5af6d5124a2";
const imgContainer = "https://www.figma.com/api/mcp/asset/b8196c6c-05c0-4fd5-8da0-0deb38d5130f";
const imgContainer1 = "https://www.figma.com/api/mcp/asset/1d5439ef-e618-42ab-bb0f-c01fa25d73f4";
const imgContainer2 = "https://www.figma.com/api/mcp/asset/39a0417d-0da1-41a8-b01a-e89566e54baf";
const imgContainer3 = "https://www.figma.com/api/mcp/asset/fc2fa38f-576e-49d2-acee-88bf3e0e6562";
const imgContainer4 = "https://www.figma.com/api/mcp/asset/85c5fc71-933e-47b9-8672-cf4aebc2162a";
const imgContainer5 = "https://www.figma.com/api/mcp/asset/751185ff-926f-4e5c-ab52-2e2e23188b2b";

const roadmap = [
  {
    year: "2024",
    title: "Nền tảng & Kết nối",
    desc: "Thiết lập mạng lưới cảm biến tại 5 thành phố trọng điểm và ra mắt cổng điều hành tập trung.",
    side: "left",
  },
  {
    year: "2025",
    title: "Tối ưu hóa AI",
    desc: "Triển khai các thuật toán học máy để tự động hóa quy trình bảo trì và quản lý luồng giao thông.",
    side: "right",
  },
  {
    year: "2026",
    title: "Mở rộng & Nhân rộng",
    desc: "Chuyển giao công nghệ cho các đối tác quốc tế và hoàn thiện hệ sinh thái Living Laboratory toàn quốc.",
    side: "left",
  },
];

const roadmapDelays = ["[animation-delay:80ms]", "[animation-delay:180ms]", "[animation-delay:280ms]"];

export default function AboutPage() {
  return (
    <PageShell>
      <section className="px-4 pb-16 pt-8 sm:px-8 sm:pt-10 lg:pb-24">
        <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 flex flex-col justify-center gap-6 lg:order-1">
            <span className="w-fit rounded-full bg-[rgba(49,225,147,0.2)] px-4 py-1.5 text-xs font-bold uppercase tracking-[1.2px] text-[#005231] opacity-0 motion-safe:animate-slide-up [animation-delay:60ms] [animation-fill-mode:forwards]">
              Introduction
            </span>

            <h1 className="text-5xl font-extrabold leading-[0.95] tracking-[-0.04em] text-[#161c23] opacity-0 motion-safe:animate-slide-up sm:text-6xl lg:text-7xl [animation-delay:140ms] [animation-fill-mode:forwards]">
              <span className="block">The Living</span>
              <span className="block text-[#00d084]">Laboratory</span>
            </h1>

            <p className="max-w-[560px] text-base leading-relaxed text-[#475569] opacity-0 motion-safe:animate-slide-up sm:text-lg [animation-delay:220ms] [animation-fill-mode:forwards]">
              Smart Infrastructure Network là cầu nối giữa nghiên cứu khoa học và thực tiễn đô thị, nơi các giải pháp hạ tầng
              thông minh được thử nghiệm và tối ưu hóa.
            </p>
          </div>

          <div className="order-1 lg:order-2">
            <div className="relative">
              <div className="overflow-hidden rounded-3xl shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] opacity-0 motion-safe:animate-scale-in [animation-delay:120ms] [animation-fill-mode:forwards]">
                <div className="relative h-[420px] sm:h-[560px] lg:h-[720px]">
                  <img src={imgLaboratoryResearch} alt="Phòng thí nghiệm hiện đại" className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgba(0,109,67,0.4)] to-transparent" />
                </div>
              </div>

              <div className="mt-4 w-[220px] rounded-2xl bg-white p-6 shadow-[0px_12px_40px_0px_rgba(1,18,34,0.06)] lg:absolute lg:bottom-[-40px] lg:left-[-40px] lg:mt-0 opacity-0 motion-safe:animate-fade-in-up [animation-delay:240ms] [animation-fill-mode:forwards]">
                <img src={imgContainer5} alt="Biểu tượng trang trí" className="h-7 w-7" />
                <p className="pt-8 text-3xl font-bold leading-none text-[#161c23]">30+</p>
                <p className="pt-2 text-xs font-semibold uppercase tracking-[1.2px] text-[#94a3b8]">Đối tác chiến lược</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#eef4fe] px-4 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5 opacity-0 motion-safe:animate-fade-in-up [animation-fill-mode:forwards]">
            <h2 className="text-3xl font-bold tracking-tight text-[#161c23]">Bối cảnh & Mục tiêu</h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-[#475569]">
              <p>
                Trong kỷ nguyên số, hạ tầng không còn chỉ là bê tông và cốt thép. Đó là một thực thể sống, liên tục trao đổi
                dữ liệu và thích ứng với nhu cầu của cư dân.
              </p>
              <p>
                Mục tiêu của chúng tôi là hiện đại hóa hệ thống hạ tầng quốc gia thông qua việc tích hợp cảm biến thông minh,
                AI và các công nghệ kết nối tiên tiến.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            <article className="rounded-xl bg-white p-8 opacity-0 shadow-[0px_12px_40px_0px_rgba(1,18,34,0.06)] motion-safe:animate-fade-in-up [animation-delay:90ms] [animation-fill-mode:forwards]">
              <div className="grid h-12 w-12 place-items-center rounded-full bg-[#cee5ff]">
                <img src={imgContainer} alt="Biểu tượng chính xác" className="h-[18px] w-[18px]" />
              </div>
              <h3 className="pt-6 text-xl font-bold text-[#161c23]">Chính xác</h3>
              <p className="pt-3 text-sm leading-relaxed text-[#64748b]">
                Áp dụng các tiêu chuẩn đo lường và kiểm định khắt khe nhất trong môi trường thí nghiệm.
              </p>
            </article>

            <article className="rounded-xl bg-white p-8 opacity-0 shadow-[0px_12px_40px_0px_rgba(1,18,34,0.06)] motion-safe:animate-fade-in-up [animation-delay:180ms] [animation-fill-mode:forwards]">
              <div className="grid h-12 w-12 place-items-center rounded-full bg-[#31e193]">
                <img src={imgContainer1} alt="Biểu tượng bền vững" className="h-[17px] w-[17px]" />
              </div>
              <h3 className="pt-6 text-xl font-bold text-[#161c23]">Bền vững</h3>
              <p className="pt-3 text-sm leading-relaxed text-[#64748b]">
                Tối ưu hóa tài nguyên và giảm thiểu tác động môi trường của các công trình công cộng.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1280px] px-4 py-16 sm:px-8 sm:py-24">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-[#161c23] sm:text-4xl">Nhiệm vụ & Giải pháp</h2>
          <div className="mx-auto mt-4 h-1 w-24 rounded-full bg-[#006d43]" />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <article className="overflow-hidden rounded-3xl bg-white shadow-[0px_12px_40px_0px_rgba(1,18,34,0.06)] lg:col-span-2">
            <div className="grid h-full md:grid-cols-2">
              <div className="p-8 sm:p-10 lg:p-12">
                <h3 className="text-2xl font-bold text-[#161c23]">Hệ sinh thái thông minh</h3>
                <p className="pt-4 text-base leading-relaxed text-[#475569]">
                  Xây dựng nền tảng kết nối vạn vật (IoT) cho phép các thành phần hạ tầng giao tiếp với nhau theo thời gian
                  thực.
                </p>

                <ul className="pt-7 space-y-3">
                  <li className="flex items-center gap-3 text-sm font-medium text-[#161c23]">
                    <img src={imgContainer2} alt="Dấu chọn" className="h-4 w-4" />
                    Quản lý năng lượng thông minh
                  </li>
                  <li className="flex items-center gap-3 text-sm font-medium text-[#161c23]">
                    <img src={imgContainer2} alt="Dấu chọn" className="h-4 w-4" />
                    Giám sát an toàn cấu trúc 24/7
                  </li>
                </ul>
              </div>

              <div className="min-h-[260px] overflow-hidden">
                <img src={imgSmartCityBuilding} alt="Tòa nhà thông minh" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
              </div>
            </div>
          </article>

          <article className="flex flex-col justify-between rounded-3xl bg-[#006d43] p-10 text-white shadow-[0px_12px_40px_0px_rgba(1,18,34,0.06)]">
            <img src={imgContainer3} alt="Biểu tượng AI" className="h-8 w-8" />
            <div>
              <h3 className="text-2xl font-bold">AI & Big Data</h3>
              <p className="pt-3 text-sm leading-relaxed text-[rgba(89,254,173,0.82)]">
                Phân tích dữ liệu lớn để dự báo nhu cầu bảo trì và tối ưu hóa vận hành hạ tầng.
              </p>
            </div>
          </article>

          <article className="rounded-3xl bg-[#e3e9f3] p-10 shadow-[0px_12px_40px_0px_rgba(1,18,34,0.06)]">
            <img src={imgContainer4} alt="Biểu tượng an ninh" className="h-8 w-8" />
            <h3 className="pt-8 text-2xl font-bold text-[#161c23]">An ninh mạng</h3>
            <p className="pt-3 text-sm leading-relaxed text-[#64748b]">
              Bảo vệ các hệ thống điều khiển hạ tầng trọng yếu trước các nguy cơ tấn công kỹ thuật số.
            </p>
          </article>

          <article className="relative rounded-3xl border border-[rgba(186,203,189,0.15)] bg-white p-10 shadow-[0px_12px_40px_0px_rgba(1,18,34,0.06)] lg:col-span-2">
            <div className="relative z-10 max-w-2xl">
              <h3 className="text-3xl font-bold text-[#161c23]">Chuyển đổi số toàn diện</h3>
              <p className="pt-4 text-base leading-relaxed text-[#475569]">
                Chúng tôi không chỉ cung cấp công nghệ, chúng tôi thay đổi tư duy quản lý và vận hành hạ tầng trong tương
                lai.
              </p>
            </div>
            <div className="pointer-events-none absolute bottom-6 right-8 h-28 w-28 rounded-full bg-[rgba(49,225,147,0.35)] blur-[34px]" />
          </article>
        </div>
      </section>

      <section className="bg-[rgba(221,227,237,0.3)] px-4 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto w-full max-w-[1280px]">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[2.4px] text-[#006d43]">Strategic Vision</p>
              <h2 className="pt-3 text-3xl font-bold tracking-tight text-[#161c23] sm:text-4xl">Lộ trình phát triển 2024-2026</h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#64748b]">
              Kế hoạch 3 năm chiến lược nhằm thiết lập tiêu chuẩn mới cho hạ tầng thông minh tại khu vực.
            </p>
          </div>

          <div className="relative mt-12">
            <div className="absolute bottom-0 left-4 top-0 w-px bg-[rgba(186,203,189,0.5)] lg:left-1/2 lg:-translate-x-1/2" />

            <div className="space-y-8 sm:space-y-10">
              {roadmap.map((item, index) => (
                <div
                  key={item.year}
                  className={`relative grid grid-cols-1 lg:grid-cols-2 ${item.side === "right" ? "lg:[&>article]:lg:col-start-2" : ""}`}
                >
                  <article className={`rounded-2xl border border-[rgba(186,203,189,0.1)] bg-white p-6 shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] opacity-0 motion-safe:animate-fade-in-up [animation-fill-mode:forwards] ${roadmapDelays[index]}`}>
                    <p className="text-4xl font-extrabold leading-none text-[rgba(0,109,67,0.2)]">{item.year}</p>
                    <h3 className="pt-3 text-2xl font-bold text-[#161c23]">{item.title}</h3>
                    <p className="pt-3 text-sm leading-relaxed text-[#475569]">{item.desc}</p>
                  </article>

                  <div className="absolute left-4 top-[50px] h-4 w-4 -translate-x-1/2 rounded-full border-4 border-white bg-[#006d43] lg:left-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-8 sm:py-24">
        <div className="relative mx-auto w-full max-w-[1280px] overflow-hidden rounded-[32px] bg-[#161c23] px-6 py-12 text-center sm:px-10 sm:py-16 lg:rounded-[48px] lg:px-16 lg:py-24">
          <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-[rgba(0,208,132,0.2)] blur-[60px]" />
          <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[rgba(63,173,254,0.12)] blur-[60px]" />

          <div className="relative z-10">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">Sẵn sàng kiến tạo tương lai?</h2>
            <p className="mx-auto max-w-2xl pt-5 text-base leading-relaxed text-[#94a3b8] sm:text-lg">
              Gia nhập mạng lưới của chúng tôi để cùng xây dựng những giải pháp hạ tầng thông minh và bền vững hơn.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/thanh-vien"
                className="rounded-full bg-[#006d43] px-8 py-3 text-sm font-bold text-white transition-transform hover:scale-[1.02]"
              >
                Trở thành thành viên
              </Link>
              <Link
                to="/hoat-dong-tin-tuc"
                className="rounded-full border border-[rgba(255,255,255,0.2)] bg-[rgba(255,255,255,0.1)] px-8 py-3 text-sm font-bold text-white backdrop-blur-md transition-colors hover:bg-[rgba(255,255,255,0.2)]"
              >
                Tìm hiểu thêm
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
