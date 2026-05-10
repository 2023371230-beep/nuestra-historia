import type { ChapterImage } from '@/types'
import { inicio, viajes, momentos, final } from './images'

export type PageLayout =
  | 'title'
  | 'chapter'
  | 'single'
  | 'duo'        // 2 fotos apiladas vertical
  | 'duo-row'    // 2 fotos lado a lado (paisaje)
  | 'trio'       // grande arriba, 2 pequeñas abajo
  | 'trio-left'  // grande izquierda, 2 apiladas derecha
  | 'quad'       // cuadrícula 2×2
  | 'quote'
  | 'video'
  | 'closing'
  | 'blank'

export type ImageOrientation = 'portrait' | 'landscape' | 'panorama' | 'mixed'
export type ImageEmphasis = 'hero' | 'balanced' | 'collage'
export type CropStrategy = 'focus-cover' | 'soft-cover' | 'contain-safe'
export type PageDensity = 'airy' | 'balanced' | 'dense'

export interface SpreadFrame {
  layoutType: 'narrative' | 'hero-wide' | 'vertical-story' | 'collage-mix' | 'balanced-grid'
  aspectRatio: number
  preferredWidth: number
  preferredHeight: number
  imageOrientation: ImageOrientation
  imageEmphasis: ImageEmphasis
  pageDensity: PageDensity
}

export interface PageDef {
  layout: PageLayout
  photos?: ChapterImage[]
  quote?: string
  chapterNum?: string
  chapterTitle?: string
  imageOrientation?: ImageOrientation
  imageEmphasis?: ImageEmphasis
  cropStrategy?: CropStrategy
  pageDensity?: PageDensity
  videoSrc?: string  // For video pages
}

export interface Spread {
  id: string
  left: PageDef
  right: PageDef
  frame?: SpreadFrame
}

const frame = (cfg: SpreadFrame): SpreadFrame => cfg

const ini = inicio   // 5  fotos (0–4)
const via = viajes   // 18 fotos (0–17)
const mom = momentos // 22 fotos (0–21)
const fin = final    // 11 fotos (0–10) + 2 new from Foto final

