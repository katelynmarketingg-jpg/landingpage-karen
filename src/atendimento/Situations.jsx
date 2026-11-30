import { motion } from 'framer-motion'

const situacoes = [
  { t: 'Um familiar foi preso.', d: 'Prisões em flagrante e audiências de custódia.', href: '#flagrante' },
  { t: 'Preciso comparecer à delegacia.', d: 'Intimações, depoimentos e interrogatórios.', href: '#atuacao' },
  { t: 'Recebi uma medida protetiva.', d: 'Orientação e atuação na Lei Maria da Penha.', href: '#maria-penha' },
  { t: 'Enfrento uma situação de violência doméstica.', d: 'Orientação jurídica e medidas de proteção.', href: '#maria-penha' },
  { t: 'Descobri que estou sendo investigado.', d: 'Inquéritos policiais e investigações criminais.', href: '#atuacao' },
  { t: 'Fui abordado em uma blitz.', d: 'Crimes de trânsito e embriaguez ao volante.', href: '#atuacao' },
  { t: 'Estou respondendo a um processo criminal.', d: 'Defesa técnica e acompanhamento processual.', href: '#atuacao' },
  { t: 'Um familiar está cumprindo pena.', d: 'Execução penal e análise de direitos.', href: '#atuacao' },
  { t: 'Fui acusado de envolvimento com drogas.', d: 'Análise da abordagem e construção da defesa.', href: '#atuacao' },
  { t: 'Vou a júri por um crime contra a vida.', d: 'Defesa no Tribunal do Júri, em todas as fases.', href: '#atuacao' },
  { t: 'Fui acusado de furto, roubo ou estelionato.', d: 'Crimes patrimoniais e análise das provas.', href: '#atuacao' },
  { t: 'Uma discussão na internet virou caso criminal.', d: 'Crimes contra a honra e crimes digitais.', href: '#atuacao' },
]

const Arrow = () => (
  <svg className="w-3.5 h-3.5 text-ink/30 group-hover:text-ink/70 transition-all duration-300 group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
)

export default function Situations() {
  return (
    <section id="situacoes" className="bg-paper py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-14">

        {/* Header */}
        <div className="mb-14 lg:mb-16 max-w-2xl">
          <motion.div
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            transition={{ duration: 0.6 }} className="flex items-center gap-3 mb-7"
          >
            <span className="w-8 h-px bg-ink/25" />
            <span className="label text-stone">Por onde começar</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display font-black text-[clamp(1.8rem,4vw,2.8rem)] leading-[1.05] tracking-tight text-ink"
          >
            Qual situação você<br />está enfrentando?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans font-light text-ink/55 text-[0.95rem] leading-[1.9] mt-5"
          >
            Nem sempre é fácil compreender o que está acontecendo ou quais medidas podem ser tomadas diante de uma situação criminal. Encontre abaixo o ponto de partida — sem precisar conhecer termos jurídicos.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-ink/8">
          {situacoes.map((s, i) => (
            <motion.a
              key={s.t}
              href={s.href}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
              className="group border-b border-r border-ink/8 p-6 lg:p-8 flex flex-col gap-3 min-h-[160px] hover:bg-[#ECECEC] transition-colors duration-300"
            >
              <h3 className="font-sans font-bold text-ink/85 text-[1.05rem] leading-snug group-hover:text-ink transition-colors duration-300">
                {s.t}
              </h3>
              <p className="font-sans font-light text-stone text-[0.8rem] leading-[1.7] flex-1">
                {s.d}
              </p>
              <div className="flex items-center gap-2 pt-1">
                <span className="w-4 h-px bg-ink/25 group-hover:bg-ink/50 transition-colors duration-300" />
                <Arrow />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
