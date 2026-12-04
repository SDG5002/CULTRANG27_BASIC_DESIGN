import { useEffect, useRef } from 'react';

/**
 * Exhaust particles for the rocket. Particles live in section coordinates,
 * so they stay where they were emitted while the page scrolls — leaving a
 * glowing wake along the route.
 *
 * `rocket` is a mutable ref: { x, y, angle, speed, scale } in section space.
 */
export default function EngineParticles({ sectionRef, rocket, flameRef, reducedMotion }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, dpr = 1, raf = 0, visible = false;
    const parts = [];
    const MAX = 520;

    const sprite = (() => {
      const c = document.createElement('canvas');
      c.width = c.height = 32;
      const g = c.getContext('2d');
      const grd = g.createRadialGradient(16, 16, 0, 16, 16, 16);
      grd.addColorStop(0, 'rgba(255,255,255,1)');
      grd.addColorStop(0.25, 'rgba(120,220,255,0.8)');
      grd.addColorStop(0.6, 'rgba(140,90,255,0.25)');
      grd.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = grd;
      g.fillRect(0, 0, 32, 32);
      return c;
    })();

    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    let last = performance.now();
    let thrust = 0.4;
    const loop = (now) => {
      const dt = Math.min(50, now - last) / 1000;
      last = now;
      const r = rocket.current;
      const rect = section.getBoundingClientRect();
      const top = rect.top;

      r.speed *= Math.pow(0.08, dt); // decay
      const target = 0.45 + Math.min(1, r.speed) * 0.9;
      thrust += (target - thrust) * Math.min(1, dt * 8);
      if (flameRef.current) {
        const flicker = reducedMotion ? 0 : (Math.random() - 0.5) * 0.12;
        flameRef.current.style.setProperty('--thrust', (thrust + flicker).toFixed(3));
      }

      // emit from the nozzle
      if (!reducedMotion && r.visible) {
        const a = (r.angle * Math.PI) / 180;
        const dx = Math.sin(a), dy = -Math.cos(a); // nose direction
        const tail = 50 * r.scale;
        const ex = r.x - dx * tail, ey = r.y - dy * tail;
        const n = Math.round(2 + thrust * 4);
        for (let i = 0; i < n && parts.length < MAX; i++) {
          const sp = 40 + Math.random() * 90 * thrust;
          const spread = (Math.random() - 0.5) * 0.7;
          const ca = Math.cos(spread), sa = Math.sin(spread);
          const vx = (-dx * ca + dy * sa) * sp, vy = (-dy * ca - dx * sa) * sp;
          parts.push({
            x: ex + (Math.random() - 0.5) * 4,
            y: ey + (Math.random() - 0.5) * 4,
            vx, vy,
            life: 1,
            decay: 0.7 + Math.random() * 0.9,
            s: (5 + Math.random() * 10) * r.scale,
            hue: Math.random(),
          });
        }
      }

      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.life -= p.decay * dt;
        if (p.life <= 0) {
          parts.splice(i, 1);
          continue;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vx *= 0.96;
        p.vy *= 0.96;
        const sy = p.y + top;
        if (sy < -40 || sy > h + 40) continue;
        const s = p.s * (1.6 - p.life * 0.6);
        ctx.globalAlpha = p.life * p.life * 0.75;
        ctx.drawImage(sprite, p.x - s / 2, sy - s / 2, s, s);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';

      raf = visible ? requestAnimationFrame(loop) : 0;
    };

    size();
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    });
    io.observe(section);
    window.addEventListener('resize', size);
    return () => {
      io.disconnect();
      window.removeEventListener('resize', size);
      cancelAnimationFrame(raf);
      visible = false;
    };
  }, [sectionRef, rocket, flameRef, reducedMotion]);

  return <canvas ref={canvasRef} className="sj-particles" aria-hidden="true" />;
}
