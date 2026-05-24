// components/CountdownSection.tsx
'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    const targetDate = new Date()
    targetDate.setDate(targetDate.getDate() + 30) // 30 days from now

    const interval = setInterval(() => {
      const now = new Date().getTime()
      const distance = targetDate.getTime() - now

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-xs tracking-[0.2em] text-gold-400 mb-2">COMING SOON</p>
          <p className="text-xs tracking-[0.2em] text-white/40 mb-8">UNDER CONSTRUCTION</p>

          {/* Countdown Timer */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-12">
            {Object.entries(timeLeft).map(([unit, value]) => (
              <div key={unit} className="glass-card p-4 md:p-6 min-w-[80px]">
                <div className="text-3xl md:text-5xl font-bold text-gold-400">{value}</div>
                <div className="text-xs uppercase tracking-wider text-white/60 mt-2">{unit}</div>
              </div>
            ))}
          </div>

          {/* Loading Progress Bar */}
          <div className="max-w-md mx-auto mb-8">
            <div className="flex justify-between text-xs text-white/50 mb-2">
              <span>LAUNCH PREPARATION</span>
              <span>78%</span>
            </div>
            <div className="h-1 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-purple-500 via-gold-500 to-pink-500"
                initial={{ width: '0%' }}
                whileInView={{ width: '78%' }}
                transition={{ duration: 1.5, delay: 0.5 }}
                viewport={{ once: true }}
              />
            </div>
          </div>

          <p className="text-white/50 text-sm tracking-wide">
            We're building something extraordinary.
          </p>
        </motion.div>
      </div>
    </section>
  )
}