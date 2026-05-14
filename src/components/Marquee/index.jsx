import { motion } from 'framer-motion'

const items = [
  'Marketing', 'Byznys konzultace', 'Investice', 'Maugli.cz',
  'Simpo Collection', 'Digitální strategie', 'E-commerce', 'Osobní brand',
  'Cestování', 'Growth hacking', 'Content marketing', 'SEO',
]

export default function Marquee() {
  const doubled = [...items, ...items]

  return (
    <div className="overflow-hidden border-y border-white/5 py-4 bg-[#111]">
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 30, ease: 'linear', repeat: Infinity }}
        className="flex gap-10 whitespace-nowrap w-max"
      >
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center gap-10 text-sm text-gray-500 uppercase tracking-widest font-medium">
            <span className="text-[#f97316]">✦</span>
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  )
}
