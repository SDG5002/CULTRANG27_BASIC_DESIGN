// Figma: CULTRANG1 › /page (Desktop 1280×3820), with /page-10 and /page-13 as the opening screens
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import Artboard from '../components/Artboard'
import { panelTop } from '../components/SiteNav'
import { IntroScene } from './Intro'
import { TaurusScene, TaurusTicker } from './Taurus'
import { AboutBackdrop, AboutScene } from './About'

const img3rdImg = "/assets/coding/whats-your-favorite-space-photo-v05-c4-z5-e79-mny213.png";
const imgBackgroundWheel = "/assets/home/background-wheel.png";
const imgChatGptImageSep212026034052Pm1 = "/assets/coding/chat-gpt-image-sep212026034052-pm2.png";
const imgChatGptImageSep242026120444Am1 = "/assets/home/chat-gpt-image-sep242026120444-am1.png";
const imgChatGptImageSep212026034114Pm1 = "/assets/coding/chat-gpt-image-sep212026034114-pm2.png";
const imgChatGptImageSep242026120302Am1 = "/assets/home/chat-gpt-image-sep242026120302-am1.png";
const imgChatGptImageSep242026091702Pm1 = "/assets/home/chat-gpt-image-sep242026091702-pm1.png";
const imgChatGptImageSep242026091150Pm1 = "/assets/home/chat-gpt-image-sep242026091150-pm1.png";
const imgScreenshot202609130906351 = "/assets/home/screenshot202609130906351.png";
const imgScreenshot202609130906352 = "/assets/home/screenshot202609130906352.png";
const imgChatGptImageSep242026091251Pm1 = "/assets/home/chat-gpt-image-sep242026091251-pm1.png";
const imgGmail = "/assets/home/gmail.png";
const imgInstagramLogo = "/assets/home/instagram-logo.png";
const imgWhatsApp = "/assets/home/whats-app.png";
const imgChatGptImageSep212026053923Pm2 = "/assets/home/chat-gpt-image-sep212026053923-pm2.png";
const imgChatGptImageSep242026085725Pm1 = "/assets/home/chat-gpt-image-sep242026085725-pm1.png";
const imgHandDrawnpatches = "/assets/home/hand-drawnpatches.svg";
const imgCircleDesign = "/assets/home/circle-design.svg";
const imgRandomDot = "/assets/home/random-dot.svg";
const imgEllipse4 = "/assets/home/ellipse4.svg";
const imgEllipse7 = "/assets/home/ellipse7.svg";
const imgEllipse5 = "/assets/home/ellipse5.svg";
const imgEllipse8 = "/assets/home/ellipse8.svg";

const KALNIA = { fontVariationSettings: '"wdth" 100' }

// Home is a stack of full-screen panels; each one slides up over the previous one:
//   1. landing — the hanging-planets hero (/page-10)
//   2. Taurus  — "Constellations of Cultures" (/page-13) with the news ticker
//   3. About   — the new ABOUT frame from the Figma page "Home" (About.jsx)
//   4. Events  — the rest of the Figma home page (planets, merch, footer), scrolls normally
const EVENTS_TOP = 1900 // design y where the Figma home frame now starts (just above the planets)
const PANELS = ['landing', 'taurus', 'about']

