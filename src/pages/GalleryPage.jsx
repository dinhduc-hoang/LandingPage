import { useMemo, useState } from "react";
import PageShell from "../components/layout/PageShell";

const imgDocumentRailway = "https://www.figma.com/api/mcp/asset/932ce684-2df4-4301-9a4a-ba5fcae483ec";
const imgDocumentNews = "https://www.figma.com/api/mcp/asset/ce7bc708-287a-4bbf-898d-21439504ee41";
const imgDocumentLocked = "https://www.figma.com/api/mcp/asset/121f5655-4e79-4e33-afd1-cae97f46ba8b";
const imgAccessGate = "https://www.figma.com/api/mcp/asset/e2121e74-8368-4e43-be8e-81a319ce7eac";

const imgCategoryAll = "https://www.figma.com/api/mcp/asset/f024e1d3-f9b2-4e00-9892-e4be99f3ef9c";
const imgCategoryRailway = "https://www.figma.com/api/mcp/asset/700f3587-8837-4d9b-aa2f-ccd4e6b004de";
const imgCategoryUrban = "https://www.figma.com/api/mcp/asset/83158f51-2fba-41d6-b594-dfe558b3eaad";
const imgCategoryTraffic = "https://www.figma.com/api/mcp/asset/a0b0682f-21ac-4935-b3e2-1cefcdda1359";

const imgDate = "https://www.figma.com/api/mcp/asset/8174b3b1-56f8-4c57-87c9-523061eaf7d9";
const imgAuthor = "https://www.figma.com/api/mcp/asset/24c1bd70-6916-4474-ac70-ad4a42ac7dc8";
const imgSize = "https://www.figma.com/api/mcp/asset/a35cbf89-e092-4960-86d5-871733d71ffc";
const imgArrow = "https://www.figma.com/api/mcp/asset/96835d44-8bd8-49bf-a419-93e4a243f48e";
const imgRestricted = "https://www.figma.com/api/mcp/asset/511c24cc-fa2a-4b67-9f62-34049c2a3998";
const imgPrev = "https://www.figma.com/api/mcp/asset/b62e268a-e8c7-4e24-a1b3-1173c45b1bd5";
const imgNext = "https://www.figma.com/api/mcp/asset/ba07fb96-e94f-4f92-bc71-23232d57b46d";

const categories = [
  { id: "all", label: "Tất cả tài liệu", icon: imgCategoryAll },
  { id: "railway", label: "Railway", icon: imgCategoryRailway },
  { id: "urban", label: "Urban Infra", icon: imgCategoryUrban },
  { id: "traffic", label: "Smart Traffic", icon: imgCategoryTraffic },
];

const formats = ["PDF (124)", "CSV (42)", "Video (12)"];

const documents = [
  {
    id: "doc-1",
    category: "railway",
    type: "research",
    typeLabel: "Research Paper",
    date: "Oct 2023",
    title: "Thiết kế hạ tầng đường sắt tốc độ cao: Ứng dụng vật liệu composite thế hệ mới",
    summary: "Nghiên cứu này phân tích độ bền mỏi và khả năng chịu lực của tà vẹt composite trong điều kiện khí hậu nhiệt đới tại Việt Nam...",
    author: "PGS.TS Nguyễn Văn A",
    size: "2.4 MB",
    image: imgDocumentRailway,
    restricted: false,
  },
  {
    id: "doc-2",
    category: "traffic",
    type: "technical",
    typeLabel: "Technical Report",
    date: "Sep 2023",
    title: "Phân tích dữ liệu giao thông thời gian thực bằng công nghệ AI tại nút giao Thủ Thiêm",
    summary: "Tài liệu này đã bị hạn chế. Vui lòng đăng nhập với tài khoản Smart Infrastructure Network để xem nội dung chi tiết.",
    image: imgDocumentLocked,
    restricted: true,
  },
  {
    id: "doc-3",
    category: "urban",
    type: "news",
    typeLabel: "Scientific News",
    date: "Aug 2023",
    title: "Tương lai của hạ tầng đô thị xanh: Tích hợp cảm biến IOT vào cấu trúc bê tông",
    summary: "Tổng hợp các xu hướng mới nhất trong việc phát triển bê tông tự phục hồi và tích hợp mạng lưới cảm biến giám sát sức khỏe công trình...",
    author: "Dr. Sarah Jenkins",
    size: "5.1 MB",
    image: imgDocumentNews,
    restricted: false,
  },
];

