import { ArrowUpRight } from 'lucide-react'
import { curatedPhotos, pageLink } from './hotel'
import { Reveal, SlideButtons, SlideCount, useCarousel, useLanguage } from './ui'

const photo = (id: string) => curatedPhotos.find((item) => item.id === id)!

export function Discover() {
  const language = useLanguage()
  const es = language === 'es'
  const garden = photo('el-rio-garden-01')

  return (
    <section id="experiencia" className="discover section-space">
      <div className="page-width discover-layout">
        <Reveal className="discover-copy">
          <p className="eyebrow">{es ? 'Conoce El Río' : 'Discover El Río'}</p>
          <h2>{es ? <>Un lugar para <em>respirar</em></> : <>Room to <em>slow down</em></>}</h2>
          <p className="description">
            {es
              ? 'Después de recorrer León, vuelve a un lugar donde puedes descansar, nadar o compartir una comida. Conoce los espacios y elige cómo vivir tu estancia.'
              : 'After exploring León, come back to a place to rest, swim or share a meal. See the spaces and make your stay your own.'}
          </p>
          <a className="text-link" href={pageLink(language, 'habitaciones')}>
            {es ? 'Conoce las habitaciones' : 'Explore the rooms'} <ArrowUpRight size={18} />
          </a>
        </Reveal>
        <Reveal className="discover-image" delay={100}>
          <img src={garden.sources[1].src} width={garden.sources[1].width} height={garden.sources[1].height} alt={garden.alt[language]} loading="lazy" decoding="async" />
        </Reveal>
      </div>
    </section>
  )
}

export function Pillars() {
  const language = useLanguage()
  const es = language === 'es'
  const pillars = [
    { id: 'habitaciones', title: es ? 'Alojamiento' : 'Stay', benefit: es ? 'Descansa con comodidad' : 'Rest comfortably' },
    { id: 'piscina', title: es ? 'Piscina' : 'Pool', benefit: es ? 'Refréscate' : 'Cool off' },
    { id: 'jardin', title: es ? 'Jardín' : 'Garden', benefit: es ? 'Relájate al aire libre' : 'Unwind outdoors' },
    { id: 'restaurante', title: es ? 'Comida' : 'Food', benefit: es ? 'Comida y bebidas' : 'Food and drinks' },
  ]

  return (
    <nav className="pillars" aria-label={es ? 'Explora El Río' : 'Explore El Río'}>
      <div className="page-width pillars-list">
        {pillars.map((pillar) => (
          <a className="pillar-card" key={pillar.id} href={pageLink(language, pillar.id)}>
            <span className="pillar-copy">
              <span className="pillar-title">{pillar.title}</span>
              <span className="pillar-benefit">{pillar.benefit}</span>
            </span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        ))}
      </div>
    </nav>
  )
}

const poolGardenScenes = [
  { photoId: 'el-rio-pool-01', es: 'La piscina', en: 'The pool' },
  { photoId: 'el-rio-guest-pool', es: 'Momentos junto al agua', en: 'Time by the water' },
  { photoId: 'el-rio-garden-01', es: 'El jardín', en: 'The garden' },
  { photoId: 'el-rio-guest-garden', es: 'Un respiro entre plantas', en: 'A pause among the plants' },
]

