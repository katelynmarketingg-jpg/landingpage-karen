import { motion } from 'framer-motion'
import WaButton from './WaButton'

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex flex-col overflow-hidden bg-ink">

      {/* ── Foto de fundo (inteira) ── */}
      <div className="absolute inset-0 -z-0">
        <img
          src="/images/karen-editorial.jpg"
          alt="Dra. Karen do Nascimento, advogada criminalista em Tramandaí/RS"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: '50% 16%' }}
          fetchpriority="high"
          onError={(e) => { e.target.style.display = 'none' }}
        />
        {/* Sombra leve só para legibilidade */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-ink/25 to-ink/5" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-ink/20" />
      </div>

      {/* ── Conteúdo ── */}
      <div className="relative z-10 flex-1 flex flex-col justify-center max-w-7xl w-full mx-auto px-6 lg:px-14 pt-32 pb-24 lg:py-28">

        {/* Overline */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex items-center gap-3 mb-10"
        >
          <span className="w-8 h-px bg-white/45 flex-shrink-0" />
          <span className="label text-white/60">Advocacia Criminal · Litoral Norte Gaúcho</span>
        </motion.div>

        {/* Título dividido: parte à esquerda, continuação à direita */}
        <div className="flex flex-col gap-2 lg:gap-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="font-display font-light text-white text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.05] tracking-tight max-w-[14ch] drop-shadow-[0_2px_18px_rgba(0,0,0,0.5)]"
          >
            Quando a sua liberdade está em questão,
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.65, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="font-display font-black text-white text-[clamp(2.2rem,5vw,4rem)] leading-[1.0] tracking-tight self-end text-right max-w-[13ch] drop-shadow-[0_2px_18px_rgba(0,0,0,0.5)]"
          >
            cada decisão importa.
          </motion.p>
        </div>
      </div>

      {/* ── Rodapé do hero: subtítulo + CTA + stats ── */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 lg:px-14 pb-14">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="max-w-[440px]"
          >
            <p className="font-sans font-light text-white/75 text-[0.95rem] leading-[1.8] mb-7 drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]">
              Atuação em prisões em flagrante, Lei Maria da Penha, investigações policiais e processos criminais, desde os primeiros momentos.
            </p>
            <WaButton message="geral" track="whatsapp_hero" variant="primary" showArrow>
              Fale com nosso escritório
            </WaButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="flex items-center gap-8 lg:pb-1"
          >
            <div>
              <span className="block font-display font-black text-white text-[1.6rem] leading-none drop-shadow">20+</span>
              <span className="block font-sans font-light text-white/65 text-[8px] tracking-[0.2em] uppercase mt-1">anos de atuação criminal</span>
            </div>
            <div className="w-px h-8 bg-white/25" />
            <div>
              <span className="block font-sans font-black italic text-white text-[1.05rem] leading-tight drop-shadow">Defesa criminal</span>
              <span className="block font-sans font-light text-white/65 text-[8px] tracking-[0.2em] uppercase mt-1">técnica &amp; humana</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
