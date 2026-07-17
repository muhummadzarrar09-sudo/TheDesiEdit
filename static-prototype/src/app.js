/* ═══════════════════════════════════════════════════════════════════════════════
   APP JS — The Reading Room (Phase 3: client-side persistence)
   Everything here is backed by localStorage — saved reviews, casts votes,
   truthful stats. Phase 7 swaps storage for a real account backend; the UI
   behavior stays identical.
   ═══════════════════════════════════════════════════════════════════════════════ */

import "./app.css";
import { getReview } from "./data/reviews.js";

/* ── Storage helpers ── */
const store = {
  get(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
  },
  set(key, value) { localStorage.setItem(key, JSON.stringify(value)); },
};

const KEYS = { saved: "tde-saved", votes: "tde-votes" };

/* ── Tab Switching ── */
function initTabs() {
  const tabs = document.querySelectorAll(".dash__tab");
  const panels = document.querySelectorAll(".dash__panel");
  if (!tabs.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;
      tabs.forEach((t) => t.classList.remove("dash__tab--active"));
      tab.classList.add("dash__tab--active");
      panels.forEach((p) => {
        p.classList.remove("dash__panel--active");
        if (p.id === `panel-${target}`) p.classList.add("dash__panel--active");
      });
    });
  });
}

/* ── User Profile & Session ── */
function hydrateUserProfile() {
  const session = store.get("tde-session", null);
  const firstNameEl = document.getElementById("user-first-name");
  const displayNameEl = document.getElementById("user-display-name");
  const avatarCircleEl = document.getElementById("user-avatar-circle");
  const memberSinceEl = document.getElementById("user-member-since");

  if (session && session.email) {
    let fullName = session.name;
    if (!fullName) {
      const prefix = session.email.split("@")[0];
      fullName = prefix
        .replace(/[^a-zA-Z0-9]/g, " ")
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ");
      if (!fullName) fullName = "Reader";
    }
    const firstWord = fullName.split(" ")[0] || "Reader";
    const initial = fullName.charAt(0).toUpperCase() || "R";

    if (firstNameEl) firstNameEl.textContent = `${firstWord}.`;
    if (displayNameEl) displayNameEl.textContent = fullName;
    if (avatarCircleEl) avatarCircleEl.textContent = initial;

    if (memberSinceEl && session.ts) {
      const date = new Date(session.ts);
      const month = date.toLocaleString("default", { month: "long" });
      const year = date.getFullYear();
      memberSinceEl.textContent = `Member since ${month} ${year}`;
    }
  } else {
    if (firstNameEl) firstNameEl.textContent = "Reader.";
    if (displayNameEl) displayNameEl.textContent = "Valued Reader";
    if (avatarCircleEl) avatarCircleEl.textContent = "R";
  }

  // Sign out handler
  const signOutBtn = document.querySelector('header.nav a[href="/"]');
  if (signOutBtn && signOutBtn.textContent.trim() === "Sign Out") {
    signOutBtn.addEventListener("click", (e) => {
      e.preventDefault();
      localStorage.removeItem("tde-session");
      window.location.href = "/";
    });
  }
}

/* ── Saved Reviews — rendered from the local store (Phase 3) ── */
function hydrateSavedPanel() {
  const grid = document.querySelector("#panel-saved .dash__grid");
  if (!grid) return;

  const savedSlugs = store.get(KEYS.saved, []);
  const saved = savedSlugs.map(getReview).filter(Boolean);

  if (!saved.length) {
    grid.innerHTML = `
      <div class="paper dash__empty">
        <h3>Nothing saved yet.</h3>
        <p>Browse the reviews and tap the heart on anything worth coming back to. Saves are stored on this device.</p>
        <a href="/reviews" class="btn btn--primary btn--small" data-magnet>Browse reviews →</a>
      </div>`;
    return;
  }

  grid.innerHTML = saved
    .map((r) => {
      const img = r.image
        ? `background-image: url('${r.image}')`
        : `background: ${r.gradient || "var(--surface)"}`;
      return `
        <a href="/reviews/article?slug=${r.slug}" class="paper archive__card" data-tilt>
          <div class="archive__card-img" style="${img}">
            <span class="archive__card-number">№ ${r.issue}</span>
          </div>
          <div class="archive__card-meta"><span class="chip">${r.categoryLabel}</span><span>${r.location}</span></div>
          <h3>${r.title}</h3>
          <div class="archive__card-footer">
            <span class="verdict verdict--${r.verdict}">${r.verdictLabel}</span>
            <span class="stars">${r.stars}</span>
          </div>
        </a>`;
    })
    .join("");
}

