# Firoz Khan — Developer Portfolio

A responsive dark-theme developer portfolio built with React, Vite, Tailwind CSS v4, Framer Motion, and Lucide React.

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

The production files are generated in `dist/`.

## Before publishing

Update these placeholders in `src/App.jsx`:
- `YOUR_EMAIL@example.com` with your professional email address.
- LinkedIn placeholder URL (`https://www.linkedin.com/`) with your actual profile URL.
- Add your exact IBM job title, dates, responsibilities, and achievements in the Experience section.
- Add a resume PDF in `public/` and wire a Download Resume link when the final resume is ready.
- Replace the AI / GenAI placeholder project with a completed project and repository URL when available.

## Deploy to Vercel

1. Push this project to a new GitHub repository.
2. Import the repository into Vercel.
3. Framework preset: Vite.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. No environment variables are required for the current static portfolio.
