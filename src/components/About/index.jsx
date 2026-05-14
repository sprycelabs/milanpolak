import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { TrendingUp, Lightbulb, Globe, Target } from 'lucide-react'

const traits = [
  {
    icon: TrendingUp,
    title: 'Growth mindset',
    desc: 'Věřím, že každý byznys má potenciál růst. Stačí správná strategie a odvaha ji realizovat.',
  },
  {
    icon: Lightbulb,
    title: 'Praktické řešení',
    desc: 'Žádná teorie pro teorii. Vše, co doporučuji, sám testuji na svých projektech.',
  },
  {
    icon: Globe,
    title: 'Globální perspektiva',
    desc: 'Cestováním po světě sbírám inspiraci a přenáším ji do českého prostředí.',
  },
  {
    icon: Target,
    title: 'Výsledky, ne omluvy',
    desc: 'Měřitelné výsledky jsou jediná metrika, která mě zajímá. Vše ostatní je šum.',
  },
]

function TraitCard({ icon: Icon, title, desc, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className="bg-[#111] border border-white/5 rounded-2xl p-6 hover:border-[#f97316]/30 transition-all duration-300 group"
    >
      <div className="w-10 h-10 rounded-xl bg-[#f97316]/10 flex items-center justify-center mb-4 group-hover:bg-[#f97316]/20 transition-colors">
        <Icon size={18} className="text-[#f97316]" />
      </div>
      <h3 className="text-white font-semibold mb-2">{title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
    </motion.div>
  )
}

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="o-mne" className="py-16 md:py-24 bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div ref={ref}>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="text-[#f97316] text-sm font-medium uppercase tracking-widest mb-4"
            >
              O mně
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl lg:text-5xl font-bold tracking-tight mb-6 leading-[1.1]"
            >
              Parťák do
              <br />
              <span className="text-[#f97316]">vašeho byznysu</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-4 text-gray-400 leading-relaxed"
            >
              <p>
                Jsem podnikatel a byznys konzultant s více než desetiletou praxí
                v marketingu a e-commerce. Pomáhám firmám všech velikostí
                najít jasný směr, vybudovat silný brand a škálovat prodeje.
              </p>
              <p>
                Moje projekty zahrnují{' '}
                <a href="https://maugli.cz" className="text-white hover:text-[#f97316] underline decoration-white/20 transition-colors">
                  Maugli.cz
                </a>{' '}
                — jeden z nejrychleji rostoucích módních e-shopů v ČR, a{' '}
                <span className="text-white">Simpo Collection</span>. Tyto zkušenosti
                přenáším přímo do konzultací.
              </p>
              <p>
                Když nepracuji, cestuju — Filipíny, Thajsko, Albánie. Svět je
                nejlepší učitel.
              </p>
            </motion.div>

            <motion.a
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              href="#kontakt"
              className="inline-flex items-center gap-2 mt-8 text-[#f97316] font-medium hover:gap-4 transition-all duration-200"
            >
              Pojďme si promluvit
              <span>→</span>
            </motion.a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {traits.map((t, i) => (
              <TraitCard key={t.title} {...t} delay={0.1 + i * 0.08} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
