import { siteUrl } from '../data/site.js'

// Páginas públicas. Al agregar una página nueva, súmala aquí.
const paths = [
  '/',
  '/productos/restaurante/',
  '/productos/dental/',
  '/productos/kamira/',
  '/productos/motor-sri/',
  '/casos/restaurante/',
  '/diagnostico.html',
]

// Sin PUBLIC_SITE_URL no hay dominio para armar URLs absolutas: se publica un sitemap vacío pero válido.
export const GET = () => {
  const urls = siteUrl ? paths.map((path) => `  <url><loc>${siteUrl}${path}</loc></url>`).join('\n') : ''
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } })
}
