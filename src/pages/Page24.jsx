// Figma: CULTRANG1 pages (for code) › /page-24 — "WEAR THE CULTURE" merch (Desktop 21:31, 1280×1217)
import Artboard from '../components/Artboard'
import { useIsMobile } from '../components/useIsMobile'

const imgHoodie = '/assets/page24/hoodie.png'
const imgSweatshirt = '/assets/page24/sweatshirt.png'
const imgMerchMask = '/assets/page24/merch-mask.png'
const imgMerchCollage = '/assets/page24/merch-collage.png'
const imgTshirt = '/assets/page24/tshirt.png'
const imgZigzag = '/assets/page24/zigzag-strip.png'
const imgPurplePlanet = '/assets/page24/purple-planet.png'
const imgVector16 = '/assets/page24/vector16.svg'
const imgEllipse27 = '/assets/page24/ellipse27.svg'
const imgEllipse28 = '/assets/page24/ellipse28.svg'

export const PAGE24_HEIGHT = 1217

/**
 * Home-page layout of this frame (the design frame is 1217 px tall; the home page uses a shorter
 * version, 70% of the original visible height, with the content tightened to fit):
 *  - top: the tips of the horizontal zigzag row, y = 44. The grey page body only starts at the solid
 *    band (`body`, y = 64.5), so the teeth stand up above the page like a crown;
 *  - bottom: the straight underside of the tilted zigzag row. The page is 727 px tall at the left
 *    edge (70% of the design's 1038) and 509 px at the right edge (70% of that).
 */
const CUT_TOP = 44
const HEIGHT_LEFT = Math.round((1082 - CUT_TOP) * 0.7 * 10) / 10 // 726.6
const HEIGHT_RIGHT = Math.round(HEIGHT_LEFT * 0.7 * 10) / 10 // 508.6
export const PAGE24_CUT = {
  top: CUT_TOP,
  body: 64.5,
  bottomLeft: CUT_TOP + HEIGHT_LEFT,
  bottomRight: CUT_TOP + HEIGHT_RIGHT,
}

// Tilted zigzag row: strips laid along the lower edge. The strip art is 349.12×116.64 with its solid
// band's underside 16.7 px below the strip's centre line.
const STRIP_W = 349.12
const STRIP_H = 116.641
const SLOPE = (PAGE24_CUT.bottomLeft - PAGE24_CUT.bottomRight) / 1280
const TILT_RAD = Math.atan(SLOPE)
const TILT_DEG = (TILT_RAD * 180) / Math.PI // ≈ 9.7°
const STRIP_STEP = 330 // along the edge; strips overlap a little so the band is continuous
const TILTED = Array.from({ length: 6 }, (_, i) => {
  const cx = -120 + i * STRIP_STEP * Math.cos(TILT_RAD)
  const cy = PAGE24_CUT.bottomLeft - SLOPE * cx - 16.7 / Math.cos(TILT_RAD)
  return [cx, cy]
})

// The T-shirt group is scaled to 82% about the right edge and lifted (BUY moves from y 249 to 110);
// the constellation on the left is scaled to 66% about its top so it ends above the lower edge.
const MERCH_GROUP = { transform: 'translate(0, -139px) scale(0.82)', transformOrigin: '1280px 249px' }
const CONSTELLATION = { transform: 'scale(0.66)', transformOrigin: '0 96px' }

const IMG = 'pointer-events-none absolute inset-0 size-full max-w-none object-cover'
const GHOST = "absolute font-['Arima'] text-[90px] font-normal leading-[normal] text-center text-white whitespace-nowrap"

/** One strip of the tilted zigzag row, centred on (cx, cy). */
function TiltedStrip({ cx, cy }) {
  return (
    <div
      className="absolute"
      style={{ left: cx - STRIP_W / 2, top: cy - STRIP_H / 2, width: STRIP_W, height: STRIP_H, transform: `rotate(${-TILT_DEG}deg)` }}
    >
      <img alt="" className={IMG} src={imgZigzag} />
    </div>
  )
}

