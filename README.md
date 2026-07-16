# The Desi Edit — scroll-driven landing page

A premium, scroll-driven motion landing page for **The Desi Edit** ("Desi life,
honestly reviewed"), built from the brand kit at `../copy/brand-kit.md` and the
project skill at `../.claude/skills/BRAND-landing/SKILL.md`.

## Stack

- [Vite](https://vitejs.dev/) — dev server & build
- Vanilla JavaScript ES modules
- [GSAP](https://gsap.com/) + ScrollTrigger — pinned sections & scroll animation
- [Lenis](https://lenis.darkroom.engineering/) — smooth scrolling
- Google Fonts: Fraunces, Lora, Inter, Noto Nastaliq Urdu

## Setup & run

Requires Node.js 18+ (LTS recommended).

```bash
cd website
npm install
npm run dev
```

Open the printed URL (default **http://localhost:5173**).

### Production build

```bash
npm run build -- --base=./
```

Preview the build over HTTP (never `file://`):

```bash
npx serve dist
```

## Structure

```txt
website/
├─ index.html          # all section markup + Google Fonts
├─ src/
│  ├─ main.js          # Lenis, ScrollTrigger, video scrub, galleries, reveals
│  ├─ style.css        # brand tokens, layout, sections, background stack
│  └─ glass.css        # glass panels & buttons (warm ivory treatment)
└─ public/
   └─ bg.mp4           # scroll-scrubbed background video (NOT present yet — see below)
```

Page sections: Hero → Impact statement (pinned word reveal) → Verdict system +
latest reviews → Honesty principles → Design & materials (parallax tiles) →
Audience gallery (pinned, one card at a time) → Review policy table →
Weekly Edit CTA → Footer (dissolve to dark).

## Background video status

The site is built around a **fixed, full-screen, scroll-scrubbed background
video** (`public/bg.mp4`). That file does not exist yet — the Higgsfield media
generation step is pending (requires a paid plan). Until it exists, the site
automatically falls back to an ambient animated background (drifting brand-color
blobs with scroll parallax). **No code changes are needed later**: when
`bg.mp4` appears, the video layer enables itself and scrubs with scroll.

To install the video once it has been generated into
`../assets/videos/BRAND-scroll-background.mp4`, re-encode it to all-keyframe
H.264 for smooth scrubbing (requires `ffmpeg`):

```bash
# from the project root
scripts/swap-bg-video.sh "assets/videos/BRAND-scroll-background.mp4"
```

Then confirm in the browser console (dev mode):

```js
window.__bgv.readyState === 4
window.__bgv.duration
```

## Dev hooks (dev mode only)

- `window.__lenis` — Lenis instance
- `window.__ST` — ScrollTrigger
- `window.__bgv` — the background `<video>` element

## Notes

- All review content is **sample placeholder copy** — replace with real reviews
  before launch.
- The newsletter form is a demo stub — connect a real email provider.
- Mobile: the video layer is disabled, the audience gallery stacks vertically,
  and heavy pins are avoided.
- No real brand names, logos, or third-party marks are used anywhere.
