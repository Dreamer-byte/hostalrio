import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, Check, ChevronDown, Globe, Menu } from 'lucide-react'
import { moreLinks, navigation, pageLink, scenes } from './hotel'
import { Brand, Dialog, SlideButtons, SlideCount, WhatsAppLink, useCarousel, useLanguage } from './ui'

function LanguagePicker({ section }: { section: string }) {
  const lang = useLanguage()
  const [open, setOpen] = useState(false)
  const container = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const clickAway = (event: Event) => {
      if (!container.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', clickAway)
    document.addEventListener('focusin', clickAway)
    return () => {
      document.removeEventListener('pointerdown', clickAway)
      document.removeEventListener('focusin', clickAway)
    }
  }, [open])

  return (
    <div
      ref={container}
      className="language relative"
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setOpen(false)
          trigger.current?.focus()
        }
      }}
    >
      <button
        type="button"
        className="language-toggle"
        aria-expanded={open}
        aria-label={lang === 'es' ? 'ES, cambiar idioma' : 'EN, change language'}
        ref={trigger}
        onClick={() => setOpen(!open)}
      >
        <Globe size={18} />
        {lang.toUpperCase()}
        <ChevronDown size={14} />
      </button>
      <div className="language-options" inert={!open}>
        {(['es', 'en'] as const).map((value) => (
          <a
            href={`${value === 'es' ? '/' : '/en/'}${section === 'inicio' ? '' : `#${section}`}`}
            lang={value}
            hrefLang={value}
            key={value}
            aria-current={lang === value ? 'true' : undefined}
            onClick={(event) => {
              if (value === lang) {
                event.preventDefault()
                trigger.current?.focus()
              }
              setOpen(false)
            }}
          >
            {value === 'es' ? 'Español' : 'English'}
            {lang === value && <Check size={16} />}
          </a>
        ))}
      </div>
    </div>
  )
}

export function Header({ reserve }: { reserve: () => void }) {
  const lang = useLanguage()
  const es = lang === 'es'
  const [section, setSection] = useState('inicio')
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)
  const closeMenu = () => setMenu(false)

  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>('main > section[id]')]
    let frame = 0
    function update() {
      const active = sections.filter((element) => element.getBoundingClientRect().top <= 135)
      setSection(active[active.length - 1]?.id ?? 'inicio')
      setScrolled(window.scrollY > 32)
      frame = 0
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    function resize() {
      if (window.innerWidth >= 1024) setMenu(false)
      schedule()
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', resize)
    }
  }, [])

  function navLinks(mobile = false) {
    return (mobile ? [...navigation, ...moreLinks] : navigation).map((item) => (
      <a
        key={item.id}
        href={pageLink(lang, item.id)}
        className="nav-link"
        aria-current={section === item.id ? 'location' : undefined}
        onClick={mobile ? closeMenu : undefined}
      >
        {item[lang]}
      </a>
    ))
  }

  const label = es ? 'Navegación principal' : 'Main navigation'
  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="page-width header-inner">
        <Brand />
        <nav className="desktop-nav hidden lg:flex" aria-label={label}>{navLinks()}</nav>
        <div className="header-actions flex items-center">
          <LanguagePicker section={section} />
          <button type="button" className="button nav-reserve" onClick={reserve} aria-haspopup="dialog">
            {es ? 'Reservar' : 'Book now'} <ArrowUpRight size={18} />
          </button>
          <button
            type="button"
            aria-label={es ? 'Abrir menú' : 'Open menu'}
            aria-haspopup="dialog"
            aria-expanded={menu}
            className="menu-toggle grid size-11 place-items-center lg:hidden"
            onClick={() => setMenu(true)}
          >
            <Menu size={25} />
          </button>
        </div>
      </div>
      {menu && (
        <Dialog className="menu-dialog" label={label} close={closeMenu}>
          <Brand onClick={closeMenu} />
          <nav aria-label={label} className="flex flex-col">{navLinks(true)}</nav>
          <WhatsAppLink className="button-forest w-full" />
        </Dialog>
      )}
    </header>
  )
}