/** One horizontal (−0.22°) zigzag strip of the top border. */
function TopStrip({ right, top, id }) {
  return (
    <div className="absolute flex h-[117.953px] w-[349.556px] items-center justify-center" style={{ right, top }} data-node-id={id}>
      <div className="flex-none rotate-[-0.22deg]">
        <div className="relative h-[116.641px] w-[349.12px]">
          <img alt="" className={IMG} src={imgZigzag} />
        </div>
      </div>
    </div>
  )
}

const TOP_ROW = [
  ['21:75', 988.44, 3.25],
  ['21:76', 658.44, 3.5],
  ['21:77', 366.44, 0.83],
  ['21:78', 72.44, 0.16],
  ['21:79', 0.44, 0],
]
const DOTS = [
  ['21:68', imgEllipse27, -6, 435],
  ['21:69', imgEllipse28, 61, 602.01],
  ['21:70', imgEllipse27, 283, 96],
  ['21:71', imgEllipse27, 22, 96],
  ['21:72', imgEllipse28, 253, 986.01],
  ['21:73', imgEllipse28, 11, 1049],
]

export function Page24Scene() {
  return (
    <div className="relative size-full overflow-hidden bg-[#2f2f2f]" data-node-id="21:31" data-name="page-24">
      {/* "WEAR THE CULTURE" ghost lettering */}
      <p className={`${GHOST} left-[-469px] right-[16px] top-[146px] h-[188px] opacity-9`} data-node-id="21:33">WEAR THE CULTURE</p>
      <p className={`${GHOST} left-[393.5px] top-[154px] h-[184px] w-[1733px] -translate-x-1/2 opacity-7`} data-node-id="21:34">WEAR THE CULTURE</p>
      <p className={`${GHOST} left-[-473px] right-[20px] top-[235px] h-[188px] opacity-2`} data-node-id="21:35">WEAR THE CULTURE</p>
      <p className={`${GHOST} left-[342.5px] top-[408px] h-[184px] w-[1733px] -translate-x-1/2 opacity-7`} data-node-id="21:36">WEAR THE CULTURE</p>
      <p className={`${GHOST} left-[-473px] right-[20px] top-[72px] h-[184px] opacity-4`} data-node-id="21:37">WEAR THE CULTURE</p>
      <p className={`${GHOST} left-[332.5px] top-[404px] h-[184px] w-[1733px] -translate-x-1/2 opacity-7`} data-node-id="21:38">WEAR THE CULTURE</p>
      <p className={`${GHOST} left-[346.5px] top-[312px] h-[184px] w-[1733px] -translate-x-1/2 opacity-1`} data-node-id="21:39">WEAR THE CULTURE</p>

      {/* TSHIRT group + BUY, scaled and lifted to fit the shorter page */}
      <div className="absolute inset-0" style={MERCH_GROUP}>
      <div className="absolute left-[264px] top-[360px] h-[393px] w-[430px]" data-node-id="21:42" data-name="Hoodie">
        <img alt="" className={IMG} src={imgHoodie} />
      </div>
      <div className="absolute left-[569px] top-[518px] h-[274px] w-[300px]" data-node-id="21:43" data-name="Sweatshirt">
        <img alt="" className={IMG} src={imgSweatshirt} />
      </div>
      <div className="absolute left-[657px] top-[291px] h-[355.5px] w-[984px] rounded-[180.75px] bg-white" data-node-id="21:45" />
      <div
        className="absolute right-[-212.26px] top-[276.87px] h-[470.304px] w-[837.509px]"
        style={{
          maskImage: `url("${imgMerchMask}")`,
          WebkitMaskImage: `url("${imgMerchMask}")`,
          maskMode: 'alpha',
          maskRepeat: 'no-repeat',
          WebkitMaskRepeat: 'no-repeat',
          maskPosition: '4.752px 16.188px',
          WebkitMaskPosition: '4.752px 16.188px',
          maskSize: '1174.278px 352.157px',
          WebkitMaskSize: '1174.278px 352.157px',
        }}
        data-node-id="21:48"
        data-name="Merch collage"
      >
        <img alt="" className={IMG} src={imgMerchCollage} />
      </div>
      <div className="absolute left-[515px] top-[404px] flex h-[206.589px] w-[266.258px] items-center justify-center" data-node-id="21:49">
        <div className="flex-none rotate-[-0.34deg]">
          <div className="relative h-[204.998px] w-[265.029px]" data-name="T-shirt">
            <img alt="" className={IMG} src={imgTshirt} />
          </div>
        </div>
      </div>
      <p className="absolute right-[122px] top-[655px] h-[162px] w-[448px] translate-x-1/2 text-center font-['Kalnia'] text-[57px] font-medium leading-[normal] text-white" style={{ fontVariationSettings: '"wdth" 100' }} data-node-id="21:50">
        {' MERCH'}
      </p>

      {/* BUY pill */}
      <button type="button" aria-label="Buy merch" className="ui-link group absolute right-[-116px] top-[249px] h-[85px] w-[261px] rounded-[65px] bg-[#d9d9d9]" data-node-id="21:51">
        <span className="absolute right-[14px] top-[2px] h-[81px] w-[244px] rounded-[65px] bg-[#1e1e1e] transition-colors group-hover:bg-[#2c2c2c]" data-node-id="21:52" />
        <span className="absolute left-[20.36px] top-[1.38px] font-['Ravi_Prakash'] text-[67px] leading-[normal] text-white" data-node-id="21:53">
          BUY
        </span>
      </button>
      </div>

      {/* Constellation lines */}
      <div className="absolute inset-0" style={CONSTELLATION}>
        <div className="absolute left-0 top-[105px] h-[959px] w-[292px]" data-node-id="21:54">
          <div className="absolute inset-[0_-0.31%_0_-0.35%]">
            <img alt="" className="p24-lines block size-full max-w-none" src={imgVector16} />
          </div>
        </div>
      </div>

      {/* Tilted zigzag row (the lower boundary) */}
      {TILTED.map(([cx, cy]) => (
        <TiltedStrip key={cx} cx={cx} cy={cy} />
      ))}

      {/* Constellation dots (kept at full size, placed on the scaled lines) */}
      {DOTS.map(([id, src, left, top], i) => (
        <div
          key={id}
          className="p24-star absolute h-[18px] w-[17px]"
          style={{
            left: (left + 8.5) * 0.66 - 8.5,
            top: 96 + (top + 9 - 96) * 0.66 - 9,
            // each star twinkles on its own rhythm
            animationDelay: `${[0, 1.3, 0.6, 2.1, 0.9, 1.7][i]}s`,
            animationDuration: `${2.4 + (i % 3) * 0.7}s`,
          }}
          data-node-id={id}
        >
          <img alt="" className="absolute inset-0 block size-full max-w-none" src={src} />
        </div>
      ))}

      {/* Horizontal zigzag row (the upper boundary) */}
      {TOP_ROW.map(([id, right, top]) => (
        <TopStrip key={id} id={id} right={right} top={top} />
      ))}

      <div className="absolute left-[-144px] top-[430px] h-[271px] w-[275px] opacity-9" data-node-id="21:80">
        <img alt="" className={IMG} src={imgPurplePlanet} />
      </div>
      <div className="absolute right-[-52px] top-[-95px] h-[390px] w-[395px] opacity-9" data-node-id="21:81">
        <img alt="" className={IMG} src={imgPurplePlanet} />
      </div>
    </div>
  )
}

