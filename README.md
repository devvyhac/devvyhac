# Devvyhac Portfolio

Personal engineering portfolio for **Abdulqudus Ismail (Devvyhac)**, a backend developer and systems engineer focused on Go and C#/.NET. The site showcases work on resilient APIs, distributed services, and real-time TCP/TLS networking.

[![React 19](https://img.shields.io/badge/React-19-087EA4?logo=react&logoColor=white)](#technology)
[![Vite 6](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)](#technology)
[![Netlify](https://img.shields.io/badge/Netlify-hosting-007F86?logo=netlify&logoColor=white)](#deployment)

**[Live portfolio](https://devvyhac.netlify.app/)** · [Featured projects](#featured-projects) · [Run locally](#run-locally)

[![Screenshot of the Devvyhac portfolio](public/assets/devvyhac2.png)](https://devvyhac.netlify.app/)

## Portfolio features

- 🗂️ **Project showcase** with featured work, a full project archive, and detail views with source links and demos where available.
- 🔎 **Keyboard search** for projects, specialties, and engineering notes. Use **Ctrl+K** or **⌘K** to open search and **Esc** to close overlays.
- 📄 **Interactive CV** covering experience, skills, and education, alongside testimonials and career milestones.
- 🧭 **Single-page navigation** with smooth scrolling, active section tracking, shareable section links, and a navigation drawer.
- ✉️ **Contact** through direct email and social links. The forms simulate submission in the browser. Use the email link to send a message.

## Featured projects

| Project | What it showcases | Links |
| --- | --- | --- |
| RelayLedger | Webhook delivery with queued retries, exponential backoff with jitter, and dead-letter replay. Built with ASP.NET Core, PostgreSQL, and React. | [Source](https://github.com/devvyhac/RelayLedger) · [Demo](https://relayledger.vercel.app) |
| Go TCP/TLS Chat | Concurrent socket chat in Go with encrypted connections and a Bubble Tea terminal client. | [Client source](https://github.com/devvyhac/go-forum-client) |
| Tradefy / Empire | React storefront and a Node.js/Express REST API, with PostgreSQL for inventory and orders. | [Source](https://github.com/devvyhac/empire) · [Demo](https://tradefy.netlify.app) |
| SyncVault | .NET file and folder synchronization with delta updates, AES-256 chunk encryption, and conflict resolution. | [Source](https://github.com/devvyhac/syncvault) |

## Technology

| Area | Implementation |
| --- | --- |
| UI | React 19 with JavaScript and JSX |
| Styling | Plain CSS with shared design tokens and responsive component styles |
| Icons and fonts | Lucide React, custom SVG icons, and Google Fonts |
| Build tooling | Vite 6 and the Vite React plugin |
| Hosting | Netlify static hosting |

The portfolio runs entirely in the browser. Profile and project data live in a JavaScript module, and navigation uses URL fragments and the browser History API.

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
| [`src/data/devvyhacPortfolioData.js`](src/data/devvyhacPortfolioData.js) | Profile, specialties, projects, CV, testimonials, milestones, and notes. |
| [`src/components/`](src/components/) | Page sections, overlays, icons, and their styles. |
| [`src/App.jsx`](src/App.jsx) | Section layout, navigation, and overlay state. |
| [`src/index.css`](src/index.css) | Global styles and design tokens. |
| [`public/assets/`](public/assets/) | Headshot, project screenshots, and testimonial portraits. |
| [`index.html`](index.html) | Page title, search and social metadata, and font imports. |

To add a project to the archive, place its screenshot in `public/assets/` and add an entry to `devvyhacProjects` with an `/assets/` image URL. The main showcase selects four project IDs explicitly in [`DevvyhacWorks.jsx`](src/components/DevvyhacWorks.jsx).

## Deployment

The checked-in [Netlify configuration](netlify.toml) runs `npm run build`, publishes `dist/`, and serves `index.html` as the single-page app fallback. Import the repository into Netlify to deploy with those settings.

## Contact

[Email](mailto:realdevvyhac@gmail.com) · [GitHub](https://github.com/devvyhac) · [LinkedIn](https://linkedin.com/in/devvyhac) · [X](https://x.com/0xLism)
