'use client'

import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { fadeUp } from '@/lib/variants'
import { useInView } from '@/hooks/useInView'

const VIDEO_SRC = '/images/final/video.mp4'

export default function VideoReveal() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.3, once: true })
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [hasError, setHasError] = useState(false)

  const handlePlay = () => {
    if (!videoRef.current) return
    videoRef.current.play()
    setPlaying(true)
  }

  return (
    <div ref={ref} className="relative flex flex-col items-center gap-10 py-24 px-6">
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 40% at 50% 50%, rgba(124,107,155,0.12) 0%, transparent 70%)',
        }}
      />

      {/* Heading */}
      <motion.div
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        variants={fadeUp}
        className="text-center"
      >
        <p
          style={{
            fontFamily: 'var(--font-cormorant), serif',
            fontSize: '0.72rem',
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            color: 'rgba(237,229,213,0.4)',
            fontStyle: 'italic',
            marginBottom: '12px',
          }}
        >
          Un último recuerdo
        </p>
        <h3
          style={{
            fontFamily: 'var(--font-playfair), serif',
            fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
            fontWeight: 400,
            fontStyle: 'italic',
            color: '#EDE5D5',
            letterSpacing: '0.02em',
          }}
        >
          Para ti
        </h3>
      </motion.div>

      {/* Video container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 30 }}
        animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
        className="relative w-full max-w-2xl"
        style={{
          borderRadius: '8px',
          overflow: 'hidden',
          boxShadow:
            '0 0 0 1px rgba(237,229,213,0.1), 0 24px 80px rgba(0,0,0,0.6), 0 0 120px rgba(124,107,155,0.1)',
        }}
      >
        {!hasError ? (
          <>
            <video
              ref={videoRef}
              src={VIDEO_SRC}
              className="w-full block"
              playsInline
              controls={playing}
              onEnded={() => setPlaying(false)}
              onError={() => setHasError(true)}
              style={{ display: 'block', borderRadius: '8px' }}
            />
            {!playing && (
              <button
                onClick={handlePlay}
                className="absolute inset-0 flex items-center justify-center"
                style={{
                  background: 'rgba(13,8,5,0.42)',
                  borderRadius: '8px',
                  backdropFilter: 'blur(2px)',
                }}
                aria-label="Reproducir video"
              >
                <div
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    border: '1.5px solid rgba(237,229,213,0.7)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backdropFilter: 'blur(4px)',
                    background: 'rgba(237,229,213,0.08)',
                  }}
                >
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                    <polygon points="8,5 18,11 8,17" fill="rgba(237,229,213,0.9)" />
                  </svg>
                </div>
              </button>
            )}
          </>
        ) : (
          /* Placeholder — video not yet added */
          <div
            className="flex flex-col items-center justify-center gap-3"
            style={{
              aspectRatio: '16/9',
              background: 'rgba(237,229,213,0.04)',
              border: '1px dashed rgba(237,229,213,0.15)',
              borderRadius: '8px',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-cormorant), serif',
                fontStyle: 'italic',
                fontSize: '1rem',
                color: 'rgba(237,229,213,0.35)',
                letterSpacing: '0.08em',
              }}
            >
              Agrega tu video aquí
            </span>
            <span
              style={{
                fontSize: '0.65rem',
                color: 'rgba(237,229,213,0.18)',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
              }}
            >
              /public/images/final/video.mp4
            </span>
          </div>
        )}
      </motion.div>
    </div>
  )
}
