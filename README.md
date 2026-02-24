# 🦊 Local Animals — Discover Wildlife in Your Region

A modern web application that shows which wild animals live in your region, where to find them, and how to protect them.

![Local Animals Screenshot](screenshots/Example_Heidelberg.png)

## ✨ Features

- 🌍 **Region-based Search**: Enter your region to discover local wildlife
- 📍 **Interactive Map**: Visualize animal observation locations
- 📸 **High-quality Photos**: Real photos from observations
- 📚 **Detailed Information**:
  - Scientific names
  - Habitats
  - Best times to observe
  - Where species are commonly found
  - Conservation measures
- ⚠️ **Conservation Status**: Highlighting threatened species
- 🔄 **Automatic Updates**: GitHub Actions for automatic deployment
- 📱 **Responsive Design**: Works on desktop, tablet and mobile

## 🚀 Live Demo

https://leonfallair.github.io/local-animals-web/

## 🛠️ Technologies

- **Frontend**: React 18 with Vite
- **Styling**: CSS3 with CSS variables
- **APIs**:
  - iNaturalist API (biodiversity data)
  - Nominatim API (geocoding)
- **Deployment**: GitHub Pages with GitHub Actions
- **Build Tool**: Vite

## 📦 Installation & Development

### Requirements

- Node.js 18+ and npm

### Local Setup

```bash
# Clone the repository
git clone https://github.com/DEIN-USERNAME/local-animals-web.git
cd local-animals-web

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will run at `http://localhost:3000`

### Production Build

```bash
npm run build
```

The production files will be in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## 🚢 Deploying to GitHub Pages

### Automated Deployment (recommended)

1. **Create a repository on GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/DEIN-USERNAME/local-animals-web.git
   git push -u origin main
   ```

2. **Enable GitHub Pages**
   - Open your repository settings on GitHub
   - Pages → Source
   - Select "GitHub Actions"
   - Save

3. **Automatic Deployment**
   - Every push to `main` will build and deploy the app automatically
   - The GitHub Actions workflow (`.github/workflows/deploy.yml`) handles the process

4. **Adjust Base URL**
   - Open `vite.config.js`
   - Change `base: '/local-animals-web/'` to `base: '/DEIN-REPO-NAME/'`

### Manual Deployment

```bash
npm run deploy
```

This builds the app and pushes the output to the `gh-pages` branch.


## 🔧 Configuration

### Change Base URL

In `vite.config.js`:
```javascript
export default defineConfig({
  base: '/DEIN-REPO-NAME/',  // Change this to your repository name
  // ...
})
```

### Adjust API Radius

In `src/services/animalService.js`:
```javascript
export const fetchAnimalsForRegion = async (latitude, longitude, radius = 50) => {
  // radius = 50 means a 50km search radius
  // Change as needed
}
```

### Adjust Taxa Categories

In `src/services/animalService.js`:
```javascript
iconic_taxa: 'Mammalia,Aves,Reptilia,Amphibia',
// Available categories:
// Mammalia (mammals), Aves (birds), Reptilia (reptiles),
// Amphibia (amphibians), Actinopterygii (fish), Insecta (insects)
```

## 🎨 Styling

Colors can be changed in `src/index.css`:

```css
:root {
  --primary-green: #2E7D32;    /* Primary color */
  --primary-light: #4CAF50;    /* Light variant */
  --primary-dark: #1B5E20;     /* Dark variant */
  /* ... additional colors */
}
```

## 🔌 API Integration

The app uses two free APIs:

### 1. iNaturalist API
- **URL**: https://api.inaturalist.org/v1
- **Purpose**: Biodiversity data and observations
- **No API key required**
- **Rate limit**: 60 requests/minute

### 2. Nominatim API (OpenStreetMap)
- **URL**: https://nominatim.openstreetmap.org
- **Purpose**: Geocoding (region → coordinates)
- **No API key required**
- **Rate limit**: 1 request/second

## Declaration

vibecoding project

## 📄 License

This project is open source.

Observation data comes from iNaturalist and is subject to various Creative Commons licenses.





