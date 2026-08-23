# ⚡ ASHFAQ AHMED M — PORTFOLIO

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=IBM+Plex+Mono&size=24&duration=2500&pause=800&color=36BCF7&center=true&vCenter=true&width=800&lines=Computer+Science+%26+Engineering+Student;DevOps+%7C+Network+Security+%7C+Software+Development;UI%2FUX+Designer+%7C+Creative+Developer;Building+Systems.+Securing+Networks.+Creating+Experiences." alt="Typing SVG" />
</p>

<p align="center">
  <strong>A terminal-inspired personal portfolio built from scratch.</strong>
</p>

<p align="center">
  <a href="YOUR_DEPLOYED_URL">🌐 Live Portfolio</a> •
  <a href="https://github.com/ashfaq-ahmed02">💻 GitHub</a> •
  <a href="https://www.linkedin.com/in/ashfaq-ahmed-m-b3a49a2a5/">🔗 LinkedIn</a>
</p>

---

## 🖥️ About The Portfolio

This is my personal portfolio website, designed and developed from scratch using **HTML5, CSS3, and Vanilla JavaScript**.

The design combines a **terminal interface, dark visual language, handwritten elements, interactive animations, and creative storytelling** to represent both sides of my profile — engineering and creativity.

> `No framework. No build system. No unnecessary dependencies.`

Just clean frontend code, thoughtful interactions, and a little bit of personality.

---

## ✨ Features

### 🖥️ Terminal Hero

A terminal-inspired introduction using a dynamically typed `whoami` sequence.

* Animated text
* Terminal-style interface
* Developer-focused introduction
* Smooth entrance animation

### 🪪 Interactive ID Card

A draggable ID card acts like a physical hanging badge.

* Drag anywhere around the homepage
* SVG lanyard dynamically follows movement
* Rubber-band resistance at boundaries
* Flick-to-release interaction
* Spring-back animation
* Bounce effect
* Built entirely with Vanilla JavaScript
* No physics library required

### 🧑‍💻 About Section

Introduces my background, interests, and technical direction.

The section includes an animated toolbox containing technologies such as:

`Linux` `Docker` `Python` `Git` `Wireshark` `Nmap` `GitHub` `Figma`

Each technology has its own visual identity and glow effect.

### 🛠️ Skills & Focus

My primary areas of interest:

| Area                    | Focus                                         |
| ----------------------- | --------------------------------------------- |
| 💻 Software Development | Python, JavaScript, HTML, CSS                 |
| 🛡️ Network Security    | Nmap, Wireshark, Snort, Security Fundamentals |
| ☁️ DevOps & Cloud       | Docker, GitHub Actions, CI/CD                 |
| 🎨 UI/UX                | Figma, Prototyping, Visual Design             |
| 👥 Leadership           | C3 — Campus to Corporate Club                 |

### 🚀 Projects

The portfolio showcases projects across development, security, design, and DevOps.

#### 🔥 RuShield — Firewall Security Project

An in-progress firewall/security monitoring project focused on network traffic and security logs.

#### 🔄 CI/CD Pipeline

A complete learning project demonstrating:

```text
GitHub
   │
   ▼
GitHub Actions
   │
   ▼
Python Environment
   │
   ▼
Pytest
   │
   ▼
Docker Build
   │
   ▼
Docker Hub
```

#### 🎨 SaaS UI/UX Design

A SaaS product interface designed using Figma with focus on usability, visual hierarchy, and modern product design.

#### 🌐 Client Projects

Real-world websites and digital experiences developed for clients and organizations.

### 📸 C3 Community Gallery

A visual gallery documenting leadership, teamwork, and community activities from **C3 — Campus to Corporate Club**.

Features:

* Torn-paper visual layout
* Scattered photo positioning
* Lightbox viewer
* Previous / next navigation
* Keyboard navigation
* Captions
* Smooth transitions

### 🎞️ Scroll Animations

Sections reveal progressively while scrolling.

Animations automatically respect:

```css
@media (prefers-reduced-motion: reduce)
```

so users who prefer reduced motion receive a calmer experience.

---

# 🧰 Tech Stack

<p align="center">

<img src="https://skillicons.dev/icons?i=html,css,js,python,git,github,docker,linux,figma,vscode" />

</p>

### Frontend

* HTML5
* CSS3
* Vanilla JavaScript
* CSS Custom Properties
* SVG
* Responsive Design

### DevOps

* Git
* GitHub
* Docker
* GitHub Actions
* Docker Hub
* CI/CD

### Security

* Linux
* Nmap
* Wireshark
* Snort
* Network Security Fundamentals

### Design

* Figma
* Canva
* UI/UX Design
* Visual Design

### External Resources

* Simple Icons
* Google Fonts

---

# 🎨 Design System

The portfolio follows a **terminal-and-ink** visual language.

```text
┌──────────────────────────────────────┐
│                                      │
│  TERMINAL                            │
│  ────────────────────────────────    │
│                                      │
│  $ whoami                            │
│  ashfaq@portfolio                    │
│                                      │
│  developer • security • devops       │
│                                      │
└──────────────────────────────────────┘
```

### Visual Direction

* 🌑 Dark background
* 🟢 Terminal-inspired accents
* ✍️ Handwritten typography
* 🔤 Monospace developer typography
* 🧊 Minimal interface elements
* 🎞️ Micro-interactions
* 📐 Editorial layouts
* 🖱️ Interactive components

### Typography

* **IBM Plex Mono** — terminal/code elements
* **Inter** — primary interface text
* **Caveat** — handwritten accents

---

# 📁 Project Structure

