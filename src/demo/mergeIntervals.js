// mergeIntervals.js
// PROBLEM: Given a list of time intervals like [1,3], [2,6], [8,10],[9,10], [15,18], return the merged intervals
// ASSSUMPTIONS ABOUT INPUT: intervals are integers, non-zero, and the input list may have duplicates and is in no particular order
// ASSUMPTION: don't mutate the input list
// ASSUMPTIONS ABOUT REQUIREMENTS: merging means any intervals that overlap without gaps should be merged, e.g. [3,4] merges with [4,5]
// ASSUMPTIONS ABOUT OUTPUT: the returned merged list of intervals should not have duplicates and may be in any order also
// IMPLEMENTATION: start by copying the list. Then starting with the first interval and compare it to all the others until you find an overlap
// , in which case replace the first interval with the merge of it and its overlap, and repeat until you go through the entire list with no merges. Then return the result list.

export function mergeIntervals(intervals) {
  // Copy the list so we don't mutate the input
  const result = intervals.map(interval => [...interval]);

  let anyMerged = true;
  while (anyMerged) {
    anyMerged = false;

    outer:
    for (let i = 0; i < result.length; i++) {
      for (let j = i + 1; j < result.length; j++) {
        const [a, b] = result[i];
        const [c, d] = result[j];

        // Intervals overlap (or touch) when neither is strictly before the other
        if (a <= d && c <= b) {
          // Merge j into i, then remove j
          result[i] = [Math.min(a, c), Math.max(b, d)];
          result.splice(j, 1);
          anyMerged = true;
          break outer; // restart the scan from the beginning
        }
      }
    }
  }

  return result;
}