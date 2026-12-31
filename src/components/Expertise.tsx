import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { services } from '../content'
import { Scene } from './Art'
import { EASE, Rise, tone } from './ui'

/** Services as a list. On large screens the drawing next to it changes with the row under the mouse. */
export default function Expertise() {
  const [on, setOn] = useState(0)
  const still = useReducedMotion()
  const s = services[on]
  return (
    <>
      <div className="mt-14 hidden grid-cols-[1.15fr_1fr] items-stretch gap-14 lg:grid">
        <ul className="border-t border-off/30">
          {services.map((x, i) => (
            <li key={x.title} className="border-b border-off/30">
              <button onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={() => setOn(i)} aria-pressed={on === i} className="group flex w-full items-baseline gap-6 py-5 text-left">
                <span className="w-7 shrink-0 font-mono text-[15px] font-semibold">{String(i + 1).padStart(2, '0')}</span>
                <span className={`transition-transform duration-500 ease-soft ${on === i ? 'translate-x-3' : ''}`}>
                  <span className={`display block text-[clamp(32px,3vw,46px)] transition-colors duration-300 ${on === i ? 'text-lime' : ''}`}>{x.title}</span>
                  <span className="mt-1.5 block">{x.text}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <div aria-hidden="true" className="relative min-h-[520px] overflow-hidden rounded-card bg-deep">
          <AnimatePresence initial={false}>
            <motion.div key={s.title} className={`absolute inset-0 flex flex-col p-6 ${tone[s.color]}`} initial={still ? false : { clipPath: 'inset(100% 0% 0% 0%)' }} animate={{ clipPath: 'inset(0% 0% 0% 0%)', zIndex: 2 }}
              exit={{ zIndex: 1, transition: { duration: still ? 0 : 0.6 } }} transition={{ duration: still ? 0 : 0.6, ease: EASE }}>
              <motion.div className="min-h-0 grow overflow-hidden rounded-img" initial={still ? false : { scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 0.9, ease: EASE }}><Scene name={s.art} photo={s.photo} /></motion.div>
              <div className="flex flex-wrap gap-2 pt-5">{s.points.map((t) => <span key={t} className="rounded-full border-2 border-current px-4 py-1.5 text-[16px] font-bold">{t}</span>)}</div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:hidden">
        {services.map((x) => (
          <Rise key={x.title} className="h-full">
            <div className={`grid h-full grid-cols-[minmax(0,1fr)_96px] items-center gap-4 rounded-card p-5 ${tone[x.color]}`}>
              <div>
                <h3 className="text-[25px] font-bold leading-[1.1] tracking-tight">{x.title}</h3>
                <p className="mt-2 text-[17px] leading-snug">{x.text}</p>
              </div>
              <div className="aspect-square overflow-hidden rounded-[20px]"><Scene name={x.art} photo={x.photo} /></div>
            </div>
          </Rise>
        ))}
      </div>
    </>
  )
}
