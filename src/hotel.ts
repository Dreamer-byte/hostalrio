export type Language = 'es' | 'en'

export function routePath(lang: Language) {
  return lang === 'es' ? '/' : '/en/'
}

export function pageLink(lang: Language, section: string) {
  return `${routePath(lang)}#${section}`
}

const travel = 'https://www.google.com/travel/hotels/entity/CgoIwqT1koWG9vMhEAE'

export const hotel = {
  name: 'Hostal El Río',
  phone: '+505 8390 4004',
  email: 'hostalelrioleon@gmail.com',
  facebook: 'https://www.facebook.com/hostalyrestauranteelrio/',
  address: 'Del CDI Gota de Leche, 80 m al este, barrio El Calvario',
  roomCount: 8,
  latitude: 12.4369569,
  longitude: -86.8692472,
  maps: 'https://www.google.com/maps/search/?api=1&query=Hostal%20y%20Restaurante%20El%20Rio%20Leon%20Nicaragua&query_place_id=ChIJ8zSLpkUfcY8RQlJdUjDY5yE',
  travel,
}

export const whatsapp = `https://wa.me/${hotel.phone.replace(/\D/g, '')}`

export const inquiry = {
  es: '¡Hola, El Río! Me gustaría consultar disponibilidad para mi estancia en León.',
  en: 'Hello, El Río! I would like to ask about availability for a stay in León.',
}

export const navigation = [
  { id: 'habitaciones', es: 'Habitaciones', en: 'Stay' },
  { id: 'piscina', es: 'Piscina y jardín', en: 'Pool & Garden' },
  { id: 'restaurante', es: 'Comida', en: 'Food' },
  { id: 'galeria', es: 'Galería', en: 'Gallery' },
  { id: 'ubicacion', es: 'Ubicación', en: 'Location' },
]

export const moreLinks = [
  { id: 'preguntas', es: 'Preguntas frecuentes', en: 'FAQ' },
]

// The gallery contains property photos, separate from the editorial cover artwork.
export const photos = {
  piscina: { es: 'Piscina cubierta con mural de cactus en El Río', en: 'The covered pool with its cactus mural at El Río' },
  patio: { es: 'Mesas y hamaca en el patio del hostal', en: 'Tables and a hammock in the hostel courtyard' },
  doble: { es: 'Habitación con cama doble en El Río', en: 'Double bed room at El Río' },
  familiar: { es: 'Habitación familiar con cama doble y litera', en: 'Family room with a double bed and bunk beds' },
  'cama-familiar': { es: 'Cama doble de la habitación familiar', en: 'Double bed in the family room' },
  compartida: { es: 'Literas de madera en el dormitorio mixto', en: 'Wooden bunks in a mixed dormitory' },
  literas: { es: 'Dormitorio compartido con ventana y literas', en: 'Shared dormitory with windows and bunk beds' },
  economica: { es: 'Habitación doble económica con ventilador', en: 'Economy double room with a fan' },
  terraza: { es: 'Luz de la tarde en la piscina de El Río', en: 'Afternoon light on the pool at El Río' },
  plato: { es: 'Plato para compartir en el patio del restaurante', en: 'Sharing platter on the restaurant patio' },
  cocina: { es: 'Pollo, arroz, ensalada y plátano en el restaurante', en: 'Chicken with rice, salad and plantain at the restaurant' },
  bar: { es: 'Bebidas del bar junto a la piscina', en: 'Drinks from the bar by the pool' },
}

export type Photo = keyof typeof photos
export const gallery = Object.keys(photos) as Photo[]

export type PhotoCategory = 'stay' | 'pool' | 'garden' | 'food' | 'life'
export type CuratedPhoto = {
  id: string
  category: PhotoCategory
  roomCategoryId?: Room['id']
  sources: { src: string; width: number; height: number; mime: 'image/webp' }[]
  thumbnailSrc: string
  alt: Record<Language, string>
  featured: boolean
  order: number
  sourceRef: string
  approved: boolean
}

