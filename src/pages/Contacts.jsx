import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { contacts } from '../data.js'
import Ornament from '../components/Ornament.jsx'
import { Button, Eyebrow, FadeUp, PageHero, SplitText, ease } from '../components/ui.jsx'

function Field({ label, ...props }) {
  return (
    <label className="field">
      <input placeholder=" " {...props} />
      <span>{label}</span>
    </label>
  )
}

export default function Contacts() {
  const [sent, setSent] = useState(false)
  const submit = (e) => {
    e.preventDefault()
    setSent(true)
  }
  return (
    <>
      <PageHero eyebrow="Контакты" title={['Ждём вас', '_на экскурсию']} text={`${contacts.address}, ${contacts.complex}. 400 метров от метро «Котельники».`} img="/photos/g8.webp" />

      <section className="section">
        <div className="container contacts-grid">
          <div className="contacts-info">
            <Eyebrow>Как связаться</Eyebrow>
            <div className="ci-list">
              {[
                ['Телефон', <a href={contacts.phoneHref} className="ulink">{contacts.phone}</a>],
                ['Бесплатно по России', <a href={contacts.phoneFreeHref} className="ulink">{contacts.phoneFree}</a>],
                ['Адрес', <>{contacts.address}<br />{contacts.complex}</>],
                ['Часы работы', <>{contacts.hours}<br /><small className="muted">{contacts.hoursNote}</small></>],
                ['Метро', contacts.metro.map((m) => <span key={m.name} className="metro"><i />{m.name} · {m.dist}<br /></span>)],
                ['Мессенджеры', <><a href={contacts.telegram} target="_blank" rel="noreferrer" className="ulink">Telegram</a> · <a href={contacts.max} target="_blank" rel="noreferrer" className="ulink">MAX</a></>],
              ].map(([k, v], i) => (
                <FadeUp key={k} delay={i * 0.06} className="ci">
                  <span className="ci-k">{k}</span>
                  <span className="ci-v">{v}</span>
                </FadeUp>
              ))}
            </div>
          </div>

          <FadeUp className="form-card">
            <Ornament size={260} className="form-orn" spin width={0.6} />
            <AnimatePresence mode="wait">
              {!sent ? (
                <motion.form key="f" onSubmit={submit} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}>
                  <SplitText as="h2" className="display-sm light" text={['Запись', '_на экскурсию']} />
                  <p className="form-note">Оставьте контакты — мы перезвоним и подберём удобное время.</p>
                  <Field label="Ваше имя" name="name" required />
                  <Field label="Телефон" name="phone" type="tel" required />
                  <Field label="Возраст ребёнка" name="age" />
                  <Button type="submit">Отправить заявку</Button>
                  <p className="form-legal">Нажимая кнопку, вы соглашаетесь на обработку персональных данных.</p>
                </motion.form>
              ) : (
                <motion.div key="s" className="form-done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease }}>
                  <svg viewBox="0 0 80 80" width="90" height="90">
                    <motion.circle cx="40" cy="40" r="36" fill="none" stroke="currentColor" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8 }} />
                    <motion.path d="M24 41 L35 52 L57 29" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.7 }} />
                  </svg>
                  <h2 className="display-sm light">Спасибо!</h2>
                  <p>Мы свяжемся с вами в ближайшее время.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </FadeUp>
        </div>
      </section>

      <section className="map-section">
        <motion.div className="map-wrap" initial={{ clipPath: 'inset(10% 10% 10% 10% round 40px)' }} whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 0px)' }} viewport={{ once: true, margin: '-10% 0px' }} transition={{ duration: 1.4, ease }}>
          <iframe title="Карта" src={contacts.map} loading="lazy" allowFullScreen />
        </motion.div>
      </section>

      <section className="section center-cta">
        <div className="container">
          <SplitText as="h2" className="display-md" text={['Удобнее', '_написать?']} />
          <FadeUp className="center-cta-actions">
            <Button href={contacts.telegram} variant="dark">Telegram</Button>
            <Button href={contacts.max} variant="ghost-dark">MAX</Button>
          </FadeUp>
        </div>
      </section>
    </>
  )
}
