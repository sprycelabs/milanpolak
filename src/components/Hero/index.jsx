import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'

function InstagramIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
    </svg>
  )
}

function LinkedinIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect x="2" y="9" width="4" height="12"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  )
}

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
})

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-16">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      {/* Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#f97316]/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Text */}
          <div>
            <motion.div {...fadeUp(0.1)} className="flex items-center gap-3 mb-6">
              <span className="inline-flex items-center gap-2 text-xs font-medium text-[#f97316] bg-[#f97316]/10 border border-[#f97316]/20 px-3 py-1 rounded-full uppercase tracking-widest">
                <span className="w-1.5 h-1.5 bg-[#f97316] rounded-full animate-pulse" />
                Dostupný pro nové projekty
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.2)}
              className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-6"
            >
              Milan
              <br />
              <span className="text-[#f97316]">Polak</span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.3)}
              className="text-xl text-gray-400 leading-relaxed mb-4 max-w-lg"
            >
              Podnikatel, marketér a byznys konzultant. Pomáhám firmám růst —
              strategií, která funguje, ne hezky vypadá.
            </motion.p>

            <motion.p
              {...fadeUp(0.35)}
              className="text-sm text-gray-600 mb-10 max-w-lg"
            >
              Zakladatel{' '}
              <span className="text-gray-400 font-medium">Maugli.cz</span> &{' '}
              <span className="text-gray-400 font-medium">Simpo Collection</span>.
              Investor. Cestovatel.
            </motion.p>

            <motion.div
              {...fadeUp(0.4)}
              className="flex flex-wrap items-center gap-4"
            >
              <a
                href="#sluzby"
                className="bg-[#f97316] text-black font-semibold px-6 py-3 rounded-full hover:bg-[#fb923c] transition-all duration-200 hover:scale-105"
              >
                Jak můžu pomoci
              </a>
              <a
                href="#clanky"
                className="border border-white/10 text-white font-medium px-6 py-3 rounded-full hover:bg-white/5 transition-all duration-200"
              >
                Číst články
              </a>
            </motion.div>

            <motion.div
              {...fadeUp(0.5)}
              className="flex items-center gap-4 mt-10"
            >
              <a
                href="https://instagram.com/milanpolak"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-[#f97316] transition-colors"
              >
                <InstagramIcon size={18} />
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-[#f97316] transition-colors"
              >
                <LinkedinIcon size={18} />
              </a>
              <span className="text-gray-700 text-sm">26K+ followers</span>
            </motion.div>
          </div>

          {/* Stats + Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-6"
          >
            {/* Photo frame */}
            <div className="relative w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80 shrink-0">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#f97316]/20 to-transparent border border-[#f97316]/20" />
              <div className="absolute inset-[2px] rounded-3xl overflow-hidden">
                <img
                  src="/hero.webp"
                  alt="Milan Polak"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="absolute -top-2 -right-2 w-5 h-5 bg-[#f97316] rounded-full" />
              <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-[#f97316]/40 rounded-full" />
            </div>

            {/* Stats row */}
            <div className="flex items-center gap-2 sm:gap-4 w-full justify-center">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="bg-[#111] border border-white/10 rounded-2xl px-5 py-4 text-center"
              >
                <p className="text-2xl font-bold text-white">26K+</p>
                <p className="text-xs text-gray-500 mt-0.5">Followers</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.5 }}
                className="bg-[#111] border border-white/10 rounded-2xl px-5 py-4 text-center"
              >
                <p className="text-2xl font-bold text-white">10+</p>
                <p className="text-xs text-gray-500 mt-0.5">Let praxe</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="bg-[#f97316] text-black rounded-2xl px-5 py-4 text-center"
              >
                <p className="text-2xl font-bold">100+</p>
                <p className="text-xs font-medium opacity-70 mt-0.5">Firem</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#o-mne"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-600 hover:text-[#f97316] transition-colors animate-bounce"
      >
        <ArrowDown size={20} />
      </motion.a>
    </section>
  )
}
