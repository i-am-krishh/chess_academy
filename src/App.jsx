import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Layout from './components/Layout'
import Hero from './components/Hero'
import ProgramHighlights from './components/ProgramHighlights'
import MeetCoaches from './components/MeetCoaches'
import Testimonials from './components/Testimonials'
import About from './components/About'
import Programs from './components/Programs'
import Coaches from './components/Coaches'
import Blog from './components/Blog'
import Contact from './components/Contact'

function App() {
  const [currentPage, setCurrentPage] = useState('home')

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    in: { opacity: 1, y: 0 },
    out: { opacity: 0, y: -20 }
  }

  const pageTransition = {
    type: 'tween',
    ease: 'anticipate',
    duration: 0.5
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'about':
        return <About />
      case 'programs':
        return <Programs />
      case 'coaches':
        return <Coaches />
      case 'blog':
        return <Blog />
      case 'contact':
        return <Contact />
      default:
        return (
          <>
            <Hero />
            <ProgramHighlights />
            <MeetCoaches setCurrentPage={setCurrentPage} />
            <Testimonials />
          </>
        )
    }
  }

  return (
    <Layout currentPage={currentPage} setCurrentPage={setCurrentPage}>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial="initial"
          animate="in"
          exit="out"
          variants={pageVariants}
          transition={pageTransition}
        >
          {renderPage()}
        </motion.div>
      </AnimatePresence>
    </Layout>
  )
}

export default App
