'use client'

import { motion } from 'framer-motion'
import { fadeUp, staggerContainer } from '@/lib/variants'

interface ChapterTitleProps {
  number: string
  title: string
  dark?: boolean
}

export default function ChapterTitle({ number, title, dark = false }: ChapterTitleProps) {
  const textColor = dark ? '#EDE5D5' : '#2C1A0E'
  const mutedColor = dark ? 'rgba(237,229,213,0.45)' : 'rgba(44,26,14,0.35)'
  const lineColor = dark ? 'rgba(237,229,213,0.2)' : 'rgba(44,26,14,0.15)'

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      className="flex flex-col items-center text-center gap-4 py-4"
    >
      <motion.span
        variants={fadeUp}
        style={{
          fontFamily: 'var(--font-cormorant), Georgia, serif',
          fontSize: '0.72rem',
          letterSpacing: '0.28em',
          textTransform: 'uppercase',
          color: mutedColor,
          fontStyle: 'italic',
        }}
      >
        {number}
      </motion.span>

      <motion.div variants={fadeUp} className="flex items-center gap-4">
        <div style={{ width: '40px', height: '1px', background: lineColor }} />
        <h2
          style={{
            fontFamily: 'var(--font-playfair), Georgia, serif',
            fontSize: 'clamp(1.5rem, 3.5vw, 2.4rem)',
            fontWeight: 400,
            fontStyle: 'italic',
            color: textColor,
            letterSpacing: '0.02em',
          }}
        >
          {title}
        </h2>
        <div style={{ width: '40px', height: '1px', background: lineColor }} />
      </motion.div>
    </motion.div>
  )
}
