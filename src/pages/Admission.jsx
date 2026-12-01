import { useState } from 'react'
import { motion } from 'framer-motion'
import { contacts, discounts, documents } from '../data.js'
import { Button, Counter, Eyebrow, FadeUp, PageHero, SplitText, TiltCard, ease } from '../components/ui.jsx'

const steps = [
  { t: 'Звонок или заявка', d: 'Позвоните нам или оставьте заявку — ответим на вопросы и подберём группу.' },
  { t: 'Экскурсия', d: 'Приходите с ребёнком: покажем сад, познакомим с воспитателями.' },
  { t: 'Документы', d: 'Соберите пакет документов по списку ниже и заключите договор.' },
  { t: 'Первый день', d: 'Мягкая адаптация по специальной программе — малыш привыкает постепенно.' },
]

export default function Admission() {
  const [checked, setChecked] = useState([])
  const toggle = (i) => setChecked((c) => (c.includes(i) ? c.filter((x) => x !== i) : [...c, i]))
  return (
    <>
      <PageHero eyebrow="Поступление" title={['Четыре шага', '_до первого дня']} text="Всё просто: знакомимся, показываем сад, оформляем документы — и малыш начинает свой путь в «Горнице-Узорнице»." img="/photos/g14.webp" />

      <section className="section">
        <div className="container">
          <Eyebrow>Как поступить</Eyebrow>
          <div className="steps">
            {steps.map((s, i) => (
              <FadeUp key={s.t} delay={i * 0.12} className="step">
                <span className="step-n">{i + 1}</span>
                <motion.span className="step-line" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, ease, delay: 0.3 + i * 0.15 }} />
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <section className="section docs">
        <div className="container docs-grid">
          <div className="docs-sticky">
            <Eyebrow>Документы</Eyebrow>
            <SplitText as="h2" className="display-md" text={['Что принести', '_в первый день']} />
            <FadeUp className="lead">Отмечайте пункты — список поможет ничего не забыть.</FadeUp>
            <div className="docs-progress">
              <div className="docs-progress-bar">
                <motion.span animate={{ scaleX: checked.length / documents.length }} transition={{ type: 'spring', stiffness: 120, damping: 20 }} />
              </div>
              <span>{checked.length} из {documents.length}</span>
            </div>
          </div>
          <ul className="docs-list">
            {documents.map((d, i) => (
              <FadeUp as="li" key={d} delay={i * 0.04} y={20}>
                <button className={`doc ${checked.includes(i) ? 'done' : ''}`} onClick={() => toggle(i)} data-cursor="hover">
                  <span className="doc-box">
                    <svg viewBox="0 0 24 24">
                      <motion.path d="M5 12.5 L10 17 L19 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" initial={false} animate={{ pathLength: checked.includes(i) ? 1 : 0 }} transition={{ duration: 0.4 }} />
                    </svg>
                  </span>
                  <span className="doc-n">{String(i + 1).padStart(2, '0')}</span>
                  <span className="doc-t">{d}</span>
                </button>
              </FadeUp>
            ))}
          </ul>
        </div>
      </section>

      <section className="section price">
        <div className="container">
          <FadeUp>
            <div className="price-card">
              <div className="price-shine" />
              <div className="price-left">
                <span className="price-badge">Акция</span>
                <h3 className="display-md light">Полный день · {contacts.hours}</h3>
                <p>Посещение на полный день, если ребёнок прописан в Москве. {contacts.hoursNote}.</p>
              </div>
              <div className="price-right">
                <div className="price-value">
                  <Counter value={25} duration={1.6} /> 000 <span>₽</span>
                </div>
                <div className="price-per">в месяц</div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      <section className="section discounts">
        <div className="container">
          <div className="section-head">
            <div>
              <Eyebrow>Скидки</Eyebrow>
              <SplitText as="h2" className="display-md" text={['Выгодные', '_предложения']} />
            </div>
            <FadeUp className="section-head-text">Подробности по всем скидкам — по телефону {contacts.phone}. Предложение не является публичной офертой.</FadeUp>
          </div>
          <div className="discounts-grid">
            {discounts.map((d, i) => (
              <FadeUp key={d.title} delay={i * 0.08}>
                <TiltCard className="discount">
                  <span className="discount-v">{d.value}</span>
                  <h3>{d.title}</h3>
                  <p>{d.text}</p>
                </TiltCard>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <section className="section center-cta">
        <div className="container">
          <SplitText as="h2" className="display-md" text={['Остались', '_вопросы?']} />
          <FadeUp className="center-cta-actions">
            <Button href={contacts.phoneHref} variant="dark">{contacts.phone}</Button>
            <Button href={contacts.telegram} variant="ghost-dark">Написать в Telegram</Button>
          </FadeUp>
        </div>
      </section>
    </>
  )
}
