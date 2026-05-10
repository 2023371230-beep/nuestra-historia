'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import ChapterTitle from '@/components/ui/ChapterTitle'
import { momentos } from '@/data/images'
import { scaleIn, fadeUp } from '@/lib/variants'

// Random-feel rotations cycling through the array
const ROTATIONS = [-4, 2.5, -2, 3.5, -1.5, 3, -3, 1.8, -2.8, 2, -1, 3.8, -3.5, 1.5, -2.5, 4, -1.8, 2.8, -3.2, 1.2, -4.2, 2.2]

// Varied sizes cycling: lg, sm, md, lg, sm, ...
const SIZES: Array<'sm' | 'md' | 'lg'> = ['lg', 'sm', 'md', 'lg', 'sm', 'md', 'sm', 'lg', 'md', 'sm', 'lg', 'md', 'sm', 'lg', 'sm', 'md', 'lg', 'sm', 'md', 'sm', 'lg', 'md']

const SIZE_PX = { sm: 140, md: 172, lg: 208 }

export default function ChapterMomentos() {
  return (
    <section
      id="chapter-momentos"
      className="chapter-section texture-paper"
      style={{
        background: 'linear-gradient(180deg, #EDE5D5 0%, #F0EBE0 50%, #EDE5D5 100%)',
        paddingTop: 'clamp(60px, 10vh, 100px)',
        paddingBottom: 'clamp(80px, 14vh, 130px)',
      }}
    >
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        <ChapterTitle number="III" title="Momentos que guardo" />

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mt-4 mb-16"
          style={{
            fontFamily: 'var(--font-cormorant), serif',
            fontStyle: 'italic',
            fontSize: 'clamp(0.9rem, 1.8vw, 1.1rem)',
            color: 'rgba(44,26,14,0.45)',
            letterSpacing: '0.06em',
          }}
        >
          Los más espontáneos, los más reales
        </motion.p>

        {/* Masonry-style scattered layout */}
        <div
          style={{
            columns: 'clamp(2, 3, 3)',
            columnGap: 'clamp(12px, 2vw, 24px)',
            columnFill: 'balance',
          }}
        >
          {momentos.map((img, i) => {
            const rot = ROTATIONS[i % ROTATIONS.length]
            const size = SIZES[i % SIZES.length]
            const px = SIZE_PX[size]

            return (
              <motion.div
                key={img.src}
                variants={scaleIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: (i % 5) * 0.06 }}
                whileHover={{ scale: 1.04, zIndex: 10, rotate: rot > 0 ? rot - 1 : rot + 1 }}
                style={{
                  display: 'inline-block',
                  width: '100%',
                  marginBottom: `clamp(12px, 2vw, ${16 + (i % 3) * 6}px)`,
                  rotate: `${rot}deg`,
                  transformOrigin: 'center',
                  cursor: 'pointer',
                  breakInside: 'avoid',
                }}
              >
                {/* Polaroid wrapper */}
                <div
                  style={{
                    background: '#FAFAF8',
                    padding: '8px 8px 28px',
                    boxShadow:
                      '0 3px 14px rgba(44,26,14,0.12), 0 1px 3px rgba(44,26,14,0.07)',
                    borderRadius: '2px',
                  }}
                >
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
                      src={img.src}
                      alt={img.alt}
                      fill
                      className="object-cover"
                      sizes={`${px}px`}
                    />
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
