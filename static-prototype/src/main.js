import "./style.css";
import "./iteration2.css";
import "./seasonal.css";
import { initIteration2 } from "./iteration2.js";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

/* ══════════════════════════════════════════════════════════
   THE DESI EDIT — Luxury Editorial Interactions
   Archetype: Luxury (Hermès/Aesop) + Bold Cinematic Motion
   ══════════════════════════════════════════════════════════ */

/* ── Lenis Smooth Scroll ── */
const lenis = new Lenis({ lerp: 0.11, smoothWheel: true });
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

/* ── Background Video (if bg.mp4 exists) ── */
const bgVideo = document.getElementById("bgv");
const ambient = document.getElementById("bg-ambient");
let videoReady = false;
let lastVideoT = -1;

bgVideo.addEventListener("loadedmetadata", () => {
  if (!bgVideo.duration || !isFinite(bgVideo.duration)) return;
  const isTouch = matchMedia("(hover: none), (max-width: 768px)").matches;
  if (isTouch) return;
  videoReady = true;
  bgVideo.style.display = "block";
  ambient.style.opacity = "0.35";
});

bgVideo.addEventListener("error", () => {
  videoReady = false;
});

function scrubVideo() {
  if (!videoReady) return;
  const progress = lenis.limit > 0 ? lenis.scroll / lenis.limit : 0;
  const t = progress * (bgVideo.duration - 0.05);
  if (Math.abs(t - lastVideoT) > 0.008) {
    bgVideo.currentTime = t;
    lastVideoT = t;
  }
}

lenis.on("scroll", scrubVideo);

/* ── Ambient Blobs (scroll-driven drift + rotation) ── */
gsap.to(".amb-blob--rani", {
  yPercent: 26, xPercent: -10, rotation: 15,
  ease: "none",
  scrollTrigger: { trigger: "#page", start: "top top", end: "bottom bottom", scrub: 1.2 },
});

gsap.to(".amb-blob--marigold", {
  yPercent: -30, xPercent: 14, rotation: -12,
  ease: "none",
  scrollTrigger: { trigger: "#page", start: "top top", end: "bottom bottom", scrub: 1.6 },
});

gsap.to(".amb-blob--mehndi", {
  yPercent: -18, rotation: 8,
  ease: "none",
  scrollTrigger: { trigger: "#page", start: "top top", end: "bottom bottom", scrub: 2 },
});


/* ── Iteration 2: Preloader + Sound + Enhanced Reveals ── */
initIteration2(lenis);

/* ── Iteration 5: Seasonal Mode Toggle ── */
import("./seasonal.js");

/* ── Custom Cursor System ── */
const isTouch = matchMedia("(hover: none), (max-width: 768px)").matches;

if (!isTouch) {
  const cursorDot = document.getElementById("cursor-dot");
  const cursorRing = document.getElementById("cursor-ring");
  const cursorLabel = document.getElementById("cursor-label");
  
  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;
  
  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    gsap.to(cursorDot, {
      x: mouseX,
      y: mouseY,
      duration: 0.15,
      ease: "power2.out"
    });
  });
  
  // Lagging ring with spring
  gsap.ticker.add(() => {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    
    cursorRing.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
  });
  
  // Hover states
  const hoverTargets = "a, button, [data-tilt], input";
  
  document.addEventListener("mouseover", (e) => {
    const target = e.target.closest(hoverTargets);
    if (!target) return;
    
    cursorRing.classList.add("cursor-ring--hover");
    
    if (target.matches(".btn, [data-magnet]")) {
      cursorRing.classList.add("cursor-ring--cta");
      cursorLabel.textContent = "کرو";
      cursorLabel.classList.add("cursor-label--visible");
      cursorLabel.style.left = `${mouseX + 30}px`;
      cursorLabel.style.top = `${mouseY - 10}px`;
    } else if (target.matches("a:not(.btn)")) {
      cursorRing.classList.add("cursor-ring--text");
      cursorLabel.textContent = "پڑھو";
      cursorLabel.classList.add("cursor-label--visible");
      cursorLabel.style.left = `${mouseX + 30}px`;
      cursorLabel.style.top = `${mouseY - 10}px`;
    }
  });
  
  document.addEventListener("mouseout", (e) => {
    const target = e.target.closest(hoverTargets);
    if (!target) return;
    
    cursorRing.classList.remove("cursor-ring--hover", "cursor-ring--cta", "cursor-ring--text");
    cursorLabel.classList.remove("cursor-label--visible");
  });
}

/* ── Magnetic Buttons ── */
document.querySelectorAll("[data-magnet]").forEach((btn) => {
  const magnetStrength = 20;
  
  btn.addEventListener("mousemove", (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    const distance = Math.sqrt(x * x + y * y);
    const maxDistance = 100;
    
    if (distance < maxDistance) {
      const pull = (1 - distance / maxDistance) * magnetStrength;
      const pullX = (x / distance) * pull;
      const pullY = (y / distance) * pull;
      
      gsap.to(btn, {
        x: pullX,
        y: pullY,
        duration: 0.3,
        ease: "power2.out"
      });
    }
  });
  
  btn.addEventListener("mouseleave", () => {
    gsap.to(btn, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: "elastic.out(1, 0.5)"
    });
  });
});

