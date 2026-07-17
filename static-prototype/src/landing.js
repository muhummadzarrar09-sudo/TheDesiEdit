/* ═══════════════════════════════════════════════════════════════════════════════
   LANDING — index.html only (Phase 2 rework)
   Motion system rules:
   • ONE scrub constant (SCRUB) — every scrub-linked animation uses it
   • Hero entrance is GATED on the preloader lifting, not raced under it
   • No per-frame blur() loops — opacity / transform only
   • prefers-reduced-motion: no pins, no scrubs, no word cycle, instant content
   • Impact & workflow pins are desktop-only (mobile/reduced get static stacks)
   ═══════════════════════════════════════════════════════════════════════════════ */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { lenis, isSmall } from "./site-core.js";
import { initIteration2 } from "./iteration2.js";

const SCRUB = 1.2; // the one scrub feel
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ── Background Video (opt-in: only requested if /bg.mp4 actually exists) ── */
const bgVideo = document.getElementById("bgv");
const ambient = document.getElementById("bg-ambient");

if (bgVideo) {
  const isTouch = matchMedia("(hover: none), (max-width: 768px)").matches;
  let videoReady = false;
  let lastVideoT = -1;

  // Never hard-request a missing asset (Phase 1.8): probe first.
  fetch("/bg.mp4", { method: "HEAD" })
    .then((res) => {
      if (!res.ok) throw new Error("bg.mp4 not present");
      if (isTouch || REDUCED) return; // video layer stays off on touch/small + reduced motion
      bgVideo.src = "/bg.mp4";
      bgVideo.addEventListener("loadedmetadata", () => {
        if (!bgVideo.duration || !isFinite(bgVideo.duration)) return;
        videoReady = true;
        bgVideo.style.display = "block";
        if (ambient) ambient.style.opacity = "0.35";
      });
    })
    .catch(() => {
      /* Ambient blob background stays — documented graceful fallback. */
    });

  lenis.on("scroll", () => {
    if (!videoReady) return;
    const progress = lenis.limit > 0 ? lenis.scroll / lenis.limit : 0;
    const t = progress * (bgVideo.duration - 0.05);
    if (Math.abs(t - lastVideoT) > 0.008) {
      bgVideo.currentTime = t;
      lastVideoT = t;
    }
  });
}

/* ── Iteration 2: wax-seal preloader + editorial sound ── */
const preloaderDone = initIteration2(lenis);

/* ════════════════════════════════════════════
   HERO — gated entrance + masked word cycle
   ════════════════════════════════════════════ */
const heroIntroTargets = [
  ".hero__kicker",
  ".hero__title",
  ".hero__sub",
  ".hero__meta",
  ".hero__ctas",
  ".hero__scrollcue",
  ".hero__art-card--1",
  ".hero__art-card--2",
  ".hero__art-card--3",
].filter((sel) => document.querySelector(sel));

// Hide immediately at module init so nothing flashes pre-entrance (motion users only)
if (!REDUCED && heroIntroTargets.length) {
  gsap.set(heroIntroTargets, { opacity: 0 });
}

function playHeroIntro() {
  // End states match the CSS resting state exactly (card rotations mirror
  // their stylesheet transforms) — no clearProps snapping, no shared
  // targets with the [data-reveal] system (hero elements don't use it).
  gsap
    .timeline({ defaults: { ease: "power3.out" } })
    .to(".hero__kicker", { opacity: 1, y: 0, duration: 0.7, startAt: { y: 30 } })
    .to(".hero__title", { opacity: 1, y: 0, duration: 0.9, startAt: { y: 50 } }, "-=0.45")
    .to(".hero__sub", { opacity: 1, y: 0, duration: 0.8, startAt: { y: 30 } }, "-=0.55")
    .to(".hero__meta", { opacity: 1, y: 0, duration: 0.7, startAt: { y: 20 } }, "-=0.5")
    .to(".hero__ctas", { opacity: 1, y: 0, duration: 0.7, startAt: { y: 25 } }, "-=0.45")
    .to(".hero__scrollcue", { opacity: 1, duration: 0.8 }, "-=0.3")
    .to(".hero__art-card--1", { opacity: 1, y: 0, rotation: -8, duration: 0.9, startAt: { y: 100, rotation: -20 }, ease: "back.out(1.7)" }, "-=0.75")
    .to(".hero__art-card--2", { opacity: 1, y: 0, rotation: 4, duration: 0.9, startAt: { y: 100, rotation: 15 }, ease: "back.out(1.7)" }, "-=0.65")
    .to(".hero__art-card--3", { opacity: 1, y: 0, rotation: -2, duration: 0.9, startAt: { y: 100, rotation: -10 }, ease: "back.out(1.7)" }, "-=0.55");
}

