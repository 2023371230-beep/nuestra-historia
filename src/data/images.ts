import type { ChapterImage, Chapter } from '@/types'

// pos = CSS object-position. Defaults: WA photos '50% 18%' (portrait people),
// IMG_ gallery '50% 20%', PXL_ Pixel '50% 22%', Screenshots '50% 50%'.
// Adjust per photo after visual review.

const inicio: ChapterImage[] = [
  { src: '/images/inicio/IMG_20240207_135702.jpg',          alt: 'Inicio', pos: '50% 16%', emphasis: 'high', weight: 1.15 },
  { src: '/images/inicio/IMG_20240308_141709.jpg',          alt: 'Inicio', pos: '50% 12%', emphasis: 'medium' },
  { src: '/images/inicio/IMG_20240619_175949.jpg',          alt: 'Inicio', pos: '50% 22%', emphasis: 'medium' },
  { src: '/images/inicio/IMG_20240727_202849.jpg',          alt: 'Inicio', pos: '50% 35%', emphasis: 'high', weight: 1.1 },
  { src: '/images/inicio/PXL_20240727_204739627.MP.jpg',    alt: 'Inicio', pos: '50% 30%', emphasis: 'medium' },
]

const viajes: ChapterImage[] = [
  { src: '/images/viajes/IMG-20241006-WA0000.jpg',                                          alt: 'Viaje', pos: '50% 18%', emphasis: 'high', weight: 1.1 },
  { src: '/images/viajes/IMG-20241211-WA0215.jpg',                                          alt: 'Viaje', pos: '50% 20%', emphasis: 'medium' },
  { src: '/images/viajes/IMG-20250406-WA0046.jpg',                                          alt: 'Viaje', pos: '50% 18%', emphasis: 'high', weight: 1.15 },
  { src: '/images/viajes/IMG-20250406-WA0052.jpg',                                          alt: 'Viaje', pos: '50% 18%', emphasis: 'medium' },
  { src: '/images/viajes/IMG-20250615-WA0008.jpg',                                          alt: 'Viaje', pos: '50% 35%', emphasis: 'medium' },
  { src: '/images/viajes/IMG-20251227-WA0028.jpg',                                          alt: 'Viaje', pos: '50% 32%', emphasis: 'medium' },
  { src: '/images/viajes/IMG_20241118_162557.jpg',                                           alt: 'Viaje', pos: '50% 18%', emphasis: 'medium' },
  { src: '/images/viajes/IMG_20241217_202754.jpg',                                           alt: 'Viaje', pos: '50% 25%', emphasis: 'high', weight: 1.15 },
  { src: '/images/viajes/IMG_20250130_174410.jpg',                                           alt: 'Viaje', pos: '50% 20%', emphasis: 'medium' },
  { src: '/images/viajes/IMG_20250314_213101.jpg',                                           alt: 'Viaje', pos: '50% 18%', emphasis: 'medium' },
  { src: '/images/viajes/IMG_20250707_140226.jpg',                                           alt: 'Viaje', pos: '50% 28%', emphasis: 'medium' },
  { src: '/images/viajes/IMG_20250707_140645.jpg',                                           alt: 'Viaje', pos: '50% 32%', fit: 'contain', emphasis: 'high', weight: 1.1 },
  { src: '/images/viajes/IMG_20250804_174145.jpg',                                           alt: 'Viaje', pos: '50% 22%', emphasis: 'medium' },
  { src: '/images/viajes/PXL_20241126_180228126.MP.jpg',                                    alt: 'Viaje', pos: '50% 22%', emphasis: 'medium' },
  { src: '/images/viajes/PXL_20241211_180057360.MP.jpg',                                    alt: 'Viaje', pos: '50% 18%', emphasis: 'medium' },
  { src: '/images/viajes/PXL_20251211_015927976.jpg',                                       alt: 'Viaje', pos: '50% 20%', emphasis: 'high', weight: 1.1 },
  { src: '/images/viajes/PXL_20251227_130758583.jpg',                                       alt: 'Viaje', pos: '50% 22%', emphasis: 'medium' },
  { src: '/images/viajes/PXL_20260312_172030680.jpg',                                       alt: 'Viaje', pos: '50% 20%', emphasis: 'high', weight: 1.05 },
]

