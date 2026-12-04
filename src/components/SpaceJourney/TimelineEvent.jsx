import { forwardRef } from 'react';
import Planet from './Planet';
import TeamCard from './TeamCard';

const pad = (n) => String(n).padStart(2, '0');

/**
 * One team stop: the team name with its people (flip cards) on one side, its planet on the other.
 * `status` is 'upcoming' | 'active' | 'visited'.
 */
const TimelineEvent = forwardRef(function TimelineEvent({ event, index, side, status }, planetRef) {
  const [min, vw, max] = event.planet.size || [120, 15, 220];
  return (
    <article className={`sj-event sj-event--${side} is-${status}`} aria-current={status === 'active' ? 'step' : undefined}>
      <div className="sj-team">
        <p className="sj-team-kicker">
          <span className="sj-team-num">{pad(index + 1)}</span>
          <span className="sj-team-line" />
          {event.tagline}
        </p>
        <h3 className="sj-team-name">{event.team}</h3>
        <div className="sj-team-people">
          {event.members.map((m, i) => (
            <div key={m.name} className="sj-team-slot" style={{ '--d': `${0.12 + i * 0.1}s` }}>
              <TeamCard person={m} />
            </div>
          ))}
        </div>
      </div>
      <div className="sj-event-planet">
        <Planet ref={planetRef} planet={event.planet} size={`clamp(${min}px, ${vw}vw, ${max}px)`} state={status} />
      </div>
    </article>
  );
});

export default TimelineEvent;