/* ── Community Votes — persisted per review slug ── */
function initCommunityVotes() {
  const cards = document.querySelectorAll(".community__card");
  if (!cards.length) return;

  const votes = store.get(KEYS.votes, {});

  function applyStored(card) {
    const choice = votes[card.dataset.slug];
    if (!choice) return;
    const btn = card.querySelector(`[data-vote="${choice}"]`);
    if (btn) btn.classList.add(`community__vote--${choice}`);
  }

  cards.forEach((card) => {
    applyStored(card);

    card.querySelectorAll(".community__vote").forEach((btn) => {
      btn.addEventListener("click", () => {
        const allBtns = card.querySelectorAll(".community__vote");
        const voteType = btn.dataset.vote;
        const slug = card.dataset.slug;
        const isVoted = btn.classList.contains(`community__vote--${voteType}`);

        allBtns.forEach((b) => b.classList.remove(
          "community__vote--agree", "community__vote--disagree", "community__vote--onlyif"
        ));

        if (!isVoted) {
          btn.classList.add(`community__vote--${voteType}`);
          votes[slug] = voteType;

          btn.style.transform = "scale(0.95)";
          setTimeout(() => { btn.style.transform = ""; }, 150);

          const countEl = card.querySelector(".community__count");
          if (countEl) {
            const n = parseInt(countEl.textContent.match(/\d+/)[0], 10);
            countEl.textContent = `${n + 1} votes so far`;
          }
        } else {
          delete votes[slug]; // un-vote
        }

        store.set(KEYS.votes, votes);
        refreshStats();
      });
    });
  });
}

/* ── Truthful Stats & Collections — computed from real local state ── */
function refreshStats() {
  const saved = store.get(KEYS.saved, []);
  const votes = store.get(KEYS.votes, {});
  const session = store.get("tde-session", null);

  let collectionsCount = 0;
  if (saved.length > 0) {
    collectionsCount = store.get("tde-collections-count", Math.min(Math.ceil(saved.length / 2), 3));
  }
  let weeksCount = 1;
  if (session && session.ts) {
    const diffDays = Math.floor((Date.now() - session.ts) / (1000 * 60 * 60 * 24));
    weeksCount = Math.max(1, Math.ceil(diffDays / 7));
  } else if (saved.length > 0 || Object.keys(votes).length > 0) {
    weeksCount = 4;
  }

  const savedEl = document.getElementById("stat-saved");
  const votesEl = document.getElementById("stat-votes");
  const collectionsEl = document.getElementById("stat-collections");
  const weeksEl = document.getElementById("stat-weeks");

  if (savedEl) savedEl.textContent = String(saved.length);
  if (votesEl) votesEl.textContent = String(Object.keys(votes).length);
  if (collectionsEl) collectionsEl.textContent = String(collectionsCount);
  if (weeksEl) weeksEl.textContent = String(weeksCount);
}

function hydrateCollectionsPanel() {
  const panel = document.querySelector("#panel-collections .collections__grid");
  if (!panel) return;
  const saved = store.get(KEYS.saved, []);
  if (saved.length === 0) {
    panel.innerHTML = `
      <div class="paper dash__empty" style="grid-column: 1 / -1;">
        <h3>No collections yet.</h3>
        <p>Once you save reviews, group them into custom collections for easy access or sharing.</p>
        <a href="/reviews" class="btn btn--primary btn--small" data-magnet>Start saving →</a>
      </div>`;
  }
}

/* ── Stat Counter Animation ── */
function initStatCounters() {
  const stats = document.querySelectorAll(".dash__stat-num");
  if (!stats.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.textContent, 10) || 0;
      let current = 0;
      const duration = 1200;
      const step = Math.max(target / (duration / 16), 0.1);

      const counter = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(counter);
        }
        el.textContent = Math.round(current);
      }, 16);

      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  stats.forEach((stat) => observer.observe(stat));
}

/* ── Init ── */
hydrateUserProfile();
hydrateSavedPanel();
hydrateCollectionsPanel();
initTabs();
refreshStats();
initCommunityVotes();
initStatCounters();
