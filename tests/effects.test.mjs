import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const indexHtml = await readFile(
  new URL("../index.html", import.meta.url),
  "utf8",
);
const notFoundHtml = await readFile(
  new URL("../404.html", import.meta.url),
  "utf8",
);
const commonJs = await readFile(
  new URL("../js/common.js", import.meta.url),
  "utf8",
);
const styleCss = await readFile(
  new URL("../css/style.css", import.meta.url),
  "utf8",
);

test("the pages have the scroll progress bar", () => {
  for (const html of [indexHtml, notFoundHtml]) {
    assert.ok(html.includes('id="scrollProgress"'));
  }
});

test("the top page has the hero sea canvas and waves", () => {
  assert.ok(indexHtml.includes('id="heroCanvas"'));
  assert.ok(indexHtml.includes('class="hero-waves"'));
  assert.ok(indexHtml.includes("data-parallax"));
});

test("the shared foundation implements the night sea effects", () => {
  for (const name of [
    "initScrollProgress",
    "initPageTransitions",
    "initHeroSea",
    "initHeroParallax",
    "initRipple",
  ]) {
    assert.ok(commonJs.includes(name), `${name} must exist`);
  }
});

test("the effects respect prefers-reduced-motion", () => {
  assert.ok(commonJs.includes("prefers-reduced-motion: reduce"));
  assert.ok(styleCss.includes("@media (prefers-reduced-motion: reduce)"));
});

test("the stylesheet defines the night sea keyframes", () => {
  for (const name of [
    "@keyframes pageIn",
    "@keyframes riseIn",
    "@keyframes moonFloat",
    "@keyframes waveSlide",
    "@keyframes rippleWave",
    ".scroll-progress",
  ]) {
    assert.ok(styleCss.includes(name), `${name} must exist`);
  }
});
