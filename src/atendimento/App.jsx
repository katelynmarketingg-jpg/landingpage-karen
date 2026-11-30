import Header from './Header'
import Hero from './Hero'
import Situations from './Situations'
import Flagrante from './Flagrante'
import MariaDaPenha from './MariaDaPenha'
import PracticeAreas from './PracticeAreas'
import HowItWorks from './HowItWorks'
import AboutKaren from './AboutKaren'
import Team from './Team'
import Region from './Region'
import FAQ from './FAQ'
import Conteudo from './Conteudo'
import CTASection from './CTASection'
import Footer from './Footer'
import WhatsAppFloat from './WhatsAppFloat'
import MobileWaBar from './MobileWaBar'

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
