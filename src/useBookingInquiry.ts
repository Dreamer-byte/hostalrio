import { useMemo, useState } from 'react'
import { bookingMessage, managuaToday } from './booking'
import type { Language, Room } from './hotel'

export function useBookingInquiry(language: Language) {
  const [roomId, setRoomId] = useState<Room['id'] | null>(null)
  const [arrival, setArrival] = useState('')
  const [departure, setDeparture] = useState('')
  const [guests, setGuests] = useState(1)
  const [today] = useState(managuaToday)
  const message = useMemo(
    () => bookingMessage({ language, roomId, arrival, departure, guests }),
    [language, roomId, arrival, departure, guests],
  )
  return { roomId, setRoomId, arrival, setArrival, departure, setDeparture, guests, setGuests, today, message }
}

export type BookingInquiry = ReturnType<typeof useBookingInquiry>
