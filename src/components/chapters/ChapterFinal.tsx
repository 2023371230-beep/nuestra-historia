'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import ChapterTitle from '@/components/ui/ChapterTitle'
import VideoReveal from '@/components/ui/VideoReveal'
import { final } from '@/data/images'
import { fadeUp, scaleIn, staggerContainer } from '@/lib/variants'

// Cinematic layout: alternating full-bleed and paired
const LAYOUT: Array<{ span: 1 | 2; aspect: string }> = [
  { span: 2, aspect: '16/9' },
  { span: 1, aspect: '3/4' },
  { span: 1, aspect: '3/4' },
  { span: 2, aspect: '21/9' },
  { span: 1, aspect: '1/1' },
  { span: 1, aspect: '4/3' },
  { span: 2, aspect: '16/9' },
  { span: 1, aspect: '4/3' },
  { span: 1, aspect: '3/4' },
  { span: 2, aspect: '21/9' },
  { span: 2, aspect: '16/9' },
]

export default function ChapterFinal() {
  return (
    <section
      id="chapter-final"
      className="chapter-section relative"
      style={{
        background: 'linear-gradient(180deg, #1A0D07 0%, #0D0805 40%, #080503 100%)',
        paddingTop: 'clamp(60px, 10vh, 100px)',
        paddingBottom: '0',
      }}
    >
      {/* Atmospheric top glow */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0"
        style={{
          height: '300px',
          background:
            'radial-gradient(ellipse 80% 100% at 50% 0%, rgba(139,110,90,0.12) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-4xl mx-auto px-4 md:px-6 relative">
        <ChapterTitle number="IV" title="Y aquí seguimos" dark />

        {/* Closing quote */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="text-center mt-10 mb-20 max-w-lg mx-auto"
        >
          <motion.p
            variants={fadeUp}
            style={{
              fontFamily: 'var(--font-cormorant), Georgia, serif',
              fontSize: 'clamp(1rem, 2.2vw, 1.4rem)',
              fontWeight: 300,
              fontStyle: 'italic',
              lineHeight: 1.75,
              color: 'rgba(237,229,213,0.75)',
              letterSpacing: '0.02em',
            }}
          >
            No sé cuántas páginas le quedan a este libro.
            <br />
            Solo sé que quiero seguir escribiéndolo contigo.
          </motion.p>
          <motion.div
            variants={fadeUp}
            className="flex items-center justify-center gap-3 mt-6"
          >
            <div style={{ width: '28px', height: '1px', background: 'rgba(237,229,213,0.2)' }} />
            <div
              style={{
                width: '5px',
                height: '5px',
                borderRadius: '50%',
                background: 'rgba(196,186,214,0.5)',
              }}
            />
            <div style={{ width: '28px', height: '1px', background: 'rgba(237,229,213,0.2)' }} />
          </motion.div>
        </motion.div>

        {/* Cinematic 2-column photo grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: 'clamp(6px, 1.2vw, 12px)',
          }}
        >
          {final.map((img, i) => {
            const layout = LAYOUT[i] ?? { span: 1, aspect: '1/1' }
            return (
              <motion.div
                key={img.src}
                variants={scaleIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: (i % 3) * 0.1 }}
                style={{
                  gridColumn: `span ${layout.span}`,
                  position: 'relative',
                  aspectRatio: layout.aspect,
                  overflow: 'hidden',
                  borderRadius: '3px',
                }}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  sizes={
                    layout.span === 2
                      ? '(max-width: 768px) 100vw, 80vw'
                      : '(max-width: 768px) 50vw, 40vw'
                  }
                />
                {/* Dark cinematic overlay on each photo */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(180deg, rgba(8,5,3,0.15) 0%, rgba(8,5,3,0.08) 100%)',
                    pointerEvents: 'none',
                  }}
                />
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Video reveal — full-width dark section */}
      <div
        style={{
          marginTop: 'clamp(60px, 10vh, 100px)',
          background: 'linear-gradient(180deg, #080503 0%, #0D0805 50%, #080503 100%)',
          borderTop: '1px solid rgba(237,229,213,0.06)',
        }}
      >
        <div className="max-w-3xl mx-auto">
          <VideoReveal />
        </div>
      </div>

      {/* Closing line */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, delay: 0.3 }}
        className="flex flex-col items-center gap-4 py-20"
        style={{
          background: '#080503',
        }}
      >
        <div style={{ width: '1px', height: '40px', background: 'rgba(237,229,213,0.15)' }} />
        <p
          style={{
            fontFamily: 'var(--font-cormorant), serif',
            fontStyle: 'italic',
            fontSize: 'clamp(1rem, 2vw, 1.3rem)',
            color: 'rgba(237,229,213,0.4)',
            letterSpacing: '0.08em',
          }}
        >
          Con amor, siempre
        </p>
        <div style={{ width: '1px', height: '24px', background: 'rgba(237,229,213,0.1)' }} />
      </motion.div>
    </section>
  )
}
