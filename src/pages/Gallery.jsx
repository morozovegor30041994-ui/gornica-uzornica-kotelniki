import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { contacts, photos } from '../data.js'
import { Button, FadeUp, PageHero, ease } from '../components/ui.jsx'

export default function Gallery() {
  const [open, setOpen] = useState(null)
  useEffect(() => {
    const onKey = (e) => {
      if (open === null) return
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') setOpen((o) => (o + 1) % photos.length)
      if (e.key === 'ArrowLeft') setOpen((o) => (o - 1 + photos.length) % photos.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <PageHero eyebrow="Галерея" title={['Загляните', '_к нам в гости']} text="Светлые группы, спортивный и музыкальный залы, игровые зоны — всё создано для радости и развития." img="/photos/g18.webp" />
      <section className="section">
        <div className="container">
          <div className="masonry">
            {photos.map((p, i) => (
              <FadeUp key={p.src} delay={(i % 3) * 0.1} className={`m-item m-${i % 5}`}>
                <motion.button layoutId={`ph-${i}`} className="m-btn" onClick={() => setOpen(i)} data-cursor="hover" data-cursor-label="Открыть">
                  <img src={p.src} alt={p.title} loading="lazy" />
                  <span className="m-cap">{p.title}</span>
                </motion.button>
              </FadeUp>
            ))}
          </div>
          <FadeUp className="center-cta-actions">
            <Button href={contacts.tour} variant="dark">Виртуальный тур 360°</Button>
            <Button href={contacts.photo} variant="ghost-dark">Фотосайт</Button>
          </FadeUp>
        </div>
      </section>

      <AnimatePresence>
        {open !== null && (
          <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <motion.div layoutId={`ph-${open}`} className="lightbox-img" onClick={(e) => e.stopPropagation()} transition={{ duration: 0.6, ease }}>
              <img src={photos[open].src} alt={photos[open].title} />
            </motion.div>
            <div className="lightbox-bar" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => setOpen((open - 1 + photos.length) % photos.length)} data-cursor="hover">←</button>
              <span>{photos[open].title} · {open + 1} / {photos.length}</span>
              <button onClick={() => setOpen((open + 1) % photos.length)} data-cursor="hover">→</button>
            </div>
            <button className="lightbox-close" onClick={() => setOpen(null)} data-cursor="hover">✕</button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
