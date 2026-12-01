import { motion } from 'framer-motion'
import WaButton from './WaButton'

const etapas = [
  { n: '01', t: 'Contato inicial', d: 'Você entra em contato com o escritório e apresenta brevemente a situação que está enfrentando.' },
  { n: '02', t: 'Compreensão do caso', d: 'Identificamos a natureza da demanda, sua urgência e as informações necessárias para a análise jurídica.' },
  { n: '03', t: 'Orientação jurídica', d: 'A partir da análise das circunstâncias, são esclarecidas as possibilidades legais e as medidas que poderão ser adotadas.' },
  { n: '04', t: 'Atuação e acompanhamento', d: 'Sendo formalizada a contratação, a atuação é conduzida de acordo com as particularidades do caso, com responsabilidade, sigilo e comunicação.' },
]

export default function HowItWorks() {
  return (
    <section id="atendimento" className="bg-ink py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-14">

        <div className="mb-14 lg:mb-20 max-w-2xl">
          <motion.div
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            transition={{ duration: 0.6 }} className="flex items-center gap-3 mb-7"
          >
            <span className="w-8 h-px bg-white/25" />
            <span className="label text-white/40">Como funciona o atendimento</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display font-black text-[clamp(1.8rem,4vw,2.8rem)] leading-[1.05] tracking-tight text-white"
          >
            O primeiro passo é<br />compreender a sua situação.
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/8">
          {etapas.map((e, i) => (
            <motion.div
              key={e.n}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="border-b border-r border-white/8 p-7 lg:p-8 min-h-[220px] flex flex-col"
            >
              <span className="font-display font-black text-white/15 text-[2.2rem] leading-none mb-6">{e.n}</span>
              <h3 className="font-sans font-bold text-white/90 text-[0.98rem] mb-3">{e.t}</h3>
              <p className="font-sans font-light text-white/45 text-[0.84rem] leading-[1.8]">{e.d}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-5"
        >
          <WaButton message="geral" track="whatsapp_atendimento" variant="primary" showArrow>
            Iniciar meu atendimento
          </WaButton>
          <span className="font-sans font-light text-white/40 text-[12px] tracking-[0.15em] uppercase">
            Atendimento presencial e online
          </span>
        </motion.div>
      </div>
    </section>
  )
}
