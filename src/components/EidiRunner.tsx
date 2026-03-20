"use client"

import React, { useState, useEffect, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Heart, Trophy, RefreshCcw, Coins, Play, Pause, Gamepad2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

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

type GameStatus = 'idle' | 'playing' | 'paused' | 'gameover'

export function EidiRunner() {
  const [lane, setLane] = useState(0)
  const [items, setItems] = useState<GameItem[]>([])
  const [score, setScore] = useState(0)
  const [status, setStatus] = useState<GameStatus>('idle')
  const gameLoopRef = useRef<number>(null)
  const lastSpawnRef = useRef<number>(0)

  const startGame = () => {
    setScore(0)
    setItems([])
    setStatus('playing')
    setLane(0)
    lastSpawnRef.current = performance.now()
  }

  const togglePause = () => {
    if (status === 'playing') setStatus('paused')
    else if (status === 'paused') setStatus('playing')
  }

  const resetGame = () => {
    setStatus('idle')
    setScore(0)
    setItems([])
  }

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (status !== 'playing') return
    if (e.key === 'ArrowLeft') setLane(prev => Math.max(-1, prev - 1))
    if (e.key === 'ArrowRight') setLane(prev => Math.min(1, prev + 1))
    if (e.key.toLowerCase() === 'p') togglePause()
  }, [status])

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  const gameLoop = useCallback((timestamp: number) => {
    if (status !== 'playing') return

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
        if (item.z > 85 && item.z < 95 && item.lane === lane) {
          if (item.type === 'eidi') {
            setScore(s => s + 10)
            return false 
          } else {
            setStatus('gameover')
            return true
          }
        }
        return item.z < 110
      })
    })

    gameLoopRef.current = requestAnimationFrame(gameLoop)
  }, [status, lane])

  useEffect(() => {
    if (status === 'playing') {
      gameLoopRef.current = requestAnimationFrame(gameLoop)
    }
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current)
    }
  }, [status, gameLoop])

  return (
    <div className="relative w-full h-[650px] bg-secondary/10 rounded-[2rem] overflow-hidden border border-accent/20 backdrop-blur-md shadow-2xl flex flex-col">
      {/* Game Header / Branding */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-6 px-8 py-3 bg-background/40 backdrop-blur-xl rounded-full border border-accent/10 shadow-lg">
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-accent" />
          <span className="font-headline text-2xl text-accent tabular-nums">Score: {score}</span>
        </div>
        
        {status === 'playing' || status === 'paused' ? (
          <div className="flex items-center gap-2 border-l border-accent/20 pl-6">
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-8 w-8 hover:bg-accent/20 text-accent"
              onClick={togglePause}
            >
              {status === 'paused' ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-8 w-8 hover:bg-destructive/20 text-destructive"
              onClick={resetGame}
            >
              <RefreshCcw className="h-4 w-4" />
            </Button>
          </div>
        ) : null}
      </div>

      {/* 3D Track Environment */}
      <div className="relative flex-1 perspective-[1000px] flex justify-center items-end pb-32">
        <div 
          className="relative w-[600px] h-[800px] origin-bottom transform rotateX(60deg) bg-gradient-to-t from-primary/30 to-transparent"
          style={{ transform: 'rotateX(45deg)' }}
        >
          {/* Lane Dividers */}
          <div className="absolute inset-0 flex justify-between px-[33%] pointer-events-none">
            <div className="w-1 h-full bg-accent/5 dashed" />
            <div className="w-1 h-full bg-accent/5 dashed" />
          </div>

          {/* Interactive Lane Clickers */}
          {status === 'playing' && (
            <div className="absolute inset-0 flex z-50">
              <div className="flex-1 cursor-pointer" onClick={() => setLane(-1)} />
              <div className="flex-1 cursor-pointer" onClick={() => setLane(0)} />
              <div className="flex-1 cursor-pointer" onClick={() => setLane(1)} />
            </div>
          )}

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

      {/* Player Character */}
      <div 
        className="absolute bottom-24 left-1/2 transition-all duration-300 ease-out z-40"
        style={{ 
          transform: `translateX(calc(-50% + ${lane * 100}px))`,
          opacity: status === 'idle' ? 0 : 1
        }}
      >
        <div className={cn(
          "relative w-16 h-24 transition-transform duration-300",
          lane !== 0 && (lane > 0 ? "rotate-12" : "-rotate-12")
        )}>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-10 bg-[#FFDAB9] rounded-full shadow-lg border-2 border-black/5" />
          <div className="absolute top-8 left-1/2 -translate-x-1/2 w-12 h-14 bg-accent rounded-b-xl shadow-xl border-x-2 border-accent-foreground/10" />
          <div className="absolute top-20 left-1/4 w-4 h-6 bg-primary rounded-b-md animate-pulse" />
          <div className="absolute top-20 right-1/4 w-4 h-6 bg-primary rounded-b-md animate-pulse delay-75" />
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-12 h-4 bg-black/30 rounded-full blur-md" />
        </div>
      </div>

      {/* Overlays */}
      <AnimatePresence>
        {status === 'idle' && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-[60] flex items-center justify-center bg-background/90 backdrop-blur-2xl"
          >
            <div className="text-center p-12 max-w-lg space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-accent/10 border border-accent/20 rounded-full text-accent text-xs font-bold uppercase tracking-widest">
                  <Gamepad2 className="w-4 h-4" />
                  Mini Game
                </div>
                <h3 className="text-6xl font-headline text-accent">Eidi Run</h3>
                <p className="text-muted-foreground text-lg leading-relaxed italic">
                  Run through the festive streets, collect as many Eidi envelopes as you can, and dodge the barriers! 
                </p>
              </div>
              
              <button 
                onClick={startGame}
                className="group relative inline-flex items-center gap-4 px-12 py-5 bg-black text-white rounded-full font-bold text-xl hover:scale-105 transition-all shadow-2xl active:scale-95"
              >
                <Play className="w-6 h-6 fill-white" />
                START GAME
              </button>
              
              <div className="pt-4 flex flex-col items-center gap-2">
                <p className="text-[10px] text-accent/40 uppercase tracking-[0.4em] font-bold">Controls</p>
                <div className="flex gap-4 text-xs text-muted-foreground/60">
                  <span className="flex items-center gap-1"><kbd className="bg-secondary px-2 py-1 rounded">←</kbd> <kbd className="bg-secondary px-2 py-1 rounded">→</kbd> Move</span>
                  <span className="flex items-center gap-1"><kbd className="bg-secondary px-2 py-1 rounded">P</kbd> Pause</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {status === 'paused' && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-[60] flex items-center justify-center bg-background/60 backdrop-blur-md"
          >
            <div className="text-center space-y-6">
              <h4 className="text-4xl font-headline text-accent">Game Paused</h4>
              <div className="flex gap-4">
                <Button onClick={togglePause} className="bg-accent text-accent-foreground px-8 py-6 rounded-full font-bold text-lg">
                  Resume
                </Button>
                <Button onClick={resetGame} variant="outline" className="border-accent/30 px-8 py-6 rounded-full font-bold text-lg">
                  Quit
                </Button>
              </div>
            </div>
          </motion.div>
        )}

        {status === 'gameover' && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-[60] flex items-center justify-center bg-destructive/10 backdrop-blur-xl"
          >
            <div className="text-center p-12 bg-background/80 rounded-[3rem] border border-destructive/20 shadow-2xl space-y-8">
              <div className="space-y-2">
                <h3 className="text-5xl font-headline text-destructive">Bummer!</h3>
                <p className="text-muted-foreground text-xl">You gathered a total of</p>
                <div className="text-6xl font-headline text-accent py-4">{score} Eidi</div>
              </div>
              
              <div className="flex flex-col gap-4">
                <button 
                  onClick={startGame}
                  className="group relative inline-flex items-center justify-center gap-3 px-10 py-5 bg-black text-white rounded-full font-bold text-lg hover:scale-105 transition-all shadow-xl"
                >
                  <RefreshCcw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
                  TRY AGAIN
                </button>
                <Button variant="ghost" onClick={resetGame} className="text-muted-foreground hover:text-accent">
                  Back to Menu
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
