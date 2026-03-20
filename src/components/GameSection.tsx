"use client"

import React from 'react'
import { EidiRunner } from './EidiRunner'

export function GameSection() {
  return (
    <section className="relative min-h-screen w-full bg-background flex flex-col items-center justify-center py-20 px-4 overflow-hidden z-40">
      <div className="w-full max-w-5xl mx-auto">
        <EidiRunner />
      </div>
    </section>
  )
}