const momentos: ChapterImage[] = [
  { src: '/images/momentos/IMG-20241110-WA0012.jpg',                                               alt: 'Momento', pos: '50% 35%', fit: 'cover', emphasis: 'high' },
  { src: '/images/momentos/IMG-20251227-WA0018.jpeg',                                              alt: 'Momento', pos: '50% 32%', fit: 'contain', emphasis: 'medium' },
  { src: '/images/momentos/IMG-20260316-WA0067.jpg',                                               alt: 'Momento', pos: '50% 18%', emphasis: 'medium' },
  { src: '/images/momentos/IMG-20260316-WA0080.jpg',                                               alt: 'Momento', pos: '50% 50%', fit: 'contain', emphasis: 'medium' },
  { src: '/images/momentos/IMG-20260316-WA0082.jpg',                                               alt: 'Momento', pos: '50% 20%', emphasis: 'medium' },
  { src: '/images/momentos/IMG_20250214_234818.jpg',                                               alt: 'Momento', pos: '50% 15%', emphasis: 'high' },
  { src: '/images/momentos/IMG_20250315_182836.jpg',                                               alt: 'Momento', pos: '50% 20%', emphasis: 'medium' },
  { src: '/images/momentos/IMG_20250315_182847.jpg',                                               alt: 'Momento', pos: '50% 50%', fit: 'contain', emphasis: 'medium' },
  { src: '/images/momentos/IMG_20250315_224022.jpg',                                               alt: 'Momento', pos: '50% 28%', fit: 'cover', emphasis: 'medium' },
  { src: '/images/momentos/IMG_20250315_224025.jpg',                                               alt: 'Momento', pos: '50% 20%', emphasis: 'medium' },
  { src: '/images/momentos/IMG_20250317_083643.jpg',                                               alt: 'Momento', pos: '50% 25%', emphasis: 'medium' },
  { src: '/images/momentos/IMG_20250404_172341.jpg',                                               alt: 'Momento', pos: '50% 40%', fit: 'contain', emphasis: 'medium', weight: 1.0 },
  { src: '/images/momentos/IMG_20250518_000016.jpg',                                               alt: 'Momento', pos: '50% 18%', emphasis: 'medium' },
  { src: '/images/momentos/IMG_20250520_140844.jpg',                                               alt: 'Momento', pos: '50% 22%', emphasis: 'medium' },
  { src: '/images/momentos/IMG_20250725_203513.jpg',                                               alt: 'Momento', pos: '50% 20%', emphasis: 'medium' },
  { src: '/images/momentos/IMG_20251114_223746.jpg',                                               alt: 'Momento', pos: '50% 30%', fit: 'contain', emphasis: 'medium' },
  { src: '/images/momentos/PXL_20251208_221922462.jpg',                                           alt: 'Momento', pos: '50% 50%', fit: 'contain', emphasis: 'medium' },
  { src: '/images/momentos/PXL_20251214_190201917.jpg',                                           alt: 'Momento', pos: '50% 25%', fit: 'contain', emphasis: 'medium' },
  { src: '/images/momentos/PXL_20251228_170131877.jpg',                                           alt: 'Momento', pos: '50% 28%', fit: 'contain', emphasis: 'medium' },
  { src: '/images/momentos/PXL_20260214_065152703.jpg',                                           alt: 'Momento', pos: '50% 15%', emphasis: 'high' },
  { src: '/images/momentos/Screenshot_2025-11-30-21-40-59-341_com.facebook.katana.jpg',          alt: 'Momento', pos: '50% 50%', fit: 'contain', emphasis: 'low', weight: 0.92 },
  { src: '/images/momentos/Snapchat-1996220922.jpg',                                              alt: 'Momento', pos: '50% 50%', fit: 'contain', emphasis: 'medium' },
]

const final: ChapterImage[] = [
  { src: '/images/final/IMG-20250525-WA0004.jpg',    alt: 'Final', pos: '50% 30%', fit: 'cover', emphasis: 'medium' },
  { src: '/images/final/IMG-20250530-WA0006.jpg',    alt: 'Final', pos: '50% 18%', emphasis: 'medium' },
  { src: '/images/final/IMG-20250615-WA0011.jpg',    alt: 'Final', pos: '50% 18%', emphasis: 'medium' },
  { src: '/images/final/IMG-20260203-WA0089.jpeg',   alt: 'Final', pos: '50% 20%', emphasis: 'high', weight: 1.2 },
  { src: '/images/final/IMG-20260316-WA0104.jpg',    alt: 'Final', pos: '50% 18%', emphasis: 'medium' },
  { src: '/images/final/IMG_20241103_215438.jpg',    alt: 'Final', pos: '50% 28%', fit: 'contain', emphasis: 'high', weight: 1.12 },
  { src: '/images/final/IMG_20250125_200430.jpg',    alt: 'Final', pos: '50% 25%', fit: 'contain', emphasis: 'medium' },
  { src: '/images/final/IMG_20250530_115510.jpg',    alt: 'Final', pos: '50% 18%', emphasis: 'medium' },
  { src: '/images/final/IMG_20250627_212102.jpg',    alt: 'Final', pos: '50% 18%', emphasis: 'medium' },
  { src: '/images/final/PXL_20251214_183743219.jpg', alt: 'Final', pos: '50% 50%', fit: 'contain', emphasis: 'high', weight: 1.1 },
  { src: '/images/final/PXL_20260217_003614683.jpg', alt: 'Final', pos: '50% 18%', emphasis: 'high', weight: 1.05 },
  { src: '/images/final/IMG_20250422_151220.jpg',    alt: 'Final cierre', pos: '50% 15%', fit: 'cover', emphasis: 'high', weight: 1.15 },
  { src: '/images/final/Us_250808_130910.jpg',       alt: 'Final cierre', pos: '50% 18%', fit: 'cover', emphasis: 'high', weight: 1.15 },
]

export const chapters: Chapter[] = [
  { id: 'inicio',   label: 'El inicio',            images: inicio   },
  { id: 'viajes',   label: 'Nuestros viajes',       images: viajes   },
  { id: 'momentos', label: 'Momentos que guardo',   images: momentos },
  { id: 'final',    label: 'Y aquí seguimos',       images: final    },
]

export { inicio, viajes, momentos, final }
