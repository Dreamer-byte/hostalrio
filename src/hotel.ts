export type Language = 'es' | 'en'
export type Currency = 'NIO' | 'USD'

export function pageLink(lang: Language, section: string) {
  return `${lang === 'es' ? '/' : '/en/'}#${section}`
}

const travel = 'https://www.google.com/travel/hotels/entity/CgoIwqT1koWG9vMhEAE'

export const hotel = {
  name: 'Hostal y Restaurante El Río',
  phone: '+505 8390 4004',
  email: 'hostalelrioleon@gmail.com',
  facebook: 'https://www.facebook.com/hostalyrestauranteelrio/',
  address: 'Del CDI Gota de Leche, 80 m al este, barrio El Calvario',
  latitude: 12.4369569,
  longitude: -86.8692472,
  maps: 'https://www.google.com/maps/search/?api=1&query=Hostal%20y%20Restaurante%20El%20Rio%20Leon%20Nicaragua&query_place_id=ChIJ8zSLpkUfcY8RQlJdUjDY5yE',
  rating: '4.4',
  reviewCount: 122,
  reviews: `${travel}/reviews`,
  rates: `${travel}/prices`,
  travel,
}

export const whatsapp = `https://wa.me/${hotel.phone.replace(/\D/g, '')}`

export const inquiry = {
  es: '¡Hola, El Río! Me gustaría reservar en León. ¿Me ayudan a consultar disponibilidad y tarifas?',
  en: 'Hello, El Río! I would like to book a stay in León. Could you help me with availability and rates?',
}

export const navigation = [
  { id: 'inicio', es: 'Inicio', en: 'Home' },
  { id: 'habitaciones', es: 'Habitaciones', en: 'Rooms' },
  { id: 'servicios', es: 'Servicios', en: 'Amenities' },
  { id: 'restaurante', es: 'Restaurante', en: 'Restaurant' },
  { id: 'ubicacion', es: 'Ubicación', en: 'Location' },
]

export const moreLinks = [
  { id: 'opiniones', es: 'Opiniones', en: 'Reviews' },
  { id: 'preguntas', es: 'Preguntas frecuentes', en: 'FAQ' },
]

export const scenes = [
  { id: 'hamaca', es: 'Hamaca en un patio tropical', en: 'A hammock in a tropical courtyard' },
  { id: 'desayuno-nica', es: 'Desayuno nicaragüense con gallo pinto y café', en: 'Nicaraguan breakfast with gallo pinto and coffee' },
  { id: 'leon-nicaragua', es: 'Atardecer sobre los tejados de León', en: 'Sunset over the rooftops of León' },
]

