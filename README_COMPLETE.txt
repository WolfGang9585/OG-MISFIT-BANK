OG MISFITS — Foolproof Deploy (Full)
=================================
Steps (no coding needed):

1. Go to github.com → New repository → name: og-misfits.
2. Upload ALL files from this ZIP (not the folder, not the zip itself — the files).
3. On render.com → New → Web Service → connect GitHub → choose repo.
4. Render auto-detects Node (thanks to package.json/render.yaml).
5. Start Command: node app.js
6. Health Check Path: /health
7. Deploy → you get your link, e.g. https://og-misfits.onrender.com

Then test:
- /health → {"ok":true}
- /front-end.html → loads with logo as app icon option.

On phone: Safari (iPhone) or Chrome (Android) → Add to Home Screen.
