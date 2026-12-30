import { useRef, useState, type FormEvent, type ReactNode } from 'react'
import { agency, projectTypes, site } from '../content'
import PageHero from '../components/PageHero'
import { BtnInner, Button, Rise, SmartLink, Wave, btnClass, btnColor, usePage } from '../components/ui'

type Values = { name: string; email: string; type: string; message: string }
type Hot = { data?: { form?: Values }; snapshot?: (fn: () => unknown) => void }
const empty: Values = { name: '', email: '', type: '', message: '' }
const hot = (window as { claude?: { hot?: Hot } }).claude?.hot

function check(v: Values) {
  const e: Partial<Values> = {}
  if (!v.name.trim()) e.name = 'Please enter your name.'
  if (!v.email.trim()) e.email = 'Please enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'This email looks incomplete. Example: name@company.com'
  if (!v.type) e.type = 'Please choose a project type.'
  if (v.message.trim().length < 10) e.message = v.message.trim() ? 'Please add a little more detail (at least 10 characters).' : 'Please tell me about your project.'
  return e
}

function Card({ title, sub, white, children }: { title: string; sub: string; white?: boolean; children: ReactNode }) {
  return (
    <div className={`h-full rounded-card p-7 text-navy sm:p-10 ${white ? 'bg-white' : 'bg-lime'}`}>
      <p className="text-[14px] font-bold uppercase tracking-[0.12em]">{sub}</p>
      <h2 className="display mt-3 text-[clamp(40px,4.4vw,60px)]">{title}</h2>
      <dl className="mt-7 space-y-3 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center [&_a]:break-all [&_a]:text-[clamp(20px,1.9vw,25px)] [&_a]:font-bold [&_a]:tracking-tight [&_a]:underline [&_a]:underline-offset-4">{children}</dl>
    </div>
  )
}
const Row = ({ k, children }: { k: string; children: ReactNode }) => <div><dt className="text-[16px]">{k}</dt><dd>{children}</dd></div>

