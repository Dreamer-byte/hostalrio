import { hotel, rooms, type Language, type Room } from './hotel'

export type BookingInput = {
  language: Language
  roomId: Room['id'] | null
  arrival: string
  departure: string
  guests: number
}

export function languageFromPath(path: string): Language {
  return /^\/en(?:\/|$)/.test(path) ? 'en' : 'es'
}

export function managuaToday(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Managua',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now)
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]))
  return `${values.year}-${values.month}-${values.day}`
}

export function isValidIsoDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const parsed = new Date(`${value}T00:00:00.000Z`)
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value
}

export function nextIsoDate(value: string) {
  if (!isValidIsoDate(value)) return ''
  const date = new Date(`${value}T00:00:00.000Z`)
  date.setUTCDate(date.getUTCDate() + 1)
  return date.toISOString().slice(0, 10)
}

export function validateBooking(input: BookingInput, today = managuaToday()) {
  const es = input.language === 'es'
  const errors: Partial<Record<'arrival' | 'departure' | 'guests', string>> = {}
  const hasDates = Boolean(input.arrival || input.departure)

  if (input.arrival && (!isValidIsoDate(input.arrival) || input.arrival < today)) {
    errors.arrival = es ? 'Elige una fecha de llegada válida.' : 'Choose a valid arrival date.'
  }
  if (input.departure && !isValidIsoDate(input.departure)) {
    errors.departure = es ? 'Elige una fecha de salida válida.' : 'Choose a valid departure date.'
  }
  if (hasDates && !input.arrival) {
    errors.arrival = es ? 'Indica la fecha de llegada.' : 'Enter an arrival date.'
  }
  if (hasDates && !input.departure) {
    errors.departure = es ? 'Indica la fecha de salida.' : 'Enter a departure date.'
  }
  if (input.arrival && input.departure && input.departure <= input.arrival) {
    errors.departure = es ? 'La salida debe ser después de la llegada.' : 'Departure must be after arrival.'
  }
  if (!Number.isInteger(input.guests) || input.guests < 1) {
    errors.guests = es ? 'El número de huéspedes debe ser al menos 1.' : 'Guest count must be at least 1.'
  }

  return { valid: Object.keys(errors).length === 0, errors }
}

export function bookingMessage(input: BookingInput) {
  const es = input.language === 'es'
  const room = rooms.find((item) => item.id === input.roomId)
  const lines = [
    es ? '¡Hola, El Río! Quisiera consultar disponibilidad.' : 'Hello, El Río! I would like to ask about availability.',
    room && `${es ? 'Habitación' : 'Room'}: ${room[input.language].name} (${room.id})`,
    input.arrival && `${es ? 'Llegada' : 'Arrival'}: ${input.arrival}`,
    input.departure && `${es ? 'Salida' : 'Departure'}: ${input.departure}`,
    `${es ? 'Huéspedes' : 'Guests'}: ${input.guests}`,
    es ? '¿Me pueden confirmar disponibilidad y tarifa actual?' : 'Could you confirm availability and the current rate?',
  ]
  return lines.filter(Boolean).join('\n')
}

export function bookingWhatsAppUrl(input: BookingInput) {
  const number = hotel.phone.replace(/\D/g, '')
  return `https://wa.me/${number}?text=${encodeURIComponent(bookingMessage(input))}`
}
