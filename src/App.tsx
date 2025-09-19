import { useEffect } from 'react'
import { Home } from './pages/Home'
import './styles/globals.css'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger)

function App() {
  useEffect(() => {
    // Initialize ScrollTrigger
    if (typeof window !== 'undefined') {
      ScrollTrigger.refresh()
    }

    return () => {
      // Cleanup ScrollTrigger on unmount
      if (typeof window !== 'undefined') {
        ScrollTrigger.getAll().forEach(trigger => trigger.kill())
      }
    }
  }, [])

  return (
    <div className="App">
      <Home />
    </div>
  )
}

export default App