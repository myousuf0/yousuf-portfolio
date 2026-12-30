import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

/** One Lenis instance for the whole site. Off for visitors who ask for reduced motion. */
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
export const lenis = calm ? null : new Lenis({ autoRaf: true, lerp: 0.09, wheelMultiplier: 1 })

export function jumpTo(target: number | HTMLElement, smooth = false) {
  if (lenis) {
    lenis.resize()
    lenis.scrollTo(target, { immediate: !smooth, force: true, offset: typeof target === 'number' ? 0 : -20, duration: 1.3 })
  } else if (typeof target === 'number') scrollTo(0, target)
  else target.scrollIntoView()
}
