### [Leetcode 15. 3Sum](https://leetcode.com/problems/3sum/description/)

---

### Problem Statement

Given an integer array `nums`, return all the triplets `[nums[i], nums[j], nums[k]]` such that:
- `i != j`, `i != k`, and `j != k`
- `nums[i] + nums[j] + nums[k] == 0`

Notice that the solution set must **not contain duplicate triplets**.

**Example 1:**
```
Input: nums = [-1,0,1,2,-1,-4]
Output: [[-1,-1,2],[-1,0,1]]
Explanation:
nums[0] + nums[1] + nums[2] = (-1) + 0 + 1 = 0.
nums[1] + nums[2] + nums[4] = 0 + 1 + (-1) = 0.
nums[0] + nums[3] + nums[4] = (-1) + 2 + (-1) = 0.
The distinct triplets are [-1,0,1] and [-1,-1,2].
Notice that the order of the output and the order of the triplets does not matter.
```

**Example 2:**
```
Input: nums = [0,1,1]
Output: []
Explanation: The only possible triplet does not sum up to 0.
```

**Example 3:**
```
Input: nums = [0,0,0]
Output: [[0,0,0]]
Explanation: The only possible triplet sums up to 0.
```

**Constraints:**
- `3 <= nums.length <= 3000`
- `-10^5 <= nums[i] <= 10^5`

---

### Understanding the Problem

You're given a pile of numbers. You need to find **every group of 3 different positions** in that pile whose values add up to exactly `0`.

Two extra rules make this trickier than it first sounds:
1. You can't reuse the same *position* twice in one triplet (but the same *value* appearing at two different positions is fine — e.g. `[-1, -1, 2]` is valid because the two `-1`s come from different spots in the array).
2. The final answer must have **no duplicate triplets** — if two different position-combinations produce the same three values (like `[0, 1, -1]` and `[1, -1, 0]`), you only report it **once**.

So really there are two separate jobs bundled into one problem: **find all valid triplets**, and **de-duplicate them**.

---

### Building Intuition Using an Example

Let's use `nums = [-1,0,1,2,-1,-4]`.

The most direct way to think about it: **pick a first number, then find every pair of the remaining numbers that sums to the negative of it.** That's just [Two Sum](https://leetcode.com/problems/two-sum/) in disguise — if `nums[i] + nums[j] + nums[k] = 0`, then `nums[j] + nums[k] = -nums[i]`.

```
index:   0    1    2    3    4    5
value:  -1    0    1    2   -1   -4
```

- Fix `i = 0` (value `-1`). We need two *other* numbers that sum to `1` (since `-(-1) = 1`).
  - Check all pairs after index 0: `(0,1)→1`, `(0,-1)`... wait, we need pairs from indices `1..5`. Checking every pair: `0+1=1` ✅ → triplet `[-1,0,1]`. `0+2=2` ✗. `0+(-1)=-1` ✗. `0+(-4)=-4` ✗. `1+2=3` ✗. `1+(-1)=0` ✗. `1+(-4)=-3` ✗. `2+(-1)=1` ✅ → triplet `[-1,2,-1]` (same values as `[-1,-1,2]`). `2+(-4)=-2` ✗. `(-1)+(-4)=-5` ✗.
- Fix `i = 1` (value `0`). Need two numbers summing to `0`, from indices `2..5`: `1+2=3` ✗, `1+(-1)=0` ✅ → triplet `[0,1,-1]` (same values as `[-1,0,1]`, a duplicate!), `1+(-4)=-3` ✗, `2+(-1)=1` ✗, `2+(-4)=-2` ✗, `(-1)+(-4)=-5` ✗.
- ...and so on for `i = 2, 3, 4`.

Two things jump out from this walkthrough:
1. **The "brute force" idea is naturally three nested loops** (or equivalently, fix one number and brute-force Two Sum on the rest) — checking every possible triplet directly.
2. **Duplicates show up constantly** — `[-1,0,1]` got found starting from `i=0` AND `i=1`. We need a clean way to avoid reporting the same triplet twice.

**The key trick that solves both the speed problem and the duplicate problem at once: sort the array first.**

Once sorted, `nums = [-4,-1,-1,0,1,2]`:
```
index:   0    1    2    3    4    5
value:  -4   -1   -1    0    1    2
```

Now two nice things happen:
- **Duplicates become adjacent.** The two `-1`s sit right next to each other. If we always skip re-using a value we've *already tried* as our "fixed" first number (by checking `nums[i] === nums[i-1]`), we never generate the same triplet's starting point twice.
- **The inner "find a pair summing to `-nums[i]`" search becomes a sorted two-pointer search** (just like Two Sum II) instead of a brute-force nested loop. Fix `i`, then use `left = i+1` and `right = n-1`: if the running sum is too small, move `left` up (to a bigger value); if too big, move `right` down (to a smaller value); if it's exactly `0`, record the triplet and carefully skip past any duplicate values on both sides before continuing.

Walking through `i = 0` (value `-4`) with `left=1, right=5`:
- `nums[0]+nums[1]+nums[5] = -4-1+2 = -3` → too small → `left++`
- `nums[0]+nums[2]+nums[5] = -4-1+2 = -3` → still too small → `left++`
- `nums[0]+nums[3]+nums[5] = -4+0+2 = -2` → too small → `left++`
- `nums[0]+nums[4]+nums[5] = -4+1+2 = -1` → too small → `left++`, now `left === right` → stop.

No triplet found for `i=0`. Move to `i=1` (value `-1`), `left=2, right=5`:
- `nums[1]+nums[2]+nums[5] = -1-1+2 = 0` ✅ → record `[-1,-1,2]`. Move `left++`, `right--` → `left=3, right=4`. Check for duplicates: `nums[3]=0` is not equal to `nums[2]=-1`, and `nums[4]=1` is not equal to `nums[5]=2`, so no extra skip needed.
- `nums[1]+nums[3]+nums[4] = -1+0+1 = 0` ✅ → record `[-1,0,1]`. Move `left++`, `right--` → `left=4, right=3` → `left >= right` → stop.

