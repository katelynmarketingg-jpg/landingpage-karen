import { motion } from 'framer-motion'
import { INSTAGRAM, INSTAGRAM_HANDLE } from '../lib/site'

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
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12 lg:gap-16 items-center">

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
              className="font-sans font-light text-ink/55 text-[0.95rem] leading-[1.9]"
            >
              No Instagram, compartilhamos informações sobre Direito Penal, procedimentos criminais e situações que fazem parte da realidade da advocacia criminal — sempre em linguagem acessível.
            </motion.p>
          </div>

          {/* Prévia do perfil no Instagram */}
          <motion.a
            href={INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="group block bg-ink text-white w-full max-w-[380px] mx-auto lg:mx-0"
          >
            <div className="p-7">
              {/* Cabeçalho do perfil */}
              <div className="flex items-center gap-4">
                <span className="relative flex-shrink-0">
                  <span className="block w-16 h-16 rounded-full overflow-hidden ring-2 ring-white/20 ring-offset-2 ring-offset-ink">
                    <img
                      src="/images/karen-desk.jpg"
                      alt="Dra. Karen do Nascimento"
                      className="w-full h-full object-cover object-top"
                      loading="lazy"
                    />
                  </span>
                </span>
                <div className="min-w-0">
                  <span className="flex items-center gap-1.5 font-sans font-semibold text-white text-[0.92rem]">
                    <IG />
                    {INSTAGRAM_HANDLE}
                  </span>
                  <span className="block font-sans font-light text-white/55 text-[0.8rem] mt-0.5 leading-snug">
                    Karen do Nascimento · Advocacia Criminal
                  </span>
                </div>
              </div>

              {/* Bio */}
              <p className="font-sans font-light text-white/60 text-[0.82rem] leading-[1.7] mt-5">
                Direito Penal descomplicado · Tramandaí/RS e Litoral Norte · Conteúdos sobre seus direitos.
              </p>

              {/* CTA */}
              <span className="mt-6 flex items-center justify-center gap-2 bg-white text-ink font-sans font-semibold text-[9px] tracking-[0.28em] uppercase px-6 py-3.5 group-hover:bg-white/90 transition-colors duration-300">
                Seguir no Instagram
                <svg className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </div>
          </motion.a>

        </div>
      </div>
    </section>
  )
}
