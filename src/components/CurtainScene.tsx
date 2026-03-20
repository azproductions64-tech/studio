"use client"

import React, { useEffect, useState, useRef } from 'react'
import { FringeGenerator } from './FringeGenerator'
import { Sparkles } from 'lucide-react'
import { RealisticLantern } from './RealisticLantern'
import { cn } from '@/lib/utils'

export function CurtainScene() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [showGenerator, setShowGenerator] = useState(false)
  const [customFringe, setCustomFringe] = useState<string | null>(null)
  
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return
      const scrollY = window.scrollY
      const viewportHeight = window.innerHeight
      const progress = Math.min(scrollY / (viewportHeight * 1.5), 1)
      setScrollProgress(progress)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const curtainLeftTransform = `translateX(calc(-${scrollProgress * 120}% - 100px))`
  const curtainRightTransform = `translateX(calc(${scrollProgress * 120}% + 100px))`
  
  const overlayOpacity = 1 - scrollProgress * 3
  const showGreeting = scrollProgress > 0.98

  return (
    <div ref={containerRef} className="relative w-full h-[400vh] bg-background">
      {/* Curtain Layer */}
      <div className="fixed inset-0 z-40 pointer-events-none overflow-hidden">
        
        {/* Realistic Moon and Date in the Gap */}
        <div 
          className="absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-500"
          style={{ opacity: Math.max(0, overlayOpacity) }}
        >
          <div className="flex flex-col items-center gap-12">
             <div className="relative animate-moon">
                {/* Custom Realistic Crescent Moon SVG */}
                <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-[0_0_20px_rgba(255,255,200,0.4)]">
                  <defs>
                    <radialGradient id="moonGradient" cx="50%" cy="50%" r="50%" fx="30%" fy="30%">
                      <stop offset="0%" stopColor="#FFFDE7" />
                      <stop offset="70%" stopColor="#FFF9C4" />
                      <stop offset="100%" stopColor="#FFF59D" />
                    </radialGradient>
                  </defs>
                  <path 
                    d="M75 15C55 15 35 35 35 55C35 75 55 95 75 95C60 95 20 85 20 55C20 25 60 15 75 15Z" 
                    fill="url(#moonGradient)" 
                  />
                  {/* Subtle Texture/Craters */}
                  <circle cx="35" cy="45" r="2" fill="black" opacity="0.03" />
                  <circle cx="42" cy="60" r="3" fill="black" opacity="0.03" />
                  <circle cx="30" cy="55" r="1.5" fill="black" opacity="0.03" />
                </svg>
                <div className="absolute inset-0 blur-3xl bg-accent/10 rounded-full scale-[2.5]" />
             </div>
             
             <div className="text-center mt-32">
                <p className="text-accent/40 font-serif italic text-sm tracking-[0.5em] mb-4 uppercase">Coming Together</p>
                <h2 className="text-3xl md:text-5xl font-serif text-accent tracking-widest drop-shadow-2xl">
                  21 . 03 . 2026
                </h2>
             </div>
          </div>
        </div>

        {/* Left Curtain */}
        <div 
          className="absolute top-0 left-0 w-1/2 h-full bg-primary curtain-left shadow-[20px_0_50px_rgba(0,0,0,0.8)] transition-transform duration-75 ease-out border-r border-accent/10"
          style={{ transform: curtainLeftTransform }}
        >
          <div 
            className="absolute top-0 right-0 w-12 h-full bg-accent/80"
            style={{ 
              backgroundImage: customFringe ? `url(${customFringe})` : undefined,
              backgroundSize: 'cover',
              backgroundPosition: 'center right',
              clipPath: 'polygon(80% 0%, 100% 0%, 100% 100%, 0% 100%)'
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent opacity-80" />
        </div>

        {/* Right Curtain */}
        <div 
          className="absolute top-0 right-0 w-1/2 h-full bg-primary curtain-right shadow-[-20px_0_50px_rgba(0,0,0,0.8)] transition-transform duration-75 ease-out border-l border-accent/10"
          style={{ transform: curtainRightTransform }}
        >
          <div 
            className="absolute top-0 left-0 w-12 h-full bg-accent/80"
            style={{ 
              backgroundImage: customFringe ? `url(${customFringe})` : undefined,
              backgroundSize: 'cover',
              backgroundPosition: 'center left',
              clipPath: 'polygon(0% 0%, 20% 0%, 100% 100%, 0% 100%)'
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-l from-black/60 via-transparent to-transparent opacity-80" />
        </div>
      </div>

      {/* Main Greeting */}
      <section className="sticky top-0 h-svh w-full flex flex-col items-center justify-center overflow-hidden">
        {/* Lanterns Layer */}
        <div className="absolute inset-0 pointer-events-none z-0">
          {/* Left Side Lanterns (3) */}
          <div className="absolute left-[10%] top-[15%] pointer-events-auto"><RealisticLantern size={120} delay="0s" /></div>
          <div className="absolute left-[5%] top-[50%] pointer-events-auto"><RealisticLantern size={80} delay="1s" /></div>
          <div className="absolute left-[15%] bottom-[15%] pointer-events-auto"><RealisticLantern size={150} delay="2s" /></div>

          {/* Right Side Lanterns (4) */}
          <div className="absolute right-[10%] top-[20%] pointer-events-auto"><RealisticLantern size={100} delay="0.5s" /></div>
          <div className="absolute right-[5%] top-[40%] pointer-events-auto"><RealisticLantern size={70} delay="1.5s" /></div>
          <div className="absolute right-[18%] top-[60%] pointer-events-auto"><RealisticLantern size={130} delay="2.5s" /></div>
          <div className="absolute right-[8%] bottom-[10%] pointer-events-auto"><RealisticLantern size={90} delay="3s" /></div>
        </div>

        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 text-accent animate-float"><Sparkles className="w-12 h-12" /></div>
          <div className="absolute bottom-1/4 right-1/4 text-accent animate-float" style={{ animationDelay: '2s' }}><Sparkles className="w-10 h-10" /></div>
          <div className="absolute inset-0 fringe-pattern opacity-30" />
        </div>

        <div className={cn(
          "z-10 text-center px-4 max-w-5xl transition-all duration-1000 ease-out transform",
          showGreeting ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        )}>
          <h1 className="text-7xl md:text-[10rem] font-headline text-accent animate-glow mb-8 leading-none tracking-tighter">
            Eid Mubarak
          </h1>
          <p className="text-xl md:text-3xl font-serif italic text-muted-foreground/90 max-w-3xl mx-auto leading-relaxed font-light">
            Wishing you a season of light, a home filled with laughter, and a heart brimming with peace.
          </p>
        </div>

        {/* Scroll Prompt */}
        <div className={`absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 transition-opacity duration-500 ${scrollProgress > 0.05 ? 'opacity-0' : 'opacity-100'}`}>
          <div className="w-8 h-12 border-2 border-accent/30 rounded-full flex justify-center p-2">
            <div className="w-1.5 h-3 bg-accent/60 rounded-full animate-bounce" />
          </div>
          <span className="text-[10px] text-accent/50 uppercase tracking-[0.5em] font-bold">Slide to Open</span>
        </div>
      </section>

      {/* Customization Tool */}
      <button 
        onClick={() => setShowGenerator(!showGenerator)}
        className="fixed bottom-8 right-8 z-50 p-5 bg-accent text-accent-foreground rounded-full shadow-[0_10px_30px_rgba(255,255,200,0.2)] hover:scale-110 active:scale-95 transition-all flex items-center gap-3 font-bold text-xs uppercase tracking-widest border-2 border-accent-foreground/10"
      >
        <Sparkles className="h-5 w-5" />
        Fringe
      </button>

      {showGenerator && (
        <FringeGenerator 
          onPatternGenerated={(uri) => {
            setCustomFringe(uri)
            setShowGenerator(false)
          }} 
          onClose={() => setShowGenerator(false)} 
        />
      )}
    </div>
  )
}
