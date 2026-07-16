import "./style.css";
import "./glass.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

/* ── Lenis smooth scroll, driven by GSAP's ticker ── */
const lenis = new Lenis({ lerp: 0.11, smoothWheel: true });
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

/* ── Background video: scrub when available, ambient fallback otherwise ── */
const bgVideo = document.getElementById("bgv");
const ambient = document.getElementById("bg-ambient");
let videoReady = false;
let lastVideoT = -1;

bgVideo.addEventListener("loadedmetadata", () => {
  if (!bgVideo.duration || !isFinite(bgVideo.duration)) return;
  const isTouch = matchMedia("(hover: none), (max-width: 768px)").matches;
  if (isTouch) return; // mobile keeps the ambient poster layer
  videoReady = true;
  bgVideo.style.display = "block";
  ambient.style.opacity = "0.35"; // keep a soft wash under the video edges
});
bgVideo.addEventListener("error", () => {
  // no bg.mp4 yet — ambient layer stays as the motion background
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

/* ── Ambient blobs drift gently with scroll (fallback motion layer) ── */
gsap.to(".amb-blob--rani", {
  yPercent: 26, xPercent: -10,
  ease: "none",
  scrollTrigger: { trigger: "#page", start: "top top", end: "bottom bottom", scrub: 1.2 },
});
gsap.to(".amb-blob--marigold", {
  yPercent: -30, xPercent: 14,
  ease: "none",
  scrollTrigger: { trigger: "#page", start: "top top", end: "bottom bottom", scrub: 1.6 },
});
gsap.to(".amb-blob--mehndi", {
  yPercent: -18,
  ease: "none",
  scrollTrigger: { trigger: "#page", start: "top top", end: "bottom bottom", scrub: 2 },
});

/* ── Hero entrance ── */
gsap.timeline({ defaults: { ease: "power3.out" } })
  .from(".hero__kicker", { y: 24, opacity: 0, duration: 0.8, delay: 0.15 })
  .from(".hero__title", { y: 40, opacity: 0, duration: 1 }, "-=0.5")
  .from(".hero__sub", { y: 28, opacity: 0, duration: 0.9 }, "-=0.6")
  .from(".hero__ctas", { y: 22, opacity: 0, duration: 0.8 }, "-=0.55")
  .from(".hero__scrollcue", { opacity: 0, duration: 0.9 }, "-=0.3");

/* ── Impact: pinned word-by-word reveal ── */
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

/* ── Workflow: one-card-at-a-time category gallery ── */
let galleryST = null;
function setupCategoryGallery() {
  const track = document.querySelector("#workflow-track");
  const slides = [...track.querySelectorAll(".workflow-card")];
  const bar = document.getElementById("workflow-bar");
  const N = slides.length;

  function render(p) {
    const pos = p * (N - 1);
    slides.forEach((el, i) => {
      const d = pos - i;
      const ad = Math.abs(d);
      el.style.opacity = Math.max(0, 1 - ad / 0.6);
      el.style.transform = `translate(${-d * 130}px, -50%) scale(${1 - Math.min(ad, 1) * 0.06})`;
      el.style.filter = `blur(${Math.min(ad * 10, 14)}px)`;
      el.style.zIndex = String(100 - Math.round(ad * 10));
      el.style.pointerEvents = el.style.opacity > 0.6 ? "auto" : "none";
    });
    bar.style.width = `${p * 100}%`;
  }

  render(0);

  galleryST = ScrollTrigger.create({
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
  // mobile: stacked static cards instead of a pinned gallery
  document.querySelectorAll(".workflow-card").forEach((el) => {
    el.style.position = "relative";
    el.style.top = "auto";
    el.style.left = "auto";
    el.style.width = "100%";
    el.style.marginBottom = "1rem";
  });
  document.querySelector(".workflow__progress").style.display = "none";
}

/* ── Materials: subtle per-tile parallax ── */
if (!matchMedia("(max-width: 768px)").matches) {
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

/* ── Section reveals ── */
document
  .querySelectorAll(".section-head, .verdict-chip, .review-card, .feature, .material-tile, .specs__table, .buy__panel")
  .forEach((el) => {
    el.setAttribute("data-reveal", "");
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 84%", once: true },
    });
  });

/* ── Newsletter form (demo — connect a real provider before launch) ── */
const form = document.getElementById("subscribe-form");
const msg = document.getElementById("form-msg");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = form.email.value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    msg.textContent = "Hmm — that email doesn't look right. Try again?";
    msg.style.color = "var(--accent-deep)";
    return;
  }
  msg.textContent = "Shukriya! You're on the list for Sunday's edit. ☕";
  msg.style.color = "var(--mehndi)";
  form.reset();
});

/* ── Anchor links through Lenis ── */
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const target = document.querySelector(a.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    lenis.scrollTo(target, { offset: 0 });
  });
});

/* ── Dev hooks (skill: Claude Preview verification) ── */
if (import.meta.env.DEV) {
  window.__lenis = lenis;
  window.__ST = ScrollTrigger;
  window.__bgv = bgVideo;
}
