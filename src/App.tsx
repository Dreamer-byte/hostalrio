import { useEffect, useState } from 'react'
import { ArrowUp, ArrowUpRight, MapPin } from 'lucide-react'
import { Header, Hero } from './Cover'
import { Amenities, FAQ, Rooms } from './Stay'
import { Discover, ExploreLeon, Pillars, PoolGarden } from './Experience'
import { GallerySection } from './Gallery'
import { BookingBar, BookingDialog } from './Reservation'
import { useBookingInquiry } from './useBookingInquiry'
import { Brand, Dialog, LanguageContext, Reveal, WhatsAppLink, useLanguage } from './ui'
import { hotel, moreLinks, navigation, pageLink, type Language, type Room } from './hotel'

function Restaurant() {
  const lang = useLanguage()
  const es = lang === 'es'
  const [photoOpen, setPhotoOpen] = useState(false)
  return (
    <section id="restaurante" className="restaurant" aria-labelledby="restaurant-title">
      <div className="page-width">
        <Reveal className="restaurant-copy">
          <p className="eyebrow">{es ? 'Restaurante y bar' : 'Restaurant & bar'}</p>
          <h2 id="restaurant-title">
            {es ? <>El sabor de <em>casa</em></> : <>A taste of <em>home</em></>}
          </h2>
          <p className="description">
            {es
              ? 'Comida y bebidas para acompañar tu estancia. Consulta directamente qué hay disponible y en qué horario durante tu visita.'
              : 'Food and drinks during your stay. Ask us what is available and when it is served during your visit.'}
          </p>
          <WhatsAppLink
            message={es
              ? '¡Hola, El Río! ¿Me pueden compartir la oferta actual de comida y bebidas?'
              : 'Hi, El Río! Could you share your current food and drink offer?'}
          >
            {es ? 'Consultar comida y bebidas' : 'Ask about food and drinks'}
          </WhatsAppLink>
          <button className="text-link restaurant-gallery-link" type="button" onClick={() => setPhotoOpen(true)}>
            {es ? 'Ampliar foto' : 'Enlarge photo'} <ArrowUpRight size={18} />
          </button>
        </Reveal>
      </div>
      <img className="feature-scene" src="/images/food/el-rio-food-01-960.webp" width="960" height="1280" alt={lang === 'es' ? 'Hamburguesas y bebidas servidas en El Río' : 'Burgers and drinks served at El Río'} loading="lazy" decoding="async" />
      {photoOpen && (
        <Dialog className="room-dialog" label={es ? 'Foto de comida en El Río' : 'Food photo at El Río'} close={() => setPhotoOpen(false)}>
          <figure>
            <img src="/images/food/el-rio-food-01-960.webp" width="960" height="1280" alt={es ? 'Hamburguesas y bebidas servidas en El Río' : 'Burgers and drinks served at El Río'} />
            <figcaption>{es ? 'Comida y bebidas en El Río' : 'Food and drinks at El Río'}</figcaption>
          </figure>
        </Dialog>
      )}
    </section>
  )
}

