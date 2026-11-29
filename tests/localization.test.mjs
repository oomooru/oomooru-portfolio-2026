import assert from "node:assert/strict";
import { test } from "node:test";
import { LOCALES, nextLocale, parseLocale, TRANSLATION_KEYS, translate } from "../src/localization.ts";

test("language selection cycles Korean, Japanese, English, Korean", () => {
  let locale = "ko";
  for (const expected of ["ja", "en", "ko", "ja"]) {
    locale = nextLocale(locale);
    assert.equal(locale, expected);
  }
});

test("unavailable or invalid stored preferences fall back to Korean", () => {
  for (const value of [null, "", "unknown", "KO", "<script>"]) assert.equal(parseLocale(value), "ko");
  for (const locale of LOCALES) assert.equal(parseLocale(locale), locale);
});

test("every translated phrase exists in all three languages", () => {
  for (const key of TRANSLATION_KEYS) {
    for (const locale of LOCALES) {
      assert.ok(translate(locale, key).trim().length > 0, `${locale}: ${key}`);
    }
  }
});
