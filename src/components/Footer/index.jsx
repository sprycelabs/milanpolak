import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Send, CheckCircle } from 'lucide-react'

function InstagramIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
    </svg>
  )
}

function LinkedinIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect x="2" y="9" width="4" height="12"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  )
}

export default function Footer() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email) return
    setSent(true)
    setEmail('')
  }

  return (
    <>
      {/* Contact section */}
      <section id="kontakt" className="py-16 md:py-24 bg-[#0a0a0a]">
        <div className="max-w-4xl mx-auto px-6 text-center" ref={ref}>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="text-[#f97316] text-sm font-medium uppercase tracking-widest mb-4"
          >
            Kontakt
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl lg:text-5xl font-bold tracking-tight mb-6"
          >
            Pojďme spolupracovat
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-gray-400 mb-10 max-w-xl mx-auto"
          >
            Máte projekt, otázku nebo chcete konzultaci? Napište mi — odpovídám
            do 24 hodin.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            {sent ? (
              <div className="flex-1 flex items-center justify-center gap-2 bg-green-500/10 border border-green-500/20 rounded-2xl py-4 text-green-400 text-sm font-medium">
                <CheckCircle size={16} />
                Zpráva odeslána, brzy se ozvu!
              </div>
            ) : (
              <>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  placeholder="vas@email.cz"
                  className="flex-1 bg-[#111] border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-gray-600 text-sm outline-none focus:border-[#f97316]/50 transition-colors"
                />
                <button
                  onClick={handleSubmit}
                  className="bg-[#f97316] text-black font-semibold px-6 py-4 rounded-2xl hover:bg-[#fb923c] transition-colors flex items-center gap-2 justify-center"
                >
                  <Send size={16} />
                  Odeslat
                </button>
              </>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
            className="flex items-center justify-center gap-6 mt-10"
          >
            <a
              href="https://instagram.com/milanpolak"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-500 hover:text-[#f97316] transition-colors text-sm"
            >
              <InstagramIcon size={16} />
              @milanpolak
            </a>
            <a
              href="#"
              className="flex items-center gap-2 text-gray-500 hover:text-[#f97316] transition-colors text-sm"
            >
              <LinkedinIcon size={16} />
              LinkedIn
            </a>
          </motion.div>
        </div>
      </section>

      {/* Footer bar */}
      <footer className="border-t border-white/5 py-6">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-700 text-sm">
            © 2026 Milan Polak. Všechna práva vyhrazena.
          </p>
          <p className="text-gray-700 text-sm">
            milanpolak.cz
          </p>
        </div>
      </footer>
    </>
  )
}
