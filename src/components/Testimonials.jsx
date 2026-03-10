import './Testimonials.css'

function Testimonials() {
  const testimonials = [
    {
      text: "Octy reduced our fleet maintenance costs by 40%. The modular system means we're no longer throwing away entire drones when one component fails.",
      name: "Sarah Chen",
      role: "Head of Drone Operations, AgriTech Solutions"
    },
    {
      text: "Finally, an open standard that actually works. We've integrated Octy with our existing Pixhawk setup in under a week.",
      name: "Marcus Weber",
      role: "CTO, SkyMapping GmbH"
    },
    {
      text: "The developer ecosystem around Octy is incredible. We built a custom payload adapter in days, not months.",
      name: "Dr. Aisha Patel",
      role: "Research Lead, MIT Aerospace Lab"
    }
  ]

  return (
    <section className="testimonials-section">
      <div className="section-container">
        <span className="section-tag">TRUSTED BY INNOVATORS</span>
        <h2 className="section-headline">What Builders Say</h2>

        <div className="testimonials-grid">
          {testimonials.map((item, index) => (
            <div className="testimonial" key={index}>
              <p className="testimonial-text">"{item.text}"</p>
              <div className="testimonial-author">
                <div className="author-avatar">{item.name.split(' ').map(n => n[0]).join('')}</div>
                <div className="author-info">
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
