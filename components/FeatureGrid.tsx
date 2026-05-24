'use client'

import { motion } from 'framer-motion'

const features = [
  {
    title: 'Curated destinations',
    description: 'Immersive worlds and premium moments crafted for early access members.',
  },
  {
    title: 'Secure invitation',
    description: 'A private launch ecosystem with exclusive access and elevated trust.',
  },
  {
    title: 'Community prestige',
    description: 'Join an elite circle of creators, collectors, and culture leaders.',
  },
]

export default function FeatureGrid() {
  return (
    <section id="features" className="relative py-16 px-4 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-white/50 mb-3">What awaits</p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">A premium launch experience, built for visionaries.</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.12 }}
              viewport={{ once: true }}
              className="glass-card border-white/10 p-6 sm:p-8"
            >
              <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.35em] text-white/60 mb-4">
                0{index + 1}
              </span>
              <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
              <p className="text-sm leading-7 text-white/70">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
