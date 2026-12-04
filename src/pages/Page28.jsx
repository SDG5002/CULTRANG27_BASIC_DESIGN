// /page-28 — "Enter the 3D world of IIT Goa". Redesigned in the style of the CONTACT space journey:
// deep-space gradient, perspective grid floor, gradient display type, glass card and a procedural planet
// with orbiting campus markers. Laid out on a 1280×757 design frame.
import Artboard from '../components/Artboard'
import Planet from '../components/SpaceJourney/Planet'
import '../components/SpaceJourney/SpaceJourney.css'
import { useIsMobile } from '../components/useIsMobile'

const DISPLAY = "font-['Unbounded','Space_Grotesk',sans-serif]"
const BODY = "font-['Space_Grotesk',system-ui,sans-serif]"
const MONO = "font-['JetBrains_Mono',ui-monospace,monospace]"

const WORLD = {
  name: 'IIT Goa',
  type: 'gas',
  seed: 19,
  glow: '#5ce1ff',
  spin: 70,
  tilt: -14,
  palette: [[0, '#07123a'], [0.3, '#1c3f9a'], [0.55, '#3f7fe0'], [0.8, '#6a4fd6'], [1, '#b8a6ff']],
  storm: '#5ce1ff',
  ring: { colors: ['#7fe6ff', '#8a5cff', '#c8f7ff'], thin: true },
}

// Seeded star field so the sky looks the same on every render.
const STARS = (() => {
  let s = 7
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647
  return Array.from({ length: 110 }, () => ({ x: rnd() * 1360 - 40, y: rnd() * 760 - 200, r: rnd() * 1.3 + 0.3, d: rnd() * 6, o: rnd() * 0.6 + 0.3 }))
})()

// Campus landmarks pinned around the planet: [label, x, y, side of the label]
const MARKERS = [
  ['Academic Block', 790, 170, 'left'],
  ['Main Stage', 1110, 150, 'right'],
  ['Hostels', 800, 470, 'left'],
  ['Food Court', 1100, 540, 'right'],
]

const STATS = [
  ['360°', 'Campus views'],
  ['12+', 'Landmarks'],
  ['Live', 'Event map'],
]

