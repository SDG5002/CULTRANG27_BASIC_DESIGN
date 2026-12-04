// Figma: CULTRANG1 pages (for code) › /page-27 — "BE PART OF THE CONSTELLATION" + footer (Desktop 21:99, 1280×1537)
import Artboard from '../components/Artboard'
import Rocket from '../components/SpaceJourney/Rocket'
import '../components/SpaceJourney/SpaceJourney.css' // Unbounded heading font + rocket styles
import { useIsMobile } from '../components/useIsMobile'

const imgNebula = '/assets/page27/nebula.png'
const imgPurplePlanet = '/assets/page27/purple-planet.png'
const imgAstronaut = '/assets/page27/astronaut.png'
const imgSpacePhoto = '/assets/page27/space-photo.png'
const imgSignMask = '/assets/page27/sign-mask.svg'
const imgHillside = '/assets/page27/hillside.png'
const imgGmail = '/assets/page27/gmail.png'
const imgInstagram = '/assets/page27/instagram.png'
const imgWhatsApp = '/assets/page27/whatsapp.png'

export const PAGE27_HEIGHT = 1537

// Tilted orbit around the heading (design px): centre, radii, tilt. The rocket flies it clockwise, in front
// of the text along the lower half and behind it along the upper half.
const ORBIT = { cx: 634, cy: 664, rx: 520, ry: 150, tilt: -8 }
const orbitPath = (() => {
  const { cx, cy, rx, ry, tilt } = ORBIT
  const t = (tilt * Math.PI) / 180
  const px = (rx * Math.cos(t)).toFixed(1)
  const py = (rx * Math.sin(t)).toFixed(1)
  const a = [(cx + +px).toFixed(1), (cy + +py).toFixed(1)]
  const b = [(cx - px).toFixed(1), (cy - py).toFixed(1)]
  return `M ${a[0]} ${a[1]} A ${rx} ${ry} ${tilt} 1 1 ${b[0]} ${b[1]} A ${rx} ${ry} ${tilt} 1 1 ${a[0]} ${a[1]}`
})()

const IMG = 'pointer-events-none absolute inset-0 size-full max-w-none object-cover'
const BIG_SHOULDERS = "font-['Big_Shoulders_Inline_Text',sans-serif] font-normal leading-[normal] text-white"

const SOCIAL = [
  ['21:120', 'WhatsApp', imgWhatsApp, 1008],
  ['21:119', 'Instagram', imgInstagram, 1104.92],
  ['21:118', 'Email', imgGmail, 1188.63],
]

