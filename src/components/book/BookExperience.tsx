'use client'

import { useRef, useState, useCallback, useEffect, type ReactNode } from 'react'
import gsap from 'gsap'
import Image from 'next/image'
import { spreads } from '@/data/spreads'
import type { CropStrategy, ImageOrientation, PageDef, PageDensity, SpreadFrame } from '@/data/spreads'
import type { ChapterImage } from '@/types'
import { useAudioSync } from '@/hooks/useAudioSync'

// ─── Colors ───────────────────────────────────────────────────────────────────
const PAGE = '#F7F2E8'
const INK = '#2C1A0E'
const FADED = 'rgba(44,26,14,0.42)'

const DEFAULT_SPREAD_FRAME: SpreadFrame = {
  layoutType: 'narrative',
  aspectRatio: 1.56,
  preferredWidth: 920,
  preferredHeight: 594,
  imageOrientation: 'mixed',
  imageEmphasis: 'balanced',
  pageDensity: 'balanced',
}

// Music timeline: music starts at 94s (1:34). Each value is the audio currentTime
// (seconds) when the corresponding spread index should become visible.
// 5:46 = 346s → fotos capítulo final | flip arranca a 345.1s (0.9s antes), expuesto exacto en 346s
const SPREAD_SHOW_TIMES: number[] = [
  96,  // 0  Chapter I intro
  108,  // 1  Inicio photos 1
  126,  // 2  Inicio photos 2
  144,  // 3  Chapter II intro
  156,  // 4  Viajes 1
  174,  // 5  Viajes 2
  192,  // 6  Viajes 3
  210,  // 7  Viajes 4
  228,  // 8  Chapter III intro
  240,  // 9  Momentos 1 + video
  254,  // 10 Momentos 2
  268,  // 11 Momentos 3 + video
  282,  // 12 Momentos 4 + video
  296,  // 13 Momentos 5 + video
  310,  // 14 Momentos 6 + video
  324,  // 15 Momentos 7 cierre
  338,  // 16 Chapter IV intro  (visible ~7s antes del flip)
  346,  // 17 Final 1 ← 5:46 exacto, fotos entran con el cambio musical
  366,  // 18 Final 2
  380,  // 19 Final hero + closing quote
  394,  // 20 FINAL CLOSING
]

const SPACING_BY_DENSITY: Record<PageDensity, { pad: string; gap: string }> = {
  airy: { pad: 'clamp(14px, 2.2%, 22px)', gap: 'clamp(10px, 1.6%, 16px)' },
  balanced: { pad: 'clamp(12px, 1.8%, 18px)', gap: 'clamp(8px, 1.4%, 14px)' },
  dense: { pad: 'clamp(9px, 1.5%, 14px)', gap: 'clamp(6px, 1.1%, 10px)' },
}

function getSpacing(density?: PageDensity) {
  return SPACING_BY_DENSITY[density ?? 'balanced']
}

function orientationRatio(orientation: ImageOrientation | undefined, fallback: string): string {
  if (orientation === 'panorama') return '16 / 9'
  if (orientation === 'landscape') return '4 / 3'
  if (orientation === 'portrait') return '3 / 4'
  return fallback
}

function resolvePhotoFit(photo: ChapterImage, strategy?: CropStrategy): 'cover' | 'contain' {
  if (photo.fit) return photo.fit
  if (strategy === 'contain-safe') return 'contain'
  return 'cover'
}

// ─── Page sub-components ──────────────────────────────────────────────────────

function TitlePage() {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '32px', userSelect: 'none' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '28px' }}>
        <div style={{ width: '36px', height: '1px', background: 'rgba(44,26,14,0.2)' }} />
        <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'rgba(44,26,14,0.22)' }} />
        <div style={{ width: '36px', height: '1px', background: 'rgba(44,26,14,0.2)' }} />
      </div>
    <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '32px', userSelect: 'none' }}>
      <h1 style={{ fontFamily: 'var(--font-playfair), serif', fontSize: 'clamp(2rem, 5.2vw, 3.4rem)', fontWeight: 400, fontStyle: 'italic', color: INK, lineHeight: 1.05, textAlign: 'center', margin: 0 }}>
        Nuestra historia
      </h1>
    </div>
    </div>
  )
}

