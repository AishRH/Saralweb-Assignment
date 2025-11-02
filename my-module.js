/**
 * Merges discontinuous time ranges within a given threshold.
 * 
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */

const mergeTimeRanges = (ranges, threshold) => {
  if (!Array.isArray(ranges) || ranges.length === 0) return [];

  // Step 1: Sort ranges by start time
  const sorted = ranges.slice().sort((a, b) => a[0] - b[0]);

  // Step 2: Initialize result with first range
  const merged = [];
  let [currentStart, currentEnd] = sorted[0];

  // Step 3: Iterate and merge
  for (let i = 1; i < sorted.length; i++) {
    const [nextStart, nextEnd] = sorted[i];

    // If overlapping or within threshold, merge
    if (nextStart <= currentEnd || nextStart - currentEnd <= threshold) {
      currentEnd = Math.max(currentEnd, nextEnd);
    } else {
      // Push completed range
      merged.push([currentStart, currentEnd]);
      // Start new range
      currentStart = nextStart;
      currentEnd = nextEnd;
    }
  }

  // Step 4: Push the last merged range
  merged.push([currentStart, currentEnd]);

  return merged;
};

module.exports = {
  mergeTimeRanges
};
