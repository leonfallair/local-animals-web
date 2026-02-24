🦊 Local Animals – Discover Wildlife in Your Region

A modern web application that shows you which wild animals live in your area, where to find them, and how to protect them.

https://via.placeholder.com/800x400/2E7D32/FFFFFF?text=Local+Animals
✨ Features

    🌍 Region-based Search: Enter your region and discover local wildlife

    📍 Interactive Map: Visualizes animal sighting locations

    📸 High-quality Images: Real photos from wildlife observations

    📚 Detailed Information:

        Scientific names

        Habitats

        Best observation times

        Where to find the animals

        Protection measures

    ⚠️ Conservation Status: Highlights endangered species

    🔄 Automatic Updates: GitHub Actions for continuous deployment

    📱 Responsive Design: Works perfectly on desktop, tablet, and mobile

🚀 Live Demo

The app is live at:
https://YOUR-USERNAME.github.io/local-animals-web/

(After deployment, the URL becomes available automatically)
🛠️ Technologies

    Frontend: React 18 with Vite

    Styling: CSS3 with CSS Variables

    APIs:

        iNaturalist API (biodiversity data)

        Nominatim API (geocoding)

    Deployment: GitHub Pages with GitHub Actions

    Build Tool: Vite

📦 Installation & Development
Requirements

    Node.js 18+ and npm

Local Installation
bash

# Clone repository
git clone https://github.com/YOUR-USERNAME/local-animals-web.git
cd local-animals-web

# Install dependencies
npm install

# Start development server
npm run dev

The app will run at http://localhost:3000.
Production Build
bash

npm run build

The final build is located in the dist/ folder.
Preview Production Build
bash

npm run preview

🚢 Deployment to GitHub Pages
Automatic Deployment (recommended)

    Create a GitHub repository
    bash

    git init
    git add .
    git commit -m "Initial commit"
    git branch -M main
    git remote add origin https://github.com/YOUR-USERNAME/local-animals-web.git
    git push -u origin main

    Enable GitHub Pages

        Go to your repository on GitHub

        Settings → Pages

        Select “GitHub Actions” as the source

        Save

    Automatic Deployment

        Every push to main triggers a build and deployment

        The GitHub Actions workflow (.github/workflows/deploy.yml) handles everything

    Adjust Base URL

        Open vite.config.js

        Change base: '/local-animals-web/' to base: '/YOUR-REPO-NAME/'

Manual Deployment
bash

npm run deploy

This builds the app and pushes it to the gh-pages branch.

Adjust API Radius

In src/services/animalService.js:
javascript

export const fetchAnimalsForRegion = async (latitude, longitude, radius = 50) => {
  // radius = 50 means 50 km search radius
}

Adjust Animal Categories
javascript

iconic_taxa: 'Mammalia,Aves,Reptilia,Amphibia',

Available categories:
Mammalia, Aves, Reptilia, Amphibia, Actinopterygii, Insecta
🎨 Styling

Colors can be changed in src/index.css:
css

:root {
  --primary-green: #2E7D32;
  --primary-light: #4CAF50;
  --primary-dark: #1B5E20;
}

🔌 API Integration
1. iNaturalist API

    URL: https://api.inaturalist.org/v1

    Purpose: Biodiversity and wildlife observations

    No API key required

    Rate limit: 60 requests/min

2. Nominatim API (OpenStreetMap)

    URL: https://nominatim.openstreetmap.org

    Purpose: Geocoding (region → coordinates)

    No API key required

    Rate limit: 1 request/sec

📄 License

This project is open source.

Wildlife data is provided by iNaturalist under various Creative Commons licenses.