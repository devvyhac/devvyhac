# Devvyhac Portfolio

Personal portfolio for **Abdulqudus Ismail (Devvyhac)**, a full stack software engineer and AI engineer in training. It showcases web applications built with React and JavaScript, APIs and services in Go, C#/.NET, and Python, and projects that integrate large language model (LLM) APIs.

[![React 19](https://img.shields.io/badge/React-19-087EA4?logo=react&logoColor=white)](#technology)
[![Vite 6](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)](#technology)
[![Netlify](https://img.shields.io/badge/Netlify-hosting-007F86?logo=netlify&logoColor=white)](#deployment)

**[Live portfolio](https://devvyhac.netlify.app/)** · [Featured projects](#featured-projects) · [Run locally](#run-locally)

[![Screenshot of the Devvyhac portfolio](public/assets/devvyhac2.png)](https://devvyhac.netlify.app/)

## Portfolio features

- 🗂️ **Project showcase** with a swipeable slideshow, a full archive, and shareable case studies with screenshots, technology stacks, and source or demo links.
- 👆 **Mobile app-switcher layout** with a centered project card and neighboring previews. Use touch, mouse drag, arrow keys, or the on-screen controls to browse. The slideshow and portrait icons respect reduced-motion preferences.
- 🔎 **Keyboard search** for projects, specialties, and articles. Use **Ctrl+K** or **⌘K** to open search and **Esc** to close overlays.
- 📄 **Experience & Engineering Track** with a work timeline, technical competencies, and education. A technology grid and **Feats & Achievements** follow it.
- 📝 **Blogs and Articles** with engineering write-up previews on backend architecture, reliability, and networking.
- 🧭 **Single-page navigation** with smooth scrolling, active section tracking, shareable section links, and a navigation drawer.
- ✉️ **Get in Touch** with direct email and social links. The forms simulate submission in the browser. Use the email link to send a message.

## Featured projects

| Project | What it showcases | Links |
| --- | --- | --- |
| Kavver | AI agent tournaments with blind judging, live TrueSkill rankings, and a hiring marketplace. Built with Go, React, TypeScript, and PostgreSQL. | [Source](https://github.com/devvyhac/kavver) · [Demo](https://kavver.vercel.app/) |
| RelayLedger | Webhook delivery with queued retries, exponential backoff with jitter, and dead-letter replay. Built with ASP.NET Core, PostgreSQL, and React. | [Source](https://github.com/devvyhac/RelayLedger) · [Demo](https://relayledger.vercel.app) |
| Go TCP/TLS Chat | Concurrent socket chat in Go with encrypted connections and a Bubble Tea terminal client. | [Client source](https://github.com/devvyhac/go-forum-client) |
| Tradefy / Empire | React storefront and a Node.js/Express REST API, with PostgreSQL for inventory and orders. | [Source](https://github.com/devvyhac/empire) · [Demo](https://tradefy.netlify.app) |
| SyncVault | .NET file and folder synchronization with delta updates, AES-256 chunk encryption, and conflict resolution. | [Source](https://github.com/devvyhac/syncvault) |

## Technology

| Area | Implementation |
| --- | --- |
| UI | React 19 with JavaScript and JSX |
| Styling | Plain CSS with shared design tokens and responsive component styles |
| Animation | Framer Motion for slideshow gestures, spring transitions, and portrait icon hover |
| Icons and fonts | Lucide React, [Devicon](https://github.com/devicons/devicon) brand marks, custom SVGs, and Google Fonts |
| Build tooling | Vite 6 and the Vite React plugin |
| Hosting | Netlify static hosting |

The portfolio runs entirely in the browser. Home sections use URLs such as `/#works` and `/#cv`. Each project has its own page at `/projects/<id>`, such as `/projects/kavver`.

## Run locally

Use Node.js **22 or newer**, npm, and Git. The portfolio runs with the checked-in data and assets and needs no environment variables or backend services.

```bash
git clone https://github.com/devvyhac/devvyhac.git
cd devvyhac
npm ci
npm run dev
```

Open `http://localhost:3000`. If that port is busy, Vite prints the address it selects in the terminal.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server with hot reload. |
| `npm run build` | Generate the production site in `dist/`. |
| `npm run preview` | Serve the production build locally after running `npm run build`. |

## Repository guide

| Path | What to edit |
| --- | --- |
| [`src/data/devvyhacPortfolioData.js`](src/data/devvyhacPortfolioData.js) | Profile, specialties, projects, CV, achievements, and article previews. |
| [`src/components/`](src/components/) | Page sections, overlays, icons, and their styles. |
| [`src/App.jsx`](src/App.jsx) | Home section layout, navigation, and overlay state. |
| [`src/main.jsx`](src/main.jsx) | Chooses between the portfolio home and a project case study. |
| [`src/components/DevvyhacWorks.jsx`](src/components/DevvyhacWorks.jsx) | Featured project slideshow and its controls. |
| [`src/components/ProjectPage.jsx`](src/components/ProjectPage.jsx) | Case-study layout, screenshots, and project links. |
| [`src/index.css`](src/index.css) | Global styles and design tokens. |
| [`public/assets/`](public/assets/) | Portrait, brand icons, and project screenshots. |
| [`index.html`](index.html) | Page title, search and social metadata, and font imports. |

To add a project, place its screenshot in `public/assets/` and add an entry to `devvyhacProjects` with a unique ID and an `/assets/` image URL. Its ID becomes the URL slug at `/projects/<id>`. Set `featured: true` to include it in the Latest Works slideshow. Add an optional `detailScreenshot` for a second case-study image.

## Deployment

The checked-in [Netlify configuration](netlify.toml) runs `npm run build`, publishes `dist/`, and serves `index.html` as the single-page app fallback. Import the repository into Netlify to deploy with those settings.

## Contact

[Email](mailto:realdevvyhac@gmail.com) · [GitHub](https://github.com/devvyhac) · [LinkedIn](https://linkedin.com/in/devvyhac) · [X](https://x.com/0xLism)