function Location() {
  const lang = useLanguage()
  const es = lang === 'es'
  return (
    <section id="ubicacion" className="location section-space" aria-labelledby="location-title">
      <div className="two-col page-width">
        <Reveal className="location-photo">
          <img className="feature-scene" src="/images/property/el-rio-facade-01-480.webp" width="480" height="713" alt={lang === 'es' ? 'Fachada del Hostal El Río desde la calle' : 'Street-facing facade of Hostal El Río'} loading="lazy" decoding="async" />
        </Reveal>
        <Reveal className="location-copy" delay={90}>
          <p className="eyebrow">{es ? 'Ubicación' : 'Location'}</p>
          <h2 id="location-title">{es ? 'Estamos en' : 'Find us in'} <em>León</em></h2>
          <p className="description">
            {es
              ? 'Nos encontramos en el barrio El Calvario, en la ciudad de León, Nicaragua.'
              : 'We are in the El Calvario neighborhood in León, Nicaragua.'}
          </p>
          <address className="flex items-start gap-3 not-italic">
            <MapPin size={21} />
            <span>{hotel.address}, León 21000, Nicaragua.</span>
          </address>
          <a className="button button-forest" href={hotel.maps} target="_blank" rel="noopener noreferrer">
            {es ? 'Abrir en Google Maps' : 'Open in Google Maps'} <ArrowUpRight size={19} />
          </a>
        </Reveal>
      </div>
      <div className="page-width location-map">
        <iframe
          title={es ? 'Mapa de la ubicación de Hostal El Río en León' : 'Map showing Hostal El Río in León'}
          src={`https://maps.google.com/maps?q=${hotel.latitude}%2C${hotel.longitude}&z=16&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  )
}

function Invitation({ reserve }: { reserve: () => void }) {
  const es = useLanguage() === 'es'
  return (
    <section className="invitation relative isolate text-center" aria-labelledby="invitation-title">
      <img className="absolute inset-0 -z-10 size-full object-cover" src="/images/garden/el-rio-garden-01-960.webp" alt="" loading="lazy" width="960" height="1280" />
      <Reveal className="page-width flex flex-col items-center">
        <img
          className="invitation-logo"
          src="/logo-192.png"
          srcSet="/logo-96.png 1x, /logo-192.png 2x"
          width="192"
          height="192"
          alt=""
          loading="lazy"
        />
        <h2 id="invitation-title">{es ? <>¿Nos vemos en <em>León?</em></> : <>See you in <em>León?</em></>}</h2>
        <p>{es ? 'Escríbenos para consultar disponibilidad para tu estancia.' : 'Message us to ask about availability for your stay.'}</p>
        <button className="button button-gold" type="button" onClick={reserve}>
          {es ? 'Consultar estancia' : 'Ask about a stay'} <ArrowUpRight size={18} />
        </button>
      </Reveal>
    </section>
  )
}

function Footer() {
  const lang = useLanguage()
  const es = lang === 'es'
  return (
    <footer className="footer">
      <div className="page-width">
        <div className="footer-main grid items-start gap-9 md:grid-cols-3">
          <div>
            <Brand />
            <p className="mt-5">Hostal El Río<br />León, Nicaragua</p>
          </div>
          <nav aria-label={es ? 'Enlaces del pie de página' : 'Footer links'}>
            {[...navigation, ...moreLinks].map((item) => (
              <a key={item.id} href={pageLink(lang, item.id)}>{item[lang]}</a>
            ))}
          </nav>
          <address className="flex flex-col items-start not-italic">
            <a href={`tel:${hotel.phone.replace(/\s/g, '')}`}>{hotel.phone}</a>
            <a href={`mailto:${hotel.email}`}>{hotel.email}</a>
            <a href={hotel.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2">
              Facebook <ArrowUpRight size={16} />
            </a>
          </address>
        </div>
        <div className="footer-meta flex flex-wrap items-center gap-x-6">
          <p>&copy; {new Date().getFullYear()} {hotel.name}</p>
          <p className="photo-credit">
            {es ? 'Foto de la piscina. ' : 'Pool photo. '}
            <a href={pageLink(lang, 'galeria')}>{es ? 'Fotos del hostal' : 'Hostel photos'}</a>
          </p>
          <a className="circle-button ml-auto" href={pageLink(lang, 'inicio')} aria-label={es ? 'Volver al inicio' : 'Back to top'}>
            <ArrowUp size={19} />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default function App({ language = 'es' }: { language?: Language }) {
  const inquiry = useBookingInquiry(language)
  const [bookingOpen, setBookingOpen] = useState(false)
  const reserve = (room: Room | null = null) => {
    inquiry.setRoomId(room?.id ?? null)
    setBookingOpen(true)
  }

  useEffect(() => {
    // Retain the visitor's section on language changes, even without prerendering.
    const section = window.location.hash.slice(1)
    if (section) document.getElementById(section)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <LanguageContext.Provider value={language}>
      <a className="skip-link" href={pageLink(language, 'contenido')}>{language === 'es' ? 'Saltar al contenido' : 'Skip to content'}</a>
      <Header reserve={() => reserve()} />
      <main id="contenido" tabIndex={-1}>
        <Hero reserve={() => reserve()} />
        <BookingBar inquiry={inquiry} />
        <GallerySection />
        <Discover />
        <Pillars />
        <Rooms reserve={reserve} />
        <PoolGarden />
        <Restaurant />
        <Amenities />
        <ExploreLeon />
        <Location />
        <FAQ />
        <Invitation reserve={() => reserve()} />
      </main>
      <Footer />
      {bookingOpen && <BookingDialog inquiry={inquiry} close={() => setBookingOpen(false)} />}
    </LanguageContext.Provider>
  )
}
