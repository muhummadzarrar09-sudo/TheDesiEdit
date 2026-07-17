# BUILD LOG — The Desi Edit (Rebrand → $100k Agency / Luxury Editorial)

**Repo:** `https://github.com/muhummadzarrar09-sudo/TheDesiEdit`
**Stack:** Vite + GSAP + ScrollTrigger + Lenis + vanilla HTML/CSS/JS
**Direction locked via Q&A:**

- Imagery: AI-generated stylized editorial photos (Iteration 2 swap-in)
- Cursor: Kohl-pen / nib cursor with ring + Urdu label + magnetic buttons
- Intro: Wax-seal / invitation-stamp cinematic intro (~1.8s)
- CTA: "Complimentary" luxury framing — "Free" demoted to micro-line
- Tone: Refined editorial — Kinfolk × South-Asian print × cinematic
- Sound: Editorial ASMR pack (typewriter, paper, pen, tablas, chai ambient)
- Product: Full micro-SaaS scaffold — `/`, `/reviews`, `/about`, `/login`, `/onboarding`, `/app`

**Brand archetype:** Luxury Brand (Hermès, Aesop, Diptyque)
**Motion intensity:** Bold & Cinematic
**Imagery approach:** Mixed — AI hero + CSS textures + photo slots

---

## ITERATION 1 — Foundation Overhaul (TARGET)

**Stats**
- HTML: 580 lines (was 249) — full structural rebuild
- CSS: 1,574 lines (was 523+75) — new design system from scratch
- JS: 444 lines (was 220) — cursor, magnetic, tilt, word cycle, nav state, progress
- Build: clean, 31 kB HTML / 34 kB CSS / 145 kB JS (54 kB gzipped JS)

### Design System

- **Multi-tier surface language** — uniform glass is retired. Three surfaces now:
  - `.paper` — solid cream card, kohl hairline, subtle repeating-paper texture (DEFAULT)
  - `.ink` — solid kohl (near-black), cream type (for inverted bands)
  - `.glass` — kept but reserved for ONE featured moment per section (currently unused on landing, kept for overlay/nav)
- **Multi-tier shadows** (xs / sm / md / lg / xl / glow-rani) instead of one big blur everywhere
- **Multi-tier buttons** (`.btn`, `.btn--primary`, `.btn--ghost`, `.btn--cream`, `.btn--small`) with arrow-nudge on hover
- **Category color system** baked into CSS vars (food/marigold, fashion/rani, beauty/rose, home/mehndi, weddings/gold, finds/indigo)
- **Seasonal palette architecture** in place (CSS custom properties, swappable)
- **Kicker with rule-line**, marker-highlight inline links (yellow-sweep on hover), signature Urdu sigils, chapter ghost numerals

### Layout & Sections

