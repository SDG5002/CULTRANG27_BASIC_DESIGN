// Figma: CULTRANG1 pages (for code) › /page-26 — Technical / Cultural events "solar system" (Desktop 21:84, 1280×742)
import { Link } from 'react-router-dom'
import Artboard from '../components/Artboard'
import Ticker from '../components/Ticker'
import { useIsMobile } from '../components/useIsMobile'

const imgNebula = '/assets/page26/nebula.png'
const imgSun = '/assets/page26/sun.png'
const imgCulturalPlanet = '/assets/page26/cultural-planet.png'
const imgEarth = '/assets/page26/earth.png'
const imgTechnicalPlanet = '/assets/page26/technical-planet.png'
const imgEllipse4 = '/assets/page26/ellipse4.svg'
const imgEllipse7 = '/assets/page26/ellipse7.svg'
const imgEllipse5 = '/assets/page26/ellipse5.svg'
const imgEllipse8 = '/assets/page26/ellipse8.svg'

export const PAGE26_TICKER_TOP = 'One Universe. Infinite Cultures. Endless Possibilities.'
export const PAGE26_TICKER_BOTTOM = 'Where Cultures Collide, Creativity Comes Alive.'

/**
 * The two text ribbons across the events panel (transparent, white serif text): the upper one runs left,
 * the lower one runs right. Both sit a little in from the panel's edges. `top` is the top of the area
 * they are placed in (e.g. just under the navbar).
 */
export function Page26Tickers({ top = '0px' }) {
  return (
    <>
      <Ticker text={PAGE26_TICKER_TOP} top={`calc(${top} + 100vw * 28 / 1280)`} minimal />
      <Ticker text={PAGE26_TICKER_BOTTOM} bottom="calc(100vw * 40 / 1280)" reverse minimal />
    </>
  )
}

const IMG = 'pointer-events-none absolute inset-0 size-full max-w-none object-cover'
const LABEL = "absolute font-['Rancho'] text-[38px] leading-[normal] text-center text-white"

/** Full-bleed nebula behind the frame, so the whole solar system can be shown at any window shape. */
export function Page26Backdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-black" aria-hidden>
      <img alt="" className="absolute inset-0 size-full max-w-none object-cover" src={imgNebula} />
    </div>
  )
}

/** `background={false}` leaves the frame transparent, for use over <Page26Backdrop />. */
export function Page26Scene({ background = true }) {
  return (
    <div className={`relative size-full ${background ? 'overflow-hidden bg-black' : ''}`} data-node-id="21:84" data-name="page-26">
      {background && (
        <div className="absolute left-[-40px] top-[0.2px] h-[780.6px] w-[1387px]" data-node-id="21:85">
          <img alt="" className={IMG} src={imgNebula} />
        </div>
      )}

      {/* Orbits */}
      <div className="absolute left-[107.39px] right-[60.55px] top-[157.46px] flex h-[398.536px] items-center justify-center" style={{ containerType: 'size' }} data-node-id="21:87">
        <div className="h-[hypot(3.38906cqw,50.5753cqh)] w-[hypot(96.6109cqw,-49.4247cqh)] flex-none rotate-[-10.39deg] skew-x-[0.2deg]">
          <div className="relative size-full">
            <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgEllipse4} />
          </div>
        </div>
      </div>
      <div className="absolute left-[-134px] top-[79px] flex h-[584px] w-[1496.513px] items-center justify-center" data-node-id="21:88">
        <div className="flex-none rotate-[-10.39deg] skew-x-[0.2deg]">
          <div className="relative h-[326.178px] w-[1460.507px]">
            <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgEllipse7} />
          </div>
        </div>
      </div>
      <div className="absolute left-[396.25px] top-[521.39px] h-[67.337px] w-[69.725px]" data-node-id="21:89">
        <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgEllipse5} />
      </div>
      <div className="absolute left-[569.69px] top-[293.48px] h-[127.737px] w-[170.316px]" data-node-id="21:90" data-name="Sun">
        <img alt="" className={IMG} src={imgSun} />
      </div>
      <div className="absolute left-[373.87px] top-[263.96px] flex h-[192.984px] w-[563.182px] items-center justify-center" data-node-id="21:91">
        <div className="flex-none rotate-[-10.39deg] skew-x-[0.2deg]">
          <div className="relative h-[94.526px] w-[554.906px]">
            <img alt="" className="absolute inset-0 block size-full max-w-none" src={imgEllipse8} />
          </div>
        </div>
      </div>

      {/* Cultural events planet */}
      <Link to="/page-18" aria-label="Cultural events" className="group absolute right-[98.47px] top-[263.33px] h-[259.507px] w-[271.572px]" data-node-id="21:92">
        <img alt="" className={`planet-spin planet-spin-reverse ${IMG} transition-[filter] group-hover:drop-shadow-[0_0_40px_rgba(255,120,80,0.55)]`} src={imgCulturalPlanet} />
      </Link>
      <div className="absolute left-[381.86px] top-[504.94px] size-[99.363px]" data-node-id="21:93" data-name="Earth">
        <img alt="" className={IMG} src={imgEarth} />
      </div>
      {/* Technical events planet */}
      <Link to="/page-6" aria-label="Technical events" className="group absolute left-[116.33px] top-[180.61px] h-[276.663px] w-[282.682px]" data-node-id="21:94">
        <img alt="" className={`planet-spin ${IMG} transition-[filter] group-hover:drop-shadow-[0_0_40px_rgba(80,140,255,0.55)]`} src={imgTechnicalPlanet} />
      </Link>

      <Link to="/page-6" className={`ui-link ${LABEL} left-[254.22px] top-[427.62px] h-[113.366px] w-[261.683px] -translate-x-1/2`} data-node-id="21:95">
        TECHNICAL EVENTS
      </Link>
      <Link to="/page-18" className={`ui-link ${LABEL} right-[232.98px] top-[257.15px] h-[167.917px] w-[230.695px] translate-x-1/2`} data-node-id="21:96">
        CULTURAL EVENTS
      </Link>
    </div>
  )
}

