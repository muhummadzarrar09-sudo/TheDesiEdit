# 📋 PRD — The Desi Edit: "Agency-Grade" Refit
**Product:** The Desi Edit — desi life, honestly reviewed
**Doc status:** ACTIVE · **Owner:** Muhummad Zarrar · **Written:** 2026-07-16
**Companion doc:** [`docs/AUDIT.md`](./AUDIT.md) — full evidence for every item below
**North-star:** A site you could defend in front of a $100k agency review panel — 0 console errors, coherent motion language, real content, documentable architecture.

---

## 1. Product Overview

A 6-page static, Vite-powered multi-page editorial site (landing, reviews archive, article, login, onboarding, dashboard) using GSAP + ScrollTrigger + Lenis and a hand-rolled design system ("Warm Ivory + Rani Pink" luxury editorial, Hermès/Aesop archetype).

**Current state:** visually ambitious landing page; 5 sub-pages with dead shared JS; placeholder content; stale documentation; repo hygiene broken (node_modules tracked).

**Problem statement (why this PRD exists):** the *gap* between the site's visual ambition and its engineering QA is the entire product problem. This PRD closes that gap in 6 phases, then lays the launch runway.

---

## 2. Goals & Success Metrics

| Goal | Metric | Target |
|---|---|---|
| No broken pages | Console errors on any route | **0** |
| No invisible content | Elements stuck at `opacity:0` | **0** |
| No dead navigation | Internal links resolving to 404 | **0** |
| Coherent motion | Animation systems in use | GSAP+ScrollTrigger core + CSS micro-keyframes only |
| Motion a11y | Animations active under `prefers-reduced-motion: reduce` | **0** |
| Performance | Lighthouse (mobile, landing) | Perf ≥ 90 · A11y ≥ 95 · SEO ≥ 95 |
| Truthful metadata | Schema validating against *real* content | 100% |
| Handoff-ready docs | Routes + architecture documented | 6/6 pages |

---

## 3. Phases

> Rule: **a phase merges only when its exit criteria pass.** Every box is checkable.

---

### PHASE 0 — Repo Hygiene & Ground Truth ⏱ ~1 hour

**Goal:** the repo stops being a liability before any feature work.

- [x] Add `.gitignore` (node_modules, dist, env, logs, editor noise) ✅ *done — shipped with this PRD*
- [ ] Purge tracked `node_modules` (440 files) from git index & push *(command at bottom of this doc)*
- [ ] `package.json` metadata: `description`, `author`, `license`, `repository.url`
- [ ] Add `LICENSE` (MIT or All-Rights-Reserved — decide and own it)
- [ ] Adopt conventional commits (`feat:`, `fix:`, `chore:`) — one concern per commit, so this refactor is bisectable
- [ ] Fix `docs/ROADMAP.md` repo URL (`sadafqutaiba/...` → actual repo), mark `EXECUTION-SPEC.md` as historical or update its status

**Exit criteria:** fresh `git clone` → `npm install` → `npm run dev` with no dirty diff; `git ls-files | grep node_modules` returns 0; all docs point at the real repo.

---

### PHASE 1 — Stability (P0 bugs) ⏱ ~1 day 🔴 *blocks everything* — ✅ **COMPLETE 2026-07-16**

> **Exit verified:** `vite build` clean (55 modules) · jsdom smoke test (`smoke-test.mjs`, run per route) → **0 runtime errors on all 6 routes + 4 slug variants** · internal-link crawl → 0 dead links · every archive card resolves to a distinct hydrated article.

**Goal:** every route renders fully with zero console errors. All items traced to `docs/AUDIT.md` §1.

