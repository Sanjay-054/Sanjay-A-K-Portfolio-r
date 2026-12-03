# Sanjay A.K – Portfolio (React)

The original HTML/CSS/JS portfolio converted to React (Vite). Content, links, images, CSS,
dark/light theme, typewriter effect, particle background, photo lightbox and mobile menu are unchanged.

## Run it
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build -> dist/
npm run preview    # preview the build
```

## Structure
```
public/                 all original images + resume PDFs (same file names)
src/styles/style.css    your original style.css (unchanged)
src/styles/pages.css    the small <style> blocks that were inside the old HTML pages
src/pages/              Home, Certifications, Skills, Experience, Projects, Contact
src/data/               skills, projects, experience, certifications (edit content here)
src/components/         Header (+ mobile menu), BackgroundCanvas, Typewriter, Layout
src/context/            ThemeContext (dark/light, saved in localStorage)
src/config/pages.js     nav links + per-page title/header text
```

## Notes
- Routing uses `HashRouter` (URLs look like `/#/skills`), so it works on GitHub Pages / Netlify
  with no extra server setup. Change to `BrowserRouter` in `src/App.jsx` if you prefer clean URLs.
- To deploy on GitHub Pages: run `npm run build` and publish the `dist/` folder.
