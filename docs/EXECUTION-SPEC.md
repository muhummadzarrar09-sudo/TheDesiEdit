# EXECUTION SPEC — The Desi Edit Luxury Rebrand

**Status:** ITERATION 1 IN PROGRESS
**Current repo state:** Original code (nothing from roadmap built yet)
**Target:** $100k luxury editorial agency aesthetic

---

## CRITICAL DESIGN SPECIFICATIONS (LOCKED)

### Brand Archetype: Luxury Editorial
- **Reference brands:** Hermès, Aesop, Diptyque, Kinfolk, Cereal
- **Motion philosophy:** Bold & Cinematic (full-page reveals, magnetic cursor, kinetic type)
- **Visual language:** Material textures, whisper-quiet elegance, dramatic typography

### Color System (Enhanced)
```css
/* Base palette */
--bg: #FBF6EE;              /* Warm Ivory */
--surface: #F3E9D7;         /* Chai Cream */
--ink: #1F1814;             /* Kohl (warm near-black, NOT pure black) */
--text: #2A211C;            /* Kohl text */
--muted: #6B5D52;           /* Cardamom */

/* Accent palette */
--accent: #C2255C;          /* Rani Pink */
--accent-deep: #9B1B4A;     /* Deep Rani */
--accent-2: #E8A33D;        /* Marigold */
--mehndi: #4A6741;          /* Mehndi Green */

/* Category tints */
--cat-food: #E8A33D;        /* Marigold */
--cat-fashion: #C2255C;     /* Rani */
--cat-beauty: #D4557F;      /* Rose */
--cat-home: #4A6741;        /* Mehndi */
--cat-weddings: #D4AF37;    /* Gold */
--cat-finds: #4A5899;       /* Indigo */
```

### Surface System (3-Tier)
1. **`.paper`** — Solid cream, kohl hairline border, paper texture (DEFAULT for cards)
2. **`.ink`** — Solid kohl (#1F1814), cream text (for inverted hero moments, pull-quotes)
3. **`.glass`** — Reserved for nav (scrolled state) and future overlays ONLY

### Typography Scale (Dramatic)
- **Display:** `clamp(3.2rem, 8vw, 7rem)` — Hero headlines
- **H1:** `clamp(2.4rem, 5vw, 4rem)`
- **H2:** `clamp(1.9rem, 4.4vw, 3rem)`
- **H3:** `clamp(1.3rem, 2.2vw, 1.8rem)`
- **Body:** `clamp(1rem, 1.4vw, 1.15rem)`
- **Small/UI:** `0.875rem`
- **Micro:** `0.75rem`

### Motion Choreography (Bold & Cinematic)

#### Custom Cursor (Kohl-Nib)
- Small filled dot (4px) + lagging ring (40px)
- Ring expands to 60px on hover
- Urdu labels appear: "پڑھو" (read) for text, "کرو" (do) for CTAs
- Ring becomes dashed over text links
- Ring fills with rani on CTA hovers
- Disabled on touch/mobile

#### Magnetic Buttons
- `[data-magnet]` attribute
- CTAs pull toward cursor within 100px radius
- Spring return (elastic easing)
- 20% max displacement

#### Card Tilt
- `[data-tilt]` attribute
- 3D perspective (1000px)
- Max rotation: ±8deg X/Y
- Lift 4px + shadow bloom on hover
- Elastic return on leave

#### Page Load Sequence (Iteration 2)
- Wax-seal / invitation stamp intro (~1.8s)
- Seal cracks open, content reveals
- Session-only (localStorage flag)

#### Scroll-Driven Moments
1. **Hero entrance:** Staggered timeline (kicker → title → word cycle → subtitle → CTAs → art cards)
2. **Impact (sachhi baat):** Pinned section, blur-word reveal (existing, enhanced)
3. **Workflow gallery:** Pinned, one-card-at-a-time, active card inverts to ink
4. **Nav state change:** Transparent → floating cream pill at 80px scroll
5. **Reading progress:** Thin rani→marigold gradient bar at top

### New Sections (To Build)

1. **Marquee Ticker** — Infinite horizontal scroll of desi phrases below hero
2. **Pull-Quote Break** — Full-bleed kohl band with giant quote mark
3. **Press Strip** — "As mentioned in" with publication names
4. **Hierarchical Verdicts** — Worth It as hero ink-card, Skip/OnlyIf as secondary
5. **Asymmetric Reviews Bento** — 2-col grid, one large dark hero review
6. **Manifesto** — Renamed from "Specs", hairline-rule editorial list

### Imagery Strategy (Mixed)
- **Hero:** Tilted card stack (3 cards, CSS placeholders now, AI photos in Iteration 2)
- **Reviews:** Cover gradients now, photo slots ready
- **Materials:** Rich CSS textures (brass, block-print weave, marigold petals, paper)
- **Background:** Ambient blobs + grain overlay + vignette

### Sound Design (Iteration 2)
- Web Audio API
- Typewriter clicks on intro
- Paper rustle on scroll
- Pen scratch on CTA click
- Tabla bols as easter eggs
- Mute toggle in nav

---

## EXECUTION ORDER

### Phase 1: Design System Foundation
1. ✅ Create new CSS variables (colors, surfaces, shadows, spacing)
2. ✅ Build surface system (.paper, .ink, .glass)
3. ✅ Button system (.btn variants)
4. ✅ Typography scale
5. ✅ Grain/noise overlay
6. ✅ Custom scrollbar, selection, focus states

### Phase 2: Structural Rebuild
1. Hero section (kinetic word, art cards, Urdu watermark)
2. Marquee ticker
3. Impact section (enhanced)
4. Hierarchical verdicts
5. Asymmetric reviews bento
6. Pull-quote break (new)
7. Principles (newspaper grid)
8. Materials (enhanced textures)
9. Press strip (new)
10. Workflow gallery (enhanced)
11. Manifesto (new)
12. CTA band (full-bleed rani)
13. Footer (4-column, colophon)

### Phase 3: Motion & Interactions
1. Custom cursor system
2. Magnetic buttons
3. Card tilt
4. Hero entrance timeline
5. Kinetic word cycle
6. Nav scroll state
7. Reading progress bar
8. Section reveals (staggered)
9. Marquee animation
10. Workflow gallery logic
11. Form validation

### Phase 4: Polish & Details
1. SVG icons (replace all emoji)
2. Favicon update
3. Meta tags (OG, Twitter)
4. Accessibility (focus-visible, aria labels)
5. Mobile responsive adjustments
6. Performance optimization

---

## FILE STRUCTURE

```
The-Desi-Edit/
├── docs/
│   ├── ROADMAP.md (this file)
│   └── EXECUTION-SPEC.md
├── src/
│   ├── style.css (design system + sections)
│   ├── glass.css (reserved for nav/overlays only)
│   └── main.js (all interactions)
├── index.html (rebuilt structure)
└── package.json
```

---

## CURRENT PROGRESS

**Status:** Starting Phase 1 — Design System Foundation
**Next action:** Build new CSS design system from scratch
