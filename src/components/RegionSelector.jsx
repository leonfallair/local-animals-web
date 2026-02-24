import React, { useState } from 'react';
import './RegionSelector.css';

const RegionSelector = ({ region, onRegionChange, coordinates }) => {
  const [inputValue, setInputValue] = useState(region);

  const popularRegions = [
    'Berlin, Deutschland',
    'München, Deutschland',
    'Hamburg, Deutschland',
    'Köln, Deutschland',
    'Frankfurt, Deutschland',
    'Stuttgart, Deutschland',
    'Düsseldorf, Deutschland',
    'Wien, Österreich',
    'Zürich, Schweiz',
    'Schwarzwald, Deutschland',
    'Bayerischer Wald, Deutschland',
    'Harz, Deutschland'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onRegionChange(inputValue.trim());
    }
  };

  const handleQuickSelect = (selectedRegion) => {
    setInputValue(selectedRegion);
    onRegionChange(selectedRegion);
  };

  return (
    <div className="region-selector">
      <div className="region-selector-content">
        <h2>📍 Wähle deine Region</h2>
        
        <form onSubmit={handleSubmit} className="search-form">
          <div className="input-group">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="z.B. Berlin, Deutschland"
              className="region-input"
            />
            <button type="submit" className="search-button">
              🔍 Suchen
            </button>
          </div>
        </form>

        <div className="quick-select">
          <p className="quick-select-label">Beliebte Regionen:</p>
          <div className="region-chips">
            {popularRegions.map((reg) => (
              <button
                key={reg}
                onClick={() => handleQuickSelect(reg)}
                className={`region-chip ${region === reg ? 'active' : ''}`}
              >
                {reg}
              </button>
            ))}
          </div>
        </div>

        <div className="current-location">
          <span className="location-icon">📌</span>
          <span className="location-text">
            Aktuelle Position: {coordinates.lat.toFixed(4)}, {coordinates.lng.toFixed(4)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default RegionSelector;
