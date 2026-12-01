import { motion } from 'framer-motion'
import WaButton from './WaButton'

export default function CTASection() {
  return (
    <section id="encerramento" className="relative min-h-screen flex items-end justify-center overflow-hidden">

      {/* Foto de fundo */}
      <div className="absolute inset-0">
        <img
          src="/images/karen-editorial.jpg"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover"
          style={{ objectPosition: 'right center' }}
          loading="lazy"
          onError={(e) => { e.target.style.display = 'none' }}
        />
      </div>
      <div className="absolute inset-0 bg-ink-mid -z-10" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/45 to-ink/30" />

      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 lg:px-14 py-28 lg:py-36 text-center">
        <motion.div
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex items-center justify-center gap-4 mb-10"
        >
          <div className="w-12 h-px bg-white/20" />
          <div className="w-1 h-1 rotate-45 bg-white/30" />
          <div className="w-12 h-px bg-white/20" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="font-display font-black text-[clamp(1.7rem,3.6vw,2.7rem)] text-white leading-[1.12] tracking-tight mb-7 max-w-[24ch] mx-auto drop-shadow-[0_2px_20px_rgba(0,0,0,0.7)]"
        >
          Você não precisa enfrentar uma situação criminal sem compreender quais são os seus direitos.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-sans font-light text-white/75 text-[1rem] leading-[1.9] max-w-xl mx-auto mb-11 drop-shadow-[0_2px_14px_rgba(0,0,0,0.8)]"
        >
          Independentemente das circunstâncias, a orientação jurídica permite compreender o que está acontecendo, avaliar as possibilidades legais e tomar decisões de maneira consciente.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="flex flex-col items-center gap-5"
        >
          <WaButton message="geral" track="whatsapp_encerramento" variant="primary" showArrow>
            Fale com nosso escritório
          </WaButton>
          <span className="font-sans font-light text-[12px] tracking-[0.18em] uppercase text-white/40">
            Atendimento presencial e online
          </span>
        </motion.div>
      </div>
    </section>
  )
}
