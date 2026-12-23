# Naveen Asundi — Developer Portfolio

A responsive React + Vite portfolio with a premium midnight theme, purple/gold accents, custom NA favicon, project showcase, skills, education, achievements and contact section.

## Run locally

```powershell
npm.cmd install
npm.cmd run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Before publishing — personalize these items

1. Replace the hero placeholder with your photo:
   - Add your image as `public/profile.jpg`.
   - In `src/App.jsx`, replace the `<div className="portrait-placeholder">...</div>` inside `Hero` with:
     ```jsx
     <img className="profile-photo" src="/profile.jpg" alt="Naveen Asundi" />
     ```
   - Add `.profile-photo { width:100%; height:100%; object-fit:cover; }` to `src/styles.css`.

2. Replace `YOUR_EMAIL@example.com` in `src/App.jsx` with your actual professional email. The current form uses `mailto:` and opens the visitor's email app; it is not a server-side form.

3. Verify project repository URLs in `src/data/projects.js`. The GitHub links for some projects currently point to your profile because the exact repository URL was not confirmed.

4. Add a downloadable resume file as `public/Naveen-Asundi-Resume.pdf` and add a resume link to the navbar if desired.

5. Review project status and descriptions before publishing. Some projects are marked prototype or in development.

## Build

```powershell
npm.cmd run build
```

## Deploy

Push the project to GitHub, import the repository into Vercel, and use:
- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`

## Brand

The included `public/favicon.svg` is a custom NA monogram in a midnight background with champagne-gold and purple accents.
