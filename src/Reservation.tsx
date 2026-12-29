import { useEffect, useRef, useState, type FormEvent } from 'react'
import { CalendarDays, Minus, Plus } from 'lucide-react'
import { rooms, whatsapp, type Room } from './hotel'
import { nextIsoDate, validateBooking } from './booking'
import { Dialog, WhatsAppIcon, useLanguage } from './ui'
import type { BookingInquiry } from './useBookingInquiry'

function BookingForm({ inquiry, formId }: { inquiry: BookingInquiry; formId: string }) {
  const language = useLanguage()
  const es = language === 'es'
  const { roomId, setRoomId, arrival, setArrival, departure, setDeparture, guests, setGuests, today, message } = inquiry
  const [errors, setErrors] = useState<ReturnType<typeof validateBooking>['errors']>({})
  const errorSummary = useRef<HTMLParagraphElement>(null)
  const nextDate = nextIsoDate(arrival || today)

  function submit(event: FormEvent<HTMLFormElement>) {
    const result = validateBooking({ language, roomId, arrival, departure, guests }, today)
    setErrors(result.errors)
    if (!result.valid) event.preventDefault()
  }

  useEffect(() => {
    if (Object.keys(errors).length) errorSummary.current?.focus()
  }, [errors])

  return (
    <>
      <form className="booking-form" action={whatsapp} method="get" target="_blank" rel="noopener noreferrer" onSubmit={submit}>
        <input type="hidden" name="text" value={message} />
        {Object.keys(errors).length > 0 && (
          <p ref={errorSummary} className="booking-error-summary" tabIndex={-1} role="alert">
            {Object.values(errors).join(' ')}
          </p>
        )}
        <label className="field booking-room">
          {es ? 'Habitación' : 'Room'}
          <select value={roomId ?? ''} onChange={(event) => setRoomId((rooms.find((item) => item.id === event.target.value)?.id ?? null) as Room['id'] | null)}>
            <option value="">{es ? 'Sin preferencia' : 'No preference'}</option>
            {rooms.map((item) => <option key={item.id} value={item.id}>{item[language].name}</option>)}
          </select>
        </label>
        <label className="field">
          {es ? 'Llegada' : 'Arrival'}
          <span className="booking-date-wrap">
            <input type="date" name="arrival" min={today} value={arrival} aria-invalid={Boolean(errors.arrival)} aria-describedby={errors.arrival ? `${formId}-arrival-error` : undefined} onChange={(event) => setArrival(event.target.value)} />
            {!arrival && <span className="date-hint" aria-hidden="true">{es ? 'Elegir fecha' : 'Choose date'} <CalendarDays size={17} /></span>}
          </span>
          {errors.arrival && <span id={`${formId}-arrival-error`} className="field-error">{errors.arrival}</span>}
        </label>
        <label className="field">
          {es ? 'Salida' : 'Departure'}
          <span className="booking-date-wrap">
            <input type="date" name="departure" min={nextDate} value={departure} aria-invalid={Boolean(errors.departure)} aria-describedby={errors.departure ? `${formId}-departure-error` : undefined} onChange={(event) => setDeparture(event.target.value)} />
            {!departure && <span className="date-hint" aria-hidden="true">{es ? 'Elegir fecha' : 'Choose date'} <CalendarDays size={17} /></span>}
          </span>
          {errors.departure && <span id={`${formId}-departure-error`} className="field-error">{errors.departure}</span>}
        </label>
        <div className="field guest-field">
          <span>{es ? 'Huéspedes' : 'Guests'}</span>
          <div className="guest-picker">
            <button type="button" className="circle-button" disabled={guests <= 1} aria-label={es ? 'Quitar huésped' : 'Remove guest'} onClick={() => setGuests((count) => Math.max(1, count - 1))}><Minus size={18} /></button>
            <output aria-live="polite" aria-label={es ? 'Número de huéspedes' : 'Number of guests'}>{guests}</output>
            <button type="button" className="circle-button" aria-label={es ? 'Añadir huésped' : 'Add guest'} onClick={() => setGuests((count) => count + 1)}><Plus size={18} /></button>
          </div>
          {errors.guests && <span className="field-error" role="alert">{errors.guests}</span>}
        </div>
        <button className="button button-forest booking-submit" type="submit">
          <WhatsAppIcon /> {es ? 'Consultar por WhatsApp' : 'Ask on WhatsApp'}
        </button>
      </form>
      <p className="booking-note">
        {es
          ? 'El hostal confirmará disponibilidad y tarifa. Esta consulta no confirma una reserva.'
          : 'The hostel will confirm availability and rates. This inquiry does not confirm a booking.'}
      </p>
    </>
  )
}

export function BookingBar({ inquiry }: { inquiry: BookingInquiry }) {
  const language = useLanguage()
  const es = language === 'es'
  const room = rooms.find((item) => item.id === inquiry.roomId) ?? null

  return (
    <section id="reserva" className="booking-bar" aria-labelledby="booking-title">
      <div className="page-width">
        <div className="booking-heading">
          <div>
            <p className="eyebrow">{es ? 'Consulta directa' : 'Direct inquiry'}</p>
            <h2 id="booking-title">{es ? 'Planea tu estancia' : 'Plan your stay'}</h2>
          </div>
          {room && <p className="booking-selected">{es ? 'Interés en' : 'Interested in'}: <strong>{room[language].name}</strong></p>}
        </div>
        <BookingForm inquiry={inquiry} formId="inline-booking" />
      </div>
    </section>
  )
}

export function BookingDialog({ inquiry, close }: { inquiry: BookingInquiry; close: () => void }) {
  const language = useLanguage()
  const es = language === 'es'
  const room = rooms.find((item) => item.id === inquiry.roomId) ?? null
  return (
    <Dialog className="booking-dialog with-photo" label={es ? 'Consultar disponibilidad' : 'Ask about availability'} close={close}>
      <div className="booking-dialog-media" aria-hidden="true">
        <img src="/images/editorial/el-rio-guest-garden-720.webp" width="720" height="1280" alt="" />
      </div>
      <div className="booking-dialog-body">
        <p className="eyebrow">{es ? 'Consulta directa' : 'Direct inquiry'}</p>
        <h2>{es ? 'Planea tu estancia' : 'Plan your stay'}</h2>
        <p>{room
          ? (es ? `Habitación seleccionada: ${room.es.name}.` : `Selected room: ${room.en.name}.`)
          : (es ? 'Cuéntanos cuándo quieres venir y te responderemos por WhatsApp.' : 'Tell us when you would like to visit and we will reply on WhatsApp.')}</p>
        <BookingForm inquiry={inquiry} formId="dialog-booking" />
      </div>
    </Dialog>
  )
}
