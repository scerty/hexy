import './StatsBar.css'

function StatsBar() {
  const stats = [
    { value: '70%', label: 'Fleet Cost Reduction' },
    { value: '<90s', label: 'Module Swap Time' },
    { value: '40+', label: 'Ecosystem Partners' },
    { value: '8x', label: 'Redundant Motors' }
  ]

  return (
    <section className="stats-bar">
      <div className="stats-container">
        {stats.map((stat, index) => (
          <div className="stat" key={index}>
            <span className="stat-value">{stat.value}</span>
            <span className="stat-label">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default StatsBar
