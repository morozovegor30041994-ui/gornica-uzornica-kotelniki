import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { Logo } from './Ornament.jsx'
import { contacts, nav } from '../data.js'
import { useReady } from './ui.jsx'

const ease = [0.76, 0, 0.24, 1]

export default function Header() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const ready = useReady()

  useMotionValueEvent(scrollY, 'change', (v) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(v > 40)
    setHidden(v > prev && v > 300)
  })

  useEffect(() => setOpen(false), [location.pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <>
      <motion.header
        className={`header ${scrolled ? 'scrolled' : ''} ${open ? 'menu-open' : ''}`}
        initial={{ y: -120 }}
        animate={{ y: ready && (!hidden || open) ? 0 : -120 }}
        transition={{ duration: 0.7, ease }}
      >
        <div className="container header-inner">
          <Link to="/" data-cursor="hover" aria-label="На главную">
            <Logo light={open} />
          </Link>
          <nav className="header-nav">
            {nav.slice(1).map((n) => (
              <NavLink key={n.to} to={n.to} className="nav-link" data-cursor="hover">
                {({ isActive }) => (
                  <>
                    {n.label}
                    {isActive && <motion.span layoutId="nav-underline" className="nav-underline" />}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
          <div className="header-actions">
            <a href={contacts.phoneHref} className="header-phone" data-cursor="hover">
              {contacts.phone}
            </a>
            <button className={`burger ${open ? 'active' : ''}`} onClick={() => setOpen(!open)} aria-label="Меню" data-cursor="hover">
              <span />
              <span />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="menu"
            initial={{ clipPath: 'circle(0% at 95% 4%)' }}
            animate={{ clipPath: 'circle(150% at 95% 4%)' }}
            exit={{ clipPath: 'circle(0% at 95% 4%)' }}
            transition={{ duration: 0.9, ease }}
          >
            <div className="container menu-inner">
              <nav className="menu-nav">
                {nav.map((n, i) => (
                  <div className="menu-mask" key={n.to}>
                    <motion.div
                      initial={{ y: '110%' }}
                      animate={{ y: 0 }}
                      exit={{ y: '110%' }}
                      transition={{ duration: 0.8, ease, delay: 0.25 + i * 0.05 }}
                    >
                      <NavLink to={n.to} className="menu-link" data-cursor="hover">
                        <span className="menu-num">0{i + 1}</span>
                        {n.label}
                      </NavLink>
                    </motion.div>
                  </div>
                ))}
              </nav>
              <motion.div className="menu-side" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: 0.6, duration: 0.8 }}>
                <p className="menu-label">Адрес</p>
                <p>{contacts.address}<br />{contacts.complex}</p>
                <p className="menu-label">Телефоны</p>
                <p>
                  <a href={contacts.phoneHref}>{contacts.phone}</a>
                  <br />
                  <a href={contacts.phoneFreeHref}>{contacts.phoneFree}</a>
                </p>
                <p className="menu-label">Мессенджеры</p>
                <p>
                  <a href={contacts.telegram} target="_blank" rel="noreferrer">Telegram</a> · <a href={contacts.max} target="_blank" rel="noreferrer">MAX</a>
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
