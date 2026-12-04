// /page-22 — Sponsors. Black, minimal layout in the type system of the CONTACT journey (Unbounded display,
// Space Grotesk body, JetBrains Mono labels). Moving element: a small satellite on a slow orbit in the hero,
// plus a slow logo marquee.
import { useDesignScale } from '../components/Artboard'
import '../components/SpaceJourney/SpaceJourney.css' // loads Unbounded / Space Grotesk / JetBrains Mono

const logo = (file) => `/assets/page22/${file}.png`

const TITLE = [
  ['SBI', 'title1'],
  ['Coca-Cola', 'title2'],
  ['Cantabil', 'title3'],
]
const PARTNERS = [
  ['Monster Energy', 'p1'],
  ['Metanova Esports', 'p2'],
  ['Pepero', 'p3'],
  ['Musée Musical', 'p4'],
  ['Pixelvide', 'p5'],
  ['Refuel Merchant', 'p6'],
  ['Studio Novera', 'p7'],
  ['The Legacy Closet', 'p8'],
  ['The South India Times', 'p9'],
]
const ALL = [...TITLE, ...PARTNERS]
const pad = (n) => String(n).padStart(2, '0')

// Sparse, fixed star field for the hero
const STARS = (() => {
  let s = 3
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647
  return Array.from({ length: 60 }, () => ({ x: rnd() * 100, y: rnd() * 100, r: rnd() * 1 + 0.4, o: rnd() * 0.5 + 0.15 }))
})()

// Orbit drawn in a 640×640 box: a tilted ellipse around a dark planet
const ORBIT = 'M 597.3 281 A 280 104 -8 1 1 42.7 359 A 280 104 -8 1 1 597.3 281'

function Satellite() {
  return (
    <svg viewBox="0 0 64 28" width="112" height="49" aria-hidden className="overflow-visible">
      <g fill="none" stroke="#e8e8e8" strokeWidth="1.2">
        <rect x="2" y="7" width="20" height="14" rx="1" />
        <path d="M2 14h20M9 7v14M15 7v14" strokeOpacity="0.5" />
        <rect x="42" y="7" width="20" height="14" rx="1" />
        <path d="M42 14h20M49 7v14M55 7v14" strokeOpacity="0.5" />
        <path d="M22 14h5M37 14h5" />
      </g>
      <rect x="27" y="8" width="10" height="12" rx="2" fill="#f4f4f4" />
      <circle className="sp-beacon" cx="32" cy="4.4" r="2" fill="#fff" />
      <path d="M32 6.5V8" stroke="#f4f4f4" strokeWidth="1" />
    </svg>
  )
}

function Plate({ name, file, big = false }) {
  return (
    <div className={`sp-plate ${big ? 'sp-plate--big' : ''}`}>
      <img src={logo(file)} alt={name} loading="lazy" draggable="false" />
    </div>
  )
}

function SectionHead({ index, title, count }) {
  return (
    <div className="sp-head">
      <span className="sp-mono text-white/40">{index}</span>
      <h2 className="sp-display text-[clamp(22px,2.6vw,34px)] font-semibold text-white">{title}</h2>
      <span className="sp-rule" />
      <span className="sp-mono text-white/40">{pad(count)}</span>
    </div>
  )
}

// Layout is designed for windows up to 1440px wide; beyond that (big screens, browser zoomed out) the whole
// page is zoomed up so it keeps the same proportions as the rest of the site, which scales with width.
const LAYOUT_WIDTH = 1440

