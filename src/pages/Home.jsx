import { useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import { contacts, day, food, groups, marquee, photos, pillars, reviews, stats } from '../data.js'
import Ornament from '../components/Ornament.jsx'
import { Button, Counter, Eyebrow, FadeUp, Marquee, ParallaxImg, RevealImg, ScrollWords, SplitText, TiltCard, ease, useReady } from '../components/ui.jsx'

function Hero() {
  const ready = useReady()
  const ref = useRef(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 20 })
  const sy = useSpring(my, { stiffness: 60, damping: 20 })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const yText = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const yImg = useTransform(scrollYProgress, [0, 1], ['0%', '-15%'])
  const x1 = useTransform(sx, (v) => v * -30)
  const y1 = useTransform(sy, (v) => v * -30)
  const x2 = useTransform(sx, (v) => v * 45)
  const y2 = useTransform(sy, (v) => v * 45)
  const x3 = useTransform(sx, (v) => v * -60)
  const y3 = useTransform(sy, (v) => v * -20)
  const onMove = (e) => {
    mx.set(e.clientX / window.innerWidth - 0.5)
    my.set(e.clientY / window.innerHeight - 0.5)
  }
  const reveal = (d) => ({
    initial: { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.1 },
    animate: ready ? { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 } : {},
    transition: { duration: 1.6, ease, delay: d },
  })
  return (
    <section ref={ref} className="hero" onMouseMove={onMove}>
      <div className="hero-bg-orn">
        <Ornament size={900} spin width={0.35} />
      </div>
      <div className="container hero-grid">
        <motion.div className="hero-copy" style={{ y: yText }}>
          <motion.div className="hero-tag" initial={{ opacity: 0, y: 20 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1, delay: 0.2 }}>
            <span className="pulse" /> Частный детский сад · Котельники
          </motion.div>
          <SplitText as="h1" className="display hero-title" text={['Детство,', 'которое', '_хочется _помнить']} delay={0.3} stagger={0.08} />
          <motion.p className="hero-lead" initial={{ opacity: 0, y: 30 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1.2, delay: 1, ease }}>
            Камерные группы до 15 детей, английский с носителем весь день, питание из продуктов ВкусВилл и более 20 студий — всё уже включено в стоимость.
          </motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 30 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1.2, delay: 1.15, ease }}>
            <Button to="/contacts">Записаться на экскурсию</Button>
            <Button href={contacts.tour} variant="ghost">Тур 360°</Button>
          </motion.div>
        </motion.div>

        <motion.div className="hero-visual" style={{ y: yImg }}>
          <motion.div className="hero-img hero-img-1" style={{ x: x1, y: y1 }}>
            <motion.div className="hero-img-in" {...reveal(0.4)}>
              <img src="/photos/g11.webp" alt="Игровая детского сада" />
            </motion.div>
          </motion.div>
          <motion.div className="hero-img hero-img-2" style={{ x: x2, y: y2 }}>
            <motion.div className="hero-img-in" {...reveal(0.65)}>
              <img src="/photos/g5.webp" alt="LEGO-студия" />
            </motion.div>
          </motion.div>
          <motion.div className="hero-img hero-img-3" style={{ x: x3, y: y3 }}>
            <motion.div className="hero-img-in" {...reveal(0.9)}>
              <img src="/photos/g1.webp" alt="Спортивный зал" />
            </motion.div>
          </motion.div>
          <motion.div className="hero-badge" initial={{ scale: 0, rotate: -40 }} animate={ready ? { scale: 1, rotate: 0 } : {}} transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 1.4 }}>
            <svg viewBox="0 0 200 200" className="hero-badge-text">
              <defs>
                <path id="circ" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
              </defs>
              <text>
                <textPath href="#circ">ЖК «Оранж Парк» · 400 м от метро Котельники ·</textPath>
              </text>
            </svg>
            <Ornament size={64} width={2} className="hero-badge-orn" />
          </motion.div>
        </motion.div>
      </div>
      <motion.div className="hero-scroll" initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ delay: 1.8 }}>
        <span>Листайте</span>
        <span className="hero-scroll-line" />
      </motion.div>
    </section>
  )
}

