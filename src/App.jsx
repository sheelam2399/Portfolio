import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Nav from './components/Navbar'
import Footer from './components/Footer'
import Home from './components/Home'
import About from './components/About'
import Resume from './components/Resume'
import Project from './components/Projects'
import MoveToTop from './components/MoveToTop'
import LottieAnim from './components/LottieAnim'
import nightsky from './LottieFiles/night-sky.json'

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200)
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return (
      <div className="loader">
        <div className="spinner" aria-label="Loading" />
      </div>
    )
  }

  return (
    <div className="app-shell">
      <LottieAnim className="bg" animationData={nightsky} loop={true} />
      <Nav />
      <MoveToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/Project" element={<Project />} />
        <Route path="/Resume" element={<Resume />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
