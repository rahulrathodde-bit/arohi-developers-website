import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const ROUTES = ['/', '/about', '/services', '/machinery', '/projects', '/davos', '/contact']

/** Writes sitemap.xml and robots.txt into the build using your site URL. */
function seoFiles(siteUrl) {
  return {
    name: 'arohi-seo-files',
    apply: 'build',
    transformIndexHtml(html) {
      // Social previews (WhatsApp, Facebook) and Google need absolute image URLs.
      const base = siteUrl.replace(/\/$/, '')
      if (!base) return html
      return html
        .replace(/(property="og:image" content=")\//g, `$1${base}/`)
        .replace(/("(?:image|logo)": ")\//g, `$1${base}/`)
        .replace('"areaServed"', `"url": "${base}/",\n        "areaServed"`)
    },
    generateBundle() {
      const base = siteUrl.replace(/\/$/, '')
      const today = new Date().toISOString().slice(0, 10)
      if (base) {
        const urls = ROUTES.map(
          (r) => `  <url><loc>${base}${r}</loc><lastmod>${today}</lastmod><priority>${r === '/' ? '1.0' : '0.8'}</priority></url>`,
        ).join('\n')
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
        })
      }
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n${base ? `Sitemap: ${base}/sitemap.xml\n` : ''}`,
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  // On Vercel, fall back to the project's production domain automatically.
  const siteUrl =
    env.VITE_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '')
  process.env.VITE_SITE_URL = siteUrl
  return {
    plugins: [react(), tailwindcss(), seoFiles(siteUrl)],
    define: { 'import.meta.env.VITE_SITE_URL': JSON.stringify(siteUrl) },
  }
})
