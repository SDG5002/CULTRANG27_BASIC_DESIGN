import { useEffect, useRef } from 'react';

/* ---------- sprites (made once) ---------- */
function starSprite(color) {
  const c = document.createElement('canvas');
  c.width = c.height = 32;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.18, color);
  grd.addColorStop(0.5, color.replace(/[\d.]+\)$/, '0.12)'));
  grd.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 32, 32);
  return c;
}

function galaxySprite(size, hueA, hueB, seed) {
  let s = seed;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  const cx = size / 2;
  g.globalCompositeOperation = 'lighter';
  const core = g.createRadialGradient(cx, cx, 0, cx, cx, size * 0.22);
  core.addColorStop(0, 'rgba(255,240,230,0.9)');
  core.addColorStop(0.3, `hsla(${hueA},80%,75%,0.35)`);
  core.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = core;
  g.fillRect(0, 0, size, size);
  const arms = 2;
  for (let i = 0; i < 2600; i++) {
    const arm = i % arms;
    const t = Math.pow(rnd(), 0.7) * 4.2;
    const r = t * size * 0.1;
    const a = t * 1.25 + (arm * Math.PI * 2) / arms;
    const spread = (rnd() - 0.5) * (6 + r * 0.35);
    const x = cx + Math.cos(a) * r + Math.cos(a + 1.57) * spread;
    const y = cx + Math.sin(a) * r + Math.sin(a + 1.57) * spread;
    const hue = rnd() > 0.5 ? hueA : hueB;
    g.fillStyle = `hsla(${hue},85%,${70 + rnd() * 25}%,${0.08 + rnd() * 0.3})`;
    const sz = rnd() * 1.6 + 0.3;
    g.fillRect(x, y, sz, sz);
  }
  return c;
}

/**
 * Sticky, viewport-sized cosmic backdrop: layered parallax stars with twinkle,
 * spiral galaxies, nebula clouds and an occasional shooting star.
 */
