# Northfield University Website

A responsive multi-page university website (demo content).

## Structure
- `index.html` — home (hero, programs, campus life, news, CTA)
- `pages/academics.html` — searchable program catalogue
- `pages/admissions.html` — application steps, apply form, tuition table
- `pages/contact.html` — contact details, map placeholder, message form
- `css/style.css` — shared design system
- `js/main.js` — nav, scroll reveal, counters (all pages)
- `js/programs.js`, `js/apply.js`, `js/contact.js` — page-specific logic

## Run
Open `index.html` in a browser, or use the studio preview / Publish.

## Notes
- The "photos" are labelled SVG/CSS placeholders. Replace them with real images:
  drop files into an `images/` folder and swap the `<svg>` blocks for
  `<img src="images/your-photo.jpg" alt="…" />` (relative paths only).
- Forms save to `localStorage` (demo only). For real submissions, connect a
  backend (Node/Express, Flask or PHP + PostgreSQL).
- Tuition figures and news are sample content, clearly marked as demo data.