// Figma: CULTRANG1 › Home (new ABOUT section, Desktop 1280×757)
// Shown on the home page as the panel that slides up over the Taurus screen.

const imgCrimsonNebulaAndShadowedPlanets1 = '/assets/about/crimson-nebula-and-shadowed-planets1.png'
const imgWomanOnCloudsWithGlowingFingertipAndLotus1 = '/assets/about/woman-on-clouds-with-glowing-fingertip-and-lotus1.png'
const imgPurpleVioletCrateredPlanetCutout1 = '/assets/about/purple-violet-cratered-planet-cutout1.png'
const imgMauvePlanetWithGoldenLightArcs1 = '/assets/about/mauve-planet-with-golden-light-arcs1.png'

const KALNIA = { fontVariationSettings: '"wdth" 100' }

/** Full-bleed nebula behind the section (fills the whole window). */
export function AboutBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#120607]" aria-hidden>
      <img
        alt=""
        src={imgCrimsonNebulaAndShadowedPlanets1}
        className="absolute inset-0 size-full max-w-none object-cover object-[70%_30%]"
      />
    </div>
  )
}

/**
 * The ABOUT frame itself (1280×757 design px), static — no animation. Its background is
 * transparent so the full-bleed nebula shows through; everything else matches the Figma frame.
 */
export function AboutScene() {
  return (
    <div className="relative size-full" data-node-id="16:3" data-name="Desktop">
      {/* Arches */}
      <div className="absolute bg-gradient-to-b bottom-[-670px] from-[#804343] h-[970px] right-[-28px] rounded-[226px] to-[#1a0e0e] w-[529px]" data-node-id="16:6" />
      <div className="absolute bg-gradient-to-b bottom-[-213px] from-[#804343] h-[893px] left-[128px] rounded-[226px] to-[#1a0e0e] w-[514px]" data-node-id="16:8" />

      <h2 className="[word-break:break-word] absolute font-['Kalnia'] font-normal h-[104px] leading-[normal] left-[525px] text-[78px] text-white top-[113px] w-[292px]" style={KALNIA} data-node-id="16:9">
        ABOUT
      </h2>
      <div className="[word-break:break-word] absolute font-['Karma'] leading-[0] not-italic left-[540px] text-[20px] text-justify text-white top-[195px] w-[703px] whitespace-pre-wrap" data-node-id="16:10">
        <p className="leading-[normal] mb-0">​</p>
        <p className="leading-[normal] mb-0">
          Cultrang is a celebration of cultures and technology, designed to foster a sense of belonging by bringing together students from all disciplines. With a dynamic lineup of events, competitions, and workshops, Cultrang ’27 promises an enthralling experience for everyone.
        </p>
        <p className="leading-[normal] mb-0">​</p>
        <p className="leading-[normal]">
          At its core, “Constellation of Cultures” celebrates the beauty of diversity and connection. Just as individual stars shine with their own identity yet form meaningful constellations when connected, Cultrang ’26 brings together different cultures, traditions, ideas, and talents to create something greater together. From the richness of heritage to the possibilities of technology, every culture becomes a star in this shared constellation—connected by creativity, curiosity, and togetherness.
        </p>
      </div>

      {/* Planets at the bottom-left, behind the woman (Figma 418:464 rotated −65.14°, 418:466) */}
      <div
        className="absolute left-0 top-0 h-[186.265px] w-[182.87px] opacity-95"
        style={{ transformOrigin: '0 0', transform: 'matrix(0.420439, -0.907321, 0.907321, 0.420439, 51, 622.922)' }}
        data-node-id="418:464"
        data-name="Purple Violet Cratered Planet Cutout 1"
      >
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPurpleVioletCrateredPlanetCutout1} />
      </div>
      <div className="absolute left-[-43px] top-[562px] size-[195px]" data-node-id="418:466" data-name="Mauve Planet with Golden Light Arcs 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgMauvePlanetWithGoldenLightArcs1} />
      </div>

      <div className="absolute h-[767px] left-0 top-[38px] w-[717.3px]" data-node-id="16:11" data-name="Woman on Clouds with Glowing Fingertip and Lotus 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgWomanOnCloudsWithGlowingFingertipAndLotus1} />
      </div>

      {/* "ASTERIA THE GODDESS OF STARS" running up and around the left arch (Figma text-on-path 409:288:
          rounded rect 505×893 r226 at 119,72, starting at the middle of its left edge) */}
      <svg className="pointer-events-none absolute inset-0 overflow-visible" width="1280" height="757" viewBox="0 0 1280 757" aria-hidden data-node-id="409:288">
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
