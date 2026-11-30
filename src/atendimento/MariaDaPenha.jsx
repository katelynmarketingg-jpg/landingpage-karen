import { motion } from 'framer-motion'
import WaButton from './WaButton'

const blocoA = {
  tag: 'Defesa criminal',
  title: 'Foi acusado de violência doméstica ou recebeu uma medida protetiva?',
  text: 'Receber uma acusação ou ser intimado sobre uma medida protetiva pode gerar dúvidas sobre o que é permitido, quais restrições precisam ser respeitadas e quais serão os próximos passos. A orientação jurídica permite compreender as determinações judiciais, avaliar os elementos da investigação e exercer o direito de defesa.',
  listTitle: 'Situações atendidas',
  list: [
    'Acusações de ameaça',
    'Lesão corporal',
    'Medidas protetivas de urgência',
    'Descumprimento de medidas protetivas',
    'Inquéritos policiais',
    'Processos criminais',
    'Prisões relacionadas à violência doméstica',
  ],
  orientTitle: 'Orientações iniciais',
  orient: [
    'Leia e respeite integralmente as determinações judiciais.',
    'Não presuma que o consentimento da outra pessoa autoriza o descumprimento de uma medida protetiva.',
    'Busque orientação jurídica para compreender as restrições e possibilidades legais.',
  ],
}

const blocoB = {
  tag: 'Orientação e proteção',
  title: 'Está enfrentando uma situação de violência doméstica?',
  text: 'Nem sempre é fácil identificar uma situação de violência ou compreender quais instrumentos jurídicos estão disponíveis para proteção. A orientação jurídica auxilia na compreensão dos direitos, das medidas protetivas e dos procedimentos que podem ser adotados em cada situação.',
  listTitle: 'Possibilidades de atuação',
  list: [
    'Orientação sobre medidas protetivas',
    'Acompanhamento em delegacias',
    'Orientação sobre procedimentos criminais',
    'Assistência jurídica à vítima, quando cabível',
  ],
}

const rev = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] },
})

function Bloco({ data, extra, track }) {
  return (
    <div className="bg-white border border-ink/8 p-8 lg:p-10 flex flex-col h-full">
      <span className="label text-stone mb-5">{data.tag}</span>
      <h3 className="font-display font-black text-ink text-[clamp(1.2rem,2.2vw,1.5rem)] leading-[1.15] tracking-tight mb-5">
        {data.title}
      </h3>
      <p className="font-sans font-light text-ink/60 text-[0.9rem] leading-[1.85] mb-8">
        {data.text}
      </p>

      <h4 className="label text-ink/40 mb-4">{data.listTitle}</h4>
      <ul className="space-y-2.5 mb-8">
        {data.list.map(item => (
          <li key={item} className="flex items-start gap-3">
            <span className="mt-2 w-1 h-1 rotate-45 bg-ink/35 flex-shrink-0" />
            <span className="font-sans font-light text-ink/65 text-[0.86rem] leading-snug">{item}</span>
          </li>
        ))}
      </ul>

      {extra}

      <div className="mt-auto pt-7 border-t border-ink/8">
        <WaButton message="maria_penha" track={track} variant="ink" className="w-full" showArrow>
          Falar sobre este atendimento
        </WaButton>
      </div>
    </div>
  )
}

export default function MariaDaPenha() {
  return (
    <section id="maria-penha" className="bg-paper py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-14">

        {/* Cabeçalho */}
        <div className="mb-14 lg:mb-16 max-w-3xl">
          <motion.div {...rev(0)} className="flex items-center gap-3 mb-7">
            <span className="w-8 h-px bg-ink/25" />
            <span className="label text-stone">Lei Maria da Penha &amp; violência doméstica</span>
          </motion.div>
          <motion.h2 {...rev(0.05)} className="font-display font-black text-[clamp(1.7rem,3.6vw,2.6rem)] leading-[1.1] tracking-tight text-ink mb-5">
            Situações que envolvem violência doméstica exigem seriedade, responsabilidade e orientação jurídica.
          </motion.h2>
          <motion.p {...rev(0.1)} className="font-sans font-light text-ink/55 text-[0.95rem] leading-[1.9]">
            Os procedimentos relacionados à Lei Maria da Penha envolvem questões que podem afetar a liberdade, a segurança, a convivência familiar e a rotina das pessoas envolvidas. Cada situação exige uma análise individualizada, respeitando os direitos das partes e as determinações previstas na legislação.
          </motion.p>
        </div>

        {/* Dois blocos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          <motion.div {...rev(0.12)}>
            <Bloco
              data={blocoA}
              track="whatsapp_maria_penha_defesa"
              extra={
                <div className="mb-2">
                  <h4 className="label text-ink/40 mb-4">{blocoA.orientTitle}</h4>
                  <ul className="space-y-2.5 mb-8">
                    {blocoA.orient.map(o => (
                      <li key={o} className="flex items-start gap-3">
                        <span className="mt-2 w-1 h-1 rounded-full bg-ink/35 flex-shrink-0" />
                        <span className="font-sans font-light text-ink/65 text-[0.86rem] leading-snug">{o}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              }
            />
          </motion.div>

          <motion.div {...rev(0.18)}>
            <Bloco
              data={blocoB}
              track="whatsapp_maria_penha_vitima"
              extra={
                <div className="mb-2 bg-paper-soft border-l-2 border-ink/20 px-5 py-4">
                  <p className="font-sans font-light text-ink/60 text-[0.82rem] leading-[1.7]">
                    Em situação de perigo imediato, ligue <strong className="font-semibold text-ink">190</strong>. Para informações e orientações sobre violência contra a mulher, ligue <strong className="font-semibold text-ink">180</strong>.
                  </p>
                </div>
              }
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