function ChapterPage({ def }: { def: PageDef }) {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '32px', position: 'relative', userSelect: 'none' }}>
      {/* Ghost numeral */}
      <div style={{ position: 'absolute', fontFamily: 'var(--font-playfair), serif', fontSize: 'clamp(6rem, 12vw, 9rem)', fontWeight: 700, fontStyle: 'italic', color: 'rgba(44,26,14,0.04)', lineHeight: 1, pointerEvents: 'none' }}>
        {def.chapterNum}
      </div>

      <p style={{ fontFamily: 'var(--font-cormorant), serif', fontSize: '0.58rem', letterSpacing: '0.42em', textTransform: 'uppercase', color: FADED, marginBottom: '12px', position: 'relative' }}>
        Capítulo {def.chapterNum}
      </p>
      <h2 style={{ fontFamily: 'var(--font-playfair), serif', fontSize: 'clamp(1.1rem, 2.2vw, 1.6rem)', fontWeight: 400, fontStyle: 'italic', color: INK, marginBottom: '20px', position: 'relative', textAlign: 'center' }}>
        {def.chapterTitle}
      </h2>
      <div style={{ width: '36px', height: '1px', background: 'rgba(44,26,14,0.18)', marginBottom: '20px', position: 'relative' }} />

      {def.quote && (
        <p style={{ fontFamily: 'var(--font-cormorant), serif', fontSize: 'clamp(0.82rem, 1.4vw, 0.96rem)', fontStyle: 'italic', color: FADED, lineHeight: 1.9, textAlign: 'center', whiteSpace: 'pre-line', position: 'relative', maxWidth: '82%' }}>
          {def.quote}
        </p>
      )}
    </div>
  )
}

