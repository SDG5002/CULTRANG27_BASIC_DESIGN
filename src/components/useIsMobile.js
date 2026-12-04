import { useSyncExternalStore } from 'react'

/**
 * Phones (any orientation up to 767px wide) and tablets held upright get the mobile layouts; everything
 * wider keeps the scaled desktop frames.
 */
export const MOBILE_QUERY = '(max-width: 767px), (max-width: 1023px) and (orientation: portrait)'

function subscribe(onChange) {
  const mq = window.matchMedia(MOBILE_QUERY)
  mq.addEventListener('change', onChange)
  return () => mq.removeEventListener('change', onChange)
}

export function useIsMobile() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(MOBILE_QUERY).matches,
    () => false,
  )
}