function Manifesto() {
  return (
    <section className="section manifesto">
      <div className="container">
        <Eyebrow>Наша философия</Eyebrow>
        <ScrollWords
          className="display-md"
          text="Мы создаём для ребёнка _второй _дом — светлый, тёплый и безопасный. Где каждого знают по имени, где учат с любовью, а занятия превращаются в _маленькие _открытия каждый день."
        />
        <div className="stats">
          {stats.map((s, i) => (
            <FadeUp key={s.label} delay={i * 0.1} className="stat">
              <div className="stat-value">
                <Counter value={s.value} suffix={s.suffix} />
              </div>
              <div className="stat-label">{s.label}</div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}

function Pillars() {
  return (
    <section className="section pillars">
      <div className="container">
        <div className="section-head">
          <div>
            <Eyebrow>Почему выбирают нас</Eyebrow>
            <SplitText as="h2" className="display-md" text={['Шесть причин', '_доверить нам самое ценное']} />
          </div>
          <FadeUp className="section-head-text">
            Сеть «Горница-Узорница» объединяет 42 сада в Москве и области. Все филиалы работают по единым стандартам — и сад в Котельниках не исключение.
          </FadeUp>
        </div>
        <div className="pillars-grid">
          {pillars.map((p, i) => (
            <FadeUp key={p.n} delay={(i % 3) * 0.12}>
              <TiltCard className="pillar">
                <span className="pillar-n">{p.n}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <Ornament size={70} className="pillar-orn" width={1} />
              </TiltCard>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}

function HorizontalGallery() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-72%'])
  const progress = useTransform(scrollYProgress, [0, 1], [0, 1])
  const list = photos.slice(0, 8)
  return (
    <section ref={ref} className="hgallery">
      <div className="hgallery-sticky">
        <div className="container hgallery-head">
          <div>
            <Eyebrow light>Пространство</Eyebrow>
            <SplitText as="h2" className="display-md light" text={['Светлые залы,', '_созданные для детства']} />
          </div>
          <Link to="/gallery" className="ulink light" data-cursor="hover">Вся галерея →</Link>
        </div>
        <motion.div className="hgallery-track" style={{ x }}>
          {list.map((p, i) => (
            <div className={`hg-card ${i % 2 ? 'low' : ''}`} key={p.src} data-cursor="hover" data-cursor-label="Смотреть">
              <Link to="/gallery">
                <div className="hg-img">
                  <img src={p.src} alt={p.title} loading="lazy" />
                </div>
                <div className="hg-cap">
                  <span>0{i + 1}</span>
                  {p.title}
                </div>
              </Link>
            </div>
          ))}
        </motion.div>
        <div className="container">
          <div className="hgallery-progress">
            <motion.span style={{ scaleX: progress }} />
          </div>
        </div>
      </div>
    </section>
  )
}

function Groups() {
  const [active, setActive] = useState(0)
  const g = groups[active]
  return (
    <section className="section groups">
      <div className="container">
        <div className="section-head">
          <div>
            <Eyebrow>Группы</Eyebrow>
            <SplitText as="h2" className="display-md" text={['Одновозрастные', 'группы — _гармоничное развитие']} />
          </div>
          <FadeUp className="section-head-text">
            Не более 15 детей в группе. У каждой группы своя спальня и игровая, а в саду — класс-столовая, раздевалка и танцевальный зал.
          </FadeUp>
        </div>
        <div className="groups-wrap">
          <div className="groups-list">
            {groups.map((x, i) => (
              <button key={x.name} className={`group-item ${i === active ? 'active' : ''}`} onMouseEnter={() => setActive(i)} onClick={() => setActive(i)} data-cursor="hover">
                <span className="group-age">{x.age}</span>
                <span className="group-name">{x.name}</span>
                <span className="group-hours">{x.hours} занятий / мес</span>
                {i === active && <motion.span layoutId="group-bg" className="group-bg" transition={{ type: 'spring', stiffness: 260, damping: 30 }} />}
              </button>
            ))}
          </div>
          <div className="groups-visual">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={g.name}
                className="groups-card"
                initial={{ clipPath: 'inset(0 0 0 100%)' }}
                animate={{ clipPath: 'inset(0 0 0 0%)' }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease }}
              >
                <motion.img src={g.img} alt={g.name} initial={{ scale: 1.2 }} animate={{ scale: 1 }} transition={{ duration: 1.4, ease }} />
                <div className="groups-card-text">
                  <h3>{g.name}</h3>
                  <p>{g.text}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

function English() {
  return (
    <section className="section english">
      <div className="container english-grid">
        <div className="english-visual">
          <RevealImg src="/photos/g10.webp" alt="Класс для занятий" className="english-img" />
          <motion.div className="english-float" initial={{ opacity: 0, y: 60, rotate: -6 }} whileInView={{ opacity: 1, y: 0, rotate: -6 }} viewport={{ once: true }} transition={{ duration: 1.2, ease, delay: 0.3 }}>
            <span className="english-hello">Hello!</span>
            <span>English tutor весь день в группе</span>
          </motion.div>
        </div>
        <div>
          <Eyebrow>English 24/7</Eyebrow>
          <SplitText as="h2" className="display-md" text={['Английский —', 'как _родной язык']} />
          <FadeUp className="lead">
            English tutor целый день работает в группе и общается с детьми только на английском — на занятиях, прогулках, в играх и за столом.
          </FadeUp>
          <ul className="checks">
            {[
              'Ежедневные занятия по программе Cambridge University Press',
              '2 раза в неделю — English teacher и уроки фонетики',
              'Помощь детям на занятиях со специалистами: танцы, фитнес, LEGO, арт-студия',
              'Полное погружение в языковую среду — с 1 года',
            ].map((t, i) => (
              <FadeUp as="li" key={t} delay={i * 0.1}>
                <span className="check-ico">✦</span>
                {t}
              </FadeUp>
            ))}
          </ul>
          <Button to="/program" variant="dark">Смотреть программу</Button>
        </div>
      </div>
    </section>
  )
}

function DayPreview() {
  const items = [day[0], day[2], day[3], day[5], day[7], day[8], day[12], day[14]]
  return (
    <section className="section daypreview">
      <div className="container">
        <div className="section-head">
          <div>
            <Eyebrow>Наш день</Eyebrow>
            <SplitText as="h2" className="display-md" text={['С 7:00 до 19:00 —', '_насыщенно и спокойно']} />
          </div>
          <FadeUp className="section-head-text">
            Продуманный распорядок: занятия чередуются с прогулками и отдыхом, а батут и зарядка заряжают энергией утром и после сна.
          </FadeUp>
        </div>
        <div className="dp-line">
          {items.map((it, i) => (
            <FadeUp key={it.title} delay={i * 0.06} className="dp-item">
              <span className="dp-time">{it.times[1].split('–')[0]}</span>
              <span className="dp-dot" />
              <span className="dp-title">{it.title}</span>
            </FadeUp>
          ))}
        </div>
        <FadeUp className="center">
          <Button to="/day" variant="dark">Весь распорядок дня</Button>
        </FadeUp>
      </div>
    </section>
  )
}

function Food() {
  return (
    <section className="section food">
      <div className="container food-grid">
        <div>
          <Eyebrow light>Питание</Eyebrow>
          <SplitText as="h2" className="display-md light" text={['Бабушкино меню', 'из продуктов _ВкусВилл']} />
          <FadeUp className="lead light">
            Молоко без антибиотиков, мясо без гормонов, овощи и фрукты без пестицидов. Хлеб мы ежедневно выпекаем сами, а для малышей с аллергией составляем индивидуальное меню.
          </FadeUp>
          <div className="food-stats">
            {food.map((f, i) => (
              <FadeUp key={f.label} delay={i * 0.1} className="food-stat">
                <span className="food-value"><Counter value={f.value} /></span>
                <span>{f.label}</span>
              </FadeUp>
            ))}
          </div>
        </div>
        <div className="food-visual">
          <ParallaxImg src="/photos/g12.webp" alt="Класс-столовая" className="food-img" />
          <div className="food-orn">
            <Ornament size={220} spin width={0.8} />
          </div>
        </div>
      </div>
    </section>
  )
}

function Price() {
  return (
    <section className="section price">
      <div className="container">
        <FadeUp>
          <div className="price-card">
            <div className="price-shine" />
            <div className="price-left">
              <span className="price-badge">Акция</span>
              <h3 className="display-md light">Полный день</h3>
              <p>Посещение группы полного дня, если ребёнок прописан в Москве. Все занятия, питание и английский — включены.</p>
            </div>
            <div className="price-right">
              <div className="price-value">
                <Counter value={25} duration={1.6} /> 000 <span>₽</span>
              </div>
              <div className="price-per">в месяц</div>
              <Button to="/admission">Условия и скидки</Button>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}

function Reviews() {
  const [i, setI] = useState(0)
  const r = reviews[i]
  const go = (d) => setI((i + d + reviews.length) % reviews.length)
  return (
    <section className="section reviews">
      <div className="container">
        <Eyebrow>Отзывы родителей</Eyebrow>
        <div className="reviews-wrap">
          <span className="reviews-quote">“</span>
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -30, filter: 'blur(8px)' }}
              transition={{ duration: 0.7, ease }}
            >
              <p>{r.text}</p>
              <footer>
                <strong>{r.name}</strong> · {r.date}
              </footer>
            </motion.blockquote>
          </AnimatePresence>
          <div className="reviews-nav">
            <button onClick={() => go(-1)} data-cursor="hover" aria-label="Назад">←</button>
            <span className="reviews-count">
              {String(i + 1).padStart(2, '0')} / {String(reviews.length).padStart(2, '0')}
            </span>
            <button onClick={() => go(1)} data-cursor="hover" aria-label="Вперёд">→</button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee items={marquee} />
      <Manifesto />
      <Pillars />
      <HorizontalGallery />
      <Groups />
      <English />
      <Marquee items={['Hello', 'Привет', 'Good morning', 'Доброе утро', "Let's play", 'Давай играть']} speed={30} dark />
      <DayPreview />
      <Food />
      <Price />
      <Reviews />
    </>
  )
}
