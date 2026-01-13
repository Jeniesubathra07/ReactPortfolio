import { projects } from '../data/projects';
import useScrollReveal from '../hooks/useScrollReveal';

const Projects = () => {
    const [ref, isVisible] = useScrollReveal();

    return (
        <section id="projects" className="section projects-section" ref={ref}>
            <div className="container">
                <h2 className="section-title">React Projects</h2>

                <div className={`grid-2 reveal ${isVisible ? 'active' : ''}`}>
                    {projects.map((project) => (
                        <div key={project.id} className="project-card">
                            <div className="card-content">
                                <h3>{project.title}</h3>
                                <p className="description">{project.description}</p>

                                <div className="tech-stack">
                                    {project.techStack.map((tech, index) => (
                                        <span key={index} className="tech-tag">{tech}</span>
                                    ))}
                                </div>

                                <ul className="features-list">
                                    {project.features.map((feature, index) => (
                                        <li key={index}>• {feature}</li>
                                    ))}
                                </ul>

                                <a href={project.repoUrl} className="btn btn-outline small">View Code</a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx="true">{`
        .project-card {
          background: var(--card-bg);
          border-radius: 10px;
          overflow: hidden;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          border: 1px solid #333;
        }

        .project-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0,0,0,0.2);
          border-color: var(--primary-color);
        }

        .card-content {
          padding: 2rem;
        }

        .project-card h3 {
          font-size: 1.5rem;
          margin-bottom: 1rem;
          color: var(--primary-color);
        }

        .description {
          color: #ccc;
          margin-bottom: 1.5rem;
          height: 60px; /* simple fixed height for alignment */
          overflow: hidden;
        }

        .tech-stack {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
        }

        .tech-tag {
          font-size: 0.8rem;
          background: #333;
          padding: 0.3rem 0.6rem;
          border-radius: 4px;
          color: #aaa;
        }

        .features-list {
          margin-bottom: 2rem;
          color: #ddd;
          font-size: 0.95rem;
        }

        .features-list li {
          margin-bottom: 0.5rem;
        }

        .btn.small {
          padding: 0.5rem 1rem;
          font-size: 0.9rem;
        }
      `}</style>
        </section>
    );
};

export default Projects;
