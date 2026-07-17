/* ═══════════════════════════════════════════════════════════════════════════════
   PAGES JS — Interactions for /reviews, /reviews/article, /login
   ═══════════════════════════════════════════════════════════════════════════════ */

import "./pages.css";
import { getReview } from "./data/reviews.js";

/* ── Article Hydration (?slug=…) ── *
 * The archive links every card to /reviews/article?slug=<slug>.
 * This hydrates hero, meta and body from src/data/reviews.js so every
 * review resolves to its own distinct article. The default (no slug)
 * keeps the authored chai-khana article as-is.
 */
function initArticleHydration() {
  if (!document.querySelector(".article__hero")) return; // not on article page

  const slug = new URLSearchParams(window.location.search).get("slug");
  if (!slug) return;

  const r = getReview(slug);
  if (!r) return;

  // Hero + meta
  document.title = `${r.title} | The Desi Edit`;
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute("content", `${r.excerpt} VERDICT: ${r.verdictLabel.replace(/^[^\s]*\s*/, "")} ${r.stars}. Full honest review from The Desi Edit.`);

  const heroImg = document.querySelector(".article__hero-img");
  if (heroImg) {
    heroImg.style.backgroundImage = r.image ? `url('${r.image}')` : r.gradient || "var(--surface)";
    if (!r.image && r.gradient) heroImg.style.background = r.gradient;
  }

  const catBar = document.querySelector(".article__category-bar");
  if (catBar) {
    catBar.innerHTML = `
      <span class="chip">${r.categoryLabel}</span>
      <span class="verdict verdict--${r.verdict}">${r.verdictLabel}</span>`;
  }

  const title = document.querySelector(".article__title");
  if (title) title.textContent = r.title;

  const meta = document.querySelector(".article__meta");
  if (meta) {
    meta.innerHTML = `
      <div class="article__meta-author">
        <div class="article__meta-avatar">D</div>
        <div>
          <strong style="display:block; font-size: 0.875rem;">The Desk</strong>
          <span style="font-size: 0.75rem;">The Editor</span>
        </div>
      </div>
      <span>Issue № ${r.issue}</span>
      <span>${r.location}</span>
      <span>${r.readTime}</span>
      <span>2026</span>`;
  }

  // Body (default article body stays authored in HTML)
  if (r.body) {
    const body = document.querySelector(".article__body");
    if (body) {
      const blocks = r.body
        .map((b) => {
          let html = "";
          if (b.heading) html += `<h2>${b.heading}</h2>`;
          if (b.text) html += `<p>${b.text}</p>`;
          return html;
        })
        .join("");
      body.innerHTML = `
        ${blocks}
        <div class="article__verdict-box">
          <span class="verdict verdict--${r.verdict}">${r.verdictLabel}</span>
          <div class="article__stars-big">${r.stars}</div>
          <p>${r.verdictSummary}</p>
        </div>`;
    }
  }
}

/* ── Archive Filter + Search System (Phase 3) ── *
 * Category chips AND text search, combined. Honors ?q= on load
 * (so /reviews?q=chai works as a real search target), keeps the
 * URL in sync, and shows an empty state when nothing matches.
 */
