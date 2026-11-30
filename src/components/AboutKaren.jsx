import { motion } from 'framer-motion'
import WaButton from './WaButton'

const rev = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] },
})

const paragrafos = [
  'Olá, sou Karen do Nascimento. Escolhi a advocacia criminal por compreender que, antes de uma acusação, de um processo ou de uma condenação, existe um ser humano, detentor dos mesmos direitos que todos nós.',
  'Exercer essa profissão significa assumir a responsabilidade de atuar em momentos que, muitas vezes, transformam não apenas a vida de uma pessoa, mas também a de toda a sua família.',
  'Acredito em uma advocacia construída a partir da escuta, do estudo, da análise criteriosa dos fatos e do respeito às garantias fundamentais. Meu compromisso é exercer o Direito de forma responsável, compreendendo as particularidades de cada situação e utilizando os instrumentos que a legislação disponibiliza para a proteção dos direitos de quem represento.',
  'É assim que compreendo a advocacia criminal: uma profissão indispensável ao equilíbrio da Justiça.',
]

// Dados reais confirmados a partir do conteúdo da Karen.
const formacao = [
  'Graduada em Direito pela Universidade de Caxias do Sul (UCS)',
  'Mais de 20 anos de atuação em advocacia criminal',
  'Atuação em delegacias, audiências de custódia, instrução e plenários do Tribunal do Júri',
  'Sustentações orais perante os tribunais',
]

export default function AboutKaren() {
  return (
    <section id="sobre" className="bg-ink overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-14 py-24 lg:py-36">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Foto */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-ink-mid">
              <img
                src="/images/karen-desk.jpg"
                alt="Dra. Karen do Nascimento, fundadora do escritório"
                className="absolute inset-0 w-full h-full object-cover object-top"
                loading="lazy"
                onError={(e) => { e.target.style.display = 'none' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 px-6 py-5">
                <span className="block font-sans font-semibold text-white text-[0.9rem] tracking-wide">Dra. Karen do Nascimento</span>
                <span className="block label text-white/40 mt-1">Fundadora · Advogada Criminal</span>
              </div>
            </div>
            <div className="absolute -top-4 -left-4 w-full h-full border border-white/10 pointer-events-none -z-10" />
          </motion.div>

          {/* Texto */}
          <div className="order-1 lg:order-2">
            <motion.div {...rev(0)} className="flex items-center gap-3 mb-8">
              <span className="w-8 h-px bg-white/20 flex-shrink-0" />
              <span className="label text-white/35">Sobre Karen</span>
            </motion.div>

            <motion.h2 {...rev(0.1)} className="font-display font-black text-[clamp(1.6rem,3.2vw,2.4rem)] leading-[1.1] tracking-tight text-white mb-8">
              Uma advocacia que compreende a responsabilidade de defender.
            </motion.h2>

            <div className="space-y-5 mb-10">
              {paragrafos.map((p, i) => (
                <motion.p key={i} {...rev(0.15 + i * 0.05)} className="font-sans font-light text-white/55 text-[0.92rem] leading-[1.9]">
                  {p}
                </motion.p>
              ))}
            </div>

            <motion.div {...rev(0.3)} className="border-t border-white/10 pt-8 mb-10">
              <h3 className="label text-white/35 mb-5">Formação &amp; atuação</h3>
              <ul className="space-y-3">
                {formacao.map(f => (
                  <li key={f} className="flex items-start gap-3">
                    <span className="mt-2 w-1 h-1 rotate-45 bg-white/40 flex-shrink-0" />
                    <span className="font-sans font-light text-white/60 text-[0.86rem] leading-snug">{f}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div {...rev(0.4)}>
              <WaButton message="geral" track="whatsapp_sobre" variant="primary" showArrow>
                Falar com Karen do Nascimento
              </WaButton>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  )
}
