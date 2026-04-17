# Portfolio (personal website)

This repository contains a React-based personal portfolio website. It provides three main pages: Home, About and Projects. The site uses React Router for navigation and React-Bootstrap for responsive layout.

This README is written for your team — it explains how to run the site locally, where to update content, and recommended maintenance steps.

## Quick start

Requirements: Node.js (>= 14) and npm installed.

1. Install dependencies:

```bash
npm install
```

2. Run development server:

```bash
npm start
```

Open http://localhost:3000. The app reloads automatically on file changes.

3. Create production build:

```bash
npm run build
```

## Project overview

- Framework: React (Create React App)
- Styling: React-Bootstrap + custom CSS in `src/style.css` and `src/App.css`
- Routing: `react-router-dom` (v6)
- Main pages: Home (`/`), Projects (`/project`), About (`/about`)

### Important files / locations

- `src/App.js` — top-level router and page layout (Navbar + Footer + Routes)
- `src/components/Navbar.js` — navigation bar (links and GitHub button)
- `src/components/Home/` — `Home.js`, `Home2.js`, `Type.js` (hero + intro + typewriter)
- `src/components/About/` — `About.js`, `AboutCard.js`, `Techstack.js`, `Toolstack.js`, `Github.js`
- `src/components/Projects/` — `Projects.js`, `ProjectCards.js` (project data currently in `Projects.js`)
- `src/Assets/` — images, PDFs (resume), and project images
- `public/` — static HTML, favicon, manifest

## How to update content (edit checklist)

- Change display name in the hero: `src/components/Home/Home.js` (element with class `main-name`)
- Edit typewriter subtitle: `src/components/Home/Type.js`
- Edit bio / about card: `src/components/About/AboutCard.js`
- Edit skills & tools: `src/components/About/Techstack.js` and `Toolstack.js`
- Add / edit projects: `src/components/Projects/Projects.js` — each card uses `ProjectCards.js`. Update `title`, `description`, `ghLink`, `demoLink`, and `imgPath` here.
- Replace images/resume: drop new files into `src/Assets/` and update component references.
- Navbar links: update `src/components/Navbar.js`.

Tip: For easier maintenance, consider moving project objects into `src/data/projects.js` and mapping over them in `Projects.js`.

## Running and testing

- Dev server: `npm start` (development, hot reload)
- Build: `npm run build` (production build)
- Tests: `npm test` (CRA test runner)

## Deployment

The project is a static React app. Recommended hosts:

- Vercel / Netlify — connect the Git repo and configure automatic deploys from the `main`/`master` branch.
- GitHub Pages — can host the `build/` output (requires minor config changes).

When deploying to a subpath, ensure `homepage` is set in `package.json` or adjust asset paths.

## Notes & troubleshooting

- Optional helper components: `src/components/Particle.js` (background particles), `src/components/Pre.js` (preloader), and `src/components/ScrollToTop.js`. If you remove these files, remove their imports from pages and `App.js` to avoid runtime errors.
- If you see build/runtime errors after deletes or renames, run a global search for the symbol name to find remaining imports.

Common fixes:
- "Module not found": check import paths and letter casing (macOS is case-preserving but Linux hosts are case-sensitive).
- Dev server hangs or crashes: stop (`Ctrl+C`) and restart `npm start` after fixing code.

## Recommended next tasks (suggestions I can implement)

1. Refactor projects into a data file (`src/data/projects.js`) so non-devs can add items without touching JSX.
2. Centralize personal metadata into `src/data/siteConfig.js` (name, social links, resume path).
3. Add a short CONTRIBUTING.md and an edit-ready `README_TEAM.md` with the exact edit checklist.

If you want, I can implement any of the above. Tell me which one to start with.

## Contact

If you need help updating content or setting up deployment, tell me what to change and I can make the edits.

---

Generated/updated for this workspace on 2026-04-16.