// Client-delivered photos without identifiable people; publication permission still needs owner confirmation.
export const curatedPhotos: CuratedPhoto[] = [
  {
    id: 'el-rio-pool-01', category: 'pool',
    sources: [
      { src: '/images/pool/el-rio-pool-01-480.webp', width: 480, height: 360, mime: 'image/webp' },
      { src: '/images/pool/el-rio-pool-01-960.webp', width: 960, height: 720, mime: 'image/webp' },
      { src: '/images/pool/el-rio-pool-01-1600.webp', width: 1600, height: 1200, mime: 'image/webp' },
    ],
    thumbnailSrc: '/images/pool/el-rio-pool-01-480.webp',
    alt: { es: 'Piscina cubierta con mural en El Río', en: 'Covered pool with mural at El Río' },
    featured: true, order: 1, sourceRef: 'F09: public/imagenes nuevas/picina 3.jpeg', approved: true,
  },
  {
    id: 'el-rio-garden-01', category: 'garden',
    sources: [
      { src: '/images/garden/el-rio-garden-01-480.webp', width: 480, height: 640, mime: 'image/webp' },
      { src: '/images/garden/el-rio-garden-01-960.webp', width: 960, height: 1280, mime: 'image/webp' },
    ],
    thumbnailSrc: '/images/garden/el-rio-garden-01-480.webp',
    alt: { es: 'Hamacas en el jardín del hostal', en: 'Hammocks in the hostel garden' },
    featured: true, order: 2, sourceRef: 'F09: public/imagenes nuevas/hamacas.jpeg', approved: true,
  },
  {
    id: 'el-rio-facade-01', category: 'life',
    sources: [{ src: '/images/property/el-rio-facade-01-480.webp', width: 480, height: 713, mime: 'image/webp' }],
    thumbnailSrc: '/images/property/el-rio-facade-01-480.webp',
    alt: { es: 'Fachada del Hostal El Río desde la calle', en: 'Street-facing facade of Hostal El Río' },
    featured: false, order: 3, sourceRef: 'F09: public/imagenes nuevas/fachada.jpeg', approved: true,
  },
  {
    id: 'el-rio-food-01', category: 'food',
    sources: [
      { src: '/images/food/el-rio-food-01-480.webp', width: 480, height: 640, mime: 'image/webp' },
      { src: '/images/food/el-rio-food-01-960.webp', width: 960, height: 1280, mime: 'image/webp' },
    ],
    thumbnailSrc: '/images/food/el-rio-food-01-480.webp',
    alt: { es: 'Hamburguesas y bebidas servidas en El Río', en: 'Burgers and drinks served at El Río' },
    featured: true, order: 4, sourceRef: 'F09: public/imagenes nuevas/platillos.jpeg', approved: true,
  },
  {
    id: 'el-rio-room-general-01', category: 'stay',
    sources: [
      { src: '/images/stay/general/el-rio-room-general-01-480.webp', width: 480, height: 320, mime: 'image/webp' },
      { src: '/images/stay/general/el-rio-room-general-01-960.webp', width: 960, height: 640, mime: 'image/webp' },
      { src: '/images/stay/general/el-rio-room-general-01-1600.webp', width: 1600, height: 1066, mime: 'image/webp' },
    ],
    thumbnailSrc: '/images/stay/general/el-rio-room-general-01-480.webp',
    alt: { es: 'Habitación preparada en El Río', en: 'A prepared room at El Río' },
    featured: false, order: 5, sourceRef: 'F09: public/imagenes nuevas/habitacion 6.jpeg', approved: true,
  },
  {
    id: 'el-rio-common-area-01', category: 'life',
    sources: [
      { src: '/images/life/el-rio-common-area-01-480.webp', width: 480, height: 640, mime: 'image/webp' },
      { src: '/images/life/el-rio-common-area-01-960.webp', width: 960, height: 1280, mime: 'image/webp' },
    ],
    thumbnailSrc: '/images/life/el-rio-common-area-01-480.webp',
    alt: { es: 'Pasillo con azulejos y zona para sentarse en El Río', en: 'Tiled corridor and seating area at El Río' },
    featured: false, order: 6, sourceRef: 'F09: public/imagenes nuevas/pasillo.jpeg', approved: true,
  },
  {
    id: 'el-rio-guest-pool', category: 'pool',
    sources: [
      { src: '/images/editorial/el-rio-guest-pool-360.webp', width: 360, height: 640, mime: 'image/webp' },
      { src: '/images/editorial/el-rio-guest-pool-720.webp', width: 720, height: 1280, mime: 'image/webp' },
    ],
    thumbnailSrc: '/images/editorial/el-rio-guest-pool-360.webp',
    alt: { es: 'Huéspedes disfrutando de la piscina de El Río', en: 'Guests enjoying the pool at El Río' },
    featured: false, order: 7, sourceRef: 'Cliente: huespen en picina.jpeg', approved: true,
  },
  {
    id: 'el-rio-guest-garden', category: 'garden',
    sources: [
      { src: '/images/editorial/el-rio-guest-garden-360.webp', width: 360, height: 640, mime: 'image/webp' },
      { src: '/images/editorial/el-rio-guest-garden-720.webp', width: 720, height: 1280, mime: 'image/webp' },
    ],
    thumbnailSrc: '/images/editorial/el-rio-guest-garden-360.webp',
    alt: { es: 'Huésped descansando entre las plantas del jardín', en: 'Guest relaxing among the garden plants' },
    featured: false, order: 8, sourceRef: 'Cliente: husped-area de jardin.jpeg', approved: true,
  },
  {
    id: 'el-rio-guest-food', category: 'food',
    sources: [
      { src: '/images/editorial/el-rio-guest-food-360.webp', width: 360, height: 640, mime: 'image/webp' },
      { src: '/images/editorial/el-rio-guest-food-720.webp', width: 720, height: 1280, mime: 'image/webp' },
    ],
    thumbnailSrc: '/images/editorial/el-rio-guest-food-360.webp',
    alt: { es: 'Dos huéspedes compartiendo un momento en la zona de comida', en: 'Two guests spending time in the food area' },
    featured: false, order: 9, sourceRef: 'Cliente: huesped-disfrutando.jpeg', approved: true,
  },
  {
    id: 'el-rio-drink', category: 'food',
    sources: [
      { src: '/images/editorial/el-rio-drink-360.webp', width: 360, height: 640, mime: 'image/webp' },
      { src: '/images/editorial/el-rio-drink-720.webp', width: 720, height: 1280, mime: 'image/webp' },
    ],
    thumbnailSrc: '/images/editorial/el-rio-drink-360.webp',
    alt: { es: 'Bebida servida en El Río', en: 'A drink served at El Río' },
    featured: false, order: 10, sourceRef: 'Cliente: bebida.jpeg', approved: true,
  },
  {
    id: 'el-rio-room-detail', category: 'stay',
    sources: [
      { src: '/images/editorial/el-rio-room-detail-360.webp', width: 360, height: 640, mime: 'image/webp' },
      { src: '/images/editorial/el-rio-room-detail-720.webp', width: 720, height: 1280, mime: 'image/webp' },
    ],
    thumbnailSrc: '/images/editorial/el-rio-room-detail-360.webp',
    alt: { es: 'Cama preparada en una habitación de El Río', en: 'A made bed in a room at El Río' },
    featured: false, order: 11, sourceRef: 'Cliente: WhatsApp Image 2026-12-21 at 8.32.03 AM.jpeg; tipo de habitación sin identificar', approved: true,
  },
  {
    id: 'el-rio-table-tennis', category: 'life',
    sources: [
      { src: '/images/editorial/el-rio-table-tennis-360.webp', width: 360, height: 640, mime: 'image/webp' },
      { src: '/images/editorial/el-rio-table-tennis-720.webp', width: 720, height: 1280, mime: 'image/webp' },
    ],
    thumbnailSrc: '/images/editorial/el-rio-table-tennis-360.webp',
    alt: { es: 'Mesa de ping-pong en un espacio compartido de El Río', en: 'Table tennis in a shared space at El Río' },
    featured: false, order: 12, sourceRef: 'Cliente: WhatsApp Image 2026-12-21 at 8.32.04 AM.jpeg', approved: true,
  },
  {
    id: 'el-rio-garden-walk', category: 'garden',
    sources: [
      { src: '/images/editorial/el-rio-garden-walk-360.webp', width: 360, height: 640, mime: 'image/webp' },
      { src: '/images/editorial/el-rio-garden-walk-720.webp', width: 720, height: 1280, mime: 'image/webp' },
    ],
    thumbnailSrc: '/images/editorial/el-rio-garden-walk-360.webp',
    alt: { es: 'Pasillo rodeado de plantas en El Río', en: 'Plant-lined walkway at El Río' },
    featured: false, order: 13, sourceRef: 'Cliente: WhatsApp Image 2026-12-21 at 8.32.08 AM.jpeg', approved: true,
  },
]