- **Hero:** larger type (clamp 3.2–7rem), kinetic rotating word slot ("honestly / bought / worn / eaten / lived"), decorative tilted card stack off-right (3 cards in rani/marigold/cream — placeholders for AI photos), huge Urdu watermark ("صدف"), meta line with reader count, replaced generic mouse-outline scroll cue with "Scroll" + animated rani line
- **Marquee ticker** — infinite horizontal scroll of desi phrases (doodh patti • lawn season • shaadi season • mehndi raat • bazaar finds…) directly below hero, pause-on-hover, duplicated track for seamless loop
- **Impact (sachhi baat):** retained pinned blur-word reveal but upgraded with horizontal rules flanking the Urdu label, a cite line ("The Reviewer's Oath"), and a giant "02" ghost numeral watermark; improved blur/opacity curve
- **Verdict system:** hierarchical redesign — "Worth It" is now a full hero ink-card (dark, 1.6fr column, rotated stamp "WORTH IT" in corner), "Skip It" and "Only If…" are secondary paper cards, 3× more copy
- **Reviews showcase:** asymmetric bento (2-col grid) — one large dark hero review (cover gradient + issue number + full body copy) flanked by two smaller paper cards; all with new meta strips (location · read time · stars)
- **Pull-quote break** (NEW): full-bleed kohl band between Principles and Materials with giant guillemet quote mark, italic Fraunces pull text, gold cite line
- **Principles/features:** 2×2 grid with thin rule lines between cells (like a newspaper spec sheet), Roman numeral markers (i–iv), custom line-art SVG icons (no emoji), hover paper fill
- **Materials:** 4-tile grid (kept) with improved swatches (brass gradient is richer, block-print gets woven cross-hatch texture, marigold gets petal highlights), paper cards with subtle paper texture, parallax per tile
- **Press strip** (NEW): "As mentioned in" — centered editorial list of publication names with ✦ separators, low opacity that lifts on hover (placeholders for now)
- **Workflow (For You):** retained one-card-at-a-time pinned gallery but added: active card inverts to kohl (highlight state), counter showing 01/06, rail track with fill bar + filled dots, custom SVG icons replacing all emoji, larger cards
- **Specs/Manifesto:** renamed from "Specs & standards" to "Manifesto", converted from glass table to a hairline-rule list (editorial, like a terms/manifesto sheet), with 3-column layout (label / value / accent numeral), subtle indent-on-hover
- **CTA (Sunday Edit):** converted from floating glass box to full-bleed rani-wine gradient sign-off section with marigold accents, giant Urdu decorative words ("اتوار" / "شکریہ"), cream input + cream CTA button, paper-texture noise inside
- **Footer:** 4-column layout (brand + Read + Desk + Membership), massive "Made with chai. Written with honesty." sign-off with gold italic "honesty.", Urdu signature, colophon line ("Set in Fraunces & Lora… Season: Summer / Garmi"), fake/spec links for future routes (/reviews categories, Reading Room, Sign in, Colophon, Tip line, Gift membership, etc.) — sitemap-ready

### Motion & Interactions

