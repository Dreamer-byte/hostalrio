import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown, Globe, Menu, Pause, Play } from 'lucide-react'
import { curatedPhotos, moreLinks, navigation, pageLink } from './hotel'
import { Brand, Dialog, useLanguage } from './ui'
import { advanceCarouselIndex, shouldAutoplay } from './carousel'

const heroPhotos = ['el-rio-pool-01', 'el-rio-garden-01', 'el-rio-room-general-01', 'el-rio-food-01']
  .map((id) => curatedPhotos.find((photo) => photo.id === id && photo.approved))
  .filter((photo) => photo !== undefined)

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
          <button type="button" className="button nav-reserve" onClick={reserve}>
            {es ? 'Consultar' : 'Ask us'} <ArrowUpRight size={18} />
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
          <button className="button button-forest w-full" type="button" onClick={() => { closeMenu(); reserve() }}>
            {es ? 'Consultar estancia' : 'Ask about a stay'}
          </button>
        </Dialog>
      )}
    </header>
  )
}

export function Hero({ reserve }: { reserve: () => void }) {
  const lang = useLanguage()
  const es = lang === 'es'
  const section = useRef<HTMLElement>(null)
  const [index, setIndex] = useState(0)
  const [previousIndex, setPreviousIndex] = useState<number | null>(null)
  const [visible, setVisible] = useState(true)
  const [pageVisible, setPageVisible] = useState(true)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [paused, setPaused] = useState(false)
  const autoplay = shouldAutoplay(heroPhotos.length, visible, pageVisible, paused, reducedMotion)

  useEffect(() => {
    const element = section.current
    if (!element || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .2 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const updateVisibility = () => setPageVisible(document.visibilityState === 'visible')
    updateVisibility()
    document.addEventListener('visibilitychange', updateVisibility)
    return () => document.removeEventListener('visibilitychange', updateVisibility)
  }, [])

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (previousIndex === null) return
    const timer = window.setTimeout(() => setPreviousIndex(null), 760)
    return () => window.clearTimeout(timer)
  }, [previousIndex])

  useEffect(() => {
    if (!autoplay) return
    const timer = window.setTimeout(() => {
      setPreviousIndex(index)
      setIndex((currentIndex) => advanceCarouselIndex(currentIndex, 1, heroPhotos.length))
    }, 4500)
    return () => window.clearTimeout(timer)
  }, [autoplay, index])

  function step(direction: number) {
    if (heroPhotos.length < 2) return
    setPreviousIndex(index)
    setIndex((currentIndex) => advanceCarouselIndex(currentIndex, direction, heroPhotos.length))
  }

  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title" ref={section}>
      <div className="cover-art" aria-hidden="true">
        {heroPhotos.map((photo, photoIndex) => {
          if (photoIndex !== index && photoIndex !== previousIndex) return null
          const largest = photo.sources[photo.sources.length - 1]
          return (
            <img
              key={photo.id}
              className={`cover-slide ${photoIndex === previousIndex ? 'is-leaving' : photoIndex === index && previousIndex !== null ? 'is-incoming' : 'is-current'}`}
              src={largest.src}
              srcSet={photo.sources.map((source) => `${source.src} ${source.width}w`).join(', ')}
              sizes="100vw"
              width={largest.width}
              height={largest.height}
              fetchPriority={photoIndex === 0 ? 'high' : undefined}
              decoding="async"
              alt=""
            />
          )
        })}
      </div>
      <div className="page-width hero-layout">
        <div className="hero-copy">
          <p className="eyebrow enter">{es ? 'Hostal en León, Nicaragua' : 'Hostel in León, Nicaragua'}</p>
          <h1 id="hero-title">
            <span className="hero-brand-title enter">Hostal El Río</span>
            <span className="hero-tagline enter">{es ? 'Un lugar para bajar el ritmo.' : 'A place to slow down.'}</span>
          </h1>
          <p className="hero-description enter">
            {es
              ? 'Habitaciones privadas y compartidas, piscina, jardín y comida en León.'
              : 'Private and shared rooms, a pool, garden and food in León.'}
          </p>
          <div className="hero-actions enter flex">
            <button className="button button-gold" type="button" onClick={reserve}>
              {es ? 'Consultar estancia' : 'Ask about a stay'} <ArrowUpRight size={18} />
            </button>
            <a href={pageLink(lang, 'habitaciones')} className="button button-glass">
              {es ? 'Ver habitaciones' : 'Explore rooms'} <ArrowDown size={18} />
            </a>
          </div>
        </div>
        {heroPhotos.length > 1 && (
          <div className="hero-carousel-controls" role="group" aria-label={es ? 'Fotos de portada' : 'Cover photos'}>
            <span className="hero-slide-count" aria-label={es ? `Foto ${index + 1} de ${heroPhotos.length}` : `Photo ${index + 1} of ${heroPhotos.length}`}>
              {String(index + 1).padStart(2, '0')} <span>/ {String(heroPhotos.length).padStart(2, '0')}</span>
            </span>
            <button className="hero-slide-button" type="button" aria-label={es ? 'Foto anterior' : 'Previous photo'} onClick={() => step(-1)}>
              <ArrowLeft size={18} />
            </button>
            <button className="hero-slide-button" type="button" aria-label={es ? 'Foto siguiente' : 'Next photo'} onClick={() => step(1)}>
              <ArrowRight size={18} />
            </button>
            <button className="hero-slide-button hero-pause-button" type="button" aria-pressed={paused} onClick={() => setPaused((value) => !value)} aria-label={paused ? (es ? 'Reanudar carrusel' : 'Resume carousel') : (es ? 'Pausar carrusel' : 'Pause carousel')}>
              {paused ? <Play size={16} /> : <Pause size={16} />}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
