import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { BarChart3, Megaphone, ShoppingCart, BrainCircuit, ArrowRight } from 'lucide-react'

const services = [
  {
    icon: BarChart3,
    number: '01',
    title: 'Byznys konzultace',
    desc: 'Strategická analýza vašeho podnikání. Identifikuji příležitosti a nastavím plán, jak je využít. Od startupu po scale-up.',
    tags: ['Strategie', 'Growth', 'P&L analýza'],
  },
  {
    icon: Megaphone,
    number: '02',
    title: 'Marketing a brand',
    desc: 'Budování silného brandu, který prodává i když spíte. Content strategie, placená reklama, influencer marketing.',
    tags: ['Social media', 'PPC', 'Brand identity'],
  },
  {
    icon: ShoppingCart,
    number: '03',
    title: 'E-commerce optimalizace',
    desc: 'Zvýšení konverzí, snížení cost-per-acquisition a škálování e-shopů. Zkušenosti z Maugli.cz v praxi.',
    tags: ['Konverze', 'CRO', 'Shopify'],
  },
  {
    icon: BrainCircuit,
    number: '04',
    title: 'AI implementace',
    desc: 'Implementace AI nástrojů do vašeho byznysu. Automatizace procesů, AI content, chytré zákaznické systémy.',
    tags: ['AI strategie', 'Automatizace', 'ChatGPT'],
  },
]

function ServiceCard({ icon: Icon, number, title, desc, tags, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className="group relative bg-[#111] border border-white/5 rounded-2xl p-7 hover:border-[#f97316]/20 transition-all duration-300 overflow-hidden"
    >
      {/* BG number */}
      <span className="absolute right-6 top-4 text-7xl font-bold text-white/3 select-none group-hover:text-[#f97316]/5 transition-colors">
        {number}
      </span>

      <div className="relative z-10">
        <div className="w-12 h-12 rounded-2xl bg-[#f97316]/10 flex items-center justify-center mb-5 group-hover:bg-[#f97316]/20 transition-colors">
          <Icon size={22} className="text-[#f97316]" />
        </div>

        <h3 className="text-white text-xl font-semibold mb-3">{title}</h3>
        <p className="text-gray-500 text-sm leading-relaxed mb-5">{desc}</p>

        <div className="flex flex-wrap gap-2 mb-5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-xs text-gray-500 bg-white/5 px-3 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        <a
          href="#kontakt"
          className="inline-flex items-center gap-2 text-sm text-[#f97316] font-medium opacity-0 group-hover:opacity-100 transition-all duration-200 -translate-x-2 group-hover:translate-x-0"
        >
          Mám zájem <ArrowRight size={14} />
        </a>
      </div>
    </motion.div>
  )
}

export default function Services() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="sluzby" className="py-16 md:py-24 bg-[#0d0d0d]">
      <div className="max-w-6xl mx-auto px-6">
        <div ref={ref} className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="text-[#f97316] text-sm font-medium uppercase tracking-widest mb-4"
          >
            Služby
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl lg:text-5xl font-bold tracking-tight"
          >
            Čím můžu pomoct
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {services.map((s, i) => (
            <ServiceCard key={s.title} {...s} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  )
}
