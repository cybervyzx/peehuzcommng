'use client'

import React, { useState, useEffect, useRef, useCallback } from 'react'
import { Sun, Moon, Sparkles, Send, ArrowRight, CheckCircle2 } from 'lucide-react'

const CustomStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Poppins:wght@300;400;600&family=Space+Grotesk:wght@300;500;700&display=swap');

    :root {
      --font-orbitron: 'Orbitron', sans-serif;
      --font-space: 'Space Grotesk', sans-serif;
      --font-poppins: 'Poppins', sans-serif;
    }

    body {
      margin: 0;
      overflow: hidden;
      background-color: #030014;
      font-family: var(--font-poppins);
      cursor: none;
    }

    .font-orbitron { font-family: var(--font-orbitron); }
    .font-space { font-family: var(--font-space); }
    
    .metallic-text-night {
      background: linear-gradient(180deg, #FFFFFF 0%, #A0A5BD 40%, #4B5563 60%, #E5E7EB 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      filter: drop-shadow(0px 4px 12px rgba(139, 92, 246, 0.3));
    }

    .metallic-text-day {
      background: linear-gradient(180deg, #1F2937 0%, #4B5563 40%, #9CA3AF 60%, #111827 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      filter: drop-shadow(0px 4px 12px rgba(245, 158, 11, 0.2));
    }

    .glass-card {
      background: rgba(255, 255, 255, 0.03);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1px solid rgba(255, 255, 255, 0.05);
      box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
    }

    .glass-card-day {
      background: rgba(255, 255, 255, 0.6);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1px solid rgba(255, 255, 255, 0.4);
      box-shadow: 0 4px 30px rgba(0, 0, 0, 0.05);
    }

    @keyframes pulse-ring {
      0% { transform: scale(0.8); opacity: 0.5; }
      50% { transform: scale(1.2); opacity: 0.1; }
      100% { transform: scale(0.8); opacity: 0.5; }
    }

    .animate-pulse-ring {
      animation: pulse-ring 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
    }

    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }

    .animate-float {
      animation: float 6s ease-in-out infinite;
    }

    @keyframes spin-slow {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    
    .animate-spin-slow {
      animation: spin-slow 12s linear infinite;
    }
    
    @keyframes shimmer {
      100% { transform: translateX(100%); }
    }
      
    .hide-scrollbar::-webkit-scrollbar {
      display: none;
    }
    .hide-scrollbar {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
  `}</style>
)

const GalaxyBackground = ({ isDay, mousePos }: { isDay: boolean; mousePos: { x: number; y: number } }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

    useEffect(() => {
      const canvas = canvasRef.current
      if (!canvas) return

      const ctx = canvas.getContext('2d')
      if (!ctx) return

      let animationFrameId = 0
      let particles: Particle[] = []
      let shootingStars: ShootingStar[] = []

      let width = window.innerWidth
      let height = window.innerHeight

      const resizeCanvas = () => {
        width = window.innerWidth
        height = window.innerHeight
        canvas.width = width
        canvas.height = height
      }

      window.addEventListener('resize', resizeCanvas)
      resizeCanvas()

    class Particle {
      x: number
      y: number
      z: number
      baseX: number
      baseY: number
      size: number
      alpha: number
      twinkleSpeed: number

       constructor() {
         this.x = Math.random() * width
         this.y = Math.random() * height
         this.z = Math.random() * 2 + 0.1
         this.baseX = this.x
         this.baseY = this.y
         this.size = Math.random() * 1.5 + 0.5
         this.alpha = Math.random() * 0.5 + 0.1
         this.twinkleSpeed = Math.random() * 0.02 + 0.005
       }

       update(mouseX: number, mouseY: number) {
         const dx = (mouseX - width / 2) * (this.z * 0.02)
         const dy = (mouseY - height / 2) * (this.z * 0.02)

         this.x = this.baseX - dx
         this.y = this.baseY - dy

         this.alpha += this.twinkleSpeed
         if (this.alpha <= 0.1 || this.alpha >= 0.8) this.twinkleSpeed = -this.twinkleSpeed

         if (this.x < 0) this.baseX = width
         if (this.x > width) this.baseX = 0
         if (this.y < 0) this.baseY = height
         if (this.y > height) this.baseY = 0
       }

      draw(ctx: CanvasRenderingContext2D, isDayTheme: boolean) {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        const color = isDayTheme ? `rgba(245, 158, 11, ${this.alpha})` : `rgba(255, 255, 255, ${this.alpha})`
        ctx.fillStyle = color
        ctx.fill()

        if (this.size > 1.2 && !isDayTheme) {
          ctx.shadowBlur = 10
          ctx.shadowColor = '#8B5CF6'
        } else {
          ctx.shadowBlur = 0
        }
      }
    }

     class ShootingStar {
       x: number = 0
       y: number = 0
       length: number = 0
       speed: number = 0
       angle: number = 0
       opacity: number = 0
       active: boolean = false

       constructor() {
         this.reset()
       }

       reset() {
         this.x = Math.random() * width
         this.y = 0
         this.length = Math.random() * 80 + 20
         this.speed = Math.random() * 10 + 5
         this.angle = Math.PI / 4 + (Math.random() * 0.2 - 0.1)
         this.opacity = 1
         this.active = false
       }

       update() {
         if (!this.active) {
           if (Math.random() < 0.005) this.active = true
           return
         }
         this.x -= Math.cos(this.angle) * this.speed
         this.y += Math.sin(this.angle) * this.speed
         this.opacity -= 0.015

         if (this.opacity <= 0 || this.x < 0 || this.y > height) {
           this.reset()
         }
       }

      draw(ctx: CanvasRenderingContext2D, isDayTheme: boolean) {
        if (!this.active || isDayTheme) return
        ctx.beginPath()
        ctx.moveTo(this.x, this.y)
        ctx.lineTo(this.x + Math.cos(this.angle) * this.length, this.y - Math.sin(this.angle) * this.length)
        const gradient = ctx.createLinearGradient(this.x, this.y, this.x + Math.cos(this.angle) * this.length, this.y - Math.sin(this.angle) * this.length)
        gradient.addColorStop(0, `rgba(255, 255, 255, ${this.opacity})`)
        gradient.addColorStop(1, `rgba(255, 255, 255, 0)`)
        ctx.strokeStyle = gradient
        ctx.lineWidth = 2
        ctx.stroke()
      }
    }

    const particleCount = window.innerWidth < 768 ? 80 : 150
    for (let i = 0; i < particleCount; i++) particles.push(new Particle())
    for (let i = 0; i < 3; i++) shootingStars.push(new ShootingStar())

     const render = () => {
       ctx.fillStyle = isDay ? '#FAFAF9' : '#030014'
       ctx.fillRect(0, 0, width, height)

       const nebula1 = ctx.createRadialGradient(width * 0.2, height * 0.3, 0, width * 0.2, height * 0.3, width * 0.5)
       nebula1.addColorStop(0, isDay ? 'rgba(251, 146, 60, 0.1)' : 'rgba(139, 92, 246, 0.15)')
       nebula1.addColorStop(1, 'rgba(0, 0, 0, 0)')
       ctx.fillStyle = nebula1
       ctx.fillRect(0, 0, width, height)

       const nebula2 = ctx.createRadialGradient(width * 0.8, height * 0.7, 0, width * 0.8, height * 0.7, width * 0.5)
       nebula2.addColorStop(0, isDay ? 'rgba(56, 189, 248, 0.1)' : 'rgba(59, 130, 246, 0.15)')
       nebula2.addColorStop(1, 'rgba(0, 0, 0, 0)')
       ctx.fillStyle = nebula2
       ctx.fillRect(0, 0, width, height)

       const horizon = ctx.createLinearGradient(0, height - 200, 0, height)
       horizon.addColorStop(0, 'rgba(0,0,0,0)')
       horizon.addColorStop(1, isDay ? 'rgba(253, 230, 138, 0.5)' : 'rgba(236, 72, 153, 0.2)')
       ctx.fillStyle = horizon
       ctx.fillRect(0, height - 200, width, 200)

      particles.forEach(p => {
        p.update(mousePos.x, mousePos.y)
        p.draw(ctx, isDay)
      })

      shootingStars.forEach(s => {
        s.update()
        s.draw(ctx, isDay)
      })

      animationFrameId = requestAnimationFrame(render)
    }

    render()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      cancelAnimationFrame(animationFrameId)
    }
  }, [isDay, mousePos])

  return <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />
}

const CustomCursor = ({ mousePos, isHovering }: { mousePos: { x: number; y: number }; isHovering: boolean }) => {
  return (
    <>
      <div
        className={`fixed top-0 left-0 w-4 h-4 rounded-full pointer-events-none z-[100] mix-blend-difference transition-transform duration-150 ease-out ${isHovering ? 'scale-150 bg-white' : 'scale-100 bg-white/70'}`}
        style={{ transform: `translate3d(${mousePos.x - 8}px, ${mousePos.y - 8}px, 0)` }}
      />
      <div
        className={`fixed top-0 left-0 w-12 h-12 rounded-full border border-white/30 pointer-events-none z-[99] transition-transform duration-300 ease-out ${isHovering ? 'scale-150 border-white/60' : 'scale-100'}`}
        style={{ transform: `translate3d(${mousePos.x - 24}px, ${mousePos.y - 24}px, 0)` }}
      />
    </>
  )
}

export default function App() {
  const [isDay, setIsDay] = useState(false)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [timeLeft, setTimeLeft] = useState({ days: '00', hours: '00', minutes: '00', seconds: '00' })
  const [showWaitlist, setShowWaitlist] = useState(false)
  const [email, setEmail] = useState('')
  const [formStatus, setFormStatus] = useState<'idle' | 'loading' | 'success'>('idle')
  const launchDate = useRef(new Date(new Date().getTime() + 30 * 24 * 60 * 60 * 1000))

  // Console greeting
  useEffect(() => {
    const style = 'color: #8B5CF6; font-size: 16px; font-weight: bold;'
    console.log('%c🌌 PEEHUZ WORLD // SYSTEM ONLINE', style)
    console.log('%c⚡ One World. Infinite Choices.', 'color: #A855F7; font-style: italic;')
    
    document.title = 'Peehuz World | One World. Infinite Choices.'
    const savedTheme = localStorage.getItem('peehuz-theme')
    if (savedTheme === 'day') setIsDay(true)
    setWindowSize({ width: window.innerWidth, height: window.innerHeight })
  }, [])

  const toggleTheme = useCallback(() => {
    setIsDay((prev) => {
      const next = !prev
      localStorage.setItem('peehuz-theme', next ? 'day' : 'night')
      return next
    })
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }
    const handleResize = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight })

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date()
      const difference = launchDate.current.getTime() - now.getTime()

      if (difference <= 0) {
        setTimeLeft({ days: '00', hours: '00', minutes: '00', seconds: '00' })
        return
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24)).toString().padStart(2, '0')
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24).toString().padStart(2, '0')
      const minutes = Math.floor((difference / 1000 / 60) % 60).toString().padStart(2, '0')
      const seconds = Math.floor((difference / 1000) % 60).toString().padStart(2, '0')

      setTimeLeft({ days, hours, minutes, seconds })
    }

    const timer = window.setInterval(updateTimer, 1000)
    updateTimer()
    return () => clearInterval(timer)
  }, [])

  const handleWaitlistSubmit = useCallback((e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!email) return
    setFormStatus('loading')
    window.setTimeout(() => {
      setFormStatus('success')
      window.setTimeout(() => {
        setShowWaitlist(false)
        setFormStatus('idle')
        setEmail('')
      }, 3000)
    }, 1500)
  }, [email])

  const interactiveProps = {
    onMouseEnter: () => setIsHovering(true),
    onMouseLeave: () => setIsHovering(false),
  }

  const uiOffsetX = windowSize.width ? (mousePos.x - windowSize.width / 2) * 0.01 : 0
  const uiOffsetY = windowSize.height ? (mousePos.y - windowSize.height / 2) * 0.01 : 0

  return (
    <div className={`relative w-full h-screen overflow-hidden transition-colors duration-1000 ${isDay ? 'text-gray-900 bg-[#FAFAF9]' : 'text-white bg-[#030014]'}`}>
      <CustomStyles />
      <CustomCursor mousePos={mousePos} isHovering={isHovering} />
      <GalaxyBackground isDay={isDay} mousePos={mousePos} />

      <nav className="absolute top-0 w-full p-6 md:p-10 flex justify-between items-center z-40">
        <div className="flex items-center gap-2" {...interactiveProps}>
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-600 to-pink-500 flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.5)]">
            <Sparkles size={16} color="white" />
          </div>
          <span className="font-orbitron font-bold text-lg tracking-wider hidden sm:block">PW</span>
        </div>
        <button
          onClick={toggleTheme}
          {...interactiveProps}
          className={`p-3 rounded-full backdrop-blur-md border transition-all duration-300 hover:scale-110 ${isDay ? 'bg-white/50 border-gray-300 text-gray-800' : 'bg-white/10 border-white/20 text-white'}`}
          aria-label="Toggle Theme"
        >
          {isDay ? <Moon size={20} /> : <Sun size={20} />}
        </button>
      </nav>

      <main className="relative z-10 w-full h-full flex flex-col items-center justify-center px-4" style={{ transform: `translate3d(${-uiOffsetX}px, ${-uiOffsetY}px, 0)` }}>
        <div className="text-center flex flex-col items-center max-w-4xl mx-auto">
          <div className={`mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-space font-medium tracking-widest uppercase border ${isDay ? 'border-orange-500/30 bg-orange-500/10 text-orange-600' : 'border-purple-500/30 bg-purple-500/10 text-purple-300'}`}>
            <span className={`w-2 h-2 rounded-full animate-pulse ${isDay ? 'bg-orange-500' : 'bg-purple-400'}`} />
            System Under Construction
          </div>

          <h2 className="font-space font-light tracking-[0.4em] text-sm sm:text-base md:text-xl uppercase opacity-70 mb-2">
            Welcome to
          </h2>
          <h1 className={`font-orbitron font-black text-6xl sm:text-8xl md:text-9xl tracking-tighter leading-none mb-4 ${isDay ? 'metallic-text-day' : 'metallic-text-night'}`}>
            PEEHUZ
          </h1>
          <h3 className={`font-orbitron font-bold text-2xl sm:text-4xl tracking-[0.2em] mb-8 ${isDay ? 'text-gray-800' : 'text-white'}`}>
            WORLD
          </h3>

          <p className={`font-poppins text-lg sm:text-xl md:text-2xl font-light mb-12 max-w-2xl ${isDay ? 'text-gray-600' : 'text-gray-300'}`}>
            One World. <span className="font-semibold italic bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">Infinite Choices.</span>
            <br className="hidden sm:block" /> We're building something extraordinary.
          </p>

          <div className="flex gap-4 sm:gap-6 md:gap-8 mb-14">
            {Object.entries(timeLeft).map(([unit, value]) => (
              <div key={unit} className="flex flex-col items-center">
                <div className={`w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-2xl flex items-center justify-center text-2xl sm:text-3xl md:text-4xl font-space font-bold mb-2 transition-colors ${isDay ? 'glass-card-day text-gray-800' : 'glass-card text-white'}`}>
                  {value}
                </div>
                <span className={`text-xs sm:text-sm font-poppins uppercase tracking-wider ${isDay ? 'text-gray-500' : 'text-gray-400'}`}>
                  {unit}
                </span>
              </div>
            ))}
          </div>

          <div className="relative w-full max-w-md h-16 flex items-center justify-center">
            {!showWaitlist ? (
              <button
                onClick={() => setShowWaitlist(true)}
                {...interactiveProps}
                className={`group relative overflow-hidden rounded-full px-8 py-4 font-space font-bold tracking-wide uppercase transition-all duration-300 flex items-center gap-3 hover:scale-105 shadow-lg ${isDay ? 'bg-gray-900 text-white hover:shadow-gray-900/30' : 'bg-white text-black hover:shadow-white/30'}`}
              >
                Join the Waitlist
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent group-hover:animate-[shimmer_1.5s_infinite]" />
              </button>
            ) : (
              <form
                onSubmit={handleWaitlistSubmit}
                className={`absolute inset-0 flex items-center w-full rounded-full p-1 pl-6 shadow-2xl transition-all duration-500 ${isDay ? 'glass-card-day' : 'glass-card bg-white/10'}`}
              >
                {formStatus === 'success' ? (
                  <div className="flex-1 flex items-center justify-center gap-2 text-green-400 font-space font-medium">
                    <CheckCircle2 size={20} /> Identity Confirmed
                  </div>
                ) : (
                  <>
                    <input
                      type="email"
                      placeholder="Enter coordinates (email)..."
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      {...interactiveProps}
                      className={`flex-1 bg-transparent border-none outline-none font-space text-sm sm:text-base ${isDay ? 'text-gray-800 placeholder-gray-500' : 'text-white placeholder-gray-400'}`}
                    />
                    <button
                      type="submit"
                      disabled={formStatus === 'loading'}
                      {...interactiveProps}
                      className={`h-full px-6 rounded-full flex items-center justify-center transition-all ${isDay ? 'bg-gradient-to-r from-orange-400 to-pink-500 text-white' : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'} ${formStatus === 'loading' ? 'opacity-70 cursor-not-allowed' : 'hover:scale-105'}`}
                    >
                      {formStatus === 'loading' ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <Send size={18} />
                      )}
                    </button>
                  </>
                )}
              </form>
            )}
          </div>
        </div>
      </main>

      <div className="absolute bottom-0 w-full p-6 flex justify-between items-end z-20 pointer-events-none opacity-50">
        <div className="font-space text-xs tracking-widest hidden sm:block">V 1.0.0 // PROTOCOL ACTIVE</div>
        <div className="w-1/3 max-w-[200px] h-[1px] bg-gradient-to-r from-transparent via-current to-transparent" />
        <div className="font-space text-xs tracking-widest hidden sm:block">SYSTEM: ONLINE</div>
      </div>
    </div>
  )
}