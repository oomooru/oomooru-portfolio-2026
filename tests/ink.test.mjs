import assert from "node:assert/strict";
import { test } from "node:test";
import { inkPath, inkSize } from "../src/inkMath.ts";

test("ink expands monotonically and covers desktop, mobile and ultrawide viewports", () => {
  for (const [width, height] of [[390, 844], [844, 390], [1440, 900], [3440, 1440]]) {
    assert.equal(inkSize(width, height, -0.2).radius, Math.max(25, width * 0.025));
    let previous = 0;
    for (let p = 0; p <= 1; p += 0.01) {
      const { radius, growth } = inkSize(width, height, p);
      assert.ok(radius >= previous);
      assert.ok(growth >= 0 && growth <= 1);
      previous = radius;
    }
    const full = inkSize(width, height, 0.3);
    assert.ok(full.radius > Math.hypot(width, height) / 2);
    assert.deepEqual(full, inkSize(width, height, 1));
    assert.deepEqual(inkSize(width, height, 0), inkSize(width, height, -1));
  }
});

test("ink curves stay finite and closed while breathing, stretching and expanding", () => {
  for (const radius of [25, 36, 700, 1900]) {
    for (const time of [0, 0.25, 4, 300]) {
      const path = inkPath(720, 450, radius, time, 0.05, 0.13, Math.PI / 4);
      assert.ok(path.startsWith("M ") && path.endsWith(" Z"));
      assert.equal((path.match(/ C /g) ?? []).length, 16);
      assert.ok(!/NaN|Infinity|undefined/.test(path));
    }
    // Reduced motion: no time-dependent wobble or stretch.
    assert.equal(inkPath(720, 450, radius, 0, 0, 0, 0), inkPath(720, 450, radius, 500, 0, 0, 0));
  }
});
