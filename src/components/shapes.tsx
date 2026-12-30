import type { ReactNode, SVGProps } from 'react'

type P = SVGProps<SVGSVGElement>
const f = (n: number) => n.toFixed(2)

function polar(fn: (a: number) => number, steps: number) {
  let d = ''
  for (let i = 0; i < steps; i++) {
    const a = (i / steps) * Math.PI * 2 - Math.PI / 2
    const r = fn(a)
    d += `${i ? 'L' : 'M'}${f(50 + r * Math.cos(a))} ${f(50 + r * Math.sin(a))}`
  }
  return d + 'Z'
}
function burst(points: number, outer: number, inner: number) {
  let i = 0
  return polar(() => (i++ % 2 ? inner : outer), points * 2)
}

export const paths = {
  burst: burst(16, 48, 37),
  scallop: polar((a) => 43 + 5 * Math.cos(10 * a), 160),
  blob: polar((a) => 44 + 2.5 * Math.cos(2 * a + 0.6) + 1.8 * Math.sin(3 * a), 120),
  star: 'M50 2C54 34 66 46 98 50C66 54 54 66 50 98C46 66 34 54 2 50C34 46 46 34 50 2Z',
  cross: 'M35 6h30v29h29v30H65v29H35V65H6V35h29Z',
}

export function Shape({ name, ...p }: P & { name: keyof typeof paths | 'asterisk' | 'flower' }) {
  return (
    <svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true" {...p}>
      {name === 'asterisk' ? (
        Array.from({ length: 5 }, (_, i) => <rect key={i} x="42" y="3" width="16" height="94" rx="8" transform={`rotate(${i * 36} 50 50)`} />)
      ) : name === 'flower' ? (
        <>
          {[[31, 31], [69, 31], [31, 69], [69, 69]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="27" />)}
          <rect x="35" y="35" width="30" height="30" />
        </>
      ) : (
        <path d={paths[name]} strokeLinejoin="round" />
      )}
    </svg>
  )
}

/** Shape with text on top, used for the hero and portrait stickers. */
export function Sticker({ shape, className = '', textClass = '', rotate = 0, children }: { shape: 'burst' | 'scallop' | 'blob' | 'circle'; className?: string; textClass?: string; rotate?: number; children: ReactNode }) {
  return (
    <div className={`float ${className}`}>
      <div className="relative grid size-full place-items-center" style={{ transform: `rotate(${rotate}deg)` }}>
        {shape === 'circle' ? <span className="absolute inset-0 rounded-full bg-current" /> : <Shape name={shape} className="absolute inset-0 size-full" />}
        <span className={`relative text-center font-bold leading-[1.1] text-navy ${textClass}`}>{children}</span>
      </div>
    </div>
  )
}

export function Arrow(p: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
      <path d="M7 17 17 7M8.5 7H17v8.5" />
    </svg>
  )
}

const icons = {
  cursor: <path d="M18 16 84 40 57 54 76 74 68 82 48 62 36 86Z" strokeLinejoin="round" stroke="currentColor" strokeWidth="6" />,
  code: <path d="M32 26 10 50l22 24M68 26l22 24-22 24M58 16 42 84" fill="none" stroke="currentColor" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />,
  bars: <path d="M12 60h20v26H12zM40 38h20v48H40zM68 14h20v72H68z" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />,
  bag: <><path d="M18 34h64l6 52a5 5 0 0 1-5 6H17a5 5 0 0 1-5-6z" /><path d="M34 42V26a16 16 0 0 1 32 0v16" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" /></>,
  bolt: <path d="M60 8 20 56h24l-6 36 42-50H55z" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" />,
}
export function Icon({ name, ...p }: P & { name: keyof typeof icons }) {
  return <svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true" {...p}>{icons[name]}</svg>
}