/* ── Card Tilt (3D Perspective) ── */
document.querySelectorAll("[data-tilt]").forEach((card) => {
  const maxTilt = 8;
  
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -maxTilt;
    const rotateY = ((x - centerX) / centerX) * maxTilt;
    
    gsap.to(card, {
      rotateX: rotateX,
      rotateY: rotateY,
      transformPerspective: 1000,
      y: -4,
      duration: 0.4,
      ease: "power2.out"
    });
  });
  
  card.addEventListener("mouseleave", () => {
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      y: 0,
      duration: 0.6,
      ease: "elastic.out(1, 0.5)"
    });
  });
});

/* ── Navigation Scroll State ── */
const nav = document.getElementById("nav");

lenis.on("scroll", (e) => {
  if (e.scroll > 80) {
    nav.classList.add("nav--scrolled");
  } else {
    nav.classList.remove("nav--scrolled");
  }
});

/* ── Reading Progress Bar ── */
const progressBar = document.getElementById("progress-bar");

lenis.on("scroll", (e) => {
  const progress = e.scroll / (e.limit || 1);
  progressBar.style.transform = `scaleX(${progress})`;
});

/* ── Hero Entrance Timeline ── */
gsap.timeline({ defaults: { ease: "power3.out" } })
  .from(".hero__kicker", { y: 30, opacity: 0, duration: 0.8, delay: 0.2 })
  .from(".hero__title", { y: 50, opacity: 0, duration: 1 }, "-=0.5")
  .from(".hero__sub", { y: 30, opacity: 0, duration: 0.9 }, "-=0.6")
  .from(".hero__meta", { y: 20, opacity: 0, duration: 0.8 }, "-=0.5")
  .from(".hero__ctas", { y: 25, opacity: 0, duration: 0.8 }, "-=0.5")
  .from(".hero__scrollcue", { opacity: 0, duration: 0.9 }, "-=0.3")
  .from(".hero__art-card--1", { 
    y: 100, opacity: 0, rotation: -20, duration: 1, ease: "back.out(1.7)" 
  }, "-=0.8")
  .from(".hero__art-card--2", { 
    y: 100, opacity: 0, rotation: 15, duration: 1, ease: "back.out(1.7)" 
  }, "-=0.7")
  .from(".hero__art-card--3", { 
    y: 100, opacity: 0, rotation: -10, duration: 1, ease: "back.out(1.7)" 
  }, "-=0.6");

/* ── Hero Art Parallax (scroll-driven) ── */
gsap.to(".hero__art-card--1", {
  y: -80, rotation: -12,
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "bottom top",
    scrub: 1.2
  }
});

gsap.to(".hero__art-card--2", {
  y: -50, rotation: 8,
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "bottom top",
    scrub: 1.5
  }
});

gsap.to(".hero__art-card--3", {
  y: -30, rotation: -5,
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "bottom top",
    scrub: 1.8
  }
});

/* ── Kinetic Word Cycle ── */
const wordCycle = document.getElementById("word-cycle");
if (wordCycle) {
  const words = wordCycle.querySelectorAll(".hero__word");
  let currentWord = 0;
  
  function cycleWords() {
    const current = words[currentWord];
    const next = words[(currentWord + 1) % words.length];
    
    gsap.to(current, {
      y: -20,
      opacity: 0,
      duration: 0.5,
      ease: "power2.in",
      onComplete: () => {
        current.classList.remove("hero__word--active");
      }
    });
    
    gsap.fromTo(next, 
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.5,
        ease: "power2.out",
        delay: 0.3,
        onStart: () => {
          next.classList.add("hero__word--active");
        }
      }
    );
    
    currentWord = (currentWord + 1) % words.length;
  }
  
  setInterval(cycleWords, 3000);
}

/* ── Impact: Pinned Word-by-Word Reveal ── */
function setupImpact() {
  const section = document.querySelector("#impact");
  const pin = section.querySelector(".impact__pin");
  const head = document.getElementById("impact-words");

  head.innerHTML = head.textContent
    .trim()
    .split(/\s+/)
    .map((w) => `<span class="word">${w}</span>`)
    .join(" ");
  
  const words = [...head.querySelectorAll(".word")];

  function render(p) {
    words.forEach((word, i) => {
      const start = (i / words.length) * 0.72;
      const o = gsap.utils.clamp(0, 1, (p - start) / 0.12);
      word.style.opacity = 0.12 + o * 0.88;
      word.style.filter = `blur(${(1 - o) * 8}px)`;
      word.style.transform = `translateY(${(1 - o) * 18}px)`;
    });
  }

  render(0);

  ScrollTrigger.create({
    trigger: section,
    start: "top top",
    end: () => "+=" + innerHeight * 1.7,
    pin,
    scrub: 1,
    invalidateOnRefresh: true,
    onUpdate: (self) => render(self.progress),
  });
}

