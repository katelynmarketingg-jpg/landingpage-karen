import { motion } from 'framer-motion'
import WaButton from './WaButton'

const Scroll = () => (
  <motion.div
    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 1 }}
    className="flex flex-col items-start gap-2"
  >
    <span className="label text-white/45">role para continuar</span>
    <motion.span
      animate={{ y: [0, 7, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      className="w-px h-9 bg-gradient-to-b from-white/40 to-transparent"
    />
  </motion.div>
)

export default function Hero() {
  return (
    <section id="inicio" className="relative bg-ink">

      {/* ── Foto contínua ao fundo das DUAS telas (sombra contínua, sem divisão no meio) ── */}
      <div className="absolute inset-0 -z-0">
        <img
          src="/images/karen-editorial.jpg"
          alt="Dra. Karen do Nascimento, advogada criminalista em Tramandaí/RS"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: '50% 112%' }}
          fetchpriority="high"
          onError={(e) => { e.target.style.display = 'none' }}
        />
        <div className="absolute inset-0 bg-ink/15" />
        {/* sombras laterais contínuas (full-height) — não há linha no meio */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/5 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-l from-ink/75 via-ink/5 to-transparent" />
      </div>

      {/* ── TELA 1 — frase completa à esquerda ── */}
      <div className="relative z-10 min-h-screen flex flex-col w-full px-6 lg:px-16 pt-32 pb-10">
        <div className="flex-1 flex items-center">
          <div className="max-w-[34ch]">
            <motion.div
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex items-center gap-3 mb-7"
            >
              <span className="w-8 h-px bg-white/45 flex-shrink-0" />
              <span className="label text-white/60">Advocacia Criminal · Litoral Norte Gaúcho</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="font-display text-white text-[clamp(1.6rem,2.8vw,2.5rem)] leading-[1.12] tracking-tight mb-9 max-w-[16ch] drop-shadow-[0_2px_18px_rgba(0,0,0,0.55)]"
            >
              <span className="font-light">Quando a sua liberdade está em questão, </span>
              <span className="font-black">cada decisão importa.</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.75 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <WaButton message="geral" track="whatsapp_hero" variant="primary" showArrow>
                Fale com nosso escritório
              </WaButton>
              <a href="#atuacao" className="btn-ghost">Conheça a atuação</a>
            </motion.div>
          </div>
        </div>

        <Scroll />
      </div>

      {/* ── TELA 2 — continuação da foto + texto à direita (mesma margem da esquerda) ── */}
      <div className="relative z-10 min-h-screen flex items-center justify-end w-full px-6 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-120px' }}
          transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-right max-w-[26ch]"
        >
          <p className="font-sans font-light text-white text-[clamp(1.15rem,1.9vw,1.6rem)] leading-[1.7] drop-shadow-[0_2px_14px_rgba(0,0,0,0.6)]">
            Atuação em prisões em flagrante, Lei Maria da Penha, investigações policiais e processos criminais, desde os primeiros momentos.
          </p>
          <div className="mt-9 flex justify-end">
            <WaButton message="geral" track="whatsapp_hero_2" variant="ghost" showArrow>
              Fale com nosso escritório
            </WaButton>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
