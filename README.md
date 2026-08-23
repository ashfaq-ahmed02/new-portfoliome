<div align="center">

# Ashfaq Ahmed M — Portfolio

**Terminal-and-ink personal site.** Built from scratch — no framework, no build step, no dependencies.

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![No Framework](https://img.shields.io/badge/framework-none-3ee08a?style=flat-square)](#tech-stack)
[![License: MIT](https://img.shields.io/badge/license-MIT-8b93a7?style=flat-square)](#license)

[Live Demo](#) · [Report an Issue](../../issues) · [Contact](#contact)

</div>

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [File Structure](#file-structure)
- [Running It Locally](#running-it-locally)
- [Deployment](#deployment)
- [Roadmap](#roadmap)
- [Credits](#credits)
- [License](#license)
- [Contact](#contact)

---

## Overview

```
$ whoami
→ Ashfaq Ahmed M
$ cat role.txt
→ CSE student · Software Dev · Network Security · UI/UX
$ echo $STATUS
→ building, breaking, and designing things — on repeat.
```

A single-page portfolio with four views (Home, Projects, Gallery, and in-page About/Skills sections), styled as a dark terminal with hand-drawn accents. Everything — animations, the lightbox, the draggable ID badge, the toolbox marquee — is hand-rolled in plain CSS and JS. No React, no Tailwind, no build tooling required.

## Features

| Feature | Description |
|---|---|
| 🖥️ **Terminal hero** | A typed `whoami` sequence animates in on load, cursor and all. |
| 🪪 **Draggable ID badge** | A lanyard-style badge you can grab and fling anywhere on the home page — SVG rope that bends and stretches under drag, rubber-band resistance at full extension, and a flick-to-release spring that swings back with a couple of bounces. No physics library involved. |
| 🧰 **Toolbox marquee** | An infinite-scroll strip of tool logos (Linux, Docker, Python, Git, Wireshark, Nmap, and more) at the bottom of About, each glowing in its own brand color, pauses on hover. |
| 🗂️ **Projects grid** | Live client work, an in-progress firewall build, a Figma SaaS design, and a CI/CD pipeline card (GitHub Actions → Pytest → Docker Hub). |
| 🖼️ **Gallery + lightbox** | Community/leadership photos laid out as a scattered torn-paper wall, opening into a full lightbox with prev/next, keyboard arrows, and captions. |
| ✨ **Scroll reveals** | Sections and cards fade/rise into view as you scroll, staggered per item, and fully respect `prefers-reduced-motion`. |
| 📱 **Responsive** | Collapsing nav, stacked grids, and the badge auto-hides below ~1180px so it never fights the layout for space. |

## Tech Stack

- **HTML5** — semantic structure, no templating
- **CSS3** — custom properties for theming, no preprocessor
- **Vanilla JavaScript** — page routing, animations, drag physics, all dependency-free
- **[Simple Icons](https://simpleicons.org)** CDN — toolbox logos
- **Google Fonts** — IBM Plex Mono, Inter, Caveat

## File Structure

```
.
├── index.html
├── style.css
├── nav.js
├── README.md
└── assets/
    ├── idcard.png
    ├── gallery-1.jpg
    ├── gallery-2.jpg
    ├── gallery-3.jpg
    ├── gallery-4.jpg
    └── gallery-5.jpg
```

Static site — no `node_modules`, no `package.json`. Any static host works as-is.

## Running It Locally

```bash
git clone https://github.com/ashfaq-ahmed02/<repo-name>.git
cd <repo-name>
```

Then either:

- open `index.html` directly in a browser, **or**
- serve it locally (recommended — avoids `file://` path quirks):
  ```bash
  npx serve .
  # or
  python3 -m http.server
  ```
  In VS Code, the **Live Server** extension works too: right-click `index.html` → *Open with Live Server*.

## Deployment

Static site, deploys as-is — point any of these at the repo root:

- [GitHub Pages](https://pages.github.com/)
- [Vercel](https://vercel.com)
- [Netlify](https://netlify.com)
- [Firebase Hosting](https://firebase.google.com/products/hosting)

## Roadmap

- [ ] Swap placeholder project links for real repo URLs as they go live
- [ ] Add real screenshots/GIFs to this README
- [ ] Custom domain once deployed

## Credits

- Tool logos via [Simple Icons](https://simpleicons.org) (open-source icon set, MIT-licensed)
- Fonts via [Google Fonts](https://fonts.google.com)

## License

This project is licensed under the [MIT License](LICENSE) — feel free to reference the structure, but please don't republish the content or photos as your own.

## Contact

<div align="left">

📧 [ashfaqashu689@gmail.com](mailto:ashfaqashu689@gmail.com) &nbsp;·&nbsp;
🐙 [@ashfaq-ahmed02](https://github.com/ashfaq-ahmed02) &nbsp;·&nbsp;
💼 [LinkedIn](https://www.linkedin.com/in/ashfaq-ahmed-m-b3a49a2a5/)

</div>

---

<div align="center">
<sub>built from scratch — no template, just terminal and ink.</sub>
</div>
