// mergeIntervals2.test.js
import { assertDeepEqual, test } from "../toolkit/test.js";
import { mergeIntervals2 } from "./mergeIntervals2.js";

export function runTests() {
  test("mergeIntervals2 merges overlapping and touching intervals", () => {
    const result = mergeIntervals2([[1, 3], [9, 10], [2, 6], [8, 10], [15, 18]]);
    // Sort-first guarantees output is already sorted by start
    assertDeepEqual(result, [[1, 6], [8, 10], [15, 18]]);
  });

  test("mergeIntervals2 merges touching intervals (no gap)", () => {
    const result = mergeIntervals2([[3, 4], [4, 5]]);
    assertDeepEqual(result, [[3, 5]]);
  });
}