const MOBILE_WORLDS = [
  { to: '/page-6', title: 'TECHNICAL EVENTS', sub: 'Coding · Design · Robotics', img: imgTechnicalPlanet, glow: 'rgba(80,140,255,0.45)', spin: '' },
  { to: '/page-18', title: 'CULTURAL EVENTS', sub: 'Stage · Music · Dance', img: imgCulturalPlanet, glow: 'rgba(255,120,80,0.45)', spin: 'planet-spin-reverse' },
]

/** Mobile: the sun and its orbit as a header, then one large tappable card per world. */
export function Page26Mobile() {
  return (
    <section className="relative isolate overflow-hidden bg-black pb-[24px] pt-[68px] text-white">
      <img alt="" src={imgNebula} className="pointer-events-none absolute inset-0 -z-10 size-full object-cover" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-black/35" aria-hidden />
      <Ticker text={PAGE26_TICKER_TOP} minimal inline />

      <div className="mx-auto max-w-[620px] px-[20px]">
        {/* sun, orbit and earth */}
        <div className="relative mx-auto mt-[8px] h-[190px] w-full max-w-[420px]" aria-hidden>
          <img alt="" src={imgEllipse8} className="absolute left-1/2 top-1/2 w-[112%] max-w-none -translate-x-1/2 -translate-y-1/2 rotate-[-10deg]" />
          <img alt="" src={imgSun} className="absolute left-1/2 top-1/2 w-[46%] -translate-x-1/2 -translate-y-1/2 object-contain" />
          <img alt="" src={imgEarth} className="planet-spin absolute bottom-[14px] left-[12%] size-[46px] object-contain" />
        </div>
        <h2 className="text-center font-['Rancho'] text-[clamp(40px,12vw,60px)] leading-none">CHOOSE YOUR WORLD</h2>

        <div className="mt-[26px] grid gap-[16px]">
          {MOBILE_WORLDS.map((w) => (
            <Link key={w.to} to={w.to} className="group relative flex items-center gap-[16px] overflow-hidden rounded-[28px] border border-white/12 bg-white/[0.05] p-[14px] pr-[18px] backdrop-blur-sm transition-colors active:bg-white/[0.1]">
              <span className="pointer-events-none absolute -left-[30px] top-1/2 size-[160px] -translate-y-1/2 rounded-full blur-[40px]" style={{ background: w.glow }} aria-hidden />
              <img alt="" src={w.img} className={`planet-spin ${w.spin} relative size-[clamp(80px,25vw,112px)] shrink-0 object-contain`} />
              <span className="relative min-w-0 flex-1">
                <span className="block font-['Rancho'] text-[clamp(25px,7.6vw,30px)] leading-[0.95]">{w.title}</span>
                <span className="mt-[6px] block text-[11px] uppercase tracking-[0.12em] text-white/55">{w.sub}</span>
              </span>
              <span className="relative flex size-[40px] shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10" aria-hidden>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 7h10M8 3l4 4-4 4" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-[28px]">
        <Ticker text={PAGE26_TICKER_BOTTOM} reverse minimal inline />
      </div>
    </section>
  )
}

export default function Page26() {
  if (useIsMobile()) return <Page26Mobile />
  return (
    <main className="relative bg-black">
      <Artboard height={742} fillViewport overlay={<Page26Tickers />}>
        <Page26Scene />
      </Artboard>
    </main>
  )
}
