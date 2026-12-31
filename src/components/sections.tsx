import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import { agency, certificate, experience, projects, site, skills } from '../content'
import { Arrow, Shape, Sticker } from './shapes'
import { Grow, Parallax } from './motion'
import { Phone } from './Window'
import { Button, EASE, Label, Marquee, Rise, SmartLink, Words, asset } from './ui'

/** Closed path of a tilted ellipse, so a dot can travel along it. */
function ellipse(cx: number, cy: number, rx: number, ry: number, deg: number) {
  const a = (deg * Math.PI) / 180, dx = rx * Math.cos(a), dy = rx * Math.sin(a)
  const arc = `A${rx} ${ry} ${deg} 0 1`
  return `M${cx - dx} ${cy - dy}${arc} ${cx + dx} ${cy + dy}${arc} ${cx - dx} ${cy - dy}Z`
}

export function Cta() {
  const orbits = [
    { id: 'o1', d: ellipse(700, 230, 680, 250, -11), dot: 'text-lime', r: 13, dur: 26 },
    { id: 'o2', d: ellipse(715, 225, 500, 165, 14), dot: 'text-pink', r: 18, dur: 20, dash: true },
    { id: 'o3', d: ellipse(700, 218, 305, 125, -17), dot: 'text-lime', r: 10, dur: 16 },
  ]
  return (
    <section className="relative overflow-hidden bg-indigo py-[clamp(110px,15vw,200px)] text-off">
      <svg viewBox="0 -60 1400 580" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
        {orbits.map((o) => (
          <g key={o.id}>
            <path id={o.id} d={o.d} stroke="#F4F2FF" strokeOpacity=".32" strokeWidth="3" strokeDasharray={o.dash ? '1 14' : undefined} strokeLinecap="round" />
            <circle r={o.r} className={`orbit-dot ${o.dot}`} fill="currentColor"><animateMotion dur={`${o.dur}s`} repeatCount="indefinite"><mpath href={`#${o.id}`} /></animateMotion></circle>
          </g>
        ))}
      </svg>
      <div className="wrap relative flex flex-col items-center text-center">
        <Words className="h-sec max-w-[900px]" parts={[{ t: 'Got a project?', br: true }, { t: "Let's build it.", lime: true, br: true }]} />
        <p className="mt-6 max-w-[620px] text-[20px]">Tell me what you need and I'll help you plan the next step.</p>
        <Button to="/contact" className="mt-9">Start a Project</Button>
      </div>
      <Link to="/contact" aria-label="Start a project — Let's talk" className="group/ring absolute bottom-8 right-6 hidden size-[132px] place-items-center rounded-full bg-navy text-off md:grid lg:right-[6%] lg:size-[150px]">
        <svg viewBox="0 0 150 150" className="spin absolute inset-0 size-full" aria-hidden="true"><path id="ring" d="M75 75m-54 0a54 54 0 1 1 108 0a54 54 0 1 1-108 0" fill="none" /><text className="fill-current text-[14.5px] font-bold uppercase" textLength="332"><textPath href="#ring">Start a project — Let's talk — </textPath></text></svg>
        <span className="grid size-14 place-items-center rounded-full bg-lime text-navy"><Arrow className="size-6 transition-transform duration-500 ease-soft group-hover/ring:rotate-45" /></span>
      </Link>
    </section>
  )
}

const LEAF = ['M7 32C7 20 19 4 19 4C19 4 9 15 16 27C12.5 29.5 9 32 7 32Z', 'M19 37C19 37 36 28 35 13C34 7 22 3 19 3C19 3 31 14 22 29C21 31.5 19.5 34.5 19 37Z']
export function Founder() {
  const hay = projects.find((p) => p.slug === 'the-hay-solutions')!
  const ref = useRef<HTMLDivElement>(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'center 45%'] })
  const left = useTransform(scrollYProgress, [0, 1], still ? ['0%', '0%'] : ['12%', '-7%']), right = useTransform(scrollYProgress, [0, 1], still ? ['0%', '0%'] : ['-12%', '7%'])
  const y = useTransform(scrollYProgress, [0, 1], still ? [0, 0] : [140, 0])
  return (
    <section className="wrap sec">
      <Grow>
        <div ref={ref} className="grid grid-cols-1 items-center gap-10 overflow-hidden rounded-card bg-[#050805] p-6 text-off sm:p-10 lg:min-h-[680px] lg:grid-cols-[1.1fr_1fr] lg:gap-8 lg:p-16">
          <div>
            <p className="mb-5 flex items-center gap-3 text-[14px] font-bold uppercase tracking-[0.12em]"><svg viewBox="4 1 34 38" className="size-6" fill="#6EE73A" aria-hidden="true">{LEAF.map((d) => <path key={d} d={d} />)}</svg>Founder</p>
            <Words className="h-sec" parts={agency.name} />
            <p className="mt-5 max-w-[460px] text-[20px]">{agency.text}</p>
            <ul className="mt-7 max-w-[520px] border-t border-off/25">
              {agency.services.map((t, i) => (
                <li key={t} className="border-b border-off/25"><Rise delay={i * 0.05}><span className="flex items-center gap-4 py-3 text-[clamp(20px,1.7vw,24px)] font-semibold"><i className="size-2.5 rounded-full bg-[#6EE73A]" aria-hidden="true" />{t}</span></Rise></li>
              ))}
            </ul>
            <Button to={agency.url} className="mt-9">Visit The HAY Solutions</Button>
          </div>
          <div className="relative grid place-items-center py-4 lg:py-0">
            <svg viewBox="4 1 34 38" className="absolute inset-1/2 h-[118%] w-auto max-w-none -translate-x-1/2 -translate-y-1/2 overflow-visible" fill="#17380c" stroke="#6EE73A" strokeWidth=".12" aria-hidden="true">
              <motion.path d={LEAF[0]} style={{ x: left }} /><motion.path d={LEAF[1]} style={{ x: right }} />
            </svg>
            <motion.div style={{ y }} className="relative w-[min(62%,260px)]"><Phone p={hay} className="w-full rounded-[34px]" /></motion.div>
          </div>
        </div>
      </Grow>
    </section>
  )
}

