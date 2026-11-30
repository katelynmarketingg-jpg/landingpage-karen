import { motion } from 'framer-motion'
import WaButton from './WaButton'
import { ADDRESS, CIDADES } from '../lib/site'

const rev = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] },
})

export default function Region() {
  return (
    <section id="regiao" className="bg-paper py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* Texto */}
          <div>
            <motion.div {...rev(0)} className="flex items-center gap-3 mb-7">
              <span className="w-8 h-px bg-ink/25" />
              <span className="label text-stone">Onde atuamos</span>
            </motion.div>

            <motion.h2 {...rev(0.05)} className="font-display font-black text-[clamp(1.8rem,4vw,2.8rem)] leading-[1.05] tracking-tight text-ink mb-6">
              Advocacia criminal no<br />Litoral Norte Gaúcho.
            </motion.h2>

            <motion.p {...rev(0.1)} className="font-sans font-light text-ink/55 text-[0.95rem] leading-[1.9] mb-8">
              Com escritório em Tramandaí/RS, nossa atuação é direcionada ao acompanhamento de situações criminais, desde os primeiros procedimentos policiais até as diferentes etapas do processo. Durante a temporada de verão, há um aumento significativo na circulação de pessoas pelo Litoral Norte — inclusive de outras cidades e estados.
            </motion.p>

            <motion.div {...rev(0.15)} className="mb-9">
              <h3 className="label text-ink/40 mb-4">Atendimento regional</h3>
              <div className="flex flex-wrap gap-2.5">
                {CIDADES.map(c => (
                  <span key={c} className="font-sans font-medium text-ink/65 text-[0.78rem] border border-ink/15 px-3.5 py-1.5">
                    {c}
                  </span>
                ))}
                <span className="font-sans font-light italic text-stone text-[0.78rem] px-2 py-1.5">
                  e demais municípios do Litoral Norte
                </span>
              </div>
            </motion.div>

            <motion.div {...rev(0.2)} className="border-t border-ink/10 pt-7 mb-8">
              <h3 className="label text-ink/40 mb-2">Escritório</h3>
              <a
                href={ADDRESS.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans font-light text-ink/70 hover:text-ink text-[0.9rem] leading-relaxed transition-colors duration-200"
              >
                {ADDRESS.line} — CEP {ADDRESS.cep}
              </a>
            </motion.div>

            <motion.div {...rev(0.25)}>
              <WaButton message="geral" track="whatsapp_regiao" variant="ink" showArrow>
                Falar com o escritório
              </WaButton>
            </motion.div>
          </div>

          {/* Mapa */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative"
          >
            <div className="relative aspect-[4/3] lg:aspect-[3/4] overflow-hidden border border-ink/10 bg-ink/5">
              <iframe
                title="Localização do escritório em Tramandaí/RS"
                src="https://www.google.com/maps?q=Av.%20Rubem%20Berta%2C%201756%20-%20Centro%2C%20Tramanda%C3%AD%20-%20RS%2C%2095590-000&output=embed"
                className="absolute inset-0 w-full h-full"
                style={{ border: 0, filter: 'grayscale(100%) contrast(1.05)' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-ink/15 pointer-events-none -z-10" />
          </motion.div>

        </div>
      </div>
    </section>
  )
}
