# Simran Koshta — Portfolio

A responsive developer portfolio built with React, Vite, Framer Motion and Lucide icons. The hero workstation uses lightweight CSS 3D transforms, while the interactive contact globe uses a custom canvas renderer; no WebGL or Three.js dependency is required.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

The production files are generated in `dist/`.

## Personalize before publishing

1. Edit `src/data/portfolio.js` to update your email, LinkedIn, LeetCode, resume URL, projects and certifications.
2. Add your resume PDF as `public/resume.pdf`.
3. Replace placeholder repository URLs with the exact repositories for each project.
4. Add real project screenshots in `public/` if you want image thumbnails; the current cards use CSS artwork.
5. Confirm academic details and dates before publishing.

## Deploy to Vercel

Import the GitHub repository into Vercel. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.

## Live LeetCode calendar

The calendar reads the public `/:username/calendar` endpoint from the community-maintained [alfa-leetcode-api](https://github.com/alfaarghya/alfa-leetcode-api). LeetCode does not provide a supported public calendar API; this provider is a custom wrapper around LeetCode's undocumented GraphQL interface, so its availability and update delay are not guaranteed.

On Vercel, `api/leetcode-calendar.js` proxies the provider and lets the CDN cache successful responses for 30 minutes, with stale-while-revalidate enabled for up to an additional hour. The browser also saves the last successful calendar locally, fetches on page load, and checks for updates every 30 minutes while visible. If an update fails, the portfolio labels the saved data as stale; if no saved data exists, it uses the existing calendar image fallback. The sync timestamp is the time the cached provider response was retrieved, not a guarantee of real-time LeetCode updates.

During `npm run dev` and local `npm run preview`, the browser calls the community provider directly because Vite does not run Vercel Functions. The same browser cache and refresh interval apply. Deploy to Vercel to use the shared serverless/CDN cache.

## File structure

```text
simran-portfolio/
├── api/
│   └── leetcode-calendar.js      # Cached Vercel proxy for public LeetCode activity
├── public/
│   └── resume.pdf                 # Add your resume here
├── src/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── CodingProfiles.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Journey.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   ├── SectionHeading.jsx
│   │   └── TechStack.jsx
│   ├── data/
│   │   └── portfolio.js           # Edit personal content here
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
└── README.md
```
