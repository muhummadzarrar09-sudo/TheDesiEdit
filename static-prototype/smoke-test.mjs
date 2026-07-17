/* Phase-1 smoke test — run ONE page per process (fresh module graph):
   node smoke-test.mjs <html-file> <url> */
import { JSDOM } from "jsdom";
import { readFileSync } from "fs";
import { pathToFileURL } from "url";
import path from "path";

process.on("unhandledRejection", (e) => {
  console.log("UNHANDLED REJECTION:", e && e.stack ? e.stack.split("\n").slice(0, 5).join("\n") : e);
  process.exit(2);
});
const [file, url] = process.argv.slice(2);
const DIST = path.resolve("static-prototype/dist");
const html = readFileSync(path.join(DIST, file), "utf8");

const dom = new JSDOM(html, { url, runScripts: "outside-only", pretendToBeVisual: true });
const { window } = dom;

window.scrollTo = () => {};
const SIMULATE_REDUCED = process.env.REDUCE === "1";
window.matchMedia = (q) => ({
  matches: SIMULATE_REDUCED && q.includes("prefers-reduced-motion: reduce") ? true : false,
  media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {},
});
if (!window.requestAnimationFrame) {
  window.requestAnimationFrame = (cb) => setTimeout(() => cb(performance.now()), 16);
  window.cancelAnimationFrame = clearTimeout;
}

const NOOP = class { observe() {} unobserve() {} disconnect() {} };
const gset = (k, v) => Object.defineProperty(globalThis, k, { value: v, configurable: true, writable: true });
gset("window", window);
gset("document", window.document);
gset("navigator", window.navigator);
gset("matchMedia", window.matchMedia.bind(window));
gset("requestAnimationFrame", window.requestAnimationFrame.bind(window));
gset("cancelAnimationFrame", window.cancelAnimationFrame.bind(window));
gset("location", window.location);
gset("history", window.history);
gset("sessionStorage", window.sessionStorage);
gset("localStorage", window.localStorage);
gset("getComputedStyle", window.getComputedStyle.bind(window));
gset("MutationObserver", window.MutationObserver);
gset("ResizeObserver", window.ResizeObserver ?? NOOP);
gset("IntersectionObserver", NOOP);
gset("innerWidth", window.innerWidth);
gset("innerHeight", window.innerHeight);
gset("pageYOffset", window.pageYOffset);
gset("scrollY", window.scrollY);
gset("addEventListener", window.addEventListener.bind(window));
gset("removeEventListener", window.removeEventListener.bind(window));
// bg.mp4 probe → 404 path; everything else (Vite modulepreload polyfill) → benign 200
gset("fetch", (u) => String(u).includes("bg.mp4")
  ? Promise.resolve({ ok: false, status: 404 })
  : Promise.resolve({ ok: true, status: 200, blob: async () => ({}), text: async () => "" }));
for (const k of ["Window","HTMLElement","Element","Node","Document","SVGElement","Event","CustomEvent","MouseEvent","DocumentFragment"]) {
  if (window[k]) gset(k, window[k]);
}

const scriptSrcs = [...window.document.querySelectorAll('script[type="module"]')]
  .map((s) => s.getAttribute("src")).filter(Boolean);

try {
  for (const src of scriptSrcs) {
    const abs = path.join(DIST, src.startsWith("/") ? src.slice(1) : src);
    await import(pathToFileURL(abs).href);
  }
  await new Promise((r) => setTimeout(r, 300));

  const title = window.document.querySelector(".article__title");
  let extra = "";
  if (file.includes("article") && url.includes("slug=")) {
    extra = ` → hydrated h1: "${title?.textContent?.slice(0, 45) ?? "MISSING"}"`;
  }
  console.log(`PASS ${file} (${url}) — 0 runtime errors${extra}`);
  process.exit(0);
} catch (e) {
  console.log(`FAIL ${file} (${url})\n  ${e.constructor.name}: ${e.message.split("\n")[0]}`);
  process.exit(1);
}
