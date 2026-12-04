import { forwardRef, useEffect, useId, useState } from 'react';
import { generatePlanetTexture } from './planetTextures';

function Ring({ ring, half, uid }) {
  const colors = ring.colors;
  const radii = ring.thin ? [70, 76, 81] : [64, 71, 78, 86, 94, 101];
  return (
    <svg
      className={`sj-ring sj-ring--${half}`}
      viewBox="-115 -115 230 230"
      aria-hidden="true"
    >
      <defs>
        <clipPath id={`${uid}-${half}`}>
          {half === 'back' ? <rect x="-115" y="-115" width="230" height="115" /> : <rect x="-115" y="0" width="230" height="115" />}
        </clipPath>
      </defs>
      <g clipPath={`url(#${uid}-${half})`}>
        {radii.map((r, i) => (
          <ellipse
            key={r}
            cx="0"
            cy="0"
            rx={r}
            ry={r * 0.22}
            fill="none"
            stroke={colors[i % colors.length]}
            strokeWidth={ring.thin ? 1.6 : i % 2 ? 3.4 : 5.2}
            opacity={half === 'back' ? 0.42 - i * 0.03 : 0.78 - i * 0.06}
          />
        ))}
      </g>
    </svg>
  );
}

/**
 * A procedurally textured, rotating planet with atmosphere and optional rings.
 * The forwarded ref points at the planet's square bounding box (used by the
 * journey to measure where the rocket should fly).
 */
const Planet = forwardRef(function Planet({ planet, size, state = 'idle', className = '' }, ref) {
  const uid = useId().replace(/:/g, '');
  const [texture, setTexture] = useState(null);

  useEffect(() => {
    let alive = true;
    // Defer generation so it never blocks first paint.
    const id = setTimeout(() => {
      const url = generatePlanetTexture(planet);
      if (alive) setTexture(url);
    }, 30 + (planet.seed % 7) * 40);
    return () => {
      alive = false;
      clearTimeout(id);
    };
  }, [planet]);

  const base = Array.isArray(planet.palette) ? planet.palette[Math.floor(planet.palette.length / 2)][1] : '#0a4f8f';

  return (
    <div
      ref={ref}
      className={`sj-planet sj-planet--${state} ${className}`}
      style={{
        '--size': size,
        '--glow': planet.glow,
        '--tilt': `${planet.tilt || 0}deg`,
        '--spin': `${planet.spin || 80}s`,
        '--base': base,
      }}
      aria-label={planet.name}
      role="img"
    >
      <div className="sj-planet-orbit" aria-hidden="true" />
      <div className="sj-planet-halo" aria-hidden="true" />
      <div className="sj-planet-system">
        {planet.ring && <Ring ring={planet.ring} half="back" uid={uid} />}
        <div className="sj-planet-atmo" aria-hidden="true" />
        <div className="sj-planet-body">
          <div className={`sj-planet-surface ${texture ? 'is-ready' : ''}`} style={texture ? { backgroundImage: `url(${texture})` } : undefined} />
          <div className="sj-planet-rim" />
          <div className="sj-planet-shade" />
        </div>
        {planet.ring && <Ring ring={planet.ring} half="front" uid={uid} />}
      </div>
    </div>
  );
});

export default Planet;
