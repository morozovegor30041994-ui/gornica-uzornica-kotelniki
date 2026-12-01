import { useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { day, dayGroups } from '../data.js'
import { Button, Eyebrow, FadeUp, PageHero, SplitText, ease } from '../components/ui.jsx'

export default function Day() {
  const [g, setG] = useState(1)
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return (
    <>
      <PageHero eyebrow="Наш день" title={['Распорядок,', '_в котором есть всё']} text="Занятия, прогулки, сон и вкусная еда — в правильном ритме для каждого возраста." img="/photos/g16.webp" />
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <Eyebrow>Режим дня</Eyebrow>
              <SplitText as="h2" className="display-md" text={['Выберите', '_группу']} />
            </div>
            <div className="tabs">
              {dayGroups.map((x, i) => (
                <button key={x} className={`tab ${i === g ? 'active' : ''}`} onClick={() => setG(i)} data-cursor="hover">
                  {i === g && <motion.span layoutId="day-tab" className="tab-bg" transition={{ type: 'spring', stiffness: 300, damping: 30 }} />}
                  <span>{x}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="timeline" ref={ref}>
            <div className="timeline-line">
              <motion.span style={{ scaleY }} />
            </div>
            {day.map((d, i) => (
              <motion.div
                key={d.title}
                className={`tl-item ${i % 2 ? 'right' : ''}`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-12% 0px' }}
                transition={{ duration: 0.9, ease }}
              >
                <div className="tl-card">
                  <AnimatePresence mode="wait">
                    <motion.span key={g} className="tl-time" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
                      {d.times[g]}
                    </motion.span>
                  </AnimatePresence>
                  <span className="tl-title">{d.title}</span>
                </div>
                <span className="tl-dot" />
              </motion.div>
            ))}
          </div>
          <FadeUp className="center">
            <Button to="/program" variant="dark">Программа занятий</Button>
          </FadeUp>
        </div>
      </section>
    </>
  )
}
