# Nisha Yadav — Portfolio

A responsive, single-page personal portfolio for Nisha Yadav, an MCA student and aspiring Software Engineer. Built with plain HTML, CSS, and vanilla JavaScript — no frameworks, bundlers, or build step required.

## Features

- **Hero section** with introduction, quick stats (MCA, CGPA, featured projects), portrait, and resume download.
- **About, Education & Skills** sections with a timeline of academic qualifications and six categorized skill cards.
- **Featured Projects** showcasing MindCare — Interactive Mental Health Companion (full-stack Node.js/Express app), Smart Farming System with IoT, and Smart Canteen.
- **Career Goals** and **Contact** sections with details, social profiles, and a validated contact form.
- **Sticky navigation** with mobile menu (Escape, outside-click, and resize to close) and scroll spy updating `aria-current`.
- **Scroll-reveal animations** via `IntersectionObserver`, automatically disabled for `prefers-reduced-motion`.
- **Smooth in-page anchors** with a sticky-header offset and URL hash updates.
- **Accessible markup**: skip link, semantic landmarks, labelled controls, and `aria-live` form feedback.

## Project Structure

```text
.
├── index.html                             # Single-page markup and content
├── css/
│   └── styles.css                         # Theme variables, layout, responsive styles
├── js/
│   └── main.js                            # Navigation, scroll spy, reveals, form validation
└── assets/
    ├── fonts/                             # Self-hosted WOFF2 fonts
    │   ├── dm-sans-latin.woff2
    │   ├── fraunces-latin.woff2
    │   ├── fraunces-italic-latin.woff2
    │   ├── ibm-plex-mono-400-latin.woff2
    │   ├── ibm-plex-mono-500-latin.woff2
    │   └── ibm-plex-mono-600-latin.woff2
    ├── favicon.svg                        # Site icon
    ├── profile.jpg                        # Portrait photo
    ├── profile-placeholder.svg            # Fallback portrait illustration
    ├── Nisha_Yadav_Resume.pdf             # Downloadable resume
    ├── project-mental-health.svg          # MindCare project illustration
    ├── project-smart-farming.svg          # Project illustration
    └── project-smart-canteen.svg          # Project illustration
```

`.nojekyll` disables Jekyll processing on GitHub Pages so every asset is served as-is.

## Tech Stack

- HTML5, CSS3 (custom properties, responsive breakpoints at 1120/980/760/420px), vanilla JavaScript
- Self-hosted fonts: DM Sans, Fraunces, IBM Plex Mono (WOFF2 in `assets/fonts/`, no external CDN)
- No package.json, no dependencies, no build tooling or backend

## Getting Started

Open `index.html` directly in a browser, or serve the folder with any static server:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

```bash
npx serve .
```

All assets, including fonts, are local — the page renders fully offline with no external requests.

## Customization

| What to change | Where |
| --- | --- |
| Name, bio, stats, sections, links | `index.html` |
| Education, skills, projects, goals | `index.html` |
| Colors and fonts | `:root` variables at the top of `css/styles.css` |
| Responsive layout / breakpoints | `@media` rules in `css/styles.css` |
| Navigation, scroll spy, reveal animation | `js/main.js` |
| Contact form recipient | `mailto:` address in `setupForm()` in `js/main.js` |
| Portrait and resume | `assets/profile.jpg` and `assets/Nisha_Yadav_Resume.pdf` |

The MindCare project links to its repository at `https://github.com/nisha-ship-it-cloud/mindcare`. The Smart Farming and Smart Canteen project links currently point to the GitHub profile rather than individual repositories.

## Contact

- GitHub: https://github.com/nisha-ship-it-cloud
- LinkedIn: https://www.linkedin.com/in/nisha-yadav-7b5258411/
- Email: nishalyadavy@gmail.com

## Notes & Deployment

The contact form validates inputs in the browser and then opens the visitor's email client with a pre-filled `mailto:` message; there is no server-side submission.

To publish on GitHub Pages:

1. Commit the entire folder structure as-is (`index.html`, `css/`, `js/`, `assets/`, `.nojekyll`) — do not flatten files into the repository root, or relative paths will break.
2. In the repository settings, go to **Pages → Build and deployment → Source** and select **Deploy from a branch**, then choose `main` and `/ (root)`.
3. The site will be available at `https://<username>.github.io/<repository>/` with no build command.

The same directory can be deployed to Netlify or Vercel with no build command and `index.html` as the entry point.
