const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <p>&copy; {new Date().getFullYear()} Jenie Subathra. Built with React & Vite.</p>
        <div className="social-links">
          <a href="https://github.com/Jeniesubathra07" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/jenie-subathra-b17b50299/" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </div>
      <style jsx="true">{`
        .footer {
          background-color: var(--secondary-color);
          padding: 2rem 0;
          margin-top: 5rem;
          text-align: center;
        }
        
        .footer p {
            margin-bottom: 1rem;
            color: #888;
        }

        .social-links {
          display: flex;
          justify-content: center;
          gap: 1.5rem;
        }

        .social-links a {
          color: var(--primary-color);
          font-weight: 500;
        }

        .social-links a:hover {
          text-decoration: underline;
        }
      `}</style>
    </footer>
  );
};

export default Footer;
