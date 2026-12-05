import { siteUrl } from '../data/site.js'

export const GET = () =>
  new Response(['User-agent: *', 'Allow: /', siteUrl ? `Sitemap: ${siteUrl}/sitemap.xml` : '# Sitemap: define PUBLIC_SITE_URL en el build para publicarlo', ''].join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
