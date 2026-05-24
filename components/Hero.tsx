// components/Hero.tsx
'use client'

import { motion } from 'framer-motion'
import { useEffect, useRef } from 'react'

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleParallax = (e: MouseEvent) => {
      if (!containerRef.current) return
      const { clientX, clientY } = e
      const x = (clientX / window.innerWidth - 0.5) * 20
      const y = (clientY / window.innerHeight - 0.5) * 20
      containerRef.current.style.transform = `translate(${x}px, ${y}px)`
    }
    window.addEventListener('mousemove', handleParallax)
    return () => window.removeEventListener('mousemove', handleParallax)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4">
      <div ref={containerRef} className="text-center transition-transform duration-300 ease-out">
        {/* Planet Horizon */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-purple-900/50 via-transparent to-transparent pointer-events-none" />

        {/* Animated Glow Behind Logo */}
        <motion.div
          className="absolute inset-0 mx-auto my-auto w-96 h-96 rounded-full bg-gradient-to-r from-purple-600/30 via-gold-500/20 to-pink-600/30 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* 3D Metallic Logo */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <h1 className="text-8xl md:text-9xl font-bold tracking-tighter">
            <span className="bg-gradient-to-r from-white via-gold-300 to-white bg-clip-text text-transparent">
              PEEHUZ
            </span>
          </h1>
          <div className="absolute -inset-4 bg-gradient-to-r from-transparent via-gold-500/20 to-transparent blur-2xl" />
        </motion.div>

        {/* WORLD Subtitle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-2"
        >
          <p className="text-sm md:text-base tracking-[0.3em] text-gold-400 font-light">
            W O R L D
          </p>
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto mt-4" />
        </motion.div>

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-8"
        >
          <p className="text-2xl md:text-3xl font-light tracking-wide text-white/90">
            One World. <span className="text-gold-400">Infinite Choices.</span>
          </p>
        </motion.div>

        {/* Floating Cosmic Particles */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-gold-400/60"
              initial={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
              }}
              animate={{
                y: [null, -30, 30, -30],
                x: [null, 20, -20, 20],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 4 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}