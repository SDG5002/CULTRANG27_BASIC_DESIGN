// Figma: CULTRANG1 › /page (home), built from the individual page frames.
import { useLocation, useNavigate } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import Artboard from '../components/Artboard'
import { NAV_HEIGHT, panelTop } from '../components/SiteNav'
import { useIsMobile } from '../components/useIsMobile'
import { IntroMobile, IntroScene } from './Intro'
import { TaurusMobile, TaurusScene, TaurusTicker } from './Taurus'
import { AboutBackdrop, AboutMobile, AboutScene } from './About'
import { Page26Backdrop, Page26Mobile, Page26Scene, Page26Tickers } from './Page26'
import { Page28Mobile, Page28Scene } from './Page28'
import { Page24Cut, Page24Mobile, PAGE24_CUT } from './Page24'
import { Page27Mobile, Page27Scene, PAGE27_HEIGHT } from './Page27'

// Home is a stack of full-screen "windows"; each one slides up over the one before it:
//   1. landing — the hanging-planets hero (/page-10)
//   2. taurus  — "Constellations of Cultures" (/page-13) with the news ticker
//   3. about   — /page-19
//   4. events  — /page-26, Technical / Cultural events
//   5. enter3d — /page-28, "Enter 3D world of IIT Goa"
//   6. finale  — /page-24 (merch, cut to its zigzag-bounded section) laid over /page-27,
//                which scrolls on to the footer, so page-27 is what remains at the end.
// Each pinned panel is followed in this list by the panel that slides over it.
const PANELS = ['landing', 'taurus', 'about', 'events', 'enter3d', 'merch']

// Page-27 starts level with the right-hand end of page-24's tilted lower edge; to the left that edge
// dips lower, so page-24 covers the upper-left corner of page-27.
const PAGE27_TOP = PAGE24_CUT.bottomRight - PAGE24_CUT.top // 728 design px
const FINALE_HEIGHT = PAGE27_TOP + PAGE27_HEIGHT

/** Transparent gap after a pinned panel: it stays full-screen for a quarter screen of scrolling before
    the next panel starts to slide up over it. */
function Hold() {
  return <div aria-hidden className="pointer-events-none h-[25vh]" />
}

const SLIDE_SHADOW = 'shadow-[0_-24px_60px_rgba(0,0,0,0.75)]'

/** Phones / portrait tablets: the same sections, as a single scrolling column designed for the width. */
function HomeMobile() {
  return (
    <main className="relative bg-black">
      <div id="landing"><IntroMobile enterLink={false} /></div>
      <div id="taurus"><TaurusMobile /></div>
      <div id="about"><AboutMobile /></div>
      <div id="events"><Page26Mobile /></div>
      <div id="enter3d"><Page28Mobile /></div>
      <div id="merch">
        <Page24Mobile />
        <Page27Mobile />
      </div>
    </main>
  )
}

export default function Home() {
  const isMobile = useIsMobile()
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

  return isMobile ? <HomeMobile /> : <HomeDesktop />
}

function HomeDesktop() {
  const dims = useRef({})


  // Darken each pinned window as the next one slides over it.
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const vh = window.innerHeight || 1
      // A panel darkens as far as the next one has slid up into the window.
      PANELS.slice(0, -1).forEach((id, i) => {
        const dim = dims.current[id]
        const next = document.getElementById(PANELS[i + 1])
        if (!dim || !next) return
        const progress = 1 - next.getBoundingClientRect().top / vh
        dim.style.opacity = String(Math.min(1, Math.max(0, progress)) * 0.65)
      })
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
  const dimmer = (id) => <div ref={dimRef(id)} className="pointer-events-none absolute inset-0 bg-black opacity-0" />

  return (
    // `isolate` keeps every panel below the fixed navbar. Sticky panels must be direct children of <main>.
    <main className="relative isolate bg-black">
      <Artboard id="landing" height={742} sticky fillViewport anchor="top" anchorX="right" style={{ zIndex: 0 }}>
        <IntroScene enterLink={false} />
        {dimmer('landing')}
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
        outerClassName={SLIDE_SHADOW}
      >
        <TaurusScene />
        {dimmer('taurus')}
      </Artboard>

      {/* Short hold: once Taurus reaches the top it stays pinned, filling the screen, for a quarter screen
          of scrolling before About starts to slide up over it. (Transparent, so pinned Taurus shows through.) */}
      <Hold />

      <Artboard
        id="about"
        height={757}
        sticky
        fillViewport
        fit="contain"
        anchor="bottom"
        innerOverflow="visible"
        backdrop={<AboutBackdrop />}
        overlay={dimmer('about')}
        style={{ zIndex: 20 }}
        outerClassName={SLIDE_SHADOW}
      >
        <AboutScene />
      </Artboard>

      <Artboard
        id="events"
        height={742}
        sticky
        fillViewport
        fit="contain"
        innerOverflow="visible"
        topInset={NAV_HEIGHT}
        backdrop={<Page26Backdrop />}
        style={{ zIndex: 30 }}
        outerClassName={SLIDE_SHADOW}
        overlay={
          <>
            <Page26Tickers top="calc(100vw * 51 / 1280)" />
            {dimmer('events')}
          </>
        }
      >
        <Page26Scene background={false} />
      </Artboard>

      {/* Same short hold after the events panel before Enter 3D slides up. */}
      <Hold />

      <Artboard
        id="enter3d"
        height={757}
        sticky
        fillViewport
        anchor="top"
        anchorX="left"
        topInset={NAV_HEIGHT}
        innerOverflow="visible"
        style={{ zIndex: 40 }}
        outerClassName={SLIDE_SHADOW}
        overlay={dimmer('enter3d')}
      >
        <Page28Scene bleedTop />
      </Artboard>

      {/* Transparent outer box: between the crown's teeth the pinned page-28 behind stays visible. */}
      <Artboard id="merch" height={FINALE_HEIGHT} style={{ zIndex: 50, background: 'transparent' }}>
        <div className="absolute inset-x-0" style={{ top: PAGE27_TOP, height: PAGE27_HEIGHT }}>
          <Page27Scene />
        </div>
        {/* Page-24 sits on top; the shadow follows its zigzag crown and its tilted lower edge. */}
        <div className="absolute inset-0 [filter:drop-shadow(0_14px_22px_rgba(0,0,0,0.7))]">
          <Page24Cut />
        </div>
      </Artboard>
    </main>
  )
}
