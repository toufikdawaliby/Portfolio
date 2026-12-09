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
