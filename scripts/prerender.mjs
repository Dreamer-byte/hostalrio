import { readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import { basename, resolve, sep } from 'node:path'
import { createElement } from 'react'
import { renderToStaticMarkup, renderToString } from 'react-dom/server'
import { createServer } from 'vite'

// Run after Vite so the static pages share the exact client bundle and styles.
const configured = process.env.SITE_URL || process.env.URL || process.env.VERCEL_PROJECT_PRODUCTION_URL
const origin = configured ? new URL(configured.includes('://') ? configured : `https://${configured}`).origin : ''
const indexable = process.env.VERCEL_ENV === 'production' || process.env.INDEXABLE_BUILD === 'true'
const template = await readFile('dist/index.html', 'utf8')
const seoBlock = /<!-- start:seo -->[\s\S]*?<!-- end:seo -->/
if (!seoBlock.test(template) || !template.includes('<div id="root"></div>')) {
  throw new Error('The Vite HTML template is missing its SEO markers or React root.')
}

const server = await createServer({
  server: { middlewareMode: true, hmr: false },
  appType: 'custom',
  optimizeDeps: { noDiscovery: true, include: [] },
})

try {
  const { default: App } = await server.ssrLoadModule('/src/App.tsx')
  const { Seo } = await server.ssrLoadModule('/src/Seo.tsx')
  for (const language of ['es', 'en']) {
    const dir = language === 'es' ? 'dist' : 'dist/en'
    const head = renderToStaticMarkup(createElement(Seo, { language, origin, indexable }))
    const page = renderToString(createElement(App, { language }))
    if (!page.trim()) throw new Error(`The ${language} page rendered no content.`)
    const output = template
      .replace('<html lang="es">', `<html lang="${language}">`)
      .replace(seoBlock, () => head)
      .replace('<div id="root"></div>', () => `<div id="root">${page}</div>`)
    if (output === template || /<!-- start:seo -->|<!-- end:seo -->|<div id="root"><\/div>/.test(output)) {
      throw new Error(`The ${language} page was not fully prerendered.`)
    }
    await mkdir(dir, { recursive: true })
    await writeFile(`${dir}/index.html`, output)
    console.log(`Prerendered ${dir}/index.html`)
  }
} finally {
  await server.close()
}

const distRoot = resolve('dist')
for (const folder of ['imagenes nuevas', 'imagenes nuevas 2']) {
  const sourcePhotoBank = resolve(distRoot, folder)
  if (!sourcePhotoBank.startsWith(`${distRoot}${sep}`) || basename(sourcePhotoBank) !== folder) {
    throw new Error('Refusing to remove a path outside the copied photo bank in dist/.')
  }
  await rm(sourcePhotoBank, { recursive: true, force: true })
  console.log(`Excluded the original ${folder} photo bank from dist.`)
}

if (origin) {
  const pages = [`${origin}/`, `${origin}/en/`]
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>\n`
  await writeFile('dist/sitemap.xml', sitemap)
  const robots = await readFile('public/robots.txt', 'utf8')
  await writeFile('dist/robots.txt', `${robots.trim()}\n\nSitemap: ${origin}/sitemap.xml\n`)
  console.log(`Generated sitemap for ${origin}`)
} else {
  console.log('No SITE_URL: using relative URLs and skipping the domain-specific sitemap.')
}
