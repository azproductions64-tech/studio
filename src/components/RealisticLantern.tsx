"use client"

import React, { useState } from 'react'
import { cn } from '@/lib/utils'

interface RealisticLanternProps {
  size?: number;
  className?: string;
  delay?: string;
}

export function RealisticLantern({ size = 100, className, delay = "0s" }: RealisticLanternProps) {
  const [isLit, setIsLit] = useState(false)

  // Dark yellow color for the glow
  const darkYellow = "200, 180, 0"

  return (
    <div 
      className={cn(
        "relative cursor-pointer transition-all duration-700 ease-in-out animate-float", 
        isLit && "lantern-on",
        className
      )}
      style={{ 
        width: size, 
        height: size * 1.6,
        animationDelay: delay 
      }}
      onClick={(e) => {
        e.stopPropagation() // Prevent triggering curtain scroll if clicked
        setIsLit(!isLit)
      }}
    >
      <svg viewBox="0 0 100 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs>
          <linearGradient id="metalGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1a1a1a" />
            <stop offset="50%" stopColor="#4d4d4d" />
            <stop offset="100%" stopColor="#1a1a1a" />
          </linearGradient>
          <radialGradient id="innerGlow" cx="50%" cy="60%" r="50%">
            <stop offset="0%" stopColor={`rgba(${darkYellow}, 0.8)`} />
            <stop offset="100%" stopColor={`rgba(${darkYellow}, 0)`} />
          </radialGradient>
        </defs>

        {/* Hanging Ring */}
        <circle cx="50" cy="12" r="8" stroke="url(#metalGradient)" strokeWidth="3" />
        
        {/* Top Cap */}
        <path d="M30 25H70L85 45H15L30 25Z" fill="url(#metalGradient)" />
        <path d="M40 18H60L65 25H35L40 18Z" fill="#111" />

        {/* Main Body Frame */}
        <path d="M15 45H85V125H15V45Z" stroke="url(#metalGradient)" strokeWidth="4" />
        <path d="M50 45V125" stroke="url(#metalGradient)" strokeWidth="2" opacity="0.5" />
        
        {/* Glass Panels */}
        <rect x="20" y="50" width="60" height="70" fill={isLit ? "url(#innerGlow)" : "rgba(255,255,255,0.05)"} rx="2" className="transition-all duration-1000" />
        
        {/* Intricate Geometric Pattern */}
        <path d="M20 70H80M20 95H80M40 50V120M60 50V120" stroke="rgba(200, 180, 0, 0.15)" strokeWidth="0.5" />
        
        {/* The Candle/Light Source */}
        {isLit && (
          <g className="animate-pulse">
            <path d="M45 105 Q50 85 55 105 Z" fill="#CCAC00" />
            <circle cx="50" cy="100" r="12" fill="white" opacity="0.2" />
          </g>
        )}

        {/* Corner Supports */}
        <path d="M15 45L8 35" stroke="url(#metalGradient)" strokeWidth="2" />
        <path d="M85 45L92 35" stroke="url(#metalGradient)" strokeWidth="2" />

        {/* Base */}
        <path d="M10 125H90L80 145H20L10 125Z" fill="url(#metalGradient)" />
        <path d="M25 145H75V155H25V145Z" fill="#000" />
      </svg>
    </div>
  )
}
