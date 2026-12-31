import { useEffect, useRef, useState, type ReactNode } from 'react'
import { asset } from './ui'
import { Unveil } from './motion'
import type { Project, Service } from '../content'

const C = { n: '#16143A', l: '#C0FF0B', i: '#5546FF', d: '#4233DD', o: '#F4F2FF', v: '#C9C3FF', p: '#FF7AC8', r: '#FF5A3C', s: '#80E3FF', y: '#FFD426' }
const Svg = ({ label, children, vb = '0 0 1600 900' }: { label: string; children: ReactNode; vb?: string }) => (
  <svg viewBox={vb} className="block size-full" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>{children}</svg>
)

function Pipeline() {
  const cols = [[C.s, 4], [C.y, 3], [C.p, 2], [C.l, 3]] as const
  return (
    <Svg label="Illustration of a sales pipeline with four columns of lead cards">
      <rect width="1600" height="900" fill={C.n} />
      {cols.map(([c, n], i) => {
        const x = 90 + i * 365
        return (
          <g key={i}>
            <rect x={x} y="90" width="325" height="900" rx="32" fill="#2A2760" />
            <rect x={x + 28} y="122" width="150" height="26" rx="13" fill={c} />
            <circle cx={x + 284} cy="135" r="15" fill={c} />
            {Array.from({ length: n }, (_, k) => (
              <g key={k} transform={`translate(${x + 24} ${182 + k * 176})`}>
                <rect width="277" height="152" rx="22" fill={i === 3 && k === 0 ? C.l : C.o} />
                <circle cx="44" cy="46" r="20" fill={i === 3 && k === 0 ? C.n : c} />
                <rect x="78" y="36" width={150 - ((k * 37 + i * 20) % 60)} height="18" rx="9" fill={C.n} />
                <rect x="24" y="88" width="228" height="12" rx="6" fill={i === 3 && k === 0 ? C.n : C.v} />
                <rect x="24" y="114" width={120 + ((k * 40 + i * 25) % 80)} height="12" rx="6" fill={i === 3 && k === 0 ? C.n : C.v} />
              </g>
            ))}
          </g>
        )
      })}
    </Svg>
  )
}
function Calendar() {
  const mark: Record<number, string> = { 3: C.l, 8: C.p, 9: C.p, 10: C.p, 15: C.s, 19: C.y, 24: C.l, 26: C.r }
  return (
    <Svg label="Illustration of a leave and attendance calendar">
      <rect width="1600" height="900" fill={C.i} />
      <rect x="190" y="110" width="1220" height="860" rx="44" fill={C.o} />
      <path d="M190 154a44 44 0 0 1 44-44h1132a44 44 0 0 1 44 44v86H190z" fill={C.n} />
      {[420, 1180].map((x) => <rect key={x} x={x - 14} y="70" width="28" height="84" rx="14" fill={C.l} />)}
      <rect x="240" y="166" width="130" height="24" rx="12" fill={C.o} />
      {Array.from({ length: 28 }, (_, i) => {
        const x = 240 + (i % 7) * 162, y = 284 + Math.floor(i / 7) * 152, c = mark[i]
        return (
          <g key={i}>
            <rect x={x} y={y} width="148" height="136" rx="22" fill={c ?? '#fff'} />
            <rect x={x + 20} y={y + 22} width="34" height="14" rx="7" fill={C.n} opacity={c ? 1 : 0.35} />
            {c === C.l && <path d={`m${x + 50} ${y + 84} 20 20 34-38`} fill="none" stroke={C.n} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />}
          </g>
        )
      })}
    </Svg>
  )
}

