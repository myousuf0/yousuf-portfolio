import { Link } from 'react-router-dom'
import type { Project } from '../content'
import { Arrow } from './shapes'
import { Shot } from './Art'
import { Film } from './Window'
import { SmartLink, isDark, tone } from './ui'

export function MiniLinks({ p, className = '' }: { p: Project; className?: string }) {
  const items = [p.live && ['Live', p.live], p.extra && [p.extra.label, p.extra.url], p.code && ['Code', p.code]].filter(Boolean) as string[][]
  return (
    <div className={`relative z-10 flex flex-wrap gap-2 ${className}`}>
      {items.map(([l, u]) => (
        <SmartLink key={l} to={u} aria-label={`${l}: ${p.name} (opens in a new tab)`}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 border-current px-4 text-[16px] font-bold transition-colors duration-300 hover:border-navy hover:bg-navy hover:text-off">
          {l}<Arrow className="size-4" />
        </SmartLink>
      ))}
    </div>
  )
}

/** Large coloured card. The whole card opens the project page; Live and Code go straight to the real links. */
export default function ProjectCard({ p, n, as: H = 'h3' }: { p: Project; n: number; as?: 'h2' | 'h3' }) {
  return (
    <article data-tag="Open" className={`group/card relative flex h-full flex-col rounded-card p-4 sm:p-5 ${tone[p.color]}`}>
      <div className="flex items-center gap-3 px-2 pb-4 pt-1">
        <span className="display text-[40px]">{String(n).padStart(2, '0')}</span>
        <span className="h-[3px] w-7 shrink-0 rounded bg-current" aria-hidden="true" />
        <span className="text-[16px] font-semibold leading-tight min-[380px]:whitespace-nowrap">{p.category}</span>
        <span className={`ml-auto grid size-12 shrink-0 place-items-center rounded-full ${isDark(p.color) ? 'bg-lime text-navy' : 'bg-navy text-lime'}`} aria-hidden="true">
          <Arrow className="size-5 transition-transform duration-500 ease-soft group-hover/card:rotate-45" />
        </span>
      </div>
      <div className="relative">
        {p.film ? <Film src={p.film} poster={p.image!} label={`Film of the ${p.name} website`} className="aspect-video rounded-img" /> : <Shot project={p} />}
        {p.status && <span className="absolute bottom-3 right-3 rounded-full bg-navy px-3.5 py-1.5 font-mono text-[13px] leading-tight text-lime">{p.status}</span>}
      </div>
      <div className="mt-auto flex flex-wrap items-end justify-between gap-x-6 gap-y-4 px-2 pb-2 pt-5">
        <div>
          <H className="display text-[clamp(38px,4.4vw,60px)]">
            <Link to={`/work/${p.slug}`} className="after:absolute after:inset-0 after:rounded-card focus-visible:shadow-none focus-visible:outline-none focus-visible:after:outline-4 focus-visible:after:outline-offset-4 focus-visible:after:outline-navy">{p.name}</Link>
          </H>
          <p className="mt-1.5 text-[16px] font-medium">{p.tech.join(' · ')}</p>
        </div>
        <MiniLinks p={p} />
      </div>
    </article>
  )
}
