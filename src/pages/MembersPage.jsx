import { useState } from "react";
import PageShell from "../components/layout/PageShell";

const imgCollaborationTeam = "https://www.figma.com/api/mcp/asset/64505d0d-2b71-446e-827d-be76ff59934e";
const imgBoardMember = "https://www.figma.com/api/mcp/asset/2cbc29b4-e2cd-4f3e-84f8-8d2f937fcdc6";
const imgBoardMember1 = "https://www.figma.com/api/mcp/asset/df3f70b4-8df7-49b1-84f0-674274ef55b6";
const imgBoardMember2 = "https://www.figma.com/api/mcp/asset/73c6e4a8-2b12-4eec-b5b3-1fbb298b882e";
const imgBoardMember3 = "https://www.figma.com/api/mcp/asset/45e60705-8a07-4444-a81b-2a7cd3ac8b96";
const imgRailway = "https://www.figma.com/api/mcp/asset/e36d1299-3b0c-466d-a027-5cc74aa25cf0";
const imgUrban = "https://www.figma.com/api/mcp/asset/2a3e61b3-9afa-4312-a9f5-99c8948a0051";
const imgTraffic = "https://www.figma.com/api/mcp/asset/a6312ce5-e396-475b-81ae-3eaf034cd901";
const imgCheck = "https://www.figma.com/api/mcp/asset/f1aae714-fbb0-45ad-ab62-4b9003688c21";

const boardMembers = [
  {
    name: "Nguyễn Văn A",
    role: "Chủ tịch Mạng lưới",
    bio: "PGS.TS - Chuyên gia đầu ngành về Quy hoạch hạ tầng đô thị thông minh.",
    image: imgBoardMember,
  },
  {
    name: "Trần Thị B",
    role: "Phó Chủ tịch Thường trực",
    bio: "Tiến sĩ Công nghệ Thông tin, điều phối các dự án Smart City cấp quốc gia.",
    image: imgBoardMember1,
  },
  {
    name: "Lê Hoàng C",
    role: "Thành viên Ban điều hành",
    bio: "Giám đốc chiến lược hạ tầng số, chuyên gia về kết nối vạn vật (IoT).",
    image: imgBoardMember2,
  },
  {
    name: "Phạm Minh D",
    role: "Thư ký Mạng lưới",
    bio: "Thạc sĩ Quản lý Hạ tầng, phụ trách đối ngoại và hợp tác quốc tế.",
    image: imgBoardMember3,
  },
];

const tabs = [
  { id: "all", label: "Tất cả" },
  { id: "railway", label: "Railway Ecosystem" },
  { id: "urban", label: "Urban Infra" },
  { id: "traffic", label: "Smart Traffic" },
];

const ecosystems = [
  {
    id: "railway",
    title: "Railway Ecosystem",
    total: "12 Thành viên tổ chức",
    icon: imgRailway,
    accentClass: "border-[#3fadfe] bg-[rgba(63,173,254,0.1)]",
    items: [
      { code: "VNR", name: "Tổng công ty Đường sắt VN" },
      { code: "TRC", name: "Viện Nghiên cứu Giao thông" },
      { code: "UTC", name: "Đại học Giao thông Vận tải" },
    ],
  },
  {
    id: "urban",
    title: "Urban Infra",
    total: "18 Thành viên tổ chức",
    icon: imgUrban,
    accentClass: "border-[#00d084] bg-[rgba(0,208,132,0.1)]",
    items: [
      { code: "HUD", name: "Tập đoàn Phát triển Đô thị" },
      { code: "NUP", name: "Viện Quy hoạch Đô thị QG" },
      { code: "UHA", name: "Đại học Kiến trúc Hà Nội" },
    ],
  },
  {
    id: "traffic",
    title: "Smart Traffic",
    total: "15 Thành viên tổ chức",
    icon: imgTraffic,
    accentClass: "border-[#4f6073] bg-[rgba(166,184,205,0.2)]",
    items: [
      { code: "ITS", name: "Hệ thống Giao thông Thông minh" },
      { code: "ELC", name: "Tập đoàn Elcom" },
      { code: "AVT", name: "Học viện Kỹ thuật Quân sự" },
    ],
  },
];

