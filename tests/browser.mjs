// Browser test for the built 118th Coffee landing page.
//
//   1. serve out/            node scripts/serve.mjs          (PORT, default 3000)
//   2. headless Chromium     chrome --headless=new --remote-debugging-port=9222 \
//                              --user-data-dir=<temp> about:blank
//   3. run it                SITE_ORIGIN=http://127.0.0.1:3000 node tests/browser.mjs
//
// No npm packages: raw CDP over the built-in WebSocket. Env:
//   SITE_ORIGIN (default http://127.0.0.1:3118)
//   CDP_ENDPOINT (default http://127.0.0.1:9222)
//   CAPTURE_DIR (default ../docs/ui-review/, resolved from this file)
//   --capture-only: save the baseline screenshots, assert nothing.
//
// All assertions are DOM facts read through Runtime.evaluate. Screenshots are
// evidence only: every Page.captureScreenshot is best-effort, because this
// browser is known to paint the wrong images on captureBeyondViewport.
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";

const origin = process.env.SITE_ORIGIN || "http://127.0.0.1:3118";
const endpoint = process.env.CDP_ENDPOINT || "http://127.0.0.1:9222";
const directory = new URL(process.env.CAPTURE_DIR || "../docs/ui-review/", import.meta.url);
const captureOnly = process.argv.includes("--capture-only");
await mkdir(directory, { recursive: true });

const target = await (await fetch(`${endpoint}/json/new?about:blank`, { method: "PUT" })).json();
const socket = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  socket.addEventListener("open", resolve, { once: true });
  socket.addEventListener("error", reject, { once: true });
});