export const spreads: Spread[] = [
  // ── 0  CAPÍTULO I — intro ────────────────────────────────────────────────────
  {
    id: 's-cap-i',
    frame: frame({
      layoutType: 'narrative',
      aspectRatio: 1.52,
      preferredWidth: 900,
      preferredHeight: 592,
      imageOrientation: 'mixed',
      imageEmphasis: 'balanced',
      pageDensity: 'airy',
    }),
    left: { layout: 'chapter', chapterNum: 'I', chapterTitle: 'El principio' },
    right: {
      layout: 'quote',
      quote: 'No tenía todas las fotos del mundo…\npero sí suficientes para recordar\ncómo empezó todo.',
    },
  },

  // ── 1  Inicio: hero + primer par ─────────────────────────────────────────────
  {
    id: 's-inicio-1',
    frame: frame({
      layoutType: 'vertical-story',
      aspectRatio: 1.4,
      preferredWidth: 860,
      preferredHeight: 616,
      imageOrientation: 'portrait',
      imageEmphasis: 'hero',
      pageDensity: 'balanced',
    }),
    left:  { layout: 'single', photos: [ini[0]], imageOrientation: 'portrait', imageEmphasis: 'hero', cropStrategy: 'focus-cover' },
    right: { layout: 'duo',    photos: [ini[1], ini[2]], imageOrientation: 'portrait', pageDensity: 'balanced', cropStrategy: 'soft-cover' },
  },

  // ── 2  Inicio: par del mismo día + primera foto de viajes (puente) ───────────
  {
    id: 's-inicio-2',
    frame: frame({
      layoutType: 'vertical-story',
      aspectRatio: 1.42,
      preferredWidth: 870,
      preferredHeight: 612,
      imageOrientation: 'portrait',
      imageEmphasis: 'balanced',
      pageDensity: 'balanced',
    }),
    left:  { layout: 'duo',    photos: [ini[3], ini[4]], imageOrientation: 'portrait', cropStrategy: 'soft-cover' },
    right: { layout: 'single', photos: [via[0]], imageOrientation: 'portrait', imageEmphasis: 'hero', cropStrategy: 'focus-cover' },
  },

  // ── 3  CAPÍTULO II — intro ───────────────────────────────────────────────────
  {
    id: 's-cap-ii',
    frame: frame({
      layoutType: 'narrative',
      aspectRatio: 1.52,
      preferredWidth: 900,
      preferredHeight: 592,
      imageOrientation: 'mixed',
      imageEmphasis: 'balanced',
      pageDensity: 'airy',
    }),
    left: { layout: 'chapter', chapterNum: 'II', chapterTitle: 'Nuestros viajes' },
    right: {
      layout: 'quote',
      quote: 'y entre tantos días normales…\nterminaste siendo lo mejor\nque me pasó.',
    },
  },

  // ── 4  Viajes: trio + duo  (via 1–5) ─────────────────────────────────────────
  {
    id: 's-viajes-1',
    frame: frame({
      layoutType: 'balanced-grid',
      aspectRatio: 1.62,
      preferredWidth: 940,
      preferredHeight: 596,
      imageOrientation: 'mixed',
      imageEmphasis: 'balanced',
      pageDensity: 'balanced',
    }),
    left:  { layout: 'trio', photos: [via[2], via[3], via[1]], imageOrientation: 'mixed', cropStrategy: 'focus-cover' },
    right: { layout: 'duo',  photos: [via[4], via[5]], imageOrientation: 'portrait', cropStrategy: 'soft-cover' },
  },

  // ── 5  Viajes: duo-row + trio  (via 6–10) ────────────────────────────────────
  {
    id: 's-viajes-2',
    frame: frame({
      layoutType: 'hero-wide',
      aspectRatio: 1.76,
      preferredWidth: 980,
      preferredHeight: 586,
      imageOrientation: 'landscape',
      imageEmphasis: 'hero',
      pageDensity: 'balanced',
    }),
    left:  { layout: 'duo-row', photos: [via[7], via[6]], imageOrientation: 'landscape', imageEmphasis: 'hero', cropStrategy: 'focus-cover' },
    right: { layout: 'trio',    photos: [via[8], via[9], via[10]], imageOrientation: 'mixed', cropStrategy: 'soft-cover' },
  },

  // ── 6  Viajes: hero solo + trio-left  (via 11–14) ───────────────────────────
  {
    id: 's-viajes-3',
    frame: frame({
      layoutType: 'vertical-story',
      aspectRatio: 1.46,
      preferredWidth: 885,
      preferredHeight: 606,
      imageOrientation: 'portrait',
      imageEmphasis: 'hero',
      pageDensity: 'balanced',
    }),
    left:  { layout: 'single',    photos: [via[11]], imageOrientation: 'portrait', imageEmphasis: 'hero', cropStrategy: 'focus-cover' },
    right: { layout: 'trio-left', photos: [via[12], via[13], via[14]], imageOrientation: 'mixed', pageDensity: 'dense', cropStrategy: 'soft-cover' },
  },

  // ── 7  Viajes cierre: duo + hero solo  (via 15–17) ──────────────────────────
  {
    id: 's-viajes-4',
    frame: frame({
      layoutType: 'vertical-story',
      aspectRatio: 1.46,
      preferredWidth: 885,
      preferredHeight: 606,
      imageOrientation: 'portrait',
      imageEmphasis: 'balanced',
      pageDensity: 'balanced',
    }),
    left:  { layout: 'duo',    photos: [via[15], via[16]], imageOrientation: 'portrait', cropStrategy: 'soft-cover' },
    right: { layout: 'single', photos: [via[17]], imageOrientation: 'portrait', imageEmphasis: 'hero', cropStrategy: 'focus-cover' },
  },

  // ── 8  CAPÍTULO III — intro ──────────────────────────────────────────────────
  {
    id: 's-cap-iii',
    frame: frame({
      layoutType: 'narrative',
      aspectRatio: 1.52,
      preferredWidth: 900,
      preferredHeight: 592,
      imageOrientation: 'mixed',
      imageEmphasis: 'balanced',
      pageDensity: 'airy',
    }),
    left: { layout: 'chapter', chapterNum: 'III', chapterTitle: 'Momentos random' },
    right: {
      layout: 'quote',
      quote: 'los momentos más simples…\nterminaron siendo mis favoritos\ncontigo.',
    },
  },

  // ── 9  Momentos: trio-left + video  (mom 0–2, video 1) ──────────────────────
  {
    id: 's-momentos-1',
    frame: frame({
      layoutType: 'balanced-grid',
      aspectRatio: 1.54,
      preferredWidth: 915,
      preferredHeight: 594,
      imageOrientation: 'mixed',
      imageEmphasis: 'balanced',
      pageDensity: 'balanced',
    }),
    left:  { layout: 'trio-left', photos: [mom[0], mom[1], mom[2]], imageOrientation: 'mixed', pageDensity: 'dense', cropStrategy: 'soft-cover' },
    right: { layout: 'video', videoSrc: '/videos/momentos-1.mp4' },
  },

  // ── 10 Momentos: duo-row + trio  (mom 3–7) ────────────────────────────────────
  {
    id: 's-momentos-2',
    frame: frame({
      layoutType: 'hero-wide',
      aspectRatio: 1.76,
      preferredWidth: 980,
      preferredHeight: 586,
      imageOrientation: 'landscape',
      imageEmphasis: 'hero',
      pageDensity: 'balanced',
    }),
    left:  { layout: 'duo-row', photos: [mom[3],  mom[4]], imageOrientation: 'landscape', imageEmphasis: 'hero', cropStrategy: 'focus-cover' },
    right: { layout: 'trio',    photos: [mom[5],  mom[6],  mom[7]], imageOrientation: 'mixed', cropStrategy: 'soft-cover' },
  },

  // ── 11 Momentos: quad + video  (mom 8–11, video 2) ────────────────────────────
  {
    id: 's-momentos-3',
    frame: frame({
      layoutType: 'collage-mix',
      aspectRatio: 1.66,
      preferredWidth: 954,
      preferredHeight: 590,
      imageOrientation: 'mixed',
      imageEmphasis: 'collage',
      pageDensity: 'dense',
    }),
    left:  { layout: 'quad', photos: [mom[8], mom[9], mom[10], mom[11]], imageOrientation: 'mixed', imageEmphasis: 'collage', pageDensity: 'dense', cropStrategy: 'soft-cover' },
    right: { layout: 'video', videoSrc: '/videos/momentos-2.mp4' },
  },

  // ── 12 Momentos: trio-left + video  (mom 12–14, video 3) ─────────────────────
  {
    id: 's-momentos-4',
    frame: frame({
      layoutType: 'balanced-grid',
      aspectRatio: 1.52,
      preferredWidth: 910,
      preferredHeight: 596,
      imageOrientation: 'mixed',
      imageEmphasis: 'balanced',
      pageDensity: 'balanced',
    }),
    left:  { layout: 'trio-left', photos: [mom[12], mom[13], mom[14]], imageOrientation: 'mixed', cropStrategy: 'soft-cover' },
    right: { layout: 'video', videoSrc: '/videos/momentos-3.mp4' },
  },

  // ── 13 Momentos: duo + video  (mom 15–16, video 4) ─────────────────────────────
  {
    id: 's-momentos-5',
    frame: frame({
      layoutType: 'balanced-grid',
      aspectRatio: 1.52,
      preferredWidth: 910,
      preferredHeight: 596,
      imageOrientation: 'mixed',
      imageEmphasis: 'balanced',
      pageDensity: 'balanced',
    }),
    left:  { layout: 'duo', photos: [mom[15], mom[16]], imageOrientation: 'mixed', cropStrategy: 'soft-cover' },
    right: { layout: 'video', videoSrc: '/videos/momentos-4.mp4' },
  },

  // ── 14 Momentos: trio-left + video  (mom 17–19, video 5) ──────────────────────
  {
    id: 's-momentos-6',
    frame: frame({
      layoutType: 'balanced-grid',
      aspectRatio: 1.52,
      preferredWidth: 910,
      preferredHeight: 596,
      imageOrientation: 'mixed',
      imageEmphasis: 'balanced',
      pageDensity: 'balanced',
    }),
    left:  { layout: 'trio-left', photos: [mom[17], mom[18], mom[19]], imageOrientation: 'mixed', cropStrategy: 'soft-cover' },
    right: { layout: 'video', videoSrc: '/videos/momentos-5.mp4' },
  },

  // ── 15 Momentos cierre: single + single  (mom 21, mom 20) ────────────────────
  {
    id: 's-momentos-7',
    frame: frame({
      layoutType: 'balanced-grid',
      aspectRatio: 1.52,
      preferredWidth: 910,
      preferredHeight: 596,
      imageOrientation: 'portrait',
      imageEmphasis: 'balanced',
      pageDensity: 'balanced',
    }),
    left:  { layout: 'single', photos: [mom[21]], imageOrientation: 'portrait', imageEmphasis: 'balanced', cropStrategy: 'contain-safe' },
    right: { layout: 'single', photos: [mom[20]], imageOrientation: 'portrait', imageEmphasis: 'balanced', cropStrategy: 'contain-safe' },
  },

  // ── 16 CAPÍTULO IV — intro ───────────────────────────────────────────────────
  {
    id: 's-cap-iv',
    frame: frame({
      layoutType: 'narrative',
      aspectRatio: 1.52,
      preferredWidth: 900,
      preferredHeight: 592,
      imageOrientation: 'mixed',
      imageEmphasis: 'balanced',
      pageDensity: 'airy',
    }),
    left: { layout: 'chapter', chapterNum: 'IV', chapterTitle: 'Y aquí seguimos' },
    right: {
      layout: 'quote',
      quote: 'y si volviera a empezar…\nte volvería a elegir a ti.',
    },
  },

  // ── 17 Final: hero sola + quad  (fin 0–2, 4–5) ───────────────────────────────
  {
    id: 's-final-1',
    frame: frame({
      layoutType: 'balanced-grid',
      aspectRatio: 1.54,
      preferredWidth: 915,
      preferredHeight: 594,
      imageOrientation: 'mixed',
      imageEmphasis: 'hero',
      pageDensity: 'balanced',
    }),
    left:  { layout: 'single', photos: [fin[0]], imageOrientation: 'portrait', imageEmphasis: 'hero', cropStrategy: 'focus-cover' },
    right: { layout: 'quad',   photos: [fin[1], fin[2], fin[4], fin[5]], imageOrientation: 'mixed', imageEmphasis: 'collage', pageDensity: 'dense', cropStrategy: 'soft-cover' },
  },

  // ── 18 Final: duo (portrait) + trio-left  (fin 6–10) ────────────────────────
  {
    id: 's-final-2',
    frame: frame({
      layoutType: 'vertical-story',
      aspectRatio: 1.46,
      preferredWidth: 885,
      preferredHeight: 606,
      imageOrientation: 'portrait',
      imageEmphasis: 'balanced',
      pageDensity: 'balanced',
    }),
    left:  { layout: 'duo',       photos: [fin[6],  fin[9]], imageOrientation: 'portrait', imageEmphasis: 'balanced', cropStrategy: 'soft-cover' },
    right: { layout: 'trio-left', photos: [fin[7],  fin[8], fin[10]], imageOrientation: 'mixed', cropStrategy: 'soft-cover' },
  },

  // ── 19 Final cierre: hero solo + frase  (fin[3]) ─────────────────────────────
  {
    id: 's-final-3',
    frame: frame({
      layoutType: 'vertical-story',
      aspectRatio: 1.4,
      preferredWidth: 860,
      preferredHeight: 616,
      imageOrientation: 'portrait',
      imageEmphasis: 'hero',
      pageDensity: 'airy',
    }),
    left: { layout: 'single', photos: [fin[3]], imageOrientation: 'portrait', imageEmphasis: 'hero', cropStrategy: 'focus-cover' },
    right: {
      layout: 'quote',
      quote: 'Gracias por cada uno\nde estos momentos.\n\nEres mi parte favorita\nde la historia.',
    },
  },

  // ── 20 FINAL CLOSING: Dos fotos finales ────────────────────────────────────────
  {
    id: 's-final-closing',
    frame: frame({
      layoutType: 'balanced-grid',
      aspectRatio: 1.54,
      preferredWidth: 915,
      preferredHeight: 594,
      imageOrientation: 'mixed',
      imageEmphasis: 'hero',
      pageDensity: 'balanced',
    }),
    left:  { layout: 'single', photos: [fin[11]], imageOrientation: 'portrait', imageEmphasis: 'hero', cropStrategy: 'focus-cover' },
    right: { layout: 'single', photos: [fin[12]], imageOrientation: 'portrait', imageEmphasis: 'hero', cropStrategy: 'focus-cover' },
  },
]
