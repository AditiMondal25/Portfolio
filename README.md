# Aditi — Vibe Coder Portfolio ©2026

> A one-page, zero-scroll editorial portfolio built around a kinetic 3D CSS ribbon of poster tiles, cursor-following project peeks, and subtle Studio Ghibli-inspired ambient details.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-aditi--portfolio--taupe.vercel.app-0d0d0d?style=for-the-badge&logo=vercel)](https://aditi-portfolio-taupe.vercel.app)
[![Stack](https://img.shields.io/badge/Stack-HTML%20%C2%B7%20CSS%203D%20%C2%B7%20Vanilla%20JS-ff3b1f?style=for-the-badge)](#tech-stack)
[![Dependencies](https://img.shields.io/badge/Dependencies-Zero-3fd13f?style=for-the-badge)](#tech-stack)

**[View Live Site →](https://aditi-portfolio-taupe.vercel.app)**

---

## Preview

[![Aditi 3D Ribbon Portfolio Preview](assets/portfolio-preview.png)](assets/portfolio-promo.mp4)

> **[Watch the 30s 1080p promo video →](assets/portfolio-promo.mp4)** (`1920×1080`, beat-synced with title cards & SFX)

---

## Features

- **22-Row CSS 3D Ribbon:** Pure CSS 3D cylindrical ring (`perspective: 1800px`, `backface-visibility: visible`) with depth shading—no WebGL or 3D libraries.
- **9 Graphic Poster Styles:** Mixes *Type Stack*, *Flame Bars*, *Sticker Pattern*, *Event Poster*, *Brand Block*, *Serif Card*, *Big Number*, *Ticket*, and *Skill Tags* across 14 builds (`01 Zenwood`–`14 Flip calendar`) plus About, Stats, Process, Skills, and Contact tiles.
- **Kinetic Physics & Drag:** Enters at `160°/s` and eases to a calm `7°/s` loop; drag or swipe anywhere to spin with throw inertia, or use `ArrowUp` / `ArrowDown` keys.
- **Cursor-Following Hover Pop-up:** Uses per-frame `document.elementsFromPoint()` hit-testing so moving tiles under a stationary pointer trigger a springy 300px preview card.
- **Live `NOW PASSING` Index:** Editorial 3-column frame with a real-time counter and project title synced to the front-most ribbon row.
- **Native `<dialog>` Modals:** Accessible Work index, About sheet, and touch/keyboard tile detail dialogs with backdrop/Escape close and focus restoration.
- **Studio Ghibli Ambient Layer:** Lightweight, non-interactive (`pointer-events: none`) inline SVG soot-sprites, drifting ginkgo/camphor leaves, and sunlit dust motes layered behind the ribbon.
- **Responsive & Accessible:** Dedicated phone layout (`<= 768px`) with `touch-action: none` swipe support and full `@media (prefers-reduced-motion: reduce)` compliance.

---

## Tech Stack

- **Markup & Logic:** Vanilla HTML5, CSS3 (3D Transforms & Grid), Vanilla JavaScript (`index.html`, `styles.css`, `script.js`)
- **Typography:**
  - [Clash Display](https://www.fontshare.com/fonts/clash-display) (500–700) — headings, counters, poster display type
  - [Cabinet Grotesk](https://www.fontshare.com/fonts/cabinet-grotesk) (400–900) — body copy and UI labels
  - [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif) (Italic) — editorial accents
- **Hosting:** [Vercel](https://aditi-portfolio-taupe.vercel.app)

---

## Local Preview

Clone the repository and serve it with any static HTTP server:

```bash
git clone https://github.com/AditiMondal25/Portfolio.git
cd Portfolio
python3 -m http.server 8765
```

Then open [http://localhost:8765](http://localhost:8765) in your browser.

---

## Customization Checklist

Before publishing your own version:

- [ ] **Contact email:** Update `const EMAIL = 'hello@aditi.example';` in [`script.js`](script.js).
- [ ] **Project URLs:** Replace the `#...` placeholder `url` values in `PROJECTS` inside [`script.js`](script.js).
- [ ] **Logo:** Drop your own `logo.png` into the project root (the inline bubbly SVG wordmark renders automatically as a fallback if `logo.png` is absent).
- [ ] **Stats & bio:** Adjust the `50` / `30` stats and bio copy in [`index.html`](index.html) and [`script.js`](script.js) as needed.

---

## Credits

- Curated by **ui.aditi**
- Workspace skills included under [`.agents/skills/`](.agents/skills/) (`hallmark`, `infinitetalk`)