```text
.
├── index.html
├── style.css
├── nav.js
├── README.md
│
└── assets/
    ├── idcard.png
    ├── gallery-1.jpg
    ├── gallery-2.jpg
    ├── gallery-3.jpg
    ├── gallery-4.jpg
    └── gallery-5.jpg
```

### Why no `node_modules`?

This project intentionally avoids unnecessary complexity.

```text
❌ React
❌ Next.js
❌ Webpack
❌ Vite
❌ node_modules
❌ package.json
❌ Build step

✅ HTML
✅ CSS
✅ JavaScript
```

The website can be opened directly in a browser or served using any static web server.

---

# 🚀 Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/ashfaq-ahmed02/<repo-name>.git
```

### 2. Enter the project

```bash
cd <repo-name>
```

### 3. Start a local server

Using Python:

```bash
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

Or use **VS Code Live Server**.

---

# 🐳 Docker Deployment

The portfolio can also be containerized using **Docker + Nginx**.

Example architecture:

```text
                 ┌─────────────────┐
                 │      GitHub     │
                 └────────┬────────┘
                          │
                          ▼
                 ┌─────────────────┐
                 │ Docker Build   │
                 └────────┬────────┘
                          │
                          ▼
                 ┌─────────────────┐
                 │ Nginx Container │
                 │   Static Site   │
                 └────────┬────────┘
                          │
                          ▼
                    Port 80 / 8080
                          │
                          ▼
                     🌐 Browser
```

This allows the same portfolio to be deployed as a lightweight production container.

---

# 🔄 CI/CD

The DevOps version of the project can follow this workflow:

```text
Developer
    │
    ▼
Git Push
    │
    ▼
GitHub Repository
    │
    ▼
GitHub Actions
    │
    ├── Validate
    ├── Test
    ├── Build
    │
    ▼
Docker Image
    │
    ▼
Docker Hub
    │
    ▼
Deployment
```

This demonstrates practical knowledge of:

* Git
* GitHub
* CI/CD
* Automated testing
* Docker
* Container registries
* Deployment workflows

---

# 🌐 Deployment Options

Because the website is static, it can be deployed on almost any static hosting platform.

### Recommended

| Platform         | Best For                       |
| ---------------- | ------------------------------ |
| GitHub Pages     | Simple static deployment       |
| Vercel           | Fast frontend deployment       |
| Netlify          | Easy static hosting            |
| Firebase Hosting | Google ecosystem               |
| Docker + Nginx   | DevOps portfolio demonstration |

---

# 📱 Responsive Design

The portfolio is designed to work across:

```text
📱 Mobile
   ↓
📲 Tablet
   ↓
💻 Laptop
   ↓
🖥️ Desktop
```

Responsive layouts, flexible typography, adaptive spacing, and touch-friendly interactions are used throughout the website.

---

# ♿ Accessibility

The project also considers accessibility and user preferences.

* Reduced-motion support
* Keyboard navigation for gallery
* Semantic HTML
* Readable contrast
* Responsive layouts
* Accessible interactive elements

---

# 🔐 Security Considerations

The portfolio intentionally uses a minimal dependency footprint.

```text
No backend
No database
No authentication
No unnecessary JavaScript packages
No exposed secrets
```

This keeps the attack surface small and makes the application easy to audit and deploy.

---

# 🧠 What I Learned

Building this portfolio helped me strengthen my understanding of:

* Frontend architecture
* Vanilla JavaScript
* DOM manipulation
* CSS animations
* SVG interactions
* Responsive UI
* Accessibility
* Git & GitHub
* Docker
* CI/CD
* Deployment
* UI/UX principles

---

# 📊 Project Philosophy

I wanted this portfolio to feel less like a traditional resume website and more like a **digital identity**.

The goal was simple:

```text
Engineering
     +
Security
     +
Design
     +
Creativity
     +
Leadership
     =
ASHFAQ AHMED M
```

---

# 📸 Preview

Add your portfolio screenshot here:

```markdown
![Portfolio Preview](assets/portfolio-preview.png)
```

For a stronger GitHub presentation, consider adding screenshots of:

* Hero section
* About section
* Projects section
* Gallery
* Mobile view

---

# 🔗 Connect With Me

<p align="center">

<a href="https://github.com/ashfaq-ahmed02">
<img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white"/>
</a>

<a href="https://www.linkedin.com/in/ashfaq-ahmed-m-b3a49a2a5/">
<img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white"/>
</a>

<a href="mailto:ashfaqashu689@gmail.com">
<img src="https://img.shields.io/badge/Email-EA4335?style=for-the-badge&logo=gmail&logoColor=white"/>
</a>

</p>

---

## 📬 Contact

**Ashfaq Ahmed M**

Computer Science & Engineering Student
DevOps • Network Security • Software Development • UI/UX

📧 **Email:** [ashfaqashu689@gmail.com](mailto:ashfaqashu689@gmail.com)
💻 **GitHub:** [@ashfaq-ahmed02](https://github.com/ashfaq-ahmed02)
🔗 **LinkedIn:** [Ashfaq Ahmed M](https://www.linkedin.com/in/ashfaq-ahmed-m-b3a49a2a5/)

---

## ⭐ If You Like It

If you find this project interesting, consider giving the repository a ⭐.

```text
$ git clone portfolio
$ cd portfolio
$ docker build -t ashfaq-portfolio .
$ docker run -p 8080:80 ashfaq-portfolio

> portfolio running...
> status: ONLINE ✓
```

---

<p align="center">
  Built with HTML • CSS • JavaScript • Docker • GitHub
</p>

<p align="center">
  <strong>© 2026 Ashfaq Ahmed M</strong>
</p>
