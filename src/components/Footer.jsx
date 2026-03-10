import './Footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    Product: ['Platform', 'Modules', 'Cloud', 'Pricing', 'Changelog'],
    Developers: ['Documentation', 'API Reference', 'SDKs', 'Community', 'GitHub'],
    Company: ['About', 'Blog', 'Careers', 'Press Kit', 'Contact'],
    Legal: ['Privacy', 'Terms', 'Security', 'Compliance']
  }

  return (
    <footer className="footer">
      <div className="section-container">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src="/octy-logo.svg" alt="Octy" className="footer-logo" />
            <p>Building the universal standard for modular unmanned systems.</p>
            <div className="footer-social">
              <a href="#" aria-label="Twitter">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
              </a>
              <a href="#" aria-label="GitHub">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
              </a>
              <a href="#" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
              <a href="#" aria-label="Discord">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18.93 5.34a16.89 16.89 0 0 0-4.07-1.23.06.06 0 0 0-.07.03c-.18.31-.38.72-.52 1.04a15.72 15.72 0 0 0-4.57 0c-.14-.33-.35-.73-.53-1.04a.06.06 0 0 0-.07-.03 16.84 16.84 0 0 0-4.07 1.23.06.06 0 0 0-.03.02C2.1 9.42 1.27 13.38 1.68 17.29a.07.07 0 0 0 .03.05 16.94 16.94 0 0 0 5.03 2.47.06.06 0 0 0 .07-.02c.39-.52.73-1.06 1.03-1.64a.06.06 0 0 0-.04-.09 11.11 11.11 0 0 1-1.57-.73.06.06 0 0 1-.01-.1c.1-.08.21-.16.31-.24a.06.06 0 0 1 .07-.01c3.29 1.46 6.85 1.46 10.1 0a.06.06 0 0 1 .07.01c.1.08.21.16.31.24a.06.06 0 0 1 0 .1c-.5.29-1.02.53-1.57.73a.06.06 0 0 0-.03.09c.3.58.65 1.12 1.03 1.64a.06.06 0 0 0 .07.02 16.89 16.89 0 0 0 5.04-2.47.07.07 0 0 0 .02-.05c.49-4.87-.82-9.1-3.46-12.85a.05.05 0 0 0-.02-.02zM8.68 14.81c-1.14 0-2.08-1.02-2.08-2.28s.92-2.28 2.08-2.28c1.17 0 2.1 1.03 2.08 2.28 0 1.26-.92 2.28-2.08 2.28zm7.68 0c-1.14 0-2.08-1.02-2.08-2.28s.92-2.28 2.08-2.28c1.17 0 2.1 1.03 2.08 2.28 0 1.26-.91 2.28-2.08 2.28z"></path></svg>
              </a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div className="footer-column" key={title}>
              <h4>{title}</h4>
              <ul>
                {links.map((link, i) => (
                  <li key={i}><a href="#">{link}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} Octy Technologies Inc. All rights reserved.</p>
          <p>Made with precision in San Francisco 🇺🇸</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