export function PoolGarden() {
  const language = useLanguage()
  const es = language === 'es'
  const slider = useCarousel(poolGardenScenes.length)
  const current = poolGardenScenes[slider.index]
  const next = poolGardenScenes[(slider.index + 1) % poolGardenScenes.length]
  const currentPhoto = photo(current.photoId)
  const nextPhoto = photo(next.photoId)
  const currentSource = currentPhoto.sources.at(-1)!
  const nextSource = nextPhoto.sources.at(-1)!

  return (
    <section id="piscina" className="pool-garden section-space" aria-labelledby="pool-garden-title">
      <span id="jardin" className="section-anchor" aria-hidden="true" />
      <div className="page-width">
        <Reveal className="section-heading">
          <p className="eyebrow">{es ? 'Un respiro tropical' : 'A tropical pause'}</p>
          <h2 id="pool-garden-title">{es ? <>Piscina y <em>jardín</em></> : <>Pool and <em>garden</em></>}</h2>
          <p className="description">
            {es ? 'Un espacio para refrescarte, sentarte a la sombra y seguir el día a tu ritmo.' : 'Cool off, sit in the shade and enjoy the day at your own pace.'}
          </p>
        </Reveal>
        <div className="pool-garden-gallery" onKeyDown={slider.handlers.onKeyDown} onTouchStart={slider.handlers.onTouchStart} onTouchEnd={slider.handlers.onTouchEnd}>
          <figure className={`pool-garden-active ${currentSource.height > currentSource.width ? 'is-portrait' : ''}`}>
            <img key={current.photoId} src={currentSource.src} srcSet={currentPhoto.sources.map((source) => `${source.src} ${source.width}w`).join(', ')} sizes="(min-width: 64rem) 70vw, 88vw" width={currentSource.width} height={currentSource.height} alt={currentPhoto.alt[language]} loading="lazy" decoding="async" />
            <figcaption>{current[language]}</figcaption>
          </figure>
          <button className="pool-garden-next" type="button" onClick={() => slider.step(1)} aria-label={`${es ? 'Siguiente foto' : 'Next photo'}: ${next[language]}`}>
            <img key={next.photoId} src={nextSource.src} srcSet={nextPhoto.sources.map((source) => `${source.src} ${source.width}w`).join(', ')} sizes="(min-width: 64rem) 25vw, 55vw" width={nextSource.width} height={nextSource.height} alt="" loading="lazy" decoding="async" />
            <span>{next[language]}</span>
          </button>
        </div>
        <div className="pool-garden-controls">
          <SlideCount {...slider} />
          <SlideButtons slider={slider} />
        </div>
      </div>
    </section>
  )
}

export function ExploreLeon() {
  const language = useLanguage()
  const es = language === 'es'

  return (
    <section id="explorar-leon" className="explore-leon section-space" aria-labelledby="explore-leon-title">
      <div className="page-width explore-leon-inner">
        <Reveal>
          <p className="eyebrow">{es ? 'León, Nicaragua' : 'León, Nicaragua'}</p>
          <h2 id="explore-leon-title">{es ? <>Explora la ciudad <em>a tu ritmo</em></> : <>Explore the city <em>at your own pace</em></>}</h2>
          <p className="description">
            {es
              ? 'León combina patrimonio y aventura. Puedes conocer la Catedral de León, declarada Patrimonio Mundial, explorar las Ruinas de León Viejo o investigar opciones para visitar el volcán Cerro Negro. El Río está en el barrio El Calvario; consulta cada actividad y cómo llegar antes de salir.'
              : 'León brings together heritage and adventure. You can visit León Cathedral, a World Heritage site, explore the ruins of Old León or look into visiting Cerro Negro volcano. El Río is in the El Calvario neighborhood; check each activity and how to get there before setting out.'}
          </p>
          <div className="leon-links" aria-label={es ? 'Ideas para conocer León' : 'Ideas for exploring León'}>
            <a href="https://whc.unesco.org/es/list/1236" target="_blank" rel="noopener noreferrer">
              {es ? 'Catedral de León' : 'León Cathedral'} <ArrowUpRight size={17} />
            </a>
            <a href="https://www.intur.gob.ni/2014/08/29/campana-nicaragua-mia-ofrece-en-leon-una-variedad-de-sitios-turisticos-para-descubrir/" target="_blank" rel="noopener noreferrer">
              {es ? 'Ruinas de León Viejo' : 'Ruins of Old León'} <ArrowUpRight size={17} />
            </a>
            <a href="https://www.intur.gob.ni/2019/06/14/leon-de-los-mejores-lugares-para-aventura-fotografias/" target="_blank" rel="noopener noreferrer">
              {es ? 'Volcán Cerro Negro' : 'Cerro Negro volcano'} <ArrowUpRight size={17} />
            </a>
          </div>
          <a className="button button-forest" href={pageLink(language, 'ubicacion')}>
            {es ? 'Ver ubicación' : 'View location'} <ArrowUpRight size={18} />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
