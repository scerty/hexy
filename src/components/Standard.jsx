import './Standard.css'

function Standard() {
  const points = [
    {
      title: 'Open Hardware Specification',
      description: 'Full mechanical, electrical, and software interface specs published under permissive license. Build modules without asking permission.'
    },
    {
      title: 'Universal Mount System',
      description: 'Four-point quick-release with integrated power and data bus. Hot-swap any certified module in under 90 seconds. No tools. No recalibration.'
    },
    {
      title: 'Certification-Ready Architecture',
      description: 'Engineered ahead of FAA and EASA modular drone certification frameworks. When regulations arrive, Octy operators are already compliant.'
    },
    {
      title: 'Ecosystem-First Growth',
      description: '40+ module partners and growing. Every new manufacturer that adopts the standard increases the value for every operator in the network.'
    }
  ]

  return (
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
            {points.map((point, index) => (
              <div className="standard-point" key={index}>
                <span className="point-icon">◇</span>
                <div className="point-content">
                  <h4>{point.title}</h4>
                  <p>{point.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Standard
