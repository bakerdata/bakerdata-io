import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync, writeFileSync, mkdirSync } from 'fs'
import { resolve } from 'path'

// GitHub Pages only serves real files. Copy index.html into every route folder
// so /services/…, /work/… and /welcome/… load directly (and return 200, not 404).
function staticRoutes() {
  return {
    name: 'static-routes',
    apply: 'build',
    closeBundle() {
      const out = resolve(__dirname, 'dist')
      const html = readFileSync(resolve(out, 'index.html'))
      const site = JSON.parse(readFileSync(resolve(__dirname, 'src/site.json'), 'utf8'))
      const live = x => x && !x.draft
      const routes = [
        ...site.offers.filter(o => o.sections).map(o => `services/${o.slug}`),
        ...site.offers.filter(o => o.welcome).map(o => `welcome/${o.slug}`),
        ...site.projects.filter(p => live(p) && live(p.caseStudy)).map(p => `work/${p.slug}`),
      ]
      for (const r of routes) {
        mkdirSync(resolve(out, r), { recursive: true })
        writeFileSync(resolve(out, r, 'index.html'), html)
      }
      writeFileSync(resolve(out, '404.html'), html)
    },
  }
}

export default defineConfig({
  plugins: [react(), staticRoutes()],
  base: '/',
})
