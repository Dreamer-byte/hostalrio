import { useEffect, useState } from 'react'
import { ArrowUp, ArrowUpRight, MapPin } from 'lucide-react'
import { Header, Hero, Scene } from './Cover'
import { Amenities, FAQ, Gallery, Rooms, Testimonials } from './Stay'
import { Reservation } from './Reservation'
import { Brand, LanguageContext, Reveal, WhatsAppLink, useLanguage } from './ui'
import { hotel, moreLinks, navigation, pageLink, scenes, type Currency, type Language, type Room } from './hotel'

function Restaurant() {
  const lang = useLanguage()
  const es = lang === 'es'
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
              ? 'Empieza el día con un desayuno nica de gallo pinto, huevos y café. Por la tarde, vuelve al patio para compartir una picada y algo frío.'
              : 'Start the day with a Nicaraguan breakfast of gallo pinto, eggs and coffee. Come back to the courtyard for a sharing platter and a cold drink in the afternoon.'}
          </p>
          <WhatsAppLink
            message={es
              ? '¡Hola, El Río! ¿Me pueden compartir el menú de hoy y los horarios del restaurante en León?'
              : "Hi, El Río! Could you send me today's menu and your restaurant opening hours in León?"}
          >
            {es ? 'Consultar el menú' : 'Ask for the menu'}
          </WhatsAppLink>
        </Reveal>
      </div>
      <Scene id={scenes[1].id} alt={scenes[1][lang]} />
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
          <Scene id={scenes[2].id} alt={scenes[2][lang]} />
        </Reveal>
        <Reveal className="location-copy" delay={90}>
          <p className="eyebrow">{es ? 'Ubicación' : 'Location'}</p>
          <h2 id="location-title">{es ? 'A un paseo del' : 'A stroll from the'} <em>{es ? 'centro' : 'center'}</em></h2>
          <p className="description">
            {es
              ? 'Estamos en el barrio El Calvario, cerca del río Chiquito. En unos 15 minutos a pie llegas a la Catedral de León.'
              : 'You’ll find us in the El Calvario neighborhood, near Río Chiquito. León Cathedral is about a 15-minute walk away.'}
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
    </section>
  )
}

function Invitation() {
  const es = useLanguage() === 'es'
  return (
    <section className="invitation relative isolate text-center" aria-labelledby="invitation-title">
      <img className="absolute inset-0 -z-10 size-full object-cover" src="/images/palmas.webp" alt="" loading="lazy" width="1920" height="790" />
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
        <p>{es ? 'Escríbenos para confirmar tus fechas y apartar tu habitación.' : 'Message us to confirm your dates and reserve your room.'}</p>
        <WhatsAppLink />
      </Reveal>
    </section>
  )
}

function Footer({ openGallery }: { openGallery: () => void }) {
  const lang = useLanguage()
  const es = lang === 'es'
  return (
    <footer className="footer">
      <div className="page-width">
        <div className="footer-main grid items-start gap-9 md:grid-cols-3">
          <div>
            <Brand />
            <p className="mt-5">Hostal y Restaurante El Río<br />León, Nicaragua</p>
          </div>
          <nav aria-label={es ? 'Enlaces del pie de página' : 'Footer links'}>
            {[...navigation.slice(1), ...moreLinks].map((item) => (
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
            {es ? 'Portada ilustrativa. ' : 'Illustrative cover. '}
            <button type="button" onClick={openGallery} aria-haspopup="dialog">{es ? 'Fotos del hostal' : 'Hostel photos'}</button>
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
  const [currency, setCurrency] = useState<Currency>(language === 'es' ? 'NIO' : 'USD')
  const [overlay, setOverlay] = useState<'gallery' | { room: Room | null } | null>(null)
  const close = () => setOverlay(null)
  const openGallery = () => setOverlay('gallery')
  const reserve = (room: Room | null = null) => setOverlay({ room })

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
        <Hero />
        <Rooms reserve={reserve} currency={currency} changeCurrency={setCurrency} />
        <Amenities openGallery={openGallery} />
        <Restaurant />
        <Testimonials />
        <Location />
        <FAQ />
        <Invitation />
      </main>
      <Footer openGallery={openGallery} />
      {overlay === 'gallery' && <Gallery close={close} />}
      {overlay && overlay !== 'gallery' && <Reservation initialRoom={overlay.room} currency={currency} close={close} />}
    </LanguageContext.Provider>
  )
}