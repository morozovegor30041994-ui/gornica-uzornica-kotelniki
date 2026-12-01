import { motion } from 'framer-motion'
import Footer from './Footer.jsx'
import Ornament from './Ornament.jsx'

const ease = [0.76, 0, 0.24, 1]

export default function Transition({ children }) {
  return (
    <>
      <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.35, duration: 0.6 } }} exit={{ opacity: 1 }}>
        {children}
        <Footer />
      </motion.main>
      <motion.div className="curtain" style={{ originY: 1 }} initial={{ scaleY: 0 }} animate={{ scaleY: 0 }} exit={{ scaleY: 1 }} transition={{ duration: 0.7, ease }}>
        <Ornament size={90} className="curtain-orn" />
      </motion.div>
      <motion.div className="curtain" style={{ originY: 0 }} initial={{ scaleY: 1 }} animate={{ scaleY: 0 }} exit={{ scaleY: 0 }} transition={{ duration: 0.8, ease, delay: 0.1 }}>
        <Ornament size={90} className="curtain-orn" />
      </motion.div>
    </>
  )
}