/** Project picture in a 16:9 frame, aligned to the top. */
export function Shot({ project, eager = false, sizes = '(min-width:768px) 600px, 92vw', className = '' }: { project: Project; eager?: boolean; sizes?: string; className?: string }) {
  // The whole page loads when the mouse reaches the card, then scrolls by
  const box = useRef<HTMLDivElement>(null)
  const [full, setFull] = useState(false)
  useEffect(() => {
    const card = box.current?.closest('.group\\/card')
    if (!card || !project.tall || !matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) return
    const on = () => setFull(true)
    card.addEventListener('pointerenter', on, { once: true })
    return () => card.removeEventListener('pointerenter', on)
  }, [project.tall])
  return (
    <Unveil className={`relative aspect-video overflow-hidden rounded-img bg-navy ${className}`}>
      <div className={`size-full transition-transform duration-700 ease-soft ${project.tall ? '' : 'group-hover/card:scale-[1.04]'}`} style={{ containerType: 'size' }} ref={box}>
        {project.image ? (
          <img
            src={asset(`images/${project.image}.webp`)} srcSet={`${asset(`images/${project.image}-720.webp`)} 720w, ${asset(`images/${project.image}.webp`)} 1373w`}
            sizes={sizes} width={1373} height={772} loading={eager ? 'eager' : 'lazy'} decoding="async"
            alt={`Screenshot of the ${project.name} website`} className="size-full object-cover object-top"
          />
        ) : project.cover === 'pipeline' ? <Pipeline /> : <Calendar />}
        {full && <img src={asset(`images/${project.image}-tall.webp`)} alt="" draggable={false} className="page-run absolute inset-x-0 top-0 h-auto w-full" />}
      </div>
    </Unveil>
  )
}

