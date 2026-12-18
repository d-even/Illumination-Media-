import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { pages, SITE_URL } from './src/data/seo.js'

const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')

/**
 * After the build, writes dist/<route>/index.html for every page in src/data/seo.js,
 * each with its own title, description, canonical and share preview, so links shared
 * or crawled before JavaScript runs still describe the right page.
 */
function pageMeta() {
  let outDir = 'dist'
  return {
    name: 'page-meta',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    async closeBundle() {
      const template = await readFile(resolve(outDir, 'index.html'), 'utf8')
      for (const [route, { title, description }] of Object.entries(pages)) {
        if (!route.startsWith('/')) continue
        const url = `${SITE_URL}${route}`
        const html = template
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
          .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${esc(description)}$2`)
          .replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${esc(title)}$2`)
          .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${esc(description)}$2`)
          .replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/, `$1${url}$2`)
          .replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/, `$1${url}$2`)
        const file = route === '/' ? resolve(outDir, 'index.html') : resolve(outDir, `.${route}`, 'index.html')
        await mkdir(dirname(file), { recursive: true })
        await writeFile(file, html)
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react(), tailwindcss(), pageMeta()],
})
