import { motion } from 'framer-motion'
import WaButton from './WaButton'

const possibilidades = [
  'Acompanhamento em delegacias',
  'Análise da legalidade da prisão em flagrante',
  'Acompanhamento de interrogatórios',
  'Análise da possibilidade de arbitramento de fiança',
  'Audiência de custódia',
  'Pedidos de liberdade provisória',
  'Relaxamento de prisão ilegal',
  'Revogação de prisão preventiva',
  'Habeas corpus',
]

const passos = [
  { n: '01', t: 'Identifique onde ele está.', d: 'Procure saber em qual delegacia ou estabelecimento policial seu familiar se encontra.' },
  { n: '02', t: 'Reúna as informações disponíveis.', d: 'Nome completo, local da prisão e informações sobre o ocorrido podem auxiliar na análise inicial.' },
  { n: '03', t: 'Busque orientação jurídica.', d: 'Uma advogada criminalista poderá analisar as circunstâncias da prisão e identificar quais medidas são juridicamente cabíveis.' },
]

const rev = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] },
})

export default function Flagrante() {
  return (
    <section id="flagrante" className="relative bg-ink overflow-hidden">
      {/* Noise sutil */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: '180px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-14 py-24 lg:py-32">

        {/* Cabeçalho */}
        <motion.div {...rev(0)} className="flex items-center gap-3 mb-7">
          <span className="w-8 h-px bg-white/25" />
          <span className="label text-white/40">Prisões em flagrante &amp; delegacias</span>
        </motion.div>

        <motion.h2 {...rev(0.05)} className="font-display font-black text-[clamp(1.8rem,4vw,2.9rem)] leading-[1.05] tracking-tight text-white max-w-[20ch] mb-8">
          Um familiar foi preso e você não sabe o que fazer?
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-20">

          {/* Texto + possibilidades */}
          <div>
            <motion.div {...rev(0.1)} className="space-y-5 mb-12">
              <p className="font-sans font-light text-white/55 text-[0.95rem] leading-[1.9]">
                Receber a notícia de uma prisão é uma situação que costuma gerar medo, angústia e inúmeras dúvidas. Uma prisão em flagrante não significa, necessariamente, que a pessoa permanecerá presa.
              </p>
              <p className="font-sans font-light text-white/55 text-[0.95rem] leading-[1.9]">
                Nas primeiras horas após uma prisão, é necessário compreender as circunstâncias da ocorrência, verificar a legalidade dos procedimentos adotados e analisar as possibilidades previstas na legislação. A atuação da defesa desde esse momento permite identificar eventuais irregularidades, acompanhar os procedimentos na delegacia e apresentar os pedidos juridicamente cabíveis, de acordo com as particularidades de cada situação.
              </p>
            </motion.div>

            <motion.div {...rev(0.15)}>
              <h3 className="label text-white/35 mb-5">Possibilidades de atuação</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5">
                {possibilidades.map(p => (
                  <li key={p} className="flex items-start gap-3">
                    <span className="mt-2 w-1 h-1 rotate-45 bg-white/40 flex-shrink-0" />
                    <span className="font-sans font-light text-white/60 text-[0.88rem] leading-snug">{p}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Bloco "O que fazer" */}
          <motion.div {...rev(0.2)} className="bg-ink-soft border border-white/8 p-8 lg:p-10 h-fit">
            <h3 className="font-sans font-bold text-white text-[1.05rem] mb-8">
              O que fazer quando um familiar é preso?
            </h3>
            <div className="space-y-7">
              {passos.map(p => (
                <div key={p.n} className="flex gap-5">
                  <span className="font-display font-black text-white/20 text-[1.4rem] leading-none flex-shrink-0 w-8">{p.n}</span>
                  <div>
                    <p className="font-sans font-semibold text-white/85 text-[0.9rem] mb-1.5 leading-snug">{p.t}</p>
                    <p className="font-sans font-light text-white/45 text-[0.82rem] leading-[1.75]">{p.d}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-9 pt-7 border-t border-white/8">
              <WaButton message="flagrante" track="whatsapp_flagrante" variant="primary" className="w-full" showArrow>
                Falar sobre uma prisão em flagrante
              </WaButton>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