Move to `i=2` (value `-1`) — but `nums[2] === nums[1]` (both `-1`), so **skip this `i` entirely** (already covered by `i=1`).

Move to `i=3` (value `0`), `left=4, right=5`:
- `nums[3]+nums[4]+nums[5] = 0+1+2 = 3` → too big → `right--`, now `left === right` → stop.

We stop the outer loop once `i` reaches `n-2` (no room for two numbers after it). Final answer: `[[-1,-1,2],[-1,0,1]]` — matches the expected output, with zero duplicates and no extra work needed to filter them out afterward.

**Brute Force Idea:** Try every possible triplet `(i, j, k)` directly with three nested loops (or a Two-Sum-style hash set for the inner pair), then de-duplicate using sorted triplets skipped by value.

**Optimized Idea:** Sort the array once. Fix the first number `i`, and use a **two-pointer sweep** (`left`, `right`) over the *remaining sorted sub-array* to find pairs summing to `-nums[i]` — skipping duplicate values for `i`, `left`, and `right` as we go, so no post-processing de-duplication step is ever needed.

---

### Brute Force Approach — Recursion

The recursive brute force mirrors the three-nested-loop idea, but expressed as: "fix `i`, then check every pair `(j, k)` after it, then recurse on `i+1`." It's the exact same amount of work as the loop version — just organized as calls instead of loops.

#### Algorithm Steps

1. Sort `nums` first — this makes duplicate values sit next to each other, which is what lets us skip them cheaply.
2. Define `solve(i)`: handles everything involving triplets that start at index `i`.
3. **Base case:** if `i >= n - 2`, there's no room left for a `j` and `k` after it — stop.
4. If `nums[i]` is the same value as `nums[i-1]`, we've already fully explored this starting value in a previous call — skip straight to `solve(i+1)`.
5. Otherwise, loop `j` from `i+1` to `n-2`, and for each `j`, loop `k` from `j+1` to `n-1` — skipping `j` or `k` values that repeat the previous `j`/`k` we already tried (to avoid duplicate triplets).
6. For every `(i, j, k)`, if `nums[i]+nums[j]+nums[k] === 0`, record the triplet.
7. After the double loop finishes, recurse: `solve(i+1)`.
8. Kick off with `solve(0)`.

#### Code

```js
var threeSum = function (nums) {
    const n = nums.length;
    nums = [...nums].sort((a, b) => a - b);
    const result = [];

    function solve(i) {
        if (i >= n - 2) return;

        if (i > 0 && nums[i] === nums[i - 1]) {
            solve(i + 1);
            return;
        }

        for (let j = i + 1; j < n - 1; j++) {
            if (j > i + 1 && nums[j] === nums[j - 1]) continue;

            for (let k = j + 1; k < n; k++) {
                if (k > j + 1 && nums[k] === nums[k - 1]) continue;

                if (nums[i] + nums[j] + nums[k] === 0) {
                    result.push([nums[i], nums[j], nums[k]]);
                }
            }
        }

        solve(i + 1);
    }

    solve(0);
    return result;
};
```

#### Line-by-Line Code Explanation

