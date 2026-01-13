import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleScrollTo = (id) => {
        setIsOpen(false);
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const navLinks = [
        { name: 'Home', id: 'home' },
        { name: 'About', id: 'about' },
        { name: 'Skills', id: 'skills' },
        { name: 'Projects', id: 'projects' },
        { name: 'Certificates', id: 'certificates' },
        { name: 'Contact', id: 'contact' },
    ];

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container nav-container">
                <Link to="/" className="nav-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                    React<span className="accent">Portfolio</span>
                </Link>

                {/* Desktop Menu */}
                <ul className="nav-links">
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <a href={`#${link.id}`} onClick={(e) => { e.preventDefault(); handleScrollTo(link.id); }}>
                                {link.name}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Mobile Hamburger */}
                <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
                    <div className={`bar ${isOpen ? 'open' : ''}`}></div>
                    <div className={`bar ${isOpen ? 'open' : ''}`}></div>
                    <div className={`bar ${isOpen ? 'open' : ''}`}></div>
                </div>

                {/* Mobile Menu */}
                <div className={`mobile-menu ${isOpen ? 'active' : ''}`}>
                    <ul>
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <a href={`#${link.id}`} onClick={(e) => { e.preventDefault(); handleScrollTo(link.id); }}>
                                    {link.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <style jsx="true">{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          transition: all 0.3s ease;
          padding: 1.5rem 0;
          background: transparent;
        }

        .navbar.scrolled {
          background: rgba(32, 35, 42, 0.95);
          box-shadow: 0 2px 10px rgba(0,0,0,0.3);
          padding: 1rem 0;
          backdrop-filter: blur(10px);
        }

        .nav-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .nav-logo {
          font-size: 1.8rem;
          font-weight: 700;
          color: var(--text-color);
        }

        .accent {
          color: var(--primary-color);
        }

        .nav-links {
          display: flex;
          gap: 2rem;
        }

        .nav-links a {
          font-weight: 500;
          position: relative;
        }

        .nav-links a::after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: -5px;
          left: 0;
          background-color: var(--primary-color);
          transition: width 0.3s;
        }

        .nav-links a:hover::after {
          width: 100%;
        }

        .hamburger {
          display: none;
          cursor: pointer;
        }

        .bar {
          width: 25px;
          height: 3px;
          background-color: var(--text-color);
          margin: 5px 0;
          transition: 0.4s;
        }

        .mobile-menu {
          position: fixed;
          top: 0;
          right: -100%;
          width: 70%;
          height: 100vh;
          background: var(--card-bg);
          padding-top: 5rem;
          transition: 0.4s;
          box-shadow: -5px 0 15px rgba(0,0,0,0.5);
        }

        .mobile-menu.active {
          right: 0;
        }

        .mobile-menu ul {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2rem;
        }

        .mobile-menu a {
          font-size: 1.2rem;
        }

        @media (max-width: 768px) {
          .nav-links {
            display: none;
          }
          .hamburger {
            display: block;
            z-index: 1001;
          }
          .bar.open:nth-child(1) {
            transform: rotate(-45deg) translate(-5px, 6px);
          }
          .bar.open:nth-child(2) {
            opacity: 0;
          }
          .bar.open:nth-child(3) {
            transform: rotate(45deg) translate(-5px, -6px);
          }
        }
      `}</style>
        </nav>
    );
};

export default Navbar;
