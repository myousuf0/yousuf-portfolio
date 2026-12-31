import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion'
import { agency } from '../content'
import { Sticker } from './shapes'
import { Button, SmartLink, Words } from './ui'

const handles = [[0, 0], [50, 0], [100, 0], [0, 50], [100, 50], [0, 100], [50, 100], [100, 100]]
const Pill = ({ className = '' }) => (
  <div className={`float ${className}`} style={{ animationDelay: '-2s' }}><span className="block -rotate-[13deg] whitespace-nowrap rounded-full bg-lime px-5 py-2.5 text-[17px] font-bold text-navy">Open for projects</span></div>
)

/** A sticker that pops in, can be picked up with the mouse and springs back. */
function Pick({ delay, className, children }: { delay: number; className: string; children: React.ReactNode }) {
  const still = useReducedMotion()
  return (
    <motion.div className={`pointer-events-auto absolute cursor-grab active:cursor-grabbing ${className}`} drag={!still} dragSnapToOrigin dragElastic={0.6} dragTransition={{ bounceStiffness: 260, bounceDamping: 14 }}
      initial={still ? false : { scale: 0, rotate: -50 }} animate={{ scale: 1, rotate: 0 }} whileHover={still ? undefined : { scale: 1.07 }} whileDrag={{ scale: 1.15 }} transition={{ type: 'spring', stiffness: 220, damping: 15, delay }}>{children}</motion.div>
  )
}

/** Sticker layer: depth decides how far it shifts with the mouse and with scrolling. */
function Layer({ depth, mx, my, children }: { depth: number; mx: MotionValue<number>; my: MotionValue<number>; children: React.ReactNode }) {
  const { scrollY } = useScroll()
  const x = useTransform(mx, (v) => v * depth)
  const y = useTransform([my, scrollY], ([m, s]: number[]) => m * depth - Math.min(s, 1000) * depth * 0.006)
  return <motion.div className="pointer-events-none absolute inset-0" style={{ x, y }}>{children}</motion.div>
}

