import { motion } from 'framer-motion'
import { INSTAGRAM, INSTAGRAM_HANDLE } from '../lib/site'

const temas = [
  'Desmistificando o Direito',
  'Audiência de custódia',
  'Prisão em flagrante',
  'Lei Maria da Penha',
  'Direitos durante uma investigação',
  'Reflexões sobre a advocacia criminal',
]

const IG = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.25} aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
  </svg>
)

export default function Conteudo() {
  return (
    <section id="conteudos" className="bg-paper py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-10 lg:gap-16 lg:items-end">

          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
              transition={{ duration: 0.6 }} className="flex items-center gap-3 mb-7"
            >
              <span className="w-8 h-px bg-ink/25" />
              <span className="label text-stone">Conteúdos &amp; redes</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display font-black text-[clamp(1.6rem,3.4vw,2.4rem)] leading-[1.1] tracking-tight text-ink mb-5"
            >
              Compreender o Direito também é uma forma de proteger seus direitos.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-sans font-light text-ink/55 text-[0.95rem] leading-[1.9] mb-7"
            >
              Compartilhamos informações sobre Direito Penal, procedimentos criminais e situações que fazem parte da realidade da advocacia criminal.
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-wrap gap-2.5"
            >
              {temas.map(t => (
                <span key={t} className="font-sans font-medium text-ink/55 text-[0.75rem] border border-ink/12 px-3 py-1.5">{t}</span>
              ))}
            </motion.div>
          </div>

          <motion.a
            href={INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="group inline-flex items-center gap-3 bg-ink hover:bg-ink-mid text-white font-sans font-semibold text-[9px] tracking-[0.28em] uppercase px-8 py-4 transition-all duration-300 flex-shrink-0 self-start"
          >
            <IG />
            Seguir {INSTAGRAM_HANDLE}
          </motion.a>

        </div>
      </div>
    </section>
  )
}
