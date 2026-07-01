# AI Image Detection Tool — Cloudinary

A landing page for Cloudinary's AI Image Detection tool, implemented from a Claude Design handoff.

Upload an image to check whether it was likely generated or modified with AI. The page includes an interactive demo tool (drag-and-drop upload → scanning animation → likelihood result), plus supporting marketing sections and the standard Cloudinary nav and footer.

## Running locally

The page is fully static. Because components load over HTTP, serve it (don't open `index.html` directly from disk):

```bash
python3 -m http.server 4173
# then open http://localhost:4173
```

## Structure

- `index.html` — page shell, banner, hero, and app composition
- `Nav.jsx` — top navigation with mega-menu dropdowns
- `DetectionTool.jsx` — the interactive upload / analyze / result module
- `Sections.jsx` — "What we check", "When to use", moderation CTA, FAQ
- `Footer.jsx` — site footer
- `assets/` — logos and design tokens (`colors_and_type.css`)
- `fonts/` — self-hosted Inter

React and JSX are compiled in the browser via Babel standalone (CDN), matching the design prototype. The demo result is randomized client-side; a real detection API can be wired into `DetectionTool.jsx` later.