function initArchiveFilters() {
  const filters = document.querySelectorAll('.filter-chip');
  const cards = [...document.querySelectorAll('.archive__card')];
  const search = document.getElementById('archive-search');
  const emptyState = document.getElementById('archive-no-results');

  if (!filters.length || !cards.length) return;

  let activeCategory = 'all';
  let query = '';

  function applyFilters() {
    let visible = 0;
    cards.forEach((card) => {
      const matchesCategory = activeCategory === 'all' || card.dataset.category === activeCategory;
      const hay = card.textContent.toLowerCase();
      const matchesQuery = !query || hay.includes(query);
      const show = matchesCategory && matchesQuery;

      if (show) {
        // Restore, then fade in via a one-frame transition
        card.style.display = '';
        requestAnimationFrame(() => {
          card.style.opacity = '1';
          card.style.transform = '';
        });
        visible++;
      } else {
        // Instant display:none — inline opacity checks race with the
        // site's reveal tween and silently un-hide cards (Phase 3 fix)
        card.style.display = 'none';
      }
    });
    if (emptyState) emptyState.hidden = visible > 0;
  }

  filters.forEach((chip) => {
    chip.addEventListener('click', () => {
      filters.forEach((f) => f.classList.remove('filter-chip--active'));
      chip.classList.add('filter-chip--active');
      activeCategory = chip.dataset.filter;
      applyFilters();
    });
  });

  if (search) {
    // ?q= → prefill and filter (makes SearchAction-style URLs real targets)
    const initial = new URLSearchParams(window.location.search).get('q');
    if (initial) {
      search.value = initial;
      query = initial.trim().toLowerCase();
    }

    search.addEventListener('input', () => {
      query = search.value.trim().toLowerCase();
      const url = new URL(window.location.href);
      if (query) url.searchParams.set('q', search.value.trim());
      else url.searchParams.delete('q');
      window.history.replaceState({}, '', url);
      applyFilters();
    });
  }

  applyFilters();
}


/* ── Article Share Rail ── */
const CHECK_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>';
const HEART_FILLED_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.2s-7.6-4.9-9.6-9.4C1 7.4 3.1 4 6.6 4c2.3 0 3.9 1.3 5.4 3.1C13.5 5.3 15.1 4 17.4 4c3.5 0 5.6 3.4 4.2 6.8-2 4.5-9.6 9.4-9.6 9.4z"/></svg>';

function initShareRail() {
  const buttons = document.querySelectorAll('.share-btn');
  if (!buttons.length) return;

  // Restore saved state from the reading room store
  const slugNow = new URLSearchParams(window.location.search).get('slug') || 'rooftop-chai-khana';
  const savedList = JSON.parse(localStorage.getItem('tde-saved') || '[]');

  buttons.forEach((btn) => {
    const originalIcon = btn.innerHTML;

    if (btn.dataset.share === 'save' && savedList.includes(slugNow)) {
      btn.classList.add('share-btn--saved');
      btn.innerHTML = HEART_FILLED_SVG;
    }

    btn.addEventListener('click', () => {
      const action = btn.dataset.share;
      const url = window.location.href;
      const title = document.title;

      switch (action) {
        case 'copy':
          navigator.clipboard?.writeText(url).then(() => {
            btn.innerHTML = CHECK_SVG;
            setTimeout(() => { btn.innerHTML = originalIcon; }, 2000);
          });
          break;

        case 'twitter':
          window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`, '_blank');
          break;

        case 'whatsapp':
          window.open(`https://wa.me/?text=${encodeURIComponent(title + ' ' + url)}`, '_blank');
          break;

        case 'save': {
          const saved = btn.classList.toggle('share-btn--saved');
          btn.innerHTML = saved ? HEART_FILLED_SVG : originalIcon;

          // Persist to the reading room (Phase 3: localStorage-backed)
          const slug = new URLSearchParams(window.location.search).get('slug') || 'rooftop-chai-khana';
          const list = JSON.parse(localStorage.getItem('tde-saved') || '[]');
          const i = list.indexOf(slug);
          if (saved && i === -1) list.push(slug);
          if (!saved && i !== -1) list.splice(i, 1);
          localStorage.setItem('tde-saved', JSON.stringify(list));
          break;
        }
      }
    });
  });
}


