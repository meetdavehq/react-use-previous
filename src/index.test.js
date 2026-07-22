import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const src = readFileSync(join(dirname(fileURLToPath(import.meta.url)), "index.js"), "utf8");

describe("usePrevious", () => {
  it("uses ref + effect pattern", () => {
    assert.match(src, /export function usePrevious/);
    assert.match(src, /useRef/);
    assert.match(src, /useEffect/);
    assert.match(src, /ref\.current = value/);
  });
});
