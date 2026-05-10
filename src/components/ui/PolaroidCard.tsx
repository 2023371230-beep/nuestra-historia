'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { scaleIn } from '@/lib/variants'

interface PolaroidCardProps {
  src: string
  alt: string
  rotation?: number
  caption?: string
  size?: 'sm' | 'md' | 'lg'
  delay?: number
}

const sizeMap = {
  sm: { card: '160px', img: '140px' },
  md: { card: '200px', img: '180px' },
  lg: { card: '240px', img: '218px' },
}

export default function PolaroidCard({
  src,
  alt,
  rotation = 0,
  caption,
  size = 'md',
  delay = 0,
}: PolaroidCardProps) {
  const { card, img } = sizeMap[size]

  return (
    <motion.div
      variants={scaleIn}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay }}
      whileHover={{ scale: 1.04, rotate: rotation > 0 ? rotation - 1 : rotation + 1, zIndex: 10 }}
      style={{ rotate: rotation, display: 'inline-block' }}
    >
      <div
        style={{
          width: card,
          padding: '10px 10px 32px',
          background: '#FAFAF8',
          boxShadow:
            '0 4px 18px rgba(44,26,14,0.14), 0 1px 4px rgba(44,26,14,0.08)',
          borderRadius: '2px',
        }}
      >
        {/* Photo area */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            paddingBottom: '100%',
            overflow: 'hidden',
            background: '#EDE5D5',
          }}
        >
          <Image
            src={src}
            alt={alt}
            fill
            className="object-cover"
            sizes={img}
          />
        </div>

        {/* Caption */}
        {caption && (
          <p
            style={{
              fontFamily: 'var(--font-cormorant), Georgia, serif',
              fontStyle: 'italic',
              fontSize: '0.75rem',
              color: 'rgba(44,26,14,0.5)',
              textAlign: 'center',
              marginTop: '8px',
              letterSpacing: '0.04em',
            }}
          >
            {caption}
          </p>
        )}
      </div>
    </motion.div>
  )
}
