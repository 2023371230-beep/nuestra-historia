'use client'

import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

interface BookCoverProps {
  onOpen: () => void
}

export default function BookCover({ onOpen }: BookCoverProps) {
  const sceneRef = useRef<HTMLDivElement>(null)
  const coverRef = useRef<HTMLDivElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const [isAnimating, setIsAnimating] = useState(false)

  useGSAP(() => {
    // Subtle entrance animation
    gsap.fromTo(
      coverRef.current,
      { opacity: 0, y: 16, rotateX: 4 },
      { opacity: 1, y: 0, rotateX: 0, duration: 1.4, ease: 'power3.out', delay: 0.3 }
    )
  }, { scope: sceneRef })

  const handleOpen = () => {
    if (isAnimating) return
    setIsAnimating(true)

    const tl = gsap.timeline({
      onComplete: () => {
        onOpen()
      },
    })

    // Slight inhale
    tl.to(coverRef.current, {
      scale: 1.012,
      duration: 0.22,
      ease: 'power1.in',
    })
    // Book flip — cover rotates open from left spine
    .to(coverRef.current, {
      rotateY: -175,
      duration: 1.35,
      ease: 'power2.inOut',
      transformOrigin: 'left center',
      transformPerspective: 1600,
    }, '<0.1')
    // Entire scene fades to white
    .to(overlayRef.current, {
      opacity: 1,
      duration: 0.55,
      ease: 'power2.in',
    }, '-=0.4')
  }

  return (
    <div
      ref={sceneRef}
      className="fixed inset-0 z-50 flex items-center justify-center book-scene"
      style={{
        background: 'linear-gradient(135deg, #2C1A0E 0%, #1A0D07 40%, #0D0805 100%)',
      }}
    >
      {/* Warm ambient light circles */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 45%, rgba(139,110,90,0.18) 0%, transparent 70%)',
        }}
      />

      {/* The Book */}
      <div
        ref={coverRef}
        onClick={handleOpen}
        className="relative cursor-pointer select-none texture-paper"
        style={{
          width: 'clamp(260px, 38vw, 420px)',
          height: 'clamp(340px, 50vw, 560px)',
          borderRadius: '4px 10px 10px 4px',
          background: 'linear-gradient(160deg, #3D1F0F 0%, #2A1309 50%, #1E0D07 100%)',
          boxShadow:
            '6px 6px 40px rgba(0,0,0,0.65), 2px 2px 8px rgba(0,0,0,0.4), inset 0 0 60px rgba(0,0,0,0.2)',
        }}
      >
        {/* Spine accent */}
        <div
          className="absolute left-0 top-0 bottom-0 rounded-l-sm"
          style={{
            width: '18px',
            background: 'linear-gradient(90deg, #1A0A04 0%, #3D2010 60%, #2A1309 100%)',
            boxShadow: 'inset -2px 0 6px rgba(0,0,0,0.4)',
          }}
        />

        {/* Spine detail lines */}
        {[20, 50, 80].map((pct) => (
          <div
            key={pct}
            className="absolute left-0"
            style={{
              top: `${pct}%`,
              width: '18px',
              height: '1px',
              background: 'rgba(212,197,176,0.15)',
            }}
          />
        ))}

        {/* Inner frame */}
        <div
          className="absolute"
          style={{
            inset: '24px 20px 24px 28px',
            border: '1px solid rgba(212,197,176,0.2)',
            borderRadius: '2px',
          }}
        />

        {/* Corner ornaments */}
        {[
          { top: '28px', left: '32px' },
          { top: '28px', right: '24px' },
          { bottom: '28px', left: '32px' },
          { bottom: '28px', right: '24px' },
        ].map((pos, i) => (
          <div
            key={i}
            className="absolute"
            style={{
              ...pos,
              width: '12px',
              height: '12px',
              borderTop: i < 2 ? '1px solid rgba(212,197,176,0.4)' : undefined,
              borderBottom: i >= 2 ? '1px solid rgba(212,197,176,0.4)' : undefined,
              borderLeft: i % 2 === 0 ? '1px solid rgba(212,197,176,0.4)' : undefined,
              borderRight: i % 2 === 1 ? '1px solid rgba(212,197,176,0.4)' : undefined,
            }}
          />
        ))}

        {/* Content */}
        <div
          className="absolute flex flex-col items-center justify-center gap-3"
          style={{ inset: '0 0 0 18px' }}
        >
          {/* Decorative top element */}
          <div className="flex items-center gap-3 mb-2">
            <div style={{ width: '32px', height: '1px', background: 'rgba(212,197,176,0.35)' }} />
            <div
              style={{
                width: '5px',
                height: '5px',
                borderRadius: '50%',
                background: 'rgba(212,197,176,0.5)',
              }}
            />
            <div style={{ width: '32px', height: '1px', background: 'rgba(212,197,176,0.35)' }} />
          </div>

          {/* Main title */}
          <h1
            style={{
              fontFamily: 'var(--font-cormorant), Georgia, serif',
              fontSize: 'clamp(1.6rem, 3.5vw, 2.6rem)',
              fontWeight: 400,
              fontStyle: 'italic',
              color: '#EDE5D5',
              letterSpacing: '0.04em',
              lineHeight: 1.2,
              textAlign: 'center',
              textShadow: '0 2px 12px rgba(0,0,0,0.5)',
            }}
          >
            Nuestra
            <br />
            historia
          </h1>

          {/* Decorative rule */}
          <div className="flex items-center gap-3 my-1">
            <div style={{ width: '20px', height: '1px', background: 'rgba(212,197,176,0.3)' }} />
            <div
              style={{
                fontSize: '0.55rem',
                color: 'rgba(212,197,176,0.5)',
                letterSpacing: '0.2em',
                fontFamily: 'var(--font-cormorant)',
                fontStyle: 'italic',
              }}
            >
              ✦
            </div>
            <div style={{ width: '20px', height: '1px', background: 'rgba(212,197,176,0.3)' }} />
          </div>

          {/* Subtitle */}
          <p
            style={{
              fontFamily: 'var(--font-cormorant), Georgia, serif',
              fontSize: 'clamp(0.7rem, 1.4vw, 0.9rem)',
              fontWeight: 300,
              color: 'rgba(212,197,176,0.55)',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              textAlign: 'center',
            }}
          >
            Un libro de recuerdos
          </p>

          {/* Open hint */}
          <div
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            style={{ opacity: isAnimating ? 0 : 1, transition: 'opacity 0.3s' }}
          >
            <span
              style={{
                fontFamily: 'var(--font-cormorant), Georgia, serif',
                fontSize: '0.7rem',
                color: 'rgba(212,197,176,0.35)',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
              }}
            >
              Abrir
            </span>
            <div
              style={{
                width: '1px',
                height: '18px',
                background: 'rgba(212,197,176,0.25)',
              }}
            />
          </div>
        </div>
      </div>

      {/* White flash overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, #F7F2E8, #EDE5D5)',
          opacity: 0,
        }}
      />
    </div>
  )
}
