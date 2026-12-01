import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView, useMotionValue, useScroll, useSpring, useTransform, animate } from 'framer-motion'

export const ReadyContext = createContext(true)
export const useReady = () => useContext(ReadyContext)

const ease = [0.22, 1, 0.36, 1]
export { ease }

export function SplitText({ text, as: Tag = 'span', className = '', delay = 0, stagger = 0.06, once = true, trigger }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once, margin: '-10% 0px' })
  const ready = useReady()
  const show = (trigger ?? true) && ready && inView
  const lines = Array.isArray(text) ? text : [text]
  let i = 0
  return (
    <Tag ref={ref} className={`split ${className}`}>
      {lines.map((line, li) => (
        <span className="split-line" key={li}>
          {line.split(' ').map((w, wi) => {
            const idx = i++
            const italic = w.startsWith('_')
            return (
              <span className="split-mask" key={wi}>
                <motion.span
                  className={`split-word ${italic ? 'it' : ''}`}
                  initial={{ y: '110%', rotate: 4 }}
                  animate={show ? { y: '0%', rotate: 0 } : {}}
                  transition={{ duration: 1.1, ease, delay: delay + idx * stagger }}
                >
                  {italic ? w.slice(1) : w}
                </motion.span>
              </span>
            )
          })}
        </span>
      ))}
    </Tag>
  )
}

export function FadeUp({ children, delay = 0, y = 40, className = '', as = 'div', ...rest }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 1, ease, delay }}
      {...rest}
    >
      {children}
    </M>
  )
}

export function Counter({ value, suffix = '', duration = 2 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, value, { duration, ease: [0.16, 1, 0.3, 1], onUpdate: (x) => setV(Math.round(x)) })
    return () => c.stop()
  }, [inView, value, duration])
  return (
    <span ref={ref}>
      {v}
      {suffix}
    </span>
  )
}

export function Magnetic({ children, strength = 0.35, className = '' }) {
  const ref = useRef(null)
  const x = useSpring(0, { stiffness: 200, damping: 15 })
  const y = useSpring(0, { stiffness: 200, damping: 15 })
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * strength)
    y.set((e.clientY - r.top - r.height / 2) * strength)
  }
  const leave = () => {
    x.set(0)
    y.set(0)
  }
  return (
    <motion.div ref={ref} className={`magnetic ${className}`} style={{ x, y }} onMouseMove={move} onMouseLeave={leave}>
      {children}
    </motion.div>
  )
}

export function Button({ to, href, children, variant = 'gold', onClick, type, ...rest }) {
  const cls = `btn btn-${variant}`
  const inner = (
    <>
      <span className="btn-fill" />
      <span className="btn-label">
        <span>{children}</span>
        <span aria-hidden>{children}</span>
      </span>
      <span className="btn-arrow">→</span>
    </>
  )
  let el
  if (to) el = <Link to={to} className={cls} data-cursor="hover" {...rest}>{inner}</Link>
  else if (href) el = <a href={href} className={cls} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" data-cursor="hover" {...rest}>{inner}</a>
  else el = <button className={cls} onClick={onClick} type={type} data-cursor="hover" {...rest}>{inner}</button>
  return <Magnetic>{el}</Magnetic>
}

export function Eyebrow({ children, light }) {
  return (
    <FadeUp y={14} className={`eyebrow ${light ? 'light' : ''}`}>
      <span className="eyebrow-dot" />
      {children}
    </FadeUp>
  )
}

export function Marquee({ items, dark, speed = 40 }) {
  const row = [...items, ...items]
  return (
    <div className={`marquee ${dark ? 'dark' : ''}`}>
      <div className="marquee-track" style={{ animationDuration: `${speed}s` }}>
        {row.map((t, i) => (
          <span key={i} className="marquee-item">
            {t}
            <svg viewBox="0 0 20 20" className="marquee-star"><path d="M10 0 C11 7 13 9 20 10 C13 11 11 13 10 20 C9 13 7 11 0 10 C7 9 9 7 10 0Z" /></svg>
          </span>
        ))}
      </div>
    </div>
  )
}

export function ParallaxImg({ src, alt = '', className = '', speed = 0.15, scale = 1.2 }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${speed * 100}%`, `${speed * 100}%`])
  return (
    <div ref={ref} className={`parallax ${className}`}>
      <motion.img src={src} alt={alt} style={{ y, scale }} loading="lazy" />
    </div>
  )
}

export function RevealImg({ src, alt = '', className = '', delay = 0 }) {
  return (
    <motion.div
      className={`reveal-img ${className}`}
      initial={{ clipPath: 'inset(100% 0 0 0)' }}
      whileInView={{ clipPath: 'inset(0% 0 0 0)' }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 1.4, ease, delay }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        initial={{ scale: 1.3 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 1.8, ease, delay }}
      />
    </motion.div>
  )
}

export function TiltCard({ children, className = '', max = 8 }) {
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const mx = useMotionValue(50)
  const my = useMotionValue(50)
  const srx = useSpring(rx, { stiffness: 150, damping: 18 })
  const sry = useSpring(ry, { stiffness: 150, damping: 18 })
  const glow = useTransform([mx, my], ([x, y]) => `radial-gradient(500px circle at ${x}% ${y}%, rgba(216,184,113,.22), transparent 45%)`)
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    ry.set((px - 0.5) * max * 2)
    rx.set(-(py - 0.5) * max * 2)
    mx.set(px * 100)
    my.set(py * 100)
  }
  const leave = () => {
    rx.set(0)
    ry.set(0)
  }
  return (
    <motion.div className={`tilt ${className}`} style={{ rotateX: srx, rotateY: sry }} onMouseMove={move} onMouseLeave={leave} data-cursor="hover">
      <motion.div className="tilt-glow" style={{ background: glow }} />
      {children}
    </motion.div>
  )
}

export function ScrollWords({ text, className = '' }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className={`scroll-words ${className}`}>
      {words.map((w, i) => {
        const start = i / words.length
        const end = start + 1 / words.length
        return <Word key={i} progress={scrollYProgress} range={[start, end]} word={w} />
      })}
    </p>
  )
}

function Word({ progress, range, word }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  const italic = word.startsWith('_')
  return (
    <motion.span style={{ opacity }} className={italic ? 'it gold' : ''}>
      {italic ? word.slice(1) : word}{' '}
    </motion.span>
  )
}

export function PageHero({ eyebrow, title, text, img }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const op = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  return (
    <section ref={ref} className="page-hero">
      {img && (
        <motion.div className="page-hero-bg" style={{ y }}>
          <motion.img src={img} alt="" initial={{ scale: 1.25 }} animate={{ scale: 1 }} transition={{ duration: 2.2, ease }} />
        </motion.div>
      )}
      <div className="page-hero-shade" />
      <motion.div className="container page-hero-inner" style={{ opacity: op }}>
        <Eyebrow light>{eyebrow}</Eyebrow>
        <SplitText as="h1" text={title} className="display light" delay={0.35} />
        {text && (
          <FadeUp delay={0.8} className="page-hero-text">
            {text}
          </FadeUp>
        )}
      </motion.div>
    </section>
  )
}
