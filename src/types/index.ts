export interface ChapterImage {
  src: string
  alt: string
  pos?: string  // CSS object-position, e.g. '50% 18%'
  fit?: 'cover' | 'contain'
  emphasis?: 'high' | 'medium' | 'low'
  weight?: number
}

export type ChapterId = 'inicio' | 'viajes' | 'momentos' | 'final'

export interface Chapter {
  id: ChapterId
  label: string
  images: ChapterImage[]
}

export type BookState = 'closed' | 'opening' | 'open'
