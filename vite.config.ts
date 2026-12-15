import { rmSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The raw Mac screenshots stay in public/prints. The site uses the compressed
// JPEGs, so the published build does not ship the multi-megabyte PNGs.
function omitRawPrints() {
  return {
    name: 'omit-raw-prints',
    apply: 'build' as const,
    closeBundle() {
      rmSync('dist/prints', { recursive: true, force: true })
    },
  }
}

// Relative base so the same build works locally and on GitHub Pages.
export default defineConfig({
  plugins: [react(), omitRawPrints()],
  base: './',
})
