import useScrollReveal from '../hooks/useScrollReveal';

const About = () => {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="about" className="section about-section" ref={ref}>
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className={`about-grid reveal ${isVisible ? 'active' : ''}`}>
          <div className="about-image">
            <img src="/profile.JPG" alt="Jenie Subathra" className="profile-photo" />
          </div>
          <div className="about-text">
            <h3>My Journey with React</h3>
            <p>
              I started my web development journey with vanilla JavaScript, but discovering <strong>React</strong> changed everything.
              The component-based architecture allowed me to think in modular, reusable blocks, making complex UI logic manageable.
            </p>
            <p>
              Over the years, I've honed my skills in modern <strong>React 18+</strong> features. From managing complex state with
              <strong> Context API</strong> and Reducers to optimizing performance with <strong>useMemo</strong> and
              <strong> useCallback</strong>, I strive to write efficient and maintainable code.
            </p>
            <p>
              Whether it's building Single Page Applications (SPAs) with <strong>React Router</strong> or integrating RESTful APIs
              with <strong>Axios</strong>, I love the ecosystem and the flexibility it offers.
            </p>
          </div>
        </div>
      </div>

      <style jsx="true">{`
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 4rem;
          align-items: center;
        }

        .about-image {
          position: relative;
          height: 300px;
          background: #282c34;
          border-radius: 10px;
          display: flex;
          justify-content: center;
          align-items: center;
          border: 2px solid var(--primary-color);
          overflow: hidden;
        }

        .profile-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .about-image:hover .profile-photo {
          transform: scale(1.05);
        }

        .about-text h3 {
          font-size: 1.8rem;
          margin-bottom: 1.5rem;
          color: var(--text-color);
        }

        .about-text p {
          margin-bottom: 1.5rem;
          font-size: 1.1rem;
          color: #d1d1d1;
        }
        
        .about-text strong {
            color: var(--primary-color);
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr;
            text-align: center;
          }
        }
      `}</style>
    </section>
  );
};

export default About;