const principles = [
  {
    number: "1",
    title: "Tự nguyện & Đồng thuận",
    description: "Mọi quyết định và hoạt động đều dựa trên tinh thần tự nguyện đóng góp và sự đồng thuận của các thành viên.",
  },
  {
    number: "2",
    title: "Chia sẻ giá trị",
    description: "Kết nối dữ liệu, tri thức và nguồn lực để tạo ra giá trị chung vượt trội cho toàn hệ sinh thái.",
  },
  {
    number: "3",
    title: "Minh bạch & Liêm chính",
    description: "Quy trình làm việc rõ ràng, tuân thủ các chuẩn mực đạo đức trong nghiên cứu và kinh doanh.",
  },
];

const joinSteps = [
  "Gửi hồ sơ năng lực tổ chức/cá nhân",
  "Ban điều hành thẩm định và phê duyệt",
  "Ký kết bản ghi nhớ hợp tác (MOU)",
  "Tham gia các tổ chuyên môn theo lĩnh vực",
];

const boardDelays = ["[animation-delay:70ms]", "[animation-delay:130ms]", "[animation-delay:190ms]", "[animation-delay:250ms]"];
const ecosystemDelays = ["[animation-delay:70ms]", "[animation-delay:130ms]", "[animation-delay:190ms]"];
const principleDelays = ["[animation-delay:90ms]", "[animation-delay:150ms]", "[animation-delay:210ms]"];

