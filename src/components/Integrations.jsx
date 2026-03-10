import './Integrations.css'

function Integrations() {
  const integrations = [
    { category: 'Flight Controller', items: ['Pixhawk 6X', 'Cube Orange+', 'Holybro Kakute', 'CUAV Nora'] },
    { category: 'Companion Computer', items: ['NVIDIA Jetson', 'Raspberry Pi 5', 'Qualcomm RB5', 'Intel NUC'] },
    { category: 'Communication', items: ['Microhard pDDL', 'Silvus StreamCaster', 'Doodle Labs', 'LTE/5G Modems'] },
    { category: 'Payload SDK', items: ['Sony Cameras', 'FLIR Thermal', 'Gremsy Gimbals', 'LiDAR Sensors'] },
    { category: 'GCS Software', items: ['QGroundControl', 'Mission Planner', 'Auterion Suite', 'Custom GCS'] },
    { category: 'Cloud & APIs', items: ['MAVLink 2.0', 'ROS 2', 'DroneCore SDK', 'REST/GraphQL'] }
  ]

  return (
    <section className="integrations-section">
      <div className="section-container">
        <span className="section-tag">TECH INTEGRATIONS</span>
        <h2 className="section-headline">Works With Your Stack</h2>
        <p className="section-description">
          Native compatibility with industry-standard components. No vendor lock-in, ever.
        </p>

        <div className="integrations-table">
          {integrations.map((row, index) => (
            <div className="integration-row" key={index}>
              <div className="integration-category">{row.category}</div>
              <div className="integration-items">
                {row.items.map((item, i) => (
                  <span key={i}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="integrations-note">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M13 10V3L4 14h7v7l9-11h-7z"/>
          </svg>
          <span>New integrations added monthly. <a href="#">Request an integration →</a></span>
        </div>
      </div>
    </section>
  )
}

export default Integrations