export function Page27Scene() {
  return (
    <div className="relative size-full overflow-hidden bg-black" data-node-id="21:99" data-name="page-27">
      <div className="absolute left-[-291px] top-[-43px] h-[1624px] w-[2885.6px]" data-node-id="21:100">
        <img alt="" className={IMG} src={imgNebula} />
      </div>
      <div className="absolute left-[-143px] top-[327px] h-[468px] w-[474px] opacity-9" data-node-id="21:101">
        <img alt="" className={IMG} src={imgPurplePlanet} />
      </div>

      {/* Orbit trail (behind the heading) */}
      <svg className="pointer-events-none absolute inset-0 z-[1] overflow-visible" width="1280" height="1537" aria-hidden>
        <defs>
          <linearGradient id="p27-orbit" x1="0" x2="1">
            <stop offset="0" stopColor="#5ce1ff" stopOpacity="0.05" />
            <stop offset="0.5" stopColor="#8a5cff" stopOpacity="0.55" />
            <stop offset="1" stopColor="#ff7ad9" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        <path d={orbitPath} fill="none" stroke="url(#p27-orbit)" strokeWidth="1.5" strokeDasharray="2 9" strokeLinecap="round" />
      </svg>
      <div className="p27-orbiter" style={{ offsetPath: `path("${orbitPath}")` }} aria-hidden>
        <Rocket />
      </div>

      <h2 className={`absolute z-[2] left-[-2px] right-[10px] top-[529px] h-[329px] text-center text-[110px] ${BIG_SHOULDERS}`} data-node-id="21:102">
        BE PART OF
        <br />
        THE CONSTELLATION
      </h2>

      <div className="p27-astronaut absolute z-[2] right-[-119px] top-[255px] h-[873px] w-[618px]" data-node-id="21:103" data-name="Astronaut">
        <img alt="Astronaut waving in space" className={IMG} src={imgAstronaut} />
      </div>

      {/* Signboard: space photo masked to the rounded sign, white outline, text */}
      <div
        className="absolute left-[-471px] top-[594px] h-[856px] w-[1370px]"
        style={{
          maskImage: `url("${imgSignMask}")`,
          WebkitMaskImage: `url("${imgSignMask}")`,
          maskMode: 'alpha',
          maskRepeat: 'no-repeat',
          WebkitMaskRepeat: 'no-repeat',
          maskPosition: '703px 495px',
          WebkitMaskPosition: '703px 495px',
          maskSize: '607px 153px',
          WebkitMaskSize: '607px 153px',
        }}
        data-node-id="21:107"
      >
        <img alt="" className={IMG} src={imgSpacePhoto} />
      </div>
      {/* Sign face: a darkening wash over the nebula, a soft glass edge and a faint violet glow */}
      <div
        className="absolute left-[232px] top-[1089px] h-[153px] w-[607px] rounded-[69px] border border-white/35 bg-[linear-gradient(90deg,rgba(8,4,28,0.55)_0%,rgba(8,4,28,0.2)_45%,rgba(8,4,28,0.65)_100%)] shadow-[0_0_40px_rgba(140,110,255,0.25),inset_0_0_24px_rgba(255,255,255,0.08)]"
        data-node-id="21:108"
      />
      <div className="absolute left-[232px] top-[1089px] flex h-[153px] w-[607px] flex-col items-center justify-center">
        {/* Same type as the CONTACT page heading (Unbounded ExtraBold with its gradients) */}
        <p className="font-['Unbounded','Space_Grotesk',sans-serif] text-[44px] font-extrabold leading-none tracking-[-0.02em]" style={{ filter: 'drop-shadow(0 0 30px rgba(140,120,255,0.3))' }} data-node-id="21:109">
          <span className="bg-[linear-gradient(180deg,#ffffff_0%,#d9dcff_45%,#8f8fe8_100%)] bg-clip-text text-transparent">CULTRANG</span>
          <span className="ml-[0.28em] bg-[linear-gradient(100deg,#5ce1ff,#8a5cff_55%,#ff7ad9)] bg-clip-text text-transparent">’27</span>
        </p>
        <p className="mt-[16px] text-center font-['Jost'] text-[12px] font-light uppercase leading-[1.6] tracking-[0.2em] text-white/75" data-node-id="21:110">
          IIT Goa · Goa College of Engineering Campus
          <br />
          Farmagudi, Ponda 403401
        </p>
      </div>

      <div className="absolute left-[-43px] top-[1211px] h-[369px] w-[1030px]" data-node-id="21:111" data-name="Hillside">
        <img alt="" className={IMG} src={imgHillside} />
      </div>
      {/* Signboard posts */}
      <div className="absolute left-[713px] top-[1242px] h-[216px] w-[3px] bg-gradient-to-b from-white/50 to-white/20" data-node-id="21:112" />
      <div className="absolute left-[374px] top-[1242px] h-[216px] w-[3px] bg-gradient-to-b from-white/50 to-white/20" data-node-id="21:113" />
      <div className="absolute left-[382px] top-[1242px] h-[216px] w-[3px] bg-gradient-to-b from-white/50 to-white/20" data-node-id="21:114" />
      <div className="absolute left-[706px] top-[1242px] h-[216px] w-[3px] bg-gradient-to-b from-white/50 to-white/20" data-node-id="21:115" />

      <footer data-node-id="21:116" data-name="FOOTER">
        {SOCIAL.map(([id, label, src, left]) => (
          <a
            key={id}
            href="#"
            onClick={(e) => e.preventDefault()}
            aria-label={label}
            className="ui-link absolute top-[1458px] h-[63px] w-[51.489px] opacity-90 hover:opacity-100"
            style={{ left }}
            data-node-id={id}
          >
            <img alt="" className="pointer-events-none absolute inset-0 size-full max-w-none object-contain" src={src} />
          </a>
        ))}
      </footer>
    </div>
  )
}

