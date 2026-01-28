import { BrowserRouter as Router } from 'react-router-dom';
import { useEffect, useState } from 'react';
import PillNav from './Components/PillNav';
import Galaxy from './Components/Galaxy';
import reactLogo from './assets/react.svg';
import profileImg from './assets/1.jpeg';
import './App.css';

function App() {
  const [shootingStars, setShootingStars] = useState([]);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!media) return;

    const update = () => setReducedMotion(Boolean(media.matches));
    update();

    // Safari fallback uses addListener/removeListener
    if (media.addEventListener) {
      media.addEventListener('change', update);
      return () => media.removeEventListener('change', update);
    }
    media.addListener(update);
    return () => media.removeListener(update);
  }, []);

  // Create shooting stars effect
  useEffect(() => {
    if (reducedMotion) return;
    const createShootingStar = () => {
      const star = {
        id: Math.random(),
        top: Math.random() * 50,
        left: Math.random() * 100,
        duration: 1 + Math.random() * 2,
        delay: Math.random() * 5
      };
      
      setShootingStars(prev => [...prev, star]);
      
      setTimeout(() => {
        setShootingStars(prev => prev.filter(s => s.id !== star.id));
      }, (star.duration + star.delay) * 1000);
    };

    const interval = setInterval(createShootingStar, 5000);
    return () => clearInterval(interval);
  }, [reducedMotion]);

  // Create cosmic dust particles
  useEffect(() => {
    if (reducedMotion) return;
    const dustContainer = document.querySelector('.cosmic-dust');
    if (!dustContainer) return;

    for (let i = 0; i < 20; i++) {
      const particle = document.createElement('div');
      particle.className = 'dust-particle';
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      particle.style.animationDelay = `${Math.random() * 3}s`;
      particle.style.animationDuration = `${2 + Math.random() * 3}s`;
      dustContainer.appendChild(particle);
    }
    return () => {
      dustContainer.innerHTML = '';
    };
  }, [reducedMotion]);

  return (
    <Router>
      <div className="App">
        {/* Galaxy Background */}
        <div className="galaxy-background">
          <Galaxy
            mouseRepulsion
            mouseInteraction
            density={0.8}
            glowIntensity={0.3}
            saturation={0.2}
            hueShift={220}
            twinkleIntensity={0.3}
            rotationSpeed={0.02}
            repulsionStrength={2}
            autoCenterRepulsion={0}
            starSpeed={0.2}
            speed={0.6}
            transparent={false}
            disableAnimation={reducedMotion}
            mouseInteraction={!reducedMotion}
            maxFps={reducedMotion ? 0 : 45}
          />
        </div>

        {/* Nebula Overlay */}
        <div className="nebula-overlay" />

        {/* Cosmic Dust */}
        <div className="cosmic-dust" />

        {/* Shooting Stars */}
        {shootingStars.map(star => (
          <div
            key={star.id}
            className="shooting-star"
            style={{
              top: `${star.top}%`,
              left: `${star.left}%`,
              animation: `shootingStar ${star.duration}s linear ${star.delay}s forwards`
            }}
          />
        ))}

        <style>
          {`
            @keyframes shootingStar {
              0% {
                transform: translate3d(0, 0, 0);
                opacity: 1;
              }
              100% {
                transform: translate3d(300px, 300px, 0);
                opacity: 0;
              }
            }
          `}
        </style>

        <PillNav
          logo={reactLogo}
          logoAlt="Portfolio Logo"
          items={[
            { label: 'Home', href: '#home' },
            { label: 'About', href: '#about' },
            { label: 'Projects', href: '#projects' },
            { label: 'Contact', href: '#contact' }
          ]}
          activeHref="#home"
          className="custom-nav"
          ease="power2.easeOut"
          baseColor="rgba(10, 10, 30, 0.95)"
          pillColor="rgba(74, 74, 255, 0.2)"
          hoveredPillTextColor="#ffffff"
          pillTextColor="#b8b8d4"
          initialLoadAnimation={true}
        />

        {/* Hero Section */}
        <section id="home" className="hero-section">
          <div className="hero-content">
            <h1 className="hero-title">
              Hi, I'm <span className="highlight">Taha</span>
            </h1>
            <p className="hero-subtitle">
              A PASSIONATE DEVELOPER CRAFTING BEAUTIFUL DIGITAL EXPERIENCES
              ACROSS THE COSMOS OF CODE
            </p>
            <div className="hero-buttons">
              <a href="#projects" className="btn-primary">VIEW MY WORK</a>
              <a href="#contact" className="btn-secondary">GET IN TOUCH</a>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="section">
          <div className="section-content about-content">
            <div className="about-image">
              <img src={profileImg} alt="Taha" />
            </div>
            <div className="about-text">
              <h2 className="section-title">About Me</h2>
              <p className="section-text">
                I'm a passionate developer who loves building beautiful and functional web applications
                that transcend the ordinary. With expertise in modern technologies and a creative approach
                to problem-solving, I craft seamless user experiences that make a lasting impact.
                Every project is a journey through the digital universe, where innovation meets elegance.
              </p>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="section">
          <div className="section-content">
            <h2 className="section-title">Projects</h2>
            <p className="section-text">
              Explore my constellation of recent work and innovative projects
            </p>
            <div className="projects-grid">
              <div className="project-card">
                <h3>Galaxy Portfolio</h3>
                <p>
                  An immersive portfolio experience featuring interactive 3D galaxy effects,
                  smooth animations, and a cosmic aesthetic that pushes the boundaries of web design.
                </p>
              </div>
              <div className="project-card">
                <h3>Stellar UI Components</h3>
                <p>
                  A collection of reusable, beautifully animated React components with a space-themed
                  design system that brings any application to life.
                </p>
              </div>
              <div className="project-card">
                <h3>Nebula Dashboard</h3>
                <p>
                  A data visualization platform with stunning cosmic visuals and intuitive interactions
                  that transform complex data into beautiful insights.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section">
          <div className="section-content">
            <h2 className="section-title">Contact</h2>
            <p className="section-text">
              Ready to launch your next project? Let's connect across the digital cosmos
            </p>
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label htmlFor="name">NAME</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your name"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">EMAIL</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="your.email@example.com"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">MESSAGE</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell me about your project..."
                  required
                />
              </div>
              <button type="submit" className="submit-btn">
                SEND MESSAGE
              </button>
            </form>
          </div>
        </section>
      </div>
    </Router>
  );
}

export default App;