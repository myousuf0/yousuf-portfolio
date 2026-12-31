import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

/** Small lime "You" tag that follows the mouse on desktop. */
export default function VisitorTag() {
  const still = useReducedMotion()
  const [on, setOn] = useState(false), [text, setText] = useState('You')
  const mx = useMotionValue(-100), my = useMotionValue(-100)
  const x = useSpring(mx, { stiffness: 320, damping: 32 }), y = useSpring(my, { stiffness: 320, damping: 32 })
  useEffect(() => {
    if (still || !matchMedia('(min-width:1024px) and (hover:hover) and (pointer:fine)').matches) return
    const move = (e: PointerEvent) => { mx.set(e.clientX + 14); my.set(e.clientY + 16); setOn(true); setText((e.target as Element).closest?.('[data-tag]')?.getAttribute('data-tag') ?? 'You') }
    const out = () => setOn(false)
    addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', out)
    return () => { removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', out) }
  }, [still, mx, my])
  return (
    <motion.div aria-hidden="true" style={{ x, y }} animate={{ opacity: on ? 1 : 0 }} initial={{ opacity: 0 }}
      className="pointer-events-none fixed left-0 top-0 z-[60] rounded-full border-[1.5px] border-navy bg-lime px-3 py-0.5 text-[14px] font-bold text-navy">{text}</motion.div>
  )
}
