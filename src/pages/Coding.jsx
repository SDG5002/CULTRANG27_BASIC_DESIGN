// /page-7 — event category page (Coding). Same look as the Figma frame, but laid out in normal flow so it
// grows with any number of events: the space background is generated in CSS and tiles endlessly, and the
// event cards are rendered from a list (swap EVENTS for data from the backend).
import { Link } from 'react-router-dom'
import { useDesignScale } from '../components/Artboard'
import { useIsMobile } from '../components/useIsMobile'

const A = '/assets/coding/'
const imgSpacePhoto = `${A}whats-your-favorite-space-photo-v05-c4-z5-e79-mny213.png` // used inside the pills only
const imgPlanet = `${A}chat-gpt-image-sep252026011150-pm7.png`
const imgEarth = `${A}chat-gpt-image-sep212026034114-pm2.png`
const imgOrbit = `${A}ellipse19.svg`
const imgTeamRing = `${A}ellipse17.svg`

const DESCRIPTION =
  'CodeRush is a fast-paced competitive programming duel where participants compete in 1v1 knockout rounds. Each round features a single problem (rated 800–1600 on the Codeforces scale), and the first person to solve it correctly and pass all test cases advances.'

/**
 * Event shape (what the backend should send):
 *   { id, title, description, poster, teamSize, rulebookUrl?, registerTo? }
 * rulebookUrl: external link (PDF); registerTo: in-app route.
 */
export const CODING_EVENTS = [
  { id: 'code-rush', title: 'CODE RUSH', description: DESCRIPTION, poster: `${A}chat-gpt-image-sep252026021918-pm1.png`, teamSize: '1 Member', registerTo: '/page-4' },
  { id: 'fizzbuzz', title: 'FIZZBUZZ', description: DESCRIPTION, poster: `${A}chat-gpt-image-sep252026032149-pm1.png`, teamSize: '2 Member', registerTo: '/page-4' },
]

const RANCHO = "font-['Rancho'] leading-[normal] text-white"
const GLASS = 'bg-[rgba(217,217,217,0.04)] backdrop-blur-[2px]'

