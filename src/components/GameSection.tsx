"use client"

import React from 'react'
import { EidiRunner } from './EidiRunner'

export function GameSection() {
  return (
    <section className="relative min-h-screen w-full bg-background overflow-hidden z-40">
      <EidiRunner />
    </section>
  )
}
