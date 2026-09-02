### [Leetcode 11. Container With Most Water](https://leetcode.com/problems/container-with-most-water/description/)

---

### Problem Statement

You are given an integer array `height` of length `n`. There are `n` vertical lines drawn such that the two endpoints of the `i`th line are `(i, 0)` and `(i, height[i])`.

Find two lines that together with the x-axis form a container, such that the container contains the most water.

Return the maximum amount of water a container can store. Notice that you may not slant the container.

**Example 1:**
```
Input: height = [1,8,6,2,5,4,8,3,7]
Output: 49
```

**Example 2:**
```
Input: height = [1,1]
Output: 1
```

**Constraints:**
- `n == height.length`
- `2 <= n <= 10^5`
- `0 <= height[i] <= 10^4`

---

### Understanding the Problem

Imagine a row of vertical fence posts of different heights standing on the ground. You get to pick **any two** of these posts, and imagine a wall of water trapped between them (with the ground as the floor).

Two things decide how much water fits between your two chosen posts:
1. **The width** — how far apart the two posts are.
2. **The height** — water can only rise as high as the **shorter** of the two posts, because it would simply spill over the shorter one otherwise.

So the amount of water held = `width × shorter height`, and your job is to pick the two posts that make this product as large as possible.

---

### Building Intuition Using an Example

Let's use `height = [1, 8, 6, 2, 5, 4, 8, 3, 7]`.

```
index:    0   1   2   3   4   5   6   7   8
height:   1   8   6   2   5   4   8   3   7
          ↑                               ↑
        left                            right
```

Start with the two posts furthest apart — index `0` (height `1`) and index `8` (height `7`) — because that gives us the **widest possible container** to start exploring from.

- Width = `8 - 0 = 8`. Shorter height = `min(1, 7) = 1`. Water = `8 × 1 = 8`.
- The `left` post (height `1`) is the shorter one — it's "wasting" our width, since no matter how wide the container is, we can never hold more than `1` unit of height with it in play. So we move `left` inward, hoping to find a taller post.
- Now `left = 1` (height `8`), `right = 8` (height `7`). Width = `7`. Shorter height = `min(8, 7) = 7`. Water = `7 × 7 = 49`. That's already better!
- This time `right` (height `7`) is the shorter post, so we move `right` inward instead.
- We keep repeating this — always moving whichever side is currently the *shorter* post — until both pointers meet. Along the way, `49` turns out to be the best we ever find.

**Why move the shorter side, specifically?** If the `left` post is shorter than the `right` post, then `left` is the one limiting how much water we can hold — the container's height is capped at `height[left]` no matter what. Keeping `right` in place and moving `left` inward is the *only* way we might discover a taller post that raises that cap. Moving `right` inward instead would only shrink our width while keeping the same low cap (or an even lower one) — that can only ever make things worse, never better. So it's always safe to abandon the shorter side and never worth abandoning the taller one first.

**Brute Force Idea:** If we didn't trust this "always move the shorter side" trick, we'd just try **every possible pair** of posts, compute the water each pair could hold, and keep track of the biggest value seen.

**Optimized (Two Pointer) Idea:** Exactly what we just walked through — start from the two extreme ends and always retire the shorter of the two current posts, narrowing the search by one post every step, without ever needing to check most of the pairs at all.

---

### Brute Force Approach — Recursion

The recursion checks every pair `(i, j)` with `i < j`, one at a time — exactly the same "compute the water, then move to the next pair" logic the optimized solution uses, just without any smart skipping. It blindly tries everything.

#### Algorithm Steps

