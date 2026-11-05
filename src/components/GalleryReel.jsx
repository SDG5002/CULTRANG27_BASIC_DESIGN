import { useEffect, useRef, useState } from 'react'

// Demo gallery photos (swap these for real event photos — e.g. add files to public/gallery/)
export const GALLERY_PHOTOS = [
  { src: '/assets/coding/chat-gpt-image-sep252026021918-pm1.png', alt: 'Code Rush poster' },
  { src: '/assets/cultural-events/chat-gpt-image-sep282026032144-pm1.png', alt: 'Cultural island' },
  { src: '/assets/home/chat-gpt-image-sep242026120302-am1.png', alt: 'Technical planet', fit: 'contain' },
  { src: '/assets/taurus/colorful-taurus-bull-constellation-sticker1.png', alt: 'Taurus' },
  { src: '/assets/home/screenshot202609130906352.png', alt: 'Cultrang merch' },
  { src: '/assets/coding/chat-gpt-image-sep252026032149-pm1.png', alt: 'FizzBuzz poster' },
  { src: '/assets/about/woman-on-clouds-with-glowing-fingertip-and-lotus1.png', alt: 'Cosmic mystery' },
  { src: '/assets/technical-events/floating-island.png', alt: 'Technical island' },
]

// Geometry of the film-strip image (vintage-sepia-filmstrip-frame2.png), in image px.
const IMG_W = 2172
const IMG_H = 724
// One seamless period: starts at a frame divider and spans exactly 12 sprocket holes.
const TILE_X0 = 445
const TILE_W = 815.4
// Transparent frame windows inside one period (x ranges) and their vertical extent.
const FRAME_X = [
  [469, 863],
  [887, 1260.4],
]
const FRAME_Y = [259, 477]

/**
 * A film strip that runs continuously with photos showing through its frames.
 * `height` is the displayed height of the strip image in design px (the strip
 * itself occupies the middle ~half of that). Hovering a photo pauses it.
 */
export function PhotoFilmstrip({
  src,
  height,
  width,
  photos = GALLERY_PHOTOS,
  secondsPerTile = 2.6,
  className = '',
  style,
}) {
  const k = height / IMG_H
  const tileW = TILE_W * k
  const framesPerTile = FRAME_X.length
  const tilesPerLoop = photos.length / framesPerTile // photos repeat exactly once per loop
  const loops = Math.ceil((width + tileW * tilesPerLoop) / (tileW * tilesPerLoop))
  const tileCount = tilesPerLoop * Math.max(2, loops)

  const tiles = Array.from({ length: tileCount }, (_, t) => (
    <div key={t} className="relative shrink-0 overflow-hidden" style={{ width: tileW, height }}>
      {FRAME_X.map(([x0, x1], f) => {
        const photo = photos[(t * framesPerTile + f) % photos.length]
        return (
          <div
            key={f}
            className="filmstrip-photo pointer-events-auto absolute overflow-hidden bg-[#140a07]"
            style={{
              left: (x0 - TILE_X0) * k - 2,
              width: (x1 - x0) * k + 4,
              top: FRAME_Y[0] * k - 2,
              height: (FRAME_Y[1] - FRAME_Y[0]) * k + 4,
            }}
          >
            <img
              alt={photo.alt}
              src={photo.src}
              className={`size-full max-w-none sepia-[0.15] ${photo.fit === 'contain' ? 'object-contain p-[4px]' : 'object-cover'}`}
            />
          </div>
        )
      })}
      <img
        alt=""
        src={src}
        className="pointer-events-none absolute top-0 max-w-none"
        style={{ left: -TILE_X0 * k, width: IMG_W * k, height }}
      />
    </div>
  ))

  return (
    <div className={`filmstrip pointer-events-none absolute overflow-hidden ${className}`} style={{ width, height, ...style }}>
      <div
        className="filmstrip-track flex"
        style={{ '--tile-w': `${tileW * tilesPerLoop}px`, animationDuration: `${secondsPerTile * tilesPerLoop}s` }}
      >
        {tiles}
      </div>
    </div>
  )
}

const VIDEO_SRC = '/media/gallery-reel.mp4'
const VIDEO_ASPECT = 1100 / 2262 // height / width of the recording

/** Video "projected" onto a cinema screen: fits the screen width, letterboxed, with a sound toggle. */
export function ProjectedVideo({ left, top, width, height }) {
  const ref = useRef(null)
  const [muted, setMuted] = useState(true)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    v.muted = muted
    if (v.paused) v.play().catch(() => {})
  }, [muted])
  const videoH = width * VIDEO_ASPECT
  return (
    <div className="absolute overflow-hidden" style={{ left, top, width, height }} data-name="Projected video">
      <video
        ref={ref}
        className="projected-video absolute left-0 object-cover"
        style={{ top: (height - videoH) / 2, width, height: videoH }}
        src={VIDEO_SRC}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />
      <div className="projected-vignette pointer-events-none absolute inset-0" />
      <button
        type="button"
        onClick={() => setMuted((m) => !m)}
        className="projector-sound absolute bottom-[12px] right-[12px]"
        aria-label={muted ? 'Turn sound on' : 'Mute'}
      >
        {muted ? '🔇 Sound off' : '🔊 Sound on'}
      </button>
    </div>
  )
}