setupImpact();

/* ── Workflow: Pinned Category Gallery ── */
function setupCategoryGallery() {
  const track = document.querySelector("#workflow-track");
  const slides = [...track.querySelectorAll(".workflow-card")];
  const bar = document.getElementById("workflow-bar");
  const counter = document.getElementById("workflow-counter");
  const dots = [...document.querySelectorAll(".workflow__dot")];
  const N = slides.length;

  function render(p) {
    const pos = p * (N - 1);
    const activeIndex = Math.round(pos);
    
    slides.forEach((el, i) => {
      const d = pos - i;
      const ad = Math.abs(d);
      el.style.opacity = Math.max(0, 1 - ad / 0.6);
      el.style.transform = `translate(-50%, calc(-50% + ${-d * 130}px)) scale(${1 - Math.min(ad, 1) * 0.06})`;
      el.style.filter = `blur(${Math.min(ad * 10, 14)}px)`;
      el.style.zIndex = String(100 - Math.round(ad * 10));
      el.style.pointerEvents = el.style.opacity > 0.6 ? "auto" : "none";
      
      // Active card inverts to ink
      if (i === activeIndex && ad < 0.3) {
        el.classList.add("workflow-card--active");
      } else {
        el.classList.remove("workflow-card--active");
      }
    });
    
    bar.style.width = `${p * 100}%`;
    counter.textContent = `0${activeIndex + 1} / 0${N}`;
    
    dots.forEach((dot, i) => {
      if (i <= activeIndex) {
        dot.classList.add("workflow__dot--active");
      } else {
        dot.classList.remove("workflow__dot--active");
      }
    });
  }

  render(0);

  ScrollTrigger.create({
    trigger: "#workflow",
    start: "top top",
    end: () => "+=" + Math.max(1, N - 1) * innerHeight * 0.72,
    pin: ".workflow__pin",
    scrub: 1,
    invalidateOnRefresh: true,
    onUpdate: (self) => render(self.progress),
  });
}

const isSmall = matchMedia("(max-width: 768px)").matches;
if (!isSmall) {
  setupCategoryGallery();
} else {
  // Mobile: stacked static cards
  document.querySelectorAll(".workflow-card").forEach((el) => {
    el.style.position = "relative";
    el.style.top = "auto";
    el.style.left = "auto";
    el.style.width = "100%";
    el.style.transform = "none";
    el.style.marginBottom = "1rem";
    el.style.opacity = "1";
    el.style.filter = "none";
  });
  document.querySelector(".workflow__rail").style.display = "none";
}

/* ── Materials: Subtle Parallax ── */
if (!isSmall) {
  document.querySelectorAll(".material-tile").forEach((tile) => {
    const speed = parseFloat(tile.dataset.speed || "1");
    gsap.to(tile, {
      y: (1 - speed) * 120,
      ease: "none",
      scrollTrigger: {
        trigger: "#materials",
        start: "top bottom",
        end: "bottom top",
        scrub: 1.2,
      },
    });
  });
}

/* ── Section Reveals (Staggered) ── */
document.querySelectorAll("[data-reveal]").forEach((el) => {
  gsap.to(el, {
    opacity: 1,
    y: 0,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: { trigger: el, start: "top 85%", once: true },
  });
});

document.querySelectorAll("[data-reveal-stagger]").forEach((container) => {
  const children = container.children;
  gsap.to(children, {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: "power3.out",
    stagger: 0.1,
    scrollTrigger: { trigger: container, start: "top 85%", once: true },
  });
});

/* ── Newsletter Form Validation ── */
const form = document.getElementById("subscribe-form");
const msg = document.getElementById("form-msg");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = form.email.value.trim();
  
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    msg.textContent = "Hmm — that email doesn't look right. Try again?";
    msg.style.color = "var(--accent-2)";
    
    // Shake animation
    gsap.fromTo(form, 
      { x: -10 },
      { x: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" }
    );
    return;
  }
  
  msg.textContent = "Shukriya! You're on the list for Sunday's edit. ☕";
  msg.style.color = "var(--mehndi)";
  form.reset();
  
  // Success pulse
  gsap.fromTo(msg, 
    { scale: 0.95, opacity: 0 },
    { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.7)" }
  );
});

/* ── Anchor Links through Lenis ── */
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const target = document.querySelector(a.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    lenis.scrollTo(target, { offset: 0, duration: 1.4 });
  });
});

/* ── Dev Hooks ── */
if (import.meta.env.DEV) {
  window.__lenis = lenis;
  window.__ST = ScrollTrigger;
  window.__bgv = bgVideo;
}
