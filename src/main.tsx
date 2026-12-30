import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'framer-motion'
import App from './App'
import { AppRouter } from './router'
import './index.css'

// Wait briefly for the two main fonts so the headline doesn't jump when they arrive.
const fonts = Promise.all([document.fonts.load('400 20px Anton'), document.fonts.load('400 20px "Bricolage Grotesque"')]).catch(() => {})
await Promise.race([fonts, new Promise((r) => setTimeout(r, 900))])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <AppRouter><App /></AppRouter>
    </MotionConfig>
  </StrictMode>,
)
