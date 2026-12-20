import { ArrowUpRight } from 'lucide-react'
import { curatedPhotos, hotel, pageLink } from './hotel'
import { Reveal, useLanguage } from './ui'
import type { GalleryFilter } from './Gallery'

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
              ? 'En León, El Río reúne alojamiento privado y compartido, piscina, jardín y comida en un mismo lugar. Después de recorrer la ciudad, vuelve a un espacio para descansar o compartir a tu manera. Explora las habitaciones, conoce los espacios y consulta directamente lo que necesitas antes de planear tu estancia.'
              : 'In León, El Río brings together private and shared accommodation, a pool, garden and food in one place. After exploring the city, return to a setting where you can rest or spend time together at your own pace. Browse the room categories, discover the spaces and contact the hostel directly before planning your stay.'}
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
    { id: 'habitaciones', photoId: 'el-rio-room-general-01', title: es ? 'Alojamiento' : 'Stay', benefit: es ? 'Descansa con comodidad' : 'Rest comfortably' },
    { id: 'piscina', photoId: 'el-rio-pool-01', title: es ? 'Piscina' : 'Pool', benefit: es ? 'Refréscate' : 'Cool off' },
    { id: 'jardin', photoId: 'el-rio-garden-01', title: es ? 'Jardín' : 'Garden', benefit: es ? 'Relájate al aire libre' : 'Unwind outdoors' },
    { id: 'restaurante', photoId: 'el-rio-food-01', title: es ? 'Gastronomía' : 'Food', benefit: es ? 'Disfruta de comida y bebidas' : 'Enjoy food & drinks' },
  ]

  return (
    <nav className="pillars" aria-label={es ? 'Explora El Río' : 'Explore El Río'}>
      <div className="page-width pillars-list">
        {pillars.map((pillar, index) => (
          <a className="pillar-card" key={pillar.id} href={pageLink(language, pillar.id)}>
            <img src={photo(pillar.photoId).thumbnailSrc} alt="" width="480" height="360" loading="lazy" decoding="async" />
            <span className="pillar-copy">
              <span className="pillar-number">0{index + 1}</span>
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

export function PoolGarden({ onSelectCategory }: { onSelectCategory: (filter: GalleryFilter) => void }) {
  const language = useLanguage()
  const es = language === 'es'
  const pool = photo('el-rio-pool-01')
  const garden = photo('el-rio-garden-01')

  return (
    <section id="piscina" className="pool-garden section-space" aria-labelledby="pool-garden-title">
      <div className="page-width">
        <Reveal className="section-heading">
          <p className="eyebrow">{es ? 'Un respiro tropical' : 'A tropical pause'}</p>
          <h2 id="pool-garden-title">{es ? <>Piscina y <em>jardín</em></> : <>Pool and <em>garden</em></>}</h2>
          <p className="description">
            {es ? 'Disfruta de los espacios de El Río a tu propio ritmo.' : 'Enjoy the spaces at El Río at your own pace.'}
          </p>
        </Reveal>
        <div className="pool-garden-images">
          <figure className="pool-image">
            <img src={pool.sources[2].src} width={pool.sources[2].width} height={pool.sources[2].height} alt={pool.alt[language]} loading="lazy" decoding="async" />
            <figcaption>{es ? 'Piscina' : 'Pool'}</figcaption>
          </figure>
          <figure id="jardin" className="garden-image">
            <img src={garden.sources[1].src} width={garden.sources[1].width} height={garden.sources[1].height} alt={garden.alt[language]} loading="lazy" decoding="async" />
            <figcaption>{es ? 'Jardín' : 'Garden'}</figcaption>
          </figure>
        </div>
        <div className="pool-garden-links">
          <a href="#galeria" onClick={() => onSelectCategory('pool')}>{es ? 'Ver fotos de la piscina' : 'View pool photos'} <ArrowUpRight size={17} /></a>
          <a href="#galeria" onClick={() => onSelectCategory('garden')}>{es ? 'Ver fotos del jardín' : 'View garden photos'} <ArrowUpRight size={17} /></a>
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
          <a className="button button-forest" href={hotel.maps} target="_blank" rel="noopener noreferrer">
            {es ? 'Ver ubicación' : 'View location'} <ArrowUpRight size={18} />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