export function Scene({ id, alt, cover = false, active = false, primary = false }: {
  id: string
  alt: string
  cover?: boolean
  active?: boolean
  primary?: boolean
}) {
  return (
    <picture className={cover ? 'cover-scene' : 'feature-scene'} data-active={active}>
      {primary && (
        <source
          media="(max-aspect-ratio: 4/5)" type="image/avif"
          srcSet="/images/hamaca-phone.avif 520w, /images/hamaca-740.avif 740w, /images/hamaca-vertical.avif 864w" sizes="100vw"
        />
      )}
      {cover && (
        <source
          media="(max-aspect-ratio: 4/5)" sizes="100vw"
          srcSet={`/images/${id}-phone.webp ${primary ? 520 : 600}w, /images/${id}-vertical.webp ${primary ? 864 : 960}w`}
        />
      )}
      {primary && <source type="image/avif" sizes="100vw" srcSet="/images/hamaca-960.avif 960w, /images/hamaca-1600.avif 1600w, /images/hamaca-2400.avif 2400w" />}
      <img
        src={`/images/${id}-1600.webp`}
        srcSet={[960, 1600, 2400].map((size) => `/images/${id}-${size}.webp ${size}w`).join(', ')}
        sizes={cover ? '100vw' : '(min-width: 900px) 50vw, 100vw'}
        width={1600}
        height={900}
        loading={primary ? 'eager' : 'lazy'}
        fetchPriority={primary ? 'high' : 'low'}
        alt={alt}
      />
    </picture>
  )
}

export function Hero() {
  const lang = useLanguage()
  const es = lang === 'es'
  const slider = useCarousel(scenes.length)
  const [primed, setPrimed] = useState(false)
  const [shown, setShown] = useState(0)
  const art = useRef<HTMLDivElement>(null)

  // Fetch the alternate covers on intent, keeping the old photo until the next loads.
  const available = primed || slider.index || shown ? scenes : scenes.slice(0, 1)
  useEffect(() => {
    const next = art.current!.querySelectorAll('img')[slider.index]
    const reveal = () => setShown(slider.index)
    if (next.complete) reveal()
    else next.addEventListener('load', reveal)
    return () => next.removeEventListener('load', reveal)
  }, [slider.index])

  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title" {...slider.handlers}>
      <div className="cover-art" ref={art} aria-hidden="true">
        {available.map(({ id }, i) => <Scene key={id} id={id} alt="" cover active={shown === i} primary={i === 0} />)}
      </div>
      <div className="page-width hero-layout">
        <div className="hero-copy">
          <p className="eyebrow enter">León, Nicaragua</p>
          <h1 id="hero-title">
            <span className="enter">{es ? 'Hostal y Restaurante' : 'Hostel & Restaurant'}</span>{' '}
            <em className="enter">El Río</em>
          </h1>
          <p className="hero-description enter">
            {es
              ? <>Un rincón tranquilo con piscina y cocina local, a solo <span>10 minutos a pie</span> del centro histórico de León.</>
              : <>A quiet retreat with a pool and local cooking, just a <span>10-minute walk</span> from the historic center of León.</>}
          </p>
          <div className="hero-actions enter flex">
            <WhatsAppLink />
            <a href={pageLink(lang, 'habitaciones')} className="button button-glass">
              {es ? 'Ver habitaciones' : 'Explore rooms'} <ArrowDown size={18} />
            </a>
          </div>
        </div>
        <div
          className="hero-controls enter flex items-center justify-between"
          role="group" aria-label={es ? 'Portada' : 'Cover images'}
          onPointerEnter={() => setPrimed(true)} onFocus={() => setPrimed(true)}
        >
          <span className="sr-only" aria-live="polite" aria-atomic="true">
            {slider.index + 1} / {scenes.length}. {es ? 'Imagen ilustrativa' : 'Illustrative image'}: {scenes[slider.index][lang]}
          </span>
          <SlideCount {...slider} />
          <SlideButtons slider={slider} />
        </div>
      </div>
    </section>
  )
}