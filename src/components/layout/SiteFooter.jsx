import { Link } from "react-router-dom";
import { navLinks } from "../../data/siteContent";

const researchLinks = ["Hệ sinh thái đường sắt", "Hạ tầng đô thị", "Chuyển đổi số"];

export default function SiteFooter() {
  return (
    <footer id="footer" className="border-t border-[#dde3ed] bg-[#f1f5f9] px-4 pb-16 pt-16 sm:px-8 sm:pt-20">
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-5">
          <h3 className="text-2xl font-bold leading-tight text-[#0f172a]">
            Smart Infrastructure
            <br />
            Network
          </h3>
          <p className="text-sm leading-relaxed text-[#64748b]">
            Thúc đẩy kết nối toàn cầu bằng nghiên cứu, đổi mới sáng tạo và hợp tác chiến lược trong hệ thống hạ tầng.
          </p>
        </div>

        <div className="space-y-5">
          <h4 className="text-xs font-bold uppercase tracking-[1.2px] text-[#0f172a]">Điều hướng</h4>
          <ul className="space-y-3 text-xs uppercase tracking-[1.2px] text-[#64748b]">
            {navLinks.map((item) => (
              <li key={item.path}>
                <Link to={item.path} className="transition-colors hover:text-neab-primary">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-5">
          <h4 className="text-xs font-bold uppercase tracking-[1.2px] text-[#0f172a]">Lĩnh vực nghiên cứu</h4>
          <ul className="space-y-3 text-xs uppercase tracking-[1.2px] text-[#64748b]">
            {researchLinks.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="space-y-5">
          <h4 className="text-xs font-bold uppercase tracking-[1.2px] text-[#0f172a]">Cập nhật</h4>
          <p className="text-sm text-[#64748b]">Đăng ký nhận bản tin khoa học định kỳ.</p>
          <form className="flex" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Địa chỉ email"
              className="w-full rounded-l-lg border border-transparent px-4 py-2 text-sm outline-none ring-0 placeholder:text-slate-500"
            />
            <button type="submit" className="rounded-r-lg bg-emerald-500 px-4 py-2 text-sm font-bold text-white hover:bg-emerald-600">
              Gửi
            </button>
          </form>
        </div>
      </div>

      <div className="mx-auto mt-12 w-full max-w-[1280px] border-t border-[#e2e8f0] pt-8 text-center">
        <p className="text-[10px] uppercase tracking-[1px] text-[#64748b]">© 2026 Smart Infrastructure Network. The Living Laboratory.</p>
      </div>
    </footer>
  );
}
