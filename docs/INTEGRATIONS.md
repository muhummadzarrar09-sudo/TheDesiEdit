# Integrations Quick Reference

Swaps wired during Phase 3 — everything has an honest local fallback.

## Newsletter (`#subscribe-form`, landing CTA)
- **Go live:** set `data-endpoint="..."` on the form in `index.html` (your own `/api/subscribe`, or a Buttondown form action URL). JS POSTs `{ email }` as JSON.
- **Fallback:** signups queue in `localStorage["tde-newsletter-queue"]` — export them when the provider connects.
- Handles: success, 422 (duplicate/bounced), offline.

## Local state keys (localStorage)
| Key | Written by | Purpose |
|---|---|---|
| `tde-saved` | article share-rail heart → `/app` saved panel | saved review slugs |
| `tde-votes` | `/app` community votes | `{ slug: "agree" \| "disagree" \| "onlyif" }` |
| `tde-interests` | `/onboarding` step 2 | chosen categories |
| `tde-session` | `/login` | `{ email, ts }` demo session |
| `tde-newsletter-queue` | newsletter fallback | captured emails |
| `desi-edit-season` | seasonal toggle | palette choice (Phase 2) |
| `desi-edit-seen-preloader` | preloader | session-only seal (sessionStorage) |

**Phase 7:** all reads/writes route through `src/data/store.js` (to be created) → swap localStorage for Supabase/Firebase without touching UI code.

## Auth
Current: `/login` stores a local session → redirects to `/app`.
Phase 7: replace `initAuthForm` success block with magic-link auth; keep the same button states + redirect.

## Tip line
`/tip-line` builds a `mailto:hello@thedesiedit.com` with prefilled subject/body. No endpoint needed. (Optionally replace with Resend later.)

## Payments (Phase 7)
Paddle or LemonSqueezy (merchant-of-record; PK-friendly). Do not build Stripe-first — Stripe isn't readily available to PK merchants.
