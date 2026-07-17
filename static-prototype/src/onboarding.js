/* ═══════════════════════════════════════════════════════════════════════════════
   ONBOARDING JS — Multi-step flow logic
   ═══════════════════════════════════════════════════════════════════════════════ */

import "./onboarding.css";

let currentStep = 1;
const totalSteps = 3;
const selectedCategories = new Set();

const progressFill = document.getElementById('ob-progress-fill');
const progressText = document.getElementById('ob-progress-text');

function updateProgress() {
  const percent = (currentStep / totalSteps) * 100;
  progressFill.style.width = `${percent}%`;
  progressText.textContent = `Step ${currentStep} of ${totalSteps}`;
}

function goToStep(step) {
  // Hide current
  document.querySelectorAll('.onboarding__step').forEach(s => {
    s.classList.remove('onboarding__step--active');
  });
  
  // Show target
  const target = document.querySelector(`[data-step="${step}"]`);
  if (target) {
    target.classList.add('onboarding__step--active');
    currentStep = step;
    updateProgress();
  }
}

// Step 1 → 2
const next1 = document.getElementById('ob-next-1');
if (next1) {
  next1.addEventListener('click', () => goToStep(2));
}

// Step 2 ← Back
const back2 = document.getElementById('ob-back-2');
if (back2) {
  back2.addEventListener('click', () => goToStep(1));
}

// Step 2 → 3
const next2 = document.getElementById('ob-next-2');
if (next2) {
  next2.addEventListener('click', () => {
    // Persist interests (Phase 3: local profile, Phase 7: account sync)
    localStorage.setItem('tde-interests', JSON.stringify(Array.from(selectedCategories)));
    localStorage.setItem('tde-onboarded', 'true');

    // Ensure user has a clean profile session if they haven't signed in via email/social yet
    if (!localStorage.getItem('tde-session')) {
      localStorage.setItem('tde-session', JSON.stringify({
        email: 'reader@thedesiedit.com',
        name: 'Curated Reader',
        ts: Date.now()
      }));
    }

    // Build summary
    const summary = document.getElementById('ob-summary');
    const cats = Array.from(selectedCategories).join(', ');
    summary.textContent = `Based on your interests in ${cats}, your reading list is ready. The first Weekly Edit lands this Sunday.`;

    goToStep(3);
  });
}

// Category selection
const categoryChips = document.querySelectorAll('.onboarding__cat-chip');
categoryChips.forEach((chip) => {
  chip.addEventListener('click', () => {
    const cat = chip.dataset.cat;
    
    if (selectedCategories.has(cat)) {
      selectedCategories.delete(cat);
      chip.classList.remove('onboarding__cat-chip--selected');
    } else {
      selectedCategories.add(cat);
      chip.classList.add('onboarding__cat-chip--selected');
    }
    
    // Enable/disable continue button
    next2.disabled = selectedCategories.size < 2;
  });
});

// Init
updateProgress();
