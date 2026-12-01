import { motion } from 'framer-motion'
import { INSTAGRAM, INSTAGRAM_HANDLE } from '../lib/site'

const IG = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.25} aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
  </svg>
)

export default function InstagramPrint() {
  return (
    <section id="instagram" className="bg-paper-soft py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-6 lg:px-14">

        {/* Cabeçalho */}
        <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-14">
          <motion.div
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            transition={{ duration: 0.6 }} className="flex items-center justify-center gap-3 mb-6"
          >
            <span className="w-8 h-px bg-ink/25" />
            <span className="label text-stone">No Instagram</span>
            <span className="w-8 h-px bg-ink/25" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display font-black text-[clamp(1.5rem,3vw,2.2rem)] leading-[1.12] tracking-tight text-ink mb-4"
          >
            Acompanhe o dia a dia do escritório.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans font-light text-ink/55 text-[0.95rem] leading-[1.9]"
          >
            Conteúdos, bastidores e informação sobre Direito Penal — direto no nosso perfil {INSTAGRAM_HANDLE}.
          </motion.p>
        </div>

        {/* Moldura do print do Instagram */}
        <motion.a
          href={INSTAGRAM}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="group block max-w-4xl mx-auto"
        >
          <div className="relative bg-white border border-ink/10 shadow-[0_30px_90px_-45px_rgba(0,0,0,0.45)] p-2 lg:p-3">
            <div className="relative w-full overflow-hidden bg-paper" style={{ aspectRatio: '16 / 10' }}>
              {/* Placeholder (aparece enquanto não houver o print) */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-ink/25">
                <IG className="w-10 h-10" />
                <span className="label">Print do Instagram</span>
              </div>
              {/* Print (substitui o placeholder quando o arquivo existir) */}
              <img
                src="/images/instagram-print.jpg"
                alt={`Perfil ${INSTAGRAM_HANDLE} no Instagram`}
                className="absolute inset-0 w-full h-full object-cover object-top"
                loading="lazy"
                onError={(e) => { e.target.style.display = 'none' }}
              />
            </div>
          </div>

          <div className="mt-8 flex justify-center">
            <span className="inline-flex items-center gap-2.5 bg-ink group-hover:bg-ink-mid text-white font-sans font-semibold text-[9px] tracking-[0.28em] uppercase px-8 py-4 transition-colors duration-300">
              <IG />
              Ver no Instagram
              <svg className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </div>
        </motion.a>

      </div>
    </section>
  )
}
