import { Link, useParams } from 'react-router-dom'
import { useRef } from 'react'
import { useScroll } from 'framer-motion'
import { projects, type Project } from '../content'
import { Phone, Window } from '../components/Window'
import { Arrow } from '../components/shapes'
import { Button, Label, Rise, Words, isDark, tone, usePage, type BtnVariant } from '../components/ui'
import NotFound from './NotFound'

/** The website in a browser window. It moves through the page while you scroll. */
function Preview({ p }: { p: Project }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 45%', 'end 35%'] })
  return (
    <div ref={ref} className="relative">
      <Window p={p} q={scrollYProgress} className="w-full" />
      <Phone p={p} still className="absolute -bottom-10 right-4 w-[22%] max-w-[230px] sm:right-10" />
    </div>
  )
}

export default function ProjectPage() {
  const { slug } = useParams()
  const i = projects.findIndex((p) => p.slug === slug)
  const p = projects[i]
  usePage(p?.name ?? 'Page not found', p?.description)
  if (!p) return <NotFound />
  const next = projects[(i + 1) % projects.length]
  const main: BtnVariant = isDark(p.color) ? 'lime' : 'navy'
  const buttons = (first: BtnVariant, second: BtnVariant) => (
    <div className="flex flex-wrap gap-3">
      {p.live && <Button to={p.live} variant={first}>Visit Live Site</Button>}
      {p.extra && <Button to={p.extra.url} variant={second}>{p.extra.label}</Button>}
      {p.code && <Button to={p.code} variant={p.live ? second : first}>View Code</Button>}
    </div>
  )
  return (
    <>
      <section className={`${tone[p.color]} relative pb-[clamp(110px,22vw,300px)] pt-[130px] lg:pt-[160px]`}>
        <div className="wrap">
          <Link to="/work" className="mb-8 inline-flex min-h-11 items-center gap-2 font-bold underline-offset-4 hover:underline"><Arrow className="size-5 -rotate-[135deg]" />All work</Link>
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <span className="display text-[40px]">{String(i + 1).padStart(2, '0')}</span><span className="h-[3px] w-7 bg-current" aria-hidden="true" />
            <span className="text-[18px] font-semibold">{p.category}</span>
            {p.status && <span className="rounded-full bg-navy px-3.5 py-1.5 font-mono text-[14px] text-lime">{p.status}</span>}
          </div>
          <Words as="h1" immediate className="h-page max-w-[1150px]" parts={p.name} />
          <div className="mt-9">{buttons(main, 'off')}</div>
        </div>
      </section>
      <section className="wrap relative -mt-[clamp(70px,18vw,245px)]" aria-label="Preview">
        <Rise><Preview key={p.slug} p={p} /></Rise>
      </section>
      <section className="wrap sec grid gap-14 lg:grid-cols-[1.5fr_1fr] lg:gap-24">
        <div>
          <Label>About the project</Label>
          <h2 className="text-[clamp(30px,3.9vw,52px)] font-bold leading-[1.12] tracking-tight">{p.description}</h2>
        </div>
        <div>
          <Label>{p.slug === 'the-hay-solutions' ? 'My role' : 'Tech used'}</Label>
          <ul className="flex flex-wrap gap-2.5">{p.tech.map((t) => <li key={t} className="rounded-full border-2 border-navy px-5 py-2 text-[17px] font-bold">{t}</li>)}</ul>
          <p className="mt-7">{p.group === 'client' ? 'Client and agency work, The HAY Solutions.' : 'My own product. The source code is on GitHub.'}</p>
          <div className="mt-7">{buttons('navy', 'lime')}</div>
        </div>
      </section>
      <Link to={`/work/${next.slug}`} className={`group/card mt-10 block ${tone[next.color]}`}>
        <div className="wrap flex items-center justify-between gap-6 py-16 lg:py-24">
          <div><p className="mb-3 text-[14px] font-bold uppercase tracking-[0.12em]">Next project</p><p className="display h-sec">{next.name}</p></div>
          <span className={`grid size-16 shrink-0 place-items-center rounded-full md:size-24 ${isDark(next.color) ? 'bg-lime text-navy' : 'bg-navy text-lime'}`}><Arrow className="size-7 transition-transform duration-500 ease-soft group-hover/card:rotate-45 md:size-10" /></span>
        </div>
      </Link>
    </>
  )
}
