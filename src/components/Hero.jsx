import useScrollReveal from '../hooks/useScrollReveal';

const Hero = () => {
  const [ref, isVisible] = useScrollReveal();

  const handleScrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleScrollToCertificates = () => {
    document.getElementById('certificates')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <section id="home" className="section hero-section" ref={ref}>
      <div className={`container hero-content reveal ${isVisible ? 'active' : ''}`}>
        <h1 className="hero-title">
          Hi, I'm <span className="highlight">Jenie Subathra</span>
        </h1>
        <h2 className="hero-subtitle">
          React Developer & Frontend Engineer
        </h2>
        <p className="hero-desc">
          I build accessible, pixel-perfect, and performant web applications using modern React architecture.
          Passionate about clean code, hooks, and seamless user experiences.
        </p>
        <div className="hero-buttons">
          <button onClick={handleScrollToProjects} className="btn btn-primary">
            View Projects
          </button>
          <button onClick={handleScrollToCertificates} className="btn btn-outline">
            View Certificates
          </button>
        </div>
      </div>

      <style jsx="true">{`
        .hero-section {
          min-height: 100vh;
          display: flex;
          align-items: center;
          background: linear-gradient(135deg, var(--bg-color) 0%, #2a2d36 100%);
          padding-top: 5rem;
        }

        .hero-content {
          max-width: 800px;
        }

        .hero-title {
          font-size: 3.5rem;
          margin-bottom: 1rem;
          line-height: 1.1;
        }

        .highlight {
          color: var(--primary-color);
        }

        .hero-subtitle {
          font-size: 2rem;
          color: #a0a0a0;
          margin-bottom: 1.5rem;
        }

        .hero-desc {
          font-size: 1.2rem;
          margin-bottom: 2.5rem;
          max-width: 600px;
          color: #d1d1d1;
        }

        .hero-buttons {
          display: flex;
          gap: 1rem;
        }

        .btn-outline {
          border: 2px solid var(--text-color);
          color: var(--text-color);
          padding: 0.8rem 1.5rem;
          border-radius: 5px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
          background: transparent;
        }

        .btn-outline:hover {
          border-color: var(--primary-color);
          color: var(--primary-color);
        }

        @media (max-width: 768px) {
          .hero-title {
            font-size: 2.5rem;
          }
          .hero-subtitle {
            font-size: 1.5rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
