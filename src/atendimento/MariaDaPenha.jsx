import { motion } from 'framer-motion'
import WaButton from './WaButton'

const rev = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] },
})

const areas = [
  {
    tag: 'Defesa criminal',
    text: 'Para quem é acusado ou recebeu uma medida protetiva — orientação sobre as determinações judiciais, as restrições a respeitar e os próximos passos, com defesa técnica desde o início.',
  },
  {
    tag: 'Orientação à vítima',
    text: 'Para quem enfrenta uma situação de violência — orientação sobre medidas protetivas, acompanhamento e os procedimentos disponíveis para proteção.',
  },
]

export default function MariaDaPenha() {
  return (
    <section id="maria-penha" className="bg-ink py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-14">

        <div className="max-w-2xl mb-12">
          <motion.div {...rev(0)} className="flex items-center gap-3 mb-6">
            <span className="w-8 h-px bg-white/25" />
            <span className="label text-white/55">Lei Maria da Penha</span>
          </motion.div>
          <motion.h2 {...rev(0.05)} className="font-display font-black text-white text-[clamp(1.6rem,3.2vw,2.4rem)] leading-[1.1] tracking-tight mb-5">
            Violência doméstica: atuação nas duas áreas.
          </motion.h2>
          <motion.p {...rev(0.1)} className="font-sans font-light text-white/55 text-[0.95rem] leading-[1.9]">
            O escritório atende tanto a defesa criminal quanto a orientação à vítima, sempre observando as regras aplicáveis a cada caso.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 border-t border-white/10 pt-10">
          {areas.map((a, i) => (
            <motion.div key={a.tag} {...rev(0.1 + i * 0.08)}>
              <h3 className="label text-white/45 mb-4">{a.tag}</h3>
              <p className="font-sans font-light text-white/60 text-[0.92rem] leading-[1.85]">{a.text}</p>
            </motion.div>
          ))}
        </div>

        <motion.div {...rev(0.25)} className="mt-11 flex flex-col sm:flex-row sm:items-center gap-5">
          <WaButton message="maria_penha" track="whatsapp_maria_penha" variant="primary" showArrow>
            Falar sobre a Lei Maria da Penha
          </WaButton>
          <span className="font-sans font-light text-white/40 text-[0.82rem] leading-[1.6] max-w-md">
            Em perigo imediato, ligue <strong className="font-semibold text-white/70">190</strong>. Orientações sobre violência contra a mulher: <strong className="font-semibold text-white/70">180</strong>.
          </span>
        </motion.div>
      </div>
    </section>
  )
}
