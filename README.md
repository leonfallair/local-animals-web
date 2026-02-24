# 🦊 Local Animals - Entdecke Wildtiere in deiner Region

Eine moderne Webanwendung, die dir zeigt, welche wilden Tiere in deiner Region leben, wo du sie finden kannst und wie du sie schützen kannst.

![Local Animals Screenshot](https://via.placeholder.com/800x400/2E7D32/FFFFFF?text=Local+Animals)

## ✨ Features

- 🌍 **Regionsbasierte Suche**: Gib deine Region ein und entdecke lokale Wildtiere
- 📍 **Interaktive Karte**: Visualisierung der Tier-Standorte
- 📸 **Hochwertige Bilder**: Echte Fotos von Tierbeobachtungen
- 📚 **Detaillierte Informationen**:
  - Wissenschaftliche Namen
  - Lebensräume
  - Beste Beobachtungszeiten
  - Wo die Tiere zu finden sind
  - Schutzmaßnahmen
- ⚠️ **Schutzstatus**: Hervorhebung gefährdeter Arten
- 🔄 **Automatische Updates**: GitHub Actions für automatisches Deployment
- 📱 **Responsive Design**: Funktioniert perfekt auf Desktop, Tablet und Mobile

## 🚀 Live Demo

Die App ist live unter: `https://DEIN-USERNAME.github.io/local-animals-web/`

(Nach dem Deployment wird die URL automatisch verfügbar)

## 🛠️ Technologien

- **Frontend**: React 18 mit Vite
- **Styling**: CSS3 mit CSS Variables
- **APIs**: 
  - iNaturalist API (Biodiversitätsdaten)
  - Nominatim API (Geocoding)
- **Deployment**: GitHub Pages mit GitHub Actions
- **Build Tool**: Vite

## 📦 Installation & Entwicklung

### Voraussetzungen

- Node.js 18+ und npm

### Lokale Installation

```bash
# Repository klonen
git clone https://github.com/DEIN-USERNAME/local-animals-web.git
cd local-animals-web

# Dependencies installieren
npm install

# Entwicklungsserver starten
npm run dev
```

Die App läuft dann auf `http://localhost:3000`

### Build für Produktion

```bash
npm run build
```

Die fertigen Dateien befinden sich im `dist/` Ordner.

### Preview des Production Builds

```bash
npm run preview
```

## 🚢 Deployment auf GitHub Pages

### Automatisches Deployment (empfohlen)

1. **Repository auf GitHub erstellen**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/DEIN-USERNAME/local-animals-web.git
   git push -u origin main
   ```

2. **GitHub Pages aktivieren**
   - Gehe zu deinem Repository auf GitHub
   - Settings → Pages
   - Source: "GitHub Actions" auswählen
   - Speichern

3. **Automatisches Deployment**
   - Bei jedem Push auf `main` wird die App automatisch gebaut und deployed
   - Der GitHub Actions Workflow (`.github/workflows/deploy.yml`) erledigt alles automatisch

4. **Base URL anpassen**
   - Öffne `vite.config.js`
   - Ändere `base: '/local-animals-web/'` zu `base: '/DEIN-REPO-NAME/'`

### Manuelles Deployment

```bash
npm run deploy
```

Dies baut die App und pushed sie zum `gh-pages` Branch.

## 📁 Projektstruktur

```
local-animals-web/
├── public/                 # Statische Assets
├── src/
│   ├── components/        # React Komponenten
│   │   ├── Header.jsx
│   │   ├── RegionSelector.jsx
│   │   ├── AnimalGrid.jsx
│   │   ├── AnimalCard.jsx
│   │   ├── AnimalModal.jsx
│   │   ├── LoadingSpinner.jsx
│   │   └── ErrorMessage.jsx
│   ├── services/          # API Services
│   │   └── animalService.js
│   ├── App.jsx            # Hauptkomponente
│   ├── App.css
│   ├── main.jsx           # Entry Point
│   └── index.css          # Globale Styles
├── .github/
│   └── workflows/
│       └── deploy.yml     # GitHub Actions Workflow
├── index.html
├── vite.config.js         # Vite Konfiguration
├── package.json
└── README.md
```

## 🔧 Konfiguration

### Base URL ändern

In `vite.config.js`:
```javascript
export default defineConfig({
  base: '/DEIN-REPO-NAME/',  // Ändere dies zu deinem Repository-Namen
  // ...
})
```

### API Radius anpassen

In `src/services/animalService.js`:
```javascript
export const fetchAnimalsForRegion = async (latitude, longitude, radius = 50) => {
  // radius = 50 bedeutet 50km Suchradius
  // Ändere diesen Wert nach Bedarf
}
```

### Tier-Kategorien anpassen

In `src/services/animalService.js`:
```javascript
iconic_taxa: 'Mammalia,Aves,Reptilia,Amphibia',
// Verfügbare Kategorien:
// Mammalia (Säugetiere), Aves (Vögel), Reptilia (Reptilien),
// Amphibia (Amphibien), Actinopterygii (Fische), Insecta (Insekten)
```

## 🎨 Styling anpassen

Farben können in `src/index.css` geändert werden:

```css
:root {
  --primary-green: #2E7D32;    /* Hauptfarbe */
  --primary-light: #4CAF50;    /* Helle Variante */
  --primary-dark: #1B5E20;     /* Dunkle Variante */
  /* ... weitere Farben */
}
```

## 🔌 API Integration

Die App nutzt zwei kostenlose APIs:

### 1. iNaturalist API
- **URL**: https://api.inaturalist.org/v1
- **Zweck**: Biodiversitätsdaten und Tier-Beobachtungen
- **Kein API-Key erforderlich**
- **Rate Limit**: 60 Requests/Minute

### 2. Nominatim API (OpenStreetMap)
- **URL**: https://nominatim.openstreetmap.org
- **Zweck**: Geocoding (Region → Koordinaten)
- **Kein API-Key erforderlich**
- **Rate Limit**: 1 Request/Sekunde

## 📱 Browser-Kompatibilität

- ✅ Chrome/Edge (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Mobile Browsers

## 🤝 Contributing

Beiträge sind willkommen! Bitte:

1. Fork das Repository
2. Erstelle einen Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit deine Änderungen (`git commit -m 'Add some AmazingFeature'`)
4. Push zum Branch (`git push origin feature/AmazingFeature`)
5. Öffne einen Pull Request

## 🐛 Bekannte Probleme

- Bei sehr ländlichen Regionen können weniger Tier-Beobachtungen verfügbar sein
- Die Nominatim API hat ein Rate Limit von 1 Request/Sekunde

## 💡 Geplante Features

- [ ] Favoriten speichern (LocalStorage)
- [ ] Karten-Ansicht mit Leaflet
- [ ] Filter nach Tier-Kategorien
- [ ] Export-Funktion (PDF)
- [ ] Mehrsprachigkeit (i18n)
- [ ] Dark Mode
- [ ] Offline-Support (PWA)
- [ ] Benachrichtigungen für neue Sichtungen

## 📄 Lizenz

Dieses Projekt ist Open Source.

Die Tierdaten stammen von iNaturalist und unterliegen verschiedenen Creative Commons Lizenzen.

## 🙏 Credits

- **iNaturalist**: Für die fantastische API und Biodiversitäts-Datenbank
- **OpenStreetMap**: Für die Geocoding-API
- **React Team**: Für das großartige Framework
- **Vite Team**: Für das blitzschnelle Build-Tool

## 📞 Support

Bei Fragen oder Problemen:
1. Öffne ein [Issue](https://github.com/DEIN-USERNAME/local-animals-web/issues)
2. Schaue in die Entwickler-Konsole für Error-Logs
3. Überprüfe ob alle Dependencies installiert sind

## 🌟 Star History

Wenn dir dieses Projekt gefällt, gib ihm einen ⭐ auf GitHub!

---

**Entwickelt mit 💚 für die Natur und ihre Bewohner**