const code = [[0, 160, C.p], [1, 260, C.s], [2, 340, C.l], [2, 200, C.o], [3, 280, C.y], [2, 120, C.o], [1, 180, C.s], [0, 90, C.p]] as const
const scenes: Record<Service['art'], () => ReactNode> = {
  code: () => (
    <Svg vb="0 0 800 600" label="Illustration of a code editor">
      <rect width="800" height="600" fill={C.i} /><rect x="90" y="80" width="760" height="600" rx="32" fill={C.n} />
      {[C.r, C.y, C.l].map((c, i) => <circle key={c} cx={134 + i * 34} cy="122" r="10" fill={c} />)}
      {code.map(([ind, w, c], i) => <g key={i}><rect x="134" y={180 + i * 46} width="16" height="12" rx="6" fill="#4A4780" /><rect x={182 + ind * 44} y={176 + i * 46} width={w} height="20" rx="10" fill={c} /></g>)}
      <rect x="560" y="360" width="190" height="190" rx="44" fill={C.l} transform="rotate(8 655 455)" />
      <path d="m630 415-38 40 38 40M684 415l38 40-38 40" fill="none" stroke={C.n} strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" transform="rotate(8 655 455)" />
    </Svg>
  ),
  shop: () => (
    <Svg vb="0 0 800 600" label="Illustration of a shopping bag and a parcel">
      <rect width="800" height="600" fill={C.n} /><circle cx="400" cy="640" r="330" fill={C.i} />
      <path d="M150 230h270l26 290a22 22 0 0 1-22 24H146a22 22 0 0 1-22-24z" fill={C.p} />
      <path d="M215 270v-60a70 70 0 0 1 140 0v60" fill="none" stroke={C.o} strokeWidth="20" strokeLinecap="round" />
      <path d="M230 360a56 56 0 0 0 110 0" fill="none" stroke={C.n} strokeWidth="16" strokeLinecap="round" />
      <rect x="430" y="330" width="250" height="214" rx="18" fill={C.y} /><rect x="530" y="330" width="50" height="214" fill={C.r} />
      <rect x="458" y="488" width="50" height="30" rx="6" fill={C.n} />
      <g transform="rotate(-12 600 200)"><rect x="500" y="140" width="210" height="110" rx="55" fill={C.l} /><path d="m566 196 26 26 48-54" fill="none" stroke={C.n} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" /></g>
    </Svg>
  ),
  dashboard: () => (
    <Svg vb="0 0 800 600" label="Illustration of a dashboard with charts">
      <rect width="800" height="600" fill={C.v} /><rect x="70" y="80" width="760" height="600" rx="32" fill={C.o} />
      <path d="M102 80h78v520H70V112a32 32 0 0 1 32-32z" fill={C.n} />
      {[C.l, C.o, C.o, C.o].map((c, i) => <rect key={i} x="106" y={130 + i * 62} width="38" height="38" rx="12" fill={c} opacity={i ? 0.4 : 1} />)}
      {[C.p, C.y, C.s].map((c, i) => <g key={c}><rect x={216 + i * 190} y="120" width="170" height="110" rx="22" fill={c} /><rect x={238 + i * 190} y="146" width="60" height="14" rx="7" fill={C.n} /><rect x={238 + i * 190} y="176" width="110" height="28" rx="14" fill={C.n} /></g>)}
      <rect x="216" y="256" width="360" height="300" rx="22" fill={C.i} />
      {[110, 160, 90, 200, 240].map((h, i) => <rect key={i} x={246 + i * 62} y={530 - h} width="42" height={h} rx="12" fill={i === 4 ? C.l : C.o} />)}
      <circle cx="690" cy="400" r="66" fill="none" stroke={C.v} strokeWidth="34" /><circle cx="690" cy="400" r="66" fill="none" stroke={C.r} strokeWidth="34" pathLength="100" strokeDasharray="64 100" transform="rotate(-90 690 400)" />
    </Svg>
  ),
  shapes: () => (
    <Svg vb="0 0 800 600" label="Illustration of three-dimensional shapes">
      <rect width="800" height="600" fill={C.d} /><ellipse cx="400" cy="500" rx="340" ry="60" fill={C.n} />
      <path d="M260 170 400 100l140 70v170l-140 74-140-74z" fill={C.l} /><path d="m260 170 140 72v172l-140-74z" fill={C.s} /><path d="M540 170 400 242v172l140-74z" fill={C.p} />
      <circle cx="600" cy="420" r="86" fill={C.r} /><path d="M514 420a86 30 0 0 0 172 0" fill="none" stroke={C.n} strokeWidth="8" />
      <path d="M196 330 290 500H102z" fill={C.y} /><path d="M196 330 290 500h-70z" fill={C.o} />
      <ellipse cx="400" cy="250" rx="330" ry="90" fill="none" stroke={C.o} strokeWidth="5" strokeDasharray="2 16" strokeLinecap="round" transform="rotate(-14 400 250)" />
    </Svg>
  ),
  server: () => (
    <Svg vb="0 0 800 600" label="Illustration of servers joined by cables">
      <rect width="800" height="600" fill={C.n} />
      <path d="M340 170C480 170 440 120 580 120M340 300h240M340 430c140 0 100 60 240 60" fill="none" stroke={C.l} strokeWidth="12" strokeLinecap="round" />
      {[110, 240, 370].map((y, i) => <g key={y}><rect x="90" y={y} width="260" height="112" rx="24" fill={C.i} /><circle cx="136" cy={y + 56} r="15" fill={[C.l, C.y, C.p][i]} />{[0, 1, 2, 3].map((k) => <rect key={k} x={180 + k * 34} y={y + 34} width="16" height="44" rx="8" fill={C.d} />)}</g>)}
      <circle cx="640" cy="120" r="66" fill={C.r} /><rect x="604" y="98" width="72" height="46" rx="10" fill={C.o} /><rect x="604" y="108" width="72" height="10" fill={C.n} />
      <rect x="574" y="234" width="132" height="132" rx="36" fill={C.s} /><path d="m626 276-24 24 24 24M654 276l24 24-24 24" fill="none" stroke={C.n} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="640" cy="490" r="66" fill={C.y} /><path d="M610 476h60M610 500h38" stroke={C.n} strokeWidth="13" strokeLinecap="round" />
    </Svg>
  ),
  speed: () => (
    <Svg vb="0 0 800 600" label="Illustration of a speed gauge and a shield">
      <rect width="800" height="600" fill={C.i} />
      <path d="M130 440a230 230 0 0 1 460 0" fill="none" stroke={C.n} strokeWidth="62" strokeLinecap="round" /><path d="M130 440a230 230 0 0 1 392-164" fill="none" stroke={C.l} strokeWidth="62" strokeLinecap="round" />
      <path d="m346 428 116-138 -82 158z" fill={C.o} stroke={C.o} strokeWidth="12" strokeLinejoin="round" /><circle cx="360" cy="440" r="34" fill={C.o} />
      <path d="M610 330c32 0 60-14 78-32 18 18 46 32 78 32v84c0 66-44 104-78 120-34-16-78-54-78-120z" fill={C.y} stroke={C.n} strokeWidth="10" strokeLinejoin="round" /><path d="m654 418 26 26 44-50" fill="none" stroke={C.n} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ),
}
export function Scene({ name, photo, alt = '' }: { name: keyof typeof scenes; photo?: string; alt?: string }) {
  return photo ? <img src={asset(photo)} alt={alt} loading="lazy" className="size-full object-cover" /> : <>{scenes[name]()}</>
}
