// components/ButtonsSection.tsx
'use client'

import { motion } from 'framer-motion'

const buttons = [
  { label: 'Notify Me', icon: '🔔', action: () => alert('You will be notified!') },
  { label: 'Join Waitlist', icon: '✨', action: () => alert('Added to waitlist!') },
  { label: 'Follow Updates', icon: '🌌', action: () => window.open('https://twitter.com', '_blank') },
]

export default function ButtonsSection() {
  return (
    <section className="relative py-16 px-4">
      <div className="flex flex-wrap justify-center gap-6">
        {buttons.map((btn, idx) => (
          <motion.button
            key={btn.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={btn.action}
            className="relative px-8 py-4 rounded-full bg-white/5 backdrop-blur-sm border border-gold-500/30 hover:border-gold-500/80 transition-all duration-300 group overflow-hidden"
          >
            {/* Animated Shine Effect */}
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent" />

            <span className="relative flex items-center gap-2 text-white font-medium tracking-wide">
              <span className="text-xl">{btn.icon}</span>
              {btn.label}
            </span>

            {/* Glow on hover */}
            <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-purple-600/20 via-gold-500/20 to-pink-600/20 blur-xl" />
          </motion.button>
        ))}
      </div>

      {/* Shooting Stars */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-0.5 h-0.5 bg-white rounded-full"
            initial={{
              top: `${Math.random() * 100}%`,
              left: '-10%',
              boxShadow: '0 0 10px 2px rgba(255,215,0,0.8)',
            }}
            animate={{
              left: '110%',
              top: `${Math.random() * 100}%`,
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: i * 3,
              ease: 'linear',
            }}
          />
        ))}
      </div>
    </section>
  )
}