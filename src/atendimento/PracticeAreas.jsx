import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import WaButton from './WaButton'

const areas = [
  {
    nome: 'Inquéritos policiais e intimações',
    titulo: 'Recebeu uma intimação para comparecer à delegacia?',
    texto: 'Antes de prestar esclarecimentos, é importante compreender em que condição você está sendo chamado, quais são os seus direitos e o que pode acontecer a partir daquele momento. A orientação jurídica permite avaliar os procedimentos da investigação e definir a melhor conduta.',
    msg: 'intimacao',
  },
  {
    nome: 'Crimes de trânsito',
    titulo: 'Uma abordagem de trânsito se transformou em uma ocorrência policial?',
    texto: 'Atuação em situações envolvendo embriaguez ao volante, acidentes de trânsito, lesões corporais e outros delitos previstos no Código de Trânsito Brasileiro, com análise das circunstâncias e dos elementos de prova.',
    msg: 'transito',
  },
  {
    nome: 'Crimes relacionados a drogas',
    titulo: 'Foi abordado ou acusado de envolvimento com drogas?',
    texto: 'As circunstâncias da abordagem, a quantidade de substâncias e os demais elementos da investigação precisam ser analisados individualmente para a construção da defesa.',
    msg: 'geral',
  },
  {
    nome: 'Tribunal do Júri',
    titulo: 'Uma acusação que envolve a vida exige uma defesa construída nos detalhes.',
    texto: 'Atuação em crimes dolosos contra a vida, desde as primeiras etapas da investigação até o julgamento perante o Tribunal do Júri, com preparo técnico e atenção a cada elemento do processo.',
    msg: 'geral',
  },
  {
    nome: 'Crimes patrimoniais',
    titulo: 'Foi acusado de furto, roubo, receptação ou estelionato?',
    texto: 'Condutas aparentemente semelhantes podem ter enquadramentos e consequências jurídicas diferentes. A defesa exige a análise das provas e das particularidades de cada caso.',
    msg: 'geral',
  },
  {
    nome: 'Crimes contra a honra e crimes digitais',
    titulo: 'Uma mensagem, publicação ou discussão se tornou uma questão criminal?',
    texto: 'Orientação e atuação em situações envolvendo ameaças, calúnia, difamação, injúria e outras condutas praticadas, inclusive, pela internet.',
    msg: 'geral',
  },
  {
    nome: 'Crimes contra a dignidade sexual',
    titulo: 'Acusações graves exigem uma análise igualmente criteriosa.',
    texto: 'Atuação criminal com sigilo, responsabilidade e atenção aos elementos probatórios, respeitando as particularidades e a sensibilidade de cada situação.',
    msg: 'geral',
  },
  {
    nome: 'Execução penal',
    titulo: 'Os direitos de uma pessoa não terminam com a condenação.',
    texto: 'Acompanhamento do cumprimento da pena, análise de progressão de regime, remição, livramento condicional e demais direitos previstos na legislação.',
    msg: 'geral',
  },
  {
    nome: 'Direito Penal Empresarial',
    titulo: 'Uma decisão empresarial também pode ter consequências criminais.',
    texto: 'Orientação preventiva, compliance criminal e atuação em investigações e processos relacionados às atividades empresariais.',
    msg: 'geral',
  },
]

function Item({ area, open, onToggle, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.05 }}
      className="border-b border-ink/10"
    >
      <button
        onClick={onToggle}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-6 py-6 lg:py-7 text-left group"
      >
        <div className="flex items-baseline gap-4 lg:gap-6">
          <span className="label text-ink/30 hidden sm:block w-6 flex-shrink-0">{String(index + 1).padStart(2, '0')}</span>
          <span className="font-sans font-bold text-ink/80 text-[0.95rem] lg:text-[1.05rem] group-hover:text-ink transition-colors duration-200">
            {area.nome}
          </span>
        </div>
        <span className={`relative w-4 h-4 flex-shrink-0 transition-transform duration-300 ${open ? 'rotate-45' : ''}`}>
          <span className="absolute top-1/2 left-0 w-4 h-px bg-ink/50 -translate-y-1/2" />
          <span className="absolute left-1/2 top-0 h-4 w-px bg-ink/50 -translate-x-1/2" />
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
            <div className="pb-8 lg:pl-[72px] max-w-3xl">
              <p className="font-sans font-semibold text-ink/75 text-[0.95rem] leading-snug mb-3">{area.titulo}</p>
              <p className="font-sans font-light text-ink/55 text-[0.9rem] leading-[1.9] mb-6">{area.texto}</p>
              <WaButton message={area.msg} track="whatsapp_area" variant="ghost-dark" showArrow>
                Falar sobre esta situação
              </WaButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function PracticeAreas() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="atuacao" className="bg-paper py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-14">

        {/* Header */}
        <div className="mb-14 lg:mb-16 max-w-2xl">
          <motion.div
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            transition={{ duration: 0.6 }} className="flex items-center gap-3 mb-7"
          >
            <span className="w-8 h-px bg-ink/25" />
            <span className="label text-stone">Áreas de atuação</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display font-black text-[clamp(1.8rem,4vw,2.8rem)] leading-[1.05] tracking-tight text-ink"
          >
            Cada situação pede<br />uma análise própria.
          </motion.h2>
        </div>

        <div className="border-t border-ink/10">
          {areas.map((area, i) => (
            <Item
              key={area.nome}
              area={area}
              index={i}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>

        {/* Fechamento */}
        <motion.div
          initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-14 bg-white border border-ink/8 p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div>
            <h3 className="font-sans font-bold text-ink text-[1.05rem] mb-1.5">Não encontrou a situação que está enfrentando?</h3>
            <p className="font-sans font-light text-ink/55 text-[0.9rem] leading-[1.8]">
              Cada caso possui particularidades. Entre em contato com o escritório para obter informações sobre o atendimento.
            </p>
          </div>
          <WaButton message="geral" track="whatsapp_areas_fechamento" variant="ink" className="flex-shrink-0" showArrow>
            Fale com o escritório
          </WaButton>
        </motion.div>
      </div>
    </section>
  )
}
