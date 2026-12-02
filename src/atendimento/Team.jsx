import { motion } from 'framer-motion'

const advogadas = [
  {
    img: '/images/equipe-karen.jpg',
    name: 'Dra. Karen do Nascimento',
    role: 'Fundadora · Advogada Criminal',
    oab: 'OAB/RS 69.264',
    featured: true,
    bio: [
      'Graduada em Direito pela Universidade de Caxias do Sul (UCS), atua na advocacia criminal há mais de 20 anos, construindo uma trajetória marcada pela experiência prática, pelo comprometimento e pela defesa firme e responsável dos interesses de seus clientes.',
      'À frente do escritório, consolidou sua atuação a partir de uma presença próxima e estratégica em todas as etapas da defesa — do primeiro acolhimento à atuação em delegacias, audiências, plenários do Tribunal do Júri e sustentações perante os tribunais.',
    ],
  },
  {
    img: '/images/equipe-nathalia.jpg',
    name: 'Dra. Nathália Rosa',
    role: 'Advogada Criminal',
    oab: 'OAB/RS 136.238',
    featured: false,
    zoom: 1.2,
    bio: [
      'Graduada em Direito pela ULBRA Torres em 2024, constrói sua trajetória na área jurídica desde 2016, reunindo experiências em escritório de advocacia, Fórum e Defensoria Pública. Atuou por quatro anos nas áreas Criminal e da Infância e Juventude.',
      'Integra o escritório desde 2021, onde iniciou como estagiária e, após a graduação, passou a atuar como advogada ao lado da Dra. Karen, nas áreas Criminal, Cível e de Família.',
    ],
  },
]

export default function Team() {
  return (
    <section id="equipe" className="bg-paper py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-14">

        {/* Header */}
        <div className="mb-12 lg:mb-16 max-w-2xl">
          <motion.div
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            transition={{ duration: 0.6 }} className="flex items-center gap-3 mb-7"
          >
            <span className="w-8 h-px bg-ink/25 flex-shrink-0" />
            <span className="label text-stone">A Equipe</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display font-black text-[clamp(1.8rem,4vw,2.8rem)] leading-[1.05] tracking-tight text-ink"
          >
            Pessoas que compartilham<br />o mesmo compromisso.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans font-light text-ink/55 text-[0.95rem] leading-[1.9] mt-5"
          >
            Uma atuação criminal responsável exige organização, dedicação, constante aperfeiçoamento e atenção às particularidades de cada situação.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-start">
          {advogadas.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.9, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="flex flex-col"
            >
              <div className="relative w-full overflow-hidden bg-ink-mid" style={{ aspectRatio: '4/5' }}>
                <img
                  src={m.img}
                  alt={`${m.name} — ${m.role}`}
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ objectPosition: '50% 20%', transform: m.zoom ? `scale(${m.zoom})` : undefined, transformOrigin: '50% 22%' }}
                  loading="lazy"
                  onError={(e) => { e.target.style.display = 'none' }}
                />
                <div className="absolute bottom-0 left-0 right-0 h-[45%] bg-gradient-to-t from-ink to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 px-6 lg:px-8 pb-6 lg:pb-7">
                  <span className={`block w-6 h-px mb-3 ${m.featured ? 'bg-white/60' : 'bg-white/45'}`} />
                  <p className="font-sans font-bold text-white text-[clamp(1rem,1.8vw,1.25rem)] leading-tight mb-1.5">{m.name}</p>
                  <p className="label text-white/50 text-[8px]">{m.role}</p>
                  {m.oab && <p className="label text-white/35 text-[8px] mt-1.5">{m.oab}</p>}
                </div>
              </div>

              <div className="bg-ink px-6 lg:px-8 py-8 lg:py-9 flex-1 space-y-4">
                {m.bio.map((p, j) => (
                  <p key={j} className={`font-sans font-light text-[0.9rem] leading-[1.85] ${m.featured ? 'text-white/55' : 'text-white/50'}`}>
                    {p}
                  </p>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