/**
 * Page 24 trimmed to the zigzag-bounded section: a horizontal top edge crowned by the zigzag teeth
 * (transparent between them) and a tilted bottom edge. Its top-left corner is frame y = PAGE24_CUT.top.
 */
export function Page24Cut() {
  const { top, body, bottomLeft, bottomRight } = PAGE24_CUT
  const b = body - top
  return (
    <div className="absolute left-0 top-0 w-[1280px]" style={{ height: bottomLeft - top }}>
      {/* Page body: from the solid band of the top zigzag down to the tilted zigzag */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `polygon(0 ${b}px, 1280px ${b}px, 1280px ${bottomRight - top}px, 0 ${bottomLeft - top}px)` }}
      >
        <div className="absolute left-0 w-[1280px]" style={{ top: -top, height: PAGE24_HEIGHT }}>
          <Page24Scene />
        </div>
      </div>
      {/* Crown: the top zigzag row again, unclipped, so its teeth rise above the page body */}
      <div className="pointer-events-none absolute left-0 w-[1280px]" style={{ top: -top, height: 120 }} aria-hidden>
        {TOP_ROW.map(([id, right, y]) => (
          <TopStrip key={id} id={`${id}-crown`} right={right} top={y} />
        ))}
      </div>
    </div>
  )
}

