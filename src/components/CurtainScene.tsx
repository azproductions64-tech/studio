"use client"

import React, { useEffect, useState, useRef } from 'react'
import { Sparkles } from 'lucide-react'
import { RealisticLantern } from './RealisticLantern'
import { cn } from '@/lib/utils'

export function CurtainScene() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return
      const scrollY = window.scrollY
      const viewportHeight = window.innerHeight
      const totalScrollHeight = viewportHeight * 3 // Extended height for two phases
      const progress = Math.min(scrollY / totalScrollHeight, 1)
      setScrollProgress(progress)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Phase 1: 0 to 0.4 scroll - Lanterns go up
  const lanternPhaseProgress = Math.min(scrollProgress / 0.4, 1)
  const lanternY = lanternPhaseProgress * -1200 // Move up high enough to clear view

  // Phase 2: 0.4 to 1.0 scroll - Curtains open
  const curtainPhaseProgress = scrollProgress < 0.4 ? 0 : (scrollProgress - 0.4) / 0.6
  
  // Adjusted for 50px gap + flare
  const curtainLeftTransform = `translateX(calc(-${curtainPhaseProgress * 120}% - 25px))`
  const curtainRightTransform = `translateX(calc(${curtainPhaseProgress * 120}% + 25px))`
  
  const moonOpacity = 1 - curtainPhaseProgress * 2
  const showGreeting = curtainPhaseProgress > 0.95

  return (
    <div ref={containerRef} className="relative w-full h-[600vh] bg-background">
      {/* Curtain Layer */}
      <div className="fixed inset-0 z-40 pointer-events-none overflow-hidden">
        
        {/* Realistic Moon in the Gap */}
        <div 
          className="absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-500"
          style={{ opacity: Math.max(0, moonOpacity) }}
        >
          <div className="flex flex-col items-center gap-12">
             <div className="relative animate-moon" style={{ transform: 'rotate(-30deg)' }}>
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
          className="absolute top-0 left-0 w-1/2 h-full bg-primary curtain-left shadow-[20px_0_50px_rgba(0,0,0,0.8)] transition-transform duration-75 ease-out border-r border-accent/10 pointer-events-auto"
          style={{ transform: curtainLeftTransform }}
        >
          {/* Wave Creases */}
          <div className="absolute inset-0 curtain-creases opacity-80" />
          
          {/* Inner Slanted Border (Properly Wrapped) */}
          <div 
            className="absolute top-0 right-0 w-12 h-full bg-accent/80 z-10"
            style={{ clipPath: 'polygon(80% 0%, 100% 0%, 100% 100%, 0% 100%)' }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent opacity-80" />
          
          {/* Lanterns move up based on Phase 1 */}
          <div className="z-20 relative h-full w-full" style={{ transform: `translateY(${lanternY}px)`, transition: 'transform 0.1s ease-out' }}>
            <div className="absolute left-[15%] top-0"><RealisticLantern size={120} /></div>
            <div className="absolute left-[45%] top-0"><RealisticLantern size={80} /></div>
            <div className="absolute left-[30%] top-0"><RealisticLantern size={150} topOffset={200} /></div>
          </div>
        </div>

        {/* Right Curtain */}
        <div 
          className="absolute top-0 right-0 w-1/2 h-full bg-primary curtain-right shadow-[-20px_0_50px_rgba(0,0,0,0.8)] transition-transform duration-75 ease-out border-l border-accent/10 pointer-events-auto"
          style={{ transform: curtainRightTransform }}
        >
          {/* Wave Creases */}
          <div className="absolute inset-0 curtain-creases opacity-80" />

          {/* Inner Slanted Border (Properly Wrapped) */}
          <div 
            className="absolute top-0 left-0 w-12 h-full bg-accent/80 z-10"
            style={{ clipPath: 'polygon(0% 0%, 20% 0%, 100% 100%, 0% 100%)' }}
          />
          <div className="absolute inset-0 bg-gradient-to-l from-black/40 via-transparent to-transparent opacity-80" />

          {/* Lanterns move up based on Phase 1 */}
          <div className="z-20 relative h-full w-full" style={{ transform: `translateY(${lanternY}px)`, transition: 'transform 0.1s ease-out' }}>
            <div className="absolute right-[10%] top-0"><RealisticLantern size={100} /></div>
            <div className="absolute right-[25%] top-0"><RealisticLantern size={70} topOffset={150} /></div>
            <div className="absolute right-[40%] top-0"><RealisticLantern size={130} topOffset={300} /></div>
            <div className="absolute right-[15%] top-0"><RealisticLantern size={90} topOffset={450} /></div>
          </div>
        </div>
      </div>

      {/* Main Greeting */}
      <section className="sticky top-0 h-svh w-full flex flex-col items-center justify-center overflow-hidden">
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
          <span className="text-[10px] text-accent/50 uppercase tracking-[0.5em] font-bold">Scroll to Reveal</span>
        </div>
      </section>
    </div>
  )
}
