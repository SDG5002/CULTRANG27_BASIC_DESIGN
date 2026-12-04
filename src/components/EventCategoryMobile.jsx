// Mobile layout shared by the Technical (/page-6) and Cultural (/page-18) event pages: the floating island with
// the title, then the event bubbles as a zigzag constellation, joined by a dotted line, each one tappable.
import { Link } from 'react-router-dom'

const imgSpace = '/assets/coding/whats-your-favorite-space-photo-v05-c4-z5-e79-mny213.png'
const imgBubble = '/assets/coding/chat-gpt-image-sep252026011150-pm7.png'

export const EVENT_BUBBLES = [
  { label: 'CODING', to: '/page-7', scale: 0.86 },
  { label: 'TECHNICAL DESIGN', to: '/page-7', scale: 0.92 },
  { label: 'MISCELLANEOUS', to: '/page-7', scale: 1 },
  { label: 'WEB DEVELOPMENT', to: '/page-7', scale: 0.9 },
  { label: 'ELECTRONICS AND ROBOTICS', to: '/page-7', scale: 0.96 },
]

// Geometry in units of the container width: each bubble slot is SLOT wide, rows overlap by OVERLAP.
const SLOT = 60
const STEP = SLOT - 16
const centerX = (i) => (i % 2 ? 100 - SLOT / 2 + 2 : SLOT / 2 - 2)
const centerY = (i) => i * STEP + SLOT / 2

export default function EventCategoryMobile({ title, island, bubbles = EVENT_BUBBLES }) {
  const height = (bubbles.length - 1) * STEP + SLOT
  const points = bubbles.map((_, i) => `${centerX(i)},${centerY(i)}`).join(' ')
  return (
    <main className="relative isolate overflow-hidden bg-black px-[16px] pb-[64px] pt-[76px] text-white">
      <img alt="" src={imgSpace} className="pointer-events-none absolute inset-0 -z-10 size-full object-cover opacity-60" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-black/0 via-black/20 to-black/60" aria-hidden />

      <header className="relative mx-auto max-w-[560px]">
        <img alt="" src={island} className="m-float mx-auto w-[min(88vw,480px)] object-contain" aria-hidden />
        <h1 className="relative -mt-[16%] text-center font-['Rancho'] text-[clamp(54px,16vw,92px)] leading-[0.9] [text-shadow:0_4px_30px_rgba(0,0,0,0.6)]">{title}</h1>
        <p className="mt-[12px] text-center font-['Kalnia'] text-[12px] tracking-[0.28em] text-white/55" style={{ fontVariationSettings: '"wdth" 100' }}>
          TAP A PLANET TO EXPLORE
        </p>
      </header>

      <ol className="relative mx-auto mt-[28px] w-full max-w-[520px]" style={{ aspectRatio: `100 / ${height}` }}>
        <svg className="pointer-events-none absolute inset-0 size-full overflow-visible" viewBox={`0 0 100 ${height}`} aria-hidden>
          <polyline points={points} fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="0.4" strokeDasharray="0.6 1.6" strokeLinecap="round" />
        </svg>
        {bubbles.map((b, i) => (
          <li
            key={b.label}
            className="absolute flex items-center justify-center"
            style={{ left: `${centerX(i) - SLOT / 2}%`, top: `${(centerY(i) - SLOT / 2) / height * 100}%`, width: `${SLOT}%`, aspectRatio: '1' }}
          >
            <Link to={b.to} className="group relative flex size-full items-center justify-center rounded-full" style={{ scale: b.scale }}>
              <img alt="" src={imgBubble} className="pointer-events-none absolute inset-0 size-full rotate-[-56deg] object-contain transition-transform duration-500 group-active:scale-95" />
              <span className="relative px-[14%] text-center font-['Rancho'] text-[clamp(19px,5.6vw,32px)] leading-[0.95] [text-shadow:0_2px_14px_rgba(0,0,0,0.65)]">{b.label}</span>
            </Link>
          </li>
        ))}
      </ol>
    </main>
  )
}