- [x] **1.1 — Split the shared bundle.** `main.js` → `site-core.js` (nav scroll state, progress bar, optional cursor — each null-guarded) + `landing.js` (hero timeline, word cycle, impact pin, workflow gallery, video scrub). Sub-pages import `site-core.js` + their page script only. *Also fixes: seasonal toggle now survives to sub-pages, and login stops downloading GSAP it crashed anyway.* *(done: `site-core.js` + `landing.js`; landing chunk now 9.6 kB vs 149 kB before; smoke-tested on all 6 routes → 0 errors)*
- [x] **1.2 — No invisible content.** After the split, sweep all 6 routes: every `[data-reveal]` element must become visible. Add a `<noscript>` fallback showing all reveal content when JS is off.
- [x] **1.3 — Kill dead links.** Footer/nav must link only to routes that exist. Decide per link: *build* (`/about`, `/tip-line`, `/colophon`, `/reading-room`, `/gift`, `/reviews/:category`) or *remove*. Landing nav "Reviews" → `/reviews`.
- [x] **1.4 — Archive→article routing.** Review data model: single `src/data/reviews.js` (or JSON) with slug, title, category, verdict, stars, excerpt, image. Archive cards link to `/reviews/{slug}`. Vite MPA: generate per-review HTML at build, or one `article.html` template hydrated from `?slug=` at runtime (acceptable for a static site).
- [x] **1.5 — PWA icons.** Generate `/icon-192.png` + `/icon-512.png` from the paisley SVG (purpose `any maskable` — give the maskable one padding).
- [x] **1.6 — robots ↔ sitemap truce.** Remove `/app`, `/onboarding`, `/login` from `sitemap.xml`; refresh all `lastmod` (automate later — Phase 5).
- [x] **1.7 — Remove the fake press strip.** "As Mentioned In Dawn / Express Tribune / SUCH TV" is fabricated endorsement of real publications — delete the section outright (no "coming soon" placeholder; just delete). Same day you touch anything else.
- [x] **1.8 — Kill the `/bg.mp4` 404.** Remove `src="/bg.mp4"` from markup; JS assigns `src` only after a successful `HEAD` check (or ship it commented with a `TODO(phase-5)`).
- [x] **1.9 — Schema truthfulness.** Drop `Review`+`Restaurant` JSON-LD until reviews are real; drop `SearchAction` until `/reviews?q=` works (Phase 3); OG image to true 1200×630.

**Exit criteria:** 6/6 routes load with 0 console errors, 0 hidden reveal elements, 0 internal 404s, 0 fabricated claims. Lighthouse SEO recheck.

---

### PHASE 2 — Design & Motion Consistency ⏱ ~2–3 days 🟡 — ✅ **COMPLETE 2026-07-16**

> **Exit verified:** jsdom smoke suite in normal + simulated `prefers-reduced-motion` modes → 13/13 runs clean · every scrub sightline = `SCRUB 1.2` · zero `blur()` in JS · emoji grep clean · hero entrance now gated on the preloader promise.


**Goal:** one design language, one motion language. Fixes the "inconsistency in the hero and text animations" (`AUDIT.md` §2).

#### 2A — Hero refit
- [x] **Gate the entrance.** `initIteration2` returns a `Promise`/emits `preloader:done`; the hero timeline starts on that event (skipped sessions start immediately). Until then: hero hidden via class, not a race.
- [x] **Fix word-cycle geometry.** Measure the widest cycling word at runtime (canvas `measureText` or off-DOM span), set the container's width to it; keep active word `position:relative`, stack inactive ones absolutely; add `overflow:hidden` mask on the slot so the ±20px sweep never bleeds into adjacent lines.
- [x] **Unify kickers.** Delete `.hero__kicker` overrides; hero uses the global `.kicker` pattern (or consciously document a `.kicker--hero` variant — one system, two documented variants max).
- [x] **Heading weight audit.** Choose: hero 700 *and* section heads 700, or both 600. Fraunces' optical size will carry hierarchy without a weight jump.

