"use strict";

/* === LOCAL TEST FIXTURES START === */
const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync, readdirSync } = require("node:fs");
const { dirname, basename, resolve } = require("node:path");
const vm = require("node:vm");

const root = resolve(__dirname, "..");
const read = file => readFileSync(resolve(root, file), "utf8");
const script = read("js/script.js");
const pages = [
  "index.html", "privacy_policy.html", "return_policy.html",
  "shipping_policy.html", "test/index.html"
];

// Exercise the page logic without starting timers or requiring a browser package.
function loadSite(elements = {}) {
  const context = vm.createContext({
    URL,
    window: { matchMedia: () => ({ matches: true }) },
    document: {
      readyState: "loading",
      addEventListener() {},
      getElementById: id => elements[id]
    }
  });
  vm.runInContext(script, context);
  return context;
}
/* === LOCAL TEST FIXTURES END === */

/* === PUBLIC PAGES START === */
test("published pages omit retired features and restrict resources", () => {
  for (const file of pages) {
    const html = read(file);
    assert.doesNotMatch(html, /#tools\b|\bdata-tool\b|\btools\b/i, file);
    const policy = html.match(/http-equiv="Content-Security-Policy"\s+content="([^"]+)"/)?.[1];
    assert.ok(policy, file);
    for (const directive of ["default-src 'none'", "base-uri 'none'", "form-action 'none'"]) {
      assert.ok(policy.split(/;\s*/).includes(directive), file);
    }
    assert.doesNotMatch(policy, /unsafe-inline|unsafe-eval/);
    if (file === "index.html") assert.match(policy, /script-src 'self';/);
  }
  assert.doesNotMatch(script, /localStorage|initializeToolNavigation|initializeKeto/);
});

