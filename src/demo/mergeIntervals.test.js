// mergeIntervals.test.js
import { assertDeepEqual, test } from "../toolkit/test.js";
import { mergeIntervals } from "./mergeIntervals.js";

export function runTests() {
  test("mergeIntervals merges overlapping and touching intervals", () => {
    const result = mergeIntervals([[1, 3], [9, 10], [2, 6], [8, 10], [15, 18]]);
    // Sort both by start so order doesn't matter
    const sorted = result.slice().sort((a, b) => a[0] - b[0]);
    assertDeepEqual(sorted, [[1, 6], [8, 10], [15, 18]]);
  });

  test("mergeIntervals merges touching intervals (no gap)", () => {
    const result = mergeIntervals([[3, 4], [4, 5]]);
    assertDeepEqual(result, [[3, 5]]);
  });
}
