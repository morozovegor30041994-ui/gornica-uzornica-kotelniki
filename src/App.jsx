import { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Lenis from 'lenis'
import Header from './components/Header.jsx'
import { ReadyContext } from './components/ui.jsx'
import Preloader from './components/Preloader.jsx'
import Transition from './components/Transition.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Program from './pages/Program.jsx'
import Day from './pages/Day.jsx'
import Admission from './pages/Admission.jsx'
import Gallery from './pages/Gallery.jsx'
import Contacts from './pages/Contacts.jsx'

export let lenis = null

export default function App() {
  const location = useLocation()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true })
    let raf
    const loop = (t) => {
      lenis.raf(t)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
      lenis = null
    }
  }, [])

  useEffect(() => {
    if (!lenis) return
    loading ? lenis.stop() : lenis.start()
  }, [loading])

  const page = (El) => (
    <Transition>
      <El />
    </Transition>
  )

  return (
    <ReadyContext.Provider value={!loading}>
      <AnimatePresence>{loading && <Preloader onDone={() => setLoading(false)} />}</AnimatePresence>
      <Header />
      <AnimatePresence mode="wait" onExitComplete={() => lenis?.scrollTo(0, { immediate: true })}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={page(Home)} />
          <Route path="/about" element={page(About)} />
          <Route path="/program" element={page(Program)} />
          <Route path="/day" element={page(Day)} />
          <Route path="/admission" element={page(Admission)} />
          <Route path="/gallery" element={page(Gallery)} />
          <Route path="/contacts" element={page(Contacts)} />
          <Route path="*" element={page(Home)} />
        </Routes>
      </AnimatePresence>
    </ReadyContext.Provider>
  )
}
