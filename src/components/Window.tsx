import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useTransform, type MotionValue } from 'framer-motion'
import { Shot } from './Art'
import { asset } from './ui'
import type { Project } from '../content'

const thrifty = () => (navigator as { connection?: { saveData?: boolean } }).connection?.saveData === true

/** Silent film of a website. It loads near the screen, plays only while visible, and can be paused. */
export function Film({ src, poster, label, className = '' }: { src: string; poster: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const still = useReducedMotion()
  const [near, setNear] = useState(false), [on, setOn] = useState(true), [seen, setSeen] = useState(false)
  useEffect(() => {
    const v = ref.current
    if (!v || still || thrifty()) return
    const a = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); a.disconnect() } }, { rootMargin: '500px' })
    const b = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.2 })
    a.observe(v); b.observe(v)
    return () => { a.disconnect(); b.disconnect() }
  }, [still])
  useEffect(() => {
    const v = ref.current
    if (!v || !near) return
    if (seen && on) v.play().catch(() => {})
    else v.pause()
  }, [near, seen, on])
  return (
    <div className={`relative overflow-hidden bg-black ${className}`}>
      <video ref={ref} src={near ? asset(`films/${src}`) : undefined} poster={asset(`images/${poster}.webp`)} muted loop playsInline preload="none" aria-label={label} className="block size-full object-cover object-top" />
      {near && (
        <button onClick={() => setOn(!on)} aria-label={on ? 'Pause the film' : 'Play the film'} className="absolute bottom-3 left-3 z-20 grid size-11 place-items-center rounded-full bg-black/70 text-white transition-colors duration-300 hover:bg-white hover:text-black">
          <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true"><path d={on ? 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z' : 'M8 5v14l11-7z'} /></svg>
        </button>
      )}
    </div>
  )
}

/** Browser window with the real website in it. `q` goes from 0 (top of the page) to 1 (end of the page). */
export function Window({ p, q, className = '', fill = false }: { p: Project; q: MotionValue<number>; className?: string; fill?: boolean }) {
  const still = useReducedMotion()
  const transform = useTransform(q, (v) => `translateY(calc(${(-v * 100).toFixed(3)}% + ${(v * 100).toFixed(3)}cqh))`)
  const host = p.live ? new URL(p.live).host.replace(/^www\./, '') : p.code?.replace('https://', '')
  return (
    <div className={`flex flex-col overflow-hidden rounded-[22px] bg-navy text-off shadow-[0_30px_70px_-20px_rgb(22_20_58/0.55)] ring-1 ring-off/20 ${className}`}>
      <div className="flex shrink-0 items-center gap-2 px-4 py-2.5" aria-hidden="true">
        <i className="size-2.5 rounded-full bg-orange" /><i className="size-2.5 rounded-full bg-yellow" /><i className="size-2.5 rounded-full bg-lime" />
        <span className="ml-3 truncate font-mono text-[13px] text-lavender">{host}</span>
      </div>
      {p.film ? (
        <Film src={p.film} poster={p.image!} label={`Film of the ${p.name} website`} className="aspect-video w-full" />
      ) : p.tall ? (
        <div className={`relative w-full overflow-hidden bg-white ${fill ? 'min-h-0 grow' : 'aspect-[16/11]'}`} style={{ containerType: 'size' }}>
          <motion.img src={asset(`images/${p.image}-tall.webp`)} alt={`The ${p.name} website, from the first screen down`} width={900} loading="lazy" decoding="async" draggable={false}
            className="absolute inset-x-0 top-0 h-auto w-full max-w-none will-change-transform" style={still ? undefined : { transform }} />
        </div>
      ) : <Shot project={p} className="!rounded-none" />}
    </div>
  )
}

/** Phone next to the window. `still` shows a picture, so only one film runs at a time. */
export function Phone({ p, className = '', still = false }: { p: Project; className?: string; still?: boolean }) {
  if (!p.phone) return null
  return (
    <div className={`overflow-hidden rounded-[26px] border-[5px] border-[#2b3129] bg-black shadow-[0_24px_50px_-10px_rgb(0_0_0/0.7)] ${className}`}>
      {p.phoneFilm && !still
        ? <Film src={p.phoneFilm} poster={p.phone} label={`Film of ${p.name} on a phone`} className="aspect-[360/779]" />
        : <img src={asset(`images/${p.phone}.webp`)} alt={`${p.name} on a phone`} width={356} height={717} loading="lazy" decoding="async" className="block h-auto w-full" />}
    </div>
  )
}
