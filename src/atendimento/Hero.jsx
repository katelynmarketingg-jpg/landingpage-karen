import { motion } from 'framer-motion'
import WaButton from './WaButton'

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex bg-ink overflow-hidden">

      {/* ── BLOCO 1 — Conteúdo (metade esquerda) ── */}
      <div className="relative z-10 w-full lg:w-1/2 flex flex-col justify-end lg:justify-center px-6 lg:px-14 pb-16 pt-32 lg:py-0">

        {/* Overline */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex items-center gap-3 mb-8"
        >
          <span className="w-8 h-px bg-white/30 flex-shrink-0" />
          <span className="label text-white/40">Advocacia Criminal · Litoral Norte Gaúcho</span>
        </motion.div>

        {/* H1 */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="font-display text-[clamp(2rem,4vw,3.2rem)] leading-[1.06] tracking-tight text-white mb-6 max-w-[15ch]"
        >
          <span className="font-light">Quando a sua liberdade está em questão, </span>
          <span className="font-black">cada decisão importa.</span>
        </motion.h1>

        {/* Texto complementar */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="font-sans font-light text-white/55 text-[0.98rem] leading-[1.85] max-w-[460px] mb-10"
        >
          Atuação em prisões em flagrante, Lei Maria da Penha, investigações policiais e processos criminais, desde os primeiros momentos.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="flex flex-col gap-3 items-start"
        >
          <WaButton message="geral" track="whatsapp_hero" variant="primary" showArrow>
            Fale com nosso escritório
          </WaButton>
          <span className="font-sans font-light text-white/45 text-[12px] tracking-[0.18em] uppercase pl-1">
            Tramandaí/RS — Litoral Norte Gaúcho
          </span>
        </motion.div>

        {/* Linha de confiança (dado real) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 1 }}
          className="flex items-center gap-8 mt-14 pt-8 border-t border-white/8"
        >
          <div>
            <span className="block font-display font-black text-white text-[1.6rem] leading-none">20+</span>
            <span className="block font-sans font-light text-white/35 text-[8px] tracking-[0.2em] uppercase mt-1">anos de atuação criminal</span>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div>
            <span className="block font-sans font-black italic text-white text-[1.05rem] leading-tight">Defesa criminal</span>
            <span className="block font-sans font-light text-white/35 text-[8px] tracking-[0.2em] uppercase mt-1">técnica &amp; humana</span>
          </div>
        </motion.div>
      </div>

      {/* ── BLOCO 2 — Foto (metade direita, desktop) ── */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="hidden lg:block absolute right-0 top-0 bottom-0 w-1/2"
      >
        <img
          src="/images/karen-editorial.jpg"
          alt="Dra. Karen do Nascimento, advogada criminalista em Tramandaí/RS"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: '50% 30%' }}
          fetchpriority="high"
          onError={(e) => { e.target.style.display = 'none' }}
        />
        {/* costura suave entre os dois blocos */}
        <div className="absolute inset-y-0 left-0 w-[22%] bg-gradient-to-r from-ink to-transparent" />
      </motion.div>

      {/* Mobile: foto de fundo */}
      <div className="lg:hidden absolute inset-0 -z-0">
        <img
          src="/images/karen-editorial.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: '50% 25%' }}
          onError={(e) => { e.target.style.display = 'none' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/45" />
      </div>
    </section>
  )
}