export default function MembersPage() {
  const [activeTab, setActiveTab] = useState("all");

  const visibleEcosystems = activeTab === "all" ? ecosystems : ecosystems.filter((item) => item.id === activeTab);

  return (
    <PageShell>
      <section className="px-4 pb-10 pt-10 sm:px-8 sm:pt-12">
        <div className="mx-auto w-full max-w-[1280px] rounded-3xl bg-[#eef4fe] p-6 sm:p-10 lg:p-16">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10">
            <div className="opacity-0 motion-safe:animate-slide-up [animation-fill-mode:forwards]">
              <span className="inline-flex rounded-full bg-[#31e193] px-4 py-1 text-xs font-bold uppercase tracking-[1.2px] text-[#002111]">Community</span>
              <h1 className="pt-4 text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] text-[#161c23] sm:text-5xl lg:text-6xl">
                <span className="block">Hệ sinh thái</span>
                <span className="block text-[#00d084]">Đổi mới Sáng</span>
                <span className="block text-[#00d084]">tạo</span>
              </h1>
              <p className="max-w-[560px] pt-5 text-base leading-relaxed text-[#4f6073] sm:text-lg">
                Nơi hội tụ các chuyên gia, tổ chức và doanh nghiệp hàng đầu trong lĩnh vực hạ tầng thông minh, cùng kiến tạo tương lai đô thị bền vững.
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] opacity-0 motion-safe:animate-scale-in [animation-delay:120ms] [animation-fill-mode:forwards]">
              <img src={imgCollaborationTeam} alt="Đội ngũ hợp tác" className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1280px] px-4 py-10 sm:px-8">
        <div className="mb-8 flex items-center gap-4 opacity-0 motion-safe:animate-fade-in-up [animation-fill-mode:forwards]">
          <h2 className="text-2xl font-bold tracking-tight text-[#161c23] sm:text-3xl">Ban điều hành</h2>
          <div className="h-[3px] flex-1 bg-[#dde3ed]" />
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {boardMembers.map((person, index) => (
            <article
              key={person.name}
              className={`rounded-2xl bg-white p-5 shadow-[0_12px_40px_0_rgba(1,18,34,0.06)] opacity-0 transition-transform duration-300 hover:-translate-y-0.5 motion-safe:animate-fade-in-up [animation-fill-mode:forwards] ${boardDelays[index]}`}
            >
              <div className="overflow-hidden rounded-xl bg-[#e8eef8]">
                <img src={person.image} alt={person.name} className="h-56 w-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]" />
              </div>
              <h3 className="pt-5 text-lg font-bold text-[#161c23]">{person.name}</h3>
              <p className="pt-1 text-sm font-semibold text-[#059669]">{person.role}</p>
              <p className="pt-3 text-xs leading-relaxed text-[#4f6073]">{person.bio}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1280px] px-4 py-10 sm:px-8">
        <div className="mx-auto max-w-[680px] text-center opacity-0 motion-safe:animate-fade-in-up [animation-fill-mode:forwards]">
          <h2 className="text-3xl font-bold tracking-tight text-[#161c23] sm:text-4xl">Thành viên mạng lưới</h2>
          <p className="pt-3 text-base text-[#4f6073]">Phân chia theo 3 trụ cột sinh thái chính của hạ tầng tương lai.</p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 opacity-0 motion-safe:animate-fade-in-up [animation-delay:80ms] [animation-fill-mode:forwards]">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-full px-6 py-2.5 text-sm font-medium transition-all duration-300 ${
                  active
                    ? "bg-[#10b981] text-white shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)]"
                    : "bg-[#e8eef8] text-[#4f6073] hover:bg-[#dfe8f5]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-6 xl:grid-cols-3">
          {visibleEcosystems.map((group, index) => (
            <article
              key={group.id}
              className={`opacity-0 motion-safe:animate-fade-in-up [animation-fill-mode:forwards] ${ecosystemDelays[index % ecosystemDelays.length]}`}
            >
              <div className={`rounded-2xl border-l-4 p-6 ${group.accentClass}`}>
                <div className="flex items-center gap-3">
                  <img src={group.icon} alt="" className="h-5 w-5" aria-hidden="true" />
                  <h3 className="text-xl font-bold text-[#161c23]">{group.title}</h3>
                </div>
                <p className="pt-2 text-xs text-[#4f6073]">{group.total}</p>
              </div>

              <div className="mt-4 space-y-3">
                {group.items.map((item) => (
                  <div key={item.code} className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-[0_1px_2px_0_rgba(0,0,0,0.05)]">
                    <div className="grid h-12 w-12 place-items-center rounded-lg bg-[#e8eef8] text-sm font-bold text-[#006d43]">{item.code}</div>
                    <p className="text-sm font-semibold text-[#161c23]">{item.name}</p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="px-4 pb-20 pt-10 sm:px-8 sm:pb-24">
        <div className="relative mx-auto w-full max-w-[1280px] overflow-hidden rounded-[32px] bg-[#0f172a] px-6 py-10 opacity-0 motion-safe:animate-fade-in-up [animation-delay:90ms] [animation-fill-mode:forwards] sm:px-10 sm:py-14 lg:px-16 lg:py-16">
          <div className="pointer-events-none absolute inset-y-6 right-0 w-1/3 bg-gradient-to-l from-[rgba(16,185,129,0.14)] to-transparent" />

          <div className="relative grid gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
            <div>
              <h2 className="text-4xl font-bold leading-[1.05] tracking-[-0.02em] text-white sm:text-5xl">
                <span className="block">Nguyên tắc &</span>
                <span className="block">Phương thức phối</span>
                <span className="block">hợp</span>
              </h2>

              <div className="mt-8 space-y-7">
                {principles.map((item, index) => (
                  <article
                    key={item.number}
                    className={`flex items-start gap-4 opacity-0 motion-safe:animate-fade-in-up [animation-fill-mode:forwards] ${principleDelays[index]}`}
                  >
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#10b981] text-lg font-bold text-white">{item.number}</div>
                    <div>
                      <h3 className="text-xl font-bold text-white">{item.title}</h3>
                      <p className="pt-2 text-sm leading-relaxed text-[#94a3b8]">{item.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <aside className="self-center rounded-2xl border border-white/10 bg-white/[0.05] p-6 backdrop-blur-sm opacity-0 motion-safe:animate-scale-in [animation-delay:180ms] [animation-fill-mode:forwards] sm:p-8">
              <h3 className="text-2xl font-bold text-[#34d399]">Cách thức tham gia</h3>
              <ul className="mt-6 space-y-4">
                {joinSteps.map((step) => (
                  <li key={step} className="flex items-center gap-3 text-sm text-[#cbd5e1] sm:text-base">
                    <img src={imgCheck} alt="" className="h-5 w-5" aria-hidden="true" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className="mt-8 w-full rounded-xl bg-[#10b981] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#0ea271]"
              >
                Đăng ký tham gia ngay
              </button>
            </aside>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
