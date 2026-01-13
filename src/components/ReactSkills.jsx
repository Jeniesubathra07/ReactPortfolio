import useScrollReveal from '../hooks/useScrollReveal';

const ReactSkills = () => {
    const [ref, isVisible] = useScrollReveal();

    const skillCategories = [
        {
            title: 'Core React',
            skills: ['JSX', 'Functional Components', 'Props & State', 'Component Lifecycle', 'Virtual DOM']
        },
        {
            title: 'Hooks',
            skills: ['useState', 'useEffect', 'useContext', 'useReducer', 'useMemo/useCallback', 'Custom Hooks']
        },
        {
            title: 'Ecosystem',
            skills: ['React Router', 'Redux / Toolkit', 'Zustand', 'React Query', 'Axios', 'Framer Motion']
        },
        {
            title: 'Advanced',
            skills: ['Code Splitting', 'Lazy Loading', 'HOCs', 'Render Props', 'Error Boundaries', 'Portal']
        }
    ];

    return (
        <section id="skills" className="section skills-section" ref={ref}>
            <div className="container">
                <h2 className="section-title">React Expertise</h2>

                <div className={`grid-2 reveal ${isVisible ? 'active' : ''}`}>
                    {skillCategories.map((category, index) => (
                        <div key={index} className="skill-card">
                            <h3>{category.title}</h3>
                            <div className="skill-list">
                                {category.skills.map((skill, i) => (
                                    <span key={i} className="skill-badge">{skill}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx="true">{`
        .skill-card {
          background: var(--card-bg);
          padding: 2rem;
          border-radius: 10px;
          border-top: 3px solid var(--primary-color);
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
          transition: transform 0.3s ease;
        }

        .skill-card:hover {
          transform: translateY(-5px);
        }

        .skill-card h3 {
          color: var(--primary-color);
          margin-bottom: 1.5rem;
          font-size: 1.5rem;
        }

        .skill-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.8rem;
        }

        .skill-badge {
          background: rgba(97, 218, 251, 0.1);
          color: var(--text-color);
          padding: 0.5rem 1rem;
          border-radius: 20px;
          font-size: 0.9rem;
          border: 1px solid rgba(97, 218, 251, 0.3);
        }
      `}</style>
        </section>
    );
};

export default ReactSkills;
