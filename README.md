# Brent Yram Buce | Personal Developer Portfolio (MOBPROG Midterm)

Single Page Application built with **React + Vite** and styled with **Tailwind CSS**.

## Features
- Reusable components in `src/components/` (Navbar, Hero, About, Skills, Projects, ProjectCard, ProjectModal, GitHubRepos, Contact, ContactForm, Footer)
- Content stored in arrays of objects (`src/data/`) and rendered with `.map()`, unique `key` props, and props destructuring
- Persistent dark / light mode (`useState`, `useEffect`, `localStorage`)
- Project category filter and search (`useMemo`), project details modal, mobile menu toggle, controlled contact form with validation
- Section navigation with the active section highlighted (`IntersectionObserver`)
- Bonus: live repositories from the GitHub API with Loading and Error states
- Mobile-first and responsive

## Run locally
```bash
npm install
npm run dev
```

## Deploy to GitHub Pages
```bash
npm run deploy
```
Then in the repository: Settings > Pages > Deploy from a branch > `gh-pages` / root.
