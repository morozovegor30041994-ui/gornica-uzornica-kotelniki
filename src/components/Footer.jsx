import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { contacts, nav } from '../data.js'
import Ornament from './Ornament.jsx'
import { Button, SplitText } from './ui.jsx'

export default function Footer() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-30%', '0%'])
  const rot = useTransform(scrollYProgress, [0, 1], [-90, 0])
  return (
    <footer ref={ref} className="footer">
      <motion.div className="footer-inner" style={{ y }}>
        <motion.div className="footer-orn" style={{ rotate: rot }}>
          <Ornament size={520} width={0.6} />
        </motion.div>
        <div className="container">
          <div className="footer-cta">
            <SplitText as="h2" className="display light" text={['Приходите', 'в _гости']} />
            <div className="footer-cta-side">
              <p>Покажем группы, познакомим с воспитателями и расскажем о программе. Экскурсия — бесплатно и без обязательств.</p>
              <Button to="/contacts">Записаться на экскурсию</Button>
            </div>
          </div>
          <div className="footer-grid">
            <div>
              <p className="footer-label">Адрес</p>
              <p>{contacts.address}<br />{contacts.complex}</p>
              <p className="footer-metro">
                {contacts.metro.map((m) => (
                  <span key={m.name}><i />{m.name} · {m.dist}</span>
                ))}
              </p>
            </div>
            <div>
              <p className="footer-label">Связаться</p>
              <p>
                <a href={contacts.phoneHref} className="ulink">{contacts.phone}</a>
                <br />
                <a href={contacts.phoneFreeHref} className="ulink">{contacts.phoneFree}</a> <small>бесплатно</small>
              </p>
              <p>
                <a href={contacts.telegram} target="_blank" rel="noreferrer" className="ulink">Telegram</a> · <a href={contacts.max} target="_blank" rel="noreferrer" className="ulink">MAX</a>
              </p>
            </div>
            <div>
              <p className="footer-label">Часы работы</p>
              <p>{contacts.hours}</p>
              <p className="muted">{contacts.hoursNote}</p>
            </div>
            <div>
              <p className="footer-label">Разделы</p>
              <ul className="footer-nav">
                {nav.map((n) => (
                  <li key={n.to}><Link to={n.to} className="ulink">{n.label}</Link></li>
                ))}
              </ul>
            </div>
          </div>
          <div className="footer-word">Горница-Узорница</div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Детский сад «Горница-Узорница» · Котельники</span>
            <a href={contacts.tour} target="_blank" rel="noreferrer" className="ulink">Виртуальный тур 360°</a>
          </div>
        </div>
      </motion.div>
    </footer>
  )
}
