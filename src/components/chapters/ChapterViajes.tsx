'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import ChapterTitle from '@/components/ui/ChapterTitle'
import { viajes } from '@/data/images'
import { fadeUp, scaleIn, staggerContainer } from '@/lib/variants'
import type { ChapterImage } from '@/types'

// Editorial layout: mix of full, half, and accent photos
const LAYOUT: Array<{ span: 1 | 2 | 3; aspect: string }> = [
  { span: 3, aspect: '16/7' },    // Hero full-width
  { span: 2, aspect: '4/3' },     // Left large
  { span: 1, aspect: '3/4' },     // Right portrait
  { span: 1, aspect: '1/1' },     // Small sq
  { span: 1, aspect: '1/1' },     // Small sq
  { span: 1, aspect: '3/4' },     // Portrait
  { span: 3, aspect: '21/9' },    // Panoramic
  { span: 1, aspect: '3/4' },
  { span: 2, aspect: '4/3' },
  { span: 2, aspect: '4/3' },
  { span: 1, aspect: '3/4' },
  { span: 3, aspect: '16/7' },
  { span: 1, aspect: '1/1' },
  { span: 1, aspect: '1/1' },
  { span: 1, aspect: '3/4' },
  { span: 3, aspect: '16/9' },
  { span: 2, aspect: '4/3' },
  { span: 1, aspect: '3/4' },
  { span: 1, aspect: '1/1' },
  { span: 2, aspect: '3/2' },
]

function EditorialPhoto({
  image,
  layout,
  index,
}: {
  image: ChapterImage
  layout: (typeof LAYOUT)[number]
  index: number
}) {
  return (
    <motion.div
      variants={scaleIn}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: (index % 4) * 0.08 }}
      style={{
        gridColumn: `span ${layout.span}`,
        position: 'relative',
        aspectRatio: layout.aspect,
        overflow: 'hidden',
        borderRadius: '3px',
      }}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        className="object-cover transition-transform duration-700 hover:scale-105"
        sizes={
          layout.span === 3
            ? '(max-width: 768px) 100vw, 90vw'
            : layout.span === 2
            ? '(max-width: 768px) 100vw, 60vw'
            : '(max-width: 768px) 50vw, 30vw'
        }
      />
      {/* Subtle inner shadow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          boxShadow: 'inset 0 0 0 1px rgba(44,26,14,0.06)',
          borderRadius: '3px',
          pointerEvents: 'none',
        }}
      />
    </motion.div>
  )
}

export default function ChapterViajes() {
  return (
    <section
      id="chapter-viajes"
      className="chapter-section"
      style={{
        background: 'linear-gradient(180deg, #EDE5D5 0%, #E8E0D0 60%, #EDE5D5 100%)',
        paddingTop: 'clamp(60px, 10vh, 100px)',
        paddingBottom: 'clamp(80px, 12vh, 120px)',
      }}
    >
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        <ChapterTitle number="II" title="Nuestros viajes" />

        {/* Intro line */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mt-4 mb-14"
          style={{
            fontFamily: 'var(--font-cormorant), serif',
            fontStyle: 'italic',
            fontSize: 'clamp(0.9rem, 1.8vw, 1.1rem)',
            color: 'rgba(44,26,14,0.5)',
            letterSpacing: '0.06em',
          }}
        >
          Cada lugar nos dejó algo
        </motion.p>

        {/* 3-column editorial grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 'clamp(6px, 1.2vw, 14px)',
          }}
        >
          {viajes.map((img, i) => (
            <EditorialPhoto
              key={img.src}
              image={img}
              layout={LAYOUT[i] ?? { span: 1, aspect: '1/1' }}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
