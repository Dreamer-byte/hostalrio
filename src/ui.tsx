import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { KeyboardEvent, ReactNode, TouchEvent } from 'react'
import { useInView } from 'motion/react'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { advanceCarouselIndex, clampCarouselIndex } from './carousel'
import { hotel, inquiry, pageLink, whatsapp, type Language } from './hotel'

export const LanguageContext = createContext<Language>('es')
export const useLanguage = () => useContext(LanguageContext)

export function Brand({ onClick }: { onClick?: () => void }) {
  const lang = useLanguage()
  return (
    <a href={pageLink(lang, 'inicio')} className="brand" aria-label={hotel.name} onClick={onClick}>
      <img
        className="brand-logo"
        src="/logo-192.png"
        srcSet="/logo-96.png 1x, /logo-192.png 2x"
        width="192"
        height="192"
        alt=""
      />
      <span className="brand-lockup" aria-hidden="true">
        <span className="brand-name">Hostal El Río</span>
        <span className="brand-location">León, Nicaragua</span>
      </span>
    </a>
  )
}

export function WhatsAppIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  )
}

export function WhatsAppLink({ message, children, className = 'button-gold' }: {
  message?: string
  children?: ReactNode
  className?: string
}) {
  const lang = useLanguage()
  return (
    <a
      className={`button ${className}`}
      href={`${whatsapp}?text=${encodeURIComponent(message ?? inquiry[lang])}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      <WhatsAppIcon />
      {children ?? (lang === 'es' ? 'Reservar por WhatsApp' : 'Book on WhatsApp')}
    </a>
  )
}

export function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path fill="#4285f4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.07 5.07 0 0 1-2.2 3.32v2.76h3.57c2.09-1.93 3.27-4.77 3.27-8.09z" />
      <path fill="#34a853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.76c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.54H2.18v2.84A11 11 0 0 0 12 23z" />
      <path fill="#fbbc05" d="M5.84 14.1a6.54 6.54 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88z" />
      <path fill="#ea4335" d="M12 5.36c1.62 0 3.06.56 4.21 1.64l3.15-3.15A10.56 10.56 0 0 0 12 1a11 11 0 0 0-9.82 6.06L5.84 9.9C6.71 7.29 9.14 5.36 12 5.36z" />
    </svg>
  )
}

export function Reveal({ children, className, delay = 0 }: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const seen = useInView(ref, { once: true, margin: '0px 0px 3% 0px' })
  return (
    <div ref={ref} className={className} data-revealed={seen} style={{ animationDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

export function useCarousel(length: number, start = 0) {
  const count = Math.max(0, length)
  const [storedIndex, setIndex] = useState(() => clampCarouselIndex(start, count))
  const touch = useRef<[number, number] | null>(null)
  const index = clampCarouselIndex(storedIndex, count)
  useEffect(() => setIndex((current) => clampCarouselIndex(current, count)), [count])
  const step = useCallback((direction: number) => {
    if (count < 2) return
    setIndex((current) => advanceCarouselIndex(current, direction, count))
  }, [count])
  const handlers = {
    onKeyDown(event: KeyboardEvent<HTMLElement>) {
      if (count > 1 && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
        event.preventDefault()
        step(event.key === 'ArrowLeft' ? -1 : 1)
      }
    },
    onTouchStart(event: TouchEvent<HTMLElement>) {
      const { clientX, clientY } = event.touches[0]
      touch.current = event.touches.length === 1 ? [clientX, clientY] : null
    },
    onTouchEnd(event: TouchEvent<HTMLElement>) {
      if (!touch.current) return
      const dx = event.changedTouches[0].clientX - touch.current[0]
      const dy = event.changedTouches[0].clientY - touch.current[1]
      touch.current = null
      if (count > 1 && Math.abs(dx) > 48 && Math.abs(dx) > 1.6 * Math.abs(dy)) step(dx > 0 ? -1 : 1)
    },
  }
  return { index, length: count, step, handlers }
}

type Carousel = ReturnType<typeof useCarousel>

export function SlideCount({ index, length }: Carousel) {
  if (length < 2) return null
  return (
    <div className="slide-count" aria-hidden="true">
      <span>{String(index + 1).padStart(2, '0')}</span>
      <span className="slide-track"><span style={{ transform: `scaleX(${(index + 1) / length})` }} /></span>
      <span>{String(length).padStart(2, '0')}</span>
    </div>
  )
}

export function SlideButtons({ slider, reviews = false }: { slider: Carousel; reviews?: boolean }) {
  const es = useLanguage() === 'es'
  const subject = reviews ? (es ? 'Opinión' : 'review') : (es ? 'Imagen' : 'image')
  if (slider.length < 2) return null
  return (
    <div className="slide-buttons flex items-center gap-3">
      <button type="button" className="circle-button" aria-label={es ? `${subject} anterior` : `Previous ${subject}`} onClick={() => slider.step(-1)}>
        <ArrowLeft />
      </button>
      <button type="button" className="circle-button" aria-label={es ? `${subject} siguiente` : `Next ${subject}`} onClick={() => slider.step(1)}>
        <ArrowRight />
      </button>
    </div>
  )
}

export function Dialog({ children, className, label, close, onKeyDown }: {
  children: ReactNode
  className: string
  label: string
  close: () => void
  onKeyDown?: (event: KeyboardEvent<HTMLElement>) => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const lang = useLanguage()
  useLayoutEffect(() => {
    const element = ref.current!
    element.showModal()
    // Close while the dialog is still mounted so focus returns to its trigger.
    return () => element.close()
  }, [])

  function handleKey(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== 'Tab') return onKeyDown?.(event)
    const targets = event.currentTarget.querySelectorAll<HTMLElement>(
      'button:enabled, a[href], input:enabled:not([type="hidden"]), select:enabled',
    )
    const first = targets[0]
    const last = targets[targets.length - 1]
    if (event.target === (event.shiftKey ? first : last)) {
      event.preventDefault()
      const next = event.shiftKey ? last : first
      next.focus()
    }
  }

  return (
    <dialog
      ref={ref}
      className={`dialog ${className}`}
      aria-label={label}
      onKeyDown={handleKey}
      onCancel={(event) => { event.preventDefault(); close() }}
      onClick={(event) => { if (event.target === event.currentTarget) close() }}
    >
      <div className="dialog-content">
        <button className="circle-button close-dialog" type="button" aria-label={lang === 'es' ? 'Cerrar' : 'Close'} onClick={close}>
          <X size={21} />
        </button>
        {children}
      </div>
    </dialog>
  )
}