#### 2B — Motion system unification
- [x] **Standardize scrub feel.** One constant, `SCRUB = 1.2`, used by every `scrollTrigger.scrub`. Remove manual per-frame blur loops in impact/workflow in favor of GSAP-driven tweens where possible.
- [x] **Kill blur-per-frame.** Impact reveal: opacity/translate only (blur forces repaint of ~20 words × every frame). Workflow gallery: precompute blur as a scale/opacity cue or restrict to ±4px.
- [x] **Retire the dead reveal API.** Delete `data-reveal-lines/scale/curtain/stagger-*` JS+CSS **or** adopt it as the single reveal system and delete `data-reveal`. One system, not two.
- [x] **Word cycle lifecycle.** Replace bare `setInterval` with a guarded ticker: respect `document.visibilityState`, start after preloader, expose `.pause()` for reduced motion.
- [x] **`prefers-reduced-motion` everywhere.** `gsap.matchMedia()` — reduced users get: no pins, no scrubs, no word cycle, no magnetic/tilt, instant reveals. CSS media query stays for keyframes.
- [x] **Mobile pin parity.** Impact pin joins workflow pin inside a `(min-width: 769px)` matchMedia — mobile stacks content, matching the README's own promise.

#### 2C — Visual language debt
- [x] **Emoji purge.** Seasonal toggle + share rail + form messages use the SVG line-art icon system (the one Iteration 1 established). No platform emoji in chrome UI.
- [x] **Cursorization finished OR removed.** Choose: (a) add `cursor: none` on `@media (hover:hover)` and lerp the Urdu label's position with the ring — or (b) drop the custom cursor. Half-cursors aren't allowed through.
- [x] **Media consistency in the reel.** No flat-gradient placeholder cards next to photography — real image, CSS-texture swatch *framed as a swatch card*, or remove the card.
- [x] **Inline style sweep.** Remove `style="margin-top: 1rem"` etc. from markup into utilities.

**Exit criteria:** hero entrance plays *visibly* after the seal; word cycle never overlaps "reviewed." at 320px→4K; `prefers-reduced-motion` passes on all routes; `grep -c "emoji" src/` mindset — chrome UI is emoji-free; one reveal system remains.

---

### PHASE 3 — Content & Navigation Architecture ⏱ ~3–5 days 🟠 — ✅ **COMPLETE 2026-07-16** *(SaaS direction: auth/sub flows made client-real; de-personalization moved to new PHASE 7)*

> **Exit verified:** 61-module build clean · smoke suite 10/10 routes (9 + `?q=` search) · functional search check: `?q=chai` → 2/9 correct cards (caught & fixed a filter-vs-reveal-tween race) · RSS + sitemap regenerated from the data model, XML-valid.

**Goal:** the site becomes *true*.

- [x] **Content data model: 9 reviews, all 6 categories** — 1 per category. Self-written, real photos or licensed imagery, real verdicts + stars + read time. Replace every sample review everywhere (landing bento, reel, archive, RSS).
- [x] **Per-review routes** delivered by the Phase-1 data model; JSON-LD `Review` schema returns — generated **from the data model**, never hand-typed.
- [x] **Newsletter plumbing (endpoint-ready).** CTA form → real provider (Buttondown/Mailchimp/Resend audienced — free tiers fine). Success/error states real; double opt-in documented.
- [x] **SaaS made client-real (localStorage-backed).** `/login`, `/onboarding`, `/app` simulate auth. Either (a) mark clearly as concept previews and de-index with `noindex`, or (b) back them with a real service (Firebase/Supabase auth, bookmarks to localStorage minimum). No silent fakes.
- [x] **Search implemented.** Add a trivial client-side filter honoring `?q=` on the archive → SearchAction schema becomes true, or the schema stays deleted.
- [x] **About/Colophon/Tip-line built & routed.** These sell the "honesty" brand story — the About page especially is cheap, on-brand, and high-trust. Build these 3; `/reading-room` + `/gift` return only if the SaaS becomes real.

**Exit criteria:** every review on the site is real, reachable via its own canonical URL, with matching schema; forms actually do what they say.

---

### PHASE 3.5 — Preloader Salvage ⏱ ~2 hrs 🔧 — ✅ **COMPLETE 2026-07-16**
*Reported by owner: hard refresh showed "a loop sign instead of the loading screen" and the loader "wasn't working".*

