import { motion } from 'framer-motion'
import WaButton from './WaButton'

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex flex-col overflow-hidden bg-ink">

      {/* ── Foto inteira ao fundo ── */}
      <div className="absolute inset-0 -z-0">
        <img
          src="/images/karen-editorial.jpg"
          alt="Dra. Karen do Nascimento, advogada criminalista em Tramandaí/RS"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: '50% 14%' }}
          fetchpriority="high"
          onError={(e) => { e.target.style.display = 'none' }}
        />
        {/* Sombra leve para legibilidade */}
        <div className="absolute inset-0 bg-gradient-to-br from-ink/75 via-ink/25 to-ink/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
      </div>

      {/* ── Conteúdo: bloco superior-esquerdo + bloco inferior-direito ── */}
      <div className="relative z-10 flex-1 flex flex-col justify-between max-w-7xl w-full mx-auto px-6 lg:px-14 pt-32 pb-14 lg:pt-36 lg:pb-16">

        {/* BLOCO 1 — superior esquerdo */}
        <div className="max-w-[640px]">
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex items-center gap-3 mb-7"
          >
            <span className="w-8 h-px bg-white/45 flex-shrink-0" />
            <span className="label text-white/60">Advocacia Criminal · Litoral Norte Gaúcho</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="font-display text-white text-[clamp(2rem,4.2vw,3.4rem)] leading-[1.05] tracking-tight mb-5 drop-shadow-[0_2px_18px_rgba(0,0,0,0.55)]"
          >
            <span className="font-light">Quando a sua liberdade está em questão, </span>
            <span className="font-black">cada decisão importa.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="font-sans font-light text-white/75 text-[0.98rem] leading-[1.8] max-w-[460px] mb-9 drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]"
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
            <a href="#atuacao" className="btn-ghost">
              Conheça a atuação
            </a>
          </motion.div>
        </div>

        {/* BLOCO 2 — inferior direito: frase forte */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="self-end text-right mt-10"
        >
          <p className="font-display font-black uppercase text-white leading-[1.02] tracking-tight text-[clamp(1.5rem,3.4vw,2.9rem)] drop-shadow-[0_2px_18px_rgba(0,0,0,0.6)]">
            Antes de uma acusação,<br />existe um ser humano.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
