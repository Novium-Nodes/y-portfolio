# Youssif | Software Developer Portfolio

Interactive bilingual (English / Arabic) portfolio for **Youssif**, Software Developer at **Novium Nodes**.

> I turn real-world problems into functional digital products.

## Features

- **Bilingual interface** — English / Arabic with RTL layout
- **Dual themes** — Dark / Light mode with saved visitor preference
- **Glitch companion** — Interactive mascot with dialogues, eye tracking, and animations
- **Particle background** — Canvas-based animated background
- **3D tilt cards** — Pointer-based project card effects
- **Project modals** — Technical summaries and live project links
- **Stack filter** — Interactive technology stack filtering
- **Optional sound effects** — Muted by default; visitors can opt in
- **Scroll reveals** — GSAP / ScrollTrigger animations, disabled for reduced-motion preferences
- **Responsive navigation** — Desktop navigation and accessible mobile menu
- **Contact** — WhatsApp-only project inquiry form with a prefilled message

## Featured Case Study: Sky Contracting

A workforce and financial management system for construction-site operations. The portfolio links to a public demo that presents worker records, daily attendance, wage and advance summaries, site expenses, company payments, project financial summaries, period archiving, and JSON backup/restore.

**Demo scope:** The public demo states that activation controls and real customer data are excluded. It also states that records are stored locally in the browser using LocalStorage. The portfolio describes the demo-visible workflows and does not claim that unverified licensing, encryption, native desktop/mobile packaging, or Excel/PDF export features are part of this public demo.

Live demo: https://sky-contracting-portfolio-demo.vercel.app/

## Tech Stack

- HTML5, CSS3, Vanilla JavaScript (ES modules)
- GSAP + ScrollTrigger for scroll animations
- Tailwind CSS via CDN
- Font Awesome icons
- Google Fonts (Plus Jakarta Sans + Cairo)
- Canvas API for the particle background
- LocalStorage for theme, language, and sound preferences

## Project Structure

```text
├── index.html
├── css/                # Base, layout, components, animations, responsive styles
├── js/
│   ├── main.js         # App entry and initialization
│   ├── i18n.js         # English / Arabic translations
│   ├── theme.js        # Dark / Light theme logic
│   ├── sound.js        # Optional sound effects engine
│   ├── components/     # Background, modal, contact, menu, and stack filter
│   ├── glitch/         # Glitch mascot companion system
│   └── utils/          # Tilt and scroll animations
└── README.md
```

## Run Locally

The site uses JavaScript ES modules, so run it through a local HTTP server rather than opening `index.html` directly.

### Python

```bash
python -m http.server 8000
```

### Node

```bash
npx serve .
```

Then open `http://localhost:8000` (Python) or the URL printed by `serve`.

## Deploy to GitHub Pages

1. Create a repository and push the contents of this folder.
2. Open **Settings → Pages**.
3. Select the deployment branch and the repository root.
4. Save and wait for GitHub Pages to publish the site.

For a custom domain, configure it in GitHub Pages and add the appropriate `CNAME` file.

## Customization

- **Content and translations:** `js/i18n.js` and `index.html`
- **Project details:** `js/components/modal.js` and the project sections in `index.html`
- **Colors and styles:** files in `css/`
- **Glitch dialogues:** `js/glitch/glitch-dialogues.js`
- **Theme behavior:** `js/theme.js`

## Notes

- Tailwind CSS, Font Awesome, GSAP, and Google Fonts are loaded from external CDNs; the site therefore requires an internet connection for the complete intended presentation.
- Project capabilities and deployment status should be kept aligned with the actual state of each linked project.

## License

MIT License. See `LICENSE`.

---

Built by Youssif  
Software Developer @ Novium Nodes

## Build CSS (Tailwind)

Tailwind is compiled to a static file instead of running in the browser.
After changing classes in `index.html` or `js/`, rebuild:

```bash
npm install
npm run build:css
```

## When you buy a custom domain

Update the domain in these places: `js/site-config.js`, `robots.txt`, `sitemap.xml`, and the absolute URLs in the `<head>` of `index.html`
(`canonical`, `og:url`, `og:image`, `twitter:image`, and the JSON-LD block). Social platforms need `og:image` to be an absolute URL.
