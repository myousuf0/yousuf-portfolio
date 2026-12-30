import { useRef, type ReactNode } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion'
import { EASE } from './ui'

const canHover = () => matchMedia('(min-width:1024px) and (hover:hover) and (pointer:fine)').matches

/** Leans a few pixels towards the mouse. */
export function Magnetic({ children, className = '' }: { children: ReactNode; className?: string }) {
  const still = useReducedMotion()
  const mx = useMotionValue(0), my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 180, damping: 16, mass: 0.4 }), y = useSpring(my, { stiffness: 180, damping: 16, mass: 0.4 })
  return (
    <motion.span
      className={`inline-flex ${className}`} style={{ x, y }}
      onPointerMove={(e) => {
        if (still || !canHover()) return
        const r = e.currentTarget.getBoundingClientRect()
        mx.set((e.clientX - r.left - r.width / 2) * 0.18); my.set((e.clientY - r.top - r.height / 2) * 0.28)
      }}
      onPointerLeave={() => { mx.set(0); my.set(0) }}
    >{children}</motion.span>
  )
}

/** Moves its content at a different speed while it passes the screen. */
export function Parallax({ children, by = 60, className = '' }: { children: ReactNode; by?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [by, -by])
  return <div ref={ref} className={className}><motion.div className="h-full" style={still ? undefined : { y }}>{children}</motion.div></div>
}

/** Grows gently to full size as it scrolls in. */
export function Grow({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 35%'] })
  const scale = useTransform(scrollYProgress, [0, 1], [0.88, 1])
  return <div ref={ref}><motion.div style={still ? undefined : { scale }}>{children}</motion.div></div>
}

/** Opens from a slightly smaller window, like a curtain. */
export function Unveil({ children, className = '' }: { children: ReactNode; className?: string }) {
  const still = useReducedMotion()
  return (
    <motion.div className={className} initial={still ? false : { clipPath: 'inset(14% 9% 14% 9% round 24px)' }} whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 24px)' }}
      viewport={{ once: true, amount: 0.2 }} transition={{ duration: 1, ease: EASE }}>
      <motion.div className="size-full" initial={still ? false : { scale: 1.14 }} whileInView={{ scale: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 1.3, ease: EASE }}>{children}</motion.div>
    </motion.div>
  )
}

function FillWord({ p, a, b, children }: { p: MotionValue<number>; a: number; b: number; children: string }) {
  const opacity = useTransform(p, [a, b], [0.55, 1])
  return <motion.span style={{ opacity }}>{children}</motion.span>
}
/** Large statement whose words darken one after another while scrolling. */
export function FillText({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className={`font-semibold leading-[1.25] tracking-tight ${className}`}>
      {still ? text : words.map((w, i) => <span key={i}><FillWord p={scrollYProgress} a={i / words.length} b={(i + 1) / words.length}>{w}</FillWord>{' '}</span>)}
    </p>
  )
}