export default function Hero() {
  const still = useReducedMotion()
  const px = useMotionValue(0), py = useMotionValue(0)
  const mx = useSpring(px, { stiffness: 60, damping: 18 }), my = useSpring(py, { stiffness: 60, damping: 18 })
  const frame = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState([1313, 621])
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setSize([Math.round(e.contentRect.width), Math.round(e.contentRect.height)]))
    ro.observe(frame.current!)
    return () => ro.disconnect()
  }, [])
  return (
    <section onPointerMove={(e) => { if (!still && e.pointerType === 'mouse') { px.set(e.clientX / innerWidth - 0.5); py.set(e.clientY / innerHeight - 0.5) } }} className="grid-bg relative flex min-h-svh flex-col overflow-hidden bg-indigo pt-[124px] text-off lg:pt-[clamp(150px,19vh,176px)]">
      <div className="ruler absolute inset-x-0 top-[96px] hidden lg:block" aria-hidden="true" />
      <div className="mb-14 flex items-center justify-center gap-5 lg:hidden">
        <Sticker shape="burst" rotate={-10} className="size-[104px] text-pink" textClass="text-[16px]">4+<br />years</Sticker>
        <Pill />
      </div>
      <div className="wrap">
        <div className="relative px-4 pt-14 sm:px-8 lg:pt-[clamp(48px,7vh,72px)]">
          <div ref={frame} className="pointer-events-none absolute inset-x-0 bottom-[28px] top-0" aria-hidden="true">
            <svg className="absolute inset-0 size-full overflow-visible"><rect width="100%" height="100%" fill="none" stroke="#C0FF0B" strokeWidth="2.5" strokeDasharray="9 7" /></svg>
            {handles.map(([x, y]) => <i key={`${x}-${y}`} className="absolute size-[13px] -translate-x-1/2 -translate-y-1/2 border-2 border-lime bg-white" style={{ left: `${x}%`, top: `${y}%` }} />)}
            <span className="absolute bottom-[calc(100%+9px)] left-4 rounded-[5px] bg-lime px-3 py-1 font-mono text-[13px] font-bold leading-tight text-navy lg:left-[24%]">Hero {size[0]} × {size[1]}</span>
            <div className="drift absolute -top-[56px] left-[45%] hidden lg:block">
              <svg viewBox="0 0 40 54" className="w-[38px] text-pink"><path d="M3 3 37 27 22 30 30 47 23 51 15 34 4 44Z" fill="currentColor" stroke="#16143A" strokeWidth="2.6" strokeLinejoin="round" /></svg>
              <span className="absolute left-8 top-9 rounded-full border-2 border-navy bg-pink px-4 py-0.5 text-[15px] font-bold text-navy">Yousuf</span>
            </div>
          </div>
          <div className="hidden lg:block" aria-hidden="true">
            <Layer depth={22} mx={mx} my={my}><Pick delay={0.6} className="left-[4%] top-[4%]"><Sticker shape="burst" rotate={-10} className="size-[clamp(110px,10vw,146px)] text-pink" textClass="text-[16px] xl:text-[18px]">4+ years</Sticker></Pick></Layer>
            <Layer depth={34} mx={mx} my={my}><Pick delay={0.7} className="right-[3.5%] top-[3%]"><Sticker shape="blob" rotate={12} className="size-[clamp(116px,10.4vw,150px)] text-orange" textClass="text-[16px]">Founder,<br />The HAY<br />Solutions</Sticker></Pick></Layer>
            <Layer depth={14} mx={mx} my={my}><Pick delay={1} className="right-[17%] -top-9 xl:-top-3 xl:right-[19%]"><Pill /></Pick></Layer>
            <Layer depth={28} mx={mx} my={my}><Pick delay={0.8} className="bottom-[46px] left-[5%]"><Sticker shape="scallop" rotate={5} className="size-[clamp(112px,9.6vw,140px)] text-white" textClass="text-[15px] xl:text-[17px]">95+<br />Lighthouse</Sticker></Pick></Layer>
            <Layer depth={40} mx={mx} my={my}><Pick delay={0.9} className="bottom-[52px] right-[5.5%]"><Sticker shape="circle" rotate={6} className="size-[clamp(100px,8.6vw,122px)] text-sky" textClass="text-[18px]">Web +<br />apps</Sticker></Pick></Layer>
          </div>
          <div className="pointer-events-none relative flex flex-col items-center text-center *:pointer-events-auto">
            <Words as="h1" immediate className="h-hero" parts={[{ t: 'I build websites', br: true }, { t: '& web apps that', br: true }, { t: 'move brands forward.', lime: true, br: true }]} />
            <p className="mt-7 max-w-[660px] text-[18px] lg:max-w-[600px] xl:max-w-[680px] xl:text-[20px]">
              I'm Muhammad Yousuf Siddiqui, a full-stack web developer and the founder of <SmartLink to={agency.url} className="font-bold underline decoration-lime decoration-2 underline-offset-4 hover:text-lime">The HAY Solutions</SmartLink>. I build fast websites, online stores and custom portals for clients worldwide.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
              <Button to="/work">View My Work</Button>
              <Button to="/contact" variant="off">Let's Work Together</Button>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-9 flex justify-center lg:hidden">
        <Sticker shape="blob" rotate={8} className="size-[118px] text-orange" textClass="text-[15px]">Founder,<br />The HAY<br />Solutions</Sticker>
      </div>
      <div className="wrap mt-auto flex items-end justify-center gap-6 pb-5 pt-9 lg:justify-between">
        <svg viewBox="0 0 270 104" className="hidden w-[270px] lg:block" fill="none" strokeWidth="4" strokeLinecap="round" aria-hidden="true">
          <path className="draw" pathLength="1" d="M12 82H256" stroke="#F4F2FF" />
          <path className="draw" pathLength="1" d="M52 82C82 82 78 26 112 26H168C202 26 196 82 226 82" stroke="#FF7AC8" />
          {[[12, 82, '#C0FF0B'], [52, 82, '#fff'], [112, 26, '#FF7AC8'], [168, 26, '#FF7AC8'], [140, 82, '#fff'], [226, 82, '#C0FF0B']].map(([x, y, c], i) => <circle key={i} cx={x} cy={y} r="9" fill={c as string} stroke="#16143A" strokeWidth="3" />)}
        </svg>
        <p className="text-center text-[14px] font-bold uppercase tracking-[0.1em]">Full-Stack Developer & Founder — Karachi — Working worldwide</p>
        <div className="hidden w-[270px] items-center justify-end gap-3 lg:flex" aria-hidden="true">
          <div className="flex gap-3 rounded-full bg-navy p-3"><i className="size-6 rounded-full border-[3px] border-white bg-lime" /><i className="size-6 rounded-full bg-pink" /><i className="size-6 rounded-full bg-white" /><i className="size-6 rounded-full bg-yellow" /></div>
          <span className="grid size-12 place-items-center rounded-[14px] bg-navy font-mono text-[17px] font-bold text-lime">&lt;/&gt;</span>
        </div>
      </div>
    </section>
  )
}
