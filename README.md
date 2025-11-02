# Merge Discontinuous Time Ranges

## 📘 Problem Description
This Node.js module merges discontinuous time ranges into sorted, non-overlapping intervals, treating small gaps (below a given threshold) as continuous.

Each range is represented as `[start, end)` where:
- `start` and `end` are UNIX timestamps in milliseconds.
- The range includes `start` and excludes `end`.
- Ranges may overlap, touch, or be separated by small gaps.

---

## 🧠 Logic
1. Sort all ranges by their start time.
2. Merge ranges if:
   - They overlap, **or**
   - The gap between them is less than or equal to the given `threshold`.
3. Return the merged, sorted, non-overlapping list of ranges.

---

## ⚙️ Installation & Usage

1. Clone or download this repository.
2. Place your `my-module.js` file in the same directory.
3. Create a test file (e.g. `test.js`) to import and test the module.

### Example test file (`test.js`):
```js
const { mergeTimeRanges } = require('./my-module.js');

const ranges = [
  [1000, 2000],
  [2500, 4000],
  [3900, 4100],
  [8000, 9000],
  [9050, 9500]
];
const threshold = 200;

console.log(mergeTimeRanges(ranges, threshold));
