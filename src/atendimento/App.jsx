import Header from './Header'
import Hero from './Hero'
import Situations from './Situations'
import Assuntos from './Assuntos'
import MariaDaPenha from './MariaDaPenha'
import PracticeAreas from './PracticeAreas'
import HowItWorks from './HowItWorks'
import AboutKaren from './AboutKaren'
import Team from './Team'
import Region from './Region'
import FAQ from './FAQ'
import Conteudo from './Conteudo'
import InstagramPrint from './InstagramPrint'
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
        <Assuntos />
        <MariaDaPenha />
        <PracticeAreas />
        <HowItWorks />
        <AboutKaren />
        <Team />
        <Region />
        <FAQ />
        <Conteudo />
        <InstagramPrint />
      </main>

      {/* Foto contínua ao fundo do encerramento + rodapé */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/karen-editorial.jpg"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover"
            style={{ objectPosition: '50% 16%' }}
            loading="lazy"
            onError={(e) => { e.target.style.display = 'none' }}
          />
          <div className="absolute inset-0 bg-ink/15" />
        </div>
        <CTASection />
        <Footer />
      </div>
      <WhatsAppFloat />
      <MobileWaBar />
    </div>
  )
}
