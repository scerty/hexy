import { useState, useEffect, useRef } from 'react'
import './Hero.css'

function Hero() {
  const heroRef = useRef(null)
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!heroRef.current) return
      const rect = heroRef.current.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width) * 100
      const y = ((e.clientY - rect.top) / rect.height) * 100
      setMousePos({ x, y })
    }

    const hero = heroRef.current
    if (hero) {
      hero.addEventListener('mousemove', handleMouseMove)
    }

    return () => {
      if (hero) {
        hero.removeEventListener('mousemove', handleMouseMove)
      }
    }
  }, [])

  return (
    <section className="hero" ref={heroRef}>
      <div className="stars"></div>
      <div className="stars stars-2"></div>
      <div className="stars stars-3"></div>
      
      {/* Fog Layer */}
      <div className="fog-container">
        <div className="fog fog-1"></div>
        <div className="fog fog-2"></div>
      </div>
      
      {/* Interactive Aurora */}
      <div 
        className="aurora-interactive"
        style={{
          '--mouse-x': `${mousePos.x}%`,
          '--mouse-y': `${mousePos.y}%`
        }}
      >
        <div className="aurora-layer aurora-1"></div>
        <div className="aurora-layer aurora-2"></div>
        <div className="aurora-layer aurora-3"></div>
      </div>
      
      <div className="horizon-glow"></div>
      <div className="terrain">
        <svg viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path d="M0,192 C120,160 240,224 360,192 C480,160 600,256 720,224 C840,192 960,288 1080,256 C1200,224 1320,192 1440,224 L1440,320 L0,320 Z" />
          <path className="terrain-mid" d="M0,224 C180,192 280,256 420,224 C560,192 680,288 820,256 C960,224 1100,288 1260,256 C1340,240 1400,260 1440,256 L1440,320 L0,320 Z" />
          <path className="terrain-front" d="M0,256 C140,224 280,288 420,256 C560,224 700,320 860,288 C1020,256 1160,320 1300,288 C1380,272 1420,290 1440,288 L1440,320 L0,320 Z" />
        </svg>
      </div>
      <div className="hero-content">
        <img src="/octy-logo.svg" alt="Octy" className="hero-logo" />
        <p className="hero-subheadline">
          One airframe. Infinite missions. The open infrastructure layer for commercial drones.
        </p>
        <div className="hero-ctas">
          <a href="#contact" className="btn btn-primary btn-lg">Join the Ecosystem</a>
          <a href="#standard" className="btn btn-ghost btn-lg">Read the Spec</a>
        </div>
      </div>
    </section>
  )
}

export default Hero
