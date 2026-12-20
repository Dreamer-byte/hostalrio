import test from 'node:test'
import assert from 'node:assert/strict'
import { stat } from 'node:fs/promises'
import { resolve } from 'node:path'
import { createServer } from 'vite'

const server = await createServer({
  configFile: false,
  server: { middlewareMode: true },
  appType: 'custom',
  optimizeDeps: { noDiscovery: true, include: [], entries: ['src/booking.ts'] },
})
const booking = await server.ssrLoadModule('/src/booking.ts')
const carousel = await server.ssrLoadModule('/src/carousel.ts')
const hotel = await server.ssrLoadModule('/src/hotel.ts')

test('Managua dates use the local calendar day and advance across leap day', () => {
  assert.equal(booking.managuaToday(new Date('2026-12-21T05:30:00.000Z')), '2026-12-20')
  assert.equal(booking.nextIsoDate('2024-02-28'), '2024-02-29')
  assert.equal(booking.nextIsoDate('2024-02-29'), '2024-03-01')
})

test('ISO date parsing rejects impossible and malformed dates', () => {
  assert.equal(booking.isValidIsoDate('2026-12-20'), true)
  assert.equal(booking.isValidIsoDate('2026-02-30'), false)
  assert.equal(booking.isValidIsoDate('2026-2-03'), false)
  assert.equal(booking.nextIsoDate('invalid'), '')
})

test('booking dates are optional together, but valid and ordered when entered', () => {
  const base = { language: 'en', roomId: null, arrival: '', departure: '', guests: 1 }
  assert.equal(booking.validateBooking(base, '2026-12-20').valid, true)
  assert.equal(booking.validateBooking({ ...base, arrival: '2026-12-20', departure: '2026-12-21' }, '2026-12-20').valid, true)
  assert.equal(booking.validateBooking({ ...base, arrival: '2026-12-21', departure: '2026-12-22' }, '2026-12-20').valid, true)
  assert.equal(booking.validateBooking({ ...base, arrival: '2026-12-19', departure: '2026-12-22' }, '2026-12-20').errors.arrival, 'Choose a valid arrival date.')
  assert.equal(booking.validateBooking({ ...base, arrival: '2026-12-21', departure: '2026-12-21' }, '2026-12-20').errors.departure, 'Departure must be after arrival.')
  assert.equal(booking.validateBooking({ ...base, arrival: '2026-12-22', departure: '2026-12-21' }, '2026-12-20').errors.departure, 'Departure must be after arrival.')
  assert.ok(booking.validateBooking({ ...base, arrival: '2026-12-21' }, '2026-12-20').errors.departure)
  assert.ok(booking.validateBooking({ ...base, departure: '2026-12-22' }, '2026-12-20').errors.arrival)
})

test('guest count requires a positive integer', () => {
  const base = { language: 'es', roomId: null, arrival: '', departure: '', guests: 1 }
  assert.equal(booking.validateBooking({ ...base, guests: 0 }).valid, false)
  assert.equal(booking.validateBooking({ ...base, guests: -1 }).valid, false)
  assert.equal(booking.validateBooking({ ...base, guests: 1.5 }).valid, false)
  assert.equal(booking.validateBooking(base).valid, true)
})

test('room category and localized dates appear in a safely encoded WhatsApp link', () => {
  const url = booking.bookingWhatsAppUrl({ language: 'es', roomId: 'shared-dorm', arrival: '2026-12-21', departure: '2026-12-22', guests: 2 })
  const parsed = new URL(url)
  assert.equal(parsed.pathname, '/50583904004')
  assert.match(parsed.searchParams.get('text'), /shared-dorm/)
  assert.match(parsed.searchParams.get('text'), /Llegada: 2026-12-21/)
  assert.match(parsed.searchParams.get('text'), /Huéspedes: 2/)
  assert.match(booking.bookingMessage({ language: 'en', roomId: 'family', arrival: '', departure: '', guests: 1 }), /Family room \(family\)/)
  assert.match(booking.bookingMessage({ language: 'es', roomId: 'not-a-room', arrival: '', departure: '', guests: 1 }), /¿Me pueden confirmar disponibilidad y tarifa actual\?/)
  assert.match(url, /%C2%A1Hola/)
})

test('photo catalog has stable, localized entries with existing responsive assets', async () => {
  const ids = new Set()
  for (const photo of hotel.curatedPhotos) {
    assert.ok(!ids.has(photo.id), `duplicate photo id: ${photo.id}`)
    ids.add(photo.id)
    assert.ok(photo.sourceRef && photo.alt.es && photo.alt.en)
    assert.ok(['stay', 'pool', 'garden', 'food', 'life'].includes(photo.category))
    assert.ok(photo.sources.length > 0)
    for (const source of photo.sources) {
      assert.ok(source.width > 0 && source.height > 0)
      await stat(resolve('public', source.src.slice(1)))
    }
  }
  assert.equal(hotel.hotel.roomCount, 8)
  assert.deepEqual(hotel.rooms.map((room) => room.id), ['private-double', 'family', 'shared-dorm'])
})

test('language routing distinguishes the English route from Spanish fallbacks', () => {
  assert.equal(booking.languageFromPath('/en/'), 'en')
  assert.equal(booking.languageFromPath('/en'), 'en')
  assert.equal(booking.languageFromPath('/'), 'es')
  assert.equal(booking.languageFromPath('/english/'), 'es')
})

test('carousel index and stepping handle zero, one, and changing item counts', () => {
  assert.equal(carousel.clampCarouselIndex(8, 0), 0)
  assert.equal(carousel.advanceCarouselIndex(0, 1, 0), 0)
  assert.equal(carousel.advanceCarouselIndex(0, -1, 1), 0)
  assert.equal(carousel.clampCarouselIndex(4, 1), 0)
  assert.equal(carousel.advanceCarouselIndex(0, 1, 3), 1)
  assert.equal(carousel.advanceCarouselIndex(0, -1, 3), 2)
  assert.equal(carousel.advanceCarouselIndex(2, 1, 3), 0)
  assert.equal(carousel.clampCarouselIndex(5, 2), 1)
  assert.equal(carousel.shouldAutoplay(0, true, true, false, false), false)
  assert.equal(carousel.shouldAutoplay(1, true, true, false, false), false)
  assert.equal(carousel.shouldAutoplay(3, false, true, false, false), false)
  assert.equal(carousel.shouldAutoplay(3, true, false, false, false), false)
  assert.equal(carousel.shouldAutoplay(3, true, true, true, false), false)
  assert.equal(carousel.shouldAutoplay(3, true, true, false, true), false)
  assert.equal(carousel.shouldAutoplay(3, true, true, false, false), true)
})

test.after(async () => server.close())
