import { useState } from "react";
import { NavLink } from "react-router-dom";
import { navLinks } from "../../data/siteContent";

export default function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    [
      "border-b-2 pb-1 text-sm transition-colors",
      isActive
        ? "border-emerald-500 text-emerald-600 font-semibold"
        : "border-transparent text-slate-600 hover:border-emerald-200 hover:text-neab-primary",
    ].join(" ");

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/40 bg-white/70 shadow-[0_12px_40px_0_rgba(1,18,34,0.06)] backdrop-blur-xl motion-safe:animate-fade-in-up">
      <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between px-4 py-4 sm:px-8">
        <NavLink to="/" className="text-lg font-bold tracking-tight text-[#0f172a] transition-colors hover:text-neab-primary">
          Smart Infrastructure Network
        </NavLink>

        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((item) => (
            <NavLink key={item.path} to={item.path} className={linkClass} end={item.path === "/"}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Tìm kiếm"
            className="hidden h-9 w-9 place-items-center rounded-full text-slate-700 transition-colors hover:bg-slate-100 sm:grid"
          >
            <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>

          <a
            href="#footer"
            className="hidden rounded-full bg-neab-primary px-5 py-2 text-sm font-semibold text-white shadow-sm transition-transform hover:scale-[1.02] hover:bg-[#055f3b] sm:inline-flex"
          >
            Liên hệ
          </a>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Mở menu"
            className="grid h-9 w-9 place-items-center rounded-full text-slate-700 transition-colors hover:bg-slate-100 lg:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="border-t border-slate-100 bg-white px-4 py-3 opacity-0 motion-safe:animate-scale-in [animation-fill-mode:forwards] lg:hidden">
          <nav className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={linkClass}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
            <a
              href="#footer"
              onClick={() => setIsOpen(false)}
              className="mt-2 inline-flex w-fit rounded-full bg-neab-primary px-5 py-2 text-sm font-semibold text-white"
            >
              Liên hệ
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
