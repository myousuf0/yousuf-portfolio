import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// `vite build --mode preview` makes a relative-path build that also works
// inside a sandboxed frame. The normal build is the one to deploy.
export default defineConfig(({ mode }) => ({
  plugins: [
    react(), tailwindcss(),
    mode === 'preview' && { name: 'no-preload', transformIndexHtml: { order: 'pre' as const, handler: (h: string) => h.replace(/ *<link rel="preload".*\n/g, '') } },
  ],
  base: mode === 'preview' ? './' : '/',
  build: {
    outDir: mode === 'preview' ? 'dist-preview' : 'dist',
    assetsInlineLimit: (file) => (mode === 'preview' && file.endsWith('.woff2') ? true : undefined),
  },
}))
