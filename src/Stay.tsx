import { useState } from 'react'
import { ArrowUpRight, Images, Maximize2, Plus, Star, UsersRound } from 'lucide-react'
import { gallery, hotel, photos, price, questions, reviews, rooms, type Currency, type Photo, type Room } from './hotel'
import { Dialog, GoogleMark, Reveal, SlideButtons, SlideCount, useCarousel, useLanguage } from './ui'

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

export function Rooms({ reserve, currency, changeCurrency }: {
  reserve: (room: Room) => void
  currency: Currency
  changeCurrency: (value: Currency) => void
}) {
  const lang = useLanguage()
  const es = lang === 'es'

  return (
    <section id="habitaciones" className="page-width section-space" aria-labelledby="rooms-title">
      <Reveal className="section-heading flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow">{es ? 'Tu estancia' : 'Your stay'}</p>
          <h2 id="rooms-title">{es ? 'Nuestras' : 'Our'} <em>{es ? 'habitaciones' : 'rooms'}</em></h2>
        </div>
        <div className="currencies flex" role="group" aria-label={es ? 'Moneda' : 'Currency'}>
          {(['NIO', 'USD'] as const).map((unit) => (
            <button
              key={unit}
              type="button"
              aria-pressed={currency === unit}
              onClick={() => changeCurrency(unit)}
            >
              {unit === 'NIO' ? 'C$ NIO' : '$ USD'}
            </button>
          ))}
        </div>
      </Reveal>
      <div className="room-grid grid gap-x-6 gap-y-10 md:grid-cols-3 lg:gap-x-8">
        {rooms.map((room, index) => (
          <Reveal key={room.image} delay={index * 80}>
            <article className="room relative">
              <div className="room-image">
                <Thumbnail photo={room.image} />
              </div>
              <div className="flex items-center justify-between gap-2">
                <h3>
                  <button type="button" onClick={() => reserve(room)} aria-haspopup="dialog">
                    {room[lang].name}
                    <span className="sr-only">{es ? ', ver detalles y reservar' : ', view details and book'}</span>
                  </button>
                </h3>
                <ArrowUpRight aria-hidden="true" size={25} />
              </div>
              <p className="room-beds flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <UsersRound size={17} />
                {room.perBed
                  ? (es ? '1 persona' : '1 person')
                  : `${room.capacity} ${es ? 'personas' : 'people'}`}
                <span aria-hidden="true" />
                {room[lang].bed}
              </p>
              <p className="room-price">
                <strong key={currency}>{price(room, currency)}</strong> / {room.perBed && (es ? 'cama / ' : 'bed / ')}{es ? 'noche' : 'night'}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
      <p className="rate-note">
        {es ? 'Tarifas base de referencia en ' : 'Indicative base rates from '}
        <a href={hotel.rates} target="_blank" rel="noopener noreferrer">Google Travel</a>
        {es
          ? ', antes de impuestos. Confirma el precio para tus fechas por WhatsApp.'
          : ', before taxes. Confirm the price for your dates on WhatsApp.'}
      </p>
    </section>
  )
}

const services = [
  {
    es: ['Piscina y jardín', 'Refréscate en la piscina cubierta o busca una hamaca a la sombra.'],
    en: ['Pool and garden', 'Cool off in the covered pool or settle into a hammock in the shade.'],
  },
  {
    es: ['Cocina compartida y Wi-Fi', 'Prepara tus comidas a tu hora y conéctate gratis en todo el hostal.'],
    en: ['Shared kitchen and Wi-Fi', 'Cook on your own schedule and enjoy free Wi-Fi throughout the hostel.'],
  },
  {
    es: ['Excursiones y traslados', 'Te ayudamos a organizar tus paseos por León y el traslado al aeropuerto.'],
    en: ['Tours and transfers', 'We can help arrange your trips around León and your airport transfer.'],
  },
]

export function Amenities({ openGallery }: { openGallery: () => void }) {
  const lang = useLanguage()
  const es = lang === 'es'
  const view = es ? 'Ver fotos del hostal' : 'See hostel photos'
  return (
    <section id="servicios" className="amenities section-space" aria-labelledby="amenities-title">
      <div className="page-width two-col">
        <Reveal className="service-photo">
          <button type="button" className="photo-button" aria-haspopup="dialog" aria-label={view} onClick={openGallery}>
            <Thumbnail photo="piscina" />
            <span><Maximize2 size={19} /></span>
          </button>
        </Reveal>
        <Reveal className="service-copy" delay={90}>
          <p className="eyebrow">{es ? 'Servicios' : 'Amenities'}</p>
          <h2 id="amenities-title">{es ? 'León a tu' : 'León at your'} <em>{es ? 'ritmo' : 'pace'}</em></h2>
          <dl className="service-list">
            {services.map((item) => (
              <div key={item.es[0]}>
                <dt>{item[lang][0]}</dt>
                <dd>{item[lang][1]}</dd>
              </div>
            ))}
          </dl>
          <button type="button" className="button button-outline" onClick={openGallery} aria-haspopup="dialog">
            <Images size={20} /> {view}
          </button>
        </Reveal>
      </div>
    </section>
  )
}

export function Gallery({ close }: { close: () => void }) {
  const lang = useLanguage()
  const slider = useCarousel(gallery.length)
  const photo = gallery[slider.index]
  return (
    <Dialog className="gallery-dialog" label={lang === 'es' ? 'Fotos del hostal' : 'Hostel photos'} close={close} onKeyDown={slider.handlers.onKeyDown}>
      <figure onTouchStart={slider.handlers.onTouchStart} onTouchEnd={slider.handlers.onTouchEnd}>
        <img key={photo} src={`/images/${photo}.webp`} alt={photos[photo][lang]} />
        <figcaption aria-live="polite" aria-atomic="true">
          <span className="sr-only">{slider.index + 1} / {slider.length}.</span> {photos[photo][lang]}
        </figcaption>
      </figure>
      <div className="gallery-actions flex items-center justify-between gap-3">
        <SlideCount {...slider} />
        <SlideButtons slider={slider} />
      </div>
    </Dialog>
  )
}

export function Testimonials() {
  const lang = useLanguage()
  const es = lang === 'es'
  const slider = useCarousel(reviews.length)
  const current = reviews[slider.index]
  return (
    <section id="opiniones" className="section-space testimonials" aria-labelledby="reviews-title" {...slider.handlers}>
      <Reveal className="page-width flex flex-col items-center text-center">
        <h2 className="sr-only" id="reviews-title">{es ? 'Opiniones de nuestros huéspedes' : 'Guest reviews'}</h2>
        <a className="google-rating" href={hotel.reviews} target="_blank" rel="noopener noreferrer">
          <GoogleMark />
          <b>{hotel.rating}<span className="sr-only"> / 5</span></b>
          <Star size={18} fill="currentColor" aria-hidden="true" />
          <span>{hotel.reviewCount} {es ? 'opiniones en Google' : 'Google reviews'}</span>
          <ArrowUpRight size={17} />
        </a>
        <div className="quotes grid items-center">
          {reviews.map((quote, i) => (
            <blockquote key={quote.author} aria-hidden={i !== slider.index}>
              &ldquo;{quote[lang]}&rdquo;
            </blockquote>
          ))}
        </div>
        <p aria-live="polite" aria-atomic="true" className="review-author">
          <span className="sr-only">{slider.index + 1} / {slider.length}. {current[lang]}</span>
          <b>{current.author}</b> <span>{es ? 'Google, reseña traducida' : 'Google review'}</span>
        </p>
        <SlideButtons slider={slider} reviews />
      </Reveal>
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