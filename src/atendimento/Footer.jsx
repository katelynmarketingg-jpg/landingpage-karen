import { useState } from 'react'
import { motion } from 'framer-motion'
import { PHONE_DISPLAY, EMAIL, ADDRESS, INSTAGRAM, INSTAGRAM_HANDLE, waLink } from '../lib/site'
import { WaIcon } from './WaButton'

const navLinks = [
  { label: 'Início', href: '#inicio' },
  { label: 'Áreas de atuação', href: '#atuacao' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Equipe', href: '#equipe' },
  { label: 'Dúvidas frequentes', href: '#duvidas' },
]

const IG = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.25} aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
  </svg>
)

function FooterLogo() {
  const [imgOk, setImgOk] = useState(true)
  if (imgOk) {
    return (
      <img
        src="/images/logo-white.png"
        alt="Karen do Nascimento Advocacia Criminal"
        className="h-11 w-auto object-contain mb-6"
        onError={() => setImgOk(false)}
      />
    )
  }
  return (
    <div className="flex items-center gap-3 mb-6">
      <div className="w-8 h-8 border border-white/20 flex items-center justify-center flex-shrink-0">
        <span className="font-sans font-bold text-white text-[10px] tracking-widest">KN</span>
      </div>
      <div>
        <span className="block font-sans font-semibold text-white text-[11px] tracking-[0.22em] uppercase">Karen do Nascimento</span>
        <span className="block font-sans font-light text-white/30 text-[8px] tracking-[0.38em] uppercase mt-0.5">Advocacia Criminal</span>
      </div>
    </div>
  )
}

export default function Footer() {
  return (
    <footer id="contato" className="relative z-10 border-t border-white/10 overflow-hidden">
      {/* Degradê sobre a foto contínua (vem do wrapper) */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/82 to-ink/92" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-14">

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 py-16 lg:py-20"
        >
          {/* Marca */}
          <div className="lg:col-span-2">
            <FooterLogo />
            <span className="block w-8 h-px bg-white/15 mb-5" />
            <p className="font-sans italic font-light text-white/40 text-[1.05rem] leading-snug mb-4">
              "Humanidade em cada etapa."
            </p>
            <p className="font-sans font-light text-white/30 text-[0.85rem] leading-[1.85] max-w-[300px]">
              Advocacia criminal com técnica, presença e responsabilidade, no Litoral Norte Gaúcho.
            </p>
            <div className="flex items-center gap-3 mt-7">
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" aria-label="Instagram"
                className="w-9 h-9 border border-white/10 hover:border-white/35 flex items-center justify-center text-white/30 hover:text-white/70 transition-all duration-300">
                <IG />
              </a>
              <a href={waLink('geral')} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"
                className="w-9 h-9 border border-white/10 hover:border-white/35 flex items-center justify-center text-white/30 hover:text-white/70 transition-all duration-300">
                <WaIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navegação */}
          <div>
            <h4 className="label text-white/25 mb-6">Navegação</h4>
            <ul className="space-y-3.5">
              {navLinks.map(l => (
                <li key={l.label}>
                  <a href={l.href} className="font-sans font-light text-white/35 hover:text-white text-[0.85rem] transition-colors duration-200">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="label text-white/25 mb-6">Contato</h4>
            <ul className="space-y-4">
              <li>
                <span className="block label text-white/20 text-[7.5px] mb-1">WhatsApp</span>
                <a href={waLink('geral')} target="_blank" rel="noopener noreferrer" className="font-sans font-light text-white/35 hover:text-white text-[0.85rem] transition-colors duration-200">{PHONE_DISPLAY}</a>
              </li>
              <li>
                <span className="block label text-white/20 text-[7.5px] mb-1">E-mail</span>
                <a href={`mailto:${EMAIL}`} className="font-sans font-light text-white/35 hover:text-white text-[0.85rem] transition-colors duration-200 break-all">{EMAIL}</a>
              </li>
              <li>
                <span className="block label text-white/20 text-[7.5px] mb-1">Endereço</span>
                <a href={ADDRESS.maps} target="_blank" rel="noopener noreferrer" className="font-sans font-light text-white/35 hover:text-white text-[0.85rem] leading-relaxed transition-colors duration-200">{ADDRESS.line} — {ADDRESS.cep}</a>
              </li>
              <li>
                <span className="block label text-white/20 text-[7.5px] mb-1">Instagram</span>
                <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="font-sans font-light text-white/35 hover:text-white text-[0.85rem] transition-colors duration-200">{INSTAGRAM_HANDLE}</a>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Bottom */}
        <div className="border-t border-white/5 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="label text-white/15 text-[7.5px]">
            © {new Date().getFullYear()} Karen do Nascimento Advocacia Criminal. Todos os direitos reservados.
          </p>
          <p className="label text-white/12 text-[7.5px]">
            Exercício privativo da advocacia · Conteúdo meramente informativo
          </p>
        </div>
      </div>
    </footer>
  )
}
