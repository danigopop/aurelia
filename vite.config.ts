import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `npm run build` makes the installable PWA in dist/.
// `npm run build:single` makes one self-contained HTML file (dist-single/) for quick previews.
export default defineConfig(({ mode }) => ({
  base: './',
  worker: { format: 'es' },
  plugins: mode === 'single' ? [react(), viteSingleFile()] : [react()],
  define: {
    __BUILD__: JSON.stringify(new Date().toLocaleString('en-GB', { timeZone: 'Europe/London', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })),
    ...(mode === 'single' ? { 'import.meta.env.VITE_SINGLEFILE': '"1"' } : {})
  },
  build: mode === 'single' ? { outDir: 'dist-single', copyPublicDir: false } : {}
}))
