import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import WaButton from './WaButton'

const faqs = [
  {
    q: 'Meu familiar foi preso. Posso procurar uma advogada em nome dele?',
    a: 'Sim. Familiares podem entrar em contato com uma advogada criminalista para apresentar a situação e buscar informações sobre as possibilidades de atuação jurídica.',
  },
  {
    q: 'Quem foi preso em flagrante precisa permanecer preso?',
    a: 'Não necessariamente. A manutenção da prisão depende da análise das circunstâncias e dos requisitos legais. Existem diferentes medidas que podem ser avaliadas pela defesa.',
  },
  {
    q: 'Preciso esperar a audiência de custódia para procurar uma advogada?',
    a: 'Não. A atuação jurídica pode ocorrer desde os primeiros procedimentos policiais, inclusive antes da audiência de custódia.',
  },
  {
    q: 'Recebi uma intimação policial. Preciso de uma advogada?',
    a: 'A orientação jurídica permite compreender em que condição você está sendo chamado, quais são os seus direitos e as particularidades do procedimento.',
  },
  {
    q: 'Recebi uma medida protetiva. Posso conversar com a outra pessoa?',
    a: 'É necessário observar exatamente as restrições impostas na decisão judicial. Não se deve presumir que o consentimento da outra pessoa autoriza o descumprimento da medida.',
  },
  {
    q: 'Posso procurar uma advogada antes de existir um processo criminal?',
    a: 'Sim. A atuação criminal também acontece durante investigações, inquéritos policiais e procedimentos anteriores ao oferecimento de uma denúncia.',
  },
  {
    q: 'O que preciso informar no primeiro contato?',
    a: 'Uma breve descrição da situação, a cidade onde ocorreu e, quando houver, a informação sobre prisão, intimação ou decisão judicial. Documentos poderão ser solicitados posteriormente por canal apropriado.',
  },
  {
    q: 'Como funciona o atendimento em outras cidades?',
    a: 'Entre em contato com o escritório para verificar a disponibilidade e as possibilidades de atendimento de acordo com a localização e a natureza da situação.',
  },
]

function Item({ item, open, onToggle }) {
  return (
    <div className="border-b border-white/10">
      <button
        onClick={onToggle}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-6 py-6 text-left group"
      >
        <span className="font-sans font-medium text-white/80 text-[0.95rem] lg:text-[1rem] leading-snug group-hover:text-white transition-colors duration-200">
          {item.q}
        </span>
        <span className={`relative w-4 h-4 flex-shrink-0 transition-transform duration-300 ${open ? 'rotate-45' : ''}`}>
          <span className="absolute top-1/2 left-0 w-4 h-px bg-white/50 -translate-y-1/2" />
          <span className="absolute left-1/2 top-0 h-4 w-px bg-white/50 -translate-x-1/2" />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="overflow-hidden"
          >
            <p className="pb-7 pr-10 font-sans font-light text-white/50 text-[0.9rem] leading-[1.9] max-w-3xl">
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [open, setOpen] = useState(0)

  return (
    <section id="duvidas" className="bg-ink py-24 lg:py-32">
      <div className="max-w-5xl mx-auto px-6 lg:px-14">

        <div className="mb-14 lg:mb-16">
          <motion.div
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            transition={{ duration: 0.6 }} className="flex items-center gap-3 mb-7"
          >
            <span className="w-8 h-px bg-white/25" />
            <span className="label text-white/40">Perguntas frequentes</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display font-black text-[clamp(1.8rem,4vw,2.8rem)] leading-[1.05] tracking-tight text-white"
          >
            Dúvidas comuns sobre<br />situações criminais.
          </motion.h2>
        </div>

        <div className="border-t border-white/10">
          {faqs.map((item, i) => (
            <Item key={i} item={item} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-5"
        >
          <span className="font-sans font-light text-white/45 text-[0.9rem]">Ficou com outra dúvida?</span>
          <WaButton message="geral" track="whatsapp_faq" variant="primary" showArrow>
            Perguntar ao escritório
          </WaButton>
        </motion.div>
      </div>
    </section>
  )
}
