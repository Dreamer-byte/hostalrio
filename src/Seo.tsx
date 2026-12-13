import { hotel, questions, rooms, type Language } from './hotel'

const metadata = {
  es: {
    title: 'Hostal y Restaurante El Río en León, Nicaragua',
    description: 'Hospédate en El Río, a 10 minutos a pie del centro de León, Nicaragua. Habitaciones privadas y compartidas, piscina y restaurante. Reserva por WhatsApp.',
    locale: 'es_NI',
    imageAlt: 'El Río, hostal y restaurante en León, Nicaragua',
    amenities: ['Piscina cubierta', 'Wi-Fi gratis', 'Jardín', 'Cocina compartida', 'Bar', 'Traslado al aeropuerto'],
  },
  en: {
    title: 'Hostal El Río | Hostel & Restaurant in León, Nicaragua',
    description: 'Stay at El Río, a 10-minute walk from the historic center of León, Nicaragua. Private rooms, dorms, a pool and a restaurant. Book directly on WhatsApp.',
    locale: 'en_US',
    imageAlt: 'El Río, hostel and restaurant in León, Nicaragua',
    amenities: ['Covered pool', 'Free Wi-Fi', 'Garden', 'Shared kitchen', 'Bar', 'Airport shuttle'],
  },
}

export function Seo({ language, origin }: { language: Language; origin: string }) {
  const { title, description, locale, imageAlt, amenities } = metadata[language]
  const home = `${origin}/`
  const url = language === 'es' ? home : `${home}en/`
  const preview = `${home}images/el-rio-leon.jpg`
  const entity = `${home}#hostal`
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${home}#website`,
        url: home,
        name: hotel.name,
        inLanguage: ['es', 'en'],
        publisher: { '@id': entity },
      },
      {
        '@type': ['Hostel', 'Restaurant'],
        '@id': entity,
        url: home,
        name: hotel.name,
        logo: `${home}logo-512.png`,
        alternateName: ['Hostal El Rio', 'Hostal y Restaurante El Rio'],
        description,
        image: ['patio', 'piscina', 'doble', 'familiar', 'plato'].map((name) => `${home}images/${name}.webp`),
        telephone: hotel.phone,
        email: hotel.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: hotel.address,
          addressLocality: 'León',
          addressRegion: 'León',
          postalCode: '21000',
          addressCountry: 'NI',
        },
        geo: { '@type': 'GeoCoordinates', latitude: hotel.latitude, longitude: hotel.longitude },
        hasMap: hotel.maps,
        sameAs: [hotel.facebook, hotel.travel],
        checkinTime: '14:00:00',
        checkoutTime: '12:00:00',
        servesCuisine: language === 'es' ? 'Nicaragüense' : 'Nicaraguan',
        priceRange: '$$',
        amenityFeature: amenities.map((name) => ({ '@type': 'LocationFeatureSpecification', name, value: true })),
        containsPlace: rooms.map((room) => ({
          '@type': 'HotelRoom',
          name: room[language].name,
          image: `${home}images/${room.image}.webp`,
          bed: room[language].bed,
          occupancy: { '@type': 'QuantitativeValue', maxValue: room.capacity },
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#preguntas`,
        inLanguage: language,
        about: { '@id': entity },
        isPartOf: { '@id': `${home}#website` },
        mainEntity: questions.map((item) => ({
          '@type': 'Question',
          name: item[language][0],
          acceptedAnswer: { '@type': 'Answer', text: item[language][1] },
        })),
      },
    ],
  }

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <link rel="alternate" hrefLang="es" href={home} />
      <link rel="alternate" hrefLang="en" href={`${home}en/`} />
      <link rel="alternate" hrefLang="x-default" href={home} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={hotel.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:locale" content={locale} />
      <meta property="og:locale:alternate" content={metadata[language === 'es' ? 'en' : 'es'].locale} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={preview} />
      <meta property="og:image:alt" content={imageAlt} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={preview} />
      <meta name="twitter:image:alt" content={imageAlt} />
      <script type="application/ld+json" id="hostal-schema" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    </>
  )
}