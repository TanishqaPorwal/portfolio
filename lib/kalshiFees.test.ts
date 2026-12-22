import { test } from "node:test";
import assert from "node:assert/strict";
import { makerFeeCents, parseWhole, takerFeeCents, takerFeePercent } from "./kalshiFees.ts";

// Test cases from the case-study brief. The first row matches the deck.
const cases: [contracts: number, price: number, taker: number, maker: number][] = [
  [100, 50, 175, 44],
  [100, 10, 63, 16],
  [100, 90, 63, 16],
  [10, 25, 14, 4],
  [1, 50, 2, 1],
];

for (const [C, p, taker, maker] of cases) {
  test(`${C} contracts at ${p}¢ → taker ${taker}¢, maker ${maker}¢`, () => {
    assert.equal(takerFeeCents(C, p), taker);
    assert.equal(makerFeeCents(C, p), maker);
  });
}

test("taker fee percent of contract cost", () => {
  assert.equal(takerFeePercent(100, 50), 3.5);
});

test("parseWhole rejects bad input instead of producing NaN", () => {
  assert.equal(parseWhole("50", 1, 99), 50);
  assert.equal(parseWhole(" 1,000 ", 1, 10000), 1000);
  for (const bad of ["", "abc", "0", "100", "2.5", "-3", "1e3"]) assert.equal(parseWhole(bad, 1, 99), null, bad);
});