/* ---------- endlessly tiling space background (no fixed-size image) ---------- */
function starTile(size, count, seed, maxR, minO) {
  let s = seed
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647
  let dots = ''
  for (let i = 0; i < count; i++) {
    const r = (rnd() * maxR + 0.25).toFixed(2)
    const o = (minO + rnd() * (1 - minO)).toFixed(2)
    dots += `<circle cx="${(rnd() * size).toFixed(1)}" cy="${(rnd() * size).toFixed(1)}" r="${r}" fill="#fff" opacity="${o}"/>`
  }
  return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">${dots}</svg>`)}")`
}
const SPACE_BG = {
  backgroundColor: '#07050f',
  backgroundImage: [
    starTile(420, 140, 11, 0.6, 0.25), // fine dust
    starTile(900, 60, 29, 1.1, 0.4), // brighter stars
    // nebula glow, repeating every 1400px down the page
    'radial-gradient(38% 22% at 12% 30%, rgba(78, 70, 170, 0.28), transparent 70%)',
    'radial-gradient(34% 20% at 88% 62%, rgba(120, 60, 160, 0.22), transparent 70%)',
    'radial-gradient(30% 16% at 45% 92%, rgba(50, 90, 170, 0.18), transparent 70%)',
  ].join(','),
  backgroundSize: '420px 420px, 900px 900px, 100% 1400px, 100% 1400px, 100% 1400px',
  backgroundRepeat: 'repeat, repeat, repeat-y, repeat-y, repeat-y',
}

/** RULE BOOK / REGISTER pill: space photo inside a rounded pill. */
function Pill({ label, width, to, href, ariaLabel, className = 'h-[65px] text-[36px]' }) {
  const cls = `ui-link relative flex items-center justify-center overflow-hidden rounded-full ${RANCHO} ${className}`
  const style = { width, backgroundImage: `url("${imgSpacePhoto}")`, backgroundSize: '1400px auto', backgroundPosition: '45% 52%' }
  const inner = <span className="relative">{label}</span>
  if (to) return <Link to={to} aria-label={ariaLabel} className={cls} style={style}>{inner}</Link>
  if (href) return <a href={href} target="_blank" rel="noreferrer" aria-label={ariaLabel} className={cls} style={style}>{inner}</a>
  return <button type="button" aria-label={ariaLabel} className={cls} style={style}>{inner}</button>
}

function EventCard({ event }) {
  return (
    <article className={`relative w-[964px] rounded-[12px] border border-white/75 px-[56px] pt-[27px] pb-[34px] ${GLASS}`}>
      <h2 className={`w-[367px] text-center text-[52px] ${RANCHO}`}>{event.title}</h2>
      <div className="mt-[16px] flex items-start justify-between">
        <div className="flex w-[533px] flex-col">
          <div className={`min-h-[283px] rounded-[12px] px-[27px] pt-[24px] pb-[28px] ${GLASS}`}>
            <h3 className={`text-[43px] ${RANCHO}`}>Description</h3>
            <p className={`mt-[14px] text-justify text-[27px] ${RANCHO}`}>{event.description}</p>
          </div>
          <div className="mt-[34px] flex gap-[26px]">
            <Pill label="RULE BOOK" width={235} href={event.rulebookUrl} ariaLabel={`${event.title} rule book`} />
            <Pill label="REGISTER" width={279} to={event.registerTo} ariaLabel={`Register for ${event.title}`} />
          </div>
        </div>
        <div className="mr-[-27px] flex w-[273px] flex-col items-center">
          <div className={`flex h-[284px] w-full items-center justify-center rounded-t-[12px] rounded-br-[3px] ${GLASS}`}>
            <img src={event.poster} alt={`${event.title} poster`} loading="lazy" className="h-[235px] w-[228px] object-cover" />
          </div>
          <div className="relative mt-[-16px] flex h-[120px] w-[273px] flex-col items-center justify-center">
            <img src={imgTeamRing} alt="" aria-hidden className="pointer-events-none absolute inset-0 size-full" />
            <p className={`relative text-center text-[26px] ${RANCHO}`}>
              TEAM SIZE
              <br />
              {event.teamSize}
            </p>
          </div>
        </div>
      </div>
    </article>
  )
}

/** Mobile card: title and team-size chip, the poster full width, the description, then both pills. */
function MobileEventCard({ event }) {
  return (
    <article className={`rounded-[22px] border border-white/40 p-[16px] pb-[18px] ${GLASS}`}>
      <div className="flex items-start justify-between gap-[12px]">
        <h2 className={`text-[clamp(34px,10vw,46px)] ${RANCHO}`}>{event.title}</h2>
        <p className={`mt-[6px] shrink-0 rounded-full border border-white/35 px-[12px] py-[4px] text-center text-[17px] leading-[1.1] ${RANCHO}`}>
          {event.teamSize}
        </p>
      </div>
      <div className={`mt-[12px] rounded-[16px] p-[10px] ${GLASS}`}>
        <img src={event.poster} alt={`${event.title} poster`} loading="lazy" className="aspect-square w-full rounded-[10px] object-cover" />
      </div>
      <div className={`mt-[12px] rounded-[16px] px-[16px] pb-[16px] pt-[12px] ${GLASS}`}>
        <h3 className={`text-[28px] ${RANCHO}`}>Description</h3>
        <p className={`mt-[6px] text-[19px] !leading-[1.4] ${RANCHO} text-white/90`}>{event.description}</p>
      </div>
      <div className="mt-[16px] grid grid-cols-2 gap-[10px]">
        <Pill label="RULE BOOK" href={event.rulebookUrl} ariaLabel={`${event.title} rule book`} className="h-[54px] text-[25px]" />
        <Pill label="REGISTER" to={event.registerTo} ariaLabel={`Register for ${event.title}`} className="h-[54px] text-[25px]" />
      </div>
    </article>
  )
}

function CodingMobile({ title, events }) {
  return (
    <main className="relative overflow-hidden px-[16px] pb-[64px] pt-[84px]" style={SPACE_BG}>
      <img src={imgPlanet} alt="" aria-hidden className="pointer-events-none absolute right-[-70px] top-[20px] w-[220px] opacity-20" />
      <header className="relative mx-auto flex h-[150px] max-w-[560px] items-center justify-center">
        <img src={imgOrbit} alt="" aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 w-[min(86vw,420px)] max-w-none -translate-x-1/2 -translate-y-1/2 -scale-y-100 rotate-[-16.74deg]" />
        <h1 className="relative font-['Redressed'] text-[clamp(64px,20vw,104px)] leading-none text-white">{title}</h1>
      </header>
      <div className="mx-auto mt-[24px] flex max-w-[560px] flex-col gap-[28px]">
        {events.map((ev) => (
          <MobileEventCard key={ev.id} event={ev} />
        ))}
      </div>
    </main>
  )
}

export default function Coding({ title = 'CODING', events = CODING_EVENTS }) {
  // Laid out on a 1280px-wide design and scaled to the window, like the site's other pages.
  const zoom = useDesignScale(1280)
  const isMobile = useIsMobile()
  if (isMobile) return <CodingMobile title={title} events={events} />
  return (
    <main className="relative overflow-hidden" style={SPACE_BG}>
      <div className="relative w-[1280px]" style={{ zoom, minHeight: `calc(100vh / ${zoom})` }}>
        {/* header: planet, orbit and title */}
        <div className="pointer-events-none absolute right-[-77px] top-[-70px] h-[293px] w-[301px] opacity-20" aria-hidden>
          <img src={imgPlanet} alt="" className="size-full object-cover" />
        </div>
        <div className="pointer-events-none absolute left-[426px] top-[87px] flex h-[191.4px] w-[470.3px] items-center justify-center" aria-hidden>
          <img src={imgOrbit} alt="" className="h-[57.3px] w-[473.9px] -scale-y-100 rotate-[-16.74deg]" />
        </div>
        <img src={imgEarth} alt="" aria-hidden className="pointer-events-none absolute right-[427px] top-[96px] size-[25px] object-cover opacity-50" />
        <h1 className={`relative mx-auto w-[719px] translate-x-[14.5px] pt-[108px] text-center font-['Redressed'] text-[110px] leading-[88px] text-white`}>
          {title}
        </h1>

        {/* events: any number, stacked */}
        <div className="flex flex-col items-center gap-[165px] pt-[192px] pb-[113px]">
          {events.map((ev) => (
            <EventCard key={ev.id} event={ev} />
          ))}
        </div>
      </div>
    </main>
  )
}