export type Room = {
  id: 'private-double' | 'family' | 'shared-dorm'
  image: Photo
} & Record<Language, { name: string; bed: string; description: string }>

export const rooms: Room[] = [
  {
    id: 'private-double',
    image: 'doble',
    es: { name: 'Doble privada', bed: 'Habitación privada', description: 'Un espacio privado para descansar durante tu visita a León. Consulta la disponibilidad y los detalles de la habitación.' },
    en: { name: 'Private double', bed: 'Private room', description: 'A private place to stay during your visit to León. Ask us about availability and room details.' },
  },
  {
    id: 'family',
    image: 'familiar',
    es: { name: 'Familiar', bed: 'Habitación privada', description: 'Una habitación privada para compartir en familia o con amigos. Consulta la disponibilidad y los detalles.' },
    en: { name: 'Family room', bed: 'Private room', description: 'A private room for a stay with family or friends. Ask us about availability and room details.' },
  },
  {
    id: 'shared-dorm',
    image: 'compartida',
    es: { name: 'Dormitorio mixto', bed: 'Alojamiento compartido', description: 'Una opción compartida para viajeros que visitan León. Consulta la disponibilidad y los detalles.' },
    en: { name: 'Mixed dorm', bed: 'Shared accommodation', description: 'A shared accommodation option for travelers visiting León. Ask us about availability and room details.' },
  },
]

export const questions = [
  {
    es: ['¿Cómo consulto disponibilidad?', 'Envíanos un mensaje por WhatsApp con las fechas de tu estancia y el tipo de habitación que te interesa. La consulta no confirma una reserva.'],
    en: ['How do I ask about availability?', 'Send us a WhatsApp message with your travel dates and preferred room type. An inquiry does not confirm a booking.'],
  },
]
