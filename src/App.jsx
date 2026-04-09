import { Header } from "@/components/Header"
import { ArticleTabs } from "@/components/ArticleTabs"
import { Newsletter } from "@/components/Newsletter"
import { Footer } from "@/components/Footer"
import { ScrollToTop } from "@/components/ScrollToTop"
import { HeroSection } from "./components/HeroSection"

function App() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <Header />
      <HeroSection />
      <ArticleTabs />
      <Newsletter />
      <Footer />
      <ScrollToTop />
    </div>
  )
}

export default App