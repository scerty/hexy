import './Modules.css'

function Modules() {
  const modules = [
    {
      icon: '📷',
      title: 'Survey Camera',
      description: '61MP full-frame sensor with mechanical shutter. RTK-tagged imagery at 1.2 cm/px GSD from 120m AGL.'
    },
    {
      icon: '🌾',
      title: 'AgriSpray',
      description: '16L tank capacity with variable-rate nozzles. Prescription map integration for precision application.'
    },
    {
      icon: '📐',
      title: 'LiDAR Scanner',
      description: '240,000 pts/sec with 5-return capture. 150m range, IMU-fused for survey-grade point clouds.'
    },
    {
      icon: '📦',
      title: 'Cargo Delivery',
      description: '8kg payload capacity with precision winch deployment. Delivery confirmation via integrated scale.'
    },
    {
      icon: '🔥',
      title: 'Thermal Inspection',
      description: '640×512 radiometric thermal core. MSX fusion overlay and automated anomaly detection.'
    }
  ]

  return (
    <section id="modules" className="modules-section">
      <div className="section-container">
        <span className="section-tag">MODULE ECOSYSTEM</span>
        <h2 className="section-headline">One Platform. Every Mission.</h2>
        <p className="section-description centered">
          Swap capabilities in seconds. Every module in the ecosystem works with every OCTY-STD-001 compliant airframe.
        </p>
        <div className="modules-grid">
          {modules.map((module, index) => (
            <div className="module-card" key={index}>
              <div className="module-icon">{module.icon}</div>
              <h3>{module.title}</h3>
              <p>{module.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Modules
