"use client"

import React, { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Heart, Trophy, RefreshCcw, Coins } from 'lucide-react'

// Game Constants
const LANES = [-1, 0, 1] // Left, Middle, Right
const SPAWN_INTERVAL = 1200
const GAME_SPEED = 5 // Base speed of items moving towards the player

interface GameItem {
  id: number
  lane: number
  type: 'eidi' | 'obstacle'
  z: number // 0 (horizon) to 100 (player)
}

export function EidiRunner() {
  const [lane, setLane] = useState(0)
  const [items, setItems] = useState<GameItem[]>([])
  const [score, setScore] = useState(0)
  const [isGameOver, setIsGameOver] = useState(false)
  const [gameActive, setGameActive] = useState(false)
  const gameLoopRef = useRef<number>(null)
  const lastSpawnRef = useRef<number>(0)

  const startGame = () => {
    setScore(0)
    setItems([])
    setIsGameOver(false)
    setGameActive(true)
    setLane(0)
  }

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') setLane(prev => Math.max(-1, prev - 1))
    if (e.key === 'ArrowRight') setLane(prev => Math.min(1, prev + 1))
  }, [])

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  const gameLoop = useCallback((timestamp: number) => {
    if (!gameActive || isGameOver) return

    // Spawn items
    if (timestamp - lastSpawnRef.current > SPAWN_INTERVAL) {
      const newItem: GameItem = {
        id: Date.now(),
        lane: LANES[Math.floor(Math.random() * LANES.length)],
        type: Math.random() > 0.7 ? 'obstacle' : 'eidi',
        z: 0
      }
      setItems(prev => [...prev, newItem])
      lastSpawnRef.current = timestamp
    }

    // Move items and check collisions
    setItems(prev => {
      const updated = prev.map(item => ({ ...item, z: item.z + GAME_SPEED }))
      
      // Filter out passed items and check collisions
      return updated.filter(item => {
        // Collision detection (roughly when z is between 85 and 95)
        if (item.z > 85 && item.z < 95 && item.lane === lane) {
          if (item.type === 'eidi') {
            setScore(s => s + 10)
            return false // Remove collected item
          } else {
            setIsGameOver(true)
            setGameActive(false)
            return true
          }
        }
        return item.z < 110 // Keep items until they pass the player
      })
    })

    gameLoopRef.current = requestAnimationFrame(gameLoop)
  }, [gameActive, isGameOver, lane])

  useEffect(() => {
    if (gameActive) {
      gameLoopRef.current = requestAnimationFrame(gameLoop)
    }
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current)
    }
  }, [gameActive, gameLoop])

  return (
    <div className="relative w-full h-[600px] bg-secondary/20 rounded-3xl overflow-hidden border border-accent/20 backdrop-blur-sm group select-none">
      {/* 3D Track Environment */}
      <div className="absolute inset-0 perspective-[1000px] flex justify-center items-end pb-20">
        <div 
          className="relative w-[600px] h-[800px] origin-bottom transform rotateX(60deg) bg-gradient-to-t from-primary/40 to-transparent"
          style={{ transform: 'rotateX(45deg)' }}
        >
          {/* Lane Dividers */}
          <div className="absolute inset-0 flex justify-between px-[33%] pointer-events-none">
            <div className="w-1 h-full bg-accent/10 dashed" />
            <div className="w-1 h-full bg-accent/10 dashed" />
          </div>

          {/* Interactive Lane Clickers */}
          <div className="absolute inset-0 flex z-50">
            <div className="flex-1 cursor-pointer" onClick={() => setLane(-1)} />
            <div className="flex-1 cursor-pointer" onClick={() => setLane(0)} />
            <div className="flex-1 cursor-pointer" onClick={() => setLane(1)} />
          </div>

          {/* Render Items */}
          {items.map(item => (
            <div
              key={item.id}
              className="absolute transition-all duration-75"
              style={{
                left: `${50 + item.lane * 33}%`,
                bottom: `${item.z}%`,
                transform: `translate(-50%, 50%) scale(${0.2 + (item.z / 100) * 0.8})`,
                opacity: Math.min(item.z / 20, 1)
              }}
            >
              {item.type === 'eidi' ? (
                <div className="w-12 h-16 bg-red-600 rounded-sm border-2 border-yellow-400 flex flex-col items-center justify-center shadow-xl animate-bounce">
                  <div className="text-[10px] font-bold text-yellow-400 mb-1">EIDI</div>
                  <Coins className="w-6 h-6 text-yellow-400" />
                </div>
              ) : (
                <div className="w-24 h-12 bg-accent/80 rounded-lg shadow-2xl flex items-center justify-center border-t-4 border-accent">
                   <div className="w-full h-1 bg-black/20" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Player Character (3D-ish CSS) */}
      <div 
        className="absolute bottom-16 left-1/2 transition-all duration-300 ease-out z-40"
        style={{ 
          transform: `translateX(calc(-50% + ${lane * 100}px))`,
        }}
      >
        <div className={cn(
          "relative w-16 h-24 transition-transform duration-300",
          lane !== 0 && (lane > 0 ? "rotate-12" : "-rotate-12")
        )}>
          {/* 3D Character Head */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-10 bg-[#FFDAB9] rounded-full shadow-lg border-2 border-black/5" />
          {/* Body */}
          <div className="absolute top-8 left-1/2 -translate-x-1/2 w-12 h-14 bg-accent rounded-b-xl shadow-xl border-x-2 border-accent-foreground/10" />
          {/* Legs */}
          <div className="absolute top-20 left-1/4 w-4 h-6 bg-primary rounded-b-md animate-pulse" />
          <div className="absolute top-20 right-1/4 w-4 h-6 bg-primary rounded-b-md animate-pulse delay-75" />
          
          {/* Shadow */}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-12 h-4 bg-black/30 rounded-full blur-md" />
        </div>
      </div>

      {/* HUD */}
      <div className="absolute top-6 left-6 z-50 flex items-center gap-4 bg-background/60 backdrop-blur-md px-4 py-2 rounded-full border border-accent/20 shadow-xl">
        <Trophy className="w-5 h-5 text-accent animate-pulse" />
        <span className="font-headline text-2xl text-accent tabular-nums">Score: {score}</span>
      </div>

      {/* Start/Game Over Overlays */}
      {!gameActive && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-xl transition-all">
          <div className="text-center p-8 max-w-sm">
            {isGameOver ? (
              <>
                <h3 className="text-4xl font-headline text-accent mb-2">Game Over!</h3>
                <p className="text-muted-foreground mb-6">You collected <span className="text-accent font-bold">{score}</span> Eidi!</p>
              </>
            ) : (
              <>
                <h3 className="text-4xl font-headline text-accent mb-2">Eidi Dash</h3>
                <p className="text-muted-foreground mb-6 italic">Collect envelopes, dodge obstacles to gather your Eid treats!</p>
              </>
            )}
            
            <button 
              onClick={startGame}
              className="group relative inline-flex items-center gap-3 px-8 py-4 bg-accent text-accent-foreground rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-2xl"
            >
              {isGameOver ? <RefreshCcw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" /> : <Coins className="w-5 h-5" />}
              {isGameOver ? 'Try Again' : 'Collect Eidi'}
            </button>
            
            <p className="mt-6 text-[10px] text-muted-foreground uppercase tracking-[0.3em]">Use Arrow Keys to Move</p>
          </div>
        </div>
      )}
    </div>
  )
}