export default function Home() {
  const dims = useRef({})
  const location = useLocation()
  const navigate = useNavigate()

  // Arriving from another page via the navbar (ABOUT / EVENT): jump straight to that section.
  const section = location.state?.section
  useEffect(() => {
    if (!section) return
    const frame = requestAnimationFrame(() => {
      window.scrollTo({ top: section === 'top' ? 0 : panelTop(section), behavior: 'instant' })
      navigate('.', { replace: true, state: null })
    })
    return () => cancelAnimationFrame(frame)
  }, [section, navigate])

  // Darken each pinned screen as the next one slides over it.
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const y = window.scrollY
      let start = 0
      for (const id of PANELS) {
        const h = document.getElementById(id)?.offsetHeight || 1
        const dim = dims.current[id]
        if (dim) dim.style.opacity = String(Math.min(1, Math.max(0, (y - start) / h)) * 0.65)
        start += h
      }
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  const dimRef = (id) => (el) => {
    dims.current[id] = el
  }

  return (
    <main className="relative bg-black">
      {/* Sticky panels must be direct children of <main> so they can stay pinned. */}
      <Artboard id="landing" height={742} sticky fillViewport anchor="top" anchorX="right" style={{ zIndex: 0 }}>
        <IntroScene enterLink={false} />
        <div ref={dimRef('landing')} className="pointer-events-none absolute inset-0 bg-black opacity-0" />
      </Artboard>

      <Artboard
        id="taurus"
        height={742}
        sticky
        fillViewport
        anchor="bottom"
        anchorX="right"
        overlay={<TaurusTicker top="calc(100vw * 51 / 1280)" />}
        style={{ zIndex: 10 }}
        outerClassName="shadow-[0_-24px_60px_rgba(0,0,0,0.75)]"
      >
        <TaurusScene />
        <div ref={dimRef('taurus')} className="pointer-events-none absolute inset-0 bg-black opacity-0" />
      </Artboard>

      <Artboard
        id="about"
        height={757}
        sticky
        fillViewport
        fit="contain"
        anchor="bottom"
        innerOverflow="visible"
        backdrop={<AboutBackdrop />}
        overlay={<div ref={dimRef('about')} className="pointer-events-none absolute inset-0 bg-black opacity-0" />}
        style={{ zIndex: 20 }}
        outerClassName="shadow-[0_-24px_60px_rgba(0,0,0,0.75)]"
      >
        <AboutScene />
      </Artboard>

      <Artboard
        id="events"
        height={3820}
        cropTop={EVENTS_TOP}
        outerClassName="z-30 shadow-[0_-24px_60px_rgba(0,0,0,0.75)]"
      >
        <HomeDesign />
      </Artboard>
    </main>
  )
}

