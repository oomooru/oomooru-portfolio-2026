import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import { build } from "esbuild";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

// Baseline: the last Pages deployment before the background fix, d689154.
const baseline = JSON.parse(await readFile(new URL("./fixtures/deployed-content.json", import.meta.url), "utf8"));
const compiled = await build({
  entryPoints: [fileURLToPath(new URL("../src/PortfolioContent.tsx", import.meta.url))],
  bundle: true, write: false, platform: "node", format: "esm", jsx: "automatic",
});
const { default: PortfolioContent } = await import(`data:text/javascript;base64,${Buffer.from(compiled.outputFiles[0].text).toString("base64")}`);

const render = (section, locale = "ko") => renderToStaticMarkup(React.createElement(PortfolioContent, { section, locale }));

test("unchanged sections preserve the previously deployed text and markup", () => {
  for (const section of ["SKILL SET"]) {
    assert.equal(render(section), baseline[section], section);
  }
});

test("profile shows Lightcode last and a six-month freelance period", () => {
  const html = render("PROFILE");
  for (const [, text] of baseline.PROFILE.matchAll(/>([^<>]+)</g)) {
    const expected = text.replace("프리랜서 | 현재", "프리랜서 | 총 6개월");
    assert.ok(html.includes(`>${expected}<`), text);
  }
  assert.ok(html.includes("일본 (주) 라이트코드 | 2026.02. ~ 현재"));
  assert.match(html, /게임 프로그래머[\s\S]*Game Programmer[\s\S]*일본 \(주\) 라이트코드/);
  assert.ok(!html.includes("프리랜서 | 현재"));
  assert.ok(html.indexOf("프리랜서 | 총 6개월") < html.indexOf("일본 (주) 라이트코드 | 2026.02. ~ 현재"));
});

test("all locales render every section, preserving headings, technology names and links", () => {
  for (const locale of ["ko", "ja", "en"]) {
    for (const section of Object.keys(baseline)) {
      const html = render(section, locale);
      assert.ok(html.includes(`>${section}<`));
      if (locale !== "ko") assert.ok(!/[가-힣]/.test(html), `${locale}: ${section}`);
    }
    assert.ok(render("TIMELINE", locale).includes("Unity"));
    assert.ok(render("CONTACT", locale).includes('href="mailto:oomooru.dev@gmail.com"'));
    assert.ok(render("PROJECT", locale).includes('href="https://drawstates.win/ko/calculator/"'));
    assert.equal(render("SKILL SET", locale), baseline["SKILL SET"]);
  }
  assert.ok(render("PROFILE", "ja").includes("計6か月"));
  assert.ok(render("PROFILE", "en").includes("Freelance | 6 months"));
  assert.ok(render("PROJECT", "ja").includes("初動確率計算ツール"));
  assert.ok(render("PROJECT", "en").includes("Opening Hand Probability Calculator"));
});

test("timeline retains previous entries and adds the requested end date and employer", () => {
  const html = render("TIMELINE");
  for (const [, text] of baseline.TIMELINE.matchAll(/>([^<>]+)</g)) {
    assert.ok(html.includes(`>${text.replace("2025 Portfolio", "2026 Portfolio")}<`), text);
  }
  assert.match(html, /2025\.06\.[\s\S]*~ 2026\.01\.[\s\S]*프리랜스 및 개인 개발[\s\S]*2026\.02\.[\s\S]*일본 \(주\) 라이트코드 입사/);
});

test("project and contact provide the service and mail links", () => {
  const project = render("PROJECT");
  const contact = render("CONTACT");
  assert.ok(project.includes('href="https://drawstates.win/ko/calculator/"'));
  assert.ok(project.includes("개인 개발 서비스"));
  assert.ok(project.includes("DrawState · 초동 확률 계산기"));
  assert.ok(contact.includes('href="mailto:oomooru.dev@gmail.com"'));
  assert.ok(contact.includes("<svg"));
  assert.ok(contact.includes(">oomooru.dev@gmail.com</span>"));
  assert.ok(!project.includes("임시 텍스트"));
  assert.ok(!contact.includes("임시 텍스트"));
});
