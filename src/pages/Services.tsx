import { projects, services, steps } from '../content'
import PageHero from '../components/PageHero'
import { Scene } from '../components/Art'
import { Shape } from '../components/shapes'
import { Cta } from '../components/sections'
import { Label, Rise, SmartLink, Wave, Words, tone, usePage } from '../components/ui'

export default function Services() {
  usePage('Services', 'WordPress development, e-commerce, portals and web apps, motion and WebGL, APIs, speed and security.')
  return (
    <>
      <PageHero label="Services" parts={[{ t: 'What I can', br: true }, { t: 'build for you.', lime: true, br: true }]} />
      <section className="wrap space-y-6 py-16" aria-label="Services">
        {services.map((s, i) => (
          <div key={s.title} className="xl:sticky" style={{ top: `${100 + i * 12}px` }}><Rise>
            <article className={`grid items-center gap-8 rounded-card p-5 md:grid-cols-2 xl:h-[min(500px,calc(100vh-190px))] lg:gap-14 ${tone[s.color]}`}>
              <div className={`aspect-[4/3] overflow-hidden rounded-img xl:aspect-auto xl:h-full xl:min-h-0 ${i % 2 ? 'md:order-2' : ''}`}><Scene name={s.art} photo={s.photo} alt={s.title} /></div>
              <div className="px-2 pb-4 md:px-4 md:py-6">
                <p className="font-mono text-[15px] font-semibold">{String(i + 1).padStart(2, '0')}</p>
                <h2 className="display mt-3 text-[clamp(38px,4.6vw,64px)]">{s.title}</h2>
                <p className="mt-4 max-w-[460px] text-[20px]">{s.text}</p>
                <ul className="mt-6 space-y-2 font-semibold">{s.points.map((p) => <li key={p} className="flex items-center gap-3"><Shape name="star" className="size-4 shrink-0" />{p}</li>)}</ul>
                {s.related.length > 0 && (
                  <p className="mt-6">See it in: {s.related.map((r, k) => {
                    const p = projects.find((x) => x.slug === r)!
                    return <span key={r}>{k > 0 && ', '}<SmartLink to={`/work/${r}`} className="inline-block py-2 font-bold underline underline-offset-4">{p.name}</SmartLink></span>
                  })}</p>
                )}
              </div>
            </article>
          </Rise></div>
        ))}
      </section>
      <section className="wrap sec">
        <Label>Process</Label>
        <Words className="h-sec" parts="How we get there" />
        <ol className="mb-10 mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title}><Rise delay={i * 0.07} className="h-full"><div className={`h-full rounded-card p-7 ${tone[s.color]}`}><p className="display text-[56px]" aria-hidden="true">{i + 1}</p><h3 className="mt-8 text-[30px] font-bold leading-tight tracking-tight">{s.title}</h3><p className="mt-2">{s.text}</p></div></Rise></li>
          ))}
        </ol>
      </section>
      <Wave from="bg-off" to="text-indigo" />
      <Cta />
    </>
  )
}