/** Row of zigzag teeth along a mobile section edge. */
function ZigzagEdge({ flip = false }) {
  return (
    <div
      className={`pointer-events-none h-[52px] w-full ${flip ? 'rotate-180' : ''}`}
      style={{ backgroundImage: `url("${imgZigzag}")`, backgroundSize: 'auto 100%', backgroundRepeat: 'repeat-x', backgroundPosition: 'center' }}
      aria-hidden
    />
  )
}

/** Mobile merch: zigzag edges, ghost lettering, the three pieces stacked as a still life, MERCH + BUY. */
export function Page24Mobile() {
  return (
    <section className="relative isolate overflow-hidden bg-[#2f2f2f] text-white">
      <ZigzagEdge />
      <div className="pointer-events-none absolute inset-x-0 top-[40px] -z-10 select-none font-['Arima'] text-[clamp(44px,13vw,80px)] leading-[1.05] whitespace-nowrap text-white" aria-hidden>
        {[0.09, 0.05, 0.03, 0.06].map((o, i) => (
          <p key={i} style={{ opacity: o, transform: `translateX(${i % 2 ? -18 : -4}%)` }}>
            WEAR THE CULTURE
          </p>
        ))}
      </div>
      <img alt="" src={imgPurplePlanet} className="pointer-events-none absolute right-[-60px] top-[10px] -z-10 w-[220px] opacity-10" aria-hidden />

      <div className="mx-auto max-w-[620px] px-[20px] pb-[36px] pt-[20px]">
        <p className="font-['Kalnia'] text-[12px] uppercase tracking-[0.32em] text-white/55" style={{ fontVariationSettings: '"wdth" 100' }}>
          Official merchandise
        </p>
        <h2 className="mt-[6px] font-['Arima'] text-[clamp(34px,10vw,56px)] leading-[1.02]">Wear the culture.</h2>

        {/* still life: hoodie behind, sweatshirt right, T-shirt in front */}
        <div className="relative mx-auto mt-[18px] aspect-[1/0.86] w-full max-w-[460px]" aria-label="Hoodie, sweatshirt and T-shirt" role="img">
          <img alt="" src={imgHoodie} className="absolute left-[-2%] top-0 w-[64%] object-contain" />
          <img alt="" src={imgSweatshirt} className="absolute bottom-[2%] right-[-2%] w-[50%] object-contain" />
          <img alt="" src={imgTshirt} className="absolute bottom-[6%] left-[24%] w-[46%] object-contain drop-shadow-[0_16px_24px_rgba(0,0,0,0.45)]" />
        </div>

        <div className="mt-[8px] overflow-hidden rounded-full border-[3px] border-white bg-white">
          <img alt="Cultrang merch collection" src={imgMerchCollage} className="h-[96px] w-full object-cover" />
        </div>

        <div className="mt-[22px] flex items-center justify-between gap-[16px]">
          <p className="font-['Kalnia'] text-[clamp(34px,10vw,52px)] font-medium leading-none" style={{ fontVariationSettings: '"wdth" 100' }}>
            MERCH
          </p>
          <button type="button" aria-label="Buy merch" className="ui-link flex h-[60px] min-w-[132px] items-center justify-center rounded-full bg-[#1e1e1e] px-[28px] font-['Ravi_Prakash'] text-[40px] leading-none text-white shadow-[inset_0_0_0_3px_#d9d9d9] active:bg-[#2c2c2c]">
            BUY
          </button>
        </div>
      </div>
      <ZigzagEdge flip />
    </section>
  )
}

export default function Page24() {
  if (useIsMobile()) return <Page24Mobile />
  return (
    <main className="relative bg-[#2f2f2f]">
      <Artboard height={PAGE24_HEIGHT}>
        <Page24Scene />
      </Artboard>
    </main>
  )
}
