# Power BI Quantitative Dashboard Builder

This repo contains a lightweight, static web app that turns a 12-step Power BI quantitative dashboard workflow into an interactive checklist with search, step navigation, and saved progress.

## Run locally

```bash
python -m http.server 8000
```

Then open: http://localhost:8000/index.html

## Deploy with GitHub Pages

1. Push this repository to GitHub.
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Choose the branch you want to deploy (for example, `main`) and set the folder to **/ (root)**.
5. Save. GitHub will provide the public URL.

## Files

- `index.html` — App markup and layout.
- `styles.css` — Styling.
- `app.js` — Step data, rendering, and localStorage progress.