function SinglePhotoPage({ photo, def, spreadDensity }: { photo?: ChapterImage; def: PageDef; spreadDensity?: PageDensity }) {
  if (!photo) {
    return <div style={{ height: '100%', padding: 'clamp(14px, 2%, 20px)' }} />
  }

  const fit = resolvePhotoFit(photo, def.cropStrategy)
  const spacing = getSpacing(def.pageDensity ?? spreadDensity)
  const ratio = orientationRatio(def.imageOrientation, '3 / 4')

  return (
    <div style={{ height: '100%', padding: spacing.pad, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{
        position: 'relative',
        width: '100%',
        height: 'auto',
        aspectRatio: ratio,
        overflow: 'hidden',
        boxShadow: '0 4px 24px rgba(44,26,14,0.18), 0 2px 6px rgba(44,26,14,0.1)',
        background: '#EDE5D5',
      }}>
        <Image
          src={photo.src}
          alt=""
          fill
          style={{ objectFit: fit, objectPosition: photo.pos ?? '50% 18%' }}
          sizes="(max-width: 1060px) 45vw, 490px"
        />
      </div>
    </div>
  )
}

function DuoPhotoPage({ photos, def, spreadDensity }: { photos: ChapterImage[]; def: PageDef; spreadDensity?: PageDensity }) {
  const spacing = getSpacing(def.pageDensity ?? spreadDensity)
  const cardRatio = orientationRatio(def.imageOrientation, '3 / 4')

  return (
    <div style={{ height: '100%', padding: spacing.pad, display: 'flex', flexDirection: 'column', gap: spacing.gap }}>
      {photos.slice(0, 2).map((photo, i) => {
        const photoFit = resolvePhotoFit(photo, def.cropStrategy)
        return (
          <div
            key={i}
            style={{
              flex: photo.weight ?? 1,
              position: 'relative',
              borderRadius: '3px',
              // For contain photos let the flex height define the container (no forced ratio)
              ...(photoFit === 'cover' ? { aspectRatio: cardRatio } : {}),
              overflow: 'hidden',
              boxShadow: '0 3px 14px rgba(44,26,14,0.12), 0 1px 4px rgba(44,26,14,0.08)',
              background: '#EDE5D5',
              minHeight: 0,
            }}
          >
            <Image src={photo.src} alt="" fill style={{ objectFit: photoFit, objectPosition: photo.pos ?? '50% 20%' }} sizes="(max-width: 1060px) 45vw, 490px" />
          </div>
        )
      })}
    </div>
  )
}

function DuoRowPage({ photos, def, spreadDensity }: { photos: ChapterImage[]; def: PageDef; spreadDensity?: PageDensity }) {
  const spacing = getSpacing(def.pageDensity ?? spreadDensity)
  const cardRatio = orientationRatio(def.imageOrientation, '4 / 3')

  return (
    <div style={{ height: '100%', padding: spacing.pad, display: 'flex', gap: spacing.gap }}>
      {photos.slice(0, 2).map((photo, i) => {
        const photoFit = resolvePhotoFit(photo, def.cropStrategy)
        return (
          <div
            key={i}
            style={{
              flex: photo.weight ?? 1,
              position: 'relative',
              borderRadius: '3px',
              ...(photoFit === 'cover' ? { aspectRatio: cardRatio } : {}),
              overflow: 'hidden',
              boxShadow: '0 3px 14px rgba(44,26,14,0.12), 0 1px 4px rgba(44,26,14,0.08)',
              background: '#EDE5D5',
              minHeight: 0,
            }}
          >
            <Image src={photo.src} alt="" fill style={{ objectFit: photoFit, objectPosition: photo.pos ?? '50% 25%' }} sizes="(max-width: 1060px) 45vw, 490px" />
          </div>
        )
      })}
    </div>
  )
}

function TrioPhotoPage({ photos, def, spreadDensity }: { photos: ChapterImage[]; def: PageDef; spreadDensity?: PageDensity }) {
  const spacing = getSpacing(def.pageDensity ?? spreadDensity)
  const heroRatio = orientationRatio(def.imageOrientation, '4 / 3')
  const detailRatio = orientationRatio(def.imageOrientation, '3 / 4')

  return (
    <div style={{ height: '100%', padding: spacing.pad, display: 'flex', flexDirection: 'column', gap: spacing.gap }}>
      <div
        style={{
          flex: photos[0]?.weight ?? 1.6,
          position: 'relative',
          borderRadius: '3px',
          aspectRatio: heroRatio,
          overflow: 'hidden',
          boxShadow: '0 4px 18px rgba(44,26,14,0.14), 0 1px 4px rgba(44,26,14,0.08)',
          background: '#EDE5D5',
          minHeight: 0,
        }}
      >
        <Image src={photos[0].src} alt="" fill style={{ objectFit: resolvePhotoFit(photos[0], def.cropStrategy), objectPosition: photos[0].pos ?? '50% 18%' }} sizes="(max-width: 1060px) 45vw, 490px" />
      </div>
      <div style={{ flex: 0.95, display: 'flex', gap: spacing.gap, minHeight: 0 }}>
        {photos.slice(1, 3).map((photo, i) => (
          <div
            key={i}
            style={{
              flex: photo.weight ?? 1,
              position: 'relative',
              borderRadius: '3px',
              aspectRatio: detailRatio,
              overflow: 'hidden',
              boxShadow: '0 3px 12px rgba(44,26,14,0.11), 0 1px 3px rgba(44,26,14,0.07)',
              background: '#EDE5D5',
              minHeight: 0,
            }}
          >
            <Image src={photo.src} alt="" fill style={{ objectFit: resolvePhotoFit(photo, def.cropStrategy), objectPosition: photo.pos ?? '50% 20%' }} sizes="(max-width: 1060px) 22vw, 240px" />
          </div>
        ))}
      </div>
    </div>
  )
}

function TrioLeftPage({ photos, def, spreadDensity }: { photos: ChapterImage[]; def: PageDef; spreadDensity?: PageDensity }) {
  const spacing = getSpacing(def.pageDensity ?? spreadDensity)
  const heroRatio = orientationRatio(def.imageOrientation, '3 / 4')
  const detailRatio = orientationRatio(def.imageOrientation, '4 / 3')

  return (
    <div style={{ height: '100%', padding: spacing.pad, display: 'flex', gap: spacing.gap }}>
      <div style={{
        flex: photos[0]?.weight ?? 1.1,
        position: 'relative',
        borderRadius: '3px',
        aspectRatio: heroRatio,
        overflow: 'hidden',
        boxShadow: '0 4px 18px rgba(44,26,14,0.14), 0 1px 4px rgba(44,26,14,0.08)',
        background: '#EDE5D5',
        minHeight: 0,
      }}>
        <Image src={photos[0].src} alt="" fill style={{ objectFit: resolvePhotoFit(photos[0], def.cropStrategy), objectPosition: photos[0].pos ?? '50% 18%' }} sizes="(max-width: 1060px) 45vw, 490px" />
      </div>
      <div style={{ flex: 0.9, display: 'flex', flexDirection: 'column', gap: spacing.gap }}>
        {photos.slice(1, 3).map((photo, i) => (
          <div
            key={i}
            style={{
              flex: photo.weight ?? 1,
              position: 'relative',
              borderRadius: '3px',
              aspectRatio: detailRatio,
              overflow: 'hidden',
              boxShadow: '0 3px 12px rgba(44,26,14,0.11), 0 1px 3px rgba(44,26,14,0.07)',
              background: '#EDE5D5',
              minHeight: 0,
            }}
          >
            <Image src={photo.src} alt="" fill style={{ objectFit: resolvePhotoFit(photo, def.cropStrategy), objectPosition: photo.pos ?? '50% 20%' }} sizes="(max-width: 1060px) 22vw, 240px" />
          </div>
        ))}
      </div>
    </div>
  )
}

function QuadPhotoPage({ photos, def, spreadDensity }: { photos: ChapterImage[]; def: PageDef; spreadDensity?: PageDensity }) {
  const spacing = getSpacing(def.pageDensity ?? spreadDensity)

  return (
    <div style={{ height: '100%', padding: spacing.pad, display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: spacing.gap }}>
      {photos.slice(0, 4).map((photo, i) => (
        <div
          key={i}
          style={{
            position: 'relative',
            borderRadius: '3px',
            aspectRatio: '1 / 1',
            overflow: 'hidden',
            boxShadow: '0 3px 12px rgba(44,26,14,0.11), 0 1px 3px rgba(44,26,14,0.07)',
            background: '#EDE5D5',
          }}
        >
          <Image src={photo.src} alt="" fill style={{ objectFit: resolvePhotoFit(photo, def.cropStrategy), objectPosition: photo.pos ?? '50% 20%' }} sizes="(max-width: 1060px) 22vw, 240px" />
        </div>
      ))}
    </div>
  )
}

function QuotePage({ def }: { def: PageDef }) {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '44px 32px', userSelect: 'none', gap: 0 }}>
      {/* Top rule */}
      <div style={{ width: '32px', height: '1px', background: 'rgba(44,26,14,0.18)', marginBottom: '28px' }} />

      <p style={{
        fontFamily: 'var(--font-cormorant), serif',
        fontSize: 'clamp(1rem, 1.9vw, 1.22rem)',
        fontStyle: 'italic',
        fontWeight: 300,
        color: INK,
        lineHeight: 2.05,
        textAlign: 'center',
        whiteSpace: 'pre-line',
        maxWidth: '88%',
        letterSpacing: '0.01em',
      }}>
        {def.quote}
      </p>

      {/* Bottom ornament */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '28px' }}>
        <div style={{ width: '3px', height: '3px', borderRadius: '50%', background: 'rgba(44,26,14,0.2)' }} />
        <div style={{ width: '18px', height: '1px', background: 'rgba(44,26,14,0.15)' }} />
      </div>
    </div>
  )
}

