import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { Seo } from './Seo'
import { languageFromPath } from './booking'

const root = document.getElementById('root')!
const language = languageFromPath(window.location.pathname)
const page = <App language={language} />

if (root.hasChildNodes() && document.documentElement.lang === language) {
  // Resolve origin-relative metadata in previews built before a domain is assigned.
  document.querySelectorAll<HTMLLinkElement>('link[rel="canonical"][href^="/"], link[rel="alternate"][href^="/"]').forEach((link) => {
    link.href = new URL(link.href, window.location.origin).href
  })
  document.querySelectorAll<HTMLMetaElement>('meta[content^="/"]').forEach((meta) => {
    meta.content = new URL(meta.content, window.location.origin).href
  })
  hydrateRoot(root, <StrictMode>{page}</StrictMode>)
} else {
  document.documentElement.lang = language
  // A static host can serve the Spanish fallback for a request to /en without the slash.
  document.head.querySelectorAll([
    'title', 'meta[name="description"]', 'meta[name="robots"]', 'meta[property^="og:"]', 'meta[name^="twitter:"]',
    'link[rel="canonical"]', 'link[rel="alternate"][hreflang]', '#hostal-schema',
  ].join(',')).forEach((element) => element.remove())
  createRoot(root).render(
    <StrictMode>
      <Seo language={language} origin={window.location.origin} />
      {page}
    </StrictMode>,
  )
}
