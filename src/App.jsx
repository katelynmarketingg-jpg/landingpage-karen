import Header from './components/Header'
import Hero from './components/Hero'
import Situations from './components/Situations'
import Flagrante from './components/Flagrante'
import MariaDaPenha from './components/MariaDaPenha'
import PracticeAreas from './components/PracticeAreas'
import HowItWorks from './components/HowItWorks'
import AboutKaren from './components/AboutKaren'
import Team from './components/Team'
import Region from './components/Region'
import FAQ from './components/FAQ'
import Conteudo from './components/Conteudo'
import CTASection from './components/CTASection'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'
import MobileWaBar from './components/MobileWaBar'

export default function App() {
  return (
    <div className="overflow-x-hidden pb-[78px] md:pb-0">
      <Header />
      <main>
        <Hero />
        <Situations />
        <Flagrante />
        <MariaDaPenha />
        <PracticeAreas />
        <HowItWorks />
        <AboutKaren />
        <Team />
        <Region />
        <FAQ />
        <Conteudo />
        <CTASection />
      </main>
      <Footer />
      <WhatsAppFloat />
      <MobileWaBar />
    </div>
  )
}
