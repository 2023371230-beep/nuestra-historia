// Video metadata for momentos section
export const MOMENTOS_VIDEOS = [
  {
    id: 'memory-1',
    src: '/videos/memory-1.mp4',
    alt: 'Un recuerdo compartido',
    spreadIndex: 9, // Spread with momentos 1 + video
  },
  {
    id: 'memory-2',
    src: '/videos/memory-2.mp4',
    alt: 'Momento especial',
    spreadIndex: 11, // Spread with momentos 3 + video
  },
  {
    id: 'memory-3',
    src: '/videos/memory-3.mp4',
    alt: 'Nuestro viaje',
    spreadIndex: 13, // Spread with momentos 5 + video
  },
  {
    id: 'memory-4',
    src: '/videos/memory-4.mp4',
    alt: 'Final cinematográfico',
    spreadIndex: 18, // Last video spread
  },
]

// Get video for specific spread
export function getVideoForSpread(spreadIndex: number) {
  return MOMENTOS_VIDEOS.find(v => v.spreadIndex === spreadIndex)
}

// Get all video metadata
export function getAllVideos() {
  return MOMENTOS_VIDEOS
}
