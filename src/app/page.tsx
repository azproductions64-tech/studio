"use client"

import { useEffect, useState } from 'react'
import { CurtainScene } from '@/components/CurtainScene'
import { GameSection } from '@/components/GameSection'
import { PersistentMoon } from '@/components/PersistentMoon'

export default function Home() {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const viewportHeight = window.innerHeight
      // 1000vh is for the CurtainScene reveal
      // The GameSection follows after
      const revealHeight = viewportHeight * 10 
      const progress = scrollY / revealHeight
      setScrollProgress(progress)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll() // Initial calculation
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <main className="min-h-screen">
      {/* Persistent Moon stays fixed in the background across all sections */}
      <PersistentMoon scrollProgress={scrollProgress} />
      
      {/* The Scroll-Reveal Curtain Experience */}
      <CurtainScene scrollProgress={scrollProgress} />

      {/* The Game Section (Completely separate, full screen) */}
      <GameSection />
    </main>
  )
}
