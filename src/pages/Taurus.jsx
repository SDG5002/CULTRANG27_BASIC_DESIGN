// Figma: CULTRANG1 › /page-13 (Desktop 1280×742)
import Artboard from '../components/Artboard'

const imgPainterlyMidnightNebulaStarfield1 = "/assets/taurus/painterly-midnight-nebula-starfield1.png";
const imgConstellationsOfCulturesTypography1 = "/assets/taurus/constellations-of-cultures-typography1.png";
const imgColorfulTaurusBullConstellationSticker1 = "/assets/taurus/colorful-taurus-bull-constellation-sticker1.png";
const imgHandPaintedTaurusLettering1 = "/assets/taurus/hand-painted-taurus-lettering1.png";
const imgEllipse22 = "/assets/taurus/ellipse22.svg";
const imgEllipse24 = "/assets/taurus/ellipse24.svg";

export function TaurusScene() {
  return (
    <>
      <div className="bg-white relative size-full" data-node-id="2:609" data-name="Desktop">
        <div className="-translate-y-1/2 absolute aspect-[1672/941] left-[-36px] right-[-127px] top-[calc(50%+35px)]" data-node-id="2:610" data-name="Painterly Midnight Nebula Starfield 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPainterlyMidnightNebulaStarfield1} />
        </div>
        <div className="absolute bottom-[40px] h-[221px] right-[30px] w-[679px]" data-node-id="2:611" data-name="Constellations of Cultures Typography 1">
          <img alt="Constellations of Cultures" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgConstellationsOfCulturesTypography1} />
        </div>
        <div className="absolute bottom-[-27px] h-[576px] left-[-189px] w-[864px]" data-node-id="2:613" data-name="Colorful Taurus Bull Constellation Sticker 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgColorfulTaurusBullConstellationSticker1} />
        </div>
        <div className="absolute flex h-[154.085px] items-center justify-center left-[343px] top-[252px] w-[253.825px]" data-node-id="2:614">
          <div className="flex-none rotate-[-18.94deg]">
            <div className="h-[80.27px] relative w-[240.809px]" data-name="Hand-Painted Taurus Lettering 1">
              <img alt="Taurus" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgHandPaintedTaurusLettering1} />
            </div>
          </div>
        </div>
        <div className="absolute h-[17px] left-[553px] top-[276px] w-[18px]" data-node-id="2:615">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse22} />
        </div>
        <div className="absolute h-[17px] left-[522px] top-[349px] w-[18px]" data-node-id="2:616">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse22} />
        </div>
        <div className="absolute left-[497px] size-[9px] top-[275px]" data-node-id="2:617">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse24} />
        </div>
      </div>
    </>
  )
}

const TICKER_TEXT = 'JOIN THE RIOT. DIVE INTO THE WORLD OF CULTURE.'

/**
 * Orange news-ticker strip that scrolls endlessly across the top of the screen.
 * Sized in design pixels via --dp (1 design px at the current window width).
 */
export function TaurusTicker({ top = '0px' }) {
  const items = Array.from({ length: 8 }, (_, i) => (
    <span key={i} className="ticker-item">
      {TICKER_TEXT}
      <span className="ticker-star" aria-hidden>
        ✦
      </span>
    </span>
  ))
  return (
    <div className="ticker" style={{ top }} role="marquee" aria-label={TICKER_TEXT}>
      <div className="ticker-track" aria-hidden>
        <div className="ticker-group">{items}</div>
        <div className="ticker-group">{items}</div>
      </div>
    </div>
  )
}

export default function Taurus() {
  return (
    // Always exactly one screen tall: the artwork scales to cover the window,
    // keeping the bottom ("Constellations of Cultures") and right edge in view.
    <Artboard height={742} fillViewport anchor="bottom" anchorX="right" overlay={<TaurusTicker top="calc(100vw * 51 / 1280)" />}>
      <TaurusScene />
    </Artboard>
  )
}
