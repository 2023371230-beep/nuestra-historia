'use client'

import { useEffect, useState } from 'react'
import type { ChapterId } from '@/types'

const CHAPTER_IDS: ChapterId[] = ['inicio', 'viajes', 'momentos', 'final']

export function useActiveChapter() {
  const [active, setActive] = useState<ChapterId>('inicio')

  useEffect(() => {
    const observers: IntersectionObserver[] = []

    CHAPTER_IDS.forEach((id) => {
      const el = document.getElementById(`chapter-${id}`)
      if (!el) return

      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id)
        },
        { rootMargin: '-40% 0px -40% 0px', threshold: 0 }
      )
      obs.observe(el)
      observers.push(obs)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  return active
}