/** Mobile: the astronaut floats above the heading, the signboard stands on the hillside, links below. */
export function Page27Mobile() {
  return (
    <section className="relative isolate overflow-hidden bg-black pt-[72px] text-white">
      <img alt="" src={imgNebula} className="pointer-events-none absolute inset-0 -z-10 size-full object-cover object-[30%_40%]" />
      <img alt="" src={imgPurplePlanet} className="pointer-events-none absolute left-[-90px] top-[38%] -z-10 w-[240px] opacity-10" aria-hidden />

      <div className="relative mx-auto max-w-[620px] px-[20px]">
        <div className="p27-astronaut ml-auto mr-[-8%] w-[min(64vw,360px)]">
          <img alt="Astronaut waving in space" src={imgAstronaut} className="w-full object-contain" />
        </div>
        <h2 className={`relative -mt-[18%] text-center text-[clamp(40px,12.6vw,74px)] leading-[0.95] ${BIG_SHOULDERS}`}>
          BE PART OF
          <br />
          THE CONSTELLATION
        </h2>

        {/* signboard */}
        <div className="relative mx-auto mt-[40px] max-w-[440px]">
          <div className="relative overflow-hidden rounded-[40px] border border-white/35 px-[20px] py-[26px] text-center shadow-[0_0_40px_rgba(140,110,255,0.25),inset_0_0_24px_rgba(255,255,255,0.08)]">
            <img alt="" src={imgSpacePhoto} className="pointer-events-none absolute inset-0 -z-10 size-full object-cover" />
            <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(8,4,28,0.6)_0%,rgba(8,4,28,0.25)_45%,rgba(8,4,28,0.7)_100%)]" aria-hidden />
            <p className="font-['Unbounded','Space_Grotesk',sans-serif] text-[clamp(28px,8.6vw,42px)] font-extrabold leading-none tracking-[-0.02em]">
              <span className="bg-[linear-gradient(180deg,#ffffff_0%,#d9dcff_45%,#8f8fe8_100%)] bg-clip-text text-transparent">CULTRANG</span>
              <span className="ml-[0.28em] bg-[linear-gradient(100deg,#5ce1ff,#8a5cff_55%,#ff7ad9)] bg-clip-text text-transparent">’27</span>
            </p>
            <p className="mt-[14px] font-['Jost'] text-[11px] font-light uppercase leading-[1.7] tracking-[0.18em] text-white/75">
              IIT Goa · Goa College of Engineering Campus
              <br />
              Farmagudi, Ponda 403401
            </p>
          </div>
          {/* posts */}
          <div className="mx-auto flex h-[64px] w-[56%] justify-between" aria-hidden>
            <span className="w-[3px] bg-gradient-to-b from-white/50 to-white/15" />
            <span className="w-[3px] bg-gradient-to-b from-white/50 to-white/15" />
          </div>
        </div>
      </div>

      <img alt="" src={imgHillside} className="pointer-events-none relative -mt-[34px] w-[150%] max-w-none -translate-x-[16%]" aria-hidden />
      <footer className="relative -mt-[18%] flex flex-col items-center gap-[14px] pb-[28px]">
        <div className="flex gap-[14px]">
          {SOCIAL.map(([id, label, src]) => (
            <a key={id} href="#" onClick={(e) => e.preventDefault()} aria-label={label} className="flex size-[52px] items-center justify-center rounded-full border border-white/15 bg-black/40 backdrop-blur-sm">
              <img alt="" src={src} className="h-[28px] w-[28px] object-contain" />
            </a>
          ))}
        </div>
        <p className="font-['JetBrains_Mono',ui-monospace,monospace] text-[10px] uppercase tracking-[0.28em] text-white/40">© Cultrang 2027 · IIT Goa</p>
      </footer>
    </section>
  )
}

export default function Page27() {
  if (useIsMobile()) return <Page27Mobile />
  return (
    <main className="relative bg-black">
      <Artboard height={PAGE27_HEIGHT}>
        <Page27Scene />
      </Artboard>
    </main>
  )
}
