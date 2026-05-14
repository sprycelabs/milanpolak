import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Search, Sparkles, X, ArrowRight } from 'lucide-react'
import { articles } from '../../data/articles'

const suggestions = [
  'Jak začít podnikat?',
  'Marketing bez velkého rozpočtu',
  'Investice pro začátečníky',
  'Jak škálovat e-shop',
]

export default function AISearch() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const handleSearch = (q) => {
    const searchQuery = q || query
    if (!searchQuery.trim()) return

    setQuery(searchQuery)
    setLoading(true)
    setSearched(false)

    setTimeout(() => {
      const lower = searchQuery.toLowerCase()
      const filtered = articles.filter(
        (a) =>
          a.title.toLowerCase().includes(lower) ||
          a.excerpt.toLowerCase().includes(lower) ||
          a.category.toLowerCase().includes(lower)
      )
      setResults(filtered.length ? filtered : articles.slice(0, 2))
      setLoading(false)
      setSearched(true)
    }, 900)
  }

  const clear = () => {
    setQuery('')
    setResults([])
    setSearched(false)
  }

  return (
    <section className="py-16 md:py-24 bg-[#0a0a0a]">
      <div className="max-w-3xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <span className="inline-flex items-center gap-2 text-xs font-medium text-[#f97316] bg-[#f97316]/10 border border-[#f97316]/20 px-3 py-1 rounded-full uppercase tracking-widest mb-4">
            <Sparkles size={12} />
            AI vyhledávání
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-3">
            Prohledej 200+ článků
          </h2>
          <p className="text-gray-500 text-sm">
            Napiš, co tě zajímá — AI najde nejrelevantnější obsah z mého archivu.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          {/* Search box */}
          <div className="relative flex items-center gap-3 bg-[#111] border border-white/10 rounded-2xl px-5 py-4 focus-within:border-[#f97316]/50 transition-colors">
            <Search size={18} className="text-gray-600 shrink-0" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="Na co hledáš odpověď?"
              className="flex-1 bg-transparent text-white placeholder-gray-600 outline-none text-sm"
            />
            {query && (
              <button onClick={clear} className="text-gray-600 hover:text-white transition-colors">
                <X size={16} />
              </button>
            )}
            <button
              onClick={() => handleSearch()}
              className="bg-[#f97316] text-black text-sm font-semibold px-4 py-2 rounded-xl hover:bg-[#fb923c] transition-colors shrink-0"
            >
              Hledat
            </button>
          </div>

          {/* Suggestions */}
          {!searched && (
            <div className="flex flex-wrap gap-2 mt-4">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => handleSearch(s)}
                  className="text-xs text-gray-500 bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-full transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Loading */}
          <AnimatePresence>
            {loading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-3 mt-6 text-gray-500 text-sm"
              >
                <div className="flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <motion.span
                      key={i}
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.2 }}
                      className="w-1.5 h-1.5 bg-[#f97316] rounded-full"
                    />
                  ))}
                </div>
                AI prohledává archiv...
              </motion.div>
            )}
          </AnimatePresence>

          {/* Results */}
          <AnimatePresence>
            {searched && !loading && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-6 space-y-3"
              >
                <p className="text-xs text-gray-600">
                  Nalezeno {results.length} výsledků pro „{query}"
                </p>
                {results.map((article) => (
                  <div
                    key={article.id}
                    className="bg-[#111] border border-white/5 hover:border-[#f97316]/20 rounded-xl p-4 transition-colors cursor-pointer group"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="text-xs text-[#f97316] font-medium">{article.category}</span>
                        <h4 className="text-white text-sm font-medium mt-1 group-hover:text-[#f97316] transition-colors">
                          {article.title}
                        </h4>
                        <p className="text-gray-600 text-xs mt-1 line-clamp-1">{article.excerpt}</p>
                      </div>
                      <ArrowRight size={14} className="text-gray-700 group-hover:text-[#f97316] shrink-0 mt-1 transition-colors" />
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
