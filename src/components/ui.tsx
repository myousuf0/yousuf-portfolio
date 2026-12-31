import { Fragment, useEffect, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { Arrow, Shape } from './shapes'
import { Magnetic } from './motion'
import { site, type Tone } from '../content'

export const EASE = [0.22, 0.8, 0.3, 1] as const
export const asset = (p: string) => (/^https?:/.test(p) ? p : import.meta.env.BASE_URL + p)

/** Background + text colour for every card colour. */
export const tone: Record<Tone, string> = {
  lime: 'bg-lime text-navy', indigo: 'bg-indigo text-off', sky: 'bg-sky text-navy', pink: 'bg-pink text-navy',
  orange: 'bg-orange text-navy', yellow: 'bg-yellow text-navy', navy: 'bg-navy text-off', white: 'bg-white text-navy', hay: 'bg-[#050805] text-off',
}
export const isDark = (t: Tone) => t === 'indigo' || t === 'navy' || t === 'hay'

export function SmartLink({ to, children, ...p }: { to: string; className?: string; children: ReactNode; 'aria-label'?: string; onClick?: () => void }) {
  if (/^(mailto|tel):/.test(to)) return <a href={to} {...p}>{children}</a>
  if (/^https?:/.test(to)) return <a href={to} target="_blank" rel="noopener noreferrer" {...p}>{children}</a>
  return <Link to={to} {...p}>{children}</Link>
}

const btn = {
  lime: ['bg-lime text-navy', 'bg-navy text-lime'],
  off: ['bg-off text-navy', 'bg-navy text-lime'],
  navy: ['bg-navy text-off', 'bg-lime text-navy'],
}
export type BtnVariant = keyof typeof btn
export const btnClass = 'group/btn inline-flex min-h-14 items-center gap-4 rounded-full py-1.5 pl-6 pr-1.5 text-[17px] font-bold leading-tight'
export function BtnInner({ variant, children }: { variant: BtnVariant; children: ReactNode }) {
  return (
    <>
      <span>{children}</span>
      <span className={`relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-full ${btn[variant][1]}`}>
        <Arrow className="size-5 transition-transform duration-500 ease-soft group-hover/btn:translate-x-9 group-hover/btn:-translate-y-9" />
        <Arrow className="absolute size-5 -translate-x-9 translate-y-9 transition-transform duration-500 ease-soft group-hover/btn:translate-x-0 group-hover/btn:translate-y-0" />
      </span>
    </>
  )
}
export function Button({ to, variant = 'lime', children, className = '' }: { to: string; variant?: BtnVariant; children: ReactNode; className?: string }) {
  return <Magnetic className={className}><SmartLink to={to} className={`${btnClass} ${btn[variant][0]}`}><BtnInner variant={variant}>{children}</BtnInner></SmartLink></Magnetic>
}
export const btnColor = (v: BtnVariant) => btn[v][0]

export function Label({ children, light = false, className = '' }: { children: ReactNode; light?: boolean; className?: string }) {
  return (
    <p className={`mb-5 flex items-center gap-3 text-[14px] font-bold uppercase tracking-[0.12em] ${className}`}>
      <Shape name="star" className={`spin size-4 ${light ? 'text-lime' : 'text-indigo'}`} />
      {children}
    </p>
  )
}

export type Part = { t: string; lime?: boolean; mark?: boolean; br?: boolean }
/** Heading whose words sharpen one after another. `br` puts a part on its own line from tablet up. */
export function Words({ as = 'h2', parts, className = '', immediate = false }: { as?: 'h1' | 'h2'; parts: Part[] | string; className?: string; immediate?: boolean }) {
  const still = useReducedMotion()
  const list = typeof parts === 'string' ? [{ t: parts } as Part] : parts
  const Tag = motion[as]
  const word = still
    ? { hide: {}, show: {} }
    : { hide: { opacity: 0, y: '0.35em', filter: 'blur(12px)' }, show: { opacity: 1, y: '0em', filter: 'blur(0px)', transition: { duration: 0.8, ease: EASE } } }
  const trigger = immediate ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, amount: 0.3 } }
  return (
    <Tag className={`display ${className}`} initial="hide" {...trigger} variants={{ show: { transition: { staggerChildren: still ? 0 : 0.07 } } }}>
      {list.map((p, i) => (
        <Fragment key={i}><span className={`${p.br ? 'md:block' : ''} ${p.lime ? 'text-lime' : ''} ${p.mark ? 'relative isolate mx-[0.06em] inline-block px-[0.14em]' : ''}`}>
          {p.mark && (
            <motion.span
              aria-hidden="true" className="absolute inset-x-0 -inset-y-[0.04em] -z-10 origin-left rounded-[16px] bg-lime"
              variants={still ? {} : { hide: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.7, delay: 0.3, ease: EASE } } }}
            />
          )}
          {p.t.split(' ').map((w, j, a) => (
            <span key={j}><motion.span className="inline-block" variants={word}>{w}</motion.span>{j < a.length - 1 ? ' ' : ''}</span>
          ))}
        </span>{i < list.length - 1 ? ' ' : ''}</Fragment>
      ))}
    </Tag>
  )
}

export function Rise({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const still = useReducedMotion()
  return (
    <motion.div
      className={className} initial={still ? false : { opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }} transition={{ duration: 0.8, delay, ease: EASE }}
    >{children}</motion.div>
  )
}

/** Wavy edge between two sections: `from` is the colour above, `to` the colour below. */
export function Wave({ from, to }: { from: string; to: string }) {
  const w = 'M0 40C240 4 480 4 720 40S1200 76 1440 40S1920 4 2160 40S2640 76 2880 40V90H0Z'
  return (
    <div className={`relative -mt-px h-[clamp(36px,6vw,84px)] overflow-hidden ${from}`} aria-hidden="true">
      <svg className={`wave-move absolute left-0 top-0 h-[calc(100%+2px)] w-[200%] ${to}`} viewBox="0 0 2880 88" preserveAspectRatio="none" fill="currentColor"><path d={w} /></svg>
    </div>
  )
}

export function Marquee({ children, dur, className = '' }: { children: ReactNode; dur: number; className?: string }) {
  return (
    <div className={`marquee overflow-hidden ${className}`}>
      <div className="track" style={{ '--dur': `${dur}s` } as React.CSSProperties}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">{children}</div>
      </div>
    </div>
  )
}

export function usePage(title?: string, description?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${site.name}` : site.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description ?? site.description)
  }, [title, description])
}
