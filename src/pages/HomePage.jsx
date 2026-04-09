import PageShell from "../components/layout/PageShell";
import HeroSection from "../components/home/HeroSection";
import StatsSection from "../components/home/StatsSection";
import CompetenciesSection from "../components/home/CompetenciesSection";
import ManifestoSection from "../components/home/ManifestoSection";
import NewsPreviewSection from "../components/home/NewsPreviewSection";
import PartnersSection from "../components/home/PartnersSection";
import GalleryPreviewSection from "../components/home/GalleryPreviewSection";

export default function HomePage() {
  return (
    <PageShell>
      <HeroSection />
      <StatsSection />
      <CompetenciesSection />
      <ManifestoSection />
      <NewsPreviewSection />
      <PartnersSection />
      <GalleryPreviewSection />
    </PageShell>
  );
}
