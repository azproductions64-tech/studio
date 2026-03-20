
"use client"

import React from 'react'

export function GameSection() {
  return (
    <section className="relative min-h-screen w-full bg-background overflow-hidden z-40">
      {/* 
        Integrating the custom game located in public/game.
        We use an iframe to ensure the game remains isolated and covers the full screen.
      */}
      <iframe 
        src="/game/index.html" 
        className="w-full h-screen border-none"
        title="Eidi Run Game"
        allow="autoplay; fullscreen"
      />
    </section>
  )
}
