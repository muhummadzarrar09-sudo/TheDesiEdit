/* ═══════════════════════════════════════════════════════════════════════════════
   ITERATION 2 — Preloader · Sound Design · Enhanced Reveals
   ═══════════════════════════════════════════════════════════════════════════════ */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/* ── Wax Seal Preloader ── */
function initPreloader() {
  const preloader = document.getElementById("preloader");
  if (!preloader) return;
  
  // Session-only: skip if already seen this session
  if (sessionStorage.getItem("desi-edit-seen-preloader")) {
    preloader.classList.add("preloader--done");
    setTimeout(() => preloader.remove(), 100);
    return;
  }
  
  // Prevent scroll during preloader
  document.body.style.overflow = "hidden";
  
  // Animation sequence
  setTimeout(() => {
    preloader.classList.add("preloader--animate");
  }, 100);
  
  // Crack open after 1.4s
  setTimeout(() => {
    preloader.classList.add("preloader--cracking");
  }, 1400);
  
  // Fade out after 1.8s
  setTimeout(() => {
    preloader.classList.add("preloader--done");
    document.body.style.overflow = "";
    sessionStorage.setItem("desi-edit-seen-preloader", "true");
    
    // Remove from DOM after transition
    setTimeout(() => preloader.remove(), 600);
  }, 1800);
}


/* ── Web Audio API Sound System ── */
class SoundSystem {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.muted = false;
    this.initialized = false;
  }
  
  init() {
    if (this.initialized) return;
    
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.initialized = true;
      this.enabled = true;
    } catch (e) {
      console.warn("Web Audio API not supported");
      this.enabled = false;
    }
  }
  
  toggle() {
    if (!this.initialized) {
      this.init();
    }
    
    this.muted = !this.muted;
    return !this.muted;
  }
  
  // Typewriter click (short noise burst)
  typewriterClick() {
    if (!this.enabled || this.muted || !this.ctx) return;
    
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();
    
    osc.type = "square";
    osc.frequency.setValueAtTime(800 + Math.random() * 400, now);
    
    filter.type = "highpass";
    filter.frequency.setValueAtTime(1000, now);
    
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.08, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start(now);
    osc.stop(now + 0.05);
  }
  
  // Paper rustle (filtered noise)
  paperRustle() {
    if (!this.enabled || this.muted || !this.ctx) return;
    
    const now = this.ctx.currentTime;
    const bufferSize = this.ctx.sampleRate * 0.3;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.5;
    }
    
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    
    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(2000, now);
    filter.Q.setValueAtTime(0.5, now);
    
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.04, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    
    noise.start(now);
    noise.stop(now + 0.3);
  }
  
  // Pen scratch (high-frequency filtered noise)
  penScratch() {
    if (!this.enabled || this.muted || !this.ctx) return;
    
    const now = this.ctx.currentTime;
    const bufferSize = this.ctx.sampleRate * 0.15;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.3;
    }
    
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    
    const filter = this.ctx.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.setValueAtTime(3000, now);
    filter.Q.setValueAtTime(2, now);
    
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.06, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    
    noise.start(now);
    noise.stop(now + 0.15);
  }
  
  // Tabla bol (low-frequency tone with envelope)
  tablaBol() {
    if (!this.enabled || this.muted || !this.ctx) return;
    
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = "sine";
    osc.frequency.setValueAtTime(120 + Math.random() * 40, now);
    osc.frequency.exponentialRampToValueAtTime(80, now + 0.1);
    
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start(now);
    osc.stop(now + 0.15);
  }
}


/* ── Sound Toggle UI ── */
function initSoundToggle(soundSystem) {
  const toggle = document.getElementById("sound-toggle");
  if (!toggle) return;
  
  toggle.addEventListener("click", () => {
    const isOn = soundSystem.toggle();
    
    if (isOn) {
      toggle.classList.add("sound-toggle--active");
      toggle.classList.remove("sound-toggle--muted");
      soundSystem.typewriterClick();
    } else {
      toggle.classList.remove("sound-toggle--active");
      toggle.classList.add("sound-toggle--muted");
    }
  });
  
  // Initialize on first interaction
  toggle.addEventListener("click", () => {
    if (!soundSystem.initialized) {
      soundSystem.init();
    }
  }, { once: true });
}


/* ── Enhanced Reveal Choreography ── */
function initEnhancedReveals() {
  // Line-by-line heading reveals
  document.querySelectorAll("[data-reveal-lines]").forEach((container) => {
    const children = container.children;
    gsap.to(children, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out",
      stagger: 0.08,
      scrollTrigger: { trigger: container, start: "top 85%", once: true },
    });
  });
  
  // Scale-up reveals
  document.querySelectorAll("[data-reveal-scale]").forEach((el) => {
    gsap.to(el, {
      opacity: 1,
      scale: 1,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 85%", once: true },
    });
  });
  
  // Curtain reveals
  document.querySelectorAll("[data-reveal-curtain]").forEach((el) => {
    gsap.to(el, {
      clipPath: "inset(0 0% 0 0)",
      duration: 1.2,
      ease: "power3.inOut",
      scrollTrigger: { trigger: el, start: "top 80%", once: true },
    });
  });
  
  // Directional staggers
  ["up", "down", "left", "right"].forEach((dir) => {
    document.querySelectorAll(`[data-reveal-stagger-${dir}]`).forEach((container) => {
      const children = container.children;
      gsap.to(children, {
        opacity: 1,
        x: 0,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: { trigger: container, start: "top 85%", once: true },
      });
    });
  });
}


/* ── Sound Triggers on Interactions ── */
function initSoundTriggers(soundSystem) {
  // Typewriter on CTA hover
  document.querySelectorAll(".btn").forEach((btn) => {
    btn.addEventListener("mouseenter", () => {
      soundSystem.typewriterClick();
    });
  });
  
  // Pen scratch on form submit
  const form = document.getElementById("subscribe-form");
  if (form) {
    form.addEventListener("submit", () => {
      soundSystem.penScratch();
    });
  }
  
  // Paper rustle on scroll (throttled)
  let lastScrollSound = 0;
  window.addEventListener("scroll", () => {
    const now = Date.now();
    if (now - lastScrollSound > 2000) {
      soundSystem.paperRustle();
      lastScrollSound = now;
    }
  });
  
  // Random tabla bols (easter egg)
  setInterval(() => {
    if (Math.random() < 0.1) {
      soundSystem.tablaBol();
    }
  }, 8000);
}


/* ── Export ── */
export function initIteration2(lenis) {
  // Preloader
  initPreloader();
  
  // Sound system
  const soundSystem = new SoundSystem();
  initSoundToggle(soundSystem);
  initSoundTriggers(soundSystem);
  
  // Enhanced reveals
  initEnhancedReveals();
}
