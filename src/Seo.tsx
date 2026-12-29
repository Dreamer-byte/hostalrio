import { curatedPhotos, hotel, questions, routePath, type Language } from './hotel'

const metadata = {
  es: {
    title: 'El Río | Hostal con piscina en León, Nicaragua',
    description: 'Conoce El Río en León, Nicaragua: habitaciones privadas y compartidas, piscina, jardín, comida y bebidas. Consulta disponibilidad.',
    locale: 'es_NI',
    imageAlt: 'El Río, hostal y restaurante en León, Nicaragua',
    amenities: ['Piscina cubierta', 'Jardín'],
  },
  en: {
    title: 'El Río | Hostel with Pool in León, Nicaragua',
    description: 'Stay at El Río in León, Nicaragua. Discover shared and private rooms, a pool, gardens and food. Contact us to check availability.',
    locale: 'en_US',
    imageAlt: 'El Río, hostel and restaurant in León, Nicaragua',
    amenities: ['Covered pool', 'Garden'],
  },
}

export function Seo({ language, origin, indexable = false }: { language: Language; origin: string; indexable?: boolean }) {
  const { title, description, locale, imageAlt, amenities } = metadata[language]
  const home = `${origin}/`
  const url = `${origin}${routePath(language)}`
  const preview = `${home}images/pool/el-rio-pool-01-og.webp`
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
        '@type': 'Hostel',
        '@id': entity,
        url: home,
        name: hotel.name,
        logo: `${home}logo-512.png`,
        alternateName: ['Hostal El Rio', 'Hostal y Restaurante El Rio'],
        description,
        image: curatedPhotos.filter((photo) => photo.approved).map((photo) => `${home}${photo.sources[photo.sources.length - 1].src.replace(/^\//, '')}`),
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
        numberOfRooms: hotel.roomCount,
        amenityFeature: amenities.map((name) => ({ '@type': 'LocationFeatureSpecification', name, value: true })),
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
      <meta name="robots" content={indexable ? 'index,follow,max-image-preview:large' : 'noindex,nofollow'} />
      <link rel="canonical" href={url} />
      <link rel="alternate" hrefLang="es" href={home} />
      <link rel="alternate" hrefLang="en" href={`${home}en/`} />
      <link rel="alternate" hrefLang="x-default" href={`${home}en/`} />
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
