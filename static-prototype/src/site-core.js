/* ═══════════════════════════════════════════════════════════════════════════════
   SITE CORE — shared by ALL pages (landing + sub-pages)
   Loaded on every route. Every DOM lookup is null-guarded: a page may ship
   any subset of these elements and nothing crashes.
   Contains: base styles, Lenis + ScrollTrigger wiring, ambient background,
   nav scroll state, reading progress, anchor links, section reveals,
   custom cursor, magnetic buttons, card tilt, seasonal mode.
   ═══════════════════════════════════════════════════════════════════════════════ */

import "./style.css";
import "./iteration2.css";
import "./seasonal.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

/* Phase 2: ONE scrub constant across the whole motion system */
const SCRUB = 1.2;
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ── Lenis Smooth Scroll + ScrollTrigger handshake ── */
const lenis = new Lenis({ lerp: 0.11, smoothWheel: true });
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

/* ── Ambient Background Blobs (scroll drift) — skip for reduced motion ── */
if (!REDUCED && document.querySelector(".amb-blob")) {
  const blobCfg = [
    [".amb-blob--rani", { yPercent: 26, xPercent: -10, rotation: 15 }],
    [".amb-blob--marigold", { yPercent: -30, xPercent: 14, rotation: -12 }],
    [".amb-blob--mehndi", { yPercent: -18, rotation: 8 }],
  ];
  blobCfg.forEach(([sel, vars]) => {
    const el = document.querySelector(sel);
    if (!el) return;
    gsap.to(el, {
      ...vars,
      ease: "none",
      scrollTrigger: {
        trigger: document.getElementById("page") || document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: SCRUB,
      },
    });
  });
}

/* ── Navigation Scroll State ── */
const nav = document.getElementById("nav");
if (nav) {
  lenis.on("scroll", (e) => {
    nav.classList.toggle("nav--scrolled", e.scroll > 80);
  });
}

/* ── Reading Progress Bar ── */
const progressBar = document.getElementById("progress-bar");
if (progressBar) {
  lenis.on("scroll", (e) => {
    progressBar.style.transform = `scaleX(${e.scroll / (e.limit || 1)})`;
  });
}

/* ── Section Reveals (Staggered) — safe on every page ── */
const isSmall = matchMedia("(max-width: 768px)").matches;

document.querySelectorAll("[data-reveal]").forEach((el) => {
  if (REDUCED) {
    gsap.set(el, { opacity: 1, y: 0 }); // instant — CSS also forces visible
    return;
  }
  gsap.to(el, {
    opacity: 1,
    y: 0,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: { trigger: el, start: "top 85%", once: true },
  });
});

document.querySelectorAll("[data-reveal-stagger]").forEach((container) => {
  if (REDUCED) {
    gsap.set(container.children, { opacity: 1, y: 0 });
    return;
  }
  gsap.to(container.children, {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: "power3.out",
    stagger: 0.1,
    scrollTrigger: { trigger: container, start: "top 85%", once: true },
  });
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

/* ── Custom Cursor System (desktop + pages that ship the cursor DOM) ── */
const isTouch = matchMedia("(hover: none), (max-width: 768px)").matches;
const cursorDot = document.getElementById("cursor-dot");
const cursorRing = document.getElementById("cursor-ring");
const cursorLabel = document.getElementById("cursor-label");

if (!isTouch && !REDUCED && cursorDot && cursorRing && cursorLabel) {
  // Native cursor goes away wherever the kohl cursor runs (CSS handles it)
  document.documentElement.classList.add("has-custom-cursor");

  let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    gsap.to(cursorDot, { x: mouseX, y: mouseY, duration: 0.15, ease: "power2.out" });
  });

  // Ring + label share one spring — the label follows smoothly (Phase 2)
  gsap.ticker.add(() => {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    cursorRing.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
    cursorLabel.style.left = `${ringX + 30}px`;
    cursorLabel.style.top = `${ringY - 10}px`;
  });

  const hoverTargets = "a, button, [data-tilt], input";

  document.addEventListener("mouseover", (e) => {
    const target = e.target.closest(hoverTargets);
    if (!target) return;
    cursorRing.classList.add("cursor-ring--hover");
    if (target.matches(".btn, [data-magnet]")) {
      cursorRing.classList.add("cursor-ring--cta");
      cursorLabel.textContent = "کرو";
      cursorLabel.classList.add("cursor-label--visible");
    } else if (target.matches("a:not(.btn)")) {
      cursorRing.classList.add("cursor-ring--text");
      cursorLabel.textContent = "پڑھو";
      cursorLabel.classList.add("cursor-label--visible");
    }
  });

  document.addEventListener("mouseout", (e) => {
    if (!e.target.closest(hoverTargets)) return;
    cursorRing.classList.remove("cursor-ring--hover", "cursor-ring--cta", "cursor-ring--text");
    cursorLabel.classList.remove("cursor-label--visible");
  });
}

/* ── Magnetic Buttons (hover-only; skipped for reduced motion) ── */
if (!isTouch && !REDUCED) document.querySelectorAll("[data-magnet]").forEach((btn) => {
  const magnetStrength = 20;

  btn.addEventListener("mousemove", (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const distance = Math.sqrt(x * x + y * y);
    const maxDistance = 100;
    if (distance > 0 && distance < maxDistance) {
      const pull = (1 - distance / maxDistance) * magnetStrength;
      gsap.to(btn, {
        x: (x / distance) * pull,
        y: (y / distance) * pull,
        duration: 0.3,
        ease: "power2.out",
      });
    }
  });

  btn.addEventListener("mouseleave", () => {
    gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.5)" });
  });
});

/* ── Card Tilt (3D perspective; skipped for reduced motion) ── */
if (!REDUCED) document.querySelectorAll("[data-tilt]").forEach((card) => {
  const maxTilt = 8;

  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const rotateX = ((e.clientY - rect.top - rect.height / 2) / (rect.height / 2)) * -maxTilt;
    const rotateY = ((e.clientX - rect.left - rect.width / 2) / (rect.width / 2)) * maxTilt;
    gsap.to(card, {
      rotateX, rotateY, transformPerspective: 1000, y: -4,
      duration: 0.4, ease: "power2.out",
    });
  });

  card.addEventListener("mouseleave", () => {
    gsap.to(card, { rotateX: 0, rotateY: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.5)" });
  });
});

/* ── Auth Nav State Update ── */
function updateNavAuthState() {
  try {
    const session = JSON.parse(localStorage.getItem("tde-session"));
    if (session && session.email) {
      const loginLinks = document.querySelectorAll('header.nav a[href="/login"], header.nav a[href="/login.html"]');
      loginLinks.forEach((link) => {
        link.textContent = "Reading Room";
        link.href = "/app";
        link.style.color = "var(--accent)";
        link.style.fontWeight = "600";
      });
    }
  } catch {}
}
updateNavAuthState();

/* ── Seasonal Mode Toggle (guarded internally; needs .nav__links) ── */
import("./seasonal.js");

/* ── Dev Hooks ── */
if (import.meta.env.DEV) {
  window.__lenis = lenis;
  window.__ST = ScrollTrigger;
}

export { lenis, isSmall };