let id = 0;
const pending = new Map();
const errors = [];
socket.addEventListener("message", ({ data }) => {
  const message = JSON.parse(data);
  if (message.method === "Runtime.exceptionThrown") {
    const details = message.params.exceptionDetails;
    errors.push(details.exception?.description || details.text);
  }
  if (!message.id) return;
  const request = pending.get(message.id);
  if (!request) return;
  pending.delete(message.id);
  clearTimeout(request.timer);
  if (message.error) request.reject(new Error(message.error.message));
  else request.resolve(message.result);
});
function call(method, params = {}) {
  return new Promise((resolve, reject) => {
    const requestId = ++id;
    const timer = setTimeout(() => { pending.delete(requestId); reject(new Error(`Timed out: ${method}`)); }, 30000);
    pending.set(requestId, { resolve, reject, timer });
    socket.send(JSON.stringify({ id: requestId, method, params }));
  });
}
async function evaluate(expression) {
  const result = await call("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
  return result.result.value;
}
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const warn = (message) => console.warn(`WARN ${message}`);

let checks = 0;
// In --capture-only mode the flow still runs; only the assertions are skipped.
function verify(value, message) {
  if (captureOnly) return value;
  checks += 1;
  assert.equal(value, true, message);
  return value;
}

async function waitFor(expression, label, timeout = 10000) {
  const deadline = Date.now() + timeout;
  while (Date.now() < deadline) {
    if (await evaluate(expression)) return true;
    await wait(60);
  }
  if (captureOnly) return false;
  throw new Error(`Timed out waiting for: ${label}`);
}
async function is(expression) {
  return (await evaluate(expression)) === true;
}

async function pressEscape() {
  for (const type of ["keyDown", "keyUp"]) {
    await call("Input.dispatchKeyEvent", { type, key: "Escape", code: "Escape", windowsVirtualKeyCode: 27, nativeVirtualKeyCode: 27 });
  }
  await evaluate(`new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))`);
}

async function settle() {
  await evaluate(`document.fonts.ready.then(() => Promise.all(Array.from(document.images).map(image => {
    image.loading = "eager";
    return image.decode().catch(() => {});
  })))`);
  await evaluate(`new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))`);
  await wait(150);
}

async function navigate(width, height = 900, hash = "") {
  await call("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false });
  await call("Page.navigate", { url: `${origin}/${hash}` });
  await waitFor(`document.readyState === "complete" && !!document.querySelector(".hero")`, "page load");
  await settle();
}

// Evidence, not a test: capture failures or suspiciously small PNGs are warnings.
// captureBeyondViewport is known to paint empty image boxes in this environment,
// so a full-page shot grows the viewport instead and takes a normal capture.
async function capture(name, fullPage = false) {
  try {
    let params = { format: "png" };
    let restore = null;
    if (fullPage) {
      const before = await evaluate(`({ width: innerWidth, height: innerHeight })`);
      const height = Math.min(Math.ceil(await evaluate(`document.documentElement.scrollHeight`)), 16000);
      await call("Emulation.setDeviceMetricsOverride", { width: before.width, height, deviceScaleFactor: 1, mobile: false });
      await settle();
      await evaluate(`scrollTo(0, 0)`);
      restore = before;
    }
    const result = await call("Page.captureScreenshot", params);
    if (restore) await call("Emulation.setDeviceMetricsOverride", { ...restore, deviceScaleFactor: 1, mobile: false });
    const bytes = Buffer.from(result.data, "base64");
    if (bytes.length < 20 * 1024) {
      warn(`${name}: suspiciously small PNG (${bytes.length} bytes), skipped`);
      return;
    }
    await writeFile(new URL(name, directory), bytes);
    console.log(`  captured ${name} (${Math.round(bytes.length / 1024)} KB)`);
  } catch (error) {
    warn(`${name}: ${error.message}`);
  }
}

// The sticky header sets scroll-padding-top, and the page smooth-scrolls, so
// wait for scrollY to stop moving before judging where a section landed.
async function anchorLanding(hash, timeout = 12000) {
  const deadline = Date.now() + timeout;
  let sample = null;
  let previous = null;
  let stable = 0;
  while (Date.now() < deadline) {
    sample = await evaluate(`(() => {
      const section = document.querySelector(${JSON.stringify(hash)});
      if (!section) return null;
      return { top: section.getBoundingClientRect().top, scrollY, half: innerHeight / 2 };
    })()`);
    if (sample) {
      stable = previous !== null && Math.abs(sample.scrollY - previous) < 0.5 ? stable + 1 : 0;
      previous = sample.scrollY;
      if (stable >= 2 && sample.top >= 0 && sample.top < sample.half) return sample;
    }
    await wait(100);
  }
  return sample;
}

// GSAP only ever hides a reveal by writing an inline opacity/transform, so this
// signature finds every animated element without naming any of them (the reveal
// class names are still being renamed with the hero/gallery asset swap).
const gsapInline = `Array.from(document.querySelectorAll("[style]")).filter(node => /(?:^|;)\\s*(?:opacity|transform|translate|scale)\\s*:/.test(node.getAttribute("style") || ""))`;
const leftoversOf = (nodes) => `(${nodes}).filter(node => {
  const inline = node.getAttribute("style") || "";
  return /(?:^|;)\\s*(?:opacity|transform|translate|scale)\\s*:/.test(inline) || getComputedStyle(node).opacity !== "1";
}).map(node => (node.className || node.tagName).toString()).slice(0, 8)`;

const reduceMotion = () => call("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
const defaultMotion = () => call("Emulation.setEmulatedMedia", { features: [] });

async function openMenuDialog() {
  const outcome = await evaluate(`(() => {
    const dialog = document.querySelector(".menu-dialog");
    if (!dialog) return "no .menu-dialog";
    if (dialog.open) return "already open";
    const scope = document.querySelector("#menu") || document;
    const candidates = Array.from(scope.querySelectorAll("button")).filter(button => !button.closest(".menu-card") && !button.closest("dialog"));
    const trigger = candidates.find(button => /menu/i.test(button.textContent)) || candidates[candidates.length - 1];
    if (!trigger) return "no trigger button in #menu";
    trigger.click();
    return "clicked";
  })()`);
  if (!captureOnly) assert.equal(outcome, "clicked", `menu dialog opener: ${outcome}`);
  await waitFor(`document.querySelector(".menu-dialog").open === true`, "menu dialog opens");
}

async function openGalleryDialog() {
  await evaluate(`document.querySelector(".gallery-item").click()`);
  await waitFor(`document.querySelector(".gallery-dialog").open === true`, "gallery dialog opens");
}

// The lightbox arrow buttons, found structurally so renamed labels stay fine.
const arrows = `(() => {
  const dialog = document.querySelector(".gallery-dialog");
  const scope = dialog.querySelector(".gallery-lightbox") || dialog;
  return Array.from(scope.querySelectorAll("button"))
    .filter(button => !button.classList.contains("close-button") && !button.closest(".gallery-dots"));
})()`;
async function clickArrow(which) {
  return evaluate(`(() => {
    const buttons = ${arrows};
    const button = buttons[${which === "next" ? "buttons.length - 1" : "0"}];
    if (!button) return false;
    button.click();
    return true;
  })()`);
}
const dialogImage = `document.querySelector(".gallery-dialog img").currentSrc || document.querySelector(".gallery-dialog img").src`;

const requiredHooks = [
  ".site-header", ".wordmark", ".desktop-nav", ".nav-visit", ".mobile-toggle", ".mobile-nav",
  ".hero", ".hero-copy", ".hero-actions .button", ".hero-visual",
  ".club-strip", "#space", "#menu", ".menu-grid", ".menu-card", ".menu-dialog",
  "#community", ".gallery-grid", ".gallery-item", ".gallery-dialog",
  "#location", ".site-footer",
];

try {
  await call("Page.enable");
  await call("Runtime.enable");
  // out/ is rebuilt between runs and index.html carries no cache headers, so a
  // warm HTTP cache would happily test the previous build.
  await call("Network.enable");
  await call("Network.setCacheDisabled", { cacheDisabled: true });

  // Stage 0: required structure.
  await navigate(1440, 1000);
  const missing = await evaluate(`(${JSON.stringify(requiredHooks)}).filter(selector => !document.querySelector(selector))`);
  verify(missing.length === 0, `Missing structural hooks: ${missing.join(", ")}`);
  if (!captureOnly) console.log(`structure: ${requiredHooks.length - missing.length}/${requiredHooks.length} hooks present`);

  // Stage 1: layout invariants at every width.
  for (const width of [1440, 1024, 820, 768, 390, 320]) {
    await navigate(width, 900);
    verify(await waitFor(`Array.from(document.images).every(image => image.complete && image.naturalWidth > 0)`, "images decode", 15000),
      `Broken image at ${width}px: ${await evaluate(`JSON.stringify(Array.from(document.images).filter(image => !(image.complete && image.naturalWidth > 0)).map(image => image.currentSrc || image.src))`)}`);
    verify(await is(`document.documentElement.scrollWidth <= innerWidth`),
      `Horizontal overflow at ${width}px: scrollWidth ${await evaluate(`document.documentElement.scrollWidth`)} > ${await evaluate(`innerWidth`)}`);
    verify(await is(`document.body.scrollWidth <= innerWidth`), `Body overflows at ${width}px`);
    verify(await is(`document.querySelectorAll("[aria-controls]").length > 0`), `No aria-controls affordances at ${width}px`);
    verify(await is(`Array.from(document.querySelectorAll("[aria-controls]")).every(node => document.getElementById(node.getAttribute("aria-controls")))`),
      `Dangling aria-controls at ${width}px: ${await evaluate(`JSON.stringify(Array.from(document.querySelectorAll("[aria-controls]")).filter(node => !document.getElementById(node.getAttribute("aria-controls"))).map(node => node.getAttribute("aria-controls")))`)}`);
    verify(await is(`Array.from(document.querySelectorAll('a[target="_blank"]')).every(link => /noopener/.test(link.rel) && /noreferrer/.test(link.rel))`),
      `target=_blank without rel="noopener noreferrer" at ${width}px: ${await evaluate(`JSON.stringify(Array.from(document.querySelectorAll('a[target="_blank"]')).filter(link => !/noopener/.test(link.rel) || !/noreferrer/.test(link.rel)).map(link => link.href))`)}`);
    verify(await is(`Array.from(document.querySelectorAll("section[id]")).length >= 5`), `Expected at least five anchored sections at ${width}px`);
    if (width === 390) await capture("mobile.png");
  }

  // Stage 2: mobile navigation disclosure.
  await navigate(390, 844);
  await evaluate(`document.querySelector(".mobile-toggle").click()`);
  await waitFor(`document.querySelector(".mobile-nav").hidden === false`, "mobile nav opens");
  verify(await is(`document.querySelector(".mobile-toggle").getAttribute("aria-expanded") === "true"`), "Toggle must report aria-expanded when open");
  verify(await is(`getComputedStyle(document.querySelector(".mobile-nav")).display !== "none"`), "Open mobile nav must be displayed");
  verify(await is(`document.querySelector(".mobile-nav").querySelectorAll("a").length >= 4`), "Mobile nav must list the section links");
  await capture("mobile-navigation.png");
  await pressEscape();
  await waitFor(`document.querySelector(".mobile-nav").hidden === true`, "Escape closes mobile nav");
  verify(await is(`document.querySelector(".mobile-toggle").getAttribute("aria-expanded") === "false"`), "Toggle must report collapsed after Escape");
  verify(await is(`document.activeElement === document.querySelector(".mobile-toggle")`), "Escape must return focus to the toggle");
  await evaluate(`document.querySelector(".mobile-toggle").click()`);
  await waitFor(`document.querySelector(".mobile-nav").hidden === false`, "mobile nav reopens");
  await evaluate(`document.querySelector('.mobile-nav a[href="#menu"]').click()`);
  await waitFor(`document.querySelector(".mobile-nav").hidden === true`, "Choosing a mobile nav link closes it");
  verify(await is(`location.hash === "#menu"`), `Choosing a mobile nav link must navigate to its hash, got ${await evaluate(`location.hash`)}`);

  // Stage 3: menu dialog.
  await navigate(1440, 900);
  await openMenuDialog();
  verify(await is(`document.querySelector(".menu-dialog").open === true`), "Menu dialog must be open");
  verify(await is(`document.querySelector(".menu-dialog").getBoundingClientRect().height > 200`), "Menu dialog must render its content");
  await capture("menu-dialog.png");
  await pressEscape();
  await waitFor(`document.querySelector(".menu-dialog").open === false`, "Escape closes menu dialog");
  verify(await is(`document.querySelector(".menu-dialog").open === false`), "Menu dialog must be closed after Escape");

  // Stage 4: gallery dialog, arrows, Escape and backdrop.
  await navigate(1440, 900);
  await openGalleryDialog();
  verify(await is(`document.querySelector(".gallery-dialog").open === true`), "Gallery dialog must be open");
  verify(await waitFor(`(() => { const image = document.querySelector(".gallery-dialog img"); return !!image && image.complete && image.naturalWidth > 0; })()`, "gallery image decodes"),
    "Gallery dialog must display a loaded image");
  const firstImage = await evaluate(dialogImage);
  verify(await clickArrow("next"), "Gallery dialog must expose a next button");
  await waitFor(`(${dialogImage}) !== ${JSON.stringify(firstImage)}`, "next arrow changes the image");
  const secondImage = await evaluate(dialogImage);
  verify(secondImage !== firstImage, `Next arrow must change the displayed image (${firstImage} -> ${secondImage})`);
  verify(await clickArrow("prev"), "Gallery dialog must expose a previous button");
  await waitFor(`(${dialogImage}) !== ${JSON.stringify(secondImage)}`, "previous arrow changes the image");
  await clickArrow("next");
  await wait(150);
  await capture("gallery-dialog.png");
  await pressEscape();
  await waitFor(`document.querySelector(".gallery-dialog").open === false`, "Escape closes gallery dialog");
  verify(await is(`document.querySelector(".gallery-dialog").open === false`), "Gallery dialog must be closed after Escape");

  await openGalleryDialog();
  const backdrop = await evaluate(`(() => {
    const dialog = document.querySelector(".gallery-dialog");
    const rect = dialog.getBoundingClientRect();
    return { open: dialog.open, x: Math.max(2, Math.min(rect.left / 2, innerWidth - 2)), y: Math.max(2, Math.min(rect.top / 2, innerHeight - 2)), gap: { left: rect.left, top: rect.top } };
  })()`);
  verify(backdrop.open === true, "Gallery dialog must reopen for the backdrop check");
  verify(backdrop.gap.left > 4 && backdrop.gap.top > 4, "Gallery dialog must leave a backdrop area to click");
  for (const type of ["mousePressed", "mouseReleased"]) {
    await call("Input.dispatchMouseEvent", { type, x: backdrop.x, y: backdrop.y, button: "left", clickCount: 1 });
  }
  await waitFor(`document.querySelector(".gallery-dialog").open === false`, "backdrop click closes gallery dialog");
  verify(await is(`document.querySelector(".gallery-dialog").open === false`), "Clicking the gallery backdrop must close the dialog");

  // Stage 5: direct anchors land below the sticky header.
  for (const hash of ["#menu", "#space", "#community", "#location"]) {
    await navigate(1440, 900, hash);
    const landing = await anchorLanding(hash);
    verify(Boolean(landing) && landing.top >= 0 && landing.top < landing.half,
      `${hash} must land below the sticky header, saw top=${landing && landing.top}, scrollY=${landing && landing.scrollY}, half=${landing && landing.half}`);
  }

  // Stage 6: reduced motion from first paint.
  await reduceMotion();
  await navigate(1440, 900);
  verify(await waitFor(`getComputedStyle(document.documentElement).scrollBehavior === "auto"`, "reduced motion media matches", 5000),
    "Reduced motion must not smooth-scroll");
  const hidden = await evaluate(`(${gsapInline}).map(node => (node.className || node.tagName).toString()).slice(0, 8)`);
  verify(hidden.length === 0, `Reduced motion must not leave GSAP-hidden inline styles: ${hidden.join(", ")}`);
  verify(await is(`document.getAnimations().length === 0`),
    `Reduced motion must disable every animation, ${await evaluate("document.getAnimations().length")} still running`);
  const collapsed = await evaluate(`Array.from(document.querySelectorAll("main section, body > footer"))
    .filter(node => node.getBoundingClientRect().height < 120)
    .map(node => (node.className || node.tagName).toString())`);
  verify(collapsed.length === 0, `Reduced motion must not collapse content: ${collapsed.join(", ")}`);

  // Stage 6b: switching to reduced motion mid-session must release pending reveals.
  await defaultMotion();
  await navigate(1440, 900);
  verify(await is(`getComputedStyle(document.documentElement).scrollBehavior === "smooth"`), "Normal motion must keep smooth scrolling");
  const touched = await evaluate(`(() => {
    const nodes = ${gsapInline};
    nodes.forEach((node, index) => node.setAttribute("data-motion-probe", String(index)));
    return nodes.length;
  })()`);
  if (touched === 0) warn("no GSAP inline styles at 1440px, so the mid-session reduced-motion check has nothing to release");
  await reduceMotion();
  let released = ["not settled"];
  try {
    await waitFor(`${leftoversOf(`Array.from(document.querySelectorAll("[data-motion-probe]"))`)}.length === 0 && document.getAnimations().length === 0`, "reduced motion releases reveals", 6000);
    released = [];
  } catch {
    released = await evaluate(leftoversOf(`Array.from(document.querySelectorAll("[data-motion-probe]"))`));
  }
  verify(released.length === 0, `Switching to reduced motion must release revealed content: ${released.join(", ")}`);
  await evaluate(`Array.from(document.querySelectorAll("[data-motion-probe]")).forEach(node => node.removeAttribute("data-motion-probe"))`);
  await defaultMotion();

  // Stage 7: baseline desktop captures.
  await navigate(1440, 1000);
  await evaluate(`scrollTo(0, 0)`);
  await wait(200);
  await capture("desktop.png");
  await capture("desktop-full.png", true);
  await evaluate(`scrollTo(0, 0)`);

  // Stage 8: the page must survive with JavaScript disabled.
  await call("Emulation.setScriptExecutionDisabled", { value: true });
  await call("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 1, mobile: false });
  await call("Page.navigate", { url: `${origin}/` });
  await waitFor(`document.readyState === "complete" && !!document.querySelector(".hero-copy")`, "no-JS load");
  verify(await is(`(() => { const style = getComputedStyle(document.querySelector(".hero-copy")); return style.opacity === "1" && style.visibility === "visible"; })()`), "Hero copy must be visible without JavaScript");
  verify(await is(`(() => { const title = document.querySelector("h1"); if (!title) return false; const style = getComputedStyle(title); return style.opacity === "1" && style.visibility === "visible" && title.getBoundingClientRect().height > 0; })()`), "The h1 must be visible without JavaScript");
  const noJsHeight = await evaluate(`document.documentElement.scrollHeight`);
  verify(noJsHeight > 1500, `Content must not collapse without JavaScript, scrollHeight=${noJsHeight}`);
  await capture("no-js.png");
  await call("Emulation.setScriptExecutionDisabled", { value: false });

  // Stage 9: no uncaught page exceptions.
  verify(errors.length === 0, `Browser runtime exceptions: ${errors.join(" | ")}`);

  if (captureOnly) console.log("Baseline captures saved.");
  else console.log(`PASS: 6 widths (overflow, images, aria-controls, blank links), ${requiredHooks.length} structural hooks, mobile nav (open/Escape/focus/link), menu dialog, gallery dialog (arrows/backdrop/Escape), 4 direct anchors, reduced motion (fresh + toggled), no-JS content, ${checks} checks, 0 runtime exceptions.`);
} finally {
  socket.close();
  await fetch(`${endpoint}/json/close/${target.id}`).catch(() => {});
}
