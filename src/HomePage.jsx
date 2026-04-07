import Footer from "./components/Footer"
import Hero from "./components/Hero"
import Stats from "./components/Stats"
import ResearchFields from "./components/ResearchFields"
import Missions from "./components/Missions"
import News from "./components/News"
import Network from "./components/Network"
import Gallery from "./components/Gallery"
import Navbar from "./components/Navbar"

export default function HomePage() {
  return (
    <div className="bg-neab-bg font-sans text-neab-text min-h-screen relative overflow-x-hidden pt-16">
      <Navbar />
      <main className="flex flex-col relative w-full lg:mb-0 mb-[100px]">
        <div className="relative">
          <Hero />
          <div className="relative -mt-16 z-20 w-full px-4 lg:px-8">
             <Stats />
          </div>
        </div>
        <ResearchFields />
        <Missions />
        <News />
        <Network />
        <Gallery />
      </main>
      <Footer />
    </div>
  )
}