export default function Contact() {
  usePage('Contact', 'Contact Muhammad Yousuf Siddiqui or The HAY Solutions about your website, online store or web app.')
  const [v, setV] = useState<Values>(hot?.data?.form ?? empty)
  const [err, setErr] = useState<Partial<Values>>({})
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')
  const trap = useRef<HTMLInputElement>(null)
  const form = useRef<HTMLFormElement>(null)

  const set = (k: keyof Values, val: string) => {
    const next = { ...v, [k]: val }
    setV(next)
    if (state !== 'sending') setState('idle')
    if (err[k]) setErr({ ...err, [k]: check(next)[k] })
    hot?.snapshot?.(() => ({ form: next }))
  }
  const whatsapp = `${agency.whatsapp}?text=${encodeURIComponent(`Hello, my name is ${v.name.trim()}.\nEmail: ${v.email.trim()}\nProject type: ${v.type}\n\n${v.message.trim()}`)}`
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (state === 'sending') return
    const bad = check(v)
    setErr(bad)
    const first = (Object.keys(empty) as (keyof Values)[]).find((k) => bad[k])
    if (first) { form.current?.querySelector<HTMLElement>(`#f-${first}`)?.focus(); return }
    setState('sending')
    try {
      const res = await fetch(site.formspree, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name: v.name.trim(), email: v.email.trim(), projectType: v.type, message: v.message.trim(), _subject: `New project enquiry from ${v.name.trim()}`, _gotcha: trap.current?.value ?? '' }),
      })
      if (res.ok) {
        setState('sent'); setV(empty)
        hot?.snapshot?.(() => ({}))
        return
      }
      const body = await res.json().catch(() => null) as { errors?: { field?: string }[] } | null
      if (body?.errors?.some((x) => x.field === 'email')) {
        setErr({ email: 'This email address was not accepted. Please check it.' }); setState('idle')
        form.current?.querySelector<HTMLElement>('#f-email')?.focus()
        return
      }
      setState('failed')
    } catch { setState('failed') }
  }
  const box = (k: keyof Values) => ({
    id: `f-${k}`, name: k, value: v[k], required: true, 'aria-invalid': !!err[k], 'aria-describedby': err[k] ? `e-${k}` : undefined,
    onChange: (e: { target: { value: string } }) => set(k, e.target.value),
    className: `mt-2 block w-full min-h-14 rounded-[18px] border-2 bg-white px-5 py-3 text-[18px] text-navy placeholder:text-navy/60 ${err[k] ? 'border-orange' : 'border-navy/50'}`,
  })
  const field = (k: keyof Values, label: string, input: ReactNode, wide = false) => (
    <div className={wide ? 'md:col-span-2' : ''}>
      <label htmlFor={`f-${k}`} className="text-[17px] font-bold">{label}</label>{input}
      {err[k] && <p id={`e-${k}`} className="mt-2 flex items-start gap-2 text-[16px] font-semibold"><span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-orange text-[14px] leading-none" aria-hidden="true">!</span>{err[k]}</p>}
    </div>
  )

  return (
    <div className="bg-indigo">
      <PageHero label="Contact" parts="Let's talk." wave={false}>
        <p className="mt-6 max-w-[560px] text-[20px]">Reach me directly, or write to my agency.</p>
      </PageHero>
      <section className="wrap grid gap-6 md:grid-cols-2" aria-label="Contact details">
        <Rise className="h-full"><Card title="Yousuf" sub="Personal">
          <Row k="Phone"><a href={site.phone.href}>{site.phone.label}</a></Row>
          <Row k="Email"><a href={`mailto:${site.email}`}>{site.email}</a></Row>
          <Row k="GitHub"><SmartLink to={site.github}>github.com/myousuf0</SmartLink></Row>
        </Card></Rise>
        <Rise className="h-full" delay={0.08}><Card title={agency.name} sub="Agency" white>
          <Row k="WhatsApp"><SmartLink to={agency.whatsapp}>{agency.phone}</SmartLink></Row>
          <Row k="Email"><a href={`mailto:${agency.email}`}>{agency.email}</a></Row>
          <Row k="Website"><SmartLink to={agency.url}>{agency.domain}</SmartLink></Row>
        </Card></Rise>
      </section>
      <section className="wrap py-6">
        <Rise>
          <div className="overflow-hidden rounded-card bg-off">
            <form ref={form} onSubmit={submit} noValidate className="grid gap-6 p-6 sm:p-10 md:grid-cols-2 lg:p-14">
              <div className="md:col-span-2"><h2 className="display text-[clamp(40px,4.8vw,68px)]">Tell me about it</h2><p className="mt-3">Fill this in and your message comes straight to my inbox.</p></div>
              <input ref={trap} type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              {field('name', 'Name', <input {...box('name')} autoComplete="name" />)}
              {field('email', 'Email', <input {...box('email')} type="email" autoComplete="email" inputMode="email" />)}
              {field('type', 'Project type', <select {...box('type')}><option value="">Choose one</option>{projectTypes.map((t) => <option key={t}>{t}</option>)}</select>, true)}
              {field('message', 'Message', <textarea {...box('message')} rows={6} />, true)}
              <div className="md:col-span-2" role="status">
                {state === 'sent' && <p className="mb-5 rounded-img bg-lime p-6 text-[20px] font-bold">Thank you, your message has been sent. I'll reply by email.</p>}
                {state === 'failed' && (
                  <div className="mb-5 rounded-img bg-yellow p-6"><p className="mb-4 text-[20px] font-bold">Your message couldn't be sent. Try again, or send the same details on WhatsApp.</p><Button to={whatsapp} variant="navy">Send on WhatsApp</Button></div>
                )}
                <button type="submit" aria-disabled={state === 'sending'} className={`${btnClass} ${btnColor('navy')}`}><BtnInner variant="navy">{state === 'sending' ? 'Sending…' : 'Send Message'}</BtnInner></button>
              </div>
            </form>
          </div>
        </Rise>
      </section>
      <Wave from="bg-indigo" to="text-lavender" />
    </div>
  )
}
