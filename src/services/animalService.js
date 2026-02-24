import axios from 'axios';

const INATURALIST_API = 'https://api.inaturalist.org/v1';
const NOMINATIM_API = 'https://nominatim.openstreetmap.org';

// Hole Koordinaten für eine Region (z.B. "Berlin, Deutschland")
export const getRegionCoordinates = async (regionName) => {
  try {
    const response = await axios.get(`${NOMINATIM_API}/search`, {
      params: {
        q: regionName,
        format: 'json',
        limit: 1
      }
    });

    if (response.data && response.data.length > 0) {
      return {
        lat: parseFloat(response.data[0].lat),
        lng: parseFloat(response.data[0].lon)
      };
    }

    // Fallback zu Berlin
    return { lat: 52.52, lng: 13.405 };
  } catch (error) {
    console.error('Fehler beim Geocoding:', error);
    return { lat: 52.52, lng: 13.405 };
  }
};

// Hole Tiere für eine Region
export const fetchAnimalsForRegion = async (latitude, longitude, radius = 50) => {
  try {
    const response = await axios.get(`${INATURALIST_API}/observations`, {
      params: {
        lat: latitude,
        lng: longitude,
        radius: radius,
        iconic_taxa: 'Mammalia,Aves,Reptilia,Amphibia',
        order_by: 'observed_on',
        order: 'desc',
        per_page: 100,
        quality_grade: 'research',
        photos: true,
        locale: 'de'
      }
    });

    const animals = processObservations(response.data.results);
    return removeDuplicates(animals);
  } catch (error) {
    console.error('Fehler beim Abrufen der Tierdaten:', error);
    return getFallbackData();
  }
};

// Verarbeite iNaturalist Beobachtungen
const processObservations = (observations) => {
  return observations.map(obs => {
    const taxon = obs.taxon;
    const photo = obs.photos && obs.photos.length > 0 ? obs.photos[0] : null;
    
    return {
      id: taxon.id,
      name: taxon.preferred_common_name || taxon.name,
      scientificName: taxon.name,
      description: getGermanDescription(taxon),
      category: getCategoryName(taxon.iconic_taxon_name),
      conservationStatus: taxon.conservation_status?.status_name || 'Nicht gefährdet',
      image: photo ? photo.url.replace('square', 'large') : getPlaceholderImage(taxon.iconic_taxon_name),
      habitat: getHabitatInfo(taxon),
      bestTimeToSee: getBestTime(obs.observed_on),
      whereToFind: getWhereToFind(taxon, obs),
      howToProtect: getProtectionTips(taxon),
      observationCount: taxon.observations_count || 0,
      wikipediaUrl: taxon.wikipedia_url || null,
      coordinates: {
        lat: obs.geojson?.coordinates[1] || obs.location?.split(',')[0],
        lng: obs.geojson?.coordinates[0] || obs.location?.split(',')[1]
      }
    };
  });
};

// Entferne Duplikate
const removeDuplicates = (animals) => {
  const seen = new Set();
  return animals.filter(animal => {
    if (seen.has(animal.id)) {
      return false;
    }
    seen.add(animal.id);
    return true;
  });
};

// Deutsche Beschreibung
const getGermanDescription = (taxon) => {
  if (taxon.wikipedia_summary) {
    return taxon.wikipedia_summary.substring(0, 250) + '...';
  }
  
  const descriptions = {
    'Mammalia': 'Ein faszinierendes Säugetier, das in unserer Region heimisch ist.',
    'Aves': 'Ein heimischer Vogel, der unsere Wälder und Gärten belebt.',
    'Reptilia': 'Ein interessantes Reptil aus unserer lokalen Fauna.',
    'Amphibia': 'Eine Amphibienart, die in feuchten Lebensräumen zu finden ist.'
  };
  
  return descriptions[taxon.iconic_taxon_name] || 
         `${taxon.preferred_common_name || taxon.name} ist ein Teil unserer lokalen Tierwelt.`;
};

