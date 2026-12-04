// The NAVBAR from the Figma home frame (node 2:204), shown fixed at the top of every page.
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useDesignScale } from './Artboard'
import { useIsMobile } from './useIsMobile'

const imgCultrangLogo1 = '/assets/home/cultrang-logo1.svg'
const KALNIA = { fontVariationSettings: '"wdth" 100' }

/** Height of the navbar in design px (1280-wide frame). Pages can use it to keep content clear of it. */
export const NAV_HEIGHT = 51

/** Natural (un-pinned) scroll position of a home-page panel = total height of the panels before it. */
export function panelTop(id) {
  let top = 0
  let node = document.getElementById(id)?.previousElementSibling
  while (node) {
    if (node.tagName !== 'HEADER') top += node.offsetHeight
    node = node.previousElementSibling
  }
  return top
}

const LINK = "ui-link whitespace-nowrap font-['Kalnia'] font-normal leading-[normal] text-[18px] text-white"

/** Height of the mobile navbar in window px. */
export const MOBILE_NAV_H = 60

export default function SiteNav({ pages = [] }) {
  const scale = useDesignScale()
  const isMobile = useIsMobile()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const onHome = pathname === '/page'

  // On the home page these scroll to the section; elsewhere they open the home page at that section.
  const goTo = (section) => {
    if (onHome) {
      window.scrollTo({ top: section === 'top' ? 0 : panelTop(section), behavior: 'smooth' })
    } else {
      navigate('/page', { state: { section } })
    }
  }

  if (isMobile) return <MobileNav goTo={goTo} pathname={pathname} onHome={onHome} pages={pages} />

  const op = (active, base) => ({ ...KALNIA, opacity: active ? 1 : base })

  return (
    <header
      className="fixed inset-x-0 top-0 z-40 overflow-hidden bg-black/30 backdrop-blur-md"
      style={{ height: NAV_HEIGHT * scale }}
    >
      <nav
        className="absolute left-0 top-0 h-[51px] w-[1280px]"
        style={{ transform: `scale(${scale})`, transformOrigin: '0 0' }}
        data-node-id="2:204"
        data-name="NAVBAR"
      >
        <button type="button" onClick={() => goTo('top')} aria-label="CULTRANG home" className="ui-link absolute h-[31px] left-[19px] top-[11px] w-[34px]" data-node-id="2:206" data-name="cultrang-logo 1">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCultrangLogo1} />
        </button>

        {/* Links spread evenly across the space between the logo and the LOGIN pill. */}
        <div className="absolute inset-y-0 left-[53px] right-[103px] flex items-center justify-evenly">
          <button type="button" onClick={() => goTo('top')} aria-current={onHome ? 'page' : undefined} className={LINK} style={op(onHome, 0.71)} data-node-id="2:212">
            HOME
          </button>
          <button type="button" onClick={() => goTo('about')} className={LINK} style={op(false, 0.71)} data-node-id="2:213">
            ABOUT
          </button>
          <button type="button" onClick={() => goTo('events')} className={LINK} style={op(false, 0.7)} data-node-id="2:214">
            EVENT
          </button>
          <Link to="/page-15" aria-current={pathname === '/page-15' ? 'page' : undefined} className={LINK} style={op(pathname === '/page-15', 0.7)}>
            GALLERY
          </Link>
          <Link to="/page-22" aria-current={pathname === '/page-22' ? 'page' : undefined} className={LINK} style={op(pathname === '/page-22', 0.7)}>
            SPONSORS
          </Link>
          <Link to="/contact" aria-current={pathname === '/contact' ? 'page' : undefined} className={LINK} style={op(pathname === '/contact', 0.7)}>
            CONTACT
          </Link>
        </div>

        <div className="absolute bg-gradient-to-r from-[rgba(60,28,123,0.66)] h-[27px] right-[23px] rounded-[89px] to-[78.365%] to-[rgba(31,146,203,0.66)] top-[16px] w-[80px]" data-node-id="2:216" data-name="LOGINRECT" />
        <Link to="/page-4" aria-current={pathname === '/page-4' ? 'page' : undefined} className="ui-link [word-break:break-word] absolute font-['Kalnia'] font-normal h-[26px] leading-[normal] right-[95px] text-[20px] text-white top-[16px] translate-x-full w-[72px]" data-node-id="2:217" style={KALNIA}>
          LOGIN
        </Link>
      </nav>
    </header>
  )
}

const MENU = [
  { label: 'Home', section: 'top' },
  { label: 'About', section: 'about' },
  { label: 'Events', section: 'events' },
  { label: 'Gallery', to: '/page-15' },
  { label: 'Sponsors', to: '/page-22' },
  { label: 'Contact', to: '/contact' },
]

