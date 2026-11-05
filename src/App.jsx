import { useEffect, useState } from 'react'
import { BrowserRouter, Navigate, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import TechnicalEvents from './pages/TechnicalEvents'
import Coding from './pages/Coding'
import CulturalEvents from './pages/CulturalEvents'
import Intro from './pages/Intro'
import EventReel from './pages/EventReel'
import Taurus from './pages/Taurus'
import Gallery from './pages/Gallery'
import SiteNav from './components/SiteNav'

// Route paths match the page names in the CULTRANG1 Figma site.
const PAGES = [
  { path: '/page', label: 'Home', element: <Home /> },
  { path: '/page-4', label: 'Login', element: <Login /> },
  { path: '/page-6', label: 'Technical events', element: <TechnicalEvents /> },
  { path: '/page-7', label: 'Coding', element: <Coding /> },
  { path: '/page-10', label: 'Intro hero', element: <Intro /> },
  { path: '/page-11', label: 'Event reel', element: <EventReel /> },
  { path: '/page-13', label: 'Taurus banner', element: <Taurus /> },
  { path: '/page-15', label: 'Gallery', element: <Gallery /> },
  { path: '/page-18', label: 'Cultural events', element: <CulturalEvents /> },
]

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

/** Small floating switcher so every page is one click away in the demo. */
function DemoPageSwitcher() {
  const [open, setOpen] = useState(false)
  return (
    <div className="fixed bottom-4 left-4 z-50 font-sans text-sm">
      {open && (
        <nav className="mb-2 w-52 overflow-hidden rounded-xl border border-white/15 bg-black/80 shadow-2xl backdrop-blur">
          {PAGES.map((p) => (
            <NavLink
              key={p.path}
              to={p.path}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center justify-between px-3 py-2 text-white/80 hover:bg-white/10 hover:text-white ${
                  isActive ? 'bg-white/15 text-white' : ''
                }`
              }
            >
              <span>{p.label}</span>
              <span className="font-mono text-xs text-white/50">{p.path}</span>
            </NavLink>
          ))}
        </nav>
      )}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="rounded-full border border-white/20 bg-black/70 px-4 py-2 text-white/90 shadow-lg backdrop-blur hover:bg-black/90"
      >
        {open ? 'Close' : 'Pages'}
      </button>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <SiteNav />
      <Routes>
        <Route path="/" element={<Navigate to="/page" replace />} />
        {PAGES.map((p) => (
          <Route key={p.path} path={p.path} element={p.element} />
        ))}
        <Route path="*" element={<Navigate to="/page" replace />} />
      </Routes>
      <DemoPageSwitcher />
    </BrowserRouter>
  )
}
