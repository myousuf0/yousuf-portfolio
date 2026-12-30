import { about, site, skills } from '../content'
import PageHero from '../components/PageHero'
import { FillText } from '../components/motion'
import { Cta, Experience, Founder, Portrait } from '../components/sections'
import { Button, Label, Rise, Wave, Words, usePage } from '../components/ui'

export default function About() {
  usePage('About', 'About Muhammad Yousuf Siddiqui: full-stack web developer in Karachi and founder of The HAY Solutions.')
  return (
    <>
      <PageHero label="About" parts={[{ t: 'Developer.', br: true }, { t: 'Founder. Builder.', lime: true, br: true }]} />
      <section className="wrap sec grid grid-cols-1 items-center gap-16 lg:grid-cols-[0.8fr_1fr] lg:gap-24">
        <Rise><Portrait /></Rise>
        <div>
          <Label>Who I am</Label>
          <Words className="h-sec" parts="A developer who thinks like a business owner." />
          <div className="mb-8 mt-6 max-w-[600px] space-y-5 text-[20px]">{[about.long[0], about.short].map((t) => <p key={t}>{t}</p>)}</div>
          <div className="flex flex-wrap gap-3"><Button to="/contact" variant="navy">Let's Work Together</Button><Button to={site.github} variant="lime">See My GitHub</Button></div>
        </div>
      </section>
      <section className="wrap sec"><FillText className="max-w-[1160px] text-[clamp(28px,4.2vw,58px)] !leading-[1.15]" text={about.long[1]} /></section>
      <Founder />
      <Experience />
      <section className="wrap sec">
        <Label>Skills</Label>
        <Words className="h-sec" parts="What I work with" />
        <ul className="mb-10 mt-10 flex flex-wrap gap-3">{skills.map((s) => <li key={s} className="rounded-full border-2 border-navy px-6 py-3 text-[clamp(20px,2vw,26px)] font-bold transition-colors duration-300 hover:bg-lime">{s}</li>)}</ul>
      </section>
      <Wave from="bg-off" to="text-indigo" />
      <Cta />
    </>
  )
}
