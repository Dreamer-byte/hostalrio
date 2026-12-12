import { useState } from 'react'
import { CalendarDays, ChevronDown, Minus, Plus } from 'lucide-react'
import { photos, price, rooms, whatsapp, type Currency, type Room } from './hotel'
import { Dialog, WhatsAppIcon, useLanguage } from './ui'

// Hotel dates are calendar days in Managua, independent of the guest's time zone.
const localDay = () => new Date(Date.now() - 6 * 3_600_000).toISOString().slice(0, 10)
const nextDay = (date: string) => new Date(Date.parse(date) + 86_400_000).toISOString().slice(0, 10)

function DateField({ label, min, value, required, setValue }: {
  label: string
  min: string
  value: string
  required: boolean
  setValue: (date: string) => void
}) {
  const lang = useLanguage()
  return (
    <label className="field">
      {label}
      <span className="relative">
        <input type="date" min={min} required={required} value={value} onChange={(event) => setValue(event.target.value)} />
        {!value && (
          <span className="date-hint" aria-hidden="true">
            {lang === 'es' ? 'Elegir fecha' : 'Choose date'} <CalendarDays size={17} />
          </span>
        )}
      </span>
    </label>
  )
}

export function Reservation({ initialRoom, currency, close }: {
  initialRoom: Room | null
  currency: Currency
  close: () => void
}) {
  const lang = useLanguage()
  const es = lang === 'es'
  const [room, setRoom] = useState(initialRoom)
  const [arrival, setArrival] = useState('')
  const [departure, setDeparture] = useState('')
  const [guests, setGuests] = useState(room?.perBed ? 1 : 2)
  const [today] = useState(localDay)
  const title = initialRoom?.[lang].name ?? (es ? 'Planea tu estancia' : 'Plan your stay')
  const next = nextDay(arrival || today)

  function changeArrival(date: string) {
    setArrival(date)
    if (date && (!departure || departure <= date)) setDeparture(nextDay(date))
    if (!date) setDeparture('')
  }

  function formatDate(date: string) {
    return new Date(`${date}T00:00:00Z`).toLocaleDateString(es ? 'es-NI' : 'en-US', {
      timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric',
    })
  }

  const message = [
    es ? '¡Hola, El Río! Me gustaría reservar en León.' : 'Hi, El Río! I would like to book a stay in León.',
    room && `${es ? 'Habitación' : 'Room'}: ${room[lang].name}`,
    arrival && `${es ? 'Entrada' : 'Check-in'}: ${formatDate(arrival)}`,
    departure && `${es ? 'Salida' : 'Check-out'}: ${formatDate(departure)}`,
    `${es ? 'Huéspedes' : 'Guests'}: ${guests}`,
    es ? '¿Me confirman la disponibilidad y el precio total, por favor?' : 'Could you confirm availability and the total price, please?',
  ].filter(Boolean).join('\n')

  return (
    <Dialog className={`booking-dialog ${initialRoom ? 'with-photo' : ''}`} label={title} close={close}>
      {initialRoom && (
        <img className="booking-photo" src={`/images/${initialRoom.image}.webp`} alt={photos[initialRoom.image][lang]} />
      )}
      <div className="booking-body">
        <p className="eyebrow">{es ? 'Reserva directa' : 'Direct booking'}</p>
        <h2>{title}</h2>
        <p className="description">
          {initialRoom?.[lang].description ?? (es
            ? 'Cuéntanos cuándo vienes y te confirmaremos la disponibilidad por WhatsApp.'
            : 'Tell us when you are coming and we will confirm availability on WhatsApp.')}
        </p>
        {initialRoom && (
          <p className="booking-rate">
            <strong>{price(initialRoom, currency)}</strong>{' '}
            {initialRoom.perBed && (es ? 'por cama ' : 'per bed ')}
            {es ? 'por noche · Tarifa orientativa' : 'per night · Indicative rate'}
          </p>
        )}
        <form className="booking-form" action={whatsapp} method="get" target="_blank" rel="noopener noreferrer">
          <input type="hidden" name="text" value={message} />
          {!initialRoom && (
            <label className="field">
              {es ? 'Habitación' : 'Room'}
              <span className="relative flex items-center">
                <select
                  value={room?.image ?? ''}
                  onChange={(event) => {
                    const chosen = rooms.find((item) => item.image === event.target.value) ?? null
                    setRoom(chosen)
                    if (chosen) setGuests((amount) => Math.min(amount, chosen.capacity))
                  }}
                >
                  <option value="">{es ? 'Sin preferencia' : 'No preference'}</option>
                  {rooms.map((item) => <option key={item.image} value={item.image}>{item[lang].name}</option>)}
                </select>
                <ChevronDown size={18} className="pointer-events-none absolute right-4" />
              </span>
            </label>
          )}
          <div className="booking-dates grid grid-cols-2 gap-3">
            <DateField label={es ? 'Llegada' : 'Check-in'} min={today} value={arrival} setValue={changeArrival} required={!!departure} />
            <DateField label={es ? 'Salida' : 'Check-out'} min={next} value={departure} setValue={setDeparture} required={!!arrival} />
          </div>
          <div className="guest-picker flex items-center justify-between">
            <span>{es ? 'Huéspedes' : 'Guests'}</span>
            <div className="flex items-center gap-2">
              <button
                type="button" className="circle-button" disabled={guests === 1}
                aria-label={es ? 'Quitar huésped' : 'Remove guest'} onClick={() => setGuests(guests - 1)}
              >
                <Minus size={18} />
              </button>
              <output className="w-7 text-center text-base tabular-nums" aria-label={es ? 'Huéspedes' : 'Guests'}>{guests}</output>
              <button
                type="button" className="circle-button" disabled={guests >= (room?.capacity ?? 18)}
                aria-label={es ? 'Añadir huésped' : 'Add guest'} onClick={() => setGuests(guests + 1)}
              >
                <Plus size={18} />
              </button>
            </div>
          </div>
          <button className="button button-forest w-full" type="submit">
            <WhatsAppIcon /> {es ? 'Consultar por WhatsApp' : 'Inquire on WhatsApp'}
          </button>
          <p className="booking-note text-center">
            {es ? 'Fechas opcionales. La reserva se confirma en el chat.' : 'Dates are optional. Your booking is confirmed in the chat.'}
          </p>
        </form>
      </div>
    </Dialog>
  )
}