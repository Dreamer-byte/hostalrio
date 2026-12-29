import { useState } from 'react'
import { ArrowUpRight, Camera, Leaf, Plus, UsersRound, Utensils, Waves } from 'lucide-react'
import { hotel, photos, questions, rooms, type Photo, type Room } from './hotel'
import { Dialog, Reveal, useLanguage } from './ui'

function Thumbnail({ photo }: { photo: Photo }) {
  const lang = useLanguage()
  const sizes = photo === 'piscina'
    ? '(min-width: 1680px) 664px, (min-width: 768px) 43vw, 88vw'
    : '(min-width: 1680px) 480px, (min-width: 768px) 31vw, (min-width: 544px) 43vw, 90vw'
  const path = `/images/${photo}`
  return (
    <picture className="block size-full">
      <source type="image/avif" srcSet={`${path}-480.avif 480w, ${path}-800.avif 800w`} sizes={sizes} />
      <img
        src={`${path}.webp`}
        srcSet={`${path}-480.webp 480w, ${path}-800.webp 800w`}
        sizes={sizes}
        className={`photo-${photo}`}
        alt={photos[photo][lang]}
        loading="lazy"
        decoding="async"
      />
    </picture>
  )
}

export function Rooms({ reserve }: {
  reserve: (room: Room) => void
}) {
  const lang = useLanguage()
  const es = lang === 'es'
  const [openRoom, setOpenRoom] = useState<Room | null>(null)

  return (
    <section id="habitaciones" className="page-width section-space" aria-labelledby="rooms-title">
      <Reveal className="section-heading flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow">{es ? 'Tu estancia' : 'Your stay'}</p>
          <h2 id="rooms-title">{es ? 'Nuestras' : 'Our'} <em>{es ? 'habitaciones' : 'rooms'}</em></h2>
        </div>
        <p className="room-count">{rooms.length} {es ? `categorías · ${hotel.roomCount} habitaciones en total` : `room types · ${hotel.roomCount} rooms in total`}</p>
      </Reveal>
      <div className="room-grid grid gap-x-6 gap-y-10 md:grid-cols-3 lg:gap-x-8">
        {rooms.map((room, index) => (
          <Reveal key={room.id} delay={index * 80}>
              <article className="room">
              <div className="room-image">
                <button className="room-image-button" type="button" onClick={() => setOpenRoom(room)} aria-label={`${es ? 'Ampliar foto de' : 'Enlarge photo of'} ${room[lang].name}`}>
                  <Thumbnail photo={room.image} />
                  <span><Camera size={18} aria-hidden="true" /> {es ? 'Ampliar foto' : 'Enlarge photo'}</span>
                </button>
              </div>
              <div className="flex items-center justify-between gap-2">
                <h3>{room[lang].name}</h3>
                <ArrowUpRight aria-hidden="true" size={25} />
              </div>
              <p className="room-beds flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <UsersRound size={17} />
                {room[lang].bed}
              </p>
              <p className="description">{room[lang].description}</p>
              <div className="room-actions">
                <button className="room-photo-link" type="button" onClick={() => setOpenRoom(room)}>
                  <Camera size={17} aria-hidden="true" /> {es ? 'Ampliar foto' : 'Enlarge photo'}
                </button>
                <button className="button button-forest" type="button" onClick={() => reserve(room)}>
                  {es ? 'Consultar disponibilidad' : 'Ask about availability'}
                </button>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      {openRoom && (
        <Dialog className="room-dialog" label={es ? `Foto de ${openRoom[lang].name}` : `Photo of ${openRoom[lang].name}`} close={() => setOpenRoom(null)}>
          <figure>
            <img src={`/images/${openRoom.image}.webp`} alt={photos[openRoom.image][lang]} />
            <figcaption>{openRoom[lang].name}</figcaption>
          </figure>
        </Dialog>
      )}
    </section>
  )
}

export function Amenities() {
  const lang = useLanguage()
  const es = lang === 'es'

  return (
    <section id="servicios" className="amenities section-space" aria-labelledby="amenities-title">
      <div className="page-width amenities-inner">
        <Reveal>
          <p className="eyebrow">{es ? 'Antes de tu estancia' : 'Before your stay'}</p>
          <h2 id="amenities-title">{es ? 'Consulta lo que' : 'Ask about what'} <em>{es ? 'necesitas' : 'you need'}</em></h2>
        </Reveal>
        <ul className="amenities-grid" aria-label={es ? 'Espacios de El Río' : 'Spaces at El Río'}>
          <li><Waves size={19} aria-hidden="true" />{es ? 'Piscina' : 'Pool'}</li>
          <li><Leaf size={19} aria-hidden="true" />{es ? 'Jardín' : 'Garden'}</li>
          <li><UsersRound size={19} aria-hidden="true" />{es ? 'Áreas compartidas' : 'Shared spaces'}</li>
          <li><Utensils size={19} aria-hidden="true" />{es ? 'Restaurante y bar' : 'Restaurant and bar'}</li>
        </ul>
      </div>
    </section>
  )
}

export function FAQ() {
  const lang = useLanguage()
  const [opened, setOpened] = useState<number | null>(null)
  return (
    <section id="preguntas" className="page-width section-space faq" aria-labelledby="faq-title">
      <Reveal>
        <p className="eyebrow">{lang === 'es' ? 'Antes de llegar' : 'Before you arrive'}</p>
        <h2 id="faq-title">
          {lang === 'es' ? <>Preguntas <em>frecuentes</em></> : <>Frequently asked <em>questions</em></>}
        </h2>
      </Reveal>
      <Reveal delay={80}>
        {questions.map((question, i) => (
          <div className="question" key={question.es[0]}>
            <h3>
              <button
                id={`question-${i}`}
                type="button"
                aria-expanded={opened === i}
                aria-controls={`answer-${i}`}
                onClick={() => setOpened(opened === i ? null : i)}
              >
                {question[lang][0]}
                <Plus size={22} />
              </button>
            </h3>
            <div id={`answer-${i}`} className="answer" aria-hidden={opened !== i}>
              <div><p>{question[lang][1]}</p></div>
            </div>
          </div>
        ))}
      </Reveal>
    </section>
  )
}