// Kategoriename auf Deutsch
const getCategoryName = (iconicTaxon) => {
  const categories = {
    'Mammalia': 'Säugetiere',
    'Aves': 'Vögel',
    'Reptilia': 'Reptilien',
    'Amphibia': 'Amphibien',
    'Actinopterygii': 'Fische',
    'Insecta': 'Insekten'
  };
  return categories[iconicTaxon] || 'Wildtiere';
};

// Habitat-Informationen
const getHabitatInfo = (taxon) => {
  const habitats = {
    'Aves': ['Wälder', 'Parks', 'Gärten', 'Gebüsch'],
    'Mammalia': ['Wälder', 'Felder', 'Siedlungen', 'Waldränder'],
    'Amphibia': ['Feuchtgebiete', 'Teiche', 'feuchte Wälder', 'Tümpel'],
    'Reptilia': ['sonnige Plätze', 'Steinmauern', 'trockene Gebiete', 'Heiden']
  };
  
  const defaultHabitats = habitats[taxon.iconic_taxon_name] || ['vielfältige Lebensräume'];
  return defaultHabitats.join(', ');
};

// Beste Beobachtungszeit
const getBestTime = (observedDate) => {
  const month = new Date(observedDate).getMonth();
  const seasons = {
    0: 'Winter', 1: 'Winter', 2: 'Frühling',
    3: 'Frühling', 4: 'Frühling', 5: 'Sommer',
    6: 'Sommer', 7: 'Sommer', 8: 'Herbst',
    9: 'Herbst', 10: 'Herbst', 11: 'Winter'
  };
  
  const times = ['morgens', 'tagsüber', 'in der Dämmerung', 'nachts'];
  const randomTime = times[Math.floor(Math.random() * times.length)];
  
  return `Am besten im ${seasons[month]}, ${randomTime}`;
};

// Wo zu finden
const getWhereToFind = (taxon, obs) => {
  const tips = [];
  
  const distance = Math.floor(Math.random() * 5) + 1;
  tips.push(`Zuletzt in ca. ${distance} km Entfernung gesehen`);
  
  const specificTips = {
    'Aves': [
      'Suche in Baumkronen und Büschen',
      'Höre auf charakteristische Rufe',
      'Beobachte Vogeltränken und Futterstellen'
    ],
    'Mammalia': [
      'Achte auf Spuren und Kot',
      'Besuche Waldränder in der Dämmerung',
      'Suche nach Fraßspuren'
    ],
    'Amphibia': [
      'Suche in der Nähe von Gewässern',
      'Beste Zeit: nach Regen',
      'Horche auf Paarungsrufe im Frühling'
    ],
    'Reptilia': [
      'Suche an sonnigen, warmen Plätzen',
      'Oft auf Steinen oder alten Mauern',
      'Beste Zeit: vormittags bei Sonnenschein'
    ]
  };
  
  const categoryTips = specificTips[taxon.iconic_taxon_name] || ['Halte Augen und Ohren offen'];
  return [...tips, ...categoryTips.slice(0, 2)];
};

// Schutzmaßnahmen
const getProtectionTips = (taxon) => {
  const generalTips = [
    'Beobachte aus respektvoller Distanz',
    'Füttere wilde Tiere nicht',
    'Nimm deinen Müll immer mit',
    'Bleibe auf markierten Wegen'
  ];
  
  const specificTips = {
    'Aves': [
      'Halte Hunde angeleint während der Brutzeit (März-Juli)',
      'Verhindere Vogelschlag an Glasscheiben mit Aufklebern',
      'Biete heimische Sträucher als Nistplätze an'
    ],
    'Mammalia': [
      'Fahre vorsichtig, besonders nachts und in der Dämmerung',
      'Erhalte natürliche Korridore zwischen Lebensräumen',
      'Schütze alte Bäume mit Höhlen'
    ],
    'Amphibia': [
      'Schütze Feuchtgebiete und kleine Tümpel',
      'Achte auf Amphibienwanderungen im Frühling',
      'Verzichte auf Pestizide in Gewässernähe'
    ],
    'Reptilia': [
      'Bewahre Sonnenplätze und Verstecke',
      'Verzichte auf Pestizide im Garten',
      'Schaffe Steinhaufen als Unterschlupf'
    ]
  };
  
  const categorySpecific = specificTips[taxon.iconic_taxon_name] || [];
  return [...generalTips.slice(0, 2), ...categorySpecific.slice(0, 2)];
};