function VideoPage({ src }: { src?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [hasError, setHasError] = useState(false)
  const videoSrc = src ?? '/videos/pxl-20260214.mp4'

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    // Immediate attempt; if rejected (unlikely for muted), retry once after a tick
    const attempt = () =>
      v.play().catch(() => setTimeout(() => v.play().catch(() => {}), 400))
    const onCanPlay = () => attempt()
    v.addEventListener('canplay', onCanPlay)
    attempt()
    return () => {
      v.removeEventListener('canplay', onCanPlay)
      v.pause()
    }
  }, [videoSrc])

  return (
    <div style={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '22px 18px',
      gap: '14px',
    }}>
      <p style={{
        fontFamily: 'var(--font-cormorant), serif',
        fontSize: '0.58rem',
        letterSpacing: '0.35em',
        textTransform: 'uppercase',
        color: FADED,
        userSelect: 'none',
        flexShrink: 0,
      }}>
        Un último recuerdo
      </p>
      {!hasError ? (
        <div style={{
          position: 'relative',
          width: '100%',
          flex: 1,
          minHeight: 0,
          borderRadius: '4px',
          overflow: 'hidden',
          boxShadow: '0 4px 24px rgba(44,26,14,0.18)',
        }}>
          <video
            ref={videoRef}
            src={videoSrc}
            style={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover' }}
            playsInline
            autoPlay
            loop
            preload="auto"
            controls
            onError={() => setHasError(true)}
          />
        </div>
      ) : (
        <div style={{
          width: '100%',
          flex: 1,
          minHeight: 0,
          border: '1px solid rgba(44,26,14,0.12)',
          borderRadius: '4px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#F0EBE0',
        }}>
          <p style={{
            fontFamily: 'var(--font-cormorant), serif',
            fontStyle: 'italic',
            color: FADED,
            fontSize: '0.85rem',
            userSelect: 'none',
          }}>
            Video no disponible
          </p>
        </div>
      )}
    </div>
  )
}

function ClosingPage() {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '14px', userSelect: 'none' }}>
      <div style={{ width: '1px', height: '48px', background: 'rgba(44,26,14,0.18)' }} />
      <p style={{ fontFamily: 'var(--font-cormorant), serif', fontStyle: 'italic', fontSize: 'clamp(0.95rem, 1.8vw, 1.25rem)', color: FADED, letterSpacing: '0.1em' }}>
        Con amor, siempre
      </p>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
        <div style={{ width: '22px', height: '1px', background: 'rgba(44,26,14,0.18)' }} />
        <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'rgba(44,26,14,0.22)' }} />
        <div style={{ width: '22px', height: '1px', background: 'rgba(44,26,14,0.18)' }} />
      </div>
      <div style={{ width: '1px', height: '28px', background: 'rgba(44,26,14,0.1)' }} />
    </div>
  )
}

function BlankPage() {
  return (
    <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', userSelect: 'none' }}>
      <div style={{ opacity: 0.08 }}>
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke={INK} strokeWidth="0.8">
          <circle cx="24" cy="24" r="20" />
          <circle cx="24" cy="24" r="14" />
          <circle cx="24" cy="24" r="2" fill={INK} />
          <line x1="24" y1="4" x2="24" y2="10" />
          <line x1="24" y1="38" x2="24" y2="44" />
          <line x1="4" y1="24" x2="10" y2="24" />
          <line x1="38" y1="24" x2="44" y2="24" />
        </svg>
      </div>
    </div>
  )
}

