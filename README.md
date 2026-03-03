# Portfolio — Starter

This is a minimal, static portfolio starter you can open locally.

## Files created

- [index.html](index.html) — single-page portfolio
- [styles.css](styles.css) — styles
- [script.js](script.js) — small interactions

## Usage

Open `index.html` in your browser. To develop, edit the files and refresh.

## Deploy

- For quick hosting use GitHub Pages or Netlify. Push this folder to a repo and enable Pages.

## Next steps

- Replace placeholder text with your real name, bio, and project links.
- Provide project screenshots in an `assets/` folder and update `index.html`.
- If you want contact messages to actually send, add a server or use a service like Formspree.
 
## What's new in this version

- Improved hero with animated SVG visual and entrance animations using `gsap`.
- Interactive skills radar chart using `Chart.js` — update values in `script.js`.
- Section reveal on scroll and card hover interactions for richer UX.

## Customize quickly

1. Replace "Your Name" and the `#bio` text in `index.html`.
2. Update skills numbers in `script.js` (array in `data.datasets[0].data`).
3. Add screenshots to `assets/` and swap sample project cards.

## Try locally

Open the file in a browser; no build step required. For a local server (recommended):

```bash
# from this folder (Windows)
python -m http.server 8000
# then open http://localhost:8000
```

## Adding Projects

- Add screenshots or images to `assets/` (create the folder if needed).
- Edit the `Projects` section in `index.html` — each project is an `<article class="card">` inside the `.grid` element. Replace the placeholder card with project title, description, and links.
- Optionally send me the images and project text and I will add them and wire up nicer cards and animations.

If you'd like, I can wait for your uploads and add each project when you provide it.
