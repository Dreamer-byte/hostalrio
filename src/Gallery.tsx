import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { curatedPhotos, type CuratedPhoto } from './hotel'
import { shouldAutoplay } from './carousel'
import { Dialog, Reveal, SlideButtons, SlideCount, useCarousel, useLanguage } from './ui'
import './gallery.css'

const findPhoto = (id: string) => curatedPhotos.find((photo) => photo.id === id && photo.approved)!

const propertyPhoto = findPhoto('el-rio-pool-01')
const guestMoments = [
  findPhoto('el-rio-guest-pool'),
  findPhoto('el-rio-guest-garden'),
  findPhoto('el-rio-guest-food'),
]
const detailPhotos = [
  findPhoto('el-rio-room-general-01'),
  findPhoto('el-rio-garden-01'),
  findPhoto('el-rio-food-01'),
  findPhoto('el-rio-drink'),
  findPhoto('el-rio-room-detail'),
  findPhoto('el-rio-table-tennis'),
  findPhoto('el-rio-garden-walk'),
  findPhoto('el-rio-facade-01'),
]
const galleryPhotos = [propertyPhoto, ...guestMoments, ...detailPhotos]

const captions: Record<string, { es: string; en: string }> = {
  'el-rio-pool-01': { es: 'La piscina', en: 'The pool' },
  'el-rio-guest-pool': { es: 'Junto al agua', en: 'By the water' },
  'el-rio-guest-garden': { es: 'Tiempo en el jardín', en: 'Time in the garden' },
  'el-rio-guest-food': { es: 'Un momento para compartir', en: 'Time together' },
  'el-rio-room-general-01': { es: 'Descansa en El Río', en: 'Stay at El Río' },
  'el-rio-garden-01': { es: 'Un lugar para descansar', en: 'A place to unwind' },
  'el-rio-food-01': { es: 'Comida y bebidas', en: 'Food and drinks' },
  'el-rio-drink': { es: 'Algo fresco', en: 'Something refreshing' },
  'el-rio-room-detail': { es: 'Detalles de la estancia', en: 'A room detail' },
  'el-rio-table-tennis': { es: 'Espacios para compartir', en: 'Shared spaces' },
  'el-rio-garden-walk': { es: 'Entre plantas', en: 'Among the plants' },
  'el-rio-facade-01': { es: 'Llegar a El Río', en: 'Arriving at El Río' },
}

