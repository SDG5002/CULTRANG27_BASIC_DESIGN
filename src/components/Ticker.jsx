/**
 * Orange scrolling strip (the Taurus "news ticker" style). Positioned absolutely in window px:
 * pass `top` or `bottom` as CSS lengths. `reverse` makes the text run to the right instead of the left;
 * `small` gives a slimmer strip; `minimal` drops the orange background for white serif text that fades out
 * at both ends. `inline` puts it in the normal flow (mobile layouts).
 */
export default function Ticker({ text, top, bottom, reverse = false, small = false, minimal = false, inline = false }) {
  const items = Array.from({ length: 8 }, (_, i) => (
    <span key={i} className="ticker-item">
      {text}
      <span className="ticker-star" aria-hidden>
        ✦
      </span>
    </span>
  ))
  return (
    <div className={`ticker ${reverse ? 'ticker-reverse' : ''} ${small ? 'ticker-small' : ''} ${minimal ? 'ticker-minimal' : ''} ${inline ? 'ticker-inline' : ''}`} style={{ top, bottom }} role="marquee" aria-label={text}>
      <div className="ticker-track" aria-hidden>
        <div className="ticker-group">{items}</div>
        <div className="ticker-group">{items}</div>
      </div>
    </div>
  )
}
