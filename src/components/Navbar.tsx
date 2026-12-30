import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { lenis } from '../scroll'
import { nav, site } from '../content'
import { Shape } from './shapes'
import { EASE } from './ui'

function Logo() {
  return (
    <Link to="/" className="flex min-h-11 items-center gap-2.5 rounded-full px-2 text-off" aria-label="Yousuf, home page">
      <Shape name="asterisk" className="size-6 text-lime" />
      <span className="display text-[26px]">{site.brand}</span>
    </Link>
  )
}

export default function Navbar() {
  const loc = useLocation()
  const [open, setOpen] = useState(false)
  const [away, setAway] = useState(false)
  const { scrollY } = useScroll()
  // The bar steps aside while scrolling down and returns on the way up
  useMotionValueEvent(scrollY, 'change', (y) => {
    const d = y - (scrollY.getPrevious() ?? 0)
    if (y < 200 || d < -2) setAway(false)
    else if (d > 4) setAway(true)
  })
  const btn = useRef<HTMLButtonElement>(null)
  const menu = useRef<HTMLDivElement>(null)
  useEffect(() => setOpen(false), [loc.pathname, loc.hash])
  useEffect(() => {
    if (!open) return
    const main = document.getElementById('main'), foot = document.querySelector('footer')
    document.body.style.overflow = 'hidden'
    lenis?.stop()
    main?.setAttribute('inert', ''); foot?.setAttribute('inert', '')
    menu.current?.querySelector('a')?.focus()
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); btn.current?.focus() } }
    addEventListener('keydown', key)
    return () => {
      document.body.style.overflow = ''
      lenis?.start()
      main?.removeAttribute('inert'); foot?.removeAttribute('inert')
      removeEventListener('keydown', key)
    }
  }, [open])
  const active = (to: string) => !to.includes('#') && loc.pathname.startsWith(to)

  return (
    <header>
      <nav aria-label="Main" className={`${away && !open ? '-translate-y-[110px] focus-within:translate-y-0' : ''} transition-transform duration-500 ease-soft fixed inset-x-4 top-5 z-50 flex items-center justify-between rounded-full border border-off/25 bg-deep p-[7px] pl-3 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:gap-1`}>
        <Logo />
        <div className="hidden items-center md:flex">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} aria-current={active(n.to) ? 'page' : undefined}
              className="flex min-h-11 items-center whitespace-nowrap rounded-full px-3.5 text-[17px] font-semibold text-off underline-offset-[6px] decoration-lime decoration-[3px] hover:underline aria-[current=page]:underline">{n.label}</Link>
          ))}
        </div>
        <Link to="/contact" className="ml-2 hidden min-h-11 items-center whitespace-nowrap rounded-full bg-off px-5 text-[17px] font-bold text-navy transition-colors duration-300 hover:bg-lime md:flex">Let's talk</Link>
        <button ref={btn} onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'}
          className="grid size-11 place-items-center rounded-full bg-off text-navy md:hidden">
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
            <path d={open ? 'M6 6l12 12M18 6 6 18' : 'M4 7h16M4 12h16M4 17h16'} />
          </svg>
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div id="menu" ref={menu} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25, ease: EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-center gap-1 overflow-y-auto bg-indigo px-6 pb-8 pt-28 md:hidden">
            {[...nav, { label: "Let's talk", to: '/contact' }].map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className={`display flex items-center py-1.5 text-[clamp(44px,14vw,64px)] ${n.to === '/contact' ? 'text-lime' : 'text-off'}`}>{n.label}</Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
