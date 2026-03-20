"use client"

import React, { useEffect, useState, useRef } from 'react'
import { FringeGenerator } from './FringeGenerator'
import { Sparkles, Moon } from 'lucide-react'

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
      const progress = Math.min(scrollY / viewportHeight, 1)
      setScrollProgress(progress)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Start with a small gap (2%) and expand
  const curtainLeftTransform = `translateX(-${scrollProgress * 105}%)`
  const curtainRightTransform = `translateX(${scrollProgress * 105}%)`
  const overlayOpacity = 1 - scrollProgress * 2.5

  return (
    <div ref={containerRef} className="relative w-full h-[250vh] bg-background">
      {/* Curtain Layer - Fixed until reveal completes */}
      <div className="fixed inset-0 z-40 pointer-events-none overflow-hidden">
        
        {/* The Moon revealed in the gap */}
        <div 
          className="absolute inset-0 flex items-center justify-center transition-opacity duration-300"
          style={{ opacity: Math.max(0, overlayOpacity) }}
        >
          <div className="relative flex flex-col items-center">
             <Moon className="w-24 h-24 text-accent fill-accent animate-moon mb-4" />
             <div className="text-center mt-32">
                <p className="text-accent/60 font-serif italic text-lg tracking-[0.4em] mb-2 uppercase">The Dawn Of</p>
                <h2 className="text-4xl md:text-7xl font-serif text-accent tracking-tighter drop-shadow-lg">
                  21 - 03 - 2026
                </h2>
             </div>
          </div>
        </div>

        {/* Left Curtain */}
        <div 
          className="absolute top-0 left-0 w-[51%] h-full bg-primary curtain-left shadow-[15px_0_40px_rgba(0,0,0,0.6)] transition-transform duration-75 ease-out border-r border-accent/20"
          style={{ transform: curtainLeftTransform }}
        >
          {/* Inner Edge Gold Accents */}
          <div 
            className="absolute top-0 right-0 w-6 h-full bg-accent/90"
            style={{ 
              backgroundImage: customFringe ? `url(${customFringe})` : undefined,
              backgroundSize: 'cover',
              backgroundPosition: 'center right',
              clipPath: 'polygon(70% 0%, 100% 0%, 100% 100%, 0% 100%)'
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent" />
        </div>

        {/* Right Curtain */}
        <div 
          className="absolute top-0 right-0 w-[51%] h-full bg-primary curtain-right shadow-[-15px_0_40px_rgba(0,0,0,0.6)] transition-transform duration-75 ease-out border-l border-accent/20"
          style={{ transform: curtainRightTransform }}
        >
          {/* Inner Edge Gold Accents */}
          <div 
            className="absolute top-0 left-0 w-6 h-full bg-accent/90"
            style={{ 
              backgroundImage: customFringe ? `url(${customFringe})` : undefined,
              backgroundSize: 'cover',
              backgroundPosition: 'center left',
              clipPath: 'polygon(0% 0%, 30% 0%, 100% 100%, 0% 100%)'
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-l from-black/40 via-transparent to-transparent" />
        </div>
      </div>

      {/* Hero Content - Behind curtains */}
      <section className="sticky top-0 h-svh w-full flex flex-col items-center justify-center overflow-hidden">
        {/* Subtile background patterns */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-10 left-10 text-accent animate-float"><Sparkles className="w-12 h-12" /></div>
          <div className="absolute bottom-20 right-20 text-accent animate-float" style={{ animationDelay: '1s' }}><Sparkles className="w-8 h-8" /></div>
          <div className="absolute inset-0 fringe-pattern opacity-50" />
        </div>

        <div className="z-10 text-center px-4 max-w-4xl">
          <h1 className="text-6xl md:text-9xl font-headline text-accent animate-glow mb-6 leading-tight">
            Eid Mubarak
          </h1>
          <p className="text-lg md:text-2xl font-serif italic text-muted-foreground/80 max-w-2xl mx-auto leading-relaxed">
            Wishing you a joyous celebration filled with love, prosperity, and the warmth of kinship. May your home be blessed today and always.
          </p>
        </div>

        {/* Scroll Indicator */}
        <div className={`absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-opacity duration-500 ${scrollProgress > 0.1 ? 'opacity-0' : 'opacity-100'}`}>
          <div className="w-6 h-10 border-2 border-accent/40 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-accent rounded-full animate-bounce" />
          </div>
          <span className="text-[10px] text-accent/60 uppercase tracking-widest font-bold">Scroll to Reveal</span>
        </div>
      </section>

      {/* Floating Action for GenAI Tool */}
      <button 
        onClick={() => setShowGenerator(!showGenerator)}
        className="fixed bottom-6 right-6 z-50 p-4 bg-accent text-accent-foreground rounded-full shadow-xl hover:scale-110 transition-transform flex items-center gap-2 font-bold text-xs uppercase tracking-tighter"
      >
        <Sparkles className="h-4 w-4" />
        Design Fringe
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

      {/* Bottom Content for extra scroll depth */}
      <section className="relative z-0 min-h-[50vh] w-full bg-secondary/30 flex items-center justify-center border-t border-accent/10">
        <div className="text-center p-12 space-y-8">
           <div className="flex justify-center gap-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-12 h-12 border border-accent/20 rounded-lg flex items-center justify-center text-accent/40">
                  <Sparkles className="w-6 h-6" />
                </div>
              ))}
           </div>
           <p className="text-sm font-serif italic text-muted-foreground tracking-widest uppercase">
             Eid Veil — Crafted for Festive Elegance
           </p>
        </div>
      </section>
    </div>
  )
}
