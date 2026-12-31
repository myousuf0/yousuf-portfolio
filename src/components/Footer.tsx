import { agency, nav, site } from '../content'
import { Arrow, Shape } from './shapes'
import { Marquee, SmartLink } from './ui'

const link = 'inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline'
function Col({ title, children }: { title: string; children: React.ReactNode }) {
  return <div><h2 className="mb-2 text-[14px] font-bold uppercase tracking-[0.12em] text-navy/75">{title}</h2>{children}</div>
}

export default function Footer() {
  return (
    <footer>
      <div aria-hidden="true">
        <Marquee dur={46} className="bg-lavender py-8 text-indigo">
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className="flex items-center">
              <span className="display text-[clamp(90px,14vw,176px)] leading-none">{site.brand}</span>
              <Shape name={(['asterisk', 'burst', 'flower', 'scallop'] as const)[i]} className="spin mx-[clamp(28px,4vw,60px)] size-[clamp(64px,8.5vw,112px)]" />
            </div>
          ))}
        </Marquee>
      </div>
      <div className="wrap pb-10 pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_2fr]">
          <div>
            <p className="display text-[clamp(64px,8vw,96px)]">{site.brand}</p>
            <p className="mt-5 max-w-[380px] text-[20px]">Full-stack web developer and founder of The HAY Solutions.</p>
            <a href={`mailto:${site.email}`} className="mt-4 inline-block break-all py-1 text-[clamp(24px,2.7vw,36px)] font-bold tracking-tight underline decoration-[3px] underline-offset-4 hover:text-indigo">{site.email}</a>
          </div>
          <div className="grid gap-10 sm:grid-cols-3">
            <Col title="Explore">
              <ul>{[...nav, { label: 'Contact', to: '/contact' }].map((n) => <li key={n.to}><SmartLink to={n.to} className={link}>{n.label}</SmartLink></li>)}</ul>
            </Col>
            <Col title="Social">
              <ul>{([['GitHub', site.github], ['LinkedIn', site.linkedin], ['Instagram', site.instagram]] as const).map(([l, u]) => <li key={l}><SmartLink to={u} className={link}>{l}<Arrow className="size-4" /></SmartLink></li>)}</ul>
            </Col>
            <Col title="Contact">
              <p className="text-[16px]">Personal<br /><a href={site.phone.href} className={`${link} whitespace-nowrap font-semibold`}>{site.phone.label}</a></p>
              <p className="mt-1 text-[16px]">The HAY Solutions<br /><SmartLink to={agency.whatsapp} className={`${link} whitespace-nowrap font-semibold`}>{agency.phone}</SmartLink></p>
              <p className="mt-2 text-[16px]">{site.location}</p>
            </Col>
          </div>
        </div>
        <div className="mt-16 flex flex-col justify-between gap-2 border-t border-navy pt-6 text-[16px] sm:flex-row sm:items-center">
          <p>© 2027 {site.name}. All rights reserved.</p>
          <SmartLink to={agency.url} className="inline-flex min-h-11 items-center underline underline-offset-4">Founder of The HAY Solutions</SmartLink>
        </div>
      </div>
    </footer>
  )
}