function PageContent({ def, spreadDensity }: { def: PageDef; spreadDensity?: PageDensity }) {
  switch (def.layout) {
    case 'title':   return <TitlePage />
    case 'chapter': return <ChapterPage def={def} />
    case 'single':    return <SinglePhotoPage photo={def.photos?.[0]} def={def} spreadDensity={spreadDensity} />
    case 'duo':       return <DuoPhotoPage photos={def.photos ?? []} def={def} spreadDensity={spreadDensity} />
    case 'duo-row':   return <DuoRowPage photos={def.photos ?? []} def={def} spreadDensity={spreadDensity} />
    case 'trio':      return <TrioPhotoPage photos={def.photos ?? []} def={def} spreadDensity={spreadDensity} />
    case 'trio-left': return <TrioLeftPage photos={def.photos ?? []} def={def} spreadDensity={spreadDensity} />
    case 'quad':      return <QuadPhotoPage photos={def.photos ?? []} def={def} spreadDensity={spreadDensity} />
    case 'quote':   return <QuotePage def={def} />
    case 'video':   return <VideoPage src={def.videoSrc} />
    case 'closing': return <ClosingPage />
    case 'blank':   return <BlankPage />
    default:        return null
  }
}

// ─── Shared page wrapper ──────────────────────────────────────────────────────
interface PageWrapperProps {
  children: ReactNode
  side?: 'left' | 'right'
  inert?: boolean
}

const PageWrapper = ({ children, side, inert }: PageWrapperProps) => {
  const pageStyle: React.CSSProperties = {
    position: 'absolute',
    inset: 0,
    background: PAGE,
    overflow: 'hidden',
    borderRadius: side === 'left' ? '2px 0 0 2px' : side === 'right' ? '0 4px 4px 0' : 'inherit',
    boxShadow:
      side === 'left'
        ? 'inset -12px 0 28px rgba(44,26,14,0.09), inset 0 0 1px rgba(44,26,14,0.04)'
        : side === 'right'
        ? 'inset 12px 0 28px rgba(44,26,14,0.09), inset 0 0 1px rgba(44,26,14,0.04)'
        : undefined,
  }

  return (
    <div style={pageStyle} inert={inert}>
      {children}
    </div>
  )
}

