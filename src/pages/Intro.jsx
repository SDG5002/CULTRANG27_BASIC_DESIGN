// Figma: CULTRANG1 › /page-10 (Desktop 1280×742)
import { Link } from 'react-router-dom'
import Artboard from '../components/Artboard'
import { useIsMobile } from '../components/useIsMobile'

const imgWhatsYourFavoriteSpacePhotoV05C4Z5E79Mny212 = "/assets/coding/whats-your-favorite-space-photo-v05-c4-z5-e79-mny213.png";
const imgWatercolourWaveCloudBorder2 = "/assets/intro/watercolour-wave-cloud-border2.png";
const imgChatGptImageSep212026044209Pm1 = "/assets/home/hero-floating-island.png";
const imgCelestialCrimsonAndGoldWatercolorPlanet1 = "/assets/intro/celestial-crimson-and-gold-watercolor-planet1.png";
const imgWatercolourCelestialPlanetWithGoldenSpeckles1 = "/assets/intro/watercolour-celestial-planet-with-golden-speckles1.png";
const imgGoldenWatercolorMoonSphere1 = "/assets/intro/golden-watercolor-moon-sphere1.png";
const imgLine2 = "/assets/intro/line2.svg";
const imgLine3 = "/assets/intro/line3.svg";
const imgLine4 = "/assets/intro/line4.svg";

export function IntroScene({ enterLink = true }) {
  return (
    <>
      <div className="bg-white relative size-full" data-node-id="2:574" data-name="Desktop">
        <div className="absolute bg-black h-[819px] left-[-25px] top-[-77px] w-[1339px]" data-node-id="2:575" />
        <div className="absolute aspect-[2560/1600] bottom-[-84px] left-[-1134px] opacity-62 top-[-814px]" data-node-id="2:576" data-name="whats-your-favorite-space-photo-v0-5c4z5e79mny21 2">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgWhatsYourFavoriteSpacePhotoV05C4Z5E79Mny212} />
        </div>
        <div className="absolute bottom-[-34.93px] flex h-[447.93px] items-center justify-center right-[-694.19px] w-[1335.186px]" data-node-id="2:577">
          <div className="-scale-y-100 flex-none rotate-[179.87deg]">
            <div className="h-[444.935px] relative w-[1334.19px]" data-name="Watercolour Wave Cloud Border 2">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgWatercolourWaveCloudBorder2} />
            </div>
          </div>
        </div>
        <div className="absolute bottom-[124px] h-[468px] left-[-25px] w-[536px]" data-node-id="2:578" data-name="ChatGPT Image Sep 21, 2026, 04_42_09 PM 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgChatGptImageSep212026044209Pm1} />
        </div>
        <div className="absolute bottom-[-88px] h-[501px] left-[-195px] w-[1502px]" data-node-id="2:580" data-name="Watercolour Wave Cloud Border 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgWatercolourWaveCloudBorder2} />
        </div>
        {/* Middle (red) planet + thread: drops in, then sways from the thread */}
        <div className="planet-drop pointer-events-none absolute inset-0" style={{ animationDelay: '0.15s' }}>
          <div className="planet-sway absolute inset-0" style={{ transformOrigin: '947px 0px', animationDelay: '1.05s' }}>
            <div className="absolute top-[-600px] h-[600px] w-px bg-white/90" style={{ left: 947 }} />
            <div className="absolute flex h-[14px] items-center justify-center left-[947px] top-0 w-0" data-node-id="2:589">
              <div className="flex-none rotate-90">
                <div className="h-0 relative w-[14px]">
                  <div className="absolute inset-[-1px_0_0_0]">
                    <img alt="" className="block max-w-none size-full" src={imgLine4} />
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute h-[261px] left-[812px] top-[9px] w-[270px]" data-node-id="2:579" data-name="Celestial Crimson and Gold Watercolor Planet 1">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgCelestialCrimsonAndGoldWatercolorPlanet1} />
            </div>
          </div>
        </div>
        {/* Left (gold) planet + thread: drops in, then sways from the thread */}
        <div className="planet-drop pointer-events-none absolute inset-0" style={{ animationDelay: '0.5s' }}>
          <div className="planet-sway absolute inset-0" style={{ transformOrigin: '778px 0px', animationDelay: '1.40s' }}>
            <div className="absolute top-[-600px] h-[600px] w-px bg-white/90" style={{ left: 778 }} />
            <div className="absolute flex h-[225px] items-center justify-center left-[778px] top-[-4px] w-0" data-node-id="2:584">
              <div className="flex-none rotate-90">
                <div className="h-0 relative w-[225px]">
                  <div className="absolute inset-[-1px_0_0_0]">
                    <img alt="" className="block max-w-none size-full" src={imgLine3} />
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute flex h-[217.356px] items-center justify-center left-[678px] top-[191px] w-[199.297px]" data-node-id="2:582">
              <div className="flex-none rotate-[70.74deg]">
                <div className="h-[148.84px] relative w-[178.241px]" data-name="Golden Watercolor Moon Sphere 1">
                  <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgGoldenWatercolorMoonSphere1} />
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Right (blue) planet + thread: drops in, then sways from the thread */}
        <div className="planet-drop pointer-events-none absolute inset-0" style={{ animationDelay: '0.85s' }}>
          <div className="planet-sway absolute inset-0" style={{ transformOrigin: '1172px 0px', animationDelay: '1.75s' }}>
            <div className="absolute top-[-600px] h-[600px] w-px bg-white/90" style={{ left: 1172 }} />
            <div className="absolute flex h-[150px] items-center justify-center left-[1172px] top-[7px] w-px" data-node-id="2:583">
              <div className="flex-none rotate-[90.38deg]">
                <div className="h-0 relative w-[150.003px]">
                  <div className="absolute inset-[-1px_0_0_0]">
                    <img alt="" className="block max-w-none size-full" src={imgLine2} />
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute h-[151px] right-[18px] top-[157px] w-[180px]" data-node-id="2:581" data-name="Watercolour Celestial Planet with Golden Speckles 1">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgWatercolourCelestialPlanetWithGoldenSpeckles1} />
            </div>
          </div>
        </div>
        <div className="[word-break:break-word] absolute contents leading-[normal] left-[487px] text-white top-[329px]" data-node-id="2:585" data-name="CULTRANG HERO LOGO">
          <p className="absolute font-['Monoton'] h-[95.888px] not-italic right-[793px] text-[74.86px] top-[355.06px] translate-x-full w-[594px]" data-node-id="2:586">
            CULTRANG
          </p>
          <p className="absolute font-['Kalnia'] font-normal h-[36.168px] left-[491.25px] text-[23.552px] top-[456.85px] w-[398.549px]" data-node-id="2:587" style={{ fontVariationSettings: '"wdth" 100' }}>
            CONSTELLATION OF CULTURES
          </p>
          <p className="absolute font-['Kalnia'] font-normal h-[26.075px] left-[894.05px] text-[30.281px] top-[329px] w-[94.326px]" data-node-id="2:588" style={{ fontVariationSettings: '"wdth" 100' }}>
            2027
          </p>
        </div>

        {/* Logo → home (only on the standalone /page-10 route) */}
        {enterLink && (
          <Link to="/page" aria-label="Enter CULTRANG 2027" className="hotspot square left-[480px] top-[325px] h-[175px] w-[610px]" />
        )}
      </div>
    </>
  )
}

