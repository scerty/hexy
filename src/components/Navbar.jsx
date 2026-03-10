import './Navbar.css'

function Navbar() {
  return (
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
  )
}

export default Navbar
