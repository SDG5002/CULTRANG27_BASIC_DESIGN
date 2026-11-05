import { useLayoutEffect, useRef, useState } from 'react'

export const DESIGN_WIDTH = 1280

/** Current scale factor from design pixels (1280 wide) to the browser width. */
export function useDesignScale(width = DESIGN_WIDTH) {
  const [scale, setScale] = useState(() =>
    typeof window === 'undefined' ? 1 : document.documentElement.clientWidth / width,
  )
  useLayoutEffect(() => {
    const update = () => setScale(document.documentElement.clientWidth / width)
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [width])
  return scale
}

/**
 * Renders a fixed-size Figma desktop frame (default 1280px wide) and scales it
 * to fit the browser width, so every page looks like the design at any
 * desktop size. All page layouts are authored in design pixels.
 *
 * - `cropTop`: hide the first N design pixels (show the frame from that y down).
 * - `sticky`: pin the panel while the next panel scrolls over it. Panels taller
 *   than the window pin once their bottom edge is reached.
 * - `fillViewport`: the panel is exactly one window tall. The frame is scaled to
 *   cover the window; `anchor` ('top' | 'center' | 'bottom') and `anchorX`
 *   ('left' | 'center' | 'right') pick which edges stay put when it crops.
 *   With `fit="contain"` the whole frame is always visible instead (centred), and
 *   `backdrop` fills the rest of the window behind it.
 * - `overlay`: extra content positioned over the panel in window pixels (not scaled).
 * - `innerOverflow="visible"` lets frame content that bleeds past the 1280px frame
 *   (e.g. a full-width film strip) show in the extra space around a contained frame.
 * - `topInset`: keep the top N design px of the window (scaled like the 1280px frame,
 *   e.g. the fixed navbar) clear — the frame is laid out in the space below it.
 */
export default function Artboard({
  width = DESIGN_WIDTH,
  height,
  cropTop = 0,
  sticky = false,
  fillViewport = false,
  anchor = 'center',
  anchorX = 'center',
  fit = 'cover',
  backdrop = null,
  overlay = null,
  innerOverflow = 'clip',
  topInset = 0,
  id,
  style,
  outerClassName = '',
  className = '',
  children,
}) {
  const outerRef = useRef(null)
  const [outerW, setOuterW] = useState(() =>
    typeof window === 'undefined' ? width : document.documentElement.clientWidth,
  )
  const [viewportH, setViewportH] = useState(() =>
    typeof window === 'undefined' ? 800 : window.innerHeight,
  )

  useLayoutEffect(() => {
    const el = outerRef.current
    if (!el) return
    const update = () => {
      setOuterW(el.clientWidth)
      setViewportH(window.innerHeight)
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    window.addEventListener('resize', update)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', update)
    }
  }, [width])

  const widthScale = outerW / width
  const inset = topInset * (outerW / DESIGN_WIDTH) // window px kept clear at the top
  const heightScale = (viewportH - inset) / (height - cropTop)
  const scale = !fillViewport
    ? widthScale
    : fit === 'contain'
      ? Math.min(widthScale, heightScale)
      : Math.max(widthScale, heightScale)
  const spareX = outerW - width * scale // ≤ 0 when the frame is wider than the window
  const offsetX = anchorX === 'left' ? 0 : anchorX === 'right' ? spareX : spareX / 2
  const contentHeight = (height - cropTop) * scale
  const visibleHeight = fillViewport ? viewportH : contentHeight + inset
  const spare = visibleHeight - inset - contentHeight // ≤ 0 when the frame is taller than the panel
  const offsetY = inset + (anchor === 'top' ? 0 : anchor === 'bottom' ? spare : spare / 2)
  const stickyStyle = sticky
    ? { position: 'sticky', top: Math.min(0, viewportH - visibleHeight) }
    : null

  return (
    <div
      ref={outerRef}
      id={id}
      className={`relative w-full overflow-clip bg-black ${outerClassName}`}
      style={{ height: visibleHeight, ...stickyStyle, ...style }}
    >
      {backdrop}
      <div
        className={`absolute left-0 top-0 overflow-clip ${className}`}
        style={{
          width,
          height,
          transform: `translate(${offsetX}px, ${offsetY}px) scale(${scale}) translateY(${-cropTop}px)`,
          transformOrigin: '0 0',
          ...(innerOverflow === 'visible' ? { overflow: 'visible' } : null),
        }}
      >
        {children}
      </div>
      {overlay}
    </div>
  )
}