export function Page28Scene({ bleedTop = false }) {
  return (
    <div className={`p28 relative size-full text-[#eef1ff] ${bleedTop ? '' : 'overflow-hidden'}`} data-name="page-28">
      {/* Sky: extends past the frame (and above it with bleedTop) so no edge ever shows */}
      <div className={`pointer-events-none absolute left-[-60px] right-[-60px] bottom-0 overflow-hidden ${bleedTop ? 'top-[-220px]' : 'top-0'}`} aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_75%_45%,#1a1450_0%,transparent_60%),radial-gradient(60%_50%_at_10%_20%,#0b2a4f_0%,transparent_65%),linear-gradient(180deg,#02030a_0%,#060824_45%,#0a0620_75%,#02030a_100%)]" />
        <svg className="absolute left-[60px] overflow-visible" width="1280" height="757" style={{ top: bleedTop ? 220 : 0 }}>
          {STARS.map((st, i) => (
            <circle key={i} cx={st.x} cy={st.y} r={st.r} fill="#fff" opacity={st.o} className="p28-twinkle" style={{ animationDelay: `${st.d}s` }} />
          ))}
        </svg>
        {/* 3D perspective grid floor */}
        <div className="p28-grid absolute bottom-[30px] left-[-30%] h-[520px] w-[160%]" />
              </div>

      {/* Left column: copy + call to action */}
      <div className="absolute left-[88px] top-[58px] w-[580px]">
        <p className={`flex items-center gap-[14px] text-[12px] uppercase tracking-[0.42em] text-[#5ce1ff] ${MONO}`}>
          <span className="h-px w-[42px] bg-gradient-to-r from-transparent to-current" />
          Virtual campus · 3D
        </p>
        <h2 className={`mt-[20px] text-[68px] font-extrabold leading-[0.98] tracking-[-0.02em] ${DISPLAY}`}>
          <span className="p28-title block">STEP INTO</span>
          <span className="p28-title p28-title-accent block">IIT GOA</span>
          <span className="p28-title block">IN 3D.</span>
        </h2>
        <p className={`mt-[20px] max-w-[460px] text-[17px] italic leading-[1.5] text-[#a3a9cf] ${BODY}`}>
          Fly across the campus, find every venue and see where the festival comes alive — before you even arrive.
        </p>

        <div className="mt-[28px] flex items-center gap-[22px]">
          <button type="button" className={`p28-cta group ui-link relative h-[62px] rounded-full px-[34px] text-[15px] font-semibold uppercase tracking-[0.14em] text-white ${DISPLAY}`}>
            <span className="relative z-10 flex items-center gap-[14px]">
              Launch the world
              <span className="flex size-[30px] items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-[4px]" aria-hidden>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 7h10M8 3l4 4-4 4" />
                </svg>
              </span>
            </span>
          </button>
          <span className={`text-[11px] uppercase tracking-[0.3em] text-[#6b7099] ${MONO}`}>Drag · Zoom · Explore</span>
        </div>

        <dl className="mt-[30px] flex gap-[14px]">
          {STATS.map(([value, label]) => (
            <div key={label} className="p28-glass w-[150px] rounded-[18px] px-[18px] py-[14px]">
              <dd className={`text-[24px] font-semibold ${DISPLAY}`}>{value}</dd>
              <dt className={`mt-[4px] text-[10px] uppercase tracking-[0.24em] text-[#a3a9cf] ${MONO}`}>{label}</dt>
            </div>
          ))}
        </dl>
      </div>

      {/* Right: the world, its orbits and pinned landmarks */}
      <div className="pointer-events-none absolute left-[980px] top-[330px]" aria-hidden>
        <svg className="absolute left-[-330px] top-[-330px] overflow-visible" width="660" height="660" viewBox="-330 -330 660 660">
          <defs>
            <linearGradient id="p28-orbit" x1="0" x2="1">
              <stop offset="0" stopColor="#5ce1ff" stopOpacity="0.1" />
              <stop offset="0.5" stopColor="#8a5cff" stopOpacity="0.7" />
              <stop offset="1" stopColor="#ff7ad9" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <g transform="rotate(-18)">
            <ellipse rx="270" ry="86" fill="none" stroke="url(#p28-orbit)" strokeWidth="1.4" />
            <circle r="5" fill="#c8f7ff" className="p28-sat">
              <animateMotion dur="14s" repeatCount="indefinite" path="M 270 0 A 270 86 0 1 1 -270 0 A 270 86 0 1 1 270 0" />
            </circle>
          </g>
          <g transform="rotate(24)">
            <ellipse rx="232" ry="62" fill="none" stroke="#5ce1ff" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="3 7" />
            <circle r="3.5" fill="#ff7ad9" className="p28-sat">
              <animateMotion dur="20s" repeatCount="indefinite" path="M -232 0 A 232 62 0 1 1 232 0 A 232 62 0 1 1 -232 0" />
            </circle>
          </g>
        </svg>
        <div className="absolute left-[-165px] top-[-165px]">
          <Planet planet={WORLD} size="330px" state="active" />
        </div>
      </div>

      {MARKERS.map(([label, x, y, side]) => (
        <div key={label} className="pointer-events-none absolute" style={{ left: x, top: y }} aria-hidden>
          <span className="p28-ping absolute left-[-6px] top-[-6px] size-[12px] rounded-full bg-[#5ce1ff]" />
          <span className="absolute left-[-4px] top-[-4px] size-[8px] rounded-full bg-white shadow-[0_0_12px_#5ce1ff]" />
          <span
            className={`p28-glass absolute top-[-15px] whitespace-nowrap rounded-full px-[12px] py-[6px] text-[10px] uppercase tracking-[0.22em] text-[#dfe4ff] ${MONO}`}
            style={side === 'left' ? { right: 16 } : { left: 16 }}
          >
            {label}
          </span>
        </div>
      ))}

      {/* HUD chip, like the journey's progress readout */}
      <div className={`p28-glass pointer-events-none absolute bottom-[34px] right-[40px] flex items-center gap-[12px] rounded-full py-[8px] pl-[8px] pr-[18px] ${MONO}`} aria-hidden>
        <svg width="34" height="34" viewBox="0 0 52 52" className="-rotate-90">
          <circle cx="26" cy="26" r="22" fill="none" stroke="rgba(160,170,255,0.15)" strokeWidth="3" />
          <circle cx="26" cy="26" r="22" fill="none" stroke="#5ce1ff" strokeWidth="3" strokeLinecap="round" strokeDasharray="138.2" strokeDashoffset="18" />
        </svg>
        <span className="flex flex-col leading-[1.2]">
          <span className="text-[12px] text-white">15.42° N · 73.98° E</span>
          <span className="text-[9px] uppercase tracking-[0.3em] text-[#6b7099]">Farmagudi, Goa</span>
        </span>
      </div>
    </div>
  )
}

