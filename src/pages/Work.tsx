import { useState } from 'react'
import { filters, moreProjects, projects, type Filter } from '../content'
import PageHero from '../components/PageHero'
import ProjectCard from '../components/ProjectCard'
import { Cta } from '../components/sections'
import { Rise, Wave, Words, usePage } from '../components/ui'

export default function Work() {
  usePage('Work', 'Client projects from The HAY Solutions and products built by Muhammad Yousuf Siddiqui, with live sites and source code.')
  const [f, setF] = useState<Filter>('All')
  const shown = projects.filter((p) => f === 'All' || p.tags.includes(f))
  return (
    <>
      <PageHero label="Portfolio" parts="All work.">
        <div className="mt-9 flex flex-wrap gap-2.5" role="group" aria-label="Filter projects">
          {filters.map((x) => (
            <button key={x} aria-pressed={f === x} onClick={() => setF(x)}
              className="min-h-11 rounded-full border-2 border-off/50 px-5 text-[17px] font-bold transition-colors duration-300 hover:border-lime aria-pressed:border-lime aria-pressed:bg-lime aria-pressed:text-navy">{x}</button>
          ))}
        </div>
        <p className="sr-only" role="status">{shown.length} projects shown</p>
      </PageHero>
      <section className="wrap py-16" aria-label="Projects">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {shown.map((p, i) => <Rise key={p.slug} delay={(i % 2) * 0.08} className="h-full"><ProjectCard p={p} n={projects.indexOf(p) + 1} as="h2" /></Rise>)}
        </div>
      </section>
      {(f === 'All' || f === 'Client Work') && (
        <section className="wrap sec">
          <Words className="h-sec" parts="More agency projects" />
          <ul className="mt-10 border-t border-navy">
            {moreProjects.map((m) => (
              <li key={m.name} className="grid gap-x-6 border-b border-navy py-5 sm:grid-cols-[1.2fr_1fr_1fr] sm:items-center">
                <h3 className="text-[clamp(24px,2.2vw,30px)] font-bold leading-tight tracking-tight">{m.name}</h3><p>{m.type}</p><p className="font-mono text-[15px]">{m.tech}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
      <Wave from="bg-off" to="text-indigo" />
      <Cta />
    </>
  )
}
