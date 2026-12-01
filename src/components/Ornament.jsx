import { motion } from 'framer-motion'

const petal = 'M0 0 C9 -12 9 -26 0 -36 C-9 -26 -9 -12 0 0Z'
const leaf = 'M0 -40 C4 -44 4 -48 0 -52 C-4 -48 -4 -44 0 -40Z'

export default function Ornament({ size = 120, className = '', draw = false, spin = false, delay = 0, stroke = 'currentColor', width = 1.2 }) {
  const pathAnim = draw
    ? { initial: { pathLength: 0, opacity: 0 }, animate: { pathLength: 1, opacity: 1 }, transition: { duration: 2, ease: [0.65, 0, 0.35, 1], delay } }
    : {}
  return (
    <motion.svg
      viewBox="-60 -60 120 120"
      width={size}
      height={size}
      className={`ornament ${className}`}
      animate={spin ? { rotate: 360 } : undefined}
      transition={spin ? { duration: 60, repeat: Infinity, ease: 'linear' } : undefined}
      fill="none"
      stroke={stroke}
      strokeWidth={width}
    >
      {Array.from({ length: 8 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 45})`}>
          <motion.path d={petal} {...pathAnim} />
          <motion.path d={leaf} {...pathAnim} />
          <motion.circle cx="0" cy="-56" r="1.6" {...pathAnim} />
        </g>
      ))}
      {Array.from({ length: 8 }).map((_, i) => (
        <g key={'s' + i} transform={`rotate(${i * 45 + 22.5})`}>
          <motion.path d="M0 -14 C3 -20 3 -26 0 -30 C-3 -26 -3 -20 0 -14Z" {...pathAnim} />
        </g>
      ))}
      <motion.circle r="8" {...pathAnim} />
      <motion.circle r="3" {...pathAnim} />
      <motion.circle r="46" strokeDasharray="1 5" {...pathAnim} />
    </motion.svg>
  )
}

export function Logo({ light }) {
  return (
    <span className={`logo ${light ? 'light' : ''}`}>
      <Ornament size={38} className="logo-mark" width={3} />
      <span className="logo-text">
        <span className="logo-name">Горница-Узорница</span>
        <span className="logo-sub">детский сад · Котельники</span>
      </span>
    </span>
  )
}
