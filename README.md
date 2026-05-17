# Notre-Dame-des-Bois · Dark Sky Reserve Trip

A visual memoir of a 3-day road trip from Montréal to the world's first International Dark Sky Reserve.  
**May 14–16, 2026**

## Deploy to GitHub Pages

1. Create a new GitHub repo named `megantic-trip` (or any name — just update `base` in `vite.config.js` to match)

2. Push this code:
```bash
git init
git add -A
git commit -m "initial commit"
git branch -M main
git remote add origin git@github.com:YOUR_USERNAME/megantic-trip.git
git push -u origin main
```

3. In your repo → **Settings → Pages → Source** → select **GitHub Actions**

4. The deploy workflow runs automatically on push. Your site will be live at:
   `https://YOUR_USERNAME.github.io/megantic-trip/`

## Local dev

```bash
npm install
npm run dev
```

## Tech

Vite + React + Leaflet · CARTO dark tiles · CSS animations
