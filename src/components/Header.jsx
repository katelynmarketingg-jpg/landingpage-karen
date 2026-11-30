import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import WaButton from './WaButton'

const navLinks = [
  { label: 'Início', href: '#inicio' },
  { label: 'Áreas de atuação', href: '#atuacao' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Equipe', href: '#equipe' },
  { label: 'Dúvidas frequentes', href: '#duvidas' },
  { label: 'Contato', href: '#contato' },
]

function Logo() {
  const [imgOk, setImgOk] = useState(true)
  return (
    <a href="#inicio" className="absolute top-3 left-6 lg:left-14 group" aria-label="Karen do Nascimento Advocacia Criminal">
      {imgOk ? (
        <img
          src="/images/logo-white.png"
          alt="Karen do Nascimento Advocacia Criminal"
          className="h-11 lg:h-14 w-auto object-contain"
          onError={() => setImgOk(false)}
        />
      ) : (
        <div className="flex items-center gap-3 pt-3">
          <div className="w-8 h-8 border border-white/30 flex items-center justify-center">
            <span className="font-sans font-bold text-white text-[10px] tracking-widest">KN</span>
          </div>
          <div className="hidden sm:block">
            <span className="block font-sans font-semibold text-white text-[11px] tracking-[0.22em] uppercase leading-tight">Karen do Nascimento</span>
            <span className="block font-sans font-light text-white/35 text-[8px] tracking-[0.38em] uppercase mt-0.5">Advocacia Criminal</span>
          </div>
        </div>
      )}
    </a>
  )
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <motion.header
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-ink/85 backdrop-blur-2xl border-b border-white/8' : 'bg-transparent'
      }`}
    >
      <Logo />

      <div className="max-w-7xl mx-auto px-6 lg:px-14 flex items-center justify-end h-[72px] gap-8">

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map(link => (
            <a
              key={link.label}
              href={link.href}
              className="font-sans font-medium text-[9px] tracking-[0.28em] uppercase text-white/45 hover:text-white transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <WaButton
            track="whatsapp_header"
            variant="plain"
            className="hidden sm:inline-flex bg-white hover:bg-[#ECECEC] text-ink font-sans font-semibold text-[9px] tracking-[0.28em] uppercase px-5 py-2.5 transition-all duration-300"
          >
            WhatsApp
          </WaButton>

          <button
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Abrir menu"
            aria-expanded={menuOpen}
            className="lg:hidden flex flex-col justify-center items-end gap-[5px] w-8 h-8 ml-1"
          >
            <span className={`block h-px bg-white transition-all duration-300 ${menuOpen ? 'w-5 rotate-45 translate-y-[7px]' : 'w-5'}`} />
            <span className={`block h-px bg-white transition-all duration-300 ${menuOpen ? 'opacity-0 w-0' : 'w-3'}`} />
            <span className={`block h-px bg-white transition-all duration-300 ${menuOpen ? 'w-5 -rotate-45 -translate-y-[7px]' : 'w-5'}`} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden bg-ink/95 backdrop-blur-2xl border-t border-white/8"
          >
            <div className="px-6 pt-4 pb-8 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ x: -16, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="font-sans font-medium text-[9px] tracking-[0.3em] uppercase text-white/45 hover:text-white transition-colors duration-200 py-3.5 border-b border-white/5"
                >
                  {link.label}
                </motion.a>
              ))}
              <WaButton
                track="whatsapp_menu_mobile"
                variant="plain"
                className="mt-5 bg-white text-ink font-sans font-semibold text-[9px] tracking-[0.28em] uppercase py-3.5"
              >
                Falar no WhatsApp
              </WaButton>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
