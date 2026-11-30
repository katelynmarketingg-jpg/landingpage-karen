import SubjectBlock from './SubjectBlock'

const assuntos = [
  {
    id: 'flagrante',
    tag: 'Prisões em flagrante & delegacias',
    title: 'Um familiar foi preso?',
    text: 'As primeiras horas são decisivas. A atuação imediata permite verificar a legalidade da prisão, acompanhar os procedimentos na delegacia e apresentar os pedidos cabíveis para cada situação.',
    bullets: [
      'Acompanhamento em delegacia',
      'Audiência de custódia',
      'Pedido de liberdade provisória',
      'Relaxamento de prisão ilegal',
      'Habeas corpus',
    ],
    cta: 'Falar sobre uma prisão',
    waMessage: 'flagrante',
    waTrack: 'whatsapp_flagrante',
    dark: true,
  },
  {
    id: 'intimacao',
    tag: 'Intimações & investigações',
    title: 'Foi intimado ou está sendo investigado?',
    text: 'Antes de prestar depoimento, é essencial compreender em que condição você está sendo chamado e quais são os seus direitos. A orientação desde o inquérito evita decisões precipitadas.',
    bullets: [
      'Orientação antes do depoimento',
      'Acompanhamento em inquéritos policiais',
      'Defesa na fase de investigação',
      'Análise de medidas cautelares',
    ],
    cta: 'Falar sobre uma intimação',
    waMessage: 'intimacao',
    waTrack: 'whatsapp_intimacao',
    dark: false,
  },
  {
    id: 'juri',
    tag: 'Tribunal do Júri',
    title: 'Defesa em crimes contra a vida.',
    text: 'Uma acusação que envolve a vida exige uma defesa construída em cada detalhe — da investigação ao julgamento em plenário, com estratégia e preparo.',
    bullets: [
      'Atuação desde o inquérito',
      'Construção da tese de defesa',
      'Produção e análise de provas',
      'Sustentação oral em plenário',
    ],
    cta: 'Falar sobre o Júri',
    waMessage: 'geral',
    waTrack: 'whatsapp_juri',
    dark: true,
  },
  {
    id: 'drogas',
    tag: 'Crimes relacionados a drogas',
    title: 'Acusado de tráfico ou porte?',
    text: 'A diferença entre porte e tráfico depende das circunstâncias da abordagem, da quantidade e das provas. Cada elemento precisa ser analisado para a construção da defesa.',
    bullets: [
      'Análise da legalidade da abordagem',
      'Diferenciação entre porte e tráfico',
      'Pedidos de liberdade',
      'Defesa em todas as fases do processo',
    ],
    cta: 'Falar sobre o caso',
    waMessage: 'geral',
    waTrack: 'whatsapp_drogas',
    dark: false,
  },
]

export default function Assuntos() {
  return (
    <>
      {assuntos.map((a, i) => (
        <SubjectBlock key={a.id} {...a} flip={i % 2 === 1} />
      ))}
    </>
  )
}
