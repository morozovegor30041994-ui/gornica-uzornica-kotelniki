import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { extra, program } from '../data.js'
import { Button, Counter, Eyebrow, FadeUp, PageHero, SplitText, TiltCard, ease } from '../components/ui.jsx'

export default function Program() {
  const [tab, setTab] = useState(0)
  const p = program[tab]
  return (
    <>
      <PageHero
        eyebrow="Программа"
        title={['Всё включено —', '_без доплат']}
        text="Весь богатый набор занятий входит в стоимость. Мы считаем, что в дошкольном возрасте для гармоничного развития личности важно всё."
        img="/photos/g5.webp"
      />

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <Eyebrow>Сетка занятий на месяц</Eyebrow>
              <SplitText as="h2" className="display-md" text={['Программа', '_по возрастам']} />
            </div>
            <FadeUp className="section-head-text">
              Программа + профессиональные педагоги + любовь к детям. Дети от 3 лет занимаются по рабочим тетрадям — вы наглядно видите успехи малыша.
            </FadeUp>
          </div>

          <div className="tabs">
            {program.map((x, i) => (
              <button key={x.age} className={`tab ${i === tab ? 'active' : ''}`} onClick={() => setTab(i)} data-cursor="hover">
                {i === tab && <motion.span layoutId="tab-bg" className="tab-bg" transition={{ type: 'spring', stiffness: 300, damping: 30 }} />}
                <span>{x.age}</span>
              </button>
            ))}
          </div>

          <div className="program-total">
            <AnimatePresence mode="wait">
              <motion.div key={tab} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}>
                <span className="program-total-n"><Counter value={p.total} duration={1.2} /></span>
                <span>занятий в месяц · {p.items.length} направлений</span>
              </motion.div>
            </AnimatePresence>
          </div>

          <motion.div layout className="program-grid">
            <AnimatePresence mode="popLayout">
              {p.items.map((it, i) => (
                <motion.div
                  layout
                  key={tab + it.title}
                  className="program-item"
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, ease, delay: i * 0.02 }}
                  data-cursor="hover"
                >
                  <span className="program-en">{it.en}</span>
                  <span className="program-title">«{it.title}»</span>
                  <span className="program-count">{typeof it.count === 'number' ? `${it.count} в месяц` : it.count}</span>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <section className="section extra">
        <div className="container">
          <div className="section-head">
            <div>
              <Eyebrow light>Дополнительно</Eyebrow>
              <SplitText as="h2" className="display-md light" text={['Кружки', '_для увлечённых']} />
            </div>
            <FadeUp className="section-head-text light">
              Новым воспитанникам дарим два бесплатных занятия по каждому направлению. Для записи обратитесь к управляющей сада.
            </FadeUp>
          </div>
          <div className="extra-grid">
            {extra.map((e, i) => (
              <FadeUp key={e.title} delay={i * 0.1}>
                <TiltCard className="extra-card">
                  <span className="extra-n">0{i + 1}</span>
                  <h3>{e.title}</h3>
                  <span className="extra-meta">{e.meta}</span>
                  <p>{e.text}</p>
                </TiltCard>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <section className="section center-cta">
        <div className="container">
          <SplitText as="h2" className="display-md" text={['Подготовка к школе', '_«Первый в классе»']} />
          <FadeUp className="lead center">Для детей 4,5–7 лет — 12 занятий в месяц, шахматы, риторика и нейройога. Ребёнок приходит в первый класс уверенным и готовым.</FadeUp>
          <FadeUp className="center-cta-actions">
            <Button to="/contacts" variant="dark">Записаться на экскурсию</Button>
          </FadeUp>
        </div>
      </section>
    </>
  )
}