/** Mobile: copy first, then the world with its orbits and two landmark chips, then the CTA and stats. */
export function Page28Mobile() {
  return (
    <section className="p28 relative isolate overflow-hidden px-[20px] pb-[56px] pt-[92px] text-[#eef1ff]">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(90%_50%_at_70%_45%,#1a1450_0%,transparent_60%),radial-gradient(70%_40%_at_0%_10%,#0b2a4f_0%,transparent_65%),linear-gradient(180deg,#02030a_0%,#060824_45%,#0a0620_75%,#02030a_100%)]" aria-hidden>
        <svg className="absolute inset-0 size-full">
          {STARS.slice(0, 60).map((st, i) => (
            <circle key={i} cx={`${((st.x + 40) / 1360) * 100}%`} cy={`${((st.y + 200) / 760) * 100}%`} r={st.r} fill="#fff" opacity={st.o} className="p28-twinkle" style={{ animationDelay: `${st.d}s` }} />
          ))}
        </svg>
        <div className="p28-grid absolute bottom-0 left-[-60%] h-[300px] w-[220%]" />
      </div>

      <div className="mx-auto max-w-[620px]">
        <p className={`flex items-center gap-[12px] text-[11px] uppercase tracking-[0.36em] text-[#5ce1ff] ${MONO}`}>
          <span className="h-px w-[32px] bg-gradient-to-r from-transparent to-current" />
          Virtual campus · 3D
        </p>
        <h2 className={`mt-[16px] text-[clamp(38px,11.5vw,64px)] font-extrabold leading-[0.98] tracking-[-0.02em] ${DISPLAY}`}>
          <span className="p28-title block">STEP INTO</span>
          <span className="p28-title p28-title-accent block">IIT GOA</span>
          <span className="p28-title block">IN 3D.</span>
        </h2>

        {/* the world */}
        <div className="pointer-events-none relative mx-auto my-[10px] aspect-square w-[min(84vw,420px)]" aria-hidden>
          <svg className="absolute inset-0 size-full overflow-visible" viewBox="-330 -330 660 660">
            <g transform="rotate(-18)">
              <ellipse rx="300" ry="96" fill="none" stroke="url(#p28m-orbit)" strokeWidth="2" />
              <circle r="7" fill="#c8f7ff" className="p28-sat">
                <animateMotion dur="14s" repeatCount="indefinite" path="M 300 0 A 300 96 0 1 1 -300 0 A 300 96 0 1 1 300 0" />
              </circle>
            </g>
            <defs>
              <linearGradient id="p28m-orbit" x1="0" x2="1">
                <stop offset="0" stopColor="#5ce1ff" stopOpacity="0.1" />
                <stop offset="0.5" stopColor="#8a5cff" stopOpacity="0.7" />
                <stop offset="1" stopColor="#ff7ad9" stopOpacity="0.1" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-[19%]">
            <Planet planet={WORLD} size="100%" state="active" />
          </div>
          {[['Main Stage', 'right-[2%] top-[14%]'], ['Hostels', 'bottom-[14%] left-[0%]']].map(([label, pos]) => (
            <span key={label} className={`p28-glass absolute ${pos} flex items-center gap-[8px] whitespace-nowrap rounded-full px-[12px] py-[6px] text-[10px] uppercase tracking-[0.2em] text-[#dfe4ff] ${MONO}`}>
              <span className="size-[6px] rounded-full bg-white shadow-[0_0_10px_#5ce1ff]" />
              {label}
            </span>
          ))}
        </div>

        <p className={`text-[16px] italic leading-[1.55] text-[#a3a9cf] ${BODY}`}>
          Fly across the campus, find every venue and see where the festival comes alive — before you even arrive.
        </p>
        <button type="button" className={`p28-cta group ui-link relative mt-[24px] flex h-[58px] w-full items-center justify-center rounded-full px-[20px] text-[clamp(12px,3.6vw,14px)] font-semibold uppercase tracking-[0.12em] whitespace-nowrap text-white ${DISPLAY}`}>
          <span className="relative z-10 flex items-center gap-[12px]">
            Launch the world
            <span className="flex size-[28px] items-center justify-center rounded-full bg-white/15" aria-hidden>
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 7h10M8 3l4 4-4 4" />
              </svg>
            </span>
          </span>
        </button>
        <dl className="mt-[16px] grid grid-cols-3 gap-[10px]">
          {STATS.map(([value, label]) => (
            <div key={label} className="p28-glass rounded-[16px] px-[12px] py-[12px] text-center">
              <dd className={`text-[20px] font-semibold ${DISPLAY}`}>{value}</dd>
              <dt className={`mt-[4px] text-[9px] uppercase tracking-[0.18em] text-[#a3a9cf] ${MONO}`}>{label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export default function Page28() {
  if (useIsMobile()) return <Page28Mobile />
  return (
    <main className="relative bg-[#02030a]">
      <Artboard height={757} fillViewport>
        <Page28Scene />
      </Artboard>
    </main>
  )
}
