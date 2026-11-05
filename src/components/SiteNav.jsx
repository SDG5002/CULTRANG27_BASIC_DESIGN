// The NAVBAR from the Figma home frame (node 2:204), shown fixed at the top of every page.
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useDesignScale } from './Artboard'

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

const LINK =
  "ui-link [word-break:break-word] absolute font-['Kalnia'] font-normal h-[26px] leading-[normal] text-[20px] text-left text-white"

export default function SiteNav() {
  const scale = useDesignScale()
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
        <button type="button" onClick={() => goTo('top')} aria-current={onHome ? 'page' : undefined} className={`${LINK} left-[196px] top-[13px] w-[73px]`} style={op(onHome, 0.71)} data-node-id="2:212">
          HOME
        </button>
        <button type="button" onClick={() => goTo('about')} className={`${LINK} left-[371px] top-[11px] w-[78px]`} style={op(false, 0.71)} data-node-id="2:213">
          ABOUT
        </button>
        <button type="button" onClick={() => goTo('events')} className={`${LINK} left-[548px] top-[11px] w-[78px]`} style={op(false, 0.7)} data-node-id="2:214">
          EVENT
        </button>
        <Link to="/page-15" aria-current={pathname === '/page-15' ? 'page' : undefined} className={`${LINK} left-[722px] top-[11px] w-[110px]`} style={op(pathname === '/page-15', 0.7)}>
          GALLERY
        </Link>
        <button type="button" className={`${LINK} left-[902px] top-[11px] w-[122px]`} style={op(false, 0.7)} data-node-id="2:215">
          RULEBOOK
        </button>
        <div className="absolute bg-gradient-to-r from-[rgba(60,28,123,0.66)] h-[27px] right-[23px] rounded-[89px] to-[78.365%] to-[rgba(31,146,203,0.66)] top-[16px] w-[80px]" data-node-id="2:216" data-name="LOGINRECT" />
        <Link to="/page-4" aria-current={pathname === '/page-4' ? 'page' : undefined} className="ui-link [word-break:break-word] absolute font-['Kalnia'] font-normal h-[26px] leading-[normal] right-[95px] text-[20px] text-white top-[16px] translate-x-full w-[72px]" data-node-id="2:217" style={KALNIA}>
          LOGIN
        </Link>
      </nav>
    </header>
  )
}