/* ── Kinetic Word Cycle (measured slot, masked sweep, lifecycle-clean) ── */
function startWordCycle() {
  const cycle = document.getElementById("word-cycle");
  if (!cycle) return;
  const words = [...cycle.querySelectorAll(".hero__word")];
  if (words.length < 2) return;

  // Measure the widest/tallest word (real font metrics incl. descenders)
  function measure() {
    const cs = getComputedStyle(cycle);
    const box = document.createElement("div");
    box.style.cssText = "position:absolute;visibility:hidden;white-space:nowrap;display:inline-block;";
    box.style.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    box.style.lineHeight = cs.lineHeight;
    document.body.appendChild(box);
    let w = 0, h = 0;
    words.forEach((wd) => {
      box.textContent = wd.textContent;
      w = Math.max(w, box.offsetWidth);
      h = Math.max(h, box.offsetHeight);
    });
    box.remove();
    cycle.style.width = `${w}px`;
    cycle.style.height = `${h}px`;
  }
  if (document.fonts?.ready) document.fonts.ready.then(measure);
  measure(); // immediate pass with fallback metrics; fonts.ready refines
  let resizeT;
  addEventListener("resize", () => {
    clearTimeout(resizeT);
    resizeT = setTimeout(measure, 200);
  });

  let idx = 0;
  function step() {
    const cur = words[idx];
    const next = words[(idx + 1) % words.length];

    gsap.to(cur, {
      yPercent: -110, opacity: 0, duration: 0.45, ease: "power2.in",
      onComplete: () => {
        cur.classList.remove("hero__word--active");
        gsap.set(cur, { yPercent: 110 });
      },
    });

    next.classList.add("hero__word--active");
    gsap.fromTo(next,
      { yPercent: 110, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.55, ease: "power3.out", delay: 0.15 });

    idx = (idx + 1) % words.length;
  }

  // Pause when the tab is hidden — no ghost cycles
  let timer = setInterval(step, 3000);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      clearInterval(timer);
      timer = null;
    } else if (!timer) {
      timer = setInterval(step, 3000);
    }
  });
}

/* ── Boot the hero once the seal lifts (or instantly when it's skipped) ── */
Promise.resolve(preloaderDone).then(() => {
  if (!REDUCED) {
    playHeroIntro();
    startWordCycle();
  }
  // REDUCED: hero renders statically, first word ("honestly") stays — CSS handles it
});

/* ── Hero Art Parallax (scroll-driven) ── */
if (!REDUCED) {
  [
    [".hero__art-card--1", { y: -80, rotation: -12 }],
    [".hero__art-card--2", { y: -50, rotation: 8 }],
    [".hero__art-card--3", { y: -30, rotation: -5 }],
  ].forEach(([sel, vars]) => {
    const el = document.querySelector(sel);
    if (!el) return;
    gsap.to(el, {
      ...vars,
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: SCRUB },
    });
  });
}

/* ── Impact: Pinned Word-by-Word Reveal (desktop + motion only) ── */
function setupImpact() {
  const section = document.querySelector("#impact");
  const pin = section?.querySelector(".impact__pin");
  const head = document.getElementById("impact-words");
  if (!section || !pin || !head) return;

  // Phase 2: opacity + translate only. No per-frame blur() repaints.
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
      word.style.transform = `translateY(${(1 - o) * 18}px)`;
    });
  }

  render(0);

  ScrollTrigger.create({
    trigger: section,
    start: "top top",
    end: () => "+=" + innerHeight * 1.7,
    pin,
    scrub: SCRUB,
    invalidateOnRefresh: true,
    onUpdate: (self) => render(self.progress),
  });
}