// The gallery contains property photos, separate from the editorial cover artwork.
export const photos = {
  piscina: { es: 'Piscina cubierta con mural de cactus en El Río', en: 'The covered pool with its cactus mural at El Río' },
  patio: { es: 'Mesas y hamaca en el patio del hostal', en: 'Tables and a hammock in the hostel courtyard' },
  doble: { es: 'Habitación doble con baño privado', en: 'Double room with an en suite bathroom' },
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

export type Room = {
  image: Photo
  capacity: number
  perBed?: boolean
  rates: Record<Currency, number>
} & Record<Language, { name: string; bed: string; description: string }>

// Base rates in the supplied Google Travel search (Dec 13-14, 2026).
// The mixed dorm rate is per person, rounded from the two-bed rate.
export const rooms: Room[] = [
  {
    image: 'doble',
    capacity: 2,
    rates: { NIO: 1837, USD: 50 },
    es: {
      name: 'Doble privada',
      bed: '1 cama doble',
      description: 'Un espacio para dos con baño privado, ventilador y ropa de cama. Ideal para descansar después de recorrer León.',
    },
    en: {
      name: 'Private double',
      bed: '1 double bed',
      description: 'A room for two with an en suite bathroom, fan and bed linen. A quiet place to rest after a day exploring León.',
    },
  },
  {
    image: 'familiar',
    capacity: 4,
    rates: { NIO: 3123, USD: 85 },
    es: {
      name: 'Familiar',
      bed: '1 cama doble y 1 litera',
      description: 'Una habitación para compartir en familia o con amigos, con cama doble y litera. Pregunta por el suplemento de aire acondicionado.',
    },
    en: {
      name: 'Family room',
      bed: '1 double bed and 1 bunk',
      description: 'Stay together with family or friends in a room with a double bed and bunk beds. Ask about the air conditioning supplement.',
    },
  },
  {
    image: 'compartida',
    capacity: 4,
    perBed: true,
    rates: { NIO: 515, USD: 14 },
    es: {
      name: 'Dormitorio mixto',
      bed: 'Cama en litera',
      description: 'Reserva una cama individual en un dormitorio compartido. Incluye ropa de cama y acceso a la cocina común y al patio.',
    },
    en: {
      name: 'Mixed dorm',
      bed: 'Single bunk',
      description: 'Book a single bed in a shared dorm. Linen is included and you can make yourself at home in the communal kitchen and courtyard.',
    },
  },
]

export function price(room: Room, currency: Currency) {
  const symbol = currency === 'NIO' ? 'C$' : 'US$'
  return `${symbol}${room.rates[currency].toLocaleString('en-US')}`
}

export const reviews = [
  {
    author: 'Mònica Homs',
    es: 'Nos quedamos cuatro noches y lo recomendamos mucho. La cocina está bien equipada, el hostal está muy limpio y el personal es amable y dispuesto a ayudarte con lo que necesites.',
    en: 'We stayed four nights and highly recommend it. The kitchen is well-equipped, the hostel is very clean, and the staff are friendly and willing to help with anything you need.',
  },
  {
    author: 'Sabrina Kment',
    es: 'El personal es encantador, de los más amables que he conocido en un hostal. Te ayudan muchísimo y el ambiente es muy tranquilo y relajante.',
    en: "The staff is absolutely lovely, one of the nicest hostel staff I've ever seen, super helpful, very chill and relaxing vibe.",
  },
  {
    author: 'Lirim Morina',
    es: 'Nos alojamos en el hostal un total de cinco noches y lo disfrutamos mucho. La relación calidad-precio es realmente estupenda.',
    en: "We stayed at the hostel for a total of 5 nights and really enjoyed it. It's really great value for money.",
  },
]

export const questions = [
  {
    es: ['¿Cómo puedo apartar una habitación?', 'Escríbenos por WhatsApp con las fechas de llegada y salida, el número de huéspedes y la habitación que prefieres. Te confirmaremos el precio y los pasos para apartarla. Enviar la consulta no confirma la reserva.'],
    en: ['How do I book a room?', 'Send us a WhatsApp message with your arrival and departure dates, guest count and preferred room. We will confirm the price and explain how to secure your room. Sending an inquiry alone does not confirm a booking.'],
  },
  {
    es: ['¿A qué hora son la entrada y la salida?', 'Puedes entrar a partir de las 2:00 p. m. y salir hasta las 12:00 del mediodía. Si llegas más temprano o por la noche, avísanos para coordinar tu llegada.'],
    en: ['What are the check-in and check-out times?', 'Check-in starts at 2:00 pm and check-out is by noon. Let us know in advance if you plan to arrive early or late at night.'],
  },
  {
    es: ['¿El desayuno está incluido?', 'Depende de la tarifa. También puedes pedir el desayuno a la carta en el restaurante con un costo adicional. Confírmalo con nosotros al reservar.'],
    en: ['Is breakfast included?', 'It depends on the rate. You can also order breakfast à la carte at our restaurant for an additional charge. Check with us when you book.'],
  },
  {
    es: ['¿Hay habitaciones con aire acondicionado?', 'Sí, algunas habitaciones tienen aire acondicionado por un cargo adicional. Menciónalo en tu consulta para confirmar la disponibilidad y el precio.'],
    en: ['Do you have air-conditioned rooms?', 'Some rooms offer air conditioning for an additional fee. Mention it in your inquiry so we can check availability and pricing.'],
  },
  {
    es: ['¿Pueden organizar un traslado desde el aeropuerto?', 'Sí, coordinamos traslados desde el Aeropuerto Internacional Augusto C. Sandino, en Managua, por un costo adicional. Envíanos la fecha, la hora y el número de pasajeros para cotizarlo.'],
    en: ['Can you arrange a ride from the airport?', 'Yes, we can arrange a transfer from Augusto C. Sandino International Airport in Managua for an extra charge. Send us the date, time and number of passengers for a quote.'],
  },
  {
    es: ['¿Dónde queda el hostal en León?', 'Estamos en el barrio El Calvario, del CDI Gota de Leche 80 metros al este. El centro histórico está a unos 10 minutos a pie y la Catedral de León a unos 15 minutos.'],
    en: ['Where in León is the hostel?', 'We are in the El Calvario neighborhood, 80 meters east of CDI Gota de Leche. The historic center is about a 10-minute walk away and León Cathedral is around 15 minutes on foot.'],
  },
]