import { Button, Words, usePage } from '../components/ui'

export default function NotFound() {
  usePage('Page not found')
  return (
    <section className="grid-bg grid min-h-svh place-items-center bg-indigo px-5 py-40 text-center text-off">
      <div><Words as="h1" immediate className="h-page" parts={[{ t: 'Page' }, { t: 'not found.', lime: true }]} /><p className="mb-8 mt-5 text-[20px]">This address doesn't exist. The work page has everything I've built.</p><Button to="/work">View My Work</Button></div>
    </section>
  )
}
