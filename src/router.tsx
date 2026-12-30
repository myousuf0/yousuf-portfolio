import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { BrowserRouter, Router, createPath, parsePath, type Navigator, type To } from 'react-router-dom'
import { projects } from './content'

/* The normal site uses real URLs (/work/nitrobuilder).
   The preview build runs in a frame where only #name is kept, so pages map to names there. */
const table: [string, string][] = [
  ['/', 'home'], ['/work', 'work'], ['/about', 'about'], ['/services', 'services'], ['/contact', 'contact'], ['/#experience', 'experience'],
  ...projects.map((p): [string, string] => [`/work/${p.slug}`, `project-${p.slug}`]),
]
const toName = (to: To) => {
  const path = typeof to === 'string' ? to : createPath(to)
  return table.find(([p]) => p === path)?.[1] ?? 'home'
}
const read = () => {
  const path = table.find(([, n]) => n === location.hash.slice(1))?.[0] ?? '/'
  return { pathname: '/', search: '', hash: '', state: null, key: path, ...parsePath(path) }
}
function NameRouter({ children }: { children: ReactNode }) {
  const [loc, setLoc] = useState(read)
  useEffect(() => {
    const on = () => setLoc(read())
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])
  const nav = useMemo<Navigator>(() => ({
    createHref: (to) => `#${toName(to)}`,
    push: (to) => { location.hash = toName(to) },
    replace: (to) => location.replace(`#${toName(to)}`),
    go: (n) => history.go(n),
  }), [])
  return <Router location={loc} navigator={nav}>{children}</Router>
}

export const AppRouter = import.meta.env.MODE === 'preview' ? NameRouter : BrowserRouter
