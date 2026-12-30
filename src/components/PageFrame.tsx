import { useEffect, useLayoutEffect, type ReactNode } from 'react'
import { useLocation, useNavigationType, type Location } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { jumpTo } from '../scroll'
import { site } from '../content'
import { Shape } from './shapes'

const E = [0.76, 0, 0.24, 1] as const
const spots = new Map<string, number>()
if ('scrollRestoration' in history) history.scrollRestoration = 'manual'

function toHash(hash: string, smooth: boolean) {
  const el = document.getElementById(hash.slice(1))
  if (el) jumpTo(el, smooth)
}

/** Places the new page: at its section, where the visitor left it (Back button), or at the top. */
function Place({ loc, back }: { loc: Location; back: boolean }) {
  useLayoutEffect(() => {
    if (loc.hash) {
      toHash(loc.hash, false)
      const t = setTimeout(() => toHash(loc.hash, false), 150)
      return () => clearTimeout(t)
    }
    jumpTo(back ? spots.get(loc.pathname) ?? 0 : 0)
    // only when the page mounts
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  // links to a section of the page that is already open
  useEffect(() => { if (loc.hash) toHash(loc.hash, true) }, [loc.hash, loc.key])
  useLayoutEffect(() => {
    const save = () => spots.set(loc.pathname, scrollY)
    addEventListener('scroll', save, { passive: true })
    return () => removeEventListener('scroll', save)
  }, [loc.pathname])
  return null
}

/** Curtain between pages: rises over the old page, then lifts off the new one. */
export default function PageFrame({ children }: { children: (loc: Location) => ReactNode }) {
  const loc = useLocation()
  const back = useNavigationType() === 'POP'
  const still = useReducedMotion()
  const d = still ? 0 : 0.5
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={loc.pathname} initial="cover" animate="open" exit="close">
        <Place loc={loc} back={back} />
        {children(loc)}
        <motion.div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[45] grid place-items-center bg-navy text-lime"
          variants={{
            cover: { clipPath: 'inset(0% 0% 0% 0%)' },
            open: { clipPath: 'inset(0% 0% 100% 0%)', transition: { duration: d * 1.2, ease: E, delay: still ? 0 : 0.08 } },
            close: { clipPath: ['inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 0%)'], transition: { duration: d, ease: E } },
          }}>
          <span className="flex items-center gap-5"><Shape name="asterisk" className="spin size-14 md:size-20" /><span className="display text-[64px] text-off md:text-[110px]">{site.brand}</span></span>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
