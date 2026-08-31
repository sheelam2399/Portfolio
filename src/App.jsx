import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Nav from './Components/Navbar'
import Footer from './Components/Footer'
import Home from './Components/Home'
import About from './Components/About'
import Resume from './Components/Resume'
import Project from './Components/Projects'
import MoveToTop from './Components/MoveToTop'
import LottieAnim from './Components/LottieAnim'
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
