import { readFile, stat } from 'node:fs/promises'
import { createHash } from 'node:crypto'

const pages = [
  { file: 'dist/index.html', language: 'es', canonical: '/' },
  { file: 'dist/en/index.html', language: 'en', canonical: '/en/' },
]

function assert(condition, message) {
  if (!condition) throw new Error(message)
}

const documents = await Promise.all(pages.map(async (page) => {
  const html = await readFile(page.file, 'utf8')
  const rootIsEmpty = html.includes('<div id="root"></div>')
  const titles = [...html.matchAll(/<title(?:\s[^>]*)?>([\s\S]*?)<\/title>/g)]
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)
  const xDefault = html.match(/<link rel="alternate" hreflang="x-default" href="([^"]+)"/i)
  const alternates = [...html.matchAll(/<link rel="alternate" hreflang="(es|en)" href="([^"]+)"/gi)]
  const robotDirectives = [...html.matchAll(/<meta name="robots" content="([^"]+)"/gi)]
  const jsonLd = html.match(/<script type="application\/ld\+json" id="hostal-schema">([\s\S]*?)<\/script>/i)

  assert(html.includes(`<html lang="${page.language}">`), `${page.file} has the wrong document language.`)
  assert(!rootIsEmpty && html.includes('<div id="root"><'), `${page.file} has an empty React root.`)
  assert(html.includes('<header') && html.includes('<main id="contenido"'), `${page.file} is missing the prerendered site header or main content.`)
  assert(titles.length === 1 && titles[0][1].trim(), `${page.file} must contain exactly one non-empty title.`)
  assert(canonical?.[1].endsWith(page.canonical), `${page.file} has the wrong canonical URL.`)
  assert(xDefault?.[1].endsWith('/en/'), `${page.file} must use the English page as x-default.`)
  assert(alternates.length === 2, `${page.file} must contain one alternate URL for each locale.`)
  assert(robotDirectives.length === 1, `${page.file} must contain exactly one robots directive.`)
  assert(Boolean(jsonLd), `${page.file} is missing structured data.`)
  const graph = JSON.parse(jsonLd[1])['@graph']
  const hostel = graph.find((entity) => entity['@type'] === 'Hostel')
  assert(hostel?.numberOfRooms === 8, `${page.file} structured data must include the confirmed room count.`)
  assert(!Object.hasOwn(hostel, 'priceRange') && !Object.hasOwn(hostel, 'checkinTime') && !Object.hasOwn(hostel, 'checkoutTime'), `${page.file} structured data contains unverified terms.`)
  assert(!html.includes('<!-- start:seo -->') && !html.includes('<!-- end:seo -->'), `${page.file} contains unresolved SEO markers.`)

  return { ...page, html, title: titles[0][1], hash: createHash('sha256').update(html).digest('hex') }
}))

assert(documents[0].hash !== documents[1].hash, 'Spanish and English prerendered pages must differ.')
assert(/El Río/.test(documents[0].title), 'Spanish page title is missing the brand name.')
assert(/El Río/.test(documents[1].title), 'English page title is missing the brand name.')
const indexable = process.env.VERCEL_ENV === 'production' || process.env.INDEXABLE_BUILD === 'true'
assert(documents.every((page) => page.html.includes(indexable ? 'name="robots" content="index,follow,max-image-preview:large"' : 'name="robots" content="noindex,nofollow"')), 'Robots directives do not match the build environment.')

const configured = process.env.SITE_URL || process.env.URL || process.env.VERCEL_PROJECT_PRODUCTION_URL
if (configured) {
  const origin = new URL(configured.includes('://') ? configured : `https://${configured}`).origin
  const sitemap = await readFile('dist/sitemap.xml', 'utf8')
  const robots = await readFile('dist/robots.txt', 'utf8')
  assert([...sitemap.matchAll(/<loc>/g)].length === 2, 'Sitemap must contain exactly two localized URLs.')
  assert(sitemap.includes(`<loc>${origin}/</loc>`) && sitemap.includes(`<loc>${origin}/en/</loc>`), 'Sitemap does not list both localized pages.')
  assert(robots.includes(`Sitemap: ${origin}/sitemap.xml`), 'robots.txt does not point to the generated sitemap.')
}

await stat('dist/404.html')
try {
  await stat('dist/imagenes nuevas')
  throw new Error('Original F09 photos must not be included in dist/.')
} catch (error) {
  if (error.code !== 'ENOENT') throw error
}
try {
  await stat('dist/imagenes nuevas 2')
  throw new Error('Original guest photos must not be included in dist/.')
} catch (error) {
  if (error.code !== 'ENOENT') throw error
}
for (const asset of [
  'dist/images/pool/el-rio-pool-01-480.webp',
  'dist/images/pool/el-rio-pool-01-960.webp',
  'dist/images/pool/el-rio-pool-01-1600.webp',
  'dist/images/garden/el-rio-garden-01-480.webp',
  'dist/images/food/el-rio-food-01-480.webp',
  'dist/images/stay/general/el-rio-room-general-01-480.webp',
  'dist/images/life/el-rio-common-area-01-480.webp',
  'dist/images/editorial/el-rio-guest-pool-360.webp',
  'dist/images/editorial/el-rio-guest-pool-720.webp',
  'dist/images/editorial/el-rio-room-detail-360.webp',
]) await stat(asset)
console.log('Build verification passed: Spanish and English HTML, metadata, prerendered content, and static error page are present.')
