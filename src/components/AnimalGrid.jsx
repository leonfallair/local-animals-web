import React from 'react';
import AnimalCard from './AnimalCard';
import './AnimalGrid.css';

const AnimalGrid = ({ animals, onAnimalClick }) => {
  return (
    <div className="animal-grid">
      {animals.map((animal) => (
        <AnimalCard
          key={animal.id}
          animal={animal}
          onClick={() => onAnimalClick(animal)}
        />
      ))}
    </div>
  );
};

export default AnimalGrid;