const arch = 'rounded-[50%_50%_44px_44px/40%_40%_44px_44px]'
export function Portrait() {
  const still = useReducedMotion()
  return (
    <div className="relative mx-auto w-full max-w-[460px]">
      <motion.div aria-hidden="true" className={`absolute inset-0 bg-lime ${arch}`} initial={still ? false : { x: 0, y: 0 }} whileInView={{ x: 18, y: 18 }}
        viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.9, delay: 0.5, ease: EASE }} />
      <motion.div className={`relative aspect-[4/5] overflow-hidden border-[3px] border-navy bg-navy ${arch}`}
        initial={still ? false : { clipPath: 'inset(100% 0% 0% 0%)' }} whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }} viewport={{ once: true, amount: 0.05 }} transition={{ duration: 1.1, ease: EASE }}>
        <Parallax by={14} className="absolute inset-x-0 -inset-y-[18px]">
          <img src={asset(site.portrait)} srcSet={`${asset(site.portrait.replace('.webp', '-520.webp'))} 520w, ${asset(site.portrait)} 960w`} sizes="(min-width:640px) 460px, 90vw"
            alt="Muhammad Yousuf Siddiqui in a navy double-breasted suit" width={960} height={1200} loading="lazy" decoding="async" className="size-full object-cover" />
        </Parallax>
      </motion.div>
      <Sticker shape="burst" rotate={-8} className="absolute -right-2 -top-4 size-[116px] text-lime sm:-right-8 sm:size-[132px]" textClass="text-[16px] sm:text-[18px]">Hi, I'm<br />Yousuf</Sticker>
      <p className="absolute bottom-10 left-0 rounded-full border-[3px] border-navy bg-white px-5 py-2.5 text-[17px] font-bold text-navy sm:-left-8">Developer + Founder</p>
    </div>
  )
}

/** Thin divider that draws itself from left to right. */
export function Rule({ className = '' }: { className?: string }) {
  const still = useReducedMotion()
  return <motion.span aria-hidden="true" className={`absolute inset-x-0 h-px origin-left bg-navy ${className}`} initial={still ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, ease: EASE }} />
}

export function Experience({ id }: { id?: string }) {
  return (
    <section id={id} className="wrap sec">
      <Label>Experience</Label>
      <Words className="h-sec" parts="Where I've worked" />
      <ul className="relative mt-12">
        <Rule className="top-0" />
        {experience.map((e, i) => (
          <li key={e.company} className="group relative">
            <Rule className="bottom-0" />
            <span className="absolute inset-0 origin-bottom scale-y-0 bg-lime transition-transform duration-500 ease-soft group-hover:scale-y-100" aria-hidden="true" />
            <Rise delay={i * 0.06}>
              <div className="relative grid gap-x-6 gap-y-1 py-7 transition-[padding] duration-500 ease-soft md:grid-cols-[200px_1.15fr_1.4fr] md:items-center md:group-hover:px-6">
                <p className="font-mono text-[15px]">{e.dates}</p>
                <div>
                  <h3 className="text-[clamp(24px,2.3vw,30px)] font-bold leading-tight tracking-tight">{e.role}</h3>
                  <p className="font-semibold">{e.company === agency.name ? <SmartLink to={agency.url} className="underline underline-offset-4">{e.company}</SmartLink> : e.company}</p>
                </div>
                <p>{e.text}</p>
              </div>
            </Rise>
          </li>
        ))}
      </ul>
      <p className="mt-8 inline-flex items-center gap-3 rounded-full border-2 border-navy px-5 py-2.5 text-[16px] font-bold"><Shape name="scallop" className="size-5 text-orange" />{certificate}</p>
    </section>
  )
}

export function SkillsBand() {
  return (
    <section aria-label="Skills">
      <Marquee dur={60} className="bg-lime py-6">
        {skills.map((s, i) => (
          <div key={s} className="flex items-center">
            <span className="display text-[clamp(34px,4.4vw,60px)]">{s}</span>
            <Shape name={(['asterisk', 'star', 'burst', 'flower', 'scallop', 'cross'] as const)[i % 6]} className="spin mx-8 size-9 md:mx-10 md:size-11" />
          </div>
        ))}
      </Marquee>
    </section>
  )
}

export function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const seen = useInView(ref, { once: true, amount: 0.6 })
  const still = useReducedMotion()
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!seen || still) return
    const c = animate(0, value, { duration: 1.4, ease: [0.2, 0.7, 0.2, 1], onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [seen, still, value])
  const show = (v: number) => v.toLocaleString('en-US') + suffix
  return <span ref={ref}><span className="sr-only">{show(value)}</span><span aria-hidden="true">{show(still ? value : n)}</span></span>
}
