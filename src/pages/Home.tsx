import { about, projects, services, site, stats } from '../content'
import Hero from '../components/Hero'
import ProjectCard, { MiniLinks } from '../components/ProjectCard'
import { Link } from 'react-router-dom'
import { Shot } from '../components/Art'
import { FillText } from '../components/motion'
import { Icon, Shape, paths } from '../components/shapes'
import { CountUp, Cta, Experience, Founder, Portrait, SkillsBand } from '../components/sections'
import { Button, Label, Rise, Wave, Words, tone, usePage } from '../components/ui'

const badges = [
  { c: 'text-pink', r: -7, icon: 'cursor' }, { c: 'text-lime', r: 5, icon: 'code' }, { c: 'text-orange', r: 0, icon: 'bars' },
  { c: 'text-sky', r: 7, icon: 'bag' }, { c: 'text-yellow', r: -4, icon: 'bolt' },
] as const

export default function Home() {
  usePage()
  return (
    <>
      <Hero />
      <Wave from="bg-indigo" to="text-off" />

      <section className="wrap sec">
        <div className="mb-12 grid items-end gap-7 md:grid-cols-[1.4fr_1fr]">
          <div><Label>Selected work</Label><Words className="h-sec" parts="Selected projects" /></div>
          <div>
            <p className="mb-6 max-w-[430px] text-[20px]">Client work from The HAY Solutions and products I built myself.</p>
            <Button to="/work" variant="navy">View All Work</Button>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.slice(0, 6).map((p, i) => <Rise key={p.slug} delay={(i % 2) * 0.08} className="h-full"><ProjectCard p={p} n={i + 1} /></Rise>)}
        </div>
      </section>

      <section className="wrap sec">
        <Label>Open source</Label>
        <Words className="h-sec" parts="Tools I built myself." />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {projects.slice(6).map((p, i) => (
            <Rise key={p.slug} delay={i * 0.07} className="h-full">
              <article className="group/card relative flex h-full flex-col rounded-card bg-white p-4">
                <Shot project={p} sizes="(min-width:1280px) 300px, (min-width:640px) 45vw, 90vw" />
                <div className="flex grow flex-col px-2 pb-2 pt-5">
                  <h3 className="text-[24px] font-bold leading-tight tracking-tight"><Link to={`/work/${p.slug}`} className="after:absolute after:inset-0 after:rounded-card">{p.name}</Link></h3>
                  <p className="mb-5 mt-2 text-[17px]">{p.description}</p>
                  <MiniLinks p={p} className="mt-auto" />
                </div>
              </article>
            </Rise>
          ))}
        </div>
        <Button to={site.github} variant="navy" className="mt-10">See My GitHub</Button>
      </section>

      <section className="wrap sec flex flex-col items-center text-center">
        <Label>Introduction</Label>
        <Words className="h-sec max-w-[980px]" parts={[{ t: 'I turn ideas into' }, { t: 'products', mark: true }, { t: 'people use.' }]} />
        <FillText className="mt-8 max-w-[860px] text-[clamp(24px,2.6vw,36px)]" text="I work with founders, brands and growing teams to turn ideas into websites, stores and portals that load fast and are easy to run." />
        <div className="mt-14 flex flex-wrap justify-center gap-5 lg:gap-7" aria-hidden="true">
          {badges.map((b, i) => (
            <Rise key={b.icon} delay={i * 0.07}>
              <div className="transition-transform duration-500 ease-soft hover:rotate-12 hover:scale-105">
                <div className="relative size-[130px] md:size-[clamp(130px,14vw,196px)]" style={{ rotate: `${b.r}deg` }}>
                  <svg viewBox="-2 -2 104 104" className={`size-full ${b.c}`} fill="currentColor" stroke="#16143A" strokeWidth="1.7" strokeLinejoin="round">
                    {i < 2 ? <rect x="3" y="3" width="94" height="94" rx="25" /> : i === 2 ? <circle cx="50" cy="50" r="47" /> : <path d={i === 3 ? paths.burst : paths.scallop} />}
                  </svg>
                  <Icon name={b.icon} className="absolute inset-[31%] text-navy" />
                </div>
              </div>
            </Rise>
          ))}
        </div>
      </section>

      <section className="wrap sec" aria-label="Numbers">
        <dl className="grid grid-cols-2 gap-y-10 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className={`flex flex-col-reverse justify-end px-4 sm:px-7 ${i % 2 ? 'border-l border-navy' : 'lg:border-l lg:border-navy'} ${i === 0 ? 'lg:!border-l-0 lg:pl-0' : ''}`}>
              <dt className="mt-2 text-[17px] font-semibold leading-snug">{s.label}</dt>
              <dd className="display text-[clamp(44px,6.4vw,92px)]"><CountUp value={s.value} suffix={s.suffix} /></dd>
            </div>
          ))}
        </dl>
      </section>

      <Wave from="bg-off" to="text-indigo" />
      <section className="bg-indigo pb-24 pt-16 text-off">
        <div className="wrap">
          <Label light className="justify-center">Expertise</Label>
          <Words className="h-sec text-center" parts="What I do" />
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Rise key={s.title} delay={(i % 3) * 0.08} className="h-full">
                <div className={`flex h-full min-h-[390px] flex-col rounded-card p-8 transition-transform duration-500 ease-soft hover:-translate-y-2 hover:-rotate-1 ${tone[s.color]}`}>
                  <p className="font-mono text-[15px] font-semibold">{String(i + 1).padStart(2, '0')}</p>
                  <h3 className="mt-3 text-[clamp(28px,2.5vw,34px)] font-bold leading-[1.1] tracking-tight">{s.title}</h3>
                  <p className="mt-3 max-w-[320px]">{s.text}</p>
                  <Shape name={s.shape} className={`spin mt-auto size-[140px] self-end ${s.color === 'navy' ? 'text-off' : i % 2 ? 'text-white' : 'text-navy'}`} />
                </div>
              </Rise>
            ))}
          </div>
        </div>
      </section>
      <SkillsBand />

      <div className="pt-10"><Founder /></div>

      <section className="wrap sec grid grid-cols-1 items-center gap-16 lg:grid-cols-[0.8fr_1fr] lg:gap-24">
        <Rise><Portrait /></Rise>
        <div>
          <Label>About</Label>
          <Words className="h-sec" parts="A developer who thinks like a business owner." />
          <p className="mb-8 mt-6 max-w-[560px] text-[20px]">{about.short}</p>
          <Button to="/about" variant="navy">More About Me</Button>
        </div>
      </section>

      <Experience id="experience" />

      <div className="h-12" />
      <Wave from="bg-off" to="text-indigo" />
      <Cta />
    </>
  )
}
