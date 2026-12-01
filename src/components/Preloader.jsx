import { useEffect, useState } from 'react'
import { motion, animate } from 'framer-motion'
import Ornament from './Ornament.jsx'

export default function Preloader({ onDone }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    const c = animate(0, 100, { duration: 2.2, ease: [0.65, 0, 0.35, 1], onUpdate: (v) => setN(Math.round(v)), onComplete: () => setTimeout(onDone, 250) })
    return () => c.stop()
  }, [onDone])
  return (
    <motion.div className="preloader" exit={{ y: '-100%' }} transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}>
      <motion.div className="preloader-inner" exit={{ opacity: 0, y: -60 }} transition={{ duration: 0.6 }}>
        <Ornament size={150} draw className="preloader-orn" width={1} />
        <motion.div className="preloader-title" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 1 }}>
          Горница-Узорница
        </motion.div>
        <motion.div className="preloader-sub" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 1 }}>
          частный детский сад · Котельники
        </motion.div>
      </motion.div>
      <div className="preloader-count">{String(n).padStart(3, '0')}</div>
      <motion.div className="preloader-bar" style={{ scaleX: n / 100 }} />
    </motion.div>
  )
}
