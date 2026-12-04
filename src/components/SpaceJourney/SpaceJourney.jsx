import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Starfield from './Starfield';
import EngineParticles from './EngineParticles';
import Rocket from './Rocket';
import Planet from './Planet';
import TimelineEvent from './TimelineEvent';
import WebTeam from './WebTeam';
import { journeyEvents, journeyIntro, journeyOutro, webTeam as defaultWebTeam, finalPlanet as defaultFinal } from './journeyData';
import { useDesignScale } from '../Artboard';
import './SpaceJourney.css';

gsap.registerPlugin(ScrollTrigger);

const pad = (n) => String(n).padStart(2, '0');

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setReduced(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return reduced;
}

/**
 * Scroll-driven space timeline. A rocket flies a curved route between planets;
 * its position along the route is bound to scroll progress (GSAP ScrollTrigger
 * with scrub), so it reverses naturally when scrolling back up.
 */
export default function SpaceJourney({
  events = journeyEvents,
  intro = journeyIntro,
  outro = journeyOutro,
  finalPlanet = defaultFinal,
  webTeam = defaultWebTeam,
  id = 'space-journey',
}) {
  const reducedMotion = usePrefersReducedMotion();
  // Content blocks are laid out for windows up to 1440px; on wider windows (or a zoomed-out browser) they
  // are zoomed up so the page keeps the site's width-based proportions. Only the blocks are zoomed, never
  // the section itself, so the route measurements and sticky layers stay in plain page pixels.
  const contentZoom = Math.max(1, useDesignScale(1440));
  const sectionRef = useRef(null);
  const pathRef = useRef(null);
  const trailRef = useRef(null);
  const trailGlowRef = useRef(null);
  const rocketRef = useRef(null);
  const planetRefs = useRef([]);
  const finalRef = useRef(null);
  const hudRef = useRef(null);
  const introRef = useRef(null);
  const rocket = useRef({ x: 0, y: 0, angle: 180, speed: 0, scale: 1, visible: false, len: 0 });
  const activeRef = useRef(-1);

  const [geom, setGeom] = useState(null); // { w, h, d, wps, vh }
  const [active, setActive] = useState(-1); // index of current milestone (events.length => finale)

  const sides = useMemo(
    () => events.map((e, i) => e.side || (i % 2 === 0 ? 'left' : 'right')),
    [events]
  );

  /* ---------- 1. measure planets -> build the curved route ---------- */
  const buildRoute = useCallback(() => {
    const section = sectionRef.current;
    if (!section) return;
    const sRect = section.getBoundingClientRect();
    const w = section.clientWidth;
    const h = section.scrollHeight;
    const vh = window.innerHeight;
    const mobile = w < 760;
    const edge = mobile ? 26 : 48;

    // rocket size follows the content zoom on wide windows
    const S = (mobile ? 0.7 : w < 1100 ? 0.85 : 1) * contentZoom;
    // launch point: 74% down the first screen, but always clear above the "scroll to launch" cue
    let startY = vh * 0.74;
    const cue = introRef.current?.querySelector('.sj-scroll-cue');
    if (cue) startY = Math.min(startY, cue.getBoundingClientRect().top - sRect.top - 80 * S);
    const wps = [{ x: w / 2, y: startY }];
    planetRefs.current.slice(0, events.length).forEach((el) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left - sRect.left + r.width / 2;
      const cy = r.top - sRect.top + r.height / 2;
      const rad = r.width / 2;
      const side = cx > w / 2 ? 1 : -1; // swing around the planet's outer side
      const gap = Math.max(mobile ? 22 : 34, rad * 0.32);
      const x = Math.min(w - edge, Math.max(edge, cx + side * (rad + gap)));
      wps.push({ x, y: cy, planetY: cy });
    });
    if (finalRef.current) {
      const r = finalRef.current.getBoundingClientRect();
      const cx = r.left - sRect.left + r.width / 2;
      const top = r.top - sRect.top;
      wps.push({ x: cx, y: top - Math.min(90, vh * 0.1), planetY: top });
    }

    let d = `M ${wps[0].x.toFixed(1)} ${wps[0].y.toFixed(1)}`;
    for (let i = 1; i < wps.length; i++) {
      const a = wps[i - 1], b = wps[i];
      const dy = b.y - a.y;
      const k = 0.55;
      d += ` C ${a.x.toFixed(1)} ${(a.y + dy * k).toFixed(1)}, ${b.x.toFixed(1)} ${(b.y - dy * k).toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
    }
    rocket.current.scale = S;
    setGeom({ w, h, d, wps, vh });
  }, [events.length, contentZoom]);

  useLayoutEffect(() => {
    buildRoute();
    const section = sectionRef.current;
    let t = 0;
    let lastW = window.innerWidth;
    const onResize = () => {
      // ignore mobile URL-bar height jitter; rebuild on width changes
      if (Math.abs(window.innerWidth - lastW) < 2 && geomVhClose()) return;
      lastW = window.innerWidth;
      clearTimeout(t);
      t = setTimeout(buildRoute, 150);
    };
    let lastVh = window.innerHeight;
    const geomVhClose = () => {
      const close = Math.abs(window.innerHeight - lastVh) < 120;
      if (!close) lastVh = window.innerHeight;
      return close;
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(section);
    window.addEventListener('resize', onResize);
    if (document.fonts?.ready) document.fonts.ready.then(buildRoute);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', onResize);
      clearTimeout(t);
    };
  }, [buildRoute]);

  /* ---------- 2. bind route progress to scroll ---------- */
  useLayoutEffect(() => {
    if (!geom || !pathRef.current) return;
    const path = pathRef.current;
    const L = path.getTotalLength();
    const { wps, h, vh } = geom;

    // y -> length lookup (route is monotonic in y)
    const N = 1200;
    const lut = new Float32Array(N + 1);
    const lutY = new Float32Array(N + 1);
    let maxY = -Infinity;
    for (let i = 0; i <= N; i++) {
      const len = (i / N) * L;
      lut[i] = len;
      maxY = Math.max(maxY, path.getPointAtLength(len).y);
      lutY[i] = maxY;
    }
    const lenAtY = (y) => {
      let lo = 0, hi = N;
      if (y <= lutY[0]) return 0;
      if (y >= lutY[N]) return L;
      while (hi - lo > 1) {
        const mid = (lo + hi) >> 1;
        if (lutY[mid] < y) lo = mid;
        else hi = mid;
      }
      const t = (y - lutY[lo]) / (lutY[hi] - lutY[lo] || 1);
      return lut[lo] + (lut[hi] - lut[lo]) * t;
    };

    const startY = wps[0].y;
    const endY = wps[wps.length - 1].y;
    [trailRef.current, trailGlowRef.current].forEach((el) => {
      if (!el) return;
      el.style.strokeDasharray = `${L} ${L}`;
      el.style.strokeDashoffset = `${L}`;
    });

    const hudBar = hudRef.current?.querySelector('.sj-hud-ring-fg');
    const hudPct = hudRef.current?.querySelector('.sj-hud-pct');
    const hudStep = hudRef.current?.querySelector('.sj-hud-step');
    const CIRC = 2 * Math.PI * 22;
    const S = rocket.current.scale;

    const place = (p) => {
      const targetY = startY + p * (endY - startY);
      const len = lenAtY(targetY);
      const pt = path.getPointAtLength(len);
      const a0 = path.getPointAtLength(Math.max(0, len - 14));
      const a1 = path.getPointAtLength(Math.min(L, len + 14));
      let angle = (Math.atan2(a1.x - a0.x, -(a1.y - a0.y)) * 180) / Math.PI;
      if (len >= L - 1) angle = 180; // settle nose-down onto the final world

      const r = rocket.current;
      r.speed = Math.min(1.5, r.speed + Math.abs(len - r.len) / 60);
      r.len = len;
      r.x = pt.x;
      r.y = pt.y;
      r.angle = angle;
      r.visible = true;

      if (rocketRef.current) {
        rocketRef.current.style.transform = `translate3d(${pt.x}px, ${pt.y}px, 0) rotate(${angle}deg) scale(${S})`;
      }
      const off = L - len;
      if (trailRef.current) trailRef.current.style.strokeDashoffset = off;
      if (trailGlowRef.current) trailGlowRef.current.style.strokeDashoffset = off;

      // which milestone is the rocket at?
      let idx = -1;
      for (let i = 1; i < wps.length; i++) if (targetY >= wps[i].planetY - vh * 0.42) idx = i - 1;
      if (idx !== activeRef.current) {
        activeRef.current = idx;
        setActive(idx);
      }

      // HUD
      const pct = Math.round(p * 100);
      if (hudBar) hudBar.style.strokeDashoffset = CIRC * (1 - p);
      if (hudPct) hudPct.textContent = `${pct}%`;
      if (hudStep) {
        hudStep.textContent =
          idx < 0 ? 'Pre-launch' : idx >= events.length ? 'Destination' : `Team ${pad(idx + 1)} / ${pad(events.length)}`;
      }
      if (hudRef.current) hudRef.current.classList.toggle('is-on', p > 0.015 && p < 0.995);
      if (introRef.current) {
        const k = Math.min(1, (p * (h - vh)) / (vh * 0.6));
        introRef.current.style.setProperty('--intro-out', k.toFixed(3));
      }
    };

    const state = { p: 0 };
    const ctx = gsap.context(() => {
      gsap.to(state, {
        p: 1,
        ease: 'none',
        onUpdate: () => place(state.p),
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: reducedMotion ? true : 0.9,
          invalidateOnRefresh: true,
        },
      });
    }, sectionRef);
    ScrollTrigger.refresh();
    place(state.p);

    return () => ctx.revert();
  }, [geom, reducedMotion, events.length]);

  const statusOf = (i) => (i === active ? 'active' : i < active ? 'visited' : 'upcoming');
  const finaleState = active >= events.length ? 'active' : 'upcoming';

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`space-journey ${reducedMotion ? 'is-reduced' : ''}`}
      style={{ '--sjz': contentZoom }}
      aria-label={intro.kicker || 'Journey timeline'}
    >
      <Starfield sectionRef={sectionRef} reducedMotion={reducedMotion} />

      {/* route + trail */}
      {geom && (
        <svg className="sj-route" width={geom.w} height={geom.h} viewBox={`0 0 ${geom.w} ${geom.h}`} aria-hidden="true">
          <defs>
            <linearGradient id="sj-trail-grad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={geom.h}>
              <stop offset="0" stopColor="#5ce1ff" />
              <stop offset="0.35" stopColor="#8a5cff" />
              <stop offset="0.7" stopColor="#ff7ad9" />
              <stop offset="1" stopColor="#5ef2d6" />
            </linearGradient>
          </defs>
          <path ref={pathRef} d={geom.d} className="sj-route-guide" />
          <path ref={trailGlowRef} d={geom.d} className="sj-route-glow" />
          <path ref={trailRef} d={geom.d} className="sj-route-trail" />
          {geom.wps.slice(1).map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r="4" className={`sj-route-node ${i <= active ? 'is-lit' : ''}`} />
          ))}
        </svg>
      )}

      {/* overlay: particles + progress HUD (sticky to viewport within this section) */}
      <div className="sj-overlay" aria-hidden="true">
        <EngineParticles sectionRef={sectionRef} rocket={rocket} flameRef={rocketRef} reducedMotion={reducedMotion} />
        <div className="sj-hud" ref={hudRef}>
          <svg viewBox="0 0 52 52" className="sj-hud-ring">
            <circle cx="26" cy="26" r="22" className="sj-hud-ring-bg" />
            <circle cx="26" cy="26" r="22" className="sj-hud-ring-fg" strokeDasharray={2 * Math.PI * 22} strokeDashoffset={2 * Math.PI * 22} />
          </svg>
          <div className="sj-hud-text">
            <span className="sj-hud-pct">0%</span>
            <span className="sj-hud-step">Pre-launch</span>
          </div>
        </div>
      </div>

      <Rocket ref={rocketRef} />

      {/* intro */}
      <header className="sj-intro" ref={introRef}>
        <p className="sj-kicker">
          <span /> {intro.kicker || 'Mission log'} <span />
        </p>
        <h2 className="sj-title">
          {intro.title.split(' ').map((word, i) => (
            <span key={i} className="sj-title-word" style={{ '--i': i }}>
              {word}
            </span>
          ))}
        </h2>
        <p className="sj-subtitle">{intro.subtitle}</p>
        <div className="sj-scroll-cue">
          <span className="sj-mouse"><span /></span>
          <span>{intro.cue}</span>
        </div>
      </header>

      {/* milestones */}
      <ol className="sj-events">
        {events.map((ev, i) => (
          <li key={ev.id || i}>
            <TimelineEvent
              ref={(el) => (planetRefs.current[i] = el)}
              event={ev}
              index={i}
              side={sides[i]}
              status={statusOf(i)}
            />
          </li>
        ))}
      </ol>

      {webTeam && <WebTeam team={webTeam} />}

      {/* finale */}
      <footer className={`sj-outro is-${finaleState}`}>
        <div className="sj-outro-text">
          <p className="sj-kicker"><span /> Destination reached <span /></p>
          <h2 className="sj-outro-title">{outro.title}</h2>
          <p className="sj-subtitle">{outro.subtitle}</p>
        </div>
        <div className="sj-final-planet">
          <Planet ref={finalRef} planet={finalPlanet} size="min(88vw, 760px)" state={finaleState} className="sj-planet--final" />
        </div>
      </footer>
    </section>
  );
}