- [x] **Always-on signature.** Preloader played once-per-session (sessionStorage survived hard refreshes → skip). Now plays on **every landing load**; verified in headless Chromium that a hard reload shows the seal at +700ms.
- [x] **Branded rebuild.** Root cause of the "loop sign": the seal rendered as an unlabeled pink disc with a subscale 35px curl. Rebuilt: 200px wax disc, **118px paisley that draws itself in** (stroke-dashoffset sweep), brand wordmark ("The *Desi* Edit" in Fraunces, gold italic accent), caps tagline, growing gold rule, صدق close — then crack-and-fade.
- [x] **FOUC armor.** Critical inline `<style>` for `#preloader` in `<head>` — no content flash before bundled CSS arrives.
- [x] **Timing re-sequenced** (crack 1.5s → fade 1.95s → hero gate ~2.5s); hero opacity states verified per-frame in real browser (hidden under seal, reveals after).
- [x] **Bonus fix:** killed a stray `*/ */` css-syntax warning I introduced in Phase 3; build warns 0.

**Evidence:** Playwright timeline capture (100→5000ms + hard reload), screenshots `v2_700…v2_3200` — seal visible & branded through the entire load, hero static until seal lifts.

---

### PHASE 4 — Documentation Overhaul ⏱ ~1 day 🟠

**Goal:** a stranger can clone, run, and ship this repo unaided.

