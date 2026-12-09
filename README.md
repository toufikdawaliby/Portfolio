# Toufik Dawaliby — Developer Portfolio

Personal portfolio website showcasing AI engineering, workflow automation, and full-stack software projects.

## Tech Stack

- **Framework:** React + TypeScript + Vite
- **Icons:** Lucide React
- **Styling:** Modular CSS with design tokens (`src/styles/tokens.css`)

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Adding New Projects

Projects are data-driven and separated from UI components in `src/data/projects.ts`:

1. Place optimized screenshots under `public/assets/projects/<project-id>/`.
2. Append a new `ProjectItem` entry to the `PROJECTS` array in `src/data/projects.ts` (optionally including `githubUrl` and `liveUrl`).
3. Category filter tabs update automatically.

## Contact Form Configuration

By default (when `VITE_CONTACT_ENDPOINT` is unset), submitting the validated contact form opens a pre-filled email draft in the visitor's mail client addressed to `toufikdawaliby@gmail.com`.

To enable direct in-browser HTTP submission (e.g. via Formspree or Web3Forms):

1. Copy `.env.example` to `.env`.
2. Set `VITE_CONTACT_ENDPOINT` to your form provider's POST endpoint URL.
3. Rebuild or restart the dev server.