/* ── Login / Signup Toggle & Social Login ── */
function initAuthForm() {
  const form = document.getElementById('auth-form');
  const switchBtn = document.getElementById('switch-to-signup');
  const socialBtns = document.querySelectorAll('.auth__social-btn');
  
  if (socialBtns.length) {
    socialBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const provider = btn.textContent.trim().toLowerCase().includes('google') ? 'Google' : 'Apple';
        const email = `${provider.toLowerCase()}.user@example.com`;
        const name = `${provider} User`;
        btn.textContent = `Connecting to ${provider}…`;
        btn.disabled = true;
        setTimeout(() => {
          localStorage.setItem('tde-session', JSON.stringify({ email, name, provider, ts: Date.now() }));
          btn.style.background = 'var(--mehndi)';
          btn.style.color = '#fff';
          btn.textContent = '✓ Welcome!';
          setTimeout(() => { window.location.href = '/app'; }, 700);
        }, 800);
      });
    });
  }

  if (!form) return;
  
  let isSignup = false;
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = form.email.value.trim();
    const password = form.password.value.trim();
    
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      shakeElement(form);
      return;
    }
    
    if (password.length < 6) {
      shakeElement(form);
      return;
    }
    
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = isSignup ? 'Creating account…' : 'Signing in…';
    btn.disabled = true;

    setTimeout(() => {
      // Derive nice display name from email
      const prefix = email.split('@')[0];
      const derivedName = prefix
        .replace(/[^a-zA-Z0-9]/g, ' ')
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .map(w => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ') || 'Reader';

      localStorage.setItem('tde-session', JSON.stringify({ email, name: derivedName, ts: Date.now() }));
      btn.textContent = '✓ Welcome!';
      btn.style.background = 'var(--mehndi)';
      setTimeout(() => { window.location.href = '/app'; }, 700);
    }, 900);
  });
  
  if (switchBtn) {
    switchBtn.addEventListener('click', (e) => {
      e.preventDefault();
      isSignup = !isSignup;
      
      const heading = form.closest('.auth__form-wrap').querySelector('h1');
      const sub = form.closest('.auth__form-wrap').querySelector('.auth__sub');
      const submitBtn = form.querySelector('button[type="submit"]');
      
      if (isSignup) {
        heading.textContent = 'Create account';
        sub.textContent = 'Join 2,400+ readers. Save verdicts, vote on reviews, curate your list.';
        submitBtn.textContent = 'Create account →';
        switchBtn.textContent = 'Sign in instead';
      } else {
        heading.textContent = 'Sign in';
        sub.textContent = 'Access your reading room, saved verdicts, and weekly picks.';
        submitBtn.textContent = 'Sign in →';
        switchBtn.textContent = 'Create an account';
      }
    });
  }
}


/* ── Shake Animation Helper ── */
function shakeElement(el) {
  el.style.animation = 'none';
  el.offsetHeight; // trigger reflow
  el.style.animation = 'shake 0.5s ease-in-out';
  
  if (!document.getElementById('shake-keyframes')) {
    const style = document.createElement('style');
    style.id = 'shake-keyframes';
    style.textContent = `
      @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-8px); }
        20%, 40%, 60%, 80% { transform: translateX(8px); }
      }
    `;
    document.head.appendChild(style);
  }
}





/* ── Tip Line (mailto transport — honest, no fake endpoint) ── */
function initTipLine() {
  const form = document.getElementById('tip-form');
  const msg = document.getElementById('tip-msg');
  if (!form || !msg) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.name.value.trim() || 'Anonymous';
    const category = form.category.value;
    const subject = form.subject.value.trim();
    const details = form.details.value.trim();

    if (!category || !subject || !details) {
      msg.textContent = "Fill in the category, the thing, and the why — the desk needs all three.";
      msg.style.color = 'var(--accent-2)';
      shakeElement(form);
      return;
    }

    const body = [
      `Tip from: ${name}`,
      `Category: ${category}`,
      `What to review: ${subject}`,
      '',
      'Why it deserves a verdict:',
      details,
    ].join('\n');

    const mailto = `mailto:hello@thedesiedit.com?subject=${encodeURIComponent(`[Tip] ${category}: ${subject}`)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;

    msg.textContent = 'Opening your email app — shukriya for the tip.';
    msg.style.color = 'var(--mehndi)';
  });
}

/* ── Init ── */
initArticleHydration();
initArchiveFilters();
initShareRail();
initAuthForm();
initTipLine();