// Hanging planets of the mobile hero: [image, x (% of width), thread length, size, drop delay]
const HANGING = [
  [imgGoldenWatercolorMoonSphere1, 19, 'clamp(90px,19svh,190px)', 'clamp(84px,24vw,170px)', 0.5],
  [imgCelestialCrimsonAndGoldWatercolorPlanet1, 52, 'clamp(26px,5svh,60px)', 'clamp(130px,38vw,260px)', 0.15],
  [imgWatercolourCelestialPlanetWithGoldenSpeckles1, 84, 'clamp(70px,14svh,150px)', 'clamp(84px,24vw,170px)', 0.85],
]

/** Mobile landing: planets hang from the top, the wordmark sits in the middle, the island floats on clouds below. */
export function IntroMobile({ enterLink = true }) {
  const Wordmark = enterLink ? Link : 'div'
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-black text-white">
      <img alt="" src={imgWhatsYourFavoriteSpacePhotoV05C4Z5E79Mny212} className="pointer-events-none absolute inset-0 -z-10 size-full object-cover object-[60%_40%] opacity-60" />

      {/* hanging planets */}
      <div className="relative min-h-[32svh] flex-1" aria-hidden>
        {HANGING.map(([src, x, thread, size, delay]) => (
          <div key={src} className="planet-drop absolute top-0 -translate-x-1/2" style={{ left: `${x}%`, animationDelay: `${delay}s` }}>
            <div className="planet-sway flex flex-col items-center" style={{ transformOrigin: '50% 0', animationDelay: `${delay + 0.9}s` }}>
              <span className="w-px bg-white/90" style={{ height: thread }} />
              <img alt="" src={src} className="object-contain" style={{ width: size, height: size }} />
            </div>
          </div>
        ))}
      </div>

      {/* wordmark */}
      <Wordmark {...(enterLink ? { to: '/page', 'aria-label': 'Enter CULTRANG 2027' } : {})} className="relative mx-auto block px-[16px] pt-[8px] text-center">
        <span className="block text-right font-['Kalnia'] text-[clamp(18px,5.4vw,30px)] leading-none" style={{ fontVariationSettings: '"wdth" 100' }}>
          2027
        </span>
        <span className="block font-['Monoton'] text-[clamp(42px,13.4vw,92px)] leading-[1.15]">CULTRANG</span>
        <span className="mt-[6px] block font-['Kalnia'] text-[clamp(12px,3.7vw,20px)] tracking-[0.06em]" style={{ fontVariationSettings: '"wdth" 100' }}>
          CONSTELLATION OF CULTURES
        </span>
      </Wordmark>

      {/* island on the clouds */}
      <div className="pointer-events-none relative mt-[2svh] h-[clamp(210px,36svh,420px)]" aria-hidden>
        <img alt="" src={imgChatGptImageSep212026044209Pm1} className="absolute bottom-[18%] left-[-4%] w-[min(70vw,440px)] object-contain" />
        <img alt="" src={imgWatercolourWaveCloudBorder2} className="absolute bottom-[-8%] left-1/2 w-[max(170%,720px)] max-w-none -translate-x-1/2 object-contain" />
      </div>
    </section>
  )
}

export default function Intro() {
  if (useIsMobile()) return <IntroMobile />
  return (
    <Artboard height={742}>
      <IntroScene />
    </Artboard>
  )
}
