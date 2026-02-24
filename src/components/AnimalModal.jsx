import React, { useEffect } from 'react';
import './AnimalModal.css';

const AnimalModal = ({ animal, onClose }) => {
  useEffect(() => {
    // Verhindere Scrollen wenn Modal offen ist
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handleBackdropClick = (e) => {
    if (e.target.className === 'modal-backdrop') {
      onClose();
    }
  };

  const isEndangered = animal.conservationStatus !== 'Nicht gefährdet' && 
                       animal.conservationStatus !== 'Unbekannt';

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-content">
        <button className="close-button" onClick={onClose}>
          ✕
        </button>

        <div className="modal-image-container">
          <img src={animal.image} alt={animal.name} className="modal-image" />
          <div className="modal-badges">
            <span className="modal-category-badge">{animal.category}</span>
            {isEndangered && (
              <span className="modal-status-badge endangered">
                ⚠️ {animal.conservationStatus}
              </span>
            )}
          </div>
        </div>

        <div className="modal-body">
          <div className="modal-header">
            <h2 className="modal-title">{animal.name}</h2>
            <p className="modal-scientific">{animal.scientificName}</p>
          </div>

          <div className="modal-section">
            <h3 className="section-title">📖 Über dieses Tier</h3>
            <p className="section-content">{animal.description}</p>
          </div>

          <div className="modal-section">
            <h3 className="section-title">🌳 Lebensraum</h3>
            <p className="section-content">{animal.habitat}</p>
          </div>

          <div className="modal-section">
            <h3 className="section-title">⏰ Beste Beobachtungszeit</h3>
            <p className="section-content">{animal.bestTimeToSee}</p>
          </div>

          <div className="modal-section">
            <h3 className="section-title">🔍 Wo du sie finden kannst</h3>
            <ul className="tip-list">
              {animal.whereToFind.map((tip, index) => (
                <li key={index} className="tip-item">{tip}</li>
              ))}
            </ul>
          </div>

          <div className="modal-section highlight">
            <h3 className="section-title">💚 Wie du helfen kannst</h3>
            <ul className="tip-list">
              {animal.howToProtect.map((tip, index) => (
                <li key={index} className="tip-item">{tip}</li>
              ))}
            </ul>
          </div>

          {animal.observationCount > 0 && (
            <div className="modal-stats">
              <div className="stat-item">
                <span className="stat-number">{animal.observationCount.toLocaleString()}</span>
                <span className="stat-label">Beobachtungen weltweit</span>
              </div>
            </div>
          )}

          {animal.wikipediaUrl && (
            <a 
              href={animal.wikipediaUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="wikipedia-link"
            >
              📚 Mehr auf Wikipedia lesen
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default AnimalModal;