export default function Starfield({ sectionRef, reducedMotion }) {
  const canvasRef = useRef(null);
  const nebulaRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;
    const ctx = canvas.getContext('2d');
    const sprites = [
      starSprite('rgba(200,220,255,0.9)'),
      starSprite('rgba(160,200,255,0.9)'),
      starSprite('rgba(255,215,190,0.9)'),
      starSprite('rgba(210,170,255,0.9)'),
    ];
    const galaxies = [
      { img: galaxySprite(320, 265, 200, 7), x: 0.78, y: 0.22, scale: 0.9, rot: -0.5, squash: 0.42, depth: 0.05 },
      { img: galaxySprite(240, 190, 300, 19), x: 0.16, y: 1.05, scale: 0.75, rot: 0.6, squash: 0.5, depth: 0.07 },
      { img: galaxySprite(200, 320, 220, 31), x: 0.68, y: 1.75, scale: 0.6, rot: 1.2, squash: 0.35, depth: 0.06 },
    ];

    let w = 0, h = 0, dpr = 1, far = null, near = [];
    let raf = 0, visible = false, shooting = null, nextShoot = 2500;

    const build = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // far, dense, static star dust
      far = document.createElement('canvas');
      far.width = canvas.width;
      far.height = canvas.height;
      const f = far.getContext('2d');
      f.scale(dpr, dpr);
      const count = Math.round((w * h) / 520);
      for (let i = 0; i < count; i++) {
        const a = Math.random();
        f.fillStyle = `rgba(${200 + Math.random() * 55},${210 + Math.random() * 45},255,${0.08 + a * a * 0.5})`;
        const s = Math.random() < 0.92 ? 0.8 : 1.4;
        f.fillRect(Math.random() * w, Math.random() * h, s, s);
      }

      // near, twinkling stars
      const nCount = Math.round(Math.min(900, (w * h) / 1500));
      near = Array.from({ length: nCount }, () => {
        const big = Math.random();
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r: big > 0.985 ? 9 + Math.random() * 6 : big > 0.9 ? 4 + Math.random() * 3 : 1.6 + Math.random() * 2,
          b: 0.35 + Math.random() * 0.65,
          ph: Math.random() * Math.PI * 2,
          sp: 0.6 + Math.random() * 2.2,
          depth: 0.08 + Math.random() * 0.22,
          spr: sprites[(Math.random() * sprites.length) | 0],
        };
      });
    };

    const scrollOf = () => {
      const r = section.getBoundingClientRect();
      return { s: Math.max(0, -r.top), max: Math.max(1, r.height - window.innerHeight) };
    };

    let last = performance.now();
    const draw = (now) => {
      const dt = Math.min(64, now - last);
      last = now;
      const { s, max } = scrollOf();
      const k = reducedMotion ? 0.25 : 1;
      ctx.clearRect(0, 0, w, h);

      // far layer (wrapped)
      const off = ((s * 0.03 * k) % h + h) % h;
      ctx.globalAlpha = 1;
      ctx.drawImage(far, 0, 0, far.width, far.height, 0, -off, w, h);
      ctx.drawImage(far, 0, 0, far.width, far.height, 0, h - off, w, h);

      // galaxies
      ctx.globalCompositeOperation = 'lighter';
      const travel = h * 2.4;
      for (const gx of galaxies) {
        const size = Math.min(w, 900) * 0.42 * gx.scale;
        let y = (gx.y * h - s * gx.depth * k) % travel;
        if (y < -size) y += travel;
        ctx.save();
        ctx.translate(gx.x * w, y);
        ctx.rotate(gx.rot);
        ctx.scale(1, gx.squash);
        ctx.globalAlpha = 0.75;
        ctx.drawImage(gx.img, -size / 2, -size / 2, size, size);
        ctx.restore();
      }

      // near stars
      const t = now / 1000;
      for (const st of near) {
        const y = (((st.y - s * st.depth * k) % h) + h) % h;
        const tw = reducedMotion ? 1 : 0.6 + 0.4 * Math.sin(t * st.sp + st.ph);
        ctx.globalAlpha = st.b * tw;
        ctx.drawImage(st.spr, st.x - st.r, y - st.r, st.r * 2, st.r * 2);
      }

      // shooting star
      if (!reducedMotion) {
        nextShoot -= dt;
        if (!shooting && nextShoot <= 0) {
          shooting = { x: Math.random() * w * 0.8 + w * 0.1, y: Math.random() * h * 0.5, vx: -(0.6 + Math.random() * 0.5), vy: 0.35 + Math.random() * 0.2, life: 1 };
          nextShoot = 5000 + Math.random() * 7000;
        }
        if (shooting) {
          shooting.x += shooting.vx * dt;
          shooting.y += shooting.vy * dt;
          shooting.life -= dt / 900;
          const len = 110;
          const g = ctx.createLinearGradient(shooting.x, shooting.y, shooting.x - shooting.vx * len, shooting.y - shooting.vy * len);
          g.addColorStop(0, `rgba(255,255,255,${0.9 * shooting.life})`);
          g.addColorStop(1, 'rgba(140,200,255,0)');
          ctx.globalAlpha = 1;
          ctx.strokeStyle = g;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(shooting.x, shooting.y);
          ctx.lineTo(shooting.x - shooting.vx * len, shooting.y - shooting.vy * len);
          ctx.stroke();
          if (shooting.life <= 0) shooting = null;
        }
      }
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;

      // nebula parallax + slow colour drift with journey progress
      if (nebulaRef.current) {
        const p = s / max;
        nebulaRef.current.style.transform = `translate3d(0, ${-p * 38 * k}vh, 0)`;
        nebulaRef.current.style.setProperty('--hue', `${p * 50}deg`);
      }
    };

    const loop = (now) => {
      draw(now);
      raf = visible ? requestAnimationFrame(loop) : 0;
    };
    const start = () => {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };

    build();
    draw(performance.now());

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    io.observe(section);

    let rt = 0;
    const onResize = () => {
      clearTimeout(rt);
      rt = setTimeout(() => {
        build();
        draw(performance.now());
      }, 120);
    };
    window.addEventListener('resize', onResize);

    return () => {
      io.disconnect();
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(raf);
      clearTimeout(rt);
      visible = false;
    };
  }, [sectionRef, reducedMotion]);

  return (
    <div className="sj-backdrop" aria-hidden="true">
      <div className="sj-nebula" ref={nebulaRef}>
        <span className="sj-neb sj-neb--a" />
        <span className="sj-neb sj-neb--b" />
        <span className="sj-neb sj-neb--c" />
        <span className="sj-neb sj-neb--d" />
        <span className="sj-neb sj-neb--e" />
        <span className="sj-neb sj-neb--f" />
      </div>
      <canvas ref={canvasRef} className="sj-stars" />
      <div className="sj-vignette" />
    </div>
  );
}
