import { useState, useEffect } from 'react'
import Header from './components/Header'
import RegionSelector from './components/RegionSelector'
import AnimalGrid from './components/AnimalGrid'
import AnimalModal from './components/AnimalModal'
import LoadingSpinner from './components/LoadingSpinner'
import ErrorMessage from './components/ErrorMessage'
import { fetchAnimalsForRegion, getRegionCoordinates } from './services/animalService'
import './App.css'

function App() {
  const [region, setRegion] = useState('Berlin, Deutschland')
  const [animals, setAnimals] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [selectedAnimal, setSelectedAnimal] = useState(null)
  const [coordinates, setCoordinates] = useState({ lat: 52.52, lng: 13.405 })

  useEffect(() => {
    loadAnimals()
  }, [region])

  const loadAnimals = async () => {
    try {
      setLoading(true)
      setError(null)

      // Hole Koordinaten für die Region
      const coords = await getRegionCoordinates(region)
      setCoordinates(coords)

      // Hole Tiere für diese Koordinaten
      const animalData = await fetchAnimalsForRegion(coords.lat, coords.lng)
      setAnimals(animalData)
      setLoading(false)
    } catch (err) {
      console.error('Fehler beim Laden der Tiere:', err)
      setError('Konnte Tierdaten nicht laden. Bitte versuche es später erneut.')
      setLoading(false)
    }
  }

  const handleRegionChange = (newRegion) => {
    setRegion(newRegion)
  }

  const handleAnimalClick = (animal) => {
    setSelectedAnimal(animal)
  }

  const handleCloseModal = () => {
    setSelectedAnimal(null)
  }

  return (
    <div className="app">
      <Header />
      
      <main className="main-content">
        <RegionSelector 
          region={region} 
          onRegionChange={handleRegionChange}
          coordinates={coordinates}
        />

        {loading && <LoadingSpinner />}
        
        {error && <ErrorMessage message={error} onRetry={loadAnimals} />}

        {!loading && !error && animals.length > 0 && (
          <>
            <div className="results-header">
              <h2>🦊 {animals.length} Tierarten in {region}</h2>
              <p>Entdecke die wilde Natur in deiner Region</p>
            </div>
            <AnimalGrid animals={animals} onAnimalClick={handleAnimalClick} />
          </>
        )}

        {!loading && !error && animals.length === 0 && (
          <div className="no-results">
            <h3>🔍 Keine Tiere gefunden</h3>
            <p>Versuche eine andere Region oder erweitere den Suchradius</p>
          </div>
        )}
      </main>

      {selectedAnimal && (
        <AnimalModal animal={selectedAnimal} onClose={handleCloseModal} />
      )}

      <footer className="footer">
        <p>
          🌍 Daten bereitgestellt von{' '}
          <a href="https://www.inaturalist.org" target="_blank" rel="noopener noreferrer">
            iNaturalist
          </a>
        </p>
        <p>💚 Schütze die Natur und ihre Bewohner</p>
      </footer>
    </div>
  )
}

export default App
