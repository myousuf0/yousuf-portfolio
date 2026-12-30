import type { ReactNode } from 'react'
import { Label, Wave, Words, type Part } from './ui'

/** Indigo top of the inner pages. */
export default function PageHero({ label, parts, children, wave = true }: { label: string; parts: Part[] | string; children?: ReactNode; wave?: boolean }) {
  return (
    <>
      <section className="grid-bg relative bg-indigo pb-14 pt-[150px] text-off lg:pb-20 lg:pt-[190px]">
        <div className="ruler absolute inset-x-0 top-[96px] hidden lg:block" aria-hidden="true" />
        <div className="wrap"><Label light>{label}</Label><Words as="h1" immediate className="h-page" parts={parts} />{children}</div>
      </section>
      {wave && <Wave from="bg-indigo" to="text-off" />}
    </>
  )
}
