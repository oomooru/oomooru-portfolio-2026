import assert from "node:assert/strict";
import { test } from "node:test";
import { clampScroll, particleCount, PARTICLE_RADIUS, wrap } from "../src/particleMath.ts";

test("bounce values cannot escape the document scroll range", () => {
  assert.equal(clampScroll(-120, 3000), 0);
  assert.equal(clampScroll(4000, 3000), 3000);
  assert.equal(clampScroll(123.5, 3000), 123.5);
  assert.equal(clampScroll(100, 0), 0);
});

test("particles stay in bounds after either scroll direction or large jumps", () => {
  for (const height of [400, 844, 1080]) {
    for (const velocity of [-12, 0, 12]) {
      for (const scrollDelta of [-10000, -844, 0, 844, 10000]) {
        const y = wrap(200 + velocity / 60 - scrollDelta * 0.8, height);
        assert.ok(y >= -PARTICLE_RADIUS && y < height + PARTICLE_RADIUS);
      }
    }
  }
  assert.ok(Math.abs(wrap(wrap(200 - 3000 * 0.8, 844) + 3000 * 0.8, 844) - 200) < 1e-9);
});

test("mobile and desktop use the same CSS-pixel density with a large-screen cap", () => {
  for (const [width, height] of [[390, 844], [844, 390], [1440, 900], [1920, 1080]]) {
    assert.ok(Math.abs(particleCount(width, height) - width * height / 20000) <= 0.5);
  }
  assert.equal(particleCount(7680, 4320), 160);
});
