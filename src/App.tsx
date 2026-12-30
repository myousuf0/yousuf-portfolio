import { Route, Routes } from 'react-router-dom'
import { motion, useScroll, useSpring } from 'framer-motion'
import PageFrame from './components/PageFrame'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import VisitorTag from './components/VisitorTag'
import Home from './pages/Home'
import Work from './pages/Work'
import ProjectPage from './pages/ProjectPage'
import About from './pages/About'
import Services from './pages/Services'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

export default function App() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 30 })
  return (
    <>
      <button
        className="fixed left-4 top-4 z-[70] -translate-y-24 rounded-full bg-lime px-5 py-3 font-bold text-navy focus:translate-y-0"
        onClick={() => document.getElementById('main')?.focus()}
      >Skip to content</button>
      <motion.div aria-hidden="true" style={{ scaleX }} className="fixed inset-x-0 top-0 z-[55] h-[4px] origin-left bg-lime" />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none focus-visible:shadow-none">
        <PageFrame>{(loc) => (
        <Routes location={loc}>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/:slug" element={<ProjectPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        )}</PageFrame>
      </main>
      <Footer />
      <VisitorTag />
    </>
  )
}
