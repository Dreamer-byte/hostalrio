import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, Check, ChevronDown, Globe, Menu } from 'lucide-react'
import { moreLinks, navigation, pageLink } from './hotel'
import { Brand, Dialog, WhatsAppLink, useLanguage } from './ui'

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
          <WhatsAppLink className="button-forest w-full" />
        </Dialog>
      )}
    </header>
  )
}

export function Hero() {
  const lang = useLanguage()
  const es = lang === 'es'
  const pool = {
    image: '/images/pool/el-rio-pool-01',
    alt: es ? 'Piscina cubierta con mural en El Río' : 'Covered pool with mural at El Río',
  }

  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title">
      <div className="cover-art" aria-hidden="true">
        <img
          src={`${pool.image}-1600.webp`}
          srcSet={`${pool.image}-480.webp 480w, ${pool.image}-960.webp 960w, ${pool.image}-1600.webp 1600w`}
          sizes="100vw"
          width="1600"
          height="1200"
          fetchPriority="high"
          decoding="async"
          alt=""
        />
      </div>
      <div className="page-width hero-layout">
        <div className="hero-copy">
          <p className="eyebrow enter">{es ? 'Hostal en León, Nicaragua' : 'Hostel in León, Nicaragua'}</p>
          <h1 id="hero-title">
            <span className="enter">{es ? 'Un lugar para bajar' : 'A place to'}</span>{' '}
            <em className="enter">{es ? 'el ritmo.' : 'slow down.'}</em>
          </h1>
          <p className="hero-description enter">
            {es
              ? 'Descubre El Río: habitaciones privadas y compartidas, piscina, jardín y comida para disfrutar a tu ritmo.'
              : 'Discover El Río: private and shared rooms, a pool, garden and food to enjoy at your own pace.'}
          </p>
          <div className="hero-actions enter flex">
            <a className="button button-gold" href={pageLink(lang, 'reserva')}>
              {es ? 'Consultar estancia' : 'Book your stay'} <ArrowDown size={18} />
            </a>
            <a href={pageLink(lang, 'habitaciones')} className="button button-glass">
              {es ? 'Ver habitaciones' : 'Explore rooms'} <ArrowDown size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