- **Custom kohl-nib cursor:** small filled dot + lagging ring that expands on hover, Urdu label ("پڑھو" = read, "کرو" = do) appears next to CTA hovers, ring is dashed over text, rani-filled over CTAs; disabled on touch/mobile
- **Magnetic buttons** (`[data-magnet]`): CTAs pull toward cursor with spring return
- **Card tilt** (`[data-tilt]`): cards tilt toward cursor with 3D perspective, lift 4px, bloom shadow — elastic return on leave
- **Hero entrance** — longer, staggered timeline with art cards rotating in at different angles
- **Hero art parallax** — the three decorative cards rotate/drift at different rates as you scroll
- **Kinetic word cycle** — "honestly/bought/worn/eaten/lived" rotates with GSAP every ~3 seconds
- **Nav scroll state** — past 80px the nav compacts into a floating cream pill (centered, rounded, backdrop-blur, shadow), logo and paisley shrink. Uses `margin: 0 auto` (not transform, so Lenis isn't fighting it)
- **Reading progress bar** — thin rani→marigold gradient at top, fills with scroll
- **Ambient blobs** rotate slightly (not just translate) for more organic feel
- **Section reveals** differentiated per section: standard `[data-reveal]` for blocks, staggered for grid children, fades for the pullquote band
- **Marquee** — seamless duplicated loop, pause on hover
- **Workflow gallery** — active card turns ink/dark, counter updates, dot rail fills
- **Form** — validation with side-shake feedback
- **Anchor links** all route through Lenis with longer duration (1.4s)

### Visual Details

- **SVG grain/noise overlay** (`feTurbulence`) fixed at 5% opacity, multiply blend — paper feel
- **Vignette** — soft darken at edges for cinematic feel
- **Replaced all emoji icons** with hand-crafted line-art SVGs (nib/checkmark/eye/book/globe/home/ring/teacup/spool) in the same stroke weight as the paisley logo, all using `currentColor`
- **Paisley favicon updated** to dark bg with marigold (matches ink aesthetic)
- **Custom scrollbar** styled to match paper theme
- **Text selection** is rani with cream text
- **Focus-visible** has rani outline
- **Theme meta color** set to Warm Ivory

### Sitemap Scaffolding (in nav/footer links for Iteration 2 routing)

- `/` (landing — built now)
- `#reviews` → `/reviews` (archive, Iteration 2)
- `/reviews/[slug]` (article template, Iteration 2)
- Category hubs: Food & Chai, Fashion & Lawn, Beauty, Home & Bazaar, Weddings, Finds
- `/about` ("About the Editor"), `/colophon`, `/tip-line` (contact)
- `/login` + `/signup` (Iteration 2)
- `/onboarding` flow (pick categories → get curated first list)
- `/app` dashboard shell ("The Reading Room") — saved, voting, archive
- `/saved` (library), `/vote`, `/gift`

### Retired / Removed

- Glass-morphism on every card (replaced with mixed surfaces)
- Emoji icons (replaced with custom SVGs)
- "Key feature № 1/2" SaaS-y framing (replaced with editorial chapter numbers 03/04)
- "Free" as the headline of the CTA (now a micro "Complimentary" note)
- Uniform 3-col / 4-col grid rhythm (now asymmetric bento + hairline grids)
- Generic mouse-outline scroll cue
- Generic `translateY(-2px)` hover (replaced with tilt + magnetic + shadow bloom)

---

## ITERATION 2 (next up)

- Wax-seal / stamp preloader intro (~1.8s, session-only)
- Sound design via Web Audio API — editorial ASMR pack
- Sound: typewriter clicks + paper rustle on intro, pen scratch on CTA click, paper fold on anchor scrolls, random tabla bols as easter eggs, optional chai-ambient toggle
- Mute toggle wiring (button exists in nav, logic placeholder)
- Multi-page routing via Vite HTML entry points
- `/reviews` archive page (category filtering, grid of review cards)
- `/reviews/[slug]` article template — sticky share rail, reading progress bar, footnotes, big pull-quotes, category-tinted header
- `/login` + `/signup` pages (editorial-styled auth, not modal)
- `/onboarding` flow (pick categories → get curated first list)
- `/app` dashboard shell ("The Reading Room") — saved, voting, archive
- AI-generated editorial photo placeholders swapped into hero cards + review covers
- Horizontal reviews reel (replacing or augmenting static bento)
- Category-tinted sections (accent washes based on active category)
- More sophisticated reveal choreography

---

## ITERATION 3 (polish + platform)

- Community verdicts (user ratings/chips below official verdict)
- Threads/comments per review
- Personalization engine
- User lists/collections ("My top 5 chai khanas")
- Real auth + DB integration
- SEO/OG/social card generator
- Performance pass (image optimization, code-split routes)
- Seasonal mode toggle (Eid / Monsoon / Shaadi palette swap)
- RSS/Substack-style delivery infrastructure
- CMS/editor backend for publishing reviews

---

## Design decisions & rationale

**Why "ink" (kohl) as the featured dark?** Pure black (#000) feels digital/SaaS. Kohl (`#1F1814`) is a warm-tinted near-black — feels like fountain-pen ink on cream paper, which fits the reviewer/notebook brand soul.

**Why retire uniform glass?** Glass on everything means nothing is glass. Now glass is reserved for nav (when scrolled), future preloader, and future article-cover overlays. Everywhere else, paper.

**Why a rotating kinetic word?** The existing hero was strong typography but static. The word cycle adds life without adding imagery, and the words (bought/worn/eaten/lived) reinforce the real-experience promise.

**Why the tilted card stack instead of a photo?** Iteration 1 is designed to look complete even with pure CSS shapes — the 3 off-hero cards will accept AI-generated photo swatches in Iteration 2 (same containers, drop-in background-image). No rebuild needed.

**Why the colophon?** Every premium editorial site (Pentagram, Apartamento, Kinfolk, Cereal) has one. It signals craft confidence — "we thought about the paper this is printed on."

**Why the rani CTA band instead of a card?** A floating glass subscribe box at the end is SaaS template language. A full-bleed saturated sign-off is cinema language (end credits, final frame, curtain). The whole page builds to it.

**Why 07 sections + pull quote?** Odd numbers feel editorial. Even numbers feel like landing pages. The pull-quote break isn't "a section" — it's a breath, a beat change, a reason to slow down.
