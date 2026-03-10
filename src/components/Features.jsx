import './Features.css'

function Features() {
  const features = [
    {
      icon: '🧠',
      title: 'AI Flight Controller',
      description: 'Autonomous mission planning with real-time obstacle avoidance. The flight computer adapts to payload characteristics automatically — no manual tuning between module swaps.'
    },
    {
      icon: '⚡',
      title: 'Hot-Swap Modules',
      description: 'Click. Lock. Launch. Our four-point quick-release system completes payload changes in under 90 seconds. Power and data connections establish automatically on mount.'
    },
    {
      icon: '⬡',
      title: 'Octo-Redundancy',
      description: 'Eight independent motor arms means any single failure is non-critical. Lose a motor mid-mission and complete the flight. Designed for operations where failure isn\'t an option.'
    },
    {
      icon: '📡',
      title: 'Mesh Networking',
      description: 'Multi-unit deployments share telemetry and coordinate autonomously. Swarm operations, relay communications, and distributed sensor coverage — all native to the platform.'
    },
    {
      icon: '🔋',
      title: 'Adaptive Power',
      description: 'Intelligent power management allocates energy based on payload demands. Survey missions optimize for endurance. Heavy-lift operations prioritize thrust reserve.'
    },
    {
      icon: '📍',
      title: 'RTK Precision',
      description: 'Centimeter-accurate positioning with integrated RTK-GPS. Survey-grade geolocation without external base stations. PPK workflow supported for post-processed precision.'
    }
  ]

  return (
    <section id="platform" className="features-section">
      <div className="section-container">
        <span className="section-tag">PLATFORM CAPABILITIES</span>
        <h2 className="section-headline">Built for the Missions That Matter</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div className="feature-card" key={index}>
              <span className="feature-icon">{feature.icon}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
