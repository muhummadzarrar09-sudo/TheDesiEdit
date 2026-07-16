/* ═══════════════════════════════════════════════════════════════════════════════
   PAGES JS — Interactions for /reviews, /reviews/article, /login
   ═══════════════════════════════════════════════════════════════════════════════ */

import "./pages.css";

/* ── Archive Filter System ── */
function initArchiveFilters() {
  const filters = document.querySelectorAll('.filter-chip');
  const cards = document.querySelectorAll('.archive__card');
  
  if (!filters.length) return;
  
  filters.forEach((chip) => {
    chip.addEventListener('click', () => {
      // Update active state
      filters.forEach((f) => f.classList.remove('filter-chip--active'));
      chip.classList.add('filter-chip--active');
      
      const filter = chip.dataset.filter;
      
      cards.forEach((card) => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.style.display = '';
          card.style.opacity = '1';
          card.style.transform = '';
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            if (card.style.opacity === '0') {
              card.style.display = 'none';
            }
          }, 300);
        }
      });
    });
  });
}


/* ── Article Share Rail ── */
function initShareRail() {
  const buttons = document.querySelectorAll('.share-btn');
  if (!buttons.length) return;
  
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.share;
      const url = window.location.href;
      const title = document.title;
      
      switch (action) {
        case 'copy':
          navigator.clipboard?.writeText(url).then(() => {
            btn.textContent = '✓';
            setTimeout(() => { btn.textContent = '🔗'; }, 2000);
          });
          break;
          
        case 'twitter':
          window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`, '_blank');
          break;
          
        case 'whatsapp':
          window.open(`https://wa.me/?text=${encodeURIComponent(title + ' ' + url)}`, '_blank');
          break;
          
        case 'save':
          btn.textContent = btn.textContent === '♡' ? '♥' : '♡';
          btn.style.color = btn.textContent === '♥' ? 'var(--accent)' : '';
          break;
      }
    });
  });
}


/* ── Login / Signup Toggle ── */
function initAuthForm() {
  const form = document.getElementById('auth-form');
  const switchBtn = document.getElementById('switch-to-signup');
  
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
    
    // Simulate success
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = isSignup ? 'Creating account…' : 'Signing in…';
    btn.disabled = true;
    
    setTimeout(() => {
      btn.textContent = '✓ Welcome!';
      btn.style.background = 'var(--mehndi)';
    }, 1500);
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


/* ── Article Reading Progress (dedicated bar) ── */
function initArticleProgress() {
  const article = document.querySelector('.article__body');
  if (!article) return;
  
  const progressBar = document.getElementById('progress-bar');
  if (!progressBar) return;
  
  window.addEventListener('scroll', () => {
    const rect = article.getBoundingClientRect();
    const articleTop = rect.top + window.scrollY;
    const articleHeight = rect.height;
    const viewportHeight = window.innerHeight;
    
    const scrolled = window.scrollY - articleTop + viewportHeight * 0.3;
    const progress = Math.max(0, Math.min(1, scrolled / articleHeight));
    
    progressBar.style.transform = `scaleX(${progress})`;
  });
}


/* ── Init ── */
initArchiveFilters();
initShareRail();
initAuthForm();
initArticleProgress();
