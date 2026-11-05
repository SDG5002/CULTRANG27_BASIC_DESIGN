// Figma: CULTRANG1 › /page-15 (Desktop 1280×696) — the GALLERY page.
// Photos run through the horizontal film strip, the wooden reel spins as it feeds the
// strip, and the projector plays the gallery video on the cinema screen.
import Artboard from '../components/Artboard'
import { PhotoFilmstrip, ProjectedVideo } from '../components/GalleryReel'
import { NAV_HEIGHT } from '../components/SiteNav'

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

function GalleryScene() {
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
          It starts beyond the left edge and ends under the reel hub, so the film feeds into the reel. */}
      <PhotoFilmstrip src={imgVintageSepiaFilmstripFrame2} height={324} width={1910} secondsPerTile={5.2} style={{ left: -700, top: -72.2 }} />

      {/* Wooden film reel feeding the strip — spins continuously */}
      <div className="absolute h-[267px] right-[-64px] top-[-30px] w-[270px]" data-node-id="18:61" data-name="Vintage Wooden Film Reel 1">
        <img alt="" className="reel-spin absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgVintageWoodenFilmReel1} />
      </div>
    </div>
  )
}

export default function Gallery() {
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
