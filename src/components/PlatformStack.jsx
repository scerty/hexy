import './PlatformStack.css'

function PlatformStack() {
  return (
    <section className="platform-stack-section">
      <div className="section-container">
        <span className="section-tag">PLATFORM ARCHITECTURE</span>
        <h2 className="section-headline">The Octy Stack</h2>
        <p className="section-description centered">
          A complete, vertically integrated platform. From silicon to cloud, we own the stack.
        </p>

        <div className="platform-stack">
          {/* Layer 1 */}
          <div className="stack-row">
            <div className="stack-visuals vehicles-row">
              <div className="vehicle-icons">
                <svg className="vehicle-icon" viewBox="0 0 80 40" aria-hidden="true">
                  <path d="M5,25 L40,10 L75,25 L40,30 Z" fill="currentColor" opacity="0.85" />
                  <ellipse cx="40" cy="23" rx="12" ry="5" fill="currentColor" opacity="0.75" />
                </svg>

                <svg className="vehicle-icon" viewBox="0 0 60 60" aria-hidden="true">
                  <line x1="30" y1="30" x2="10" y2="10" stroke="currentColor" strokeWidth="3" />
                  <line x1="30" y1="30" x2="50" y2="10" stroke="currentColor" strokeWidth="3" />
                  <line x1="30" y1="30" x2="50" y2="50" stroke="currentColor" strokeWidth="3" />
                  <line x1="30" y1="30" x2="10" y2="50" stroke="currentColor" strokeWidth="3" />
                  <circle cx="10" cy="10" r="6" fill="currentColor" />
                  <circle cx="50" cy="10" r="6" fill="currentColor" />
                  <circle cx="50" cy="50" r="6" fill="currentColor" />
                  <circle cx="10" cy="50" r="6" fill="currentColor" />
                  <rect x="22" y="22" width="16" height="16" rx="2" fill="currentColor" opacity="0.9" />
                </svg>

                <svg className="vehicle-icon vtol" viewBox="0 0 80 50" aria-hidden="true">
                  <path d="M10,35 L40,15 L70,35 L55,35 L55,40 L25,40 L25,35 Z" fill="currentColor" opacity="0.9" />
                  <rect x="32" y="25" width="16" height="12" rx="2" fill="currentColor" opacity="0.75" />
                </svg>

                <svg className="vehicle-icon" viewBox="0 0 60 60" aria-hidden="true">
                  <ellipse cx="30" cy="30" rx="25" ry="10" fill="currentColor" opacity="0.78" />
                  <circle cx="30" cy="30" r="8" fill="currentColor" opacity="0.92" />
                  <rect x="27" y="10" width="6" height="15" rx="2" fill="currentColor" opacity="0.85" />
                </svg>

                <svg className="vehicle-icon rover" viewBox="0 0 70 40" aria-hidden="true">
                  <rect x="10" y="10" width="50" height="20" rx="4" fill="currentColor" opacity="0.88" />
                  <circle cx="18" cy="32" r="7" fill="currentColor" opacity="0.72" />
                  <circle cx="52" cy="32" r="7" fill="currentColor" opacity="0.72" />
                </svg>
              </div>
            </div>

            <div className="stack-info">
              <h4>Compatible Systems</h4>
              <p>We integrate with OEM partners who build OCTY-STD-001 compliant vehicles.</p>
            </div>
          </div>

          {/* Layer 2 */}
          <div className="stack-row">
            <div className="stack-visuals">
              <div className="app-tags">
                <span className="app-tag accent">Visual Navigation</span>
                <span className="app-tag accent">Object Detection</span>
                <span className="app-tag accent">Cargo Delivery</span>
                <span className="app-tag add-more">+</span>
              </div>
            </div>
            <div className="stack-info">
              <h4>Third Party Apps</h4>
              <p>Independent development and deployment via Octy App Framework.</p>
            </div>
          </div>

          {/* Layer 3 */}
          <div className="stack-row">
            <div className="stack-visuals">
              <div className="sdk-tags">
                <span className="sdk-tag">Geo SDK</span>
                <span className="sdk-tag">Vision SDK</span>
                <span className="sdk-tag">Radio SDK</span>
                <span className="sdk-tag">Payload SDK</span>
              </div>
              <div className="sdk-base">Octy APIs &amp; SDK</div>
            </div>
            <div className="stack-info">
              <h4>APIs, SDKs and Services</h4>
              <p>Control vehicle and payloads with key system APIs.</p>
            </div>
          </div>

          {/* Layer 4 */}
          <div className="stack-row">
            <div className="stack-visuals">
              <div className="ui-blocks">
                <span className="ui-block">Octy Suite</span>
                <span className="ui-block">Octy Mission Control</span>
              </div>
            </div>
            <div className="stack-info">
              <h4>User Interfaces</h4>
              <p>Unified UI across all vehicle types, anywhere in the world.</p>
            </div>
          </div>

          {/* Layer 5 */}
          <div className="stack-row">
            <div className="stack-visuals">
              <div className="os-blocks">
                <span className="os-block">OctyOS</span>
                <span className="os-block secondary">PX4</span>
              </div>
              <div className="hardware-block">Octy Core, AINode and 3rd Party Hardware</div>
            </div>
            <div className="stack-info">
              <h4>OS &amp; Hardware Platform</h4>
              <p>Core software and hardware foundation. Open source, enterprise grade.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PlatformStack;