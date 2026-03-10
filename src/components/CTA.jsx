import './CTA.css'

function CTA() {
  return (
    <section className="cta-section">
      <div className="section-container">
        <h2 className="cta-headline">Ready to Build the Future of Flight?</h2>
        <p className="cta-subtext">
          Join hundreds of teams already building on the Octy platform. Early access to hardware kits available now.
        </p>
        <div className="cta-buttons">
          <a href="#" className="btn-primary-large">Pre-Order Dev Kit — $499</a>
          <a href="#" className="btn-secondary-large">Talk to Sales</a>
        </div>
        <div className="cta-note">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          <span>30-day money-back guarantee • Free shipping worldwide</span>
        </div>
      </div>
    </section>
  )
}

export default CTA
