// robots.txt aur sitemap.xml apne domain ke hisab se banata hai (npm run build se pehle apne aap chalta hai).
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
let url = process.env.VITE_SITE_URL
if (!url && existsSync('.env')) url = (readFileSync('.env', 'utf8').match(/VITE_SITE_URL=(.+)/) || [])[1]
url = (url || 'https://your-site.netlify.app').trim().replace(/\/$/, '')
const today = new Date().toISOString().slice(0, 10)
writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${url}/sitemap.xml\n`)
writeFileSync('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${url}/</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>1.0</priority></url>\n</urlset>\n`)
console.log('SEO files ready for', url)