// ─── Main component ───────────────────────────────────────────────────────────
export default function BookExperience() {
  const [opening, setOpening] = useState(false)
  const [opened, setOpened] = useState(false)
  const [current, setCurrent] = useState(0)
  const [flipping, setFlipping] = useState(false)
  const [flipDir, setFlipDir] = useState<'fwd' | 'bwd'>('fwd')
  const [viewportWidth, setViewportWidth] = useState(0)
  // True while the automatic music-driven sequence is running; hides navigation arrows
  const [sequenceActive, setSequenceActive] = useState(false)

  const coverRef = useRef<HTMLDivElement>(null)
  const turningRef = useRef<HTMLDivElement>(null)

  // Refs to avoid stale closures in callbacks/effects
  const currentRef = useRef(current)
  const flippingRef = useRef(flipping)

  // Audio engine — starts from 1:34 when the user clicks "Abrir"
  const { currentTime: audioTime, start: startAudio } = useAudioSync('/music/innerblom.mp4')
  // True after book finishes opening; enables music-driven auto-flip
  const autoPlaying = useRef(false)

  useEffect(() => {
    currentRef.current = current
    flippingRef.current = flipping
  }, [current, flipping])

  const total = spreads.length

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth)
    onResize()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // ── Derived display content ────────────────────────────────────────────────
  const leftDef  = (flipping && flipDir === 'bwd') ? spreads[current - 1].left  : spreads[current].left
  const rightDef = (flipping && flipDir === 'fwd') ? spreads[current + 1].right : spreads[current].right

  // ── Open book animation ────────────────────────────────────────────────────
  const openBook = useCallback(() => {
    if (opening || !coverRef.current) return
    setOpening(true)
    startAudio()  // begin music at 1:34 — this user interaction unlocks browser autoplay
    gsap.to(coverRef.current, {
      rotateY: -175,
      duration: 1.25,
      ease: 'power3.inOut',
      transformOrigin: 'left center',
      onComplete: () => {
        autoPlaying.current = true  // must be set before setOpened triggers re-render
        setSequenceActive(true)
        setOpened(true)
      },
    })
  }, [opening, startAudio])

  // ── Flip triggers ──────────────────────────────────────────────────────────
  const flipForward = useCallback(() => {
    if (flippingRef.current || currentRef.current >= total - 1) return
    setFlipDir('fwd')
    setFlipping(true)
  }, [total])

  const flipBackward = useCallback(() => {
    if (flippingRef.current || currentRef.current <= 0) return
    setFlipDir('bwd')
    setFlipping(true)
  }, [])

  // ── GSAP page flip animation ───────────────────────────────────────────────
  useEffect(() => {
    if (!flipping || !turningRef.current) return
    const el = turningRef.current
    const isFwd = flipDir === 'fwd'
    const anim = gsap.fromTo(el,
      { rotateY: 0 },
      {
        rotateY: isFwd ? -180 : 180,
        duration: 0.88,
        ease: 'power2.inOut',
        transformOrigin: isFwd ? 'left center' : 'right center',
        onComplete: () => {
          setCurrent(c => isFwd ? c + 1 : c - 1)
          setFlipping(false)
        },
      }
    )
    return () => { anim.kill() }
  }, [flipping, flipDir])

  // ── Keyboard navigation (only after sequence ends) ────────────────────────
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (!opened || sequenceActive) return
      if (e.key === 'ArrowRight') flipForward()
      if (e.key === 'ArrowLeft')  flipBackward()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [opened, sequenceActive, flipForward, flipBackward])

  // ── Music-driven auto-flip ─────────────────────────────────────────────────
  useEffect(() => {
    if (!autoPlaying.current || !opened || flipping) return
    // Determine which spread the audio time maps to, starting a flip 0.9s early
    let target = 0
    for (let i = SPREAD_SHOW_TIMES.length - 1; i >= 0; i--) {
      if (audioTime >= SPREAD_SHOW_TIMES[i] - 0.9) {
        target = i
        break
      }
    }
    if (target > current && current < total - 1) {
      flipForward()
    } else if (current >= total - 1) {
      // Reached the last spread — end auto sequence, unlock manual navigation
      autoPlaying.current = false
      setSequenceActive(false)
    }
  }, [audioTime, opened, flipping, current, total, flipForward])

  const canFwd = current < total - 1
  const canBwd = current > 0

  // ── Touch swipe (mobile) ──────────────────────────────────────────────────
  const touchStartX = useRef(0)
  const handleTouchStart = (e: React.TouchEvent) => { touchStartX.current = e.touches[0].clientX }
  const handleTouchEnd   = (e: React.TouchEvent) => {
    const delta = touchStartX.current - e.changedTouches[0].clientX
    if (Math.abs(delta) > 44 && opened && !sequenceActive) delta > 0 ? flipForward() : flipBackward()
  }

  // ── Adaptive book frame per spread ────────────────────────────────────────
  const activeFrame = spreads[current]?.frame ?? DEFAULT_SPREAD_FRAME
  const isMobile = viewportWidth > 0 && viewportWidth < 760
  const isTablet = viewportWidth >= 760 && viewportWidth < 1080

  const minBookWidth = isMobile ? 320 : isTablet ? 420 : 520
  const minBookHeight = isMobile ? 340 : isTablet ? 390 : 430
  const widthViewportCap = isMobile ? 96 : isTablet ? 91 : 86
  const heightViewportCap = isMobile ? 79 : isTablet ? 75 : 70
  const preferredBookWidth = Math.round(
    Math.min(activeFrame.preferredWidth, activeFrame.preferredHeight * activeFrame.aspectRatio)
  )

  // Page stack line counts
  const rightLines = Math.min(9, total - current - 1)
  const leftLines  = Math.min(9, current)

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'linear-gradient(135deg, #0A0603 0%, #1A0F0A 35%, #0D0805 100%)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
      {/* Cinematographic base layer with vignette */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse 70% 50% at 50% 55%, rgba(139,110,90,0.2) 0%, rgba(75,38,14,0.4) 40%, transparent 75%)',
        pointerEvents: 'none',
      }} />
      {/* Subtle vignette for depth */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse 100% 100% at 50% 50%, transparent 30%, rgba(0,0,0,0.4) 100%)',
        pointerEvents: 'none',
      }} />
      {/* Fine grain texture for premium feel */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27200%27 height=%27200%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.8%27 numOctaves=%273%27 stitchTiles=%27stitch%27/%3E%3CfeColorMatrix type=%27saturate%27 values=%270%27/%3E%3C/filter%3E%3Crect width=%27200%27 height=%27200%27 filter=%27url(%23n)%27 opacity=%270.02%27/%3E%3C/svg%3E")',
        pointerEvents: 'none',
        opacity: 0.5,
      }} />

      {/* ── Perspective wrapper ── */}
      <div style={{ position: 'relative', perspective: '2400px' }}>

        {/* Page edges — right side (unread) */}
        {opened && Array.from({ length: rightLines }).map((_, j) => (
          <div key={`r${j}`} style={{ position: 'absolute', right: -(j + 1) * 1.6, top: `${1 + j * 0.2}%`, width: '2px', height: `${98 - j * 0.35}%`, background: j % 2 === 0 ? '#ddd5c7' : '#ede5d9', borderRadius: '0 1px 1px 0', pointerEvents: 'none' }} />
        ))}

        {/* Page edges — left side (read) */}
        {opened && Array.from({ length: leftLines }).map((_, j) => (
          <div key={`l${j}`} style={{ position: 'absolute', left: -(j + 1) * 1.6, top: `${1 + j * 0.2}%`, width: '2px', height: `${98 - j * 0.35}%`, background: j % 2 === 0 ? '#ddd5c7' : '#ede5d9', borderRadius: '1px 0 0 1px', pointerEvents: 'none' }} />
        ))}

        {/* ── Book body ── */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          style={{
            position: 'relative',
            width: `clamp(${minBookWidth}px, ${widthViewportCap}vw, ${preferredBookWidth}px)`,
            height: `clamp(${minBookHeight}px, ${heightViewportCap}vh, ${activeFrame.preferredHeight}px)`,
            display: 'flex',
            transformStyle: 'preserve-3d',
            boxShadow: opened
              ? '0 60px 160px rgba(0,0,0,0.9), 0 24px 56px rgba(0,0,0,0.65), 0 8px 16px rgba(0,0,0,0.4), inset 0 0 2px rgba(237,229,213,0.08)'
              : '0 50px 140px rgba(0,0,0,0.95), 0 20px 50px rgba(0,0,0,0.7), 0 6px 14px rgba(0,0,0,0.45)',
            borderRadius: '2px 6px 6px 2px',
            transform: opened ? 'rotateX(0deg) rotateY(0deg)' : 'rotateX(-3deg) rotateY(3deg)',
            transition: 'transform 0.7s ease, width 0.55s ease, height 0.55s ease',
          }}
        >
          {/* Back cover / book body color (always visible as back layer) */}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, #3D1F0B, #2C1208)', borderRadius: 'inherit', zIndex: 0 }} />

          {/* ── Open spread (always rendered, behind cover) ── */}
          <>
            {/* Left page */}
            <div style={{ flex: 1, position: 'relative', zIndex: 1 }}>
              <PageWrapper side="left" inert={!opened || flipping}>
                <PageContent def={leftDef} spreadDensity={activeFrame.pageDensity} />
              </PageWrapper>
            </div>

            {/* Spine - More prominent with depth */}
            <div style={{
              width: 'clamp(18px, 2.5%, 32px)',
              flexShrink: 0,
              position: 'relative',
              zIndex: 2,
              background: 'linear-gradient(90deg, #0D0603 0%, #1E0D06 30%, #2A140A 50%, #1E0D06 70%, #0D0603 100%)',
              boxShadow: 'inset -3px 0 12px rgba(0,0,0,0.6), inset 3px 0 12px rgba(0,0,0,0.5), inset 0 0 1px rgba(237,229,213,0.06)',
            }}>
              <div style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: '50%',
                width: '1px',
                background: 'linear-gradient(to bottom, transparent 0%, rgba(237,229,213,0.08) 50%, transparent 100%)',
                transform: 'translateX(-50%)',
              }} />
            </div>

            {/* Right page */}
            <div style={{ flex: 1, position: 'relative', zIndex: 1 }}>
              <PageWrapper side="right" inert={!opened || flipping}>
                <PageContent def={rightDef} spreadDensity={activeFrame.pageDensity} />
              </PageWrapper>
            </div>

            {/* ── Turning page (only when flipping) ── */}
            {flipping && (
              <div
                ref={turningRef}
                style={{
                  position: 'absolute',
                  top: 0,
                  height: '100%',
                  width: 'calc(50% + 1px)',
                  ...(flipDir === 'fwd' ? { right: 0 } : { left: 0 }),
                  transformStyle: 'preserve-3d',
                  zIndex: 12,
                }}
              >
                {/* Front face */}
                <div style={{ position: 'absolute', inset: 0, background: PAGE, borderRadius: flipDir === 'fwd' ? '0 5px 5px 0' : '2px 0 0 2px', overflow: 'hidden', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}>
                  <PageContent def={flipDir === 'fwd' ? spreads[current].right : spreads[current].left} spreadDensity={spreads[current]?.frame?.pageDensity ?? DEFAULT_SPREAD_FRAME.pageDensity} />
                  {/* Page lift shadow */}
                  <div style={{ position: 'absolute', inset: 0, background: flipDir === 'fwd' ? 'linear-gradient(to left, rgba(44,26,14,0.13) 0%, transparent 50%)' : 'linear-gradient(to right, rgba(44,26,14,0.13) 0%, transparent 50%)', pointerEvents: 'none' }} />
                </div>

                {/* Back face */}
                <div style={{ position: 'absolute', inset: 0, background: PAGE, borderRadius: flipDir === 'fwd' ? '2px 0 0 2px' : '0 5px 5px 0', overflow: 'hidden', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
                  <PageContent
                    def={flipDir === 'fwd' ? spreads[current + 1].left : spreads[current - 1].right}
                    spreadDensity={(flipDir === 'fwd' ? spreads[current + 1]?.frame : spreads[current - 1]?.frame)?.pageDensity ?? DEFAULT_SPREAD_FRAME.pageDensity}
                  />
                  <div style={{ position: 'absolute', inset: 0, background: flipDir === 'fwd' ? 'linear-gradient(to right, rgba(44,26,14,0.1) 0%, transparent 50%)' : 'linear-gradient(to left, rgba(44,26,14,0.1) 0%, transparent 50%)', pointerEvents: 'none' }} />
                </div>
              </div>
            )}
          </>

          {/* ── Closed cover (on top, removed after open) ── */}
          {!opened && (
            <div
              ref={coverRef}
              onClick={openBook}
              style={{
                position: 'absolute', inset: 0, zIndex: 20,
                background: 'linear-gradient(135deg, #3E2110 0%, #2C1208 45%, #1A0A03 100%)',
                borderRadius: 'inherit',
                cursor: opening ? 'default' : 'pointer',
                transformStyle: 'preserve-3d',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                boxShadow: 'inset 0 0 40px rgba(0,0,0,0.6)',
              }}
            >
              {/* Double border frame with premium feel */}
              <div style={{ position: 'absolute', inset: '14px', border: '1px solid rgba(212,197,176,0.18)', borderRadius: '1px', pointerEvents: 'none' }} />
              <div style={{ position: 'absolute', inset: '19px', border: '1px solid rgba(212,197,176,0.08)', borderRadius: '1px', pointerEvents: 'none' }} />

              {/* Spine line */}
              <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 'clamp(18px, 2.5%, 32px)', background: 'linear-gradient(to right, #0A0603, #1a0a04, #0A0603)', borderRight: '1px solid rgba(212,197,176,0.12)' }} />

              {/* Cover title */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
                <div style={{ width: '28px', height: '1px', background: 'rgba(212,197,176,0.22)' }} />
                <div style={{ width: '3px', height: '3px', borderRadius: '50%', background: 'rgba(212,197,176,0.28)' }} />
                <div style={{ width: '28px', height: '1px', background: 'rgba(212,197,176,0.22)' }} />
              </div>
              <h1 style={{ fontFamily: 'var(--font-playfair), serif', fontSize: 'clamp(2rem, 3.6vw, 3rem)', fontWeight: 400, fontStyle: 'italic', color: 'rgba(212,197,176,0.95)', lineHeight: 1.1, textAlign: 'center', marginBottom: '28px', letterSpacing: '0.02em', userSelect: 'none' }}>
                Nuestra<br />Historia
              </h1>
              
              <div style={{ width: '44px', height: '1px', background: 'rgba(212,197,176,0.2)', marginBottom: '28px' }} />

              {!opening && (
                <p style={{ fontFamily: 'var(--font-cormorant), serif', fontSize: '0.6rem', letterSpacing: '0.38em', textTransform: 'uppercase', color: 'rgba(212,197,176,0.36)', animation: 'book-pulse 2.6s ease-in-out infinite', userSelect: 'none' }}>
                  Abrir
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ── Navigation — only shown after the auto sequence finishes ── */}
      {opened && !sequenceActive && (
        <>
          <button
            onClick={flipBackward}
            disabled={!canBwd || flipping}
            aria-label="Página anterior"
            style={{
              position: 'fixed',
              left: 'max(14px, 1.8vw)',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'none',
              border: 'none',
              padding: '16px',
              cursor: canBwd && !flipping ? 'pointer' : 'default',
              opacity: canBwd && !flipping ? 0.7 : 0.15,
              transition: 'all 0.3s ease',
              filter: canBwd && !flipping ? 'drop-shadow(0 2px 6px rgba(0,0,0,0.3))' : 'none',
            }}
            onMouseEnter={(e) => {
              if (canBwd && !flipping) {
                e.currentTarget.style.opacity = '0.95'
                e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)'
              }
            }}
            onMouseLeave={(e) => {
              if (canBwd && !flipping) {
                e.currentTarget.style.opacity = '0.7'
                e.currentTarget.style.transform = 'translateY(-50%) scale(1)'
              }
            }}
          >
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="rgba(212,197,176,0.95)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="17 21 11 14 17 7" />
            </svg>
          </button>

          <button
            onClick={flipForward}
            disabled={!canFwd || flipping}
            aria-label="Página siguiente"
            style={{
              position: 'fixed',
              right: 'max(14px, 1.8vw)',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'none',
              border: 'none',
              padding: '16px',
              cursor: canFwd && !flipping ? 'pointer' : 'default',
              opacity: canFwd && !flipping ? 0.7 : 0.15,
              transition: 'all 0.3s ease',
              filter: canFwd && !flipping ? 'drop-shadow(0 2px 6px rgba(0,0,0,0.3))' : 'none',
            }}
            onMouseEnter={(e) => {
              if (canFwd && !flipping) {
                e.currentTarget.style.opacity = '0.95'
                e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)'
              }
            }}
            onMouseLeave={(e) => {
              if (canFwd && !flipping) {
                e.currentTarget.style.opacity = '0.7'
                e.currentTarget.style.transform = 'translateY(-50%) scale(1)'
              }
            }}
          >
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="rgba(212,197,176,0.95)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="11 7 17 14 11 21" />
            </svg>
          </button>

          {/* Spread counter */}
          <div style={{ position: 'fixed', bottom: 'max(18px, 2.5vh)', left: '50%', transform: 'translateX(-50%)', fontFamily: 'var(--font-cormorant), serif', fontSize: '0.62rem', letterSpacing: '0.28em', color: 'rgba(212,197,176,0.35)', userSelect: 'none' }}>
            {current + 1} / {total}
          </div>
        </>
      )}
    </div>
  )
}
