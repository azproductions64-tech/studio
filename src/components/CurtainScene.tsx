"use client"

import React, { useEffect, useState, useRef } from 'react'
import { RealisticLantern } from './RealisticLantern'
import { EidiRunner } from './EidiRunner'
import { cn } from '@/lib/utils'

export function CurtainScene() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return
      const scrollY = window.scrollY
      const viewportHeight = window.innerHeight
      // Large scroll area to accommodate distinct phases
      const totalScrollHeight = viewportHeight * 10 
      const progress = Math.min(scrollY / (totalScrollHeight - viewportHeight), 1)
      setScrollProgress(progress)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => handleScroll()
  }, [])

  // Phase 1: 0 to 0.15 scroll - Lanterns go up
  const lanternPhaseProgress = Math.min(scrollProgress / 0.15, 1)
  const lanternY = lanternPhaseProgress * -1200

  // Phase 2: 0.15 to 0.4 scroll - Curtains open & Date fades
  const curtainPhaseProgress = scrollProgress < 0.15 ? 0 : Math.min((scrollProgress - 0.15) / 0.25, 1)
  const dateOpacity = Math.max(1 - curtainPhaseProgress * 2, 0)
  
  // Curtain transforms with flare (A-shape)
  const curtainLeftTransform = `translateX(calc(-${curtainPhaseProgress * 120}% - 25px))`
  const curtainRightTransform = `translateX(calc(${curtainPhaseProgress * 120}% + 25px))`

  // Phase 3: 0.4 to 0.65 - Moon Lift
  const moonLiftProgress = scrollProgress < 0.4 ? 0 : Math.min((scrollProgress - 0.4) / 0.25, 1)
  const moonTransform = `translateY(${moonLiftProgress * -300}px) rotate(-30deg)`

  // Phase 4: 0.65 to 0.8 - Headline appears AFTER moon is lifted
  const headlineProgress = scrollProgress < 0.65 ? 0 : Math.min((scrollProgress - 0.65) / 0.15, 1)
  const showEidMubarak = headlineProgress > 0.5
  
  // Phase 5: 0.8 to 0.9 - Punchline appears
  const punchlineProgress = scrollProgress < 0.8 ? 0 : Math.min((scrollProgress - 0.8) / 0.1, 1)
  const showPunchline = punchlineProgress > 0.5

  // Phase 6: 0.9 to 1.0 - Game Section appears
  const showGame = scrollProgress > 0.9

  return (
    <div ref={containerRef} className="relative w-full h-[1000vh] bg-background">
      {/* Background Layer (Moon) - Always visible and persistent */}
      <div className="fixed inset-0 z-10 pointer-events-none overflow-hidden flex flex-col items-center justify-center">
        <div className="flex flex-col items-center justify-center h-full">
             <div 
               className="relative animate-moon mt-[100px] transition-transform duration-75 ease-out" 
               style={{ transform: moonTransform }}
             >
                <svg width="120" height="120" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-[0_0_20px_rgba(255,255,200,0.4)]">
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
          </div>
      </div>

      {/* Date Reveal Layer - Linked to curtain state */}
      <div className="fixed inset-0 z-15 pointer-events-none flex items-center justify-center">
        <div 
          className="text-center mt-[400px] transition-opacity duration-300" 
          style={{ opacity: dateOpacity }}
        >
          <p className="text-accent/30 font-serif italic text-sm tracking-[0.5em] mb-4 uppercase">Coming Together</p>
          <h2 className="text-[36px] font-serif text-accent tracking-widest drop-shadow-2xl">
            21 . 03 . 2026
          </h2>
        </div>
      </div>

      {/* Curtain Layer */}
      <div className="fixed inset-0 z-20 pointer-events-none overflow-hidden">
        {/* Left Curtain */}
        <div 
          className="absolute top-0 left-0 w-1/2 h-full bg-primary curtain-left shadow-[20px_0_50px_rgba(0,0,0,0.8)] transition-transform duration-75 ease-out border-r border-accent/10 pointer-events-auto"
          style={{ transform: curtainLeftTransform }}
        >
          <div className="absolute inset-0 curtain-creases opacity-80" />
          <div className="absolute top-0 right-0 w-1 h-full bg-accent/30 z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent opacity-80" />
          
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
          <div className="absolute inset-0 curtain-creases opacity-80" />
          <div className="absolute top-0 left-0 w-1 h-full bg-accent/30 z-10" />
          <div className="absolute inset-0 bg-gradient-to-l from-black/40 via-transparent to-transparent opacity-80" />

          <div className="z-20 relative h-full w-full" style={{ transform: `translateY(${lanternY}px)`, transition: 'transform 0.1s ease-out' }}>
            <div className="absolute right-[10%] top-0"><RealisticLantern size={100} /></div>
            <div className="absolute right-[25%] top-0"><RealisticLantern size={70} topOffset={150} /></div>
            <div className="absolute right-[40%] top-0"><RealisticLantern size={130} topOffset={300} /></div>
            <div className="absolute right-[15%] top-0"><RealisticLantern size={90} topOffset={450} /></div>
          </div>
        </div>
      </div>

      {/* Foreground Greeting Layer (Text) */}
      <section className="fixed inset-0 z-30 flex flex-col items-center justify-center pointer-events-none">
        <div className="text-center px-4 max-w-5xl">
          <h1 className={cn(
            "text-7xl md:text-[10rem] font-headline text-accent animate-glow leading-none tracking-tighter transition-all duration-1000 ease-out transform",
            showEidMubarak ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
          )}>
            Eid Mubarak
          </h1>
          
          <p className={cn(
            "text-xl md:text-3xl font-serif italic text-muted-foreground/90 max-w-3xl mx-auto leading-relaxed font-light mt-12 transition-all duration-1000 ease-out transform",
            showPunchline ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          )}>
            Wishing you a season of light, a home filled with laughter, and a heart brimming with peace.
          </p>
        </div>

        {/* Game Reveal Section */}
        <div className={cn(
          "absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl p-8 transition-all duration-1000 ease-out pointer-events-auto",
          showGame ? "translate-y-0 opacity-100" : "translate-y-[100%] opacity-0"
        )}>
          <EidiRunner />
        </div>

        {/* Scroll Prompt */}
        <div className={cn(
          "absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 transition-opacity duration-500",
          scrollProgress > 0.05 ? 'opacity-0' : 'opacity-100'
        )}>
          <div className="w-8 h-12 border-2 border-accent/30 rounded-full flex justify-center p-2">
            <div className="w-1.5 h-3 bg-accent/60 rounded-full animate-bounce" />
          </div>
          <span className="text-[10px] text-accent/50 uppercase tracking-[0.5em] font-bold">Scroll to Reveal</span>
        </div>
      </section>
    </div>
  )
}
