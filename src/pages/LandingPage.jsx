import TopNavBar from '../components/TopNavBar'
import HeroSection from '../components/HeroSection'
import InfiniteMarquee from '../components/InfiniteMarquee'
import SignatureStatement from '../components/SignatureStatement'
import CoffeeMatchmaker from '../components/CoffeeMatchmaker'
import MenuSelection from '../components/MenuSelection'
import AmbianceGallery from '../components/AmbianceGallery'
import SocialMediaWall from '../components/SocialMediaWall'
import FinalCTA from '../components/FinalCTA'
import Footer from '../components/Footer'

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <TopNavBar />
      <main>
        <HeroSection />
        <InfiniteMarquee />
        <SignatureStatement />
        <CoffeeMatchmaker />
        <MenuSelection />
        <AmbianceGallery />
        <SocialMediaWall />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}

export default LandingPage
