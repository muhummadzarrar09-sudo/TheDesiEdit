/* ═══════════════════════════════════════════════════════════════════════════════
   SEASONAL JS — Season mode toggle
   ═══════════════════════════════════════════════════════════════════════════════ */

import "./seasonal.css";

const SEASONS = [
  { id: "garmi", label: "Garmi (Summer)", icon: "☀️", swatch: "#E8A33D" },
  { id: "shaadi", label: "Shaadi (Wedding)", icon: "💍", swatch: "#DAA520" },
  { id: "eid", label: "Eid", icon: "🌙", swatch: "#006B3C" },
  { id: "monsoon", label: "Barsaat (Monsoon)", icon: "🌧️", swatch: "#2B6CB0" },
];

function getCurrentSeason() {
  return document.body.dataset.season || localStorage.getItem("desi-edit-season") || "garmi";
}

function setSeason(seasonId) {
  document.body.dataset.season = seasonId;
  localStorage.setItem("desi-edit-season", seasonId);
  
  // Update footer colophon if it exists
  const colophon = document.querySelector(".footer__colophon");
  if (colophon) {
    const seasonLabels = {
      garmi: "Summer / Garmi ☀",
      shaadi: "Wedding / Shaadi 💍",
      eid: "Eid 🌙",
      monsoon: "Monsoon / Barsaat 🌧"
    };
    colophon.textContent = `Set in Fraunces & Lora · Season: ${seasonLabels[seasonId]}`;
  }
  
  // Update active state in dropdown
  document.querySelectorAll(".season-dropdown__item").forEach(item => {
    item.classList.toggle("season-dropdown__item--active", item.dataset.season === seasonId);
  });
  
  // Close dropdown
  const dropdown = document.querySelector(".season-dropdown");
  if (dropdown) dropdown.classList.remove("season-dropdown--open");
}

function initSeasonToggle() {
  // Find or create the toggle button
  const nav = document.querySelector(".nav__links");
  if (!nav) return;
  
  // Check if already exists
  if (document.querySelector(".season-toggle")) return;
  
  // Create toggle
  const wrapper = document.createElement("div");
  wrapper.style.position = "relative";
  
  const currentSeason = getCurrentSeason();
  const currentData = SEASONS.find(s => s.id === currentSeason) || SEASONS[0];
  
  wrapper.innerHTML = `
    <button class="season-toggle" aria-label="Change season" title="Switch seasonal palette">
      <span class="season-toggle__icon">${currentData.icon}</span>
      <span class="season-toggle__label">${currentData.label.split(" ")[0]}</span>
    </button>
    <div class="season-dropdown" role="menu">
      ${SEASONS.map(s => `
        <button class="season-dropdown__item ${s.id === currentSeason ? 'season-dropdown__item--active' : ''}" data-season="${s.id}" role="menuitem">
          <span class="season-dropdown__swatch" style="background: ${s.swatch}"></span>
          <span>${s.icon} ${s.label}</span>
        </button>
      `).join("")}
    </div>
  `;
  
  // Insert before the Subscribe button
  const subscribeBtn = nav.querySelector(".btn--primary");
  if (subscribeBtn) {
    nav.insertBefore(wrapper, subscribeBtn);
  } else {
    nav.appendChild(wrapper);
  }
  
  // Toggle dropdown
  const toggleBtn = wrapper.querySelector(".season-toggle");
  const dropdown = wrapper.querySelector(".season-dropdown");
  
  toggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    dropdown.classList.toggle("season-dropdown--open");
  });
  
  // Season selection
  wrapper.querySelectorAll(".season-dropdown__item").forEach(item => {
    item.addEventListener("click", () => {
      const seasonId = item.dataset.season;
      setSeason(seasonId);
      
      // Update toggle icon
      const data = SEASONS.find(s => s.id === seasonId);
      toggleBtn.querySelector(".season-toggle__icon").textContent = data.icon;
      toggleBtn.querySelector(".season-toggle__label").textContent = data.label.split(" ")[0];
    });
  });
  
  // Close on outside click
  document.addEventListener("click", () => {
    dropdown.classList.remove("season-dropdown--open");
  });
  
  // Apply saved season
  if (currentSeason !== "garmi") {
    setSeason(currentSeason);
  }
}

// Init
initSeasonToggle();