/** Phone / portrait-tablet navbar: logo, LOGIN pill and a menu button that opens a full-screen menu. */
function MobileNav({ goTo, pathname, onHome, pages }) {
  // The menu remembers the page it was opened on, so it closes by itself on navigation.
  const [openOn, setOpenOn] = useState(null)
  const open = openOn === pathname
  const setOpen = (v) => setOpenOn(typeof v === 'function' ? (v(open) ? pathname : null) : v ? pathname : null)

  // Lock the page and listen for Escape while open.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpenOn(null)
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open])

  const pick = (item) => {
    setOpen(false)
    if (item.section) requestAnimationFrame(() => goTo(item.section))
  }
  const isActive = (item) => (item.to ? pathname === item.to : item.section === 'top' && onHome)

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-40 flex items-center justify-between border-b border-white/[0.06] bg-black/45 px-[16px] backdrop-blur-md"
        style={{ height: MOBILE_NAV_H }}
      >
        <button type="button" onClick={() => pick({ section: 'top' })} aria-label="CULTRANG home" className="flex size-[44px] items-center justify-center">
          <img alt="" src={imgCultrangLogo1} className="h-[30px] w-[33px]" />
        </button>
        <div className="flex items-center gap-[8px]">
          <Link
            to="/page-4"
            className="flex h-[36px] items-center rounded-full bg-gradient-to-r from-[rgba(60,28,123,0.85)] to-[rgba(31,146,203,0.85)] px-[16px] font-['Kalnia'] text-[15px] text-white"
            style={KALNIA}
          >
            LOGIN
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="m-menu-btn relative flex size-[44px] items-center justify-center rounded-full border border-white/15 bg-white/[0.04]"
            data-open={open || undefined}
          >
            <span className="m-menu-bar" />
            <span className="m-menu-bar" />
          </button>
        </div>
      </header>

      <div id="mobile-menu" className="m-menu fixed inset-0 z-[39] overflow-y-auto bg-[#05040c]/95 backdrop-blur-xl" data-open={open || undefined} aria-hidden={!open} inert={!open}>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_45%_at_85%_10%,rgba(92,70,200,0.28),transparent_70%),radial-gradient(60%_40%_at_0%_95%,rgba(31,146,203,0.2),transparent_70%)]" aria-hidden />
        <nav className="relative mx-auto flex min-h-full max-w-[560px] flex-col px-[24px] pb-[32px]" style={{ paddingTop: MOBILE_NAV_H + 24 }} aria-label="Main">
          <ul>
            {MENU.map((item, i) => {
              const active = isActive(item)
              const inner = (
                <>
                  <span className="font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] tracking-[0.2em] text-white/35">{String(i + 1).padStart(2, '0')}</span>
                  <span className={`flex-1 font-['Kalnia'] text-[clamp(30px,9vw,40px)] leading-none ${active ? 'text-white' : 'text-white/80'}`} style={KALNIA}>
                    {item.label}
                  </span>
                  <svg width="18" height="18" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="text-white/40" aria-hidden>
                    <path d="M3 11 11 3M5 3h6v6" />
                  </svg>
                </>
              )
              const cls = 'flex min-h-[64px] w-full items-center gap-[18px] border-b border-white/10 py-[14px] text-left'
              return (
                <li key={item.label} className="m-menu-item" style={{ '--i': i }}>
                  {item.to ? (
                    <Link to={item.to} onClick={() => setOpen(false)} aria-current={active ? 'page' : undefined} className={cls}>
                      {inner}
                    </Link>
                  ) : (
                    <button type="button" onClick={() => pick(item)} aria-current={active ? 'page' : undefined} className={cls}>
                      {inner}
                    </button>
                  )}
                </li>
              )
            })}
          </ul>

          {pages.length > 0 && (
            <details className="m-menu-item mt-auto pt-[36px] text-white/70" style={{ '--i': MENU.length }}>
              <summary className="cursor-pointer font-['JetBrains_Mono',ui-monospace,monospace] text-[11px] uppercase tracking-[0.24em] text-white/45">All pages (demo)</summary>
              <div className="mt-[14px] grid grid-cols-2 gap-[8px]">
                {pages.map((p) => (
                  <NavLink
                    key={p.path}
                    to={p.path}
                    onClick={() => setOpen(false)}
                    className={({ isActive: a }) => `rounded-[12px] border px-[12px] py-[10px] text-[13px] ${a ? 'border-white/40 bg-white/10 text-white' : 'border-white/10 text-white/70'}`}
                  >
                    {p.label}
                  </NavLink>
                ))}
              </div>
            </details>
          )}
          <p className="m-menu-item pt-[28px] font-['Kalnia'] text-[12px] tracking-[0.3em] text-white/35" style={{ ...KALNIA, '--i': MENU.length + 1 }}>
            CONSTELLATION OF CULTURES · 2027
          </p>
        </nav>
      </div>
    </>
  )
}
