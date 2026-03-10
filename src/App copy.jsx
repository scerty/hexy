import { useState, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const heroRef = useRef(null)
  const canvasRef = useRef(null)
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 })

  // Binary constellation effect
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    const ctx = canvas.getContext('2d')
    let animationId
    let particles = []
    
    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      initParticles()
    }
    
    const initParticles = () => {
      particles = []
      const numParticles = 40
      for (let i = 0; i < numParticles; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height * 0.7,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.2,
          size: Math.random() * 2 + 1,
          binary: Math.random() > 0.5 ? '1' : '0'
        })
      }
    }
    
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      // Draw connections with binary
      particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach(p2 => {
          const dx = p1.x - p2.x
          const dy = p1.y - p2.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          
          if (dist < 150) {
            const opacity = (1 - dist / 150) * 0.15
            ctx.strokeStyle = `rgba(0, 201, 167, ${opacity})`
            ctx.lineWidth = 0.5
            ctx.beginPath()
            ctx.moveTo(p1.x, p1.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.stroke()
            
            // Binary text on line
            if (dist > 50 && dist < 120) {
              const midX = (p1.x + p2.x) / 2
              const midY = (p1.y + p2.y) / 2
              ctx.font = '8px Courier New'
              ctx.fillStyle = `rgba(0, 201, 167, ${opacity * 0.8})`
              ctx.fillText(p1.binary + p2.binary, midX - 5, midY)
            }
          }
        })
      })
      
      // Draw particles
      particles.forEach(p => {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(255, 255, 255, 0.6)'
        ctx.fill()
        
        // Move particle
        p.x += p.vx
        p.y += p.vy
        
        // Bounce off edges
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1
        if (p.y < 0 || p.y > canvas.height * 0.7) p.vy *= -1
      })
      
      animationId = requestAnimationFrame(draw)
    }
    
    resize()
    window.addEventListener('resize', resize)
    draw()
    
    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animationId)
    }
  }, [])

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
    <div className="app">
      {/* Navigation */}
      <nav className="nav">
        <div className="nav-container">
          <a href="/" className="logo">
            <span className="logo-icon">⬡</span>
            <span className="logo-text">OCTY</span>
          </a>
          <div className="nav-links">
            <a href="#standard">The Standard</a>
            <a href="#platform">Platform</a>
            <a href="#modules">Modules</a>
            <a href="#developers">Developers</a>
            <a href="#enterprise">Enterprise</a>
          </div>
          <a href="#contact" className="btn btn-primary">Request Access</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" ref={heroRef}>
        {/* Binary Constellation Canvas */}
        <canvas ref={canvasRef} className="constellation-canvas"></canvas>
        
        {/* Storm Clouds */}
        <div className="storm-clouds">
          <div className="cloud cloud-1"></div>
          <div className="cloud cloud-2"></div>
          <div className="cloud cloud-3"></div>
          <div className="cloud cloud-4"></div>
        </div>
        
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
        
        {/* Lightning Flash */}
        <div className="lightning-container">
          <div className="lightning lightning-1"></div>
          <div className="lightning lightning-2"></div>
          <div className="lightning lightning-3"></div>
        </div>
        
        {/* Binary Rain */}
        <div className="binary-rain">
          {[...Array(35)].map((_, i) => (
            <div key={i} className="rain-column" style={{ 
              left: `${1 + i * 2.9}%`, 
              animationDuration: `${4 + Math.random() * 8}s`,
              animationDelay: `${Math.random() * 6}s`
            }}>
              {'1001010010101001100101'.split('').slice(0, 12 + Math.floor(Math.random() * 8)).map((digit, j) => (
                <span key={j}>{digit}</span>
              ))}
            </div>
          ))}
          {[...Array(20)].map((_, i) => (
            <div key={`b${i}`} className="rain-column rain-fast" style={{ 
              left: `${2 + i * 5}%`, 
              animationDuration: `${4 + Math.random() * 5}s`,
              animationDelay: `${Math.random() * 5}s`
            }}>
              {'0110100101'.split('').slice(0, 6 + Math.floor(Math.random() * 4)).map((digit, j) => (
                <span key={j}>{digit}</span>
              ))}
            </div>
          ))}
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

      {/* Stats Bar */}
      <section className="stats-bar">
        <div className="stats-container">
          <div className="stat">
            <span className="stat-value">70%</span>
            <span className="stat-label">Fleet Cost Reduction</span>
          </div>
          <div className="stat">
            <span className="stat-value">&lt;90s</span>
            <span className="stat-label">Module Swap Time</span>
          </div>
          <div className="stat">
            <span className="stat-value">40+</span>
            <span className="stat-label">Ecosystem Partners</span>
          </div>
          <div className="stat">
            <span className="stat-value">8x</span>
            <span className="stat-label">Redundant Motors</span>
          </div>
        </div>
      </section>

      {/* The Standard Section */}
      <section id="standard" className="standard-section">
        <div className="section-container">
          <div className="standard-content">
            <span className="section-tag">OCTY-STD-001</span>
            <h2 className="section-headline">This Isn't a Product. It's a Standard.</h2>
            <p className="section-description">
              USB-C didn't win because it was the best connector. It won because it was the <em>universal</em> connector. Octy applies the same logic to commercial UAV. We're not selling drones — we're establishing the interoperability layer that the industry desperately needs.
            </p>
            <p className="section-description">
              When every manufacturer builds to OCTY-STD-001, operators stop buying fleets. They buy one airframe and a library of modules. The economics shift from hardware ownership to capability access.
            </p>
            <div className="standard-points">
              <div className="standard-point">
                <span className="point-icon">◇</span>
                <div className="point-content">
                  <h4>Open Hardware Specification</h4>
                  <p>Full mechanical, electrical, and software interface specs published under permissive license. Build modules without asking permission.</p>
                </div>
              </div>
              <div className="standard-point">
                <span className="point-icon">◇</span>
                <div className="point-content">
                  <h4>Universal Mount System</h4>
                  <p>Four-point quick-release with integrated power and data bus. Hot-swap any certified module in under 90 seconds. No tools. No recalibration.</p>
                </div>
              </div>
              <div className="standard-point">
                <span className="point-icon">◇</span>
                <div className="point-content">
                  <h4>Certification-Ready Architecture</h4>
                  <p>Engineered ahead of FAA and EASA modular drone certification frameworks. When regulations arrive, Octy operators are already compliant.</p>
                </div>
              </div>
              <div className="standard-point">
                <span className="point-icon">◇</span>
                <div className="point-content">
                  <h4>Ecosystem-First Growth</h4>
                  <p>40+ module partners and growing. Every new manufacturer that adopts the standard increases the value for every operator in the network.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="platform" className="features-section">
        <div className="section-container">
          <span className="section-tag">PLATFORM CAPABILITIES</span>
          <h2 className="section-headline">Built for the Missions That Matter</h2>
          <div className="features-grid">
            <div className="feature-card">
              <span className="feature-icon">🧠</span>
              <h3>AI Flight Controller</h3>
              <p>Autonomous mission planning with real-time obstacle avoidance. The flight computer adapts to payload characteristics automatically — no manual tuning between module swaps.</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">⚡</span>
              <h3>Hot-Swap Modules</h3>
              <p>Click. Lock. Launch. Our four-point quick-release system completes payload changes in under 90 seconds. Power and data connections establish automatically on mount.</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">⬡</span>
              <h3>Octo-Redundancy</h3>
              <p>Eight independent motor arms means any single failure is non-critical. Lose a motor mid-mission and complete the flight. Designed for operations where failure isn't an option.</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">📡</span>
              <h3>Mesh Networking</h3>
              <p>Multi-unit deployments share telemetry and coordinate autonomously. Swarm operations, relay communications, and distributed sensor coverage — all native to the platform.</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">🔋</span>
              <h3>Adaptive Power</h3>
              <p>Intelligent power management allocates energy based on payload demands. Survey missions optimize for endurance. Heavy-lift operations prioritize thrust reserve.</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">📍</span>
              <h3>RTK Precision</h3>
              <p>Centimeter-accurate positioning with integrated RTK-GPS. Survey-grade geolocation without external base stations. PPK workflow supported for post-processed precision.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Modules Showcase */}
      <section id="modules" className="modules-section">
        <div className="section-container">
          <span className="section-tag">MODULE ECOSYSTEM</span>
          <h2 className="section-headline">One Platform. Every Mission.</h2>
          <p className="section-description centered">
            Swap capabilities in seconds. Every module in the ecosystem works with every OCTY-STD-001 compliant airframe.
          </p>
          <div className="modules-grid">
            <div className="module-card">
              <div className="module-icon">📷</div>
              <h3>Survey Camera</h3>
              <p>61MP full-frame sensor with mechanical shutter. RTK-tagged imagery at 1.2 cm/px GSD from 120m AGL.</p>
            </div>
            <div className="module-card">
              <div className="module-icon">🌾</div>
              <h3>AgriSpray</h3>
              <p>16L tank capacity with variable-rate nozzles. Prescription map integration for precision application.</p>
            </div>
            <div className="module-card">
              <div className="module-icon">📐</div>
              <h3>LiDAR Scanner</h3>
              <p>240,000 pts/sec with 5-return capture. 150m range, IMU-fused for survey-grade point clouds.</p>
            </div>
            <div className="module-card">
              <div className="module-icon">📦</div>
              <h3>Cargo Delivery</h3>
              <p>8kg payload capacity with precision winch deployment. Delivery confirmation via integrated scale.</p>
            </div>
            <div className="module-card">
              <div className="module-icon">🔥</div>
              <h3>Thermal Inspection</h3>
              <p>640×512 radiometric thermal core. MSX fusion overlay and automated anomaly detection.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Ecosystem Architecture Diagram */}
      <section className="ecosystem-section">
        <div className="section-container">
          <span className="section-tag">SYSTEM ARCHITECTURE</span>
          <h2 className="section-headline">The Complete Ecosystem</h2>
          <p className="section-description centered">
            From hardware to cloud. A unified architecture that connects your operations end-to-end.
          </p>
          
          <div className="architecture-diagram">
            {/* Connection Lines SVG */}
            <svg className="connection-lines" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid meet">
              {/* Left side connections */}
              <path className="conn-line" d="M200,150 Q350,150 400,300" />
              <path className="conn-line" d="M200,300 L400,300" />
              <path className="conn-line" d="M200,450 Q350,450 400,300" />
              
              {/* Right side connections */}
              <path className="conn-line" d="M600,300 Q650,150 800,150" />
              <path className="conn-line" d="M600,300 L800,300" />
              <path className="conn-line" d="M600,300 Q650,450 800,450" />
              
              {/* Data flow particles */}
              <circle className="data-particle p1" r="4" />
              <circle className="data-particle p2" r="4" />
              <circle className="data-particle p3" r="4" />
              <circle className="data-particle p4" r="4" />
              <circle className="data-particle p5" r="4" />
              <circle className="data-particle p6" r="4" />
            </svg>

            {/* Third Party Systems - Left */}
            <div className="arch-column arch-left">
              <div className="arch-label">Third-Party Systems</div>
              <div className="arch-node node-external">
                <div className="node-icon">📡</div>
                <div className="node-info">
                  <span className="node-title">Ground Stations</span>
                  <span className="node-desc">GCS & Telemetry</span>
                </div>
              </div>
              <div className="arch-node node-external">
                <div className="node-icon">🛰️</div>
                <div className="node-info">
                  <span className="node-title">RTK Networks</span>
                  <span className="node-desc">NTRIP & Corrections</span>
                </div>
              </div>
              <div className="arch-node node-external">
                <div className="node-icon">🗺️</div>
                <div className="node-info">
                  <span className="node-title">GIS Platforms</span>
                  <span className="node-desc">Mapping & Analysis</span>
                </div>
              </div>
            </div>

            {/* Octy Hardware Kit - Center */}
            <div className="arch-column arch-center">
              <div className="arch-label">Octy Hardware Kit</div>
              <div className="hardware-kit">
                <div className="kit-core">
                  <div className="octy-drone-icon">
                    <svg viewBox="0 0 100 100">
                      <polygon className="drone-body" points="50,20 80,50 50,80 20,50" />
                      <circle className="drone-center" cx="50" cy="50" r="15" />
                      <line className="drone-arm" x1="50" y1="50" x2="15" y2="15" />
                      <line className="drone-arm" x1="50" y1="50" x2="85" y2="15" />
                      <line className="drone-arm" x1="50" y1="50" x2="85" y2="85" />
                      <line className="drone-arm" x1="50" y1="50" x2="15" y2="85" />
                      <circle className="rotor-indicator" cx="15" cy="15" r="8" />
                      <circle className="rotor-indicator" cx="85" cy="15" r="8" />
                      <circle className="rotor-indicator" cx="85" cy="85" r="8" />
                      <circle className="rotor-indicator" cx="15" cy="85" r="8" />
                    </svg>
                  </div>
                  <span className="kit-title">OCTY-X8 Airframe</span>
                </div>
                <div className="kit-modules">
                  <div className="kit-module">
                    <span className="module-dot"></span>
                    <span>Flight Controller</span>
                  </div>
                  <div className="kit-module">
                    <span className="module-dot"></span>
                    <span>Sensor Fusion Unit</span>
                  </div>
                  <div className="kit-module">
                    <span className="module-dot"></span>
                    <span>Payload Interface</span>
                  </div>
                  <div className="kit-module">
                    <span className="module-dot"></span>
                    <span>Comms Gateway</span>
                  </div>
                </div>
                <div className="kit-badge">OCTY-STD-001</div>
              </div>
            </div>

            {/* AI & Cloud - Right */}
            <div className="arch-column arch-right">
              <div className="arch-label">Intelligence Layer</div>
              <div className="arch-node node-ai">
                <div className="node-icon">🧠</div>
                <div className="node-info">
                  <span className="node-title">Edge AI</span>
                  <span className="node-desc">On-device Inference</span>
                </div>
                <div className="node-pulse"></div>
              </div>
              <div className="arch-node node-cloud">
                <div className="node-icon">☁️</div>
                <div className="node-info">
                  <span className="node-title">Octy Cloud</span>
                  <span className="node-desc">Fleet Management</span>
                </div>
                <div className="node-pulse"></div>
              </div>
              <div className="arch-node node-analytics">
                <div className="node-icon">📊</div>
                <div className="node-info">
                  <span className="node-title">Analytics Engine</span>
                  <span className="node-desc">Insights & Reports</span>
                </div>
                <div className="node-pulse"></div>
              </div>
            </div>
          </div>

          {/* Data Flow Legend */}
          <div className="arch-legend">
            <div className="legend-item">
              <span className="legend-line incoming"></span>
              <span>Sensor Data & Commands</span>
            </div>
            <div className="legend-item">
              <span className="legend-line outgoing"></span>
              <span>AI Processing & Analytics</span>
            </div>
            <div className="legend-item">
              <span className="legend-dot"></span>
              <span>Real-time Sync</span>
            </div>
          </div>
        </div>
      </section>

      {/* Octy Cloud Platform */}
      <section className="cloud-section">
        <div className="section-container">
          <div className="cloud-header">
            <span className="section-tag">OCTY CLOUD</span>
            <h2 className="section-headline">Fleet Management, Reinvented</h2>
            <p className="section-description">
              A unified command center for your entire drone operation. Monitor, control, and optimize your fleet with AI-powered insights.
            </p>
          </div>

          <div className="cloud-content">
            <div className="cloud-features">
              <div className="cloud-feature">
                <div className="cloud-feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="3" y="3" width="18" height="18" rx="2"/>
                    <path d="M3 9h18M9 21V9"/>
                  </svg>
                </div>
                <div className="cloud-feature-content">
                  <h4>Real-time Dashboard</h4>
                  <p>Live telemetry, position tracking, and system health for every aircraft in your fleet.</p>
                </div>
              </div>

              <div className="cloud-feature">
                <div className="cloud-feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                  </svg>
                </div>
                <div className="cloud-feature-content">
                  <h4>Mission Planning</h4>
                  <p>Drag-and-drop flight paths, geofencing, and automated waypoint generation.</p>
                </div>
              </div>

              <div className="cloud-feature">
                <div className="cloud-feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="3"/>
                    <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/>
                  </svg>
                </div>
                <div className="cloud-feature-content">
                  <h4>AI Analytics</h4>
                  <p>Predictive maintenance, anomaly detection, and performance optimization algorithms.</p>
                </div>
              </div>

              <div className="cloud-feature">
                <div className="cloud-feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
                  </svg>
                </div>
                <div className="cloud-feature-content">
                  <h4>Team Collaboration</h4>
                  <p>Role-based access, audit logs, and multi-operator coordination tools.</p>
                </div>
              </div>

              <div className="cloud-feature">
                <div className="cloud-feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="2" y="3" width="20" height="14" rx="2"/>
                    <path d="M8 21h8M12 17v4"/>
                  </svg>
                </div>
                <div className="cloud-feature-content">
                  <h4>Remote Operations</h4>
                  <p>Secure BVLOS control with low-latency video streaming and command relay.</p>
                </div>
              </div>

              <div className="cloud-feature">
                <div className="cloud-feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                    <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>
                  </svg>
                </div>
                <div className="cloud-feature-content">
                  <h4>Compliance Reports</h4>
                  <p>Automated flight logs, regulatory documentation, and export-ready reports.</p>
                </div>
              </div>
            </div>

            <div className="cloud-preview">
              <div className="cloud-preview-window">
                <div className="preview-header">
                  <div className="preview-dots">
                    <span></span><span></span><span></span>
                  </div>
                  <span className="preview-title">Octy Cloud — Fleet Overview</span>
                </div>
                <div className="preview-content">
                  <div className="preview-sidebar">
                    <div className="sidebar-item active">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
                    </div>
                    <div className="sidebar-item">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
                    </div>
                    <div className="sidebar-item">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20V10M18 20V4M6 20v-4"/></svg>
                    </div>
                    <div className="sidebar-item">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
                    </div>
                  </div>
                  <div className="preview-main">
                    <div className="preview-map">
                      <div className="map-grid"></div>
                      <div className="drone-marker d1"><span>X8-01</span></div>
                      <div className="drone-marker d2"><span>X8-02</span></div>
                      <div className="drone-marker d3"><span>X8-03</span></div>
                    </div>
                    <div className="preview-stats">
                      <div className="stat-card">
                        <span className="stat-label">Active Units</span>
                        <span className="stat-value">3/5</span>
                      </div>
                      <div className="stat-card">
                        <span className="stat-label">Flight Hours</span>
                        <span className="stat-value">127h</span>
                      </div>
                      <div className="stat-card">
                        <span className="stat-label">Efficiency</span>
                        <span className="stat-value">94%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="cloud-cta">
            <a href="#" className="btn-cloud-primary">Request Early Access</a>
            <a href="#" className="btn-cloud-secondary">View Documentation</a>
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section className="integrations-section">
        <div className="section-container">
          <div className="integrations-header">
            <span className="section-tag section-tag-dark">INTEGRATIONS</span>
            <h2 className="section-headline section-headline-dark">Built on Open Standards</h2>
            <p className="section-description section-desc-dark">
              Native compatibility with industry-leading platforms and protocols. No vendor lock-in.
            </p>
          </div>
          
          <div className="integrations-table">
            <div className="integration-row">
              <div className="integration-category">Flight & Robotics</div>
              <div className="integration-items">
                <div className="integration-item"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ros/ros-original.svg" alt="" /><span>ROS 2</span></div>
                <div className="integration-item"><img src="https://upload.wikimedia.org/wikipedia/commons/1/13/Pixhawk_Logo.svg" alt="" /><span>PX4</span></div>
                <div className="integration-item"><img src="https://raw.githubusercontent.com/ArduPilot/ardupilot_wiki/master/logos/ardupilot_logo.png" alt="" /><span>ArduPilot</span></div>
                <div className="integration-item"><img src="https://mavlink.io/assets/site/logo_mavlink_small.png" alt="" /><span>MAVLink 2.0</span></div>
              </div>
            </div>

            <div className="integration-row">
              <div className="integration-category">Hardware & Edge</div>
              <div className="integration-items">
                <div className="integration-item"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/raspberrypi/raspberrypi-original.svg" alt="" /><span>Raspberry Pi</span></div>
                <div className="integration-item"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/arduino/arduino-original.svg" alt="" /><span>Arduino</span></div>
                <div className="integration-item"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nvidia/nvidia-original.svg" alt="" /><span>NVIDIA Jetson</span></div>
                <div className="integration-item"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg" alt="" /><span>Embedded Linux</span></div>
              </div>
            </div>

            <div className="integration-row">
              <div className="integration-category">Communication</div>
              <div className="integration-items">
                <div className="integration-item"><svg className="int-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5M19.1 4.9c3.9 3.9 3.9 10.3 0 14.2M12 12h.01"/></svg><span>LoRaWAN</span></div>
                <div className="integration-item"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bluetooth/bluetooth-original.svg" alt="" /><span>Bluetooth 5.0</span></div>
                <div className="integration-item"><svg className="int-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg><span>Zigbee</span></div>
                <div className="integration-item"><svg className="int-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg><span>Mesh Network</span></div>
                <div className="integration-item"><svg className="int-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12" y2="18.01"/></svg><span>5G LTE</span></div>
                <div className="integration-item"><svg className="int-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M12 22V12"/><path d="M20 7v10"/><path d="M4 7v10"/></svg><span>Starlink</span></div>
              </div>
            </div>

            <div className="integration-row">
              <div className="integration-category">AI & Computer Vision</div>
              <div className="integration-items">
                <div className="integration-item"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" alt="" /><span>TensorFlow</span></div>
                <div className="integration-item"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg" alt="" /><span>PyTorch</span></div>
                <div className="integration-item"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg" alt="" /><span>OpenCV</span></div>
                <div className="integration-item"><svg className="int-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg><span>YOLO v8</span></div>
              </div>
            </div>

            <div className="integration-row">
              <div className="integration-category">Cloud & DevOps</div>
              <div className="integration-items">
                <div className="integration-item"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg" alt="" /><span>AWS IoT</span></div>
                <div className="integration-item"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg" alt="" /><span>Azure IoT</span></div>
                <div className="integration-item"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg" alt="" /><span>Google Cloud</span></div>
                <div className="integration-item"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" alt="" /><span>Docker</span></div>
                <div className="integration-item"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg" alt="" /><span>Kubernetes</span></div>
              </div>
            </div>

            <div className="integration-row">
              <div className="integration-category">Development</div>
              <div className="integration-items">
                <div className="integration-item"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" alt="" /><span>Python</span></div>
                <div className="integration-item"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" alt="" /><span>C++</span></div>
                <div className="integration-item"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rust/rust-original.svg" alt="" /><span>Rust</span></div>
                <div className="integration-item"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg" alt="" /><span>Go</span></div>
                <div className="integration-item"><svg className="int-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg><span>REST API</span></div>
                <div className="integration-item"><svg className="int-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg><span>MQTT</span></div>
              </div>
            </div>
          </div>

          <p className="integrations-note">+ dozens more through our extensible plugin architecture</p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <div className="section-container">
          <span className="section-tag">FROM THE FIELD</span>
          <h2 className="section-headline">Operators Are Rethinking Fleet Strategy</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <blockquote>
                "We replaced nine specialized aircraft with three Octy units and a module library. Our hangar footprint dropped by 60%, and we're running more missions than ever. The math simply doesn't work any other way."
              </blockquote>
              <div className="testimonial-author">
                <div className="author-info">
                  <span className="author-name">Rachel Torres</span>
                  <span className="author-title">VP Operations, Meridian Surveying</span>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <blockquote>
                "The open spec changed everything for us. We built a custom inspection module for wind turbine blades — something no vendor would prioritize. Now we're licensing it to other operators on the platform. Octy turned us from customers into partners."
              </blockquote>
              <div className="testimonial-author">
                <div className="author-info">
                  <span className="author-name">David Okonkwo</span>
                  <span className="author-title">CTO, GridLine Infrastructure</span>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <blockquote>
                "We've evaluated every major UAV platform. Octy is the only company building for ecosystem scale, not just unit sales. The network effects of an open standard in this market are massive. This is infrastructure, not hardware."
              </blockquote>
              <div className="testimonial-author">
                <div className="author-info">
                  <span className="author-name">Sarah Chen</span>
                  <span className="author-title">Partner, Threshold Ventures</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="final-cta">
        <div className="section-container">
          <h2 className="cta-headline">The Standard Is Set. Your Move.</h2>
          <p className="cta-subheadline">
            Join the operators, manufacturers, and developers building the future of commercial aviation on a single, open foundation.
          </p>
          <a href="#contact" className="btn btn-primary btn-xl">Request Platform Access</a>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <span className="footer-copyright">© 2026 Octy Technologies, Inc. All rights reserved. OCTY-STD-001 is an open specification.</span>
        </div>
      </footer>
    </div>
  )
}

export default App
