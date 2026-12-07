import { useEffect } from 'react'
import { CartProvider } from './lib/cart'
import { initTracking, trackViewItem } from './lib/tracking'
import AnnouncementBar from './components/AnnouncementBar'
import Header from './components/Header'
import Hero from './components/Hero'
import ProofStrip from './components/ProofStrip'
import ProblemSolution from './components/ProblemSolution'
import Benefits from './components/Benefits'
import HowItWorks from './components/HowItWorks'
import Anatomy from './components/Anatomy'
import Specs from './components/Specs'
import DeskFit from './components/DeskFit'
import Comparison from './components/Comparison'
import Bundles from './components/Bundles'
import SocialProof from './components/SocialProof'
import Guarantee from './components/Guarantee'
import FAQ from './components/FAQ'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'
import StickyBar from './components/StickyBar'
import CartDrawer from './components/CartDrawer'
import OrbitLine from './components/OrbitLine'

export default function App() {
  useEffect(() => {
    initTracking()
    trackViewItem()
  }, [])

  return (
    <CartProvider>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] btn btn-primary btn-sm">
        Skip to content
      </a>
      <AnnouncementBar />
      <Header />
      <OrbitLine />
      <main id="main" className="relative z-[1]">
        <Hero />
        <ProofStrip />
        <ProblemSolution />
        <Benefits />
        <HowItWorks />
        <Anatomy />
        <Specs />
        <DeskFit />
        <Comparison />
        <Bundles />
        <SocialProof />
        <Guarantee />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <StickyBar />
      <CartDrawer />
    </CartProvider>
  )
}
