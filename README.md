# BENIDIKTUS GUIN // PERSONAL SITE

A retro CRT/terminal-style personal portfolio built with React, Vite, and Tailwind CSS v4. All content lives on a single screen with an interactive CRT TV for exploring the **About Me**, **Portfolio**, and **Contact Me** pages.

## Features

- **Bilingual EN / ID** — a `[ EN ]` / `[ ID ]` toggle in the header switches the language instantly without reloading. The choice is persisted in `localStorage` and the `lang` attribute on `<html>` is updated to match.
- **Interactive CRT TV** — zoom-in transition when opening a page (focus mode), CRT/VHS canvas effects, CRT image filters, and `prefers-reduced-motion` support.
- **Header** — live WIB clock, intro animation replay, fullscreen, and TV power toggle.
- **About Me** — profile photo, bio, and tech stack in both languages.
- **Portfolio** — project channels (Local Media & KalkuSim), `prev`/`next` navigation, channel indicators, touch swipe, `[ REPO ]` / `[ DEMO ]` links, and a screenshot lightbox.
- **Contact Me** — contact form via Formspree with submission statuses (`IDLE`, `TRANSMITTING...`, `MESSAGE SENT`, `ERROR`) and a direct email fallback.
- **Responsive** — a one-screen layout that adapts from mobile to desktop.

## Tech Stack

- [React 19](https://react.dev/)
- [Vite 8](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- JavaScript (ESM) + ESLint
- Google Fonts: Space Mono, Archivo Black, Space Grotesk
- Formspree for contact form submissions

## Getting Started

Prerequisites: latest Node.js LTS and npm.

```bash
npm install
```

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

## Project Structure

```text
portfolio-archive/
├─ public/                 # Static assets: favicon, profile photo, project images
│  ├─ favicon.svg
│  ├─ profile.png
│  └─ projects/
├─ src/
│  ├─ assets/              # Image assets & placeholders
│  ├─ components/          # Header, RetroTV, AboutView, PortfolioView, ContactView, etc.
│  ├─ data/                # Content & translations
│  │  ├─ translations.js   # All EN/ID UI text + language config
│  │  ├─ profile.js        # Identity, email, Formspree endpoint
│  │  ├─ aboutData.js      # Bio & stack (en/id)
│  │  └─ projects.js       # Project list (en/id)
│  ├─ App.jsx              # Main state: language, active section, TV power, intro
│  ├─ index.css            # Retro CRT styling, focus mode, and breakpoints
│  └─ main.jsx
├─ index.html
├─ vite.config.js
└─ package.json
```

## Customizing Content

- **UI text & languages** → `src/data/translations.js`
  All labels, aria labels, placeholders, statuses, and error messages live in the `UI_TEXT.en` and `UI_TEXT.id` structures. The language storage key is `LANGUAGE_STORAGE_KEY` (`portfolio-archive-language`); only change its value if you need to reset user preferences.
- **Profile & contact** → `src/data/profile.js`
  Configure `channelLabel`, `profileImage`, `email`, and `formEndpoint`. To use your own contact form, replace `formEndpoint` with your Formspree URL.
- **About Me** → `src/data/aboutData.js`
  Fill in `bio` and `stackTitle` for each language under `en` and `id`, along with the `stack` list.
- **Projects** → `src/data/projects.js`
  Each project has `category` and `description` in both `en` and `id`. Store images in `public/projects/` and set `image` to an absolute path (e.g. `/projects/project-name.png`), then add `links.repo` / `links.demo` when available.

## Notes

- The default language is English (`en`); users can switch it with the header language toggle and the choice is remembered in the browser.
- The production build output lives in `dist/` and is not committed (already listed in `.gitignore`).
- If a project image fails to load, the UI automatically falls back to the placeholder in `src/assets/project-placeholder.svg`.