1. Define `solve(i, j)`, which computes the water held between posts `i` and `j`, then continues checking further pairs.
2. **Base case:** If `i === n - 1` (no room left for any `j > i`), there's nothing more to check — return `0`.
3. If `j === n` (we've checked every second post for this `i`), move to the next first post: `solve(i + 1, i + 2)`.
4. Otherwise, compute `area = min(height[i], height[j]) × (j - i)` for the current pair.
5. Return the larger of this pair's `area` and whatever the best is among all remaining pairs (`solve(i, j + 1)`).
6. Kick off the search with `solve(0, 1)` (the very first possible pair).

#### Code

```js
var maxArea = function(height) {
    const n = height.length;

    function solve(i, j) {
        // No more valid first index left to try
        if (i === n - 1) return 0;

        // Checked every second index for this i — move to the next i
        if (j === n) return solve(i + 1, i + 2);

        const width = j - i;
        const area = Math.min(height[i], height[j]) * width;

        // Keep whichever is bigger: this pair's area, or the best from every later pair
        return Math.max(area, solve(i, j + 1));
    }

    return solve(0, 1);
};
```

#### Line-by-Line Code Explanation

```js
var maxArea = function(height) {
    const n = height.length;
```
- Define the main function and store the array's length for convenience.

```js
    function solve(i, j) {
```
- Recursive helper: `i` is the current first post, `j` is the current second post being tried against it.

```js
        if (i === n - 1) return 0;
```
- **Base case:** `i` is at the last possible position for a first post (no room left for a `j > i` within bounds). Nothing left to check.

```js
        if (j === n) return solve(i + 1, i + 2);
```
- We've compared post `i` against every post after it. Move on: try the next first post (`i + 1`), starting its search right after it (`i + 2`).

```js
        const width = j - i;
        const area = Math.min(height[i], height[j]) * width;
```
- Compute how much water this specific pair of posts could hold: the distance between them (`width`) times whichever post is shorter (`Math.min`), since water can never rise above the shorter post.

```js
        return Math.max(area, solve(i, j + 1));
    }
```
- Compare this pair's `area` against the best result of trying every other remaining pair, and keep the bigger one.

```js
    return solve(0, 1);
};
```
- Start the whole process by checking the very first pair: post `0` and post `1`.

---

#### Dry Run — Brute Force (Recursive)

##### Example 1: `height = [1,8,6,2,5,4,8,3,7]`

`n = 9`. Indices/heights: `1`(0) `8`(1) `6`(2) `2`(3) `5`(4) `4`(5) `8`(6) `3`(7) `7`(8)

**i = 0** (height `1`):

| j | height[j] | width | area = min × width | running max |
|---|---|---|---|---|
| 1 | 8 | 1 | 1 | 1 |
| 2 | 6 | 2 | 2 | 2 |
| 3 | 2 | 3 | 3 | 3 |
| 4 | 5 | 4 | 4 | 4 |
| 5 | 4 | 5 | 5 | 5 |
| 6 | 8 | 6 | 6 | 6 |
| 7 | 3 | 7 | 7 | 7 |
| 8 | 7 | 8 | 8 | **8** |

`solve(0,9)` hits `j === n` → wraps to `solve(1, 2)`.

**i = 1** (height `8`):

| j | height[j] | width | area | running max |
|---|---|---|---|---|
| 2 | 6 | 1 | 6 | 8 |
| 3 | 2 | 2 | 4 | 8 |
| 4 | 5 | 3 | 15 | 15 |
| 5 | 4 | 4 | 16 | 16 |
| 6 | 8 | 5 | 40 | 40 |
| 7 | 3 | 6 | 18 | 40 |
| 8 | 7 | 7 | **49** | **49** |

**i = 2** (height `6`):

| j | height[j] | width | area | running max |
|---|---|---|---|---|
| 3 | 2 | 1 | 2 | 49 |
| 4 | 5 | 2 | 10 | 49 |
| 5 | 4 | 3 | 12 | 49 |
| 6 | 8 | 4 | 24 | 49 |
| 7 | 3 | 5 | 15 | 49 |
| 8 | 7 | 6 | 36 | 49 |

**i = 3** (height `2`):

| j | height[j] | width | area | running max |
|---|---|---|---|---|
| 4 | 5 | 1 | 2 | 49 |
| 5 | 4 | 2 | 4 | 49 |
| 6 | 8 | 3 | 6 | 49 |
| 7 | 3 | 4 | 8 | 49 |
| 8 | 7 | 5 | 10 | 49 |

**i = 4** (height `5`):

| j | height[j] | width | area | running max |
|---|---|---|---|---|
| 5 | 4 | 1 | 4 | 49 |
| 6 | 8 | 2 | 10 | 49 |
| 7 | 3 | 3 | 9 | 49 |
| 8 | 7 | 4 | 20 | 49 |

**i = 5** (height `4`):

| j | height[j] | width | area | running max |
|---|---|---|---|---|
| 6 | 8 | 1 | 4 | 49 |
| 7 | 3 | 2 | 6 | 49 |
| 8 | 7 | 3 | 12 | 49 |

**i = 6** (height `8`):

| j | height[j] | width | area | running max |
|---|---|---|---|---|
| 7 | 3 | 1 | 3 | 49 |
| 8 | 7 | 2 | 14 | 49 |

**i = 7** (height `3`):

| j | height[j] | width | area | running max |
|---|---|---|---|---|
| 8 | 7 | 1 | 3 | 49 |

`solve(8, 9)` now hits `i === n - 1` (`8 === 8`) → returns `0`, unwinding all the `Math.max` calls with the best value found: **49**.

**Result:** `49` ✅ (all `36` possible pairs were checked — `8+7+6+5+4+3+2+1`)

##### Example 2: `height = [1,1]`

`n = 2`. Indices/heights: `1`(0) `1`(1)

| Call | i,j | width | area | Result |
|---|---|---|---|---|
| `solve(0,1)` | 0,1 | 1 | `min(1,1) × 1 = 1` | continue → `solve(0,2)` |
| `solve(0,2)` | `j===n` | | | wraps → `solve(1,2)` |
| `solve(1,2)` | `i===n-1` | | | base case → **0** |

Unwinding: `Math.max(1, 0) = 1`.

**Result:** `1` ✅

#### Time and Space Complexity — Brute Force (Recursive)

| | Complexity | Reasoning |
|---|---|---|
| **Time** | **O(n²)** | We check every one of the `n(n-1)/2` possible pairs — one recursive call per pair (plus a few "wrap to next i" calls), so the total work grows proportional to `n²`. |
| **Space** | **O(n²)** | This recursion is a single unbroken chain — each call waits on the next before it can return. JavaScript doesn't collapse these stacked calls, so the call stack grows by one frame per pair checked, reaching `O(n²)` frames in the worst case. |

---

### Brute Force Approach — Iterative (Nested Loops)

Same "check every pair" logic, written with two plain loops instead of recursive calls — this removes the expensive recursion call stack, but keeps the same `O(n²)` amount of work.

#### Algorithm Steps

1. Initialize `best = 0`.
2. Loop `i` from `0` to `n - 2` (every possible first post).
3. For each `i`, loop `j` from `i + 1` to `n - 1` (every possible second post after it).
4. Compute `area = min(height[i], height[j]) × (j - i)`.
5. Update `best = max(best, area)`.
6. After both loops finish, return `best`.

#### Code

```js
var maxAreaIterative = function(height) {
    const n = height.length;
    let best = 0;

    for (let i = 0; i < n - 1; i++) {
        for (let j = i + 1; j < n; j++) {
            const width = j - i;
            const area = Math.min(height[i], height[j]) * width;
            best = Math.max(best, area);
        }
    }

    return best;
};
```

#### Line-by-Line Code Explanation

```js
    let best = 0;
```
- Tracks the largest water amount found so far, starting at `0`.

```js
    for (let i = 0; i < n - 1; i++) {
```
- Try every possible first post, from `0` up to `n - 2` (no point going further — there'd be no `j > i` left).

```js
        for (let j = i + 1; j < n; j++) {
```
- For the current `i`, try every possible second post that comes after it.

```js
            const width = j - i;
            const area = Math.min(height[i], height[j]) * width;
            best = Math.max(best, area);
```
- Compute this pair's water amount and update `best` if it's bigger than anything seen so far.

```js
        }
    }

    return best;
};
```
- Once every pair has been checked, `best` holds the maximum possible water amount.

#### Dry Run — Brute Force (Iterative)

The values computed are identical to the recursive dry run above — same pairs, same areas — just visited with plain loops instead of function calls.

##### Example 1: `height = [1,8,6,2,5,4,8,3,7]`

The first several iterations (`i = 0`) build up `best` to `8` (see the `i = 0` table above), then at `i = 1, j = 8` we hit `area = 49`, and `best` stays at `49` through the remaining `28` pair checks (`i = 2` through `i = 7`), since none of them exceed it. Final: `best = 49`.

##### Example 2: `height = [1,1]`

| i | j | width | area | best |
|---|---|---|---|---|
| 0 | 1 | 1 | `min(1,1) × 1 = 1` | 1 |

**Result:** `1` ✅

#### Time and Space Complexity — Brute Force (Iterative)

| | Complexity | Reasoning |
|---|---|---|
| **Time** | **O(n²)** | For every one of the `n` choices of `i`, we may scan up to `n` choices of `j`, giving roughly `n × n` pair checks in the worst case. |
| **Space** | **O(1)** | No recursion, no extra data structures — just a `best` variable and two loop counters, regardless of input size. |

---

### Deriving the Optimized Approach from the Brute Force

The brute force checks every single pair blindly. To speed it up, we need proof that we can safely **skip** huge groups of pairs without ever missing a better answer. Here's that proof:

**Claim:** Suppose we're looking at the pair `(left, right)`, and `height[left] <= height[right]`. Then no pair `(left, k)` for any `k` strictly between `left` and `right` can ever produce a bigger area than what a *fully optimal* choice paired with `right` (or beyond) might. In fact, we can prove something even stronger and more useful: **every pair `(left, k)` with `left < k < right` is strictly worse than the pair `(left, right)` we just computed.**

Why? For any such `k`:
- `width(left, k) = k - left`, which is **smaller** than `width(left, right) = right - left` (since `k < right`).
- `min(height[left], height[k])` can **never exceed** `height[left]` (the minimum of two numbers is never bigger than either of them).

So:
```
area(left, k) = width(left, k) × min(height[left], height[k])
              ≤ (k - left) × height[left]
              <  (right - left) × height[left]     [since k - left < right - left]
              =  area(left, right)                  [because height[left] ≤ height[right] means
                                                       min(height[left], height[right]) = height[left]]
```

This means **every single pair we'd check by keeping `left` fixed and trying a smaller right-boundary is guaranteed to be worse** than the pair `(left, right)` we already have. There is *nothing* left for `left` to gain by staying put — so it's completely safe to retire it permanently and move on: `left++`. (By the symmetric argument, if `height[right] < height[left]` instead, it's `right` that should be retired.)

**What this buys us:** the brute force's inner loop was checking every `k` between `left` and `right` one at a time — this proof lets us skip *all of them in one shot*, the moment we compare `height[left]` and `height[right]`. Repeating this elimination from both ends narrows the window by exactly one post per step, collapsing the total work from `O(n²)` pairs down to just `O(n)` steps.

---

### Optimized Approach — Two Pointers (Recursive / Top-Down)

#### Algorithm Steps

1. Define `solve(left, right)`, where `left` starts at index `0` and `right` starts at the last index.
2. **Base case:** If `left >= right`, the pointers have met — no more pairs to check, return `0`.
3. Compute `area = min(height[left], height[right]) × (right - left)`.
4. If `height[left] <= height[right]`, `left` is the limiting side — retire it: `solve(left + 1, right)`.
5. Otherwise, `right` is the limiting side — retire it: `solve(left, right - 1)`.
6. Return the larger of this pair's `area` and whichever the recursive call finds.
7. Start with `solve(0, height.length - 1)`.

#### Code

```js
var maxArea = function(height) {
    function solve(left, right) {
        if (left >= right) return 0;

        const width = right - left;
        const area = Math.min(height[left], height[right]) * width;

        if (height[left] <= height[right]) {
            // left is the limiting (shorter or equal) side — retire it
            return Math.max(area, solve(left + 1, right));
        } else {
            // right is the limiting side — retire it instead
            return Math.max(area, solve(left, right - 1));
        }
    }

    return solve(0, height.length - 1);
};
```

#### Line-by-Line Code Explanation

```js
var maxArea = function(height) {
    function solve(left, right) {
```
- `left` and `right` are our two pointers, starting at the widest possible container.

```js
        if (left >= right) return 0;
```
- **Base case:** the pointers have met (or crossed) — there's no pair left to form a container.

```js
        const width = right - left;
        const area = Math.min(height[left], height[right]) * width;
```
- Compute the water this specific pair of posts could hold.

```js
        if (height[left] <= height[right]) {
            return Math.max(area, solve(left + 1, right));
        } else {
            return Math.max(area, solve(left, right - 1));
        }
    }
```
- Using the elimination proof above: retire whichever side is the shorter (or equal) one, since it can never do better while `right`/`left` stays where it is. Compare this pair's area against the best of everything still left to explore.

```js
    return solve(0, height.length - 1);
};
```
- Start with the pointers at the two opposite ends of the array — the widest container we could possibly form.

#### Dry Run — Optimized (Recursive)

##### Example 1: `height = [1,8,6,2,5,4,8,3,7]`

| Call | left, right | height[left], height[right] | width | area | Shorter side → action |
|---|---|---|---|---|---|
| `solve(0,8)` | 0, 8 | 1, 7 | 8 | 8 | `left` (1≤7) → `solve(1,8)` |
| `solve(1,8)` | 1, 8 | 8, 7 | 7 | **49** | `right` (7<8) → `solve(1,7)` |
| `solve(1,7)` | 1, 7 | 8, 3 | 6 | 18 | `right` (3<8) → `solve(1,6)` |
| `solve(1,6)` | 1, 6 | 8, 8 | 5 | 40 | `left` (8≤8) → `solve(2,6)` |
| `solve(2,6)` | 2, 6 | 6, 8 | 4 | 24 | `left` (6≤8) → `solve(3,6)` |
| `solve(3,6)` | 3, 6 | 2, 8 | 3 | 6 | `left` (2≤8) → `solve(4,6)` |
| `solve(4,6)` | 4, 6 | 5, 8 | 2 | 10 | `left` (5≤8) → `solve(5,6)` |
| `solve(5,6)` | 5, 6 | 4, 8 | 1 | 4 | `left` (4≤8) → `solve(6,6)` |
| `solve(6,6)` | 6, 6 | `left >= right` | | | base case → **0** |

Unwinding takes the max at every level: `49` was the biggest area found, and nothing afterward beats it, so it bubbles all the way back up.

**Result:** `49` ✅

##### Example 2: `height = [1,1]`

| Call | left, right | height[left], height[right] | width | area | Action |
|---|---|---|---|---|---|
| `solve(0,1)` | 0, 1 | 1, 1 | 1 | **1** | `left` (1≤1) → `solve(1,1)` |
| `solve(1,1)` | 1, 1 | `left >= right` | | | base case → **0** |

**Result:** `1` ✅

##### Extra Example 3: `height = [4,3,2,1,4]`

| Call | left, right | height[left], height[right] | width | area | Action |
|---|---|---|---|---|---|
| `solve(0,4)` | 0, 4 | 4, 4 | 4 | **16** | `left` (4≤4) → `solve(1,4)` |
| `solve(1,4)` | 1, 4 | 3, 4 | 3 | 9 | `left` (3≤4) → `solve(2,4)` |
| `solve(2,4)` | 2, 4 | 2, 4 | 2 | 4 | `left` (2≤4) → `solve(3,4)` |
| `solve(3,4)` | 3, 4 | 1, 4 | 1 | 1 | `left` (1≤4) → `solve(4,4)` |
| `solve(4,4)` | 4, 4 | `left >= right` | | | base case → **0** |

**Result:** `16` ✅ — this example shows the pointer converging in a straight line from one side because `left` keeps losing the height comparison every time.

##### Extra Example 4: `height = [1,2,1]` (a tie, followed by a `right` move)

| Call | left, right | height[left], height[right] | width | area | Action |
|---|---|---|---|---|---|
| `solve(0,2)` | 0, 2 | 1, 1 | 2 | **2** | `left` (1≤1, tie broken by moving left) → `solve(1,2)` |
| `solve(1,2)` | 1, 2 | 2, 1 | 1 | 1 | `right` (1<2) → `solve(1,1)` |
| `solve(1,1)` | 1, 1 | `left >= right` | | | base case → **0** |

**Result:** `2` ✅ — demonstrates both branches (moving `left` on a tie, then moving `right` because it became the shorter side).

#### Time and Space Complexity — Optimized (Recursive)

| | Complexity | Reasoning |
|---|---|---|
| **Time** | **O(n)** | Every call moves `left` forward or `right` backward by exactly one step, and the two pointers can move toward each other at most `n` times total before meeting. There is no branching — each call makes exactly one recursive call. |
| **Space** | **O(n)** | Same reasoning as the brute force recursion: each call waits on the next before it can return, so the call stack grows by one frame per step — up to `O(n)` frames (much better than the brute force's `O(n²)`, but still not the `O(1)` the iterative version achieves). |

---

### Optimized Approach — Iterative (Two Pointers)

#### Algorithm Steps

1. Initialize `left = 0`, `right = height.length - 1`, and `best = 0`.
2. Loop while `left < right`.
3. Compute `area = min(height[left], height[right]) × (right - left)`.
4. Update `best = max(best, area)`.
5. If `height[left] <= height[right]`, increment `left` (it's the limiting side).
6. Otherwise, decrement `right` (it's the limiting side).
7. Once the loop ends, return `best`.

#### Code

```js
var maxAreaIterative = function(height) {
    let left = 0;
    let right = height.length - 1;
    let best = 0;

    while (left < right) {
        const width = right - left;
        const area = Math.min(height[left], height[right]) * width;
        best = Math.max(best, area);

        if (height[left] <= height[right]) {
            left++;
        } else {
            right--;
        }
    }

    return best;
};
```

#### Line-by-Line Code Explanation

```js
    let left = 0;
    let right = height.length - 1;
    let best = 0;
```
- Set up the two pointers at opposite ends, and a `best` tracker starting at `0`.

```js
    while (left < right) {
```
- Keep going as long as the pointers haven't met or crossed.

```js
        const width = right - left;
        const area = Math.min(height[left], height[right]) * width;
        best = Math.max(best, area);
```
- Compute the current pair's water amount and update `best` if it's the biggest seen so far.

```js
        if (height[left] <= height[right]) {
            left++;
        } else {
            right--;
        }
    }
```
- Retire whichever side is the limiting (shorter or equal) one, exactly as proven in the derivation above.

```js
    return best;
};
```
- Once the pointers meet, `best` holds the maximum water amount found.

#### Dry Run — Optimized (Iterative)

##### Example 1: `height = [1,8,6,2,5,4,8,3,7]`

| left | right | height[left] | height[right] | width | area | best | Action |
|---|---|---|---|---|---|---|---|
| 0 | 8 | 1 | 7 | 8 | 8 | 8 | `left → 1` |
| 1 | 8 | 8 | 7 | 7 | **49** | **49** | `right → 7` |
| 1 | 7 | 8 | 3 | 6 | 18 | 49 | `right → 6` |
| 1 | 6 | 8 | 8 | 5 | 40 | 49 | `left → 2` |
| 2 | 6 | 6 | 8 | 4 | 24 | 49 | `left → 3` |
| 3 | 6 | 2 | 8 | 3 | 6 | 49 | `left → 4` |
| 4 | 6 | 5 | 8 | 2 | 10 | 49 | `left → 5` |
| 5 | 6 | 4 | 8 | 1 | 4 | 49 | `left → 6` |

Loop ends (`left = 6 = right`). Return `best = 49`.

**Result:** `49` ✅

##### Example 2: `height = [1,1]`

| left | right | height[left] | height[right] | width | area | best | Action |
|---|---|---|---|---|---|---|---|
| 0 | 1 | 1 | 1 | 1 | 1 | 1 | `left → 1` |

Loop ends (`left = 1 = right`). Return `best = 1`.

**Result:** `1` ✅

##### Extra Example 3: `height = [4,3,2,1,4]`

| left | right | height[left] | height[right] | width | area | best | Action |
|---|---|---|---|---|---|---|---|
| 0 | 4 | 4 | 4 | 4 | 16 | 16 | `left → 1` |
| 1 | 4 | 3 | 4 | 3 | 9 | 16 | `left → 2` |
| 2 | 4 | 2 | 4 | 2 | 4 | 16 | `left → 3` |
| 3 | 4 | 1 | 4 | 1 | 1 | 16 | `left → 4` |

Loop ends (`left = 4 = right`). Return `best = 16`.

**Result:** `16` ✅

##### Extra Example 4: `height = [1,2,1]` (a tie, followed by a `right` move)

| left | right | height[left] | height[right] | width | area | best | Action |
|---|---|---|---|---|---|---|---|
| 0 | 2 | 1 | 1 | 2 | 2 | 2 | `left → 1` (tie) |
| 1 | 2 | 2 | 1 | 1 | 1 | 2 | `right → 1` |

Loop ends (`left = 1 = right`). Return `best = 2`.

**Result:** `2` ✅

#### Time and Space Complexity — Optimized (Iterative)

| | Complexity | Reasoning |
|---|---|---|
| **Time** | **O(n)** | The `while` loop runs at most `n` times total, since every iteration moves `left` up or `right` down by one, and they can only travel toward each other `n` times before meeting. |
| **Space** | **O(1)** | Only `left`, `right`, and `best` are used — three plain variables, no matter how large the input array is. |

---

### Comparison: Brute Force vs Optimized

| | Brute Force (Check Every Pair) | Optimized (Two Pointers) |
|---|---|---|
| **Time** | O(n²) | **O(n)** ✅ |
| **Space** | O(n²) recursive / O(1) iterative | **O(n)** recursive / **O(1)** iterative ✅ |
| **Approach** | Try every pair `(i, j)`, compute its water, keep the best. | Start at the widest window and repeatedly retire whichever side is shorter. |
| **Simplicity** | Simple to think of, but wasteful. | Requires the elimination proof — that the shorter side can never do better while kept in place. |
| **Key idea** | "Just check everything." | "The shorter side is always the bottleneck — abandon it, never the taller one." |
| **Performance** | Fine for small arrays, but scales terribly — up to ~5 billion pair checks at the max constraint (`n = 10^5`). | Scales linearly — at most `100,000` steps even at the maximum input size. |

> **Summary:** Both approaches share the exact same core computation — `min(height[i], height[j]) × (j - i)` — the difference is entirely in how many pairs they need to actually visit. The brute force has no way to know any pair is safe to skip, so it checks all of them. The two-pointer approach proves that the shorter of the two current boundary posts can *never* produce a better result while paired with anything between the pointers, so it can throw away an entire batch of pairs with a single comparison, over and over, until only `O(n)` steps remain.

---

### Pattern Identification — Recognizing This Problem Family

This problem is a textbook example of the **"Two Pointers — Greedy Boundary Elimination"** pattern (sometimes called the "shrink from both ends" pattern). Learning to spot it saves you from reaching for a brute-force `O(n²)` solution on a whole family of problems.

#### How to Recognize It

Ask these three questions. If the answer to all of them is "yes," this pattern very likely applies:

1. **Is the value you're optimizing (max or min) built from *two* chosen indices/elements, combined with their *distance* or *position*?**
   (Here: `water = min(height) × distance`. In Two Sum II: `sum = numbers[i] + numbers[j]`, where position matters because the array is sorted.)
2. **Would the brute force naturally check *every pair*, giving `O(n²)`?**
   (If you can only think of "try all pairs" as the obvious first solution, that's a strong hint this pattern might improve it.)
3. **Is there a provable, one-directional elimination rule** — a way to look at your *two current boundary choices* and mathematically guarantee that one entire side can never produce a better answer while the other stays fixed?
   (Here: the shorter post is always the bottleneck, so moving it is always safe, and moving the taller one is never useful first.)

If you can articulate *why* one boundary is "safe to abandon" (usually via a short inequality proof like the one in this note), you've found the elimination rule, and you can collapse `O(n²)` down to `O(n)`.

#### The Mental Template

```
left = 0
right = n - 1
best = <worst possible value>

while left < right:
    evaluate the pair (left, right)
    update best

    if <left is the "limiting"/worse side>:
        left++       // eliminate left, it can't improve while right stays fixed
    else:
        right--      // eliminate right instead
```

The exact "limiting side" rule changes per problem, but the *shape* of the loop is always the same: **start at both extremes, evaluate, retire the boundary that's mathematically proven to be safe to give up, repeat.**

#### Related Problems That Use This Same Pattern

| Problem | What plays the role of "height" here | Elimination rule |
|---|---|---|
| **Container With Most Water** (this problem) | The shorter of the two posts caps the water. | Move the pointer at the **shorter** post — it can't help while kept in place. |
| **[Two Sum II — Input Array Is Sorted](../Two_Sum_II_Input_Array_Is_Sorted/notes.md)** | The sorted order tells you which number is too small/too big. | If the sum is too small, move `left` up; if too big, move `right` down. |
| **Trapping Rain Water** (LeetCode 42) | The shorter of the two running boundary maxes caps the trapped water at each step. | Advance the pointer on the side with the smaller running max. |
| **3Sum** (LeetCode 15) | After fixing one number, the rest becomes a Two Sum II–style sorted two-pointer search. | Same as Two Sum II, run as an inner loop for each fixed first number. |
| **Boats to Save People** (LeetCode 881) | The heaviest unpaired person limits who else can share their boat. | Pair the heaviest remaining person with the lightest that fits; move both pointers or just the lighter one. |
| **Valid Palindrome II** (LeetCode 680) | A single mismatched pair of characters is the "limiting" event. | On a mismatch, try skipping either the left or right character and check the rest. |
| **Squares of a Sorted Array** (LeetCode 977) | The largest absolute value is always at one of the two ends. | Compare `abs(nums[left])` vs `abs(nums[right])`; take the bigger one's square first. |

#### How to Memorize This Pattern

- **Trigger phrase:** "two elements from an array" + "distance/width/position matters" + "maximize/minimize" → think two pointers from the outside in, *before* reaching for nested loops.
- **The "one proof, one loop" habit:** Every time you use this pattern, force yourself to state the one-sentence elimination proof out loud ("moving X can never help because Y"). If you can't state it confidently, you probably don't have the right elimination rule yet — double check with a brute force on a small example first.
- **Visual anchor:** Picture two hands closing in on each other from the two ends of a shelf of books of different heights, always pulling back whichever hand is on the *shorter* book. That single image covers Container With Most Water, Trapping Rain Water, and Two Sum II all at once — only the definition of "shorter"/"worse" changes.
