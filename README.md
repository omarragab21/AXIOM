# AXIOM — Creative Digital Studio Landing Page

A premium single-page landing page built with React + Vite + Framer Motion, inspired by the scroll storytelling quality of high-end creative studios.

---

## Concept

**AXIOM** is a fictional creative digital studio. The landing page conveys the brand values — precision, craft, and intentionality — through minimal design, generous white space, strong typography, and immersive scroll-driven interactions.

---

## Stack

| Tool | Role |
|---|---|
| **React 19** | Component architecture |
| **Vite 7** | Dev server & bundler |
| **Framer Motion 12** | All animations & parallax |
| **Plain CSS + CSS Modules** | Styling, design tokens |
| **Google Fonts** | Sora (display) + Inter (body) |

---

## Animation Approach

### Scroll-triggered Animations
All section animations use Framer Motion's `whileInView` with `viewport={{ once: true }}` so they trigger exactly once as sections enter the viewport.

- **Fade + slide**: `AnimatedSection` wrapper with reusable `variant` props (`fadeUp`, `fadeLeft`, `fadeRight`, `scaleIn`)
- **Stagger groups**: Features cards and process steps use `staggerChildren` on a motion container
- **Word-by-word reveal**: Hero headline uses custom `variants` with per-word stagger delay

### Parallax
Built with Framer Motion's `useScroll` + `useTransform` on a per-element `scrollYProgress` computed against each element's own scroll range (`offset: ['start end', 'end start']`). Only `translateY` is animated, keeping all parallax GPU-composited.

Different layers on the Hero and Showcase sections move at different speeds:
- `speed={0.15}` — slow background blobs
- `speed={-0.2}` — the hero visual (moves opposite direction for depth)
- `speed={0.25}`, `0.5`, `0.1}` — Showcase section background circles + grid

### Counter Animation
The `useCountUp` hook uses `IntersectionObserver` + `requestAnimationFrame` with a cubic ease-out to animate numbers from 0 to target once the stat card enters view.

---

## Project Structure

```
src/
  components/
    AnimatedSection.jsx   # Scroll-trigger wrapper
    ParallaxLayer.jsx     # Parallax wrapper (Framer Motion)
    Button.jsx            # Premium CTA button
    Navbar.jsx            # Sticky, scroll-aware nav
  sections/
    Hero.jsx              # Word reveal + blobs + parallax
    Features.jsx          # 4-card stagger grid
    Showcase.jsx          # Browser mockup + layered parallax
    Process.jsx           # 4-step alternating timeline
    Stats.jsx             # Animated counters
    FinalCTA.jsx          # Spring ring animations + CTA
    Footer.jsx            # Minimal footer
  hooks/
    useCountUp.js         # Viewport-triggered number counter
  data/
    content.js            # Static data
  App.jsx
  main.jsx
  index.css               # Design system tokens
```

---

## Setup & Run

```bash
# Clone / enter directory
cd scroll_animation

# Install dependencies (already done)
npm install

# Start dev server
npm run dev
```

Open **http://localhost:5173** and scroll slowly to experience all animations.

---

## Design Tokens

| Token | Value |
|---|---|
| Background | `#07070f` |
| Surface | `#0d0d1a` |
| Accent | `#a78bfa` |
| Accent Dark | `#7c3aed` |
| Display Font | Sora |
| Body Font | Inter |

---

## Performance Notes

- All animations use only `transform` and `opacity` — no layout-triggering properties
- `willChange` is implicitly handled by Framer Motion's GPU compositing
- Parallax uses element-scoped `scrollYProgress` — no global scroll listeners per component
- `whileInView` with `once: true` prevents re-triggering
- All scroll event listeners are `{ passive: true }`
