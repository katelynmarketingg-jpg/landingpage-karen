import { motion } from 'framer-motion'
import WaButton from './WaButton'

const rev = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] },
})

/**
 * Bloco de assunto — enxuto e direto: rótulo, título, um parágrafo curto,
 * uma lista compacta de destaques e um CTA de WhatsApp contextual.
 */
export default function SubjectBlock({
  id,
  tag,
  title,
  text,
  bullets = [],
  cta = 'Falar sobre este assunto',
  waMessage = 'geral',
  waTrack = 'whatsapp_assunto',
  dark = false,
  flip = false,
}) {
  const t = {
    section: dark ? 'bg-ink' : 'bg-paper',
    rule: dark ? 'bg-white/25' : 'bg-ink/25',
    tag: dark ? 'text-white/55' : 'text-stone',
    title: dark ? 'text-white' : 'text-ink',
    text: dark ? 'text-white/60' : 'text-ink/60',
    bulletMark: dark ? 'bg-white/40' : 'bg-ink/35',
    bullet: dark ? 'text-white/70' : 'text-ink/70',
    listTitle: dark ? 'text-white/35' : 'text-ink/40',
  }

  return (
    <section id={id} className={`${t.section} py-20 lg:py-28`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-14 grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">

        {/* Texto */}
        <div className={flip ? 'lg:order-2' : ''}>
          <motion.div {...rev(0)} className="flex items-center gap-3 mb-6">
            <span className={`w-8 h-px ${t.rule}`} />
            <span className={`label ${t.tag}`}>{tag}</span>
          </motion.div>
          <motion.h2 {...rev(0.05)} className={`font-display font-black ${t.title} text-[clamp(1.7rem,3.4vw,2.6rem)] leading-[1.05] tracking-tight mb-5`}>
            {title}
          </motion.h2>
          <motion.p {...rev(0.1)} className={`font-sans font-light ${t.text} text-[0.95rem] leading-[1.9] mb-8 max-w-[46ch]`}>
            {text}
          </motion.p>
          <motion.div {...rev(0.15)}>
            <WaButton message={waMessage} track={waTrack} variant={dark ? 'primary' : 'ink'} showArrow>
              {cta}
            </WaButton>
          </motion.div>
        </div>

        {/* Destaques */}
        <motion.div
          {...rev(0.2)}
          className={[
            flip ? 'lg:order-1' : '',
            dark ? (flip ? 'lg:border-r lg:border-white/10' : 'lg:border-l lg:border-white/10')
                 : (flip ? 'lg:border-r lg:border-ink/10' : 'lg:border-l lg:border-ink/10'),
            flip ? 'lg:pr-16' : 'lg:pl-16',
          ].join(' ')}
        >
          <h3 className={`label ${t.listTitle} mb-6`}>Como podemos atuar</h3>
          <ul className="space-y-4">
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-3.5">
                <span className={`mt-2 w-1.5 h-1.5 rotate-45 flex-shrink-0 ${t.bulletMark}`} />
                <span className={`font-sans font-light ${t.bullet} text-[0.95rem] leading-snug`}>{b}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
