import React from 'react';
import './AnimalCard.css';

const AnimalCard = ({ animal, onClick }) => {
  const isEndangered = animal.conservationStatus !== 'Nicht gefährdet' && 
                       animal.conservationStatus !== 'Unbekannt';

  return (
    <div className="animal-card fade-in" onClick={onClick}>
      <div className="card-image-container">
        <img 
          src={animal.image} 
          alt={animal.name}
          className="card-image"
          loading="lazy"
        />
        <div className="image-overlay">
          <span className="category-badge">{animal.category}</span>
          {isEndangered && (
            <span className="status-badge endangered">
              ⚠️ {animal.conservationStatus}
            </span>
          )}
        </div>
      </div>
      
      <div className="card-content">
        <h3 className="animal-name">{animal.name}</h3>
        <p className="scientific-name">{animal.scientificName}</p>
        
        <div className="card-info">
          <div className="info-item">
            <span className="icon">🌳</span>
            <span className="text">{animal.habitat.split(',')[0]}</span>
          </div>
          <div className="info-item">
            <span className="icon">⏰</span>
            <span className="text">{animal.bestTimeToSee.split(',')[0]}</span>
          </div>
          {animal.observationCount > 0 && (
            <div className="info-item">
              <span className="icon">👁️</span>
              <span className="text">{animal.observationCount.toLocaleString()} Sichtungen</span>
            </div>
          )}
        </div>

        <p className="description">{animal.description.substring(0, 100)}...</p>

        <button className="details-button">
          Mehr erfahren →
        </button>
      </div>
    </div>
  );
};

export default AnimalCard;
