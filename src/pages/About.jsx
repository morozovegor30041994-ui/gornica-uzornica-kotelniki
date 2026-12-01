import { motion } from 'framer-motion'
import { pillars } from '../data.js'
import Ornament from '../components/Ornament.jsx'
import { Button, Eyebrow, FadeUp, Marquee, PageHero, ParallaxImg, RevealImg, ScrollWords, SplitText, ease } from '../components/ui.jsx'

const specialists = ['Методисты', 'Психологи', 'Педагоги английского языка', 'Логопеды', 'Медицинские работники', 'Музыкальные руководители', 'Хореографы', 'Руководители творческих студий']

const blocks = [
  {
    title: 'Пространство',
    text: 'Просторные и светлые помещения в нежных тонах, современные пособия и игрушки из экологически чистых материалов, удобная мебель. У каждой группы — спальня и игровая, в саду есть класс-столовая, раздевалка и танцевальный зал.',
    img: '/photos/g17.webp',
  },
  {
    title: 'Прогулки',
    text: 'Два раза в день — на огороженных благоустроенных площадках. Свежий воздух, подвижные игры и наблюдения за природой в любое время года.',
    img: '/photos/g15.webp',
  },
  {
    title: 'Адаптация',
    text: 'Проводится по специально разработанной программе с участием ключевых специалистов сети. Мы бережно помогаем малышу привыкнуть к саду и полюбить его.',
    img: '/photos/g2.webp',
  },
]

export default function About() {
  return (
    <>
      <PageHeroAbout />
      <section className="section">
        <div className="container">
          <Eyebrow>Знакомство</Eyebrow>
          <ScrollWords
            className="display-md"
            text="Спасибо, что заглянули на огонёк в нашу просторную «Горницу-Узорницу»! Мы рады видеть вас и надеемся, что вы станете нашими _самыми _любимыми _гостями."
          />
        </div>
      </section>

      <section className="section about-blocks">
        <div className="container">
          {blocks.map((b, i) => (
            <div className={`about-row ${i % 2 ? 'rev' : ''}`} key={b.title}>
              <RevealImg src={b.img} alt={b.title} className="about-img" />
              <div className="about-text">
                <span className="about-n">0{i + 1}</span>
                <SplitText as="h2" className="display-md" text={b.title} />
                <FadeUp className="lead">{b.text}</FadeUp>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section standards">
        <div className="container">
          <div className="section-head">
            <div>
              <Eyebrow light>Стандарты сети</Eyebrow>
              <SplitText as="h2" className="display-md light" text={['Одинаково хороши', '_все 42 сада']} />
            </div>
          </div>
          <div className="standards-list">
            {pillars.map((p, i) => (
              <motion.div
                key={p.n}
                className="standard"
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-10% 0px' }}
                transition={{ duration: 0.9, ease, delay: i * 0.05 }}
                data-cursor="hover"
              >
                <span className="standard-n">{p.n}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section specialists">
        <div className="container specialists-grid">
          <div>
            <Eyebrow>Команда</Eyebrow>
            <SplitText as="h2" className="display-md" text={['Специалисты —', '_профессионалы своего дела']} />
            <FadeUp className="lead">
              Занятия разрабатывает опытный методист и сам контролирует их проведение. Логопеды занимаются с детьми от 3 лет, а с малышами — развивают мелкую моторику. Руководители творческой студии научат петь и танцевать.
            </FadeUp>
            <div className="chips">
              {specialists.map((s, i) => (
                <FadeUp as="span" key={s} className="chip" delay={i * 0.05} y={20}>
                  {s}
                </FadeUp>
              ))}
            </div>
          </div>
          <div className="specialists-visual">
            <ParallaxImg src="/photos/g4.webp" alt="Музыкальный зал" className="spec-img" />
            <div className="spec-orn"><Ornament size={160} spin width={1} /></div>
          </div>
        </div>
      </section>

      <Marquee items={['Группы полного дня 7:00 — 19:00', 'Кратковременное пребывание 7:00 — 13:00', 'Кратковременное пребывание 15:00 — 19:00']} speed={35} />

      <section className="section center-cta">
        <div className="container">
          <SplitText as="h2" className="display-md" text={['Узнайте, как проходит', '_день в нашем саду']} />
          <FadeUp className="center-cta-actions">
            <Button to="/day" variant="dark">Распорядок дня</Button>
            <Button to="/program" variant="ghost-dark">Программа занятий</Button>
          </FadeUp>
        </div>
      </section>
    </>
  )
}

function PageHeroAbout() {
  return (
    <PageHero
      eyebrow="О саде"
      title={['Дом, где растут', '_счастливые дети']}
      text="Частный детский сад сети «Горница-Узорница» в Котельниках, ЖК «Оранж Парк». Камерные группы, бережная адаптация и программа, в которую включено всё."
      img="/photos/g7.webp"
    />
  )
}
