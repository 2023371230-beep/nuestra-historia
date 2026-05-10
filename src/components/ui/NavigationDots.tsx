'use client'

import { motion } from 'framer-motion'
import type { ChapterId } from '@/types'

interface Nav {
  id: ChapterId
  label: string
}

const NAV: Nav[] = [
  { id: 'inicio', label: 'El inicio' },
  { id: 'viajes', label: 'Nuestros viajes' },
  { id: 'momentos', label: 'Momentos' },
  { id: 'final', label: 'Y aquí seguimos' },
]

interface NavigationDotsProps {
  active: ChapterId
  dark?: boolean
}

export default function NavigationDots({ active, dark = false }: NavigationDotsProps) {
  const baseColor = dark ? 'rgba(237,229,213,0.35)' : 'rgba(44,26,14,0.25)'
  const activeColor = dark ? '#EDE5D5' : '#2C1A0E'

  const handleClick = (id: ChapterId) => {
    const el = document.getElementById(`chapter-${id}`)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <motion.nav
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="fixed right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-3 items-end"
      aria-label="Capítulos"
    >
      {NAV.map(({ id, label }) => {
        const isActive = active === id
        return (
          <button
            key={id}
            onClick={() => handleClick(id)}
            title={label}
            className="flex items-center gap-2 group"
            aria-label={label}
            aria-current={isActive ? 'true' : undefined}
          >
            <span
              className="text-right text-xs transition-all duration-300"
              style={{
                fontFamily: 'var(--font-cormorant), serif',
                fontStyle: 'italic',
                fontSize: '0.68rem',
                letterSpacing: '0.08em',
                color: isActive ? activeColor : baseColor,
                maxWidth: isActive ? '100px' : '0px',
                overflow: 'hidden',
                whiteSpace: 'nowrap',
                transition: 'max-width 0.3s ease, color 0.3s ease',
              }}
            >
              {label}
            </span>
            <motion.span
              animate={{
                width: isActive ? 20 : 6,
                height: isActive ? 6 : 6,
                backgroundColor: isActive ? activeColor : baseColor,
              }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              style={{
                borderRadius: '3px',
                display: 'block',
                flexShrink: 0,
              }}
            />
          </button>
        )
      })}
    </motion.nav>
  )
}
