import assert from "node:assert/strict"
import test from "node:test"
import { istanbulYear } from "./istanbul-year.ts"

test("footer year changes at midnight in Istanbul", () => {
  assert.equal(istanbulYear(new Date("2026-12-31T20:59:59Z")), "2026")
  assert.equal(istanbulYear(new Date("2026-12-31T21:00:00Z")), "2027")
  assert.equal(istanbulYear(new Date("2027-12-31T21:00:00Z")), "2028")
})
