import { useState } from 'react'
import './App.css'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gradient">
      {/* Navigation */}
      <nav className="nav-fixed">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <div className="nav-brand">
                <span className="primary">TSP</span>
                <span className="subtitle">Thottam Software Products</span>
              </div>
            </div>
            
            <div className="hidden md:block">
              <div className="nav-links">
                <a href="#home" className="nav-link active">Home</a>
                <a href="#services" className="nav-link">Services</a>
                <a href="#about" className="nav-link">About</a>
                <a href="#contact" className="nav-link">Contact</a>
              </div>
            </div>

            <button 
              className="md:hidden nav-mobile-toggle"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24" width="24" height="24">
                {isMenuOpen ? (
                  <path d="M18.3 5.71c-.39-.39-1.02-.39-1.41 0L12 10.59 7.11 5.7c-.39-.39-1.02-.39-1.41 0-.39.39-.39 1.02 0 1.41L10.59 12 5.7 16.89c-.39.39-.39 1.02 0 1.41.39.39 1.02.39 1.41 0L12 13.41l4.89 4.89c.39.39 1.02.39 1.41 0 .39-.39.39-1.02 0-1.41L13.41 12l4.89-4.89c.38-.38.38-1.02 0-1.4z"/>
                ) : (
                  <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
                )}
              </svg>
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden">
            <div className="nav-mobile-menu">
              <a href="#home" className="nav-mobile-link">Home</a>
              <a href="#services" className="nav-mobile-link">Services</a>
              <a href="#about" className="nav-mobile-link">About</a>
              <a href="#contact" className="nav-mobile-link">Contact</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero-section px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="hero-content">
            <div className="logo-container mb-8">
              <img src="/tsp-logo.svg" alt="TSP Logo" className="hero-logo mx-auto" />
            </div>
            <h1 className="hero-title md:text-7xl">
              <span className="primary">TSP</span>
            </h1>
            <p className="hero-subtitle md:text-2xl">
              Thottam Software Products
            </p>
            <p className="hero-description">
              Innovative software products building apps and web portals around 
              <span className="highlight">fitness</span>, <span className="highlight">lifestyle</span>, and <span className="highlight">healthcare</span>.
            </p>
            <div className="process-steps">
              <div className="process-item">
                <span className="process-dot">1</span>
                <span className="process-text">Ideate</span>
              </div>
              <div className="process-item">
                <span className="process-dot">2</span>
                <span className="process-text">Iterate</span>
              </div>
              <div className="process-item">
                <span className="process-dot">3</span>
                <span className="process-text">Develop with AI</span>
              </div>
              <div className="process-item">
                <span className="process-dot">4</span>
                <span className="process-text">Test</span>
              </div>
              <div className="process-item">
                <span className="process-dot">5</span>
                <span className="process-text">Release</span>
              </div>
            </div>
            <div className="hero-buttons sm:flex-row">
              <button className="btn-primary">
                Explore Our Apps
              </button>
              <button className="btn-secondary">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section section-bg">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h2 className="section-title">Our Focus Areas</h2>
            <p className="section-description">
              Building innovative apps and web portals that enhance your daily life
            </p>
          </div>

          <div className="grid md:grid-cols-3">
            <div className="service-card">
              <div className="service-icon fitness">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" width="32" height="32">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="service-title">Fitness Apps</h3>
              <p className="service-description">
                AI-powered fitness applications that track your progress, suggest workouts, and help you achieve your health goals with personalized insights.
              </p>
            </div>

            <div className="service-card">
              <div className="service-icon lifestyle">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" width="32" height="32">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="service-title">Lifestyle Platforms</h3>
              <p className="service-description">
                Smart lifestyle management platforms that help organize your daily routines, habits, and personal growth journey with intelligent recommendations.
              </p>
            </div>

            <div className="service-card">
              <div className="service-icon healthcare">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" width="32" height="32">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="service-title">Healthcare Solutions</h3>
              <p className="service-description">
                Comprehensive healthcare web portals that connect patients, providers, and wellness data for better health outcomes and preventive care.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section">
        <div className="max-w-7xl mx-auto">
          <div className="about-grid lg:grid-cols-2">
            <div className="about-content">
              <h2>About TSP</h2>
              <p className="about-text">
                Thottam Software Products is an innovative software company specializing in 
                apps and web portals around fitness, lifestyle, and healthcare.
              </p>
              <p className="about-text-secondary">
                Our development process follows a proven methodology: we <strong>ideate</strong> creative solutions, 
                <strong>iterate</strong> on user feedback, <strong>develop</strong> utilizing current trends in AI, 
                thoroughly <strong>test</strong> for quality, and finally <strong>release</strong> to make a real impact.
              </p>
              <div className="upcoming-banner">
                <div className="banner-icon">🚀</div>
                <div className="banner-text">
                  <strong>Coming Soon!</strong><br/>
                  We will publish our key apps and web portals soon. Stay tuned for innovative solutions that will transform your wellness journey.
                </div>
              </div>
              <div className="tech-stack">
                <span className="tech-badge ai">AI/ML</span>
                <span className="tech-badge">React</span>
                <span className="tech-badge">React Native</span>
                <span className="tech-badge">Node.js</span>
                <span className="tech-badge">Python</span>
                <span className="tech-badge">Cloud</span>
              </div>
            </div>
            <div className="stats-container">
              <div className="stat-card-primary">
                <div className="stat-number">3</div>
                <div className="stat-label">Key Focus Areas</div>
                <div className="stat-sublabel">Fitness • Lifestyle • Healthcare</div>
              </div>
              <div className="stat-card-secondary">
                <div className="stat-number-small">5</div>
                <div className="stat-label-small">Development Steps</div>
                <div className="stat-sublabel-small">Ideate → Iterate → Develop → Test → Release</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section section-bg">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="section-title">Ready to Transform Your Wellness Journey?</h2>
          <p className="section-description">
            Get in touch to learn more about our upcoming fitness, lifestyle, and healthcare solutions.
          </p>
          
          <div className="contact-grid md:grid-cols-3">
            <div className="contact-item">
              <div className="contact-icon email">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" width="32" height="32">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="contact-title">Email</h3>
              <p className="contact-info">founder@thottamgroup.org</p>
            </div>
            
            <div className="contact-item">
              <div className="contact-icon innovation">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" width="32" height="32">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="contact-title">Innovation</h3>
              <p className="contact-info">AI-Powered Solutions</p>
            </div>
            
            <div className="contact-item">
              <div className="contact-icon launch">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" width="32" height="32">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="contact-title">Launch</h3>
              <p className="contact-info">Coming Soon</p>
            </div>
          </div>

          <button className="btn-primary">
            Contact Founder
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="max-w-7xl mx-auto text-center">
          <div className="footer-brand">
            <span className="primary">TSP</span>
            <span className="subtitle">Thottam Software Products</span>
          </div>
          <p className="footer-tagline">
            Transforming wellness through innovative apps and web portals.
          </p>
          <div className="footer-divider">
            <p className="footer-copyright">
              © 2026 Thottam Software Products. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