/* ── Workflow: Pinned Category Gallery (desktop + motion only) ── */
function setupCategoryGallery() {
  const track = document.querySelector("#workflow-track");
  if (!track) return;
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
      el.style.zIndex = String(100 - Math.round(ad * 10));
      el.style.pointerEvents = el.style.opacity > 0.6 ? "auto" : "none";
      el.classList.toggle("workflow-card--active", i === activeIndex && ad < 0.3);
    });

    if (bar) bar.style.width = `${p * 100}%`;
    if (counter) counter.textContent = `0${activeIndex + 1} / 0${N}`;
    dots.forEach((dot, i) => dot.classList.toggle("workflow__dot--active", i <= activeIndex));
  }

  render(0);

  ScrollTrigger.create({
    trigger: "#workflow",
    start: "top top",
    end: () => "+=" + Math.max(1, N - 1) * innerHeight * 0.72,
    pin: ".workflow__pin",
    scrub: SCRUB,
    invalidateOnRefresh: true,
    onUpdate: (self) => render(self.progress),
  });
}

const pinsEnabled = !isSmall && !REDUCED;
if (pinsEnabled) {
  setupImpact();
  setupCategoryGallery();
}
if (!pinsEnabled) {
  // Mobile / reduced-motion: stacked static cards, heading left intact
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
  const workflowRail = document.querySelector(".workflow__rail");
  if (workflowRail) workflowRail.style.display = "none";
}

/* ── Materials: Subtle Parallax (desktop + motion only) ── */
if (pinsEnabled && document.querySelector("#materials")) {
  document.querySelectorAll(".material-tile").forEach((tile) => {
    const speed = parseFloat(tile.dataset.speed || "1");
    gsap.to(tile, {
      y: (1 - speed) * 120,
      ease: "none",
      scrollTrigger: { trigger: "#materials", start: "top bottom", end: "bottom top", scrub: SCRUB },
    });
  });
}

/* ── Newsletter Form Validation ── */
const form = document.getElementById("subscribe-form");
const msg = document.getElementById("form-msg");
if (form && msg) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = form.email.value.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      msg.textContent = "Hmm — that email doesn't look right. Try again?";
      msg.style.color = "var(--accent-2)";
      gsap.fromTo(form, { x: -10 }, { x: 0, duration: 0.5, ease: "elastic.out(1, 0.3)" });
      return;
    }

    /* Newsletter transport (Phase 3):
       To go live: set data-endpoint="/api/subscribe" (or a Buttondown
       action URL) on #subscribe-form. We POST { email } as JSON.
       Until then, signups are queued in localStorage instead of
       silently vanishing — and the UI says so honestly. */
    const endpoint = form.dataset.endpoint || window.__TDE_NEWSLETTER_ENDPOINT;

    const succeed = (text) => {
      msg.textContent = text;
      msg.style.color = "var(--mehndi)";
      form.reset();
      gsap.fromTo(msg, { scale: 0.95, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.7)" });
    };
    const fail = (text) => {
      msg.textContent = text;
      msg.style.color = "var(--accent-2)";
    };

    if (endpoint) {
      fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email }),
      })
        .then((res) => {
          if (res.ok) succeed("Shukriya! Check your inbox — confirm the subscription to start getting Sunday's edit.");
          else if (res.status === 422) fail("That email's already on the list, or the provider bounced it. Try another?");
          else fail("The desk couldn't reach the email provider. Try again in a minute?");
        })
        .catch(() => fail("You're offline, or the provider is. Try again in a minute?"));
    } else {
      const queue = JSON.parse(localStorage.getItem("tde-newsletter-queue") || "[]");
      if (!queue.includes(email)) queue.push(email);
      localStorage.setItem("tde-newsletter-queue", JSON.stringify(queue));
      succeed("Shukriya! You're on the list for Sunday's edit. (Provider hookup pending — stored locally, see docs.)");
      console.info(`[TheDesiEdit] Newsletter endpoint not configured — ${email} queued in localStorage under "tde-newsletter-queue".`);
    }
  });
}

/* ── Pins measure post-font-swap (Fraunces metrics change layout heights) ── */
if (document.fonts?.ready) {
  document.fonts.ready.then(() => ScrollTrigger.refresh());
}

/* ── Dev Hooks ── */
if (import.meta.env.DEV) {
  window.__bgv = bgVideo;
}
