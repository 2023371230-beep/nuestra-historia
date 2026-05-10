'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import ChapterTitle from '@/components/ui/ChapterTitle'
import PolaroidCard from '@/components/ui/PolaroidCard'
import { inicio } from '@/data/images'
import { fadeUp, staggerContainer } from '@/lib/variants'

const ROTATIONS = [-3.5, 2.8, -1.8, 3.2]

export default function ChapterInicio() {
  return (
    <section
      id="chapter-inicio"
      className="chapter-section"
      style={{
        background: 'linear-gradient(180deg, #F7F2E8 0%, #EDE5D5 100%)',
        paddingTop: 'clamp(60px, 10vh, 100px)',
        paddingBottom: 'clamp(80px, 12vh, 120px)',
      }}
    >
      <div className="max-w-4xl mx-auto px-6">
        <ChapterTitle number="I" title="El inicio" />

        {/* Opening quote */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="relative mt-14 mb-20 mx-auto max-w-xl text-center"
        >
          {/* Decorative quote mark */}
          <motion.div
            variants={fadeUp}
            style={{
              fontFamily: 'var(--font-playfair), serif',
              fontSize: '5rem',
              lineHeight: 0.8,
              color: 'rgba(139,110,90,0.18)',
              marginBottom: '-1rem',
              userSelect: 'none',
            }}
          >
            &ldquo;
          </motion.div>

          <motion.p
            variants={fadeUp}
            style={{
              fontFamily: 'var(--font-cormorant), Georgia, serif',
              fontSize: 'clamp(1.1rem, 2.4vw, 1.55rem)',
              fontWeight: 400,
              fontStyle: 'italic',
              lineHeight: 1.7,
              color: '#2C1A0E',
              letterSpacing: '0.015em',
            }}
          >
            No tenía todas las fotos del mundo…
            <br />
            pero sí suficientes para recordar
            <br />
            cómo empezó todo.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="flex items-center justify-center gap-3 mt-6"
          >
            <div
              style={{ width: '24px', height: '1px', background: 'rgba(44,26,14,0.2)' }}
            />
            <div
              style={{
                width: '5px',
                height: '5px',
                borderRadius: '50%',
                background: 'rgba(139,110,90,0.4)',
              }}
            />
            <div
              style={{ width: '24px', height: '1px', background: 'rgba(44,26,14,0.2)' }}
            />
          </motion.div>
        </motion.div>

        {/* Photo layout — scattered polaroids */}
        <div
          className="relative mx-auto"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: 'clamp(20px, 4vw, 48px)',
            maxWidth: '560px',
          }}
        >
          {inicio.map((img, i) => (
            <div
              key={img.src}
              style={{
                display: 'flex',
                justifyContent: i % 2 === 0 ? 'flex-end' : 'flex-start',
                marginTop: i >= 2 ? 'clamp(10px, 2vw, 20px)' : '0',
              }}
            >
              <PolaroidCard
                src={img.src}
                alt={img.alt}
                rotation={ROTATIONS[i]}
                size="lg"
                delay={i * 0.1}
              />
            </div>
          ))}
        </div>

        {/* Decorative bottom */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0.3 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1], delay: 0.4 }}
          className="flex items-center justify-center gap-4 mt-20"
        >
          <div style={{ height: '1px', width: '60px', background: 'rgba(44,26,14,0.12)' }} />
          <span
            style={{
              fontFamily: 'var(--font-cormorant), serif',
              fontSize: '0.65rem',
              color: 'rgba(44,26,14,0.3)',
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              fontStyle: 'italic',
            }}
          >
            Sigue pasando páginas
          </span>
          <div style={{ height: '1px', width: '60px', background: 'rgba(44,26,14,0.12)' }} />
        </motion.div>
      </div>
    </section>
  )
}
