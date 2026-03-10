import './Ecosystem.css'

function Ecosystem() {
  return (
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
            <path className="conn-line" d="M200,150 Q350,150 400,300" />
            <path className="conn-line" d="M200,300 L400,300" />
            <path className="conn-line" d="M200,450 Q350,450 400,300" />
            <path className="conn-line" d="M600,300 Q650,150 800,150" />
            <path className="conn-line" d="M600,300 L800,300" />
            <path className="conn-line" d="M600,300 Q650,450 800,450" />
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
  )
}

export default Ecosystem
