# Parth Sharma — Developer Portfolio

Personal developer portfolio for **Parth Sharma**, a backend-focused full-stack developer pursuing **B.Tech in Computer Science & Engineering** at **JIIT Noida** (lateral entry, 2025–2028) and **Rank 1** graduate in Diploma CSE from **AMU Aligarh** (2025).

Built with a dark-navy HUD command-center aesthetic featuring crimson, gold, and electric-blue accents, full mobile responsiveness, keyboard accessibility, and interactive architecture demos.

---

## Highlights & Interactive Features

- **Home & Portrait Card** — Responsive hero section with Parth's portrait inside an animated HUD frame, core stats, and direct CTAs for Missions, Resume, System Lab, and Contact.
- **Interactive Architecture Lab (`#lab`)** — Hands-on conceptual visualizations of the engineering behind Parth's work:
  - **UPI Offline Mesh Simulator:** Simulated offline packet envelope (`RSA-2048 OAEP` + `AES-256-GCM` + `SHA-256` hash) and a **3-bridge concurrent delivery race** demonstrating atomic duplicate-settlement rejection (`1` settled, `2` rejected).
  - **Repo Grade Rubric & Fallback Explorer:** Interactive sliders for the 6 scoring factors (`Stars`, `Forks`, `Recency`, `License`, `Description`, `Activity`) computing a live **A–F** grade, plus a **GraphQL → REST Events Fallback** toggle.
  - **Spring Boot Layered Trace:** Interactive walkthrough of the `Controller → Service → Repository → MySQL + Indexes` architecture from the HCL Infosystems internship.
- **`Ctrl+K` / `⌘K` Command Palette** — Instant keyboard-navigable search to jump to any section, open project dossiers, preview/print the resume, filter missions by skill, copy email/phone, or launch external links.
- **Mission Dossiers** — 3D pointer-tilting project cards with keyboard-accessible detail modals (`Escape` to close, focus restoration) and links to live demos and source code:
  - **[UPI Offline Mesh](https://github.com/parth7830/upi-offline-mesh-simulator)** ([Live Demo](https://upi-offline-mesh-2ioo.onrender.com/))
  - **[GitHub Profile Analyzer](https://github.com/parth7830/github-profile-analyzer)** ([Live Demo](https://github-profile-analyzer-l5fd.onrender.com/))
- **Interactive Power Grid (Skills)** — Clickable skill nodes (no percentage bars) that highlight matching missions and field training.
- **ATS-Clean Printable Resume Dossier** — Built-in resume view with `@media print` styling for clean one-click **Print / Save PDF**.
- **Single-File Content Management** — All portfolio copy, links, experience, missions, skills, education, and achievements live in `src/data/portfolio.js` for effortless editing.

---

## Tech Stack

- **Framework:** React 19 + Vite
- **Styling:** Tailwind CSS v4
- **Motion:** Framer Motion (with `reducedMotion="user"` support)
- **Icons:** Lucide React
- **Deployment:** Vercel (`vercel.json` included)

---

## Project Structure

```text
├── public/
│   ├── favicon.svg
│   └── profile.png
├── src/
│   ├── data/
│   │   └── portfolio.js          # Single source of truth for all content
│   ├── components/
│   │   ├── Navbar.jsx            # Sticky nav, scroll progress, ⌘K trigger
│   │   ├── Hero.jsx              # Home & interactive portrait card
│   │   ├── About.jsx             # Origin Story
│   │   ├── Experience.jsx        # Field Training (HCL Infosystems)
│   │   ├── Missions.jsx          # 3D-tilting project cards
│   │   ├── MissionModal.jsx      # Accessible project dossier panel
│   │   ├── EngineeringLab.jsx    # Interactive system architecture demos
│   │   ├── PowerGrid.jsx         # Clickable skill nodes cross-filter
│   │   ├── Education.jsx         # JIIT Noida & AMU Aligarh
│   │   ├── Achievements.jsx      # Hall of Honour & cert verification
│   │   ├── Contact.jsx           # Email/phone copy & social links
│   │   ├── CommandPalette.jsx    # Ctrl+K / ⌘K quick navigation
│   │   ├── ResumeModal.jsx       # Printable ATS-friendly resume view
│   │   └── HudShell.jsx          # Shared HUD brackets & section headers
│   ├── utils/accents.js
│   ├── index.css
│   └── App.jsx
└── vercel.json
```

---

## Local Development

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev

# Lint
npm run lint

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Deploying to Vercel

1. Import this repository (`parth7830/PortFolio_Parth`) on [Vercel](https://vercel.com/new).
2. Vercel auto-detects **Vite** (`npm run build`, output directory `dist/`).
3. Deploy — `vercel.json` handles SPA rewrites automatically.

> **Tip:** To enable a direct PDF download button inside the Resume modal, place your PDF at `public/resume.pdf` and set `resumePdfUrl: '/resume.pdf'` in `src/data/portfolio.js`.

---

## Connect

- **Email:** [parth.sharma.cse@gmail.com](mailto:parth.sharma.cse@gmail.com)
- **GitHub:** [github.com/parth7830](https://github.com/parth7830)
- **LinkedIn:** [linkedin.com/in/parth-sharma-170189343](https://www.linkedin.com/in/parth-sharma-170189343/)
- **HackerRank Certificate:** [Software Engineer Intern](https://www.hackerrank.com/certificates/148ce5a8380a)
