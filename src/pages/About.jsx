// Figma: CULTRANG1 pages (for code) › /page-19 — ABOUT (Desktop 21:3, 1280×757)
// Shown on the home page as the panel that slides up over the Taurus screen.
import Artboard from '../components/Artboard'
import { useIsMobile } from '../components/useIsMobile'

const imgNebula = '/assets/page19/nebula.png'
const imgPurplePlanet = '/assets/page19/purple-planet.png'
const imgMauvePlanet = '/assets/page19/mauve-planet.png'
const imgEtherealWoman = '/assets/page19/ethereal-woman.png'

const KALNIA = { fontVariationSettings: '"wdth" 100' }

/** Full-bleed nebula behind the section (Figma 21:4), fills the whole window. */
export function AboutBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#120607]" aria-hidden>
      <img alt="" src={imgNebula} className="absolute inset-0 size-full max-w-none object-cover object-[70%_30%]" />
    </div>
  )
}

/** The ABOUT frame itself (1280×757 design px). Transparent so the full-bleed nebula shows through. */
export function AboutScene() {
  return (
    <div className="relative size-full" data-node-id="21:3" data-name="Desktop">
      {/* Arches */}
      <div className="absolute bottom-[-670px] right-[-28px] h-[970px] w-[529px] rounded-[226px] bg-gradient-to-b from-[#804343] to-[#1a0e0e]" data-node-id="21:5" />
      <div className="absolute bottom-[-213px] left-[128px] h-[893px] w-[514px] rounded-[226px] bg-gradient-to-b from-[#804343] to-[#1a0e0e]" data-node-id="21:6" />

      <h2 className="absolute left-[525px] top-[113px] h-[104px] w-[292px] font-['Kalnia'] text-[78px] font-normal leading-[normal] text-white" style={KALNIA} data-node-id="21:7">
        ABOUT
      </h2>
      <div className="absolute left-[540px] top-[195px] w-[703px] whitespace-pre-wrap text-justify font-['Karma'] text-[20px] leading-[normal] text-white" data-node-id="21:8">
        <p className="mb-0">​</p>
        <p className="mb-0">
          Cultrang is a celebration of cultures and technology, designed to foster a sense of belonging by bringing together students from all disciplines. With a dynamic lineup of events, competitions, and workshops, Cultrang ’27 promises an enthralling experience for everyone.
        </p>
        <p className="mb-0">​</p>
        <p>
          At its core, “Constellation of Cultures” celebrates the beauty of diversity and connection. Just as individual stars shine with their own identity yet form meaningful constellations when connected, Cultrang ’26 brings together different cultures, traditions, ideas, and talents to create something greater together. From the richness of heritage to the possibilities of technology, every culture becomes a star in this shared constellation—connected by creativity, curiosity, and togetherness.
        </p>
      </div>

      {/* Planets at the bottom-left, behind the woman */}
      <div className="absolute bottom-[55.76px] left-[51px] flex h-[244.235px] w-[245.888px] items-center justify-center" data-node-id="21:9">
        <div className="flex-none rotate-[-65.14deg]">
          <div className="relative h-[186.265px] w-[182.87px] opacity-95">
            <img alt="" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={imgPurplePlanet} />
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-[-43px] size-[195px]" data-node-id="21:10">
        <img alt="" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={imgMauvePlanet} />
      </div>

      <div className="absolute left-[-36px] top-[12px] h-[836px] w-[782.5px]" data-node-id="21:11" data-name="Ethereal Woman Among Clouds and Lotus 1">
        <img alt="" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={imgEtherealWoman} />
      </div>

      {/* "ASTERIA THE GODDESS OF STARS" running up and around the left arch (Figma text-on-path 21:12:
          rounded rect 505×893 r226 at 119,72, starting at the middle of its left edge) */}
      <svg className="pointer-events-none absolute inset-0 overflow-visible" width="1280" height="757" viewBox="0 0 1280 757" aria-hidden data-node-id="21:12">
        <defs>
          <path id="about-arch-path" d="M 119 518.5 L 119 298 A 226 226 0 0 1 345 72 L 398 72 A 226 226 0 0 1 624 298" />
        </defs>
        <text fill="#fff" fillOpacity="0.38" fontFamily="'Klee One', serif" fontWeight="400" fontSize="32">
          <textPath href="#about-arch-path" startOffset="0">
            ASTERIA THE GODDESS OF STARS
          </textPath>
        </text>
      </svg>
    </div>
  )
}

const ABOUT_TEXT = [
  'Cultrang is a celebration of cultures and technology, designed to foster a sense of belonging by bringing together students from all disciplines. With a dynamic lineup of events, competitions, and workshops, Cultrang ’27 promises an enthralling experience for everyone.',
  'At its core, “Constellation of Cultures” celebrates the beauty of diversity and connection. Just as individual stars shine with their own identity yet form meaningful constellations when connected, Cultrang ’26 brings together different cultures, traditions, ideas, and talents to create something greater together. From the richness of heritage to the possibilities of technology, every culture becomes a star in this shared constellation—connected by creativity, curiosity, and togetherness.',
]

/** Mobile: heading, Asteria standing in her arch with the planets at its foot, then the text. */
export function AboutMobile() {
  return (
    <section className="relative isolate overflow-hidden bg-[#120607] px-[22px] pb-[64px] pt-[92px] text-white">
      <img alt="" src={imgNebula} className="pointer-events-none absolute inset-0 -z-10 size-full object-cover object-[70%_30%]" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-black/10 via-black/25 to-black/70" aria-hidden />

      <div className="mx-auto max-w-[620px]">
        <p className="font-['Klee_One',serif] text-[13px] tracking-[0.18em] text-white/50">ASTERIA · THE GODDESS OF STARS</p>
        <h2 className="mt-[4px] font-['Kalnia'] text-[clamp(52px,16vw,84px)] font-normal leading-none" style={KALNIA}>
          ABOUT
        </h2>

        <div className="relative mx-auto mt-[30px] w-[min(80vw,400px)]">
          <div className="relative aspect-[514/620] overflow-hidden rounded-[999px_999px_32px_32px] bg-gradient-to-b from-[#804343] to-[#1a0e0e] shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
            <img alt="Asteria, the goddess of stars, among clouds and lotus" src={imgEtherealWoman} className="absolute inset-x-[-14%] bottom-0 h-[106%] w-[128%] max-w-none object-cover object-top" />
          </div>
          <img alt="" src={imgPurplePlanet} className="pointer-events-none absolute bottom-[8%] left-[-13%] w-[34%] rotate-[-65deg] opacity-95" aria-hidden />
          <img alt="" src={imgMauvePlanet} className="pointer-events-none absolute bottom-[-6%] right-[-10%] w-[30%]" aria-hidden />
        </div>

        <div className="mt-[44px] space-y-[18px] font-['Karma'] text-[17px] leading-[1.7] text-white/85">
          {ABOUT_TEXT.map((t) => (
            <p key={t.slice(0, 12)}>{t}</p>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function About() {
  if (useIsMobile()) return <AboutMobile />
  return (
    <main className="relative bg-black">
      <Artboard height={757} sticky fillViewport fit="contain" anchor="bottom" innerOverflow="visible" backdrop={<AboutBackdrop />}>
        <AboutScene />
      </Artboard>
    </main>
  )
}
