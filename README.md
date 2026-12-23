# Simran Koshta — Developer Portfolio

A responsive personal portfolio built with React and Vite. It showcases Simran's projects, education, work experience, skills, coding activity, and contact information.

**GitHub repository:** [SimranKoshta11/simran-portfolio](https://github.com/SimranKoshta11/simran-portfolio)

## Features

- Responsive layout for phones, tablets, laptops, and desktop screens
- Animated hero section and scroll-triggered education and experience timeline
- Interactive skill-category explorer and animated code examples
- Project cards with links to their GitHub repositories
- Interactive canvas globe and contact form that opens the visitor's email app
- LeetCode activity calendar with cached data and a fallback image
- Resume PDF that opens in the browser's PDF viewer
- Reduced-motion support

## Requirements

- Node.js 18 or newer
- npm

## Run locally

From the project directory:

```bash
npm install
npm run dev
```

Open the local address printed by Vite, usually `http://localhost:5173`.

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Vite development server |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Update portfolio content

Most personal information and portfolio entries are defined in [`src/data/portfolio.js`](./src/data/portfolio.js). Update the profile, About section, skills, projects, education, and experience there.

To replace the resume, overwrite `public/resume.pdf`. The Resume link in the hero opens this file in a new browser tab, where the PDF viewer offers a download control.

Other useful locations:

- `src/components/` — React components for each section of the site
- `src/styles.css` — Layout, responsive breakpoints, and visual styling
- `public/about-portrait.png` — About-section portrait
- `public/leetcode-calendar.png` — LeetCode calendar fallback image
- `api/leetcode-calendar.js` — Vercel serverless endpoint for the LeetCode calendar

## Build and preview

```bash
npm run build
npm run preview
```

Vite writes the production files to `dist/`.

## Deploy to Vercel

1. Import the GitHub repository into Vercel.
2. Select **Vite** as the framework preset.
3. Use `npm run build` as the build command.
4. Use `dist` as the output directory.
5. Deploy the project.

The `api/leetcode-calendar.js` endpoint is a Vercel Function. Local Vite development and preview do not run that function, so the browser requests the community calendar provider directly in those environments.

## LeetCode calendar

The calendar uses the community-maintained [alfa-leetcode-api](https://github.com/alfaarghya/alfa-leetcode-api). LeetCode does not provide a supported public calendar API, so provider availability and update timing are not guaranteed.

On Vercel, the API function caches successful responses for 30 minutes and allows stale data to be served while refreshing. The browser also caches the last successful response and checks for updates every 30 minutes while the page is visible. If an update fails, saved activity is shown as stale; if no saved data is available, the fallback image is used.

## Repository structure

```text
.
├── api/
│   └── leetcode-calendar.js
├── public/
│   ├── about-portrait.png
│   ├── favicon.svg
│   ├── leetcode-calendar.png
│   └── resume.pdf
├── src/
│   ├── components/
│   ├── data/
│   │   └── portfolio.js
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```
