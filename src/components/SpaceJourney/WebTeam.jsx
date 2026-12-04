import { useEffect, useRef, useState } from 'react';
import TeamCard from './TeamCard';

/** "Our Web Team" showcase: a glowing glass deck with the whole team, grouped heads → designers → members. */
export default function WebTeam({ team }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setShown(true), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className={`sj-web ${shown ? 'is-shown' : ''}`} aria-labelledby="sj-web-title">
      <div className="sj-web-deck">
        <div className="sj-web-aurora" aria-hidden="true" />
        <p className="sj-kicker">
          <span /> Crafted by <span />
        </p>
        <h2 id="sj-web-title" className="sj-web-title">
          {team.title}
        </h2>
        <p className="sj-web-sub">{team.subtitle}</p>

        {team.groups.map((g, gi) => (
          <div key={g.label} className="sj-web-group">
            <p className="sj-web-label">
              <span /> {g.label} <span />
            </p>
            <div className="sj-web-row">
              {g.members.map((m, i) => (
                <div key={m.name} className="sj-team-slot" style={{ '--d': `${0.1 + gi * 0.2 + i * 0.07}s` }}>
                  <TeamCard person={m} size={g.size} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
