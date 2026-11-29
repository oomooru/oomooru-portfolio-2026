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

test("every section preserves the previously deployed text and markup", () => {
  for (const [section, html] of Object.entries(baseline)) {
    assert.equal(renderToStaticMarkup(React.createElement(PortfolioContent, { section })), html, section);
  }
});
