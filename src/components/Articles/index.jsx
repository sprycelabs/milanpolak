import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Clock, ArrowUpRight } from 'lucide-react'
import { articles, categories } from '../../data/articles'

const categoryColors = {
  Byznys: 'text-blue-400',
  Marketing: 'text-purple-400',
  Investice: 'text-green-400',
  'Osobní rozvoj': 'text-yellow-400',
  Cestování: 'text-cyan-400',
}

function ArticleCard({ article, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      className="group bg-[#111] border border-white/5 hover:border-[#f97316]/20 rounded-2xl p-6 cursor-pointer transition-all duration-300 hover:-translate-y-1"
    >
      <div className="flex items-center justify-between mb-4">
        <span className={`text-xs font-semibold uppercase tracking-wider ${categoryColors[article.category] || 'text-gray-400'}`}>
          {article.category}
        </span>
        <ArrowUpRight
          size={16}
          className="text-gray-700 group-hover:text-[#f97316] transition-colors"
        />
      </div>

      <h3 className="text-white font-semibold text-base mb-2 leading-snug group-hover:text-[#f97316] transition-colors">
        {article.title}
      </h3>
      <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-2">
        {article.excerpt}
      </p>

      <div className="flex items-center gap-3 text-xs text-gray-700">
        <Clock size={12} />
        <span>{article.readTime} čtení</span>
        <span className="w-1 h-1 bg-gray-700 rounded-full" />
        <span>{new Date(article.date).toLocaleDateString('cs-CZ', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
      </div>
    </motion.article>
  )
}

export default function Articles() {
  const [activeCategory, setActiveCategory] = useState('Vše')
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const filtered =
    activeCategory === 'Vše'
      ? articles
      : articles.filter((a) => a.category === activeCategory)

  return (
    <section id="clanky" className="py-16 md:py-24 bg-[#0d0d0d]">
      <div className="max-w-6xl mx-auto px-6">
        <div ref={ref} className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              className="text-[#f97316] text-sm font-medium uppercase tracking-widest mb-4"
            >
              Archiv
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="text-4xl lg:text-5xl font-bold tracking-tight"
            >
              Články a myšlenky
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap gap-2"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-xs font-medium px-4 py-2 rounded-full transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-[#f97316] text-black'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((article, i) => (
            <ArticleCard key={article.id} article={article} delay={i * 0.07} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 border border-white/10 text-white text-sm font-medium px-6 py-3 rounded-full hover:bg-white/5 transition-colors"
          >
            Zobrazit všechny články (200+)
            <ArrowUpRight size={14} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
