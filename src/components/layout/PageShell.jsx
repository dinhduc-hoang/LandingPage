import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";

export default function PageShell({ children }) {
  return (
    <div className="min-h-screen overflow-x-hidden bg-neab-bg text-neab-text">
      <SiteHeader />
      <main className="pt-20 motion-safe:animate-fade-in">{children}</main>
      <SiteFooter />
    </div>
  );
}