```js
var threeSum = function (nums) {
    const n = nums.length;
    nums = [...nums].sort((a, b) => a - b);
    const result = [];
```
- Save the length, sort a **copy** of the array numerically (never mutate the caller's array unnecessarily, and `sort()` defaults to lexicographic order which breaks on negative numbers), and set up the answer list.

```js
    function solve(i) {
        if (i >= n - 2) return;
```
- `solve(i)` handles all triplets whose *smallest* index is `i`. **Base case:** if there aren't at least 2 elements left after `i`, no triplet can start here — stop recursing.

```js
        if (i > 0 && nums[i] === nums[i - 1]) {
            solve(i + 1);
            return;
        }
```
- If this value of `nums[i]` is identical to the previous one we already fixed as `i`, every triplet startable here was already found in that earlier call — skip ahead without redoing the work.

```js
        for (let j = i + 1; j < n - 1; j++) {
            if (j > i + 1 && nums[j] === nums[j - 1]) continue;
```
- Try every second element `j` after `i`. Skip repeated values of `j` (except the very first `j` we try for this `i`) to avoid duplicate triplets like picking two different indices that both hold the value `-1` right after each other.

```js
            for (let k = j + 1; k < n; k++) {
                if (k > j + 1 && nums[k] === nums[k - 1]) continue;
```
- Try every third element `k` after `j`, with the same duplicate-skipping rule.

```js
                if (nums[i] + nums[j] + nums[k] === 0) {
                    result.push([nums[i], nums[j], nums[k]]);
                }
```
- If the three values sum to zero, we found a valid triplet — record it.

```js
        solve(i + 1);
    }

    solve(0);
    return result;
};
```
- Once every `(j, k)` pair for this `i` has been checked, move on to the next starting index. Kick everything off from `i = 0`.

#### Dry Run — Brute Force (Recursive)

##### Example 1: `nums = [-1,0,1,2,-1,-4]` → sorted: `[-4,-1,-1,0,1,2]` (`n = 6`)

**`solve(0)`** — `nums[0] = -4`, no previous `i` to compare:

| j | nums[j] | k | nums[k] | sum | Triplet? |
|---|---|---|---|---|---|
| 1 | -1 | 2 | -1 | -4-1-1=-6 | ✗ |
| 1 | -1 | 3 | 0 | -4-1+0=-5 | ✗ |
| 1 | -1 | 4 | 1 | -4-1+1=-4 | ✗ |
| 1 | -1 | 5 | 2 | -4-1+2=-3 | ✗ |
| 2 | -1 | — | — | `nums[2]===nums[1]` | skip whole `j=2` |
| 3 | 0 | 4 | 1 | -4+0+1=-3 | ✗ |
| 3 | 0 | 5 | 2 | -4+0+2=-2 | ✗ |
| 4 | 1 | 5 | 2 | -4+1+2=-1 | ✗ |

No triplets from `i=0`. → `solve(1)`.

**`solve(1)`** — `nums[1] = -1`, `nums[0] = -4` (different, don't skip):

| j | nums[j] | k | nums[k] | sum | Triplet? |
|---|---|---|---|---|---|
| 2 | -1 | 3 | 0 | -1-1+0=-2 | ✗ |
| 2 | -1 | 4 | 1 | -1-1+1=-1 | ✗ |
| 2 | -1 | 5 | 2 | -1-1+2=**0** | ✅ `[-1,-1,2]` |
| 3 | 0 | 4 | 1 | -1+0+1=**0** | ✅ `[-1,0,1]` |
| 3 | 0 | 5 | 2 | -1+0+2=1 | ✗ |
| 4 | 1 | 5 | 2 | -1+1+2=2 | ✗ |

Found `[-1,-1,2]` and `[-1,0,1]`. → `solve(2)`.

**`solve(2)`** — `nums[2] = -1`, `nums[1] = -1` → **same as previous!** → skip entirely → `solve(3)`.

**`solve(3)`** — `nums[3] = 0`, `nums[2] = -1` (different):

| j | nums[j] | k | nums[k] | sum | Triplet? |
|---|---|---|---|---|---|
| 4 | 1 | 5 | 2 | 0+1+2=3 | ✗ |

No triplet. → `solve(4)`.

**`solve(4)`** — `i = 4`, `n - 2 = 4` → `i >= n-2` → **base case, stop.**

**Final result:** `[[-1,-1,2],[-1,0,1]]` ✅

##### Example 2: `nums = [0,1,1]` → sorted: `[0,1,1]` (`n = 3`)

**`solve(0)`** — `nums[0]=0`:

| j | nums[j] | k | nums[k] | sum | Triplet? |
|---|---|---|---|---|---|
| 1 | 1 | 2 | 1 | 0+1+1=2 | ✗ |

No triplet. → `solve(1)`. Now `i=1`, `n-2=1` → `i >= n-2` → **base case, stop.**

**Final result:** `[]` ✅

##### Example 3: `nums = [0,0,0]` → sorted: `[0,0,0]` (`n = 3`)

**`solve(0)`** — `nums[0]=0`:

| j | nums[j] | k | nums[k] | sum | Triplet? |
|---|---|---|---|---|---|
| 1 | 0 | 2 | 0 | 0+0+0=**0** | ✅ `[0,0,0]` |

Found `[0,0,0]`. → `solve(1)`. `i=1 >= n-2=1` → **base case, stop.**

**Final result:** `[[0,0,0]]` ✅

#### Time and Space Complexity — Brute Force (Recursive)

| | Complexity | Reasoning |
|---|---|---|
| **Time** | **O(n²)** (plus **O(n log n)** for the initial sort, dominated by `n²`) | For each of the `n` choices of `i`, we scan roughly `n` pairs `(j, k)` via the nested loop — that's `O(n²)` total pair checks. |
| **Space** | **O(n)** | The recursion `solve(i) → solve(i+1) → ...` chains `n` calls deep on the stack. The `result` array itself can hold up to `O(n²)` triplets in a pathological case, but that's part of the required output, not extra working space. |

---

### Brute Force Approach — Iterative (Three Nested Loops)

Same "check every triplet, skip duplicates via sorted adjacency" logic, written with plain loops instead of recursive calls.

#### Algorithm Steps

1. Sort `nums`.
2. Loop `i` from `0` to `n - 3`. Skip `i` if `nums[i] === nums[i-1]` (and `i > 0`).
3. Loop `j` from `i + 1` to `n - 2`. Skip `j` if `nums[j] === nums[j-1]` and `j > i + 1`.
4. Loop `k` from `j + 1` to `n - 1`. Skip `k` if `nums[k] === nums[k-1]` and `k > j + 1`.
5. If `nums[i] + nums[j] + nums[k] === 0`, record `[nums[i], nums[j], nums[k]]`.
6. Return the collected triplets.

#### Code

```js
var threeSumIterative = function (nums) {
    const n = nums.length;
    nums = [...nums].sort((a, b) => a - b);
    const result = [];

    for (let i = 0; i < n - 2; i++) {
        if (i > 0 && nums[i] === nums[i - 1]) continue;

        for (let j = i + 1; j < n - 1; j++) {
            if (j > i + 1 && nums[j] === nums[j - 1]) continue;

            for (let k = j + 1; k < n; k++) {
                if (k > j + 1 && nums[k] === nums[k - 1]) continue;

                if (nums[i] + nums[j] + nums[k] === 0) {
                    result.push([nums[i], nums[j], nums[k]]);
                }
            }
        }
    }

    return result;
};
```

#### Line-by-Line Code Explanation

```js
    for (let i = 0; i < n - 2; i++) {
        if (i > 0 && nums[i] === nums[i - 1]) continue;
```
- Try every possible first index, skipping any `i` whose value repeats the one right before it (already covered).

```js
        for (let j = i + 1; j < n - 1; j++) {
            if (j > i + 1 && nums[j] === nums[j - 1]) continue;
```
- Try every second index after `i`, with the same duplicate-value skip.

```js
            for (let k = j + 1; k < n; k++) {
                if (k > j + 1 && nums[k] === nums[k - 1]) continue;

                if (nums[i] + nums[j] + nums[k] === 0) {
                    result.push([nums[i], nums[j], nums[k]]);
                }
            }
        }
    }

    return result;
};
```
- Try every third index after `j`, skip duplicates, and record any triplet that sums to zero. Same exact logic as the recursive version — just three plain `for` loops instead of a loop nested inside a recursive call.

#### Dry Run — Brute Force (Iterative)

The values checked are identical to the recursive dry run above — same triplets, same order.

##### Example 1: `nums = [-4,-1,-1,0,1,2]`

`i=0` finds nothing (see table above). `i=1` finds `[-1,-1,2]` and `[-1,0,1]`. `i=2` is skipped (duplicate of `i=1`). `i=3` finds nothing. Loop ends at `i=4` (since `n-2=4`, loop condition `i<4` fails).

**Result:** `[[-1,-1,2],[-1,0,1]]` ✅

##### Example 2: `nums = [0,1,1]`

`i=0`: `j=1,k=2` → `0+1+1=2` ✗. Loop ends (`n-2=1`, so `i<1` only allows `i=0`).

**Result:** `[]` ✅

##### Example 3: `nums = [0,0,0]`

`i=0`: `j=1,k=2` → `0+0+0=0` ✅ → `[0,0,0]`. Loop ends.

**Result:** `[[0,0,0]]` ✅

#### Time and Space Complexity — Brute Force (Iterative)

| | Complexity | Reasoning |
|---|---|---|
| **Time** | **O(n²)** (plus `O(n log n)` sort, dominated by `n²`) | Three nested loops, but `k` never restarts from the same place across different `j` — across a fixed `i`, the total `(j,k)` pairs checked is still bounded by `O(n²)` in the worst case (same as choosing any pair from the remaining elements). |
| **Space** | **O(1)** extra (excluding the output) | No recursion stack — just loop counters. The `result` array is required output, not working space. |

---

### Deriving the Optimized Approach from the Brute Force

Look at what the innermost two loops (`j` and `k`) are actually doing once `i` and the sorted array are fixed: they're searching for **a pair of elements, from a sorted sub-array, that sum to a specific target** (`-nums[i]`). That is *exactly* the [Two Sum II](../Two_Sum_II_Input_Array_Is_Sorted/notes.md) problem — and we already know Two Sum II doesn't need a nested loop at all. It needs **two pointers, one at each end of the sorted sub-array**:

- If `nums[left] + nums[right]` is **too small**, the only way to increase it is to move `left` forward (to a bigger value) — moving `right` backward would only make the sum *smaller or equal*, never bigger. So it's always safe to advance `left` and never useful to retreat `right` first.
- If the sum is **too big**, symmetric logic says only retreating `right` can ever help.
- If the sum is **exactly right**, record it, then move **both** pointers inward — since the array is sorted with no duplicates being reused at that pair, and to search for other valid pairs elsewhere in the range.

This collapses the brute force's `O(n)` inner-loop-times-`O(n)` middle-loop (i.e. `O(n²)` work per fixed `i`, `O(n³)` overall if you imagine a true 3-nested-loop-without-any-skip version, or `O(n²)` for our skip-optimized version) down to just **`O(n)` work per fixed `i`** — giving `O(n²)` total instead of what would otherwise be a naive triple-nested-loop's `O(n³)`.

**Why does sorting also solve duplicates for free here?** Because with the array sorted:
- Skipping a repeated `nums[i]` (compared to `nums[i-1]`) means we never re-fix the same "first number" twice.
- Once we find a valid pair `(left, right)`, advancing past any further repeats of `nums[left]` or `nums[right]` before continuing the search means we never report the same triplet's values twice for this `i`.

No separate "put everything in a Set and de-duplicate at the end" step is needed — the skipping *during* the search already guarantees uniqueness.

---

### Optimized Approach — Two Pointers (Recursive / Top-Down)

#### Algorithm Steps

1. Sort `nums`.
2. Define `solve(i)`: finds all triplets starting at index `i` using a two-pointer sweep, then recurses to `i + 1`.
3. **Base case:** if `i >= n - 2`, stop (no room for `left`/`right` after it).
4. If `nums[i] === nums[i - 1]`, skip this `i` (already covered) and recurse straight to `solve(i + 1)`.
5. **Extra pruning:** if `nums[i] > 0`, then since the array is sorted, every number from here on is `≥ nums[i] > 0`, so no three of them can ever sum to `0` — stop entirely (don't even recurse further).
6. Set `left = i + 1`, `right = n - 1`.
7. While `left < right`: compute `sum = nums[i] + nums[left] + nums[right]`.
   - If `sum === 0`: record the triplet, then move `left++`, `right--`, and skip past any further duplicate values on both sides.
   - If `sum < 0`: `left++` (sum too small, need a bigger value).
   - If `sum > 0`: `right--` (sum too big, need a smaller value).
8. After the `while` loop ends, recurse: `solve(i + 1)`.
9. Kick off with `solve(0)`.

#### Code

```js
var threeSum = function (nums) {
    const n = nums.length;
    nums = [...nums].sort((a, b) => a - b);
    const result = [];

    function solve(i) {
        if (i >= n - 2) return;

        if (i > 0 && nums[i] === nums[i - 1]) {
            solve(i + 1);
            return;
        }

        if (nums[i] > 0) return;

        let left = i + 1;
        let right = n - 1;

        while (left < right) {
            const sum = nums[i] + nums[left] + nums[right];

            if (sum === 0) {
                result.push([nums[i], nums[left], nums[right]]);
                left++;
                right--;
                while (left < right && nums[left] === nums[left - 1]) left++;
                while (left < right && nums[right] === nums[right + 1]) right--;
            } else if (sum < 0) {
                left++;
            } else {
                right--;
            }
        }

        solve(i + 1);
    }

    solve(0);
    return result;
};
```

#### Line-by-Line Code Explanation

```js
    function solve(i) {
        if (i >= n - 2) return;
```
- Same base case as the brute force — no room left for two more numbers after `i`.

```js
        if (i > 0 && nums[i] === nums[i - 1]) {
            solve(i + 1);
            return;
        }
```
- Same duplicate-`i`-skip as the brute force.

> **Why do we need this block when `solve(i + 1)` is already called at the end of the function?**
>
> The key isn't `solve(i + 1)` — it's the **`return`** that comes after it. The `return` **skips the entire while loop** for that duplicate `i`, preventing duplicate triplets from being recorded.
>
> **Without the check** (sorted `[-4,-1,-1,0,1,2]`):
> ```
> solve(1): nums[1]=-1 → runs while loop → finds [-1,-1,2], [-1,0,1] → calls solve(2)
> solve(2): nums[2]=-1 → runs while loop → finds [-1,0,1] AGAIN ❌ → calls solve(3)
> ```
>
> **With the check:**
> ```
> solve(1): nums[1]=-1 → runs while loop → finds [-1,-1,2], [-1,0,1] → calls solve(2)
> solve(2): nums[2]=-1 === nums[1]=-1 → SKIP (return) → calls solve(3) directly, no while loop
> ```
>
> Both paths call `solve(i + 1)`, but without the early `return`, the while loop **still executes first** and produces duplicate results before moving on.

```js
        if (nums[i] > 0) return;
```
- **New pruning step.** The array is sorted, so if `nums[i]` itself is already positive, every element after it is `≥ nums[i] > 0` too. Three positive numbers can never sum to `0`. We can stop the *entire* search here — there's no point even trying `i+1, i+2, ...` since they'd only be even more positive.

```js
        let left = i + 1;
        let right = n - 1;
```
- Set up the two-pointer window: `left` starts right after `i`, `right` starts at the very end of the array.

```js
        while (left < right) {
            const sum = nums[i] + nums[left] + nums[right];
```
- Keep searching as long as the two pointers haven't met. Compute the current triplet's sum.

```js
            if (sum === 0) {
                result.push([nums[i], nums[left], nums[right]]);
                left++;
                right--;
                while (left < right && nums[left] === nums[left - 1]) left++;
                while (left < right && nums[right] === nums[right + 1]) right--;
```
- Found a valid triplet — record it. Move both pointers inward (a value can't be reused as both `left` and `right` for another distinct triplet with the same `i`). Then skip past any run of *identical* values on the new `left`/`right` positions, so the next iteration doesn't re-discover the exact same triplet with a different pair of indices.

> **Why can't the main `while (left < right)` loop handle duplicates on its own?**
>
> The main loop only checks whether the search window is still valid (pointer positions) — it knows nothing about **duplicate values**. Without the inner skipping loops, the same triplet can be recorded multiple times.
>
> **Example — `nums = [-2, 0, 0, 2, 2]`**
>
> `i = 0` (`nums[i] = -2`), `left = 1`, `right = 4`:
>
> | Step | left | right | nums[left] | nums[right] | sum | Action |
> |------|------|-------|------------|-------------|-----|--------|
> | 1 | 1 | 4 | 0 | 2 | -2+0+2=0 | ✅ record `[-2,0,2]` → `left=2, right=3` |
> | 2 | 2 | 3 | 0 | 2 | -2+0+2=0 | ❌ **DUPLICATE `[-2,0,2]`** recorded again! |
>
> `left < right` is still `true` at step 2, so the main loop keeps going — but `nums[2]=0` and `nums[3]=2` are the **same values** as before.
>
> **With the inner loops**, after step 1:
> - `while (nums[left] === nums[left - 1]) left++` → `nums[2]=0 === nums[1]=0` → skip, `left` becomes `3`
> - `while (nums[right] === nums[right + 1]) right--` → `nums[3]=2 === nums[4]=2` → skip, `right` becomes `2`
> - Now `left >= right`, so the main loop exits — no duplicate triplet.
>
> | Loop | Purpose |
> |------|---------|
> | `while (left < right)` | Controls **when to stop** searching |
> | Inner `while` for `left` | Skips duplicate left values — controls **what to visit** |
> | Inner `while` for `right` | Skips duplicate right values — controls **what to visit** |

```js
            } else if (sum < 0) {
                left++;
            } else {
                right--;
            }
        }
```
- If the sum is too small, the only way to raise it is to move `left` to a bigger value. If too big, move `right` to a smaller value. (Exactly the Two Sum II two-pointer rule.)

```js
        solve(i + 1);
    }

    solve(0);
    return result;
};
```
- Once this `i`'s window is fully searched, move on to the next starting index.

#### Dry Run 1 — Optimized (Recursive), `nums = [-1,0,1,2,-1,-4]`

Sorted: `[-4,-1,-1,0,1,2]` (`n = 6`)

**`solve(0)`** — `nums[0] = -4` (not `>0`, keep going). `left=1, right=5`:

| left | right | nums[left] | nums[right] | sum | Action |
|---|---|---|---|---|---|
| 1 | 5 | -1 | 2 | -4-1+2=-3 | too small → `left++` |
| 2 | 5 | -1 | 2 | -4-1+2=-3 | too small → `left++` |
| 3 | 5 | 0 | 2 | -4+0+2=-2 | too small → `left++` |
| 4 | 5 | 1 | 2 | -4+1+2=-1 | too small → `left++` → `left=5=right` → loop ends |

No triplet for `i=0`. → `solve(1)`.

**`solve(1)`** — `nums[1] = -1` (`nums[0]=-4`, different, don't skip; not `>0`). `left=2, right=5`:

| left | right | nums[left] | nums[right] | sum | Action |
|---|---|---|---|---|---|
| 2 | 5 | -1 | 2 | -1-1+2=0 | ✅ record `[-1,-1,2]` → `left=3, right=4`; check dup: `nums[3]=0≠nums[2]=-1`, `nums[4]=1≠nums[5]=2` → no extra skip |
| 3 | 4 | 0 | 1 | -1+0+1=0 | ✅ record `[-1,0,1]` → `left=4, right=3` → `left>=right` → loop ends |

Found `[-1,-1,2]`, `[-1,0,1]`. → `solve(2)`.

**`solve(2)`** — `nums[2]=-1`, `nums[1]=-1` → **duplicate `i`** → skip → `solve(3)`.

**`solve(3)`** — `nums[3]=0` (not `>0`). `left=4, right=5`:

| left | right | nums[left] | nums[right] | sum | Action |
|---|---|---|---|---|---|
| 4 | 5 | 1 | 2 | 0+1+2=3 | too big → `right--` → `left=4=right` → loop ends |

No triplet. → `solve(4)`. `i=4 >= n-2=4` → **base case, stop.**

**Final result:** `[[-1,-1,2],[-1,0,1]]` ✅

#### Dry Run 2 — Optimized (Recursive), `nums = [0,1,1]`

Sorted: `[0,1,1]` (`n = 3`)

**`solve(0)`** — `nums[0]=0` (not `>0`). `left=1, right=2`:

| left | right | nums[left] | nums[right] | sum | Action |
|---|---|---|---|---|---|
| 1 | 2 | 1 | 1 | 0+1+1=2 | too big → `right--` → `left=1=right` → loop ends |

No triplet. → `solve(1)`. `i=1 >= n-2=1` → **base case, stop.**

**Final result:** `[]` ✅

#### Dry Run 3 — Optimized (Recursive), `nums = [0,0,0]`

Sorted: `[0,0,0]` (`n = 3`)

**`solve(0)`** — `nums[0]=0` (not `>0`). `left=1, right=2`:

| left | right | nums[left] | nums[right] | sum | Action |
|---|---|---|---|---|---|
| 1 | 2 | 0 | 0 | 0+0+0=0 | ✅ record `[0,0,0]` → `left=2, right=1` → `left>=right` → loop ends |

Found `[0,0,0]`. → `solve(1)`. `i=1 >= n-2=1` → **base case, stop.**

**Final result:** `[[0,0,0]]` ✅

#### Dry Run 4 (extra coverage) — Optimized (Recursive), `nums = [-2,0,1,1,2]`

Sorted: `[-2,0,1,1,2]` (`n = 5`) — this example specifically exercises the **`right` duplicate-skip** branch and the **`nums[i] > 0` early exit**.

**`solve(0)`** — `nums[0]=-2` (not `>0`). `left=1, right=4`:

| left | right | nums[left] | nums[right] | sum | Action |
|---|---|---|---|---|---|
| 1 | 4 | 0 | 2 | -2+0+2=0 | ✅ record `[-2,0,2]` → `left=2, right=3`; check dup: `nums[2]=1≠nums[1]=0`, `nums[3]=1===nums[4]=2`? No, `nums[4]=2`, so `nums[3]=1≠2` → no skip needed here actually (re-check: right dup check compares `nums[right]` to `nums[right+1]` which was the *old* right, i.e. `nums[4]=2`; new `nums[right]=nums[3]=1≠2`, so no skip) |
| 2 | 3 | 1 | 1 | -2+1+1=0 | ✅ record `[-2,1,1]` → `left=3, right=2` → `left>=right` → loop ends |

Found `[-2,0,2]`, `[-2,1,1]`. → `solve(1)`.

**`solve(1)`** — `nums[1]=0`, `nums[0]=-2` (different, don't skip; not `>0`). `left=2, right=4`:

| left | right | nums[left] | nums[right] | sum | Action |
|---|---|---|---|---|---|
| 2 | 4 | 1 | 2 | 0+1+2=3 | too big → `right--` |
| 2 | 3 | 1 | 1 | 0+1+1=2 | too big → `right--` → `left=2=right` → loop ends |

No triplet. → `solve(2)`.

**`solve(2)`** — `nums[2]=1`. **`nums[2] > 0`** → **early exit! `return` immediately** — no recursion to `solve(3)` at all, since every remaining number is `≥ 1 > 0`.

**Final result:** `[[-2,0,2],[-2,1,1]]` ✅ — and notice the search stopped after `i=2` instead of grinding through `i=3` too, thanks to the `nums[i] > 0` pruning rule.

#### Time and Space Complexity — Optimized (Recursive)

| | Complexity | Reasoning |
|---|---|---|
| **Time** | **O(n²)** (plus `O(n log n)` sort, dominated by `n²`) | For each of the `n` choices of `i`, the two-pointer sweep does at most `O(n)` work (each step moves `left` or `right` by one, and they can only move toward each other `n` times total). `n` choices of `i` × `O(n)` work each = `O(n²)`. |
| **Space** | **O(n)** | The `solve(i) → solve(i+1) → ...` recursion chains up to `n` calls deep on the call stack. (The sort itself typically uses `O(log n)` extra space internally, which is dominated by the `O(n)` recursion depth.) |

> **Understanding the O(n²) time complexity**
>
> **Layer 1 — Outer recursion (`i`):** We try each index as the first element. That's up to `n` values of `i`.
>
> **Layer 2 — Inner two-pointer sweep:** For each `i`, `left` starts at `i+1` and `right` starts at `n-1`. On **every** iteration of the while loop, at least one pointer moves inward:
> - `sum === 0` → both move inward (`left++`, `right--`)
> - `sum < 0` → `left++`
> - `sum > 0` → `right--`
>
> The gap between `left` and `right` starts at most `n-2` and **shrinks by at least 1 every iteration**. So the while loop runs **at most ~n times** per `i`.
>
> **Putting it together:**
> ```
> n values of i  ×  ~n steps per two-pointer sweep  =  O(n²)
> ```
> The sort is O(n log n) which is smaller than n², so the overall complexity is **O(n²)**.
>
> **Why is this better than brute force O(n³)?**
>
> | Approach | How it picks the 3 numbers | Work |
> |----------|---------------------------|------|
> | Brute force | 3 nested loops: pick `i`, then `j`, then `k` independently | n × n × n = **O(n³)** |
> | Optimized | Pick `i`, then use **two pointers** to find `j` and `k` together in one pass | n × n = **O(n²)** |
>
> The trick is that the two-pointer technique finds the second AND third number in a **single O(n) pass** instead of two separate O(n) loops. The sorted order guarantees that moving `left` right increases the sum and moving `right` left decreases it, so you never need to backtrack.

---

### Optimized Approach — Iterative (Two Pointers)

#### Algorithm Steps

1. Sort `nums`.
2. Loop `i` from `0` to `n - 3`.
3. Skip `i` if `nums[i] === nums[i-1]` (and `i > 0`).
4. If `nums[i] > 0`, **break** out of the loop entirely (everything after is positive too).
5. Set `left = i + 1`, `right = n - 1`.
6. While `left < right`: compute the sum.
   - If `0`: record the triplet, move both pointers inward, skip duplicate values on both sides.
   - If negative: `left++`.
   - If positive: `right--`.
7. Return the collected triplets.

#### Code

```js
var threeSumIterative = function (nums) {
    const n = nums.length;
    nums = [...nums].sort((a, b) => a - b);
    const result = [];

    for (let i = 0; i < n - 2; i++) {
        if (i > 0 && nums[i] === nums[i - 1]) continue;
        if (nums[i] > 0) break;

        let left = i + 1;
        let right = n - 1;

        while (left < right) {
            const sum = nums[i] + nums[left] + nums[right];

            if (sum === 0) {
                result.push([nums[i], nums[left], nums[right]]);
                left++;
                right--;
                while (left < right && nums[left] === nums[left - 1]) left++;
                while (left < right && nums[right] === nums[right + 1]) right--;
            } else if (sum < 0) {
                left++;
            } else {
                right--;
            }
        }
    }

    return result;
};
```

#### Line-by-Line Code Explanation

```js
    for (let i = 0; i < n - 2; i++) {
        if (i > 0 && nums[i] === nums[i - 1]) continue;
        if (nums[i] > 0) break;
```
- Try every possible first index. Skip repeated `i` values. **Use `break` (not `continue` or `return`)** for the positive-number pruning — since we're in a plain loop now, `break` is the direct equivalent of the recursive version's early `return`.

```js
        let left = i + 1;
        let right = n - 1;

        while (left < right) {
            const sum = nums[i] + nums[left] + nums[right];

            if (sum === 0) {
                result.push([nums[i], nums[left], nums[right]]);
                left++;
                right--;
                while (left < right && nums[left] === nums[left - 1]) left++;
                while (left < right && nums[right] === nums[right + 1]) right--;
            } else if (sum < 0) {
                left++;
            } else {
                right--;
            }
        }
    }

    return result;
};
```
- Identical two-pointer sweep logic to the recursive version, just running inside the outer `for` loop instead of being kicked off again via `solve(i + 1)`.

#### Dry Run 1 — Optimized (Iterative), `nums = [-4,-1,-1,0,1,2]`

Identical step-by-step values to the recursive dry run 1 above — `i=0` finds nothing, `i=1` finds `[-1,-1,2]` and `[-1,0,1]`, `i=2` is skipped (duplicate), `i=3` finds nothing, loop ends at `i=4` (`i < n-2=4` fails).

**Result:** `[[-1,-1,2],[-1,0,1]]` ✅

#### Dry Run 2 — Optimized (Iterative), `nums = [0,1,1]`

`i=0`: not skipped, `nums[0]=0` not `>0`. `left=1,right=2`: `sum=2` too big → `right--` → loop ends. No triplet. Outer loop ends (`n-2=1`).

**Result:** `[]` ✅

#### Dry Run 3 — Optimized (Iterative), `nums = [0,0,0]`

`i=0`: `left=1,right=2`: `sum=0` ✅ → record `[0,0,0]`, `left=2,right=1` → loop ends. Outer loop ends (`n-2=1`).

**Result:** `[[0,0,0]]` ✅

#### Dry Run 4 (extra coverage) — Optimized (Iterative), `nums = [-2,0,1,1,2]`

`i=0` (`-2`): finds `[-2,0,2]` and `[-2,1,1]` (identical steps to the recursive dry run 4). `i=1` (`0`): finds nothing. `i=2`: `nums[2]=1 > 0` → **`break`** — the loop terminates immediately instead of continuing to `i=3`.

**Result:** `[[-2,0,2],[-2,1,1]]` ✅

#### Time and Space Complexity — Optimized (Iterative)

| | Complexity | Reasoning |
|---|---|---|
| **Time** | **O(n²)** (plus `O(n log n)` sort, dominated by `n²`) | Same reasoning as the recursive version: `n` choices of `i`, each doing an `O(n)` two-pointer sweep. |
| **Space** | **O(1)** extra (excluding output and the sort's internal space) | No recursion — just `i`, `left`, `right`, and `sum` as plain variables, regardless of input size. |

---

### Comparison: Brute Force vs Optimized

| | Brute Force (Nested Loops / Recursion) | Optimized (Sort + Two Pointers) |
|---|---|---|
| **Time** | O(n²) — but actually visiting every `(j,k)` pair per `i` via a loop within a loop | **O(n²)** — same overall order, but each fixed `i` costs only a linear `O(n)` two-pointer sweep instead of a nested loop, and the `nums[i] > 0` pruning can skip large tails of work in practice |
| **Space** | O(n) recursive (call stack) / O(1) iterative | **O(n)** recursive (call stack) / **O(1)** iterative — same as brute force |
| **Approach** | For each `i`, try every pair `(j, k)` after it directly. | For each `i`, use two pointers on the sorted remainder to find pairs summing to `-nums[i]` in one linear sweep. |
| **De-duplication** | Achieved by comparing to the *previous* `i`/`j`/`k` values in sorted order — same technique used in both. | Same technique, but applied to `i`, `left`, and `right` — no separate cleanup pass needed either way. |
| **Key idea** | "Check every pair for this first number." | "Once sorted, finding a pair summing to a target is a Two Sum II problem — solve it in one linear pass instead of a nested loop." |
| **Practical difference** | The middle+inner loop combo is still conceptually `O(n)` × `O(n)` work when *not* skip-optimized (that's the un-skipped triple-nested-loop version, `O(n³)` in the naive worst case before any pruning); with the skip logic applied it lands at the same `O(n²)` as the optimized version, but the two-pointer version additionally prunes entire ranges of `i` for free via `nums[i] > 0`. | Cleaner code, same asymptotic bound as the well-optimized brute force, extra pruning opportunity, and it directly reuses the well-known Two Sum II pattern as a mental shortcut. |

> **Summary:** Both approaches share the same "fix one number, then solve a 2-element sub-problem" backbone. The brute force solves that sub-problem by literally trying every pair (`O(n)` more work than necessary per `i`, if you compare a nested loop against a two-pointer sweep for finding one target-sum pair). The optimized approach recognizes the sub-problem is Two Sum II on a sorted array, which is solvable in **one linear pass with two pointers**, and additionally exploits the sorted order to add an early-exit rule (`nums[i] > 0`) that the unsorted brute force could never safely use.

---

### Pattern Identification — Recognizing This Problem Family

3Sum is the textbook example of the **"Fix One, Reduce to Two Pointers"** pattern — turning a `k`-element search problem into a `(k-1)`-element two-pointer problem by pinning down one variable at a time.

#### How to Recognize It

Ask these questions. If most answers are "yes," this pattern likely applies:

1. **Are you looking for a fixed number of elements (`k` of them) whose combination hits some target** (a sum, product, or other combinable value)?
   (Here: exactly 3 numbers summing to `0`.)
2. **Would fixing just one of those elements turn the remaining search into a problem you already know how to solve fast** — especially a **Two Sum**-shaped problem?
   (Here: fixing `nums[i]` turns "find 3 numbers summing to 0" into "find 2 numbers summing to `-nums[i]`" — exactly [Two Sum II](../Two_Sum_II_Input_Array_Is_Sorted/notes.md).)
3. **Can the array be sorted without breaking the problem** (i.e., you care about the *values*, not their original positions/order)?
   (Sorting is what makes both the two-pointer trick *and* the duplicate-skipping trick possible.)
4. **Does the problem explicitly ask you to avoid duplicate results** (as opposed to duplicate *indices*, which is usually already disallowed)?
   (A strong signal that sorting + adjacent-skip is the intended de-duplication mechanism, rather than a `Set` of stringified triplets.)

#### The Mental Template

```
sort(nums)

for i in 0 .. n-3:
    if nums[i] == nums[i-1]: continue         // skip duplicate "fixed" value
    if <early-exit condition holds>: break     // e.g. smallest remaining value already too big

    left = i + 1
    right = n - 1
    target = <derived from nums[i], e.g. -nums[i]>

    while left < right:
        sum = nums[left] + nums[right]
        if sum == target:
            record (nums[i], nums[left], nums[right])
            left++; right--
            skip duplicate values on both sides
        elif sum < target:
            left++
        else:
            right--
```

This is literally **Two Sum II's two-pointer loop, wrapped in an outer loop that fixes one element at a time** — recognizing that wrapper is the whole trick.

#### Related Problems That Use This Same Pattern

| Problem | What gets "fixed" | What the two-pointer search solves |
|---|---|---|
| **3Sum** (this problem, LeetCode 15) | One number `nums[i]` | Find 2 more numbers summing to `-nums[i]`. |
| **[Two Sum II — Input Array Is Sorted](../Two_Sum_II_Input_Array_Is_Sorted/notes.md)** | Nothing — this *is* the base two-pointer search. | Find 2 numbers summing to the given target. |
| **3Sum Closest** (LeetCode 16) | One number `nums[i]` | Find 2 more numbers whose sum, added to `nums[i]`, is **closest** to a target (track the minimum absolute difference instead of an exact match). |
| **4Sum** (LeetCode 18) | Two numbers `nums[i]`, `nums[j]` (nested outer loops) | Find 2 more numbers summing to `target - nums[i] - nums[j]` — same two-pointer inner search, one extra fixed layer. |
| **3Sum Smaller** (LeetCode 259) | One number `nums[i]` | Count pairs where `nums[left] + nums[right] < target - nums[i]`; when true, *every* smaller `right` also works, so add `(right - left)` to the count and move `left++` — a count-based variant of the same sweep. |

#### How to Memorize This Pattern

- **Trigger phrase:** "`k` numbers that sum/combine to a target" where `k >= 3`, especially with a hint that duplicates must be avoided → immediately think **"sort, then peel off one number at a time, and solve the rest as Two Sum II."**
- **The "peel one layer" habit:** Whenever you see a `k`-sum-style problem, ask "if I fix just the *first* variable, does the rest collapse into a problem I already know?" Each fixed variable typically costs one more nested loop (`O(n)` factor), while the innermost search stays a cheap `O(n)` two-pointer sweep — so `3Sum` is `O(n²)`, `4Sum` is `O(n³)`, and so on.
- **The duplicate-skip habit:** Whenever you sort first, get in the habit of asking, at *every* level you fix a variable ( `i`, then `left`, then `right`, ...), "could this value be the same as the one I just tried?" — and skip forward past repeats. This single habit replaces any need for a post-processing `Set`-based de-duplication step.
- **Visual anchor:** Picture peeling potatoes — you fix one number, add it to a fixed pile, and the "peeled" remainder becomes a smaller, simpler two-pointer problem you already know how to solve. Each peel is one loop layer; what's left after peeling is always the same familiar Two Sum II shrink-from-both-ends sweep.