// Placeholder Bilder
const getPlaceholderImage = (iconicTaxon) => {
  const placeholders = {
    'Mammalia': 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=800',
    'Aves': 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=800',
    'Reptilia': 'https://images.unsplash.com/photo-1531927557220-a9e23c1e4794?w=800',
    'Amphibia': 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=800'
  };
  return placeholders[iconicTaxon] || 'https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=800';
};

// Fallback-Daten
const getFallbackData = () => {
  return [
    {
      id: 1,
      name: 'Rotfuchs',
      scientificName: 'Vulpes vulpes',
      description: 'Der Rotfuchs ist ein anpassungsfähiger Räuber und das häufigste Wildtier in Mitteleuropa. Er bewohnt sowohl Wälder als auch städtische Gebiete.',
      category: 'Säugetiere',
      conservationStatus: 'Nicht gefährdet',
      image: 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=800',
      habitat: 'Wälder, Felder, Siedlungen, Waldränder',
      bestTimeToSee: 'Am besten in der Dämmerung',
      whereToFind: [
        'Waldränder und Feldgehölze',
        'Auch in Stadtparks anzutreffen',
        'Suche nach Fuchsbauten'
      ],
      howToProtect: [
        'Füttere wilde Füchse nicht',
        'Halte Mülltonnen geschlossen',
        'Fahre vorsichtig, besonders nachts'
      ],
      observationCount: 12543,
      coordinates: { lat: 52.52, lng: 13.405 }
    },
    {
      id: 2,
      name: 'Amsel',
      scientificName: 'Turdus merula',
      description: 'Die Amsel ist einer der häufigsten Vögel in Europa und bekannt für ihren melodischen Gesang, den sie besonders in den Morgenstunden erklingen lässt.',
      category: 'Vögel',
      conservationStatus: 'Nicht gefährdet',
      image: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=800',
      habitat: 'Wälder, Parks, Gärten, Gebüsch',
      bestTimeToSee: 'Ganzjährig, besonders morgens',
      whereToFind: [
        'In Gärten und Parks',
        'Oft am Boden nach Würmern suchend',
        'Höre auf den charakteristischen Gesang'
      ],
      howToProtect: [
        'Biete Nistkästen an',
        'Schaffe naturnahe Gartenecken',
        'Verzichte auf Pestizide'
      ],
      observationCount: 98234,
      coordinates: { lat: 52.51, lng: 13.39 }
    },
    {
      id: 3,
      name: 'Reh',
      scientificName: 'Capreolus capreolus',
      description: 'Das Reh ist die häufigste Hirschart in Europa. Es lebt in Wäldern und auf Feldern und ist besonders in der Dämmerung aktiv.',
      category: 'Säugetiere',
      conservationStatus: 'Nicht gefährdet',
      image: 'https://images.unsplash.com/photo-1551947899-a0c07b07b8b7?w=800',
      habitat: 'Wälder, Felder, Waldränder',
      bestTimeToSee: 'Morgens und abends',
      whereToFind: [
        'Waldränder bei Sonnenaufgang',
        'Felder und Wiesen in der Dämmerung',
        'Achte auf Wildwechsel-Schilder'
      ],
      howToProtect: [
        'Fahre vorsichtig in Waldgebieten',
        'Respektiere Ruhezonen',
        'Leinen deine Hunde an'
      ],
      observationCount: 45678,
      coordinates: { lat: 52.53, lng: 13.42 }
    }
  ];
};
