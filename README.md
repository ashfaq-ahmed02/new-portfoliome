# Ashfaq Ahmed M — Portfolio

A personal portfolio site built from scratch with plain HTML, CSS, and JavaScript — no framework, no build step. Terminal-and-ink aesthetic, dark theme, mono/sans/handwritten type mix.

**Live demo:** _add your deployed link here once it's hosted_

---

## Features

- **Terminal-style hero** — a typed `whoami` sequence introduces who I am, animated on load.
- **Draggable ID card badge** — a "lanyard" badge in the top-right you can grab and drag anywhere on the home page. Built with an SVG rope that bends and stretches as you pull, rubber-band resistance at the edges, and a flick-to-release spring so it swings back with a bit of bounce — all vanilla CSS/JS, no physics library.
- **About** — background, focus areas, and a scrolling toolbox strip of the languages/tools I use (Linux, Docker, Python, Git, Wireshark, Nmap, and more), each glowing in its own brand color.
- **Skills & focus areas** — what I actually reach for: software development, network security, UI/UX design, and community leadership.
- **Projects** — live client work, an in-progress firewall build, a Figma SaaS design, and a CI/CD pipeline (GitHub Actions → Pytest → Docker Hub).
- **Gallery** — leadership and community photos from C3 (Campus to Corporate Club), laid out as a scattered torn-paper photo wall with a full lightbox (prev/next navigation, keyboard arrows, captions).
- **Scroll-reveal animations** throughout, respecting `prefers-reduced-motion`.

## Tech stack

- HTML5, CSS3 (custom properties, no framework)
- Vanilla JavaScript (no dependencies, no bundler)
- [Simple Icons](https://simpleicons.org) CDN for the toolbox logo strip
- Google Fonts: IBM Plex Mono, Inter, Caveat

## File structure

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

No `node_modules`, no `package.json` — it's a static site. Any static host works.

## Running it locally

1. Clone the repo:
   ```bash
   git clone https://github.com/ashfaq-ahmed02/<repo-name>.git
   cd <repo-name>
   ```
2. Open `index.html` directly in a browser, **or** for the best experience (avoids some `file://` quirks), serve it with a local server:
   - VS Code: install the **Live Server** extension, right-click `index.html` → *Open with Live Server*
   - or: `npx serve .`
   - or: `python3 -m http.server`

## Deployment

Being a static site, it deploys as-is to any of these — just point them at the repo root:

- [GitHub Pages](https://pages.github.com/)
- [Vercel](https://vercel.com)
- [Netlify](https://netlify.com)
- [Firebase Hosting](https://firebase.google.com/products/hosting)

## Credits

- Tool logos via [Simple Icons](https://simpleicons.org) (open-source icon set)
- Fonts via [Google Fonts](https://fonts.google.com)

## Contact

- Email: [ashfaqashu689@gmail.com](mailto:ashfaqashu689@gmail.com)
- GitHub: [@ashfaq-ahmed02](https://github.com/ashfaq-ahmed02)
- LinkedIn: [Ashfaq Ahmed M](https://www.linkedin.com/in/ashfaq-ahmed-m-b3a49a2a5/)
