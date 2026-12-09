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

test("the top page uses semantic landmarks in order", () => {
  const landmarks = ["<header", "<nav", "<main", "<section", "<footer"];
  for (const tag of landmarks) {
    assert.ok(indexHtml.includes(tag), `${tag} must exist`);
  }
  assert.ok(indexHtml.indexOf("<header") < indexHtml.indexOf("<main"));
  assert.ok(indexHtml.indexOf("<main") < indexHtml.indexOf("<footer"));
});

test("the top page has a skip link and a single h1", () => {
  assert.ok(indexHtml.includes('class="skip-link"'));
  assert.equal((indexHtml.match(/<h1[\s>]/g) || []).length, 1);
});

test("the pages load the shared foundation and no Next.js assets", () => {
  for (const html of [indexHtml, notFoundHtml]) {
    assert.ok(html.includes('src="js/common.js"'));
    assert.ok(html.includes('href="css/style.css"'));
    assert.ok(!html.includes("_next"), "Next.js assets must not be referenced");
  }
});

test("headings do not start with emoji", () => {
  const headings = indexHtml.match(/<h[123][^>]*>[^<]+/g) || [];
  assert.ok(headings.length > 0);
  for (const heading of headings) {
    const text = heading.replace(/<[^>]+>/, "").trim();
    assert.ok(
      !/^[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(text),
      `heading must not start with emoji: ${text}`,
    );
  }
});
