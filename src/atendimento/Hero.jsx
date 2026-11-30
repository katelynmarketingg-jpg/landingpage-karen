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

      {/* ── Foto contínua ao fundo das DUAS telas ── */}
      <div className="absolute inset-0 -z-0">
        <img
          src="/images/karen-editorial.jpg"
          alt="Dra. Karen do Nascimento, advogada criminalista em Tramandaí/RS"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: '50% 50%' }}
          fetchpriority="high"
          onError={(e) => { e.target.style.display = 'none' }}
        />
        <div className="absolute inset-0 bg-ink/25" />
      </div>

      {/* ── TELA 1 ── */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* sombra para legibilidade (topo/esquerda) */}
        <div className="absolute inset-0 bg-gradient-to-br from-ink/85 via-ink/30 to-transparent pointer-events-none" />

        <div className="relative flex-1 flex flex-col justify-center max-w-7xl w-full mx-auto px-6 lg:px-14 pt-32 pb-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex items-center gap-3 mb-8"
          >
            <span className="w-8 h-px bg-white/45 flex-shrink-0" />
            <span className="label text-white/60">Advocacia Criminal · Litoral Norte Gaúcho</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="font-display font-light text-white text-[clamp(2.2rem,5vw,4rem)] leading-[1.06] tracking-tight max-w-[15ch] mb-9 drop-shadow-[0_2px_18px_rgba(0,0,0,0.55)]"
          >
            Quando a sua liberdade está em questão,
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="font-sans font-light text-white/75 text-[0.98rem] leading-[1.8] max-w-[440px] mb-9 drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]"
          >
            Atuação em prisões em flagrante, Lei Maria da Penha, investigações policiais e processos criminais, desde os primeiros momentos.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85 }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <WaButton message="geral" track="whatsapp_hero" variant="primary" showArrow>
              Fale com nosso escritório
            </WaButton>
            <a href="#atuacao" className="btn-ghost">Conheça a atuação</a>
          </motion.div>
        </div>

        <div className="relative max-w-7xl w-full mx-auto px-6 lg:px-14 pb-10">
          <Scroll />
        </div>
      </div>

      {/* ── TELA 2 (continuação da foto) ── */}
      <div className="relative z-10 min-h-screen flex items-center">
        {/* sombra para legibilidade (baixo/direita) */}
        <div className="absolute inset-0 bg-gradient-to-tl from-ink/85 via-ink/25 to-transparent pointer-events-none" />

        <div className="relative max-w-7xl w-full mx-auto px-6 lg:px-14 flex justify-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-120px' }}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-right max-w-[11ch]"
          >
            <p className="font-display font-black text-white text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.0] tracking-tight drop-shadow-[0_2px_20px_rgba(0,0,0,0.6)]">
              cada decisão importa.
            </p>
            <p className="font-sans font-light italic text-white/70 text-[1.05rem] leading-snug mt-6 drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]">
              Antes de uma acusação, existe um ser humano.
            </p>
            <div className="mt-8 flex justify-end">
              <WaButton message="geral" track="whatsapp_hero_2" variant="ghost" showArrow>
                Fale com nosso escritório
              </WaButton>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
