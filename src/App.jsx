import './App.css'
import {
  Navbar,
  Hero,
  StatsBar,
  Standard,
  Features,
  Modules,
  Ecosystem,
  PlatformStack,
  CloudSection,
  Integrations,
  Testimonials,
  CTA,
  Footer
} from './components'

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <StatsBar />
      <Standard />
      <Features />
      <Modules />
      <Ecosystem />
      <PlatformStack />
      <CloudSection />
      <Integrations />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  )
}

export default App