test("local links, fragments and artwork resolve with exact filename case", () => {
  function checkFile(from, relative) {
    const path = resolve(root, dirname(from), relative);
    assert.ok(readdirSync(dirname(path)).includes(basename(path)), relative);
  }
  for (const file of pages) {
    const html = read(file).replace(/<template\b[\s\S]*?<\/template>/g, "");
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
    assert.equal(new Set(ids).size, ids.length, file);
    for (const [, target] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
      if (target.startsWith("#")) assert.ok(ids.includes(target.slice(1)), target);
      else if (!target.startsWith("https://")) checkFile(file, target);
    }
  }
  for (const [, path] of (script + read("index.html")).matchAll(/images\/([\w.-]+)/g)) {
    checkFile("index.html", "images/" + path);
  }
  JSON.parse(read("index.html").match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
});
/* === PUBLIC PAGES END === */

/* === INGREDIENT AND REVIEW BEHAVIOR START === */
test("Blend opens with ten ingredients, All includes both groups and search updates the meter", () => {
  const ingredientGrid = {};
  const ingredientGauge = { style: { setProperty(key, value) { this[key] = value; } } };
  const site = loadSite({ ingredientGrid, ingredientGauge });
  site.renderIngredientExplorer();
  assert.equal(ingredientGauge.textContent, "10");
  assert.equal(ingredientGauge.style["--matched"], "0.5");
  assert.equal(ingredientGrid.innerHTML.match(/<article /g).length, 10);
  assert.match(ingredientGrid.innerHTML, /Beta-Alanine/);
  assert.doesNotMatch(ingredientGrid.innerHTML, /Sucralose/);
  vm.runInContext('activeIngredientFilter = "all"', site);
  site.renderIngredientExplorer();
  assert.equal(ingredientGauge.style["--matched"], "1");
  assert.equal(ingredientGrid.innerHTML.match(/<article /g).length, 20);
  assert.match(ingredientGrid.innerHTML, /Beta-Alanine/);
  assert.match(ingredientGrid.innerHTML, /Sucralose/);

  vm.runInContext('ingredientSearchQuery = "sucralose"; activeIngredientFilter = "blend"', site);
  site.renderIngredientExplorer();
  assert.match(ingredientGrid.innerHTML, /ingredient-empty-state/);
  assert.equal(ingredientGauge.textContent, "0");
  vm.runInContext('activeIngredientFilter = "other"', site);
  site.renderIngredientExplorer();
  assert.match(ingredientGrid.innerHTML, /Sucralose/);
  assert.equal(ingredientGauge.textContent, "1");
});

test("review configuration accepts absolute HTTPS links only", () => {
  const site = loadSite();
  const link = "https://example.org/reviews";
  assert.equal(site.getReviewUrl(link), link);
  for (const value of ["", "/reviews", "http://example.org/", "https://name@example.org/"]) {
    assert.equal(site.getReviewUrl(value), null);
  }
});
/* === INGREDIENT AND REVIEW BEHAVIOR END === */

/* === CAROUSEL START === */
test("Immersive autoplay respects its own pause, visibility and interaction state", () => {
  const site = loadSite();
  const timers = new Set();
  site.setInterval = (tick, delay) => {
    assert.equal(delay, 4000);
    timers.add(tick);
    return tick;
  };
  site.clearInterval = timer => timers.delete(timer);
  const slides = [];
  site.displayHeroSlide = index => slides.push(index);
  const configure = state => vm.runInContext(state + "; startHeroRotation()", site);

  configure("heroReducedMotion.matches = false; heroRotationPaused = true; heroHovered = true");
  assert.equal(timers.size, 0);
  configure("immersiveView = true");
  site.startHeroRotation();
  assert.equal(timers.size, 1);
  for (const tick of timers) tick();
  assert.deepEqual(slides, [1]);

  for (const [flag, blocked] of [
    ["immersiveMotionPaused", true], ["bottleDragging", true], ["heroVisible", false],
    ["document.hidden", true], ["heroReducedMotion.matches", true]
  ]) {
    configure(`${flag} = ${blocked}`);
    assert.equal(timers.size, 0, flag);
    configure(`${flag} = ${!blocked}`);
    assert.equal(timers.size, 1, flag);
  }
  configure("immersiveView = false");
  assert.equal(timers.size, 0);
});

test("pausing cancels a pending automatic slide without losing a manual selection", async () => {
  const image = { classList: { remove() {} } };
  const site = loadSite({ heroProductImage: image });
  site.clearInterval = () => {};
  site.preloadHeroImage = async () => {};
  site.requestAnimationFrame = callback => callback();
  const pending = site.displayHeroSlide(1);
  site.stopHeroRotation();
  await pending;
  assert.equal(image.src, undefined);
  const manual = site.displayHeroSlide(2, true);
  site.stopHeroRotation();
  await manual;
  assert.equal(image.src, "images/007-nrg-water-splash.webp");
});
/* === CAROUSEL END === */

/* === EXPERIENCE ASSETS START === */
test("experience controls have accessible names and only an icon inside", () => {
  const html = read("index.html");
  for (const id of ["modeSwitch", "spinBottle"]) {
    const button = html.match(new RegExp(`<button[^>]*id="${id}"[^>]*>([\\s\\S]*?)</button>`));
    assert.ok(button, id);
    assert.match(button[0], /aria-label="[^"]+"/);
    assert.match(button[1], /^\s*<svg\b[^>]*aria-hidden="true"[^>]*>\s*<path[^>]*\/>\s*<\/svg>\s*$/);
  }
});

test("Classic starts without the 3D runtime and the alternate assets resolve locally", () => {
  const html = read("index.html");
  assert.doesNotMatch(html, /<body[^>]*immersive|<script[^>]+(?:three|gsap|immersive|bottle)/i);
  assert.equal(vm.runInContext("immersiveView", loadSite()), false);
  for (const file of ["js/script.js", "js/immersive.js", "js/bottle.js", "vendor/three.module.min.js"]) {
    for (const [, source] of read(file).matchAll(/(?:from\s*|import\()["'](\.\.?\/[^"']+)["']/g)) {
      assert.ok(read(resolve(root, dirname(file), source)).length, source);
    }
  }
  for (const css of ["css/style.css", "css/immersive.css"]) {
    for (const [, path] of read(css).matchAll(/url\("([^"]+\.woff2)"\)/g)) {
      const font = readFileSync(resolve(root, dirname(css), path));
      assert.equal(font.toString("ascii", 0, 4), "wOF2");
    }
  }
  assert.match(read("vendor/gsap.min.js"), /GSAP 3\.13\.0/);
});
/* === EXPERIENCE ASSETS END === */
