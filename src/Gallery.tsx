import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Pause, Play } from 'lucide-react'
import { curatedPhotos, type CuratedPhoto, type PhotoCategory } from './hotel'
import { shouldAutoplay } from './carousel'
import { Dialog, Reveal, SlideButtons, SlideCount, useCarousel, useLanguage } from './ui'
import './gallery.css'

export type GalleryFilter = PhotoCategory | 'all'

const categories: { id: GalleryFilter; es: string; en: string }[] = [
  { id: 'all', es: 'Todas', en: 'All' },
  { id: 'stay', es: 'Alojamiento', en: 'Stay' },
  { id: 'pool', es: 'Piscina', en: 'Pool' },
  { id: 'garden', es: 'Jardín', en: 'Garden' },
  { id: 'food', es: 'Comida', en: 'Food' },
  { id: 'life', es: 'Espacios', en: 'Spaces' },
]

const approvedPhotos = curatedPhotos.filter((photo) => photo.approved)

function Thumbnail({ photo, onOpen }: { photo: CuratedPhoto; onOpen: () => void }) {
  const language = useLanguage()
  const sources = [...photo.sources].sort((a, b) => a.width - b.width)
  const largest = sources[sources.length - 1]

  return (
    <button className="gallery-thumbnail" type="button" onClick={onOpen} aria-label={`${language === 'es' ? 'Ampliar foto' : 'Open photo'}: ${photo.alt[language]}`}>
      <img
        src={photo.thumbnailSrc}
        srcSet={sources.map((source) => `${source.src} ${source.width}w`).join(', ')}
        sizes="(min-width: 64rem) 28vw, (min-width: 40rem) 44vw, 90vw"
        width={largest.width}
        height={largest.height}
        alt={photo.alt[language]}
        loading="lazy"
        decoding="async"
      />
      <span>{photo.alt[language]} <ArrowUpRight size={18} aria-hidden="true" /></span>
    </button>
  )
}

function GalleryLightbox({ photos, start, close }: { photos: CuratedPhoto[]; start: number; close: () => void }) {
  const language = useLanguage()
  const slider = useCarousel(photos.length, start)
  const photo = photos[slider.index]
  if (!photo) return null

  return (
    <Dialog className="gallery-dialog" label={language === 'es' ? 'Galería de El Río' : 'El Río gallery'} close={close} onKeyDown={slider.handlers.onKeyDown}>
      <figure onTouchStart={slider.handlers.onTouchStart} onTouchEnd={slider.handlers.onTouchEnd}>
        <img key={photo.id} src={photo.sources[photo.sources.length - 1].src} alt={photo.alt[language]} />
        <figcaption aria-live="polite" aria-atomic="true">{photo.alt[language]}</figcaption>
      </figure>
      <div className="gallery-actions">
        <SlideCount {...slider} />
        <SlideButtons slider={slider} />
      </div>
    </Dialog>
  )
}

export function GallerySection({ filter, onFilterChange }: {
  filter: GalleryFilter
  onFilterChange: (filter: GalleryFilter) => void
}) {
  const language = useLanguage()
  const es = language === 'es'
  const section = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [pageVisible, setPageVisible] = useState(true)
  const [paused, setPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [visibleCount, setVisibleCount] = useState(4)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const featured = approvedPhotos.filter((photo) => photo.featured).sort((a, b) => a.order - b.order)
  const slider = useCarousel(featured.length)
  const current = featured[slider.index]
  const selected = approvedPhotos.filter((photo) => filter === 'all' || photo.category === filter)
  const canAutoplay = shouldAutoplay(featured.length, isVisible, pageVisible, paused, reducedMotion)

  useEffect(() => {
    const element = section.current
    if (!element) return
    if (!('IntersectionObserver' in window)) {
      setIsVisible(true)
      return
    }
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), { threshold: .25 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const update = () => setPageVisible(document.visibilityState === 'visible')
    update()
    document.addEventListener('visibilitychange', update)
    return () => document.removeEventListener('visibilitychange', update)
  }, [])

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!canAutoplay) return
    const timer = window.setInterval(() => slider.step(1), 4500)
    return () => window.clearInterval(timer)
  }, [canAutoplay, slider.step])

  useEffect(() => setVisibleCount(4), [filter])

  function openPhoto(photo: CuratedPhoto) {
    setPaused(true)
    setLightboxIndex(approvedPhotos.findIndex((item) => item.id === photo.id))
  }

  return (
    <section id="galeria" className="gallery-section section-space" aria-labelledby="gallery-title" ref={section} onFocusCapture={() => setPaused(true)}>
      <div className="page-width">
        <Reveal className="gallery-heading">
          <div>
            <p className="eyebrow">{es ? 'Momentos en El Río' : 'Moments at El Río'}</p>
            <h2 id="gallery-title">{es ? <>Mira a tu <em>alrededor</em></> : <>Look <em>around</em></>}</h2>
          </div>
          {featured.length > 1 && (
            <button className="gallery-pause" type="button" aria-pressed={paused} onClick={() => setPaused((value) => !value)}>
              {paused ? <Play size={17} aria-hidden="true" /> : <Pause size={17} aria-hidden="true" />}
              {paused ? (es ? 'Reanudar' : 'Play') : (es ? 'Pausar' : 'Pause')}
            </button>
          )}
        </Reveal>

        {current && (
          <div className="gallery-feature" onKeyDown={slider.handlers.onKeyDown} onTouchStart={slider.handlers.onTouchStart} onTouchEnd={slider.handlers.onTouchEnd} onPointerDown={() => setPaused(true)}>
            <button className="gallery-feature-image" type="button" onClick={() => openPhoto(current)} aria-label={`${es ? 'Abrir foto' : 'Open photo'}: ${current.alt[language]}`}>
              <img src={current.sources[current.sources.length - 1].src} width={current.sources.at(-1)?.width} height={current.sources.at(-1)?.height} alt={current.alt[language]} loading="lazy" decoding="async" />
            </button>
            <div className="gallery-feature-caption">
              <p>{current.alt[language]}</p>
              <div><SlideCount {...slider} /><SlideButtons slider={slider} /></div>
            </div>
          </div>
        )}

        <div className="gallery-filter" role="group" aria-label={es ? 'Filtrar fotos' : 'Filter photos'}>
          {categories.map((category) => (
            <button key={category.id} type="button" aria-pressed={filter === category.id} onClick={() => { setPaused(true); onFilterChange(category.id) }}>
              {category[language]}
            </button>
          ))}
        </div>
        {selected.length > 0 ? (
          <div className="gallery-grid">
            {selected.slice(0, visibleCount).map((photo) => <Thumbnail key={photo.id} photo={photo} onOpen={() => openPhoto(photo)} />)}
          </div>
        ) : (
          <p className="gallery-empty">{es ? 'Estamos preparando más fotos para esta categoría.' : 'More photos for this category are being prepared.'}</p>
        )}
        {selected.length > visibleCount && (
          <button className="button button-outline gallery-more" type="button" onClick={() => setVisibleCount((count) => count + 4)}>
            {es ? 'Ver más fotos' : 'Load more photos'}
          </button>
        )}
      </div>
      {lightboxIndex !== null && approvedPhotos[lightboxIndex] && <GalleryLightbox photos={approvedPhotos} start={lightboxIndex} close={() => setLightboxIndex(null)} />}
    </section>
  )
}
