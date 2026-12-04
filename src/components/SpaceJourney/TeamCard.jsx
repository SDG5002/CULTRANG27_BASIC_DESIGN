import { useState } from 'react';

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3.5a1.97 1.97 0 1 0 0 3.94 1.97 1.97 0 0 0 0-3.94ZM20.44 13.4c0-3.1-1.66-4.55-3.87-4.55-1.79 0-2.59.98-3.03 1.67V8.5h-3.38V20h3.38v-6.06c0-1.6.3-3.14 2.28-3.14 1.95 0 1.98 1.83 1.98 3.24V20h3.38l-.74-6.6Z" />
    </svg>
  );
}

/**
 * A person card that flips over: the front is their photo with name + role along the bottom,
 * the back holds email and LinkedIn. Flips on hover (mouse), on tap (touch) and on keyboard focus.
 */
export default function TeamCard({ person, size = 'md' }) {
  const [flipped, setFlipped] = useState(false);
  const toggle = () => setFlipped((f) => !f);

  return (
    <div
      className={`sj-person sj-person--${size} ${flipped ? 'is-flipped' : ''}`}
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      aria-label={`${person.name}, ${person.role}. Show contact links`}
      onClick={toggle}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggle();
        }
      }}
    >
      <div className="sj-person-inner">
        <div className="sj-person-face sj-person-front">
          <img src={person.image} alt={person.name} loading="lazy" draggable="false" />
          <div className="sj-person-caption">
            <span className="sj-person-name">{person.name}</span>
            <span className="sj-person-role">{person.role}</span>
          </div>
        </div>

        <div className="sj-person-face sj-person-back">
          <div className="sj-person-avatar">
            <img src={person.image} alt="" loading="lazy" draggable="false" />
          </div>
          <span className="sj-person-name">{person.name}</span>
          <span className="sj-person-role">{person.role}</span>
          <div className="sj-person-links">
            <a href={`mailto:${person.email}`} onClick={(e) => e.stopPropagation()} tabIndex={flipped ? 0 : -1}>
              <MailIcon /> <span>Email</span>
            </a>
            <a href={person.linkedin} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} tabIndex={flipped ? 0 : -1}>
              <LinkedInIcon /> <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
