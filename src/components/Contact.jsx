import { useState } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';

const Contact = () => {
    const [ref, isVisible] = useScrollReveal();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [status, setStatus] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate form submission
        setStatus('sending');
        setTimeout(() => {
            setStatus('success');
            setFormData({ name: '', email: '', message: '' });
            setTimeout(() => setStatus(''), 3000);
        }, 1500);
    };

    return (
        <section id="contact" className="section contact-section" ref={ref}>
            <div className="container">
                <h2 className="section-title">Get In Touch</h2>
                <p className="contact-subtitle">Let's build performant React apps together.</p>

                <div className={`contact-wrapper reveal ${isVisible ? 'active' : ''}`}>
                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="name">Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="message">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                rows="5"
                                value={formData.message}
                                onChange={handleChange}
                                required
                            ></textarea>
                        </div>

                        <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
                            {status === 'sending' ? 'Sending...' : status === 'success' ? 'Message Sent!' : 'Send Message'}
                        </button>
                    </form>
                </div>
            </div>

            <style jsx="true">{`
        .contact-subtitle {
            text-align: center;
            margin-bottom: 2rem;
            color: #aaa;
            font-size: 1.2rem;
        }
        
        .contact-wrapper {
          max-width: 600px;
          margin: 0 auto;
        }

        .contact-form {
          background: var(--card-bg);
          padding: 2.5rem;
          border-radius: 10px;
          box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-group label {
          display: block;
          margin-bottom: 0.5rem;
          color: var(--text-color);
        }

        .form-group input,
        .form-group textarea {
          width: 100%;
          padding: 0.8rem;
          border: 1px solid #444;
          background: #1a1d23;
          color: var(--text-color);
          border-radius: 5px;
          font-family: inherit;
          font-size: 1rem;
        }

        .form-group input:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: var(--primary-color);
        }

        button[type="submit"] {
            width: 100%;
        }

        button:disabled {
            opacity: 0.7;
            cursor: not-allowed;
        }
      `}</style>
        </section>
    );
};

export default Contact;