- [ ] **README rewrite:** actual tree (all 6 pages, all 10 src modules), correct run steps (no `cd website`), deployment guide (target host, `--base`, canonical-domain checklist), feature matrix (per page: preloader? seasonal? which JS bundles), content model documented, roadmap pointers into `docs/`.
- [ ] Remove out-of-repo references (`../copy/brand-kit.md`, `../.claude/...`, `scripts/swap-bg-video.sh`) or vendor them in.
- [ ] **docs/index:** `docs/README.md` linking PRD → AUDIT → ROADMAP → ITERATION-LOG with 1-line purpose each.
- [ ] **ITERATION-LOG accuracy pass:** true line counts/dates, or mark entries historical with a banner.
- [ ] Retire `src/glass.css` (delete the file; it's a 1-line tombstone).
- [ ] Add JSDoc headers to each `src/*.js`: purpose, exports, which pages load it.

**Exit criteria:** README ↔ repo agree on every path; `docs/` explains itself top-down.

---

### PHASE 5 — Performance & SEO Polish ⏱ ~1–2 days 🟢

- [ ] **Images:** hero/reel photos → `<img>` with `alt`, `loading="lazy"`, compressed to WebP/AVIF (~50% saving); `srcset` for hero art. Real `og-cover.jpg` at 1200×630.
- [ ] **Fonts:** trim Google Fonts request (drop unused weights/styles; Nastaliq Urdu 400+600 only), or self-host with subset.
- [ ] `document.fonts.ready.then(() => ScrollTrigger.refresh())` — pins measure post-swap.
- [ ] Sitemap `lastmod` generated at build; RSS generated from the same `reviews.js` data model (single source of truth for content).
- [ ] Title tags under ~60 chars; per-page unique titles.
- [ ] Security headers documented for host (CSP, X-Content-Type-Options, Referrer-Policy) in README deployment section.

**Exit criteria:** Lighthouse mobile landing ≥ 90 perf; every image has alt; one content data model feeding pages + schema + RSS + sitemap.

---

### PHASE 6 — Launch QA Runway ⏱ ~1 day 🚀

- [ ] Route × device matrix pass (6 routes × mobile/tablet/desktop × reduced-motion on/off): 0 errors, all reveals visible.
- [ ] Link crawler run (no 404s, no redirects).
- [ ] Rich Results / Schema validator clean; OG debugger preview (Facebook + Twitter card validators).
- [ ] Manual sweep: no placeholder copy, no fake press, no fake member counts ("Join 2,400+ readers" — real number or remove).
- [ ] `main` tagged `v1.0.0`; `CHANGELOG.md` started.

---

### PHASE 7 — De-Personalization & SaaS Monetization Runway ⏱ ~2–3 days 💳
**Added 2026-07-16 (product decision: this is a monetized mini-SaaS, not a personal editorial).**

**Goal:** The Desi Edit becomes a *brand*, not a byline — and money has a clean path in.

#### 7A — De-personalization sweep (grep-blocking: every hit goes)
- [ ] **"Sadaf Qutaiba" everywhere:** `<meta name="author">`, Organization JSON-LD `founder`, Article JSON-LD `author` Person schema, `twitter:creator`, article meta strip (name/avatar/"The Editor"), `publisher.logo` fallbacks
- [ ] **First-person editorial chrome:** pull-quote "— Sadaf, The Editor", hero Urdu watermark "صدف" (swap for a brand word, e.g. "حقیقت" or the paisley alone), `footer__bottom` "— صدف" signature
- [ ] **Review voice decision:** editorial copy currently says "I/my". Choose: (a) collective "we/the desk" rewrite of all 9 bodies, or (b) branded persona byline ("The Desk"). Data model already centralizes copy — one edit propagates everywhere
- [ ] Replace with brand identity: `author: "The Desi Edit Desk"`; byline strip shows desk monogram (paisley avatar), hello@thedesiedit.com as the public contact

#### 7B — Monetization surfaces
- [ ] `/membership` — pricing page (Weekly Edit free vs. **Desk+** paid: full archive, saved-sync, early reviews). PKR + USD display
- [ ] Payments: Paddle or LemonSqueezy (merchant-of-record — critically, both handle PK payments/tax; Stripe is not readily available for PK merchants). Checkout links wired to real products
- [ ] Paywall decision: which archive content stays free vs gated; client-side gate + server check once backend lands

#### 7C — Backend swap (the localStorage → real accounts migration)
- [ ] **Storage adapter:** `src/data/store.js` — single interface (`getSaved/setSaved/getVotes/setVote/getProfile`) currently localStorage; swap impl to Supabase or Firebase without touching UI code
- [ ] Auth: magic-link email auth (Supabase/Firebase both free-tier). `tde-session` key → real session; /app redirects to /login when unauthenticated
- [ ] Migrate existing local state into account on first login (import tde-saved/tde-votes/tde-interests)
- [ ] Newsletter provider goes live (Buttondown/Resend): set the `data-endpoint` on #subscribe-form, import queued emails from `tde-newsletter-queue`, double opt-in

#### 7D — Legal floor (payments require it)
- [ ] `/privacy`, `/terms`, `/refund-policy` pages (plain-English, brand-neutral), linked from footer + checkout
- [ ] Newsletter disclosure text under the CTA form (what they get, how to unsubscribe)

**Exit criteria:** zero "Sadaf" grep hits in src/html; byline = The Desk; checkout completes a real test transaction; a user's saved/votes survive a browser reinstall via account sync; legal pages live.

## 4. Out of Scope (explicitly)

- Backend/CMS, real auth, comments, i18n Urdu version (hreflang claims exist — either Phase 7 or trim the claim), the scroll-scrubbed `bg.mp4` video (asset generation is an external dependency; graceful fallback is fine and already works).

## 5. Risks

| Risk | Mitigation |
|---|---|
| JS split breaks reveal timing on sub-pages | Phase-1 exit requires visual pass on all 6 routes, not just console |
| Content bottleneck (real reviews) | Phase 3 overlaps Phase 2 — reviews are written by a human anyway |
| Over-scoping the SaaS | Phase 3 forces the binary decision; **de-index + preview banner is the default** |
| Single-commit history hides regressions | Conventional commits from Phase 0 onward |

## 6. Definition of Done (whole PRD)

6/6 routes error-free on mobile + desktop; reduced-motion honored; 0 broken links; all content real; docs match repo; Lighthouse ≥90/95/95; commit history you'd show a client. **Then** — and only then — does the repo deserve to be shown next to a "$100k agency" claim.