function GalleryImage({ photo, eager = false, sizes = '(min-width: 64rem) 23vw, (min-width: 40rem) 32vw, 45vw' }: { photo: CuratedPhoto; eager?: boolean; sizes?: string }) {
  const language = useLanguage()
  const largest = photo.sources.at(-1)!
  return (
    <img
      src={photo.thumbnailSrc}
      srcSet={photo.sources.map((source) => `${source.src} ${source.width}w`).join(', ')}
      sizes={sizes}
      width={largest.width}
      height={largest.height}
      alt={photo.alt[language]}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}

function GalleryLightbox({ start, close }: { start: number; close: () => void }) {
  const language = useLanguage()
  const slider = useCarousel(galleryPhotos.length, start)
  const photo = galleryPhotos[slider.index]
  const largest = photo.sources.at(-1)!

  return (
    <Dialog className="gallery-dialog" label={language === 'es' ? 'Fotos de El Río' : 'Photos of El Río'} close={close} onKeyDown={slider.handlers.onKeyDown}>
      <figure onTouchStart={slider.handlers.onTouchStart} onTouchEnd={slider.handlers.onTouchEnd}>
        <img key={photo.id} src={largest.src} width={largest.width} height={largest.height} alt={photo.alt[language]} />
        <figcaption aria-live="polite" aria-atomic="true">{photo.alt[language]}</figcaption>
      </figure>
      <div className="gallery-actions">
        <SlideCount {...slider} />
        <SlideButtons slider={slider} />
      </div>
    </Dialog>
  )
}

export function GallerySection() {
  const language = useLanguage()
  const es = language === 'es'
  const section = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [pageVisible, setPageVisible] = useState(true)
  const [paused, setPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const slider = useCarousel(guestMoments.length)
  const current = guestMoments[slider.index]
  const canAutoplay = shouldAutoplay(guestMoments.length, isVisible, pageVisible, paused, reducedMotion)

  useEffect(() => {
    const element = section.current
    if (!element || !('IntersectionObserver' in window)) return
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
    const timer = window.setInterval(() => slider.step(1), 3800)
    return () => window.clearInterval(timer)
  }, [canAutoplay, slider.step])

  function openPhoto(photo: CuratedPhoto) {
    setPaused(true)
    setLightboxIndex(galleryPhotos.findIndex((item) => item.id === photo.id))
  }

  return (
    <section id="galeria" className="gallery-section section-space" aria-labelledby="gallery-title" ref={section} onFocusCapture={() => setPaused(true)}>
      <div className="page-width">
        <Reveal className="gallery-heading">
          <div>
            <p className="eyebrow">{es ? 'El Río en imágenes' : 'El Río in pictures'}</p>
            <h2 id="gallery-title">{es ? <>Conoce el lugar. <em>Vive el momento.</em></> : <>See the place. <em>Feel the moment.</em></>}</h2>
          </div>
          <p>{es
            ? 'Habitaciones, piscina, jardín y comida: descubre los espacios y a quienes disfrutan de ellos.'
            : 'Rooms, pool, garden and food: see the spaces and the people enjoying them.'}</p>
        </Reveal>

        <div className="gallery-story">
          <button className="gallery-story-property" type="button" onClick={() => openPhoto(propertyPhoto)} aria-label={`${es ? 'Ampliar' : 'Enlarge'}: ${propertyPhoto.alt[language]}`}>
            <GalleryImage photo={propertyPhoto} eager sizes="(min-width: 64rem) 60vw, (min-width: 40rem) 55vw, 90vw" />
            <span>{es ? 'El lugar' : 'The place'}</span>
          </button>
          <div className="gallery-story-guests" onKeyDown={slider.handlers.onKeyDown} onTouchStart={slider.handlers.onTouchStart} onTouchEnd={slider.handlers.onTouchEnd} onPointerDown={() => setPaused(true)}>
            <button className="gallery-guest-photo" type="button" onClick={() => openPhoto(current)} aria-label={`${es ? 'Ampliar' : 'Enlarge'}: ${current.alt[language]}`}>
              <GalleryImage key={current.id} photo={current} eager sizes="(min-width: 64rem) 31vw, (min-width: 40rem) 36vw, 90vw" />
            </button>
            <div className="gallery-guest-controls">
              <span aria-live="polite">{captions[current.id][language]}</span>
              <div>
                <SlideCount {...slider} />
                <SlideButtons slider={slider} />
                <button className="gallery-pause" type="button" aria-pressed={paused} onClick={() => setPaused((value) => !value)} aria-label={paused ? (es ? 'Reanudar fotos' : 'Resume photos') : (es ? 'Pausar fotos' : 'Pause photos')}>
                  {paused ? <Play size={17} aria-hidden="true" /> : <Pause size={17} aria-hidden="true" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="gallery-details-heading">
          <h3>{es ? 'Más de El Río' : 'More of El Río'}</h3>
          <p>{es ? 'Una mirada a los espacios y pequeños detalles.' : 'A closer look at the spaces and details.'}</p>
        </div>
        <div className="gallery-grid">
          {detailPhotos.map((photo) => (
            <button className="gallery-tile" key={photo.id} type="button" onClick={() => openPhoto(photo)} aria-label={`${es ? 'Ampliar' : 'Enlarge'}: ${photo.alt[language]}`}>
              <GalleryImage photo={photo} />
              <span>{captions[photo.id][language]}</span>
            </button>
          ))}
        </div>
      </div>
      {lightboxIndex !== null && <GalleryLightbox start={lightboxIndex} close={() => setLightboxIndex(null)} />}
    </section>
  )
}
