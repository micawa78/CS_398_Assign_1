// mergeIntervals2.js
// Refactored solution using pre-sorting for O(n log n) performance.
// Sort intervals by start time, then make a single pass: if the current
// interval overlaps or touches the last merged one, extend it; otherwise
// push a new entry.

export function mergeIntervals2(intervals) {
  if (intervals.length === 0) return [];

  // Copy and sort by start time — does not mutate the input
  const sorted = intervals.slice().sort((a, b) => a[0] - b[0]);
  const result = [sorted[0].slice()];

  for (let i = 1; i < sorted.length; i++) {
    const current = sorted[i];
    const last = result[result.length - 1];

    if (current[0] <= last[1]) {
      // Overlaps or touches: extend the last merged interval if needed
      last[1] = Math.max(last[1], current[1]);
    } else {
      // No overlap: start a new merged interval
      result.push(current.slice());
    }
  }

  return result;
}