const typeStyles = {
  research: "bg-[#31e193] text-[#002111]",
  technical: "bg-[#cee5ff] text-[#001d33]",
  news: "bg-[#d2e4fb] text-[#0b1d2d]",
};

const cardDelays = ["[animation-delay:70ms]", "[animation-delay:130ms]", "[animation-delay:190ms]"];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [page, setPage] = useState(1);

  const filteredDocuments = useMemo(() => {
    if (activeCategory === "all") {
      return documents;
    }

    return documents.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <PageShell>
      <section className="px-4 pb-20 pt-10 sm:px-8 sm:pb-24 sm:pt-12">
        <div className="mx-auto w-full max-w-[1280px]">
          <div className="opacity-0 motion-safe:animate-slide-up [animation-fill-mode:forwards]">
            <h1 className="text-4xl font-extrabold tracking-[-0.03em] text-[#161c23] sm:text-5xl lg:text-6xl">
              Digital <span className="text-[#006d43]">Repository</span>
            </h1>
            <p className="max-w-[672px] pt-4 text-base leading-relaxed text-[#4f6073] sm:text-lg">
              Truy cập các tài liệu nghiên cứu chuyên sâu, báo cáo kỹ thuật và dữ liệu từ mạng lưới cơ sở hạ tầng thông minh - The Living Laboratory.
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-6 rounded-xl border border-[rgba(186,203,189,0.15)] bg-[#eef4fe] p-6 opacity-0 motion-safe:animate-fade-in-up [animation-delay:80ms] [animation-fill-mode:forwards] md:flex-row md:items-center md:justify-between md:p-8">
            <div className="flex items-start gap-5">
              <img src={imgAccessGate} alt="Yêu cầu truy cập" className="h-14 w-14 shrink-0" />
              <div>
                <h2 className="text-xl font-bold text-[#161c23]">Requires network account to access</h2>
                <p className="pt-2 text-sm leading-relaxed text-[#3c4a40]">
                  Một số tài liệu khoa học và dữ liệu kỹ thuật yêu cầu tài khoản định danh trong hệ thống Smart Infrastructure Network để truy cập và tải xuống.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 md:justify-end">
              <button
                type="button"
                className="rounded-full bg-white px-7 py-2.5 text-sm font-semibold text-[#161c23] shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] transition-colors hover:bg-[#f7f9ff]"
              >
                Đăng nhập
              </button>
              <button
                type="button"
                className="rounded-full bg-[#006d43] px-7 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#055f3b]"
              >
                Yêu cầu cấp quyền
              </button>
            </div>
          </div>

          <div className="mt-10 grid gap-6 xl:grid-cols-12">
            <aside className="space-y-8 xl:col-span-3">
              <section className="opacity-0 motion-safe:animate-fade-in-up [animation-delay:80ms] [animation-fill-mode:forwards]">
                <p className="text-xs font-bold uppercase tracking-[1.2px] text-[#006d43]">Danh mục</p>
                <div className="mt-4 space-y-2">
                  {categories.map((item) => {
                    const active = item.id === activeCategory;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setActiveCategory(item.id);
                          setPage(1);
                        }}
                        className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                          active ? "bg-white text-[#006d43]" : "text-[#3c4a40] hover:bg-white/75"
                        }`}
                      >
                        <img src={item.icon} alt="" className="h-3 w-3" aria-hidden="true" />
                        <span className={`text-base ${active ? "font-medium" : "font-normal"}`}>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </section>

              <section className="opacity-0 motion-safe:animate-fade-in-up [animation-delay:140ms] [animation-fill-mode:forwards]">
                <p className="text-xs font-bold uppercase tracking-[1.2px] text-[#006d43]">Định dạng</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {formats.map((item) => (
                    <span key={item} className="rounded-full bg-[#e8eef8] px-3 py-1 text-xs font-medium text-[#4f6073]">
                      {item}
                    </span>
                  ))}
                </div>
              </section>
            </aside>

            <div className="xl:col-span-9">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(186,203,189,0.1)] pb-4 opacity-0 motion-safe:animate-fade-in-up [animation-delay:120ms] [animation-fill-mode:forwards]">
                <h2 className="text-sm font-bold uppercase tracking-[1.4px] text-[#3c4a40]">Railway Ecosystem Documents</h2>
                <p className="text-xs text-[#4f6073]">Hiển thị {filteredDocuments.length} trên 56 kết quả</p>
              </div>

              <div className="mt-4 space-y-4">
                {filteredDocuments.map((doc, index) => (
                  <article
                    key={doc.id}
                    className={`rounded-xl bg-white p-5 opacity-0 shadow-[0_12px_40px_0_rgba(1,18,34,0.06)] motion-safe:animate-fade-in-up [animation-fill-mode:forwards] sm:p-6 ${
                      cardDelays[index % cardDelays.length]
                    } ${doc.restricted ? "border border-[rgba(186,203,189,0.2)]" : ""}`}
                  >
                    <div className="flex flex-col gap-5 sm:flex-row">
                      <div className={`h-32 w-24 shrink-0 overflow-hidden rounded-md border border-[rgba(186,203,189,0.2)] bg-[#f1f5f9] ${doc.restricted ? "opacity-60 grayscale" : ""}`}>
                        <img src={doc.image} alt={doc.title} className="h-full w-full object-cover" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <span className={`rounded px-2 py-1 text-[10px] font-bold uppercase tracking-[0.2px] ${typeStyles[doc.type]}`}>{doc.typeLabel}</span>
                          <span className="inline-flex items-center gap-1 text-xs text-[#4f6073]">
                            <img src={imgDate} alt="" className="h-2.5 w-2.5" aria-hidden="true" />
                            {doc.date}
                          </span>
                        </div>

                        <h3 className={`pt-3 text-lg font-bold leading-tight sm:text-xl ${doc.restricted ? "text-[#94a3b8]" : "text-[#161c23]"}`}>{doc.title}</h3>

                        <p className={`pt-2 text-sm leading-relaxed ${doc.restricted ? "italic text-[#94a3b8]" : "text-[#4f6073]"}`}>{doc.summary}</p>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                          {doc.restricted ? (
                            <span className="inline-flex items-center gap-1 text-xs text-[#3c4a40]/70">
                              <img src={imgRestricted} alt="" className="h-3 w-2.5" aria-hidden="true" />
                              Truy cập hạn chế
                            </span>
                          ) : (
                            <div className="flex flex-wrap items-center gap-4 text-xs text-[#3c4a40]">
                              <span className="inline-flex items-center gap-1">
                                <img src={imgAuthor} alt="" className="h-2.5 w-2.5" aria-hidden="true" />
                                {doc.author}
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <img src={imgSize} alt="" className="h-2.5 w-2.5" aria-hidden="true" />
                                {doc.size}
                              </span>
                            </div>
                          )}

                          {doc.restricted ? (
                            <button type="button" className="rounded-full bg-[#e3e9f3] px-4 py-2 text-xs font-bold uppercase tracking-[1.2px] text-[#3c4a40] transition-colors hover:bg-[#d7e0ed]">
                              Đăng nhập
                            </button>
                          ) : (
                            <button type="button" className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[1.2px] text-[#006d43] transition-colors hover:text-[#055f3b]">
                              Chi tiết
                              <img src={imgArrow} alt="" className="h-2.5 w-2.5" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <div className="mt-8 flex items-center justify-center gap-2 opacity-0 motion-safe:animate-fade-in-up [animation-delay:160ms] [animation-fill-mode:forwards]">
                <button
                  type="button"
                  aria-label="Trang trước"
                  onClick={() => setPage((prev) => (prev > 1 ? prev - 1 : prev))}
                  className="grid h-10 w-10 place-items-center rounded-full bg-white transition-colors hover:bg-[#e8eef8]"
                >
                  <img src={imgPrev} alt="" className="h-3 w-2" aria-hidden="true" />
                </button>

                {[1, 2, 3].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setPage(item)}
                    className={`h-10 w-10 rounded-full text-sm transition-colors ${
                      page === item ? "bg-[#006d43] font-medium text-white shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1)]" : "bg-white text-[#3c4a40] hover:bg-[#e8eef8]"
                    }`}
                  >
                    {item}
                  </button>
                ))}

                <button
                  type="button"
                  aria-label="Trang sau"
                  onClick={() => setPage((prev) => (prev < 3 ? prev + 1 : prev))}
                  className="grid h-10 w-10 place-items-center rounded-full bg-white transition-colors hover:bg-[#e8eef8]"
                >
                  <img src={imgNext} alt="" className="h-3 w-2" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
