import { useState } from 'react';
import { certificates } from '../data/certificates';
import useScrollReveal from '../hooks/useScrollReveal';

const Certificates = () => {
    const [ref, isVisible] = useScrollReveal();
    const [selectedCert, setSelectedCert] = useState(null);

    const openModal = (cert) => setSelectedCert(cert);
    const closeModal = () => setSelectedCert(null);

    return (
        <section id="certificates" className="section" ref={ref}>
            <div className="container">
                <h2 className="section-title">Certificates</h2>

                <div className={`grid-3 reveal ${isVisible ? 'active' : ''}`}>
                    {certificates.map((cert) => (
                        <div key={cert.id} className="cert-card">
                            <div className="cert-icon">🏆</div>
                            <h3>{cert.title}</h3>
                            <p className="issuer">{cert.issuer}</p>
                            <button
                                className="btn btn-outline"
                                onClick={() => openModal(cert)}
                            >
                                View Certificate
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {selectedCert && (
                <div className="modal-overlay" onClick={closeModal}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="close-modal" onClick={closeModal}>×</button>
                        <h2>{selectedCert.title}</h2>
                        <p className="modal-issuer">{selectedCert.issuer} | {selectedCert.date}</p>
                        <div className="modal-image-placeholder">
                            {/* Replace with actual image in production */}
                            <img src={selectedCert.image} alt={selectedCert.title} style={{ width: '100%', height: 'auto', borderRadius: '5px' }} />
                        </div>
                        <p className="modal-summary">{selectedCert.summary}</p>
                    </div>
                </div>
            )}

            <style jsx="true">{`
        .cert-card {
          background: var(--card-bg);
          padding: 2rem;
          text-align: center;
          border-radius: 10px;
          transition: transform 0.3s ease;
          border: 1px solid transparent;
        }

        .cert-card:hover {
          transform: translateY(-5px);
          border-color: var(--primary-color);
        }

        .cert-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .cert-card h3 {
          margin-bottom: 0.5rem;
          font-size: 1.2rem;
        }

        .issuer {
          color: #888;
          margin-bottom: 1.5rem;
        }

        .modal-issuer {
          color: var(--primary-color);
          margin-bottom: 1rem;
          font-weight: 500;
        }

        .modal-image-placeholder {
          background: #333;
          margin: 1rem 0;
          border-radius: 5px;
        }

        .modal-summary {
          line-height: 1.6;
          color: #ddd;
        }
      `}</style>
        </section>
    );
};

export default Certificates;
