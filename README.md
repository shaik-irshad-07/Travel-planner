# Travel Planner (Demo) - Static Project

This repository is a demo **Travel Planner** built with static HTML, CSS and JavaScript. It is GitHub Pages-ready and includes multiple pages, an expanded city dataset (India + world samples), subtle animations and clear instructions to extend it with live APIs (Google Places / Mapbox).

## What's included
- `index.html` — Landing page
- `routes.html` — Route finder UI (main tool)
- `about.html` — Project information and extension notes
- `styles.css` — Modern UI styles & animations
- `script.js` — Core client-side logic (Haversine, estimates)
- `data/cities.js` — Expanded dataset: cities, hotel samples, food costs
- `.gitignore` — Standard ignores

## Run locally
1. Clone or extract files.
2. Open `index.html` in your browser (double-click or `open index.html`).

## Deploy to GitHub Pages
1. Create a new repository on GitHub (example: `travel-planner`).
2. Copy project files into a folder and push to the `main` branch:
```bash
git init
git add .
git commit -m "Initial: Travel Planner demo"
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git branch -M main
git push -u origin main
```
3. Go to GitHub → Repository → Settings → Pages → Build and deployment → Branch: `main` / folder: `/ (root)`. Save.
4. Wait ~1 minute and visit `https://YOUR-USERNAME.github.io/YOUR-REPO/`

## Adding live hotels and maps
- **Google Places API**: Use Nearby Search or Text Search endpoints. Browser calls require a proxy/backend to hide API keys — do not expose keys in client-side code.
- **Mapbox / Google Maps**: Add the JS SDK and render an interactive map in the routes results card.
- See `script.js` for placeholder comments and README section for tips.

## Notes & Caveats
- Sample prices are illustrative. Replace with real APIs for production.
- Currency formatting uses INR. Adjust as needed for other locales.

---
If you want, I can:
- Add a small Node.js backend skeleton that proxies API requests (recommended for Google Places). 
- Integrate Mapbox examples (with placeholders) directly into the UI.
- Produce a ZIP and a downloadable link (I will create it now if you confirm).
