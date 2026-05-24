// components/LoadingScreen.tsx
'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 2
      })
    }, 50)
    return () => clearInterval(interval)
  }, [])

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="relative flex flex-col items-center">
        {/* Rotating Glowing Ring */}
        <div className="relative w-32 h-32 mb-8">
          <div className="absolute inset-0 rounded-full border-4 border-purple-500/30 animate-spin-slow" />
          <div className="absolute inset-2 rounded-full border-4 border-gold-500/50 animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '15s' }} />
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-600 via-gold-500 to-pink-600 opacity-50 blur-xl animate-pulse" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-gold-500 animate-pulse" />
          </div>
        </div>

        {/* Percentage */}
        <motion.div
          className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-gold-400 to-pink-400 bg-clip-text text-transparent"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          {progress}%
        </motion.div>

        {/* Progress Bar */}
        <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-purple-500 via-gold-500 to-pink-500"
            initial={{ width: '0%' }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>

        {/* Loading Text */}
        <motion.p
          className="mt-4 text-sm text-white/60 tracking-wider"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          INITIALIZING GALACTIC EXPERIENCE
        </motion.p>

        {/* Holographic Effect Overlay */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-transparent via-purple-500/5 to-transparent" />
      </div>
    </motion.div>
  )
}