export default function Sponsors() {
  const zoom = Math.max(1, useDesignScale(LAYOUT_WIDTH))
  return (
    <main className="sp-page relative min-h-screen overflow-hidden bg-black text-white" style={{ zoom }}>
      {/* ---------- hero ---------- */}
      <section className="relative mx-auto flex min-h-[640px] max-w-[1240px] flex-col justify-center px-[clamp(20px,5vw,64px)] pt-[110px] pb-[60px]">
        <svg className="pointer-events-none absolute inset-0 size-full" aria-hidden>
          {STARS.map((st, i) => (
            <circle key={i} cx={`${st.x}%`} cy={`${st.y}%`} r={st.r} fill="#fff" opacity={st.o} />
          ))}
        </svg>

        {/* orbiting satellite */}
        <div className="sp-orbit-box pointer-events-none absolute right-[-60px] top-1/2" aria-hidden>
          <div className="sp-planet" />
          <svg className="absolute inset-0 overflow-visible" width="640" height="640">
            <path d={ORBIT} fill="none" stroke="rgba(255,255,255,0.32)" strokeWidth="1.2" strokeDasharray="2 7" strokeLinecap="round" />
            <ellipse cx="320" cy="320" rx="200" ry="70" transform="rotate(14 320 320)" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
          </svg>
          <div className="sp-satellite" style={{ offsetPath: `path("${ORBIT}")` }}>
            <Satellite />
          </div>
        </div>

        <p className="sp-mono relative text-white/50">Cultrang ’27 — Partners</p>
        <h1 className="sp-display relative mt-[18px] text-[clamp(44px,12.5vw,184px)] font-extrabold leading-[0.9] tracking-[-0.04em]">
          Sponsors
        </h1>
        <div className="relative mt-[36px] flex flex-wrap items-end gap-x-[72px] gap-y-[28px] border-t border-white/10 pt-[24px]">
          <p className="sp-body max-w-[460px] text-[17px] leading-[1.6] text-white/60">
            Cultrang is made possible by the brands that back culture, creativity and the people who bring them to life.
          </p>
          <dl className="flex gap-[40px]">
            {[
              ['Title', TITLE.length],
              ['Partners', PARTNERS.length],
            ].map(([label, n]) => (
              <div key={label}>
                <dd className="sp-display text-[34px] font-semibold leading-none">{pad(n)}</dd>
                <dt className="sp-mono mt-[8px] text-white/40">{label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- title sponsors ---------- */}
      <section className="mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)] pt-[40px]">
        <SectionHead index="01" title="Title Sponsors" count={TITLE.length} />
        <div className="mt-[28px] grid gap-[16px] md:grid-cols-3">
          {TITLE.map(([name, file], i) => (
            <article key={file} className="sp-card group">
              <Plate name={name} file={file} big />
              <div className="flex items-baseline justify-between px-[6px] pt-[16px]">
                <h3 className="sp-body text-[17px] font-medium">{name}</h3>
                <span className="sp-mono text-white/35">{pad(i + 1)}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- partners ---------- */}
      <section className="mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)] pt-[96px]">
        <SectionHead index="02" title="Partners" count={PARTNERS.length} />
        <div className="sp-grid mt-[28px]">
          {PARTNERS.map(([name, file]) => (
            <div key={file} className="sp-cell group">
              <Plate name={name} file={file} />
              <span className="sp-mono mt-[14px] block text-white/45 transition-colors group-hover:text-white/80">{name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- marquee ---------- */}
      <section className="pt-[110px]" aria-label="All sponsors">
        <p className="sp-mono mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)] text-white/40">In good company</p>
        <div className="sp-marquee mt-[22px]">
          <div className="sp-marquee-track" aria-hidden>
            {[0, 1].map((k) => (
              <div key={k} className="sp-marquee-group">
                {ALL.map(([, file]) => (
                  <img key={file} src={logo(file)} alt="" draggable="false" />
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- call to action over a rising crescent moon ---------- */}
      <section className="sp-moonrise relative mt-[110px]">
        <div className="relative z-[1] mx-auto max-w-[1240px] px-[clamp(20px,5vw,64px)]">
        <div className="flex flex-wrap items-end justify-between gap-[32px] border-t border-white/10 pt-[40px]">
          <h2 className="sp-display max-w-[640px] text-[clamp(28px,4vw,52px)] font-semibold leading-[1.05] tracking-[-0.02em]">
            Put your brand among the stars.
          </h2>
          <a href="mailto:sponsor@cultrang.in" className="sp-cta">
            Become a sponsor
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M3 11 11 3M5 3h6v6" />
            </svg>
          </a>
        </div>
        </div>
        {/* the whole crescent, turned into an arch; the page ends where its tips touch the bottom */}
        <div className="sp-moon-wrap" aria-hidden>
          <img className="sp-moon" src="/assets/page22/moon.png" alt="" draggable="false" />
        </div>
      </section>
    </main>
  )
}
