import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import type { Project } from '../content'
import { MiniLinks } from './ProjectCard'
import { jumpTo } from '../scroll'
import { Phone, Window } from './Window'
import { tone } from './ui'

const unit = (v: number) => Math.min(1, Math.max(0, v))

/** Cards stay in place and pile up on large screens. Phones, tablets and low windows get a normal list. */
function usePinned() {
  const still = useReducedMotion()
  const [wide, setWide] = useState(() => matchMedia('(min-width:1024px) and (min-height:620px)').matches)
  useEffect(() => {
    const m = matchMedia('(min-width:1024px) and (min-height:620px)'), on = () => setWide(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  return wide && !still
}

function Card({ p, i, n, at, pinned, show }: { p: Project; i: number; n: number; at: MotionValue<number>; pinned: boolean; show: () => void }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress: own } = useScroll({ target: ref, offset: ['start 70%', 'end 15%'] })
  const last = i === n - 1
  const q = useTransform([at, own], ([a, o]: number[]) => (pinned ? unit((a - i + 0.45) / (last ? 0.45 : 1)) : unit(o)) * 0.92)
  const scale = useTransform(at, (a) => (pinned ? 1 - 0.04 * Math.min(3, Math.max(0, a - i)) : 1))
  const shade = useTransform(at, (a) => (pinned ? 0.5 * unit(a - i) : 0))
  const lift = useTransform(at, (a) => (pinned ? 60 * unit(i - a) : 0)) // the window arrives a little later than its card
  return (
    <li className={pinned ? 'sticky top-0 flex h-svh items-center' : ''} style={pinned ? { paddingTop: Math.min(i, 5) * 12 } : undefined}>
      <motion.article ref={ref} data-tag="Open" onFocus={show} style={{ scale, transformOrigin: '50% 0%' }}
        className={`relative grid w-full grid-cols-1 gap-7 overflow-hidden rounded-card p-5 sm:p-8 lg:h-[min(80svh,700px)] lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.45fr)] lg:gap-10 lg:p-10 ${tone[p.color]}`}>
        <div className="flex flex-col">
          <div className="flex items-center gap-3">
            <span className="display text-[34px]">{String(i + 1).padStart(2, '0')}</span>
            <span className="h-[3px] w-7 shrink-0 rounded bg-current" aria-hidden="true" />
            <span className="text-[16px] font-semibold leading-tight">{p.category}</span>
          </div>
          <h3 className={`display mt-6 text-[clamp(44px,5vw,78px)] lg:mt-auto ${p.color === 'hay' ? 'text-[#6EE73A]' : ''}`}>
            <Link to={`/work/${p.slug}`} className="after:absolute after:inset-0 after:rounded-card focus-visible:shadow-none focus-visible:outline-none focus-visible:after:-outline-offset-8 focus-visible:after:outline-4 focus-visible:after:outline-current">{p.name}</Link>
          </h3>
          <p className="mt-4 max-w-[420px] text-[clamp(18px,1.5vw,21px)] leading-snug">{p.description}</p>
          <p className="mt-4 font-mono text-[14px] font-semibold">{p.tech.join(' / ')}</p>
          {p.status && <p className="mt-3 text-[16px] font-bold">{p.status}</p>}
          <MiniLinks p={p} className="mt-6" />
        </div>
        <motion.div style={{ y: lift }} className={`pointer-events-none relative flex min-h-0 [&_button]:pointer-events-auto ${p.film ? 'items-center pb-10 lg:pb-0' : ''}`}>
          <Window p={p} q={q} fill={pinned} className={`w-full ${p.film ? (p.phone ? 'lg:mr-[7%]' : '') : 'lg:h-full'}`} />
          <Phone p={p} still className={`absolute bottom-0 right-2 w-[25%] lg:right-0 lg:w-[21%] ${p.film ? 'lg:bottom-[4%]' : 'lg:-bottom-3'}`} />
        </motion.div>
        <motion.span aria-hidden="true" style={{ opacity: shade }} className="pointer-events-none absolute inset-0 z-20 bg-navy" />
      </motion.article>
    </li>
  )
}

export default function WorkStack({ items }: { items: Project[] }) {
  const root = useRef<HTMLUListElement>(null)
  const pinned = usePinned()
  const { scrollYProgress } = useScroll({ target: root, offset: ['start start', 'end end'] })
  const zero = useMotionValue(0)
  const at = useTransform(pinned ? scrollYProgress : zero, (v) => v * (items.length - 1))
  // A card that gets the keyboard focus while it is covered comes back to the top
  const show = (i: number) => {
    if (!pinned || !root.current || Math.abs(at.get() - i) < 0.6) return
    jumpTo(root.current.getBoundingClientRect().top + scrollY + i * innerHeight)
  }
  return (
    <ul ref={root} className={pinned ? '' : 'grid grid-cols-1 gap-6'}>
      {items.map((p, i) => <Card key={p.slug} p={p} i={i} n={items.length} at={at} pinned={pinned} show={() => show(i)} />)}
    </ul>
  )
}
