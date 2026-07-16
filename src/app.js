/* ═══════════════════════════════════════════════════════════════════════════════
   APP JS — Dashboard interactions
   ═══════════════════════════════════════════════════════════════════════════════ */

import "./app.css";

/* ── Tab Switching ── */
function initTabs() {
  const tabs = document.querySelectorAll('.dash__tab');
  const panels = document.querySelectorAll('.dash__panel');
  
  if (!tabs.length) return;
  
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      
      // Update tabs
      tabs.forEach(t => t.classList.remove('dash__tab--active'));
      tab.classList.add('dash__tab--active');
      
      // Update panels
      panels.forEach(p => {
        p.classList.remove('dash__panel--active');
        if (p.id === `panel-${target}`) {
          p.classList.add('dash__panel--active');
        }
      });
    });
  });
}


/* ── Community Vote System ── */
function initCommunityVotes() {
  const voteButtons = document.querySelectorAll('.community__vote');
  
  if (!voteButtons.length) return;
  
  voteButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.community__card');
      const allBtns = card.querySelectorAll('.community__vote');
      const voteType = btn.dataset.vote;
      
      // Check if already voted
      const isVoted = btn.classList.contains(`community__vote--${voteType}`);
      
      // Reset all buttons
      allBtns.forEach(b => {
        b.classList.remove('community__vote--agree', 'community__vote--disagree', 'community__vote--onlyif');
      });
      
      if (!isVoted) {
        // Apply vote
        btn.classList.add(`community__vote--${voteType}`);
        
        // Animate
        btn.style.transform = 'scale(0.95)';
        setTimeout(() => {
          btn.style.transform = '';
        }, 150);
        
        // Update count text
        const countEl = card.querySelector('.community__count');
        const currentCount = parseInt(countEl.textContent.match(/\d+/)[0]);
        countEl.textContent = `${currentCount + 1} votes so far`;
      }
    });
  });
}


/* ── Stat Counter Animation ── */
function initStatCounters() {
  const stats = document.querySelectorAll('.dash__stat-num');
  
  if (!stats.length) return;
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.textContent);
        let current = 0;
        const duration = 1200;
        const step = target / (duration / 16);
        
        const counter = setInterval(() => {
          current += step;
          if (current >= target) {
            current = target;
            clearInterval(counter);
          }
          el.textContent = Math.round(current);
        }, 16);
        
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  
  stats.forEach(stat => observer.observe(stat));
}


/* ── Init ── */
initTabs();
initCommunityVotes();
initStatCounters();
