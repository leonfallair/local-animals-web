# 🚀 Deployment-Anleitung für Local Animals

Diese Anleitung zeigt dir Schritt für Schritt, wie du die Local Animals Web-App auf GitHub Pages veröffentlichst.

## Voraussetzungen

- [x] GitHub Account
- [x] Git installiert
- [x] Node.js 18+ installiert

## Option 1: Automatisches Deployment mit GitHub Actions (Empfohlen)

### Schritt 1: Repository-Namen anpassen

1. Öffne `vite.config.js`
2. Ändere die `base` URL:
   ```javascript
   base: '/local-animals-web/',  // Ändere zu deinem Repository-Namen
   ```

### Schritt 2: GitHub Repository erstellen

1. Gehe zu https://github.com/new
2. Repository Name: `local-animals-web` (oder dein gewählter Name)
3. Beschreibung: "Discover local wildlife in your region"
4. Wähle "Public"
5. Klicke "Create repository"

### Schritt 3: Code zu GitHub pushen

Öffne Terminal im Projektordner:

```bash
# Git initialisieren (falls noch nicht geschehen)
git init

# Alle Dateien hinzufügen
git add .

# Ersten Commit erstellen
git commit -m "Initial commit: Local Animals Web App"

# Main Branch erstellen
git branch -M main

# Remote Repository hinzufügen (ÄNDERE DEIN-USERNAME)
git remote add origin https://github.com/DEIN-USERNAME/local-animals-web.git

# Code zu GitHub pushen
git push -u origin main
```

### Schritt 4: GitHub Pages aktivieren

1. Gehe zu deinem Repository auf GitHub
2. Klicke auf **Settings** (Zahnrad-Symbol oben rechts)
3. Navigiere zu **Pages** (linke Sidebar)
4. Bei "Source" wähle: **GitHub Actions**
5. Klicke **Save**

### Schritt 5: Automatisches Deployment starten

Der GitHub Actions Workflow startet automatisch bei jedem Push!

1. Gehe zu **Actions** Tab in deinem Repository
2. Du siehst den Workflow "Deploy to GitHub Pages" laufen
3. Warte bis der Build ✅ grün ist (ca. 2-3 Minuten)

### Schritt 6: App aufrufen

Deine App ist jetzt live unter:
```
https://DEIN-USERNAME.github.io/local-animals-web/
```

🎉 **Fertig!** Bei jedem weiteren `git push` wird die App automatisch neu deployed!

---

## Option 2: Manuelles Deployment mit gh-pages

### Schritt 1: Dependencies installieren

```bash
npm install
```

### Schritt 2: Deploy Script nutzen

```bash
npm run deploy
```

Dies erstellt einen `gh-pages` Branch und pushed die gebaute App dorthin.

### Schritt 3: GitHub Pages Settings

1. Gehe zu Settings → Pages
2. Source: "Deploy from a branch"
3. Branch: `gh-pages` / `root`
4. Save

Deine App ist unter der gleichen URL verfügbar.

---

## Troubleshooting

### Problem: "404 - Seite nicht gefunden" nach Deployment

**Lösung**: Überprüfe die `base` URL in `vite.config.js`

```javascript
// Muss mit deinem Repository-Namen übereinstimmen
export default defineConfig({
  base: '/local-animals-web/',  // Dieser Teil muss stimmen!
})
```

### Problem: Workflow schlägt fehl in GitHub Actions

**Mögliche Ursachen:**

1. **Pages nicht aktiviert**
   - Settings → Pages → Source: "GitHub Actions"

2. **Keine Schreib-Berechtigungen**
   - Settings → Actions → General
   - Scrolle zu "Workflow permissions"
   - Wähle "Read and write permissions"
   - Save

3. **node_modules committed**
   - Stelle sicher, dass `.gitignore` vorhanden ist
   - Lösche `node_modules` aus Git:
     ```bash
     git rm -r --cached node_modules
     git commit -m "Remove node_modules"
     git push
     ```

### Problem: CSS/JS Dateien laden nicht

**Lösung**: Stelle sicher, dass die `base` URL korrekt ist und mit einem `/` endet:

```javascript
base: '/local-animals-web/',  // Mit / am Ende!
```

### Problem: "npm ERR! 404 Not Found"

**Lösung**: 
```bash
# Lösche node_modules und package-lock.json
rm -rf node_modules package-lock.json

# Neu installieren
npm install
```

---

## Updates deployen

Nach Änderungen am Code:

```bash
# Änderungen committen
git add .
git commit -m "Beschreibung deiner Änderung"

# Pushen (triggert automatisches Deployment)
git push
```

Der GitHub Actions Workflow baut und deployed die App automatisch!

---

## Custom Domain verwenden (Optional)

### Schritt 1: Domain kaufen

Kaufe eine Domain bei einem Anbieter wie:
- Namecheap
- Google Domains
- Cloudflare

### Schritt 2: DNS konfigurieren

Füge diese DNS-Records hinzu:

```
Type: A
Name: @
Value: 185.199.108.153

Type: A
Name: @
Value: 185.199.109.153

Type: A
Name: @
Value: 185.199.110.153

Type: A
Name: @
Value: 185.199.111.153

Type: CNAME
Name: www
Value: DEIN-USERNAME.github.io
```

### Schritt 3: GitHub konfigurieren

1. Settings → Pages
2. Custom domain: `deine-domain.com`
3. Save
4. Warte auf DNS Check (✅ grün)

### Schritt 4: HTTPS erzwingen

Aktiviere "Enforce HTTPS" in den Pages Settings.

---

## Monitoring & Analytics

### GitHub Actions Status

Überprüfe den Status deiner Deployments:
- Gehe zu **Actions** Tab
- Siehe alle Workflow-Runs
- Bei Fehlern: Klicke auf den Run für Details

### Visitor Analytics (Optional)

Füge Google Analytics oder Plausible Analytics hinzu für Besucherstatistiken.

---

## Best Practices

1. **Teste lokal vor dem Push**
   ```bash
   npm run build
   npm run preview
   ```

2. **Schreibe aussagekräftige Commit Messages**
   ```bash
   git commit -m "feat: Add filter by animal category"
   git commit -m "fix: Resolve image loading issue"
   git commit -m "docs: Update README with new features"
   ```

3. **Nutze Branches für Features**
   ```bash
   git checkout -b feature/dark-mode
   # ... mache Änderungen ...
   git push origin feature/dark-mode
   # Erstelle Pull Request auf GitHub
   ```

4. **Regelmäßige Updates**
   - Halte Dependencies aktuell: `npm outdated`
   - Update regelmäßig: `npm update`

---

## Nächste Schritte

Nach erfolgreichem Deployment:

- [ ] Teile die URL mit Freunden
- [ ] Füge die URL zu deinem GitHub Profil hinzu
- [ ] Erstelle ein schönes README mit Screenshots
- [ ] Sammle Feedback und verbessere die App
- [ ] Star das Repo ⭐

---

**Viel Erfolg mit deinem Deployment! 🚀**

Bei Fragen öffne ein Issue auf GitHub.
