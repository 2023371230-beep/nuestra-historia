'use client'

import { useEffect, useRef, useState, useCallback } from 'react'

export const MUSIC_SEEK_START = 94  // 1:34 — skip the intro, enter the mood

export function useAudioSync(src: string) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [currentTime, setCurrentTime] = useState(MUSIC_SEEK_START)

  useEffect(() => {
    if (!src) return

    // Create or reuse audio element
    let audio = audioRef.current
    if (!audio) {
      audio = new Audio()
      audio.crossOrigin = 'anonymous'
      audioRef.current = audio
    }

    audio.src = src
    audio.preload = 'auto'

    const onTime = () => setCurrentTime(audio.currentTime)
    const onCanPlay = () => {
      // Audio loaded successfully
      console.log('Audio ready:', src, 'Duration:', audio.duration)
    }

    audio.addEventListener('timeupdate', onTime)
    audio.addEventListener('canplay', onCanPlay)
    audio.addEventListener('error', (e) => {
      console.error('Audio error:', e, 'src:', src)
    })

    return () => {
      audio.removeEventListener('timeupdate', onTime)
      audio.removeEventListener('canplay', onCanPlay)
      audio.pause()
    }
  }, [src])

  const start = useCallback(async () => {
    const a = audioRef.current
    if (!a) return
    a.currentTime = MUSIC_SEEK_START
    try {
      await a.play()
      console.log('Audio playing from', MUSIC_SEEK_START, 'seconds')
    } catch (err) {
      console.error('Autoplay blocked:', err)
      // User gesture required — app will prompt user
    }
  }, [])

  return { currentTime, start }
}