function HomeDesign() {
  return (
    <div className="bg-white relative size-full" data-node-id="2:120" data-name="Desktop">
      <div className="absolute contents left-[-485px] top-[-393px]" data-node-id="2:121" data-name="BACKGROUND">
        <div className="absolute contents left-[-435px] top-[-31px]" data-node-id="2:122" data-name="BACKGROUNDIMAGE">
          <div className="absolute aspect-[3219/2105] left-[-3px] right-[-1355px] top-[3304px]" data-node-id="2:123" data-name="3rdImg">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img3rdImg} />
          </div>
          <div className="absolute h-[1725px] left-[-5px] top-[1598px] w-[2638px]" data-node-id="2:124" data-name="2ndImg">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img3rdImg} />
          </div>
          <div className="absolute aspect-[1749/1644] flex items-center justify-center left-[-435px] right-[-34px] top-[-31px]" data-node-id="2:125" style={{ containerType: "size" }}>
            <div className="-rotate-90 flex-none h-[100cqw] w-[100cqh]">
              <div className="relative size-full" data-name="1stimg">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute h-full left-[-2.26%] max-w-none top-[24.82%] w-[170.22%]" src={img3rdImg} />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute h-[269px] left-[71px] top-[1436px] w-[832px]" data-node-id="2:126" data-name="handDrawnpatches">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHandDrawnpatches} />
          </div>
          <div className="absolute backdrop-blur-[16.05px] inset-0 opacity-0" data-node-id="2:133" />
        </div>
        <div className="absolute h-[1951.783px] left-[-485px] top-[-393px] w-[2148.744px]" data-node-id="2:134" data-name="CircleDesign">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCircleDesign} />
        </div>
        <div className="absolute left-[183px] size-[13px] top-[2009px]" data-node-id="2:138" data-name="RandomDot">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRandomDot} />
        </div>
        <div className="absolute bottom-[-87px] opacity-27 right-[-688px] size-[1177px]" data-node-id="2:139" data-name="backgroundWheel">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgBackgroundWheel} />
        </div>
      </div>
      <div className="absolute contents left-[-267px] top-[1982px]" data-node-id="2:223" data-name="PLANETS">
        <div className="absolute flex h-[467.56px] items-center justify-center left-[13.43px] right-[-25.32px] top-[2074.06px]" data-node-id="2:224" style={{ containerType: "size" }}>
          <div className="flex-none h-[hypot(3.38906cqw,50.5753cqh)] rotate-[-10.49deg] w-[hypot(96.6109cqw,-49.4247cqh)]">
            <div className="relative size-full">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse4} />
            </div>
          </div>
        </div>
        <div className="absolute flex h-[685.146px] items-center justify-center left-[-267px] top-[1982px] w-[1738.513px]" data-node-id="2:225">
          <div className="flex-none rotate-[-10.49deg]">
            <div className="h-[382.545px] relative w-[1697.232px]">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse7} />
            </div>
          </div>
        </div>
        <div className="absolute h-[79px] left-[349px] top-[2501px] w-[81px]" data-node-id="2:226">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse5} />
        </div>
        <div className="absolute h-[149px] left-[550px] top-[2234px] w-[199px]" data-node-id="2:227" data-name="ChatGPT Image Sep 21, 2026, 03_40_52 PM 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgChatGptImageSep212026034052Pm1} />
        </div>
        <div className="absolute flex h-[226.408px] items-center justify-center left-[323px] top-[2199px] w-[654.254px]" data-node-id="2:228">
          <div className="flex-none rotate-[-10.49deg]">
            <div className="h-[110.861px] relative w-[644.848px]">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse8} />
            </div>
          </div>
        </div>
        <div className="planet-spin planet-spin-reverse absolute h-[303px] right-[18px] top-[2199px] w-[317px]" data-node-id="2:229" data-name="ChatGPT Image Sep 24, 2026, 12_04_44 AM 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgChatGptImageSep242026120444Am1} />
        </div>
        <div className="absolute left-[332px] size-[116px] top-[2482px]" data-node-id="2:230" data-name="ChatGPT Image Sep 21, 2026, 03_41_14 PM 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgChatGptImageSep212026034114Pm1} />
        </div>
        <div className="planet-spin absolute h-[323px] left-[23px] top-[2102px] w-[330px]" data-node-id="2:231" data-name="ChatGPT Image Sep 24, 2026, 12_03_02 AM 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgChatGptImageSep242026120302Am1} />
        </div>
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Rancho'] h-[133px] leading-[normal] left-[184px] not-italic text-[38px] text-center text-white top-[2391px] w-[304px]" data-node-id="2:232">
          TECHNICAL EVENTS
        </p>
        <p className="[word-break:break-word] absolute font-['Rancho'] h-[197px] leading-[normal] not-italic right-[175px] text-[38px] text-center text-white top-[2191px] translate-x-1/2 w-[268px]" data-node-id="2:233">
          CULTURAL EVENTS
        </p>
      </div>
      <div className="absolute contents left-[257px] top-[2805px]" data-node-id="2:234" data-name="TSHIRT">
        <div className="absolute contents left-[257px] right-[-545.28px] top-[2847px]" data-node-id="2:235">
          <div className="absolute h-[393px] left-[257px] top-[2916px] w-[430px]" data-node-id="2:236" data-name="ChatGPT Image Sep 24, 2026, 09_17_02 PM 1">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgChatGptImageSep242026091702Pm1} />
          </div>
          <div className="absolute h-[274px] left-[562px] top-[3074px] w-[300px]" data-node-id="2:237" data-name="ChatGPT Image Sep 24, 2026, 09_11_50 PM 1">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgChatGptImageSep242026091150Pm1} />
          </div>
          <div className="absolute contents right-[-545.28px] top-[2847px]" data-node-id="2:238" data-name="Merch">
            <div className="absolute bg-white h-[355.5px] left-[650px] rounded-[180.75px] top-[2847px] w-[984px]" data-node-id="2:239" data-name="whiteBackground\" />
            <div className="absolute contents left-[654px] top-[2850.55px]" data-node-id="2:240" data-name="tshirt_background">
              <div className="absolute h-[470.304px] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[4.752px_16.188px] mask-size-[1174.278px_352.157px] right-[-205.26px] top-[2832.87px] w-[837.509px]" data-node-id="2:242" style={{ maskImage: `url("${imgScreenshot202609130906351}")` }} data-name="Screenshot 2026-09-13 090635 1">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgScreenshot202609130906352} />
              </div>
            </div>
          </div>
          <div className="absolute flex h-[206.589px] items-center justify-center left-[508px] top-[2960px] w-[266.258px]" data-node-id="2:243">
            <div className="flex-none rotate-[-0.34deg]">
              <div className="h-[204.998px] relative w-[265.029px]" data-name="ChatGPT Image Sep 24, 2026, 09_12_51 PM 1">
                <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgChatGptImageSep242026091251Pm1} />
              </div>
            </div>
          </div>
          <p className="[word-break:break-word] absolute font-['Kalnia'] font-medium h-[162px] leading-[normal] right-[129px] text-[57px] text-center text-white top-[3211px] translate-x-1/2 w-[448px]" data-node-id="2:244" style={KALNIA}>{` MERCH`}</p>
        </div>
        <div className="absolute bg-[#d9d9d9] h-[85px] right-[-109px] rounded-[65px] top-[2805px] w-[261px]" data-node-id="2:245" />
        <div className="absolute bg-[#1e1e1e] h-[81px] right-[-95px] rounded-[65px] top-[2807px] w-[244px]" data-node-id="2:246" />
        <p className="[word-break:break-word] absolute font-['Ravi_Prakash'] h-[61px] leading-[0] not-italic right-[119px] text-[0px] text-white top-[2807px] translate-x-full w-[170px]" data-node-id="2:247">
          <span className="leading-[normal] text-[67px]">BUY</span>
          <span className="leading-[normal] text-[43px]">{` `}</span>
        </p>
      </div>
      <footer className="absolute contents left-[-561px] top-[3520px]" data-node-id="2:248" data-name="FOOTER">
        <div className="absolute contents left-[1016px] top-[3736px]" data-node-id="2:249" data-name="FOOTER">
          <div className="absolute contents left-[1016px] top-[3736px]" data-node-id="2:250" data-name="SocialMedia">
            <a href="#" onClick={(e) => e.preventDefault()} aria-label="Email" className="ui-link absolute h-[46.356px] left-[1175.88px] top-[3736px] w-[70.122px]" data-node-id="2:251" data-name="Gmail">
              <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgGmail} />
            </a>
            <a href="#" onClick={(e) => e.preventDefault()} aria-label="Instagram" className="ui-link absolute h-[46.356px] left-[1096.64px] top-[3736px] w-[70.122px]" data-node-id="2:252" data-name="Instagram logo">
              <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgInstagramLogo} />
            </a>
            <a href="#" onClick={(e) => e.preventDefault()} aria-label="WhatsApp" className="ui-link absolute h-[46.356px] left-[1016px] top-[3736px] w-[70.122px]" data-node-id="2:253" data-name="WhatsApp">
              <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgWhatsApp} />
            </a>
          </div>
        </div>
        <p className="[word-break:break-word] absolute bottom-[125px] font-['Ravi_Prakash'] h-[54px] leading-[normal] not-italic right-[192px] text-[30px] text-white translate-x-full translate-y-full w-[148px]" data-node-id="2:254">
          IIT GOA
        </p>
        <div className="absolute bottom-[-481px] h-[781px] left-[-561px] w-[1562px]" data-node-id="2:255" data-name="ChatGPT Image Sep 21, 2026, 05_39_23 PM 2">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgChatGptImageSep212026053923Pm2} />
        </div>
        <div className="absolute bottom-[174px] h-[90px] right-[390px] w-[264px]" data-node-id="2:256" data-name="ChatGPT Image Sep 24, 2026, 08_57_25 PM 1">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgChatGptImageSep242026085725Pm1} />
        </div>
        <div className="absolute bg-[#9c591f] h-[116px] left-[697px] top-[3625px] w-[5px]" data-node-id="2:257" />
        <div className="absolute bg-[#5b3724] bottom-[101px] h-[91px] left-[818px] w-[5px]" data-node-id="2:258" />
      </footer>

      {/* Planets → event pages; merch BUY pill */}
      <Link to="/page-6" aria-label="Technical events" className="hotspot left-[33px] top-[2112px] h-[303px] w-[310px]" />
      <Link to="/page-18" aria-label="Cultural events" className="hotspot left-[955px] top-[2209px] h-[283px] w-[297px]" />
      <button type="button" aria-label="Buy merch" className="hotspot left-[1128px] top-[2805px] h-[85px] w-[152px]" />
    </div>
  )
}
