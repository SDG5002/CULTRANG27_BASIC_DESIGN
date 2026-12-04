// Figma: CULTRANG1 › /page-15 (Desktop 1280×696) — the GALLERY page.
// Photos run through the horizontal film strip, the wooden reel spins as it feeds the
// strip, and the projector plays the gallery video on the cinema screen.
import { useLayoutEffect, useState } from 'react'
import Artboard, { DESIGN_WIDTH } from '../components/Artboard'
import { PhotoFilmstrip, ProjectedVideo } from '../components/GalleryReel'
import { NAV_HEIGHT } from '../components/SiteNav'
import GalleryMobile from '../components/GalleryMobile'
import { useIsMobile } from '../components/useIsMobile'

const imgCrimsonWispsInTheDarkCosmos1 = '/assets/event-reel/crimson-wisps-in-the-dark-cosmos1.png'
const imgVintageOutdoorCinemaScreen1 = '/assets/event-reel/vintage-outdoor-cinema-screen1.png'
const imgVintageProjectorWithGoldenBeam1 = '/assets/event-reel/vintage-projector-with-golden-beam1.png'
const imgVintageSepiaFilmstripFrame2 = '/assets/event-reel/vintage-sepia-filmstrip-frame2.png'
const imgVintageWoodenFilmReel1 = '/assets/gallery/vintage-wooden-film-reel1.png'

/** Full-bleed background so the page fills any window shape. */
function GalleryBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-black" aria-hidden>
      <img alt="" src={imgCrimsonWispsInTheDarkCosmos1} className="absolute inset-0 size-full max-w-none object-cover object-[50%_70%]" />
    </div>
  )
}

const FRAME_H = 696
const REEL_SIZE = 270 // design px
const REEL_OFFSCREEN = 0.1 // share of the reel hanging past the right edge of the window
const STRIP_INTO_REEL = 0.4 // the film strip ends this far across the reel (short of the hub hole)
const STRIP_LEFT = -700

/**
 * x of the window's right edge in design px. The frame is scaled to fit (contain) below the navbar and
 * centred, so on wide windows there is extra room beside it; this mirrors Artboard's own maths.
 */
function useWindowRightEdge() {
  const measure = () => {
    if (typeof window === 'undefined') return DESIGN_WIDTH
    const w = document.documentElement.clientWidth
    const widthScale = w / DESIGN_WIDTH
    const scale = Math.min(widthScale, (window.innerHeight - NAV_HEIGHT * widthScale) / FRAME_H)
    return DESIGN_WIDTH + (w - DESIGN_WIDTH * scale) / 2 / scale
  }
  const [right, setRight] = useState(measure)
  useLayoutEffect(() => {
    const update = () => setRight(measure())
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])
  return right
}

function GalleryScene() {
  const windowRight = useWindowRightEdge()
  const reelLeft = windowRight - REEL_SIZE * (1 - REEL_OFFSCREEN)
  const stripRight = reelLeft + REEL_SIZE * STRIP_INTO_REEL

  return (
    <div className="gallery-soft-light relative size-full" data-node-id="18:51" data-name="Desktop">
      {/* Cinema screen */}
      <div className="absolute bottom-[-77.41px] contents left-[238px]" data-node-id="18:54">
        <div className="absolute bottom-[-77.41px] h-[605.411px] right-[133.88px] w-[908.116px]" data-node-id="18:55" data-name="Vintage Outdoor Cinema Screen 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgVintageOutdoorCinemaScreen1} />
        </div>
        <div className="absolute bottom-[114px] h-[367px] left-[391px] w-[603px]" data-node-id="18:57" data-name="Crimson Wisps in the Dark Cosmos 2">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="" className="absolute h-[108.17%] left-[-7.16%] max-w-none top-[-1.63%] w-[116.98%]" src={imgCrimsonWispsInTheDarkCosmos1} />
          </div>
        </div>
        {/* The projector plays the gallery video on the screen */}
        <ProjectedVideo left={391} top={215} width={603} height={367} />
      </div>

      {/* Projector: blinking beam that reaches just onto the screen edge, so the video stays clear */}
      <div className="absolute bottom-[-17.39px] flex h-[424.301px] items-center justify-center left-[-33.92px] w-[634.536px]" data-node-id="18:58">
        <div className="flex-none rotate-[-0.21deg]">
          <div className="h-[422.005px] relative w-[633.007px]" data-name="Vintage Projector with Golden Beam 1">
            <img alt="" className="projector-base absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgVintageProjectorWithGoldenBeam1} />
            <img alt="" aria-hidden className="projector-beam absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgVintageProjectorWithGoldenBeam1} />
            <div aria-hidden className="projector-lens" />
          </div>
        </div>
      </div>

      {/* Horizontal film strip (replaces the two static strips 18:59 / 18:60) — photos run through it.
          It starts beyond the left edge and ends 40% of the way across the reel, so the film feeds into
          the reel while the hole in the hub stays clear (only the background shows through it). */}
      <PhotoFilmstrip
        src={imgVintageSepiaFilmstripFrame2}
        height={324}
        width={stripRight - STRIP_LEFT}
        secondsPerTile={5.2}
        style={{ left: STRIP_LEFT, top: -72.2 }}
      />

      {/* Wooden film reel feeding the strip — spins continuously, 10% of it past the window's right edge */}
      <div className="absolute h-[267px] top-[-30px]" style={{ left: reelLeft, width: REEL_SIZE }} data-node-id="18:61" data-name="Vintage Wooden Film Reel 1">
        <img alt="" className="reel-spin absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgVintageWoodenFilmReel1} />
      </div>
    </div>
  )
}

export default function Gallery() {
  if (useIsMobile()) return <GalleryMobile />
  return (
    <Artboard
      height={696}
      fillViewport
      fit="contain"
      anchor="top"
      innerOverflow="visible"
      topInset={NAV_HEIGHT}
      backdrop={<GalleryBackdrop />}
    >
      <GalleryScene />
    </Artboard>
  )
}
