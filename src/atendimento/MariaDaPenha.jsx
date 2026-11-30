import { motion } from 'framer-motion'
import WaButton from './WaButton'

const rev = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] },
})

const blocos = [
  {
    tag: 'Defesa criminal',
    title: 'Foi acusado ou recebeu uma medida protetiva?',
    text: 'Entenda as determinações judiciais, as restrições que precisam ser respeitadas e os próximos passos — com defesa técnica desde o início.',
    track: 'whatsapp_maria_penha_defesa',
  },
  {
    tag: 'Orientação à vítima',
    title: 'Está enfrentando violência doméstica?',
    text: 'Orientação sobre medidas protetivas, acompanhamento e os procedimentos disponíveis para proteção, de acordo com cada situação.',
    track: 'whatsapp_maria_penha_vitima',
  },
]

export default function MariaDaPenha() {
  return (
    <section id="maria-penha" className="bg-ink py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-14">

        <div className="max-w-2xl mb-12 lg:mb-14">
          <motion.div {...rev(0)} className="flex items-center gap-3 mb-6">
            <span className="w-8 h-px bg-white/25" />
            <span className="label text-white/55">Lei Maria da Penha</span>
          </motion.div>
          <motion.h2 {...rev(0.05)} className="font-display font-black text-white text-[clamp(1.7rem,3.4vw,2.6rem)] leading-[1.08] tracking-tight">
            Situações de violência doméstica exigem seriedade e orientação.
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {blocos.map((b, i) => (
            <motion.div
              key={b.tag} {...rev(0.1 + i * 0.08)}
              className="bg-ink-soft border border-white/8 p-8 lg:p-10 flex flex-col"
            >
              <span className="label text-white/40 mb-5">{b.tag}</span>
              <h3 className="font-display font-black text-white text-[clamp(1.2rem,2vw,1.5rem)] leading-[1.15] tracking-tight mb-4">
                {b.title}
              </h3>
              <p className="font-sans font-light text-white/55 text-[0.92rem] leading-[1.85] mb-8">
                {b.text}
              </p>
              <div className="mt-auto">
                <WaButton message="maria_penha" track={b.track} variant="primary" showArrow>
                  Falar sobre este atendimento
                </WaButton>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p {...rev(0.3)} className="font-sans font-light text-white/40 text-[0.82rem] leading-[1.7] mt-8 max-w-3xl">
          Em perigo imediato, ligue <strong className="font-semibold text-white/70">190</strong>. Para orientações sobre violência contra a mulher, ligue <strong className="font-semibold text-white/70">180</strong>.
        </motion.p>
      </div>
    </section>
  )
}
