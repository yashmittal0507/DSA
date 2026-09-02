### LeetCode:42 [Trapping Rain Water](https://leetcode.com/problems/trapping-rain-water/description/)

---

### Problem Statement

Given `n` non-negative integers representing an elevation map where the width of each bar is `1`, compute how much water it can trap after raining.

**Constraints:**
- `n == height.length`
- `1 <= n <= 2 * 10⁴`
- `0 <= height[i] <= 10⁵`

**Examples:**

- **Example 1:** `height = [0,1,0,2,1,0,1,3,2,1,2,1]` → Output: `6`
- **Example 2:** `height = [4,2,0,3,2,5]` → Output: `9`

---

### Understanding the Problem

Imagine you have a row of walls (bars) of different heights. When it rains, water gets trapped in the gaps between taller walls.

Think of it like this: if you have a tall wall, then a short wall, then another tall wall — the gap between the two tall walls will hold water up to the level of the **shorter of the two tall walls**.

#### Example 1: `height = [0,1,0,2,1,0,1,3,2,1,2,1]` → Water trapped = **6**

![Example 1: Blue water trapped between dark gray bars](./trapping_water_example1.jpg)

#### Example 2: `height = [4,2,0,3,2,5]` → Water trapped = **9**

![Example 2: Blue water fills up to height 4 between the boundary walls](./trapping_water_example2.jpg)

> 🟦 **Blue** = Trapped water &nbsp;&nbsp; ⬛ **Dark gray** = Bar heights

The key question for each bar is: **"How much water sits on top of ME?"**

---

### Building Intuition Using an Example

Let's think about `height = [0,1,0,2,1,0,1,3,2,1,2,1]` step by step.

**Core Insight:** For any bar at index `i`, the water above it depends on two things:
1. The **tallest wall to its LEFT** (including itself)
2. The **tallest wall to its RIGHT** (including itself)

**Why `min(leftMax, rightMax)`?** Water at position `i` can only be as high as the **shorter** of these two tallest walls. If the left tallest wall is `3` and the right tallest wall is `2`, water can only rise to level `2` (it would overflow over the shorter side).

**Why subtract `height[i]`?** Because the bar itself takes up space! The formula `min(leftMax, rightMax)` gives us the **water surface level** — the height water *would* reach if the bar wasn't there. But the bar IS there, so the actual water sitting **on top** of the bar is only the gap between the water surface and the top of the bar.

Think of it like a swimming pool:
- `min(leftMax, rightMax)` = the water level in the pool (say, 2 meters)
- `height[i]` = how tall the floor is at that spot (say, 1 meter — like a raised platform in the pool)
- **Actual water depth** at that spot = `2 - 1 = 1` meter (water only fills the gap above the platform)

```
Water level → ─ ─ ─ ─ ─ ─ ─  (min(leftMax, rightMax) = 2)
              |~ ~ ~ ~ ~ ~ |
              |~ ~ ~|       |  ← water = 2 - 1 = 1 unit
              |     |       |
              |█ █ █|       |  ← bar height[i] = 1 (this is solid, no water here!)
              |█ █ █|       |
              ───────────────
```

If the bar itself is already at the water level (e.g., height = 2, water level = 2), then `2 - 2 = 0` — no water sits on top. Makes sense — the bar pokes out right at the surface!

**So the complete formula: Water at index `i` = min(leftMax, rightMax) - height[i]**

Let's visualize for a few positions:

```
Index:    0  1  2  3  4  5  6  7  8  9  10 11
Height:   0  1  0  2  1  0  1  3  2  1  2  1
```

- **Index 2** (height = 0): 
  - Tallest wall to the left (indices 0-2): `max(0, 1, 0) = 1`
  - Tallest wall to the right (indices 2-11): `max(0, 2, 1, 0, 1, 3, 2, 1, 2, 1) = 3`
  - Water level = `min(1, 3) = 1`
  - Water at index 2 = `1 - 0 = 1` ✅

- **Index 5** (height = 0):
  - Tallest wall to the left (indices 0-5): `max(0, 1, 0, 2, 1, 0) = 2`
  - Tallest wall to the right (indices 5-11): `max(0, 1, 3, 2, 1, 2, 1) = 3`
  - Water level = `min(2, 3) = 2`
  - Water at index 5 = `2 - 0 = 2` ✅

- **Index 7** (height = 3):
  - Tallest wall to the left (indices 0-7): `max(0, 1, 0, 2, 1, 0, 1, 3) = 3`
  - Tallest wall to the right (indices 7-11): `max(3, 2, 1, 2, 1) = 3`
  - Water level = `min(3, 3) = 3`
  - Water at index 7 = `3 - 3 = 0` (no water — the bar itself is the tallest!) ✅

So the formula is: **Water at index `i` = min(leftMax[i], rightMax[i]) - height[i]**

Total water = sum of water at every index.

---

## Brute Force Approach — Prefix Max Arrays

### Algorithm

The intuition above directly translates to our brute force approach:

1. **Precompute `leftMax[]`** — For each index `i`, find the tallest bar from index `0` to `i` (inclusive). Scan left to right.
2. **Precompute `rightMax[]`** — For each index `i`, find the tallest bar from index `i` to `n-1` (inclusive). Scan right to left.
3. **Calculate water** — For each index `i`, water trapped = `min(leftMax[i], rightMax[i]) - height[i]`. Sum it all up.

**Why is this brute force?** Because we use **two extra arrays** of size `n` to store the prefix maximums. The optimized approach eliminates these arrays.

### Full Solution Code

```js
var trap = function (height) {
    let n = height.length;
    if (n === 0) return 0;

    let leftMax = new Array(n);
    let rightMax = new Array(n);

    // Build leftMax: leftMax[i] = max height from 0 to i
    leftMax[0] = height[0];
    for (let i = 1; i < n; i++) {
        leftMax[i] = Math.max(leftMax[i - 1], height[i]);
    }

    // Build rightMax: rightMax[i] = max height from i to n-1
    rightMax[n - 1] = height[n - 1];
    for (let i = n - 2; i >= 0; i--) {
        rightMax[i] = Math.max(rightMax[i + 1], height[i]);
    }

    // Calculate total trapped water
    let totalWater = 0;
    for (let i = 0; i < n; i++) {
        totalWater += Math.min(leftMax[i], rightMax[i]) - height[i];
    }

    return totalWater;
};
```

### Line-by-Line Code Explanation

```js
var trap = function (height) {
```
- We define the function `trap` that takes `height`, an array of non-negative integers representing bar heights.

---

```js
    let n = height.length;
```
- We store the length of the array in `n` for convenience.

---

```js
    if (n === 0) return 0;
```
- **Edge case:** If the array is empty, no water can be trapped. Return `0`.

---

```js
    let leftMax = new Array(n);
    let rightMax = new Array(n);
```
- We create two arrays of size `n`:
  - `leftMax[i]` will store the tallest bar from index `0` to `i` (looking left).
  - `rightMax[i]` will store the tallest bar from index `i` to `n-1` (looking right).

---

```js
    leftMax[0] = height[0];
```
- The tallest bar from index `0` to `0` is just `height[0]` itself. This is our base case for building `leftMax`.

---

```js
    for (let i = 1; i < n; i++) {
        leftMax[i] = Math.max(leftMax[i - 1], height[i]);
    }
```
- We fill `leftMax` from left to right.
- For each index `i`, the tallest bar from `0` to `i` is either:
  - The tallest bar from `0` to `i-1` (which is `leftMax[i-1]`), OR
  - The current bar `height[i]`
- We take the `max` of both. This is a classic **prefix maximum** pattern.

---

```js
    rightMax[n - 1] = height[n - 1];
```
- The tallest bar from index `n-1` to `n-1` is just `height[n-1]` itself. Base case for `rightMax`.

---

```js
    for (let i = n - 2; i >= 0; i--) {
        rightMax[i] = Math.max(rightMax[i + 1], height[i]);
    }
```
- We fill `rightMax` from right to left (suffix maximum).
- For each index `i`, the tallest bar from `i` to `n-1` is either:
  - The tallest bar from `i+1` to `n-1` (which is `rightMax[i+1]`), OR
  - The current bar `height[i]`
- We take the `max` of both.

---

```js
    let totalWater = 0;
```
- We initialize a variable to accumulate the total trapped water.

---

```js
    for (let i = 0; i < n; i++) {
        totalWater += Math.min(leftMax[i], rightMax[i]) - height[i];
    }
```
- For each bar at index `i`:
  - Water level = `min(leftMax[i], rightMax[i])` — water can only rise to the shorter of the two tallest walls.
  - Water above this bar = water level - bar height.
  - We add this to `totalWater`.
- **Note:** This can never be negative because `leftMax[i]` and `rightMax[i]` both include `height[i]`, so `min(leftMax[i], rightMax[i]) >= height[i]`.

---

```js
    return totalWater;
```
- We return the total amount of trapped water.

---

### Dry Run — Brute Force

---

#### Example 1: `height = [0,1,0,2,1,0,1,3,2,1,2,1]`

```
Index:    0  1  2  3  4  5  6  7  8  9  10 11
Height:   0  1  0  2  1  0  1  3  2  1  2  1
```

**Step 1: Build `leftMax[]`** (scan left → right)

| i | height[i] | leftMax[i-1] | leftMax[i] = max(leftMax[i-1], height[i]) |
|---|-----------|-------------|-------------------------------------------|
| 0 | 0 | — | 0 (base case) |
| 1 | 1 | 0 | max(0, 1) = **1** |
| 2 | 0 | 1 | max(1, 0) = **1** |
| 3 | 2 | 1 | max(1, 2) = **2** |
| 4 | 1 | 2 | max(2, 1) = **2** |
| 5 | 0 | 2 | max(2, 0) = **2** |
| 6 | 1 | 2 | max(2, 1) = **2** |
| 7 | 3 | 2 | max(2, 3) = **3** |
| 8 | 2 | 3 | max(3, 2) = **3** |
| 9 | 1 | 3 | max(3, 1) = **3** |
| 10 | 2 | 3 | max(3, 2) = **3** |
| 11 | 1 | 3 | max(3, 1) = **3** |

```
leftMax = [0, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 3]
```

**Step 2: Build `rightMax[]`** (scan right → left)

| i | height[i] | rightMax[i+1] | rightMax[i] = max(rightMax[i+1], height[i]) |
|---|-----------|--------------|----------------------------------------------|
| 11 | 1 | — | 1 (base case) |
| 10 | 2 | 1 | max(1, 2) = **2** |
| 9 | 1 | 2 | max(2, 1) = **2** |
| 8 | 2 | 2 | max(2, 2) = **2** |
| 7 | 3 | 2 | max(2, 3) = **3** |
| 6 | 1 | 3 | max(3, 1) = **3** |
| 5 | 0 | 3 | max(3, 0) = **3** |
| 4 | 1 | 3 | max(3, 1) = **3** |
| 3 | 2 | 3 | max(3, 2) = **3** |
| 2 | 0 | 3 | max(3, 0) = **3** |
| 1 | 1 | 3 | max(3, 1) = **3** |
| 0 | 0 | 3 | max(3, 0) = **3** |

```
rightMax = [3, 3, 3, 3, 3, 3, 3, 3, 2, 2, 2, 1]
```

**Step 3: Calculate water at each index**

| i | height[i] | leftMax[i] | rightMax[i] | min(L,R) | water = min(L,R) - height[i] |
|---|-----------|-----------|------------|----------|-------------------------------|
| 0 | 0 | 0 | 3 | 0 | 0 - 0 = **0** |
| 1 | 1 | 1 | 3 | 1 | 1 - 1 = **0** |
| 2 | 0 | 1 | 3 | 1 | 1 - 0 = **1** |
| 3 | 2 | 2 | 3 | 2 | 2 - 2 = **0** |
| 4 | 1 | 2 | 3 | 2 | 2 - 1 = **1** |
| 5 | 0 | 2 | 3 | 2 | 2 - 0 = **2** |
| 6 | 1 | 2 | 3 | 2 | 2 - 1 = **1** |
| 7 | 3 | 3 | 3 | 3 | 3 - 3 = **0** |
| 8 | 2 | 3 | 2 | 2 | 2 - 2 = **0** |
| 9 | 1 | 3 | 2 | 2 | 2 - 1 = **1** |
| 10 | 2 | 3 | 2 | 2 | 2 - 2 = **0** |
| 11 | 1 | 3 | 1 | 1 | 1 - 1 = **0** |

**Total Water = 0 + 0 + 1 + 0 + 1 + 2 + 1 + 0 + 0 + 1 + 0 + 0 = 6** ✅

---

#### Example 2: `height = [4,2,0,3,2,5]`

```
Index:    0  1  2  3  4  5
Height:   4  2  0  3  2  5
```

**Step 1: Build `leftMax[]`**

| i | height[i] | leftMax[i] |
|---|-----------|-----------|
| 0 | 4 | 4 |
| 1 | 2 | max(4, 2) = 4 |
| 2 | 0 | max(4, 0) = 4 |
| 3 | 3 | max(4, 3) = 4 |
| 4 | 2 | max(4, 2) = 4 |
| 5 | 5 | max(4, 5) = 5 |

```
leftMax = [4, 4, 4, 4, 4, 5]
```

**Step 2: Build `rightMax[]`**

| i | height[i] | rightMax[i] |
|---|-----------|------------|
| 5 | 5 | 5 |
| 4 | 2 | max(5, 2) = 5 |
| 3 | 3 | max(5, 3) = 5 |
| 2 | 0 | max(5, 0) = 5 |
| 1 | 2 | max(5, 2) = 5 |
| 0 | 4 | max(5, 4) = 5 |

```
rightMax = [5, 5, 5, 5, 5, 5]
```

**Step 3: Calculate water**

| i | height[i] | leftMax[i] | rightMax[i] | min(L,R) | water |
|---|-----------|-----------|------------|----------|-------|
| 0 | 4 | 4 | 5 | 4 | 4 - 4 = **0** |
| 1 | 2 | 4 | 5 | 4 | 4 - 2 = **2** |
| 2 | 0 | 4 | 5 | 4 | 4 - 0 = **4** |
| 3 | 3 | 4 | 5 | 4 | 4 - 3 = **1** |
| 4 | 2 | 4 | 5 | 4 | 4 - 2 = **2** |
| 5 | 5 | 5 | 5 | 5 | 5 - 5 = **0** |

**Total Water = 0 + 2 + 4 + 1 + 2 + 0 = 9** ✅

---

### Time and Space Complexity — Brute Force

**Time Complexity: O(n)**
- Building `leftMax[]` → one loop through the array → O(n)
- Building `rightMax[]` → one loop through the array → O(n)
- Calculating water → one loop through the array → O(n)
- Total: O(n) + O(n) + O(n) = **O(3n) = O(n)**

**Space Complexity: O(n)**
- We create two extra arrays (`leftMax` and `rightMax`), each of size `n`.
- Total extra space: **O(2n) = O(n)**

> **Why is this considered "brute force"?** Although the time complexity is already O(n), this approach uses **O(n) extra space** for the two prefix/suffix arrays. The optimized approach achieves the same result with **O(1) space** — no extra arrays needed!

---

## Optimized Approach — Two Pointers

### The Problem With Brute Force

In the brute force, we needed `leftMax[i]` and `rightMax[i]` for each index to compute:
```
water[i] = min(leftMax[i], rightMax[i]) - height[i]
```

We built two **entire arrays** to store these values. Can we avoid that?

### The Key Insight — You Only Need ONE Side's Max

Go back to the formula: `water[i] = min(leftMax[i], rightMax[i]) - height[i]`

Notice something: we take the **min** of `leftMax` and `rightMax`. That means **only the smaller one matters**. The bigger one is irrelevant — it could be 100 or 1000, it doesn't change the answer.

So here's the crucial question: **Can we figure out which side is smaller WITHOUT precomputing both arrays?**

Yes! And this is where the two-pointer trick comes in.

### Building the Intuition — Think of Two Walls and a Gap

Forget code for a moment. Imagine you have **physical walls** and you pour water between them.

#### The Simplest Case: `height = [2, 0, 3]`

```
         █ 
  █      █ 
  █      █ 
 [2] [0] [3]
  L        R
```

You're standing at both ends:
- **Left wall** = 2
- **Right wall** = 3

Question: How much water sits at index 1 (where height = 0)?

The left wall is **shorter** (2 < 3). So water can only fill up to height **2** — it would spill over the left wall if it went higher. The right wall being 3 doesn't matter, it could be 3 or 100 — the bottleneck is the left wall.

Water at index 1 = **2 - 0 = 2** ✅

**Key takeaway:** When you know one side is shorter, **only that side's height matters**. The other side is "safe" — tall enough that water won't spill over there.

#### Now With More Bars: `height = [4, 1, 0, 2, 5]`

```
  █            █
  █            █
  █         █  █
  █  █      █  █
  █  █      █  █
 [4] [1] [0] [2] [5]
  L               R
```

We put one finger on the **left end** (pointing at 4) and one on the **right end** (pointing at 5).

**Rule: Always process the side with the shorter bar. Move that finger inward.**

---

**Step 1:** Left bar = 4, Right bar = 5. **Left is shorter** (4 < 5). Process left side.

```
  █            █
  █            █      tallest seen from left so far = 4
  █         █  █      (this IS the tallest — no water on top)
  █  █      █  █
  █  █      █  █
 [4] [1] [0] [2] [5]
  L→              R
```

Index 0 has height 4. We haven't seen any taller bar from the left, so this bar IS the tallest so far from the left. **tallest_from_left = 4.** No water on top (it's a peak). Move left finger → now points at index 1.

---

**Step 2:** Left bar = 1, Right bar = 5. **Left is shorter** (1 < 5). Process left side.

```
  █            █
  █            █      tallest seen from left so far = 4
  █         █  █      bar here is only 1, so water fills the gap!
  █  █̲ ̲     █  █      water = 4 - 1 = 3? NO WAIT...
  █  █      █  █
 [4] [1] [0] [2] [5]
      L→          R
```

Wait — can water really fill up to 4 at index 1? Let's check:
- Tallest from left = **4** (we tracked this)
- The right side? We don't know the exact tallest from right... but we DO know the right finger is pointing at **5**, which is taller than 4. So the right side is **safe** — water won't overflow to the right.
- So water level = **tallest_from_left = 4**, minus bar height 1 = **3**. 

Total water so far: **3**. Move left finger → now points at index 2.

---

**Step 3:** Left bar = 0, Right bar = 5. **Left is shorter** (0 < 5). Process left side.

```
  █            █
  █            █      tallest seen from left = 4
  █  ~~~~   █  █      water = 4 - 0 = 4
  █  █̲ ̲~~~~  █  █
  █  █̲ ~~~~  █  █
 [4] [1] [0] [2] [5]
          L→      R
```

- Tallest from left = still **4**
- Bar at index 2 = **0**
- Right side still has a **5** → safe
- Water = 4 - 0 = **4**

Total water so far: 3 + 4 = **7**. Move left finger → now points at index 3.

---

**Step 4:** Left bar = 2, Right bar = 5. **Left is shorter** (2 < 5). Process left side.

- Tallest from left = still **4**
- Bar at index 3 = **2**
- Water = 4 - 2 = **2**

Total water so far: 7 + 2 = **9**. Move left finger → now points at index 4.

---

**Step 5:** Left finger (index 4) meets right finger (index 4). **Stop!**

**Total water = 9** ✅

---

#### Let's verify with brute force:

```
height   = [4, 1, 0, 2, 5]
leftMax  = [4, 4, 4, 4, 5]
rightMax = [5, 5, 5, 5, 5]

Index 0: min(4,5) - 4 = 0
Index 1: min(4,5) - 1 = 3
Index 2: min(4,5) - 0 = 4
Index 3: min(4,5) - 2 = 2
Index 4: min(5,5) - 5 = 0
Total = 0 + 3 + 4 + 2 + 0 = 9 ✅ Same answer!
```

---

### So What Are `leftMax` and `rightMax` in the Code?

Let's clear up the variable names — they're simpler than they look:

| Variable | What it means | Real-life meaning |
|----------|--------------|-------------------|
| `left` | Index of the left finger (starts at 0, moves right) | "Where is the left finger pointing?" |
| `right` | Index of the right finger (starts at end, moves left) | "Where is the right finger pointing?" |
| `leftMax` | Tallest bar we've seen so far as left finger moved right | "What's the tallest wall on the left side?" |
| `rightMax` | Tallest bar we've seen so far as right finger moved left | "What's the tallest wall on the right side?" |

- `left` and `right` are **positions** (which bar am I looking at?)
- `leftMax` and `rightMax` are **heights** (what's the tallest wall I've seen from my side?)

### The One Rule That Makes It All Work

```
If height[left] < height[right]:
    → The right side has a TALLER bar
    → Water at the left position can't overflow to the right
    → So water level at left = leftMax (tallest from left side)
    → We DON'T need to know the exact rightMax!

If height[right] <= height[left]:
    → The left side has a TALLER (or equal) bar
    → Water at the right position can't overflow to the left
    → So water level at right = rightMax (tallest from right side)
    → We DON'T need to know the exact leftMax!
```

**That's the entire trick.** We always process the shorter side because the taller side guarantees the water won't spill over there. So we only need the max from the shorter side — which we track with a single variable, not an array!

### Algorithm (Now It Should Make Sense!)

1. Initialize two pointers: `left = 0`, `right = n - 1`
2. Initialize `leftMax = 0`, `rightMax = 0` to track the running maximum from each side.
3. While `left < right`:
   - If `height[left] < height[right]`:
     - 👉 *The right side has a tall bar, so the right boundary is safe.*
     - 👉 *Water at `left` depends only on `leftMax`.*
     - If `height[left] >= leftMax` → update `leftMax` (this bar is a new peak — no water on top).
     - Else → water at `left` = `leftMax - height[left]`, add to total.
     - Move `left` forward (`left++`).
   - Else (`height[right] <= height[left]`):
     - 👉 *The left side has a tall bar, so the left boundary is safe.*
     - 👉 *Water at `right` depends only on `rightMax`.*
     - If `height[right] >= rightMax` → update `rightMax` (new peak — no water on top).
     - Else → water at `right` = `rightMax - height[right]`, add to total.
     - Move `right` backward (`right--`).
4. Return `totalWater`.

> **TL;DR:** Process the shorter side. The taller side guarantees a safe boundary. Only need the max from the shorter side. No arrays needed → O(1) space!

### Full Solution Code

```js
var trap = function (height) {
    let left = 0;
    let right = height.length - 1;
    let leftMax = 0;
    let rightMax = 0;
    let totalWater = 0;

    while (left < right) {
        if (height[left] < height[right]) {
            if (height[left] >= leftMax) {
                leftMax = height[left];
            } else {
                totalWater += leftMax - height[left];
            }
            left++;
        } else {
            if (height[right] >= rightMax) {
                rightMax = height[right];
            } else {
                totalWater += rightMax - height[right];
            }
            right--;
        }
    }

    return totalWater;
};
```

### Line-by-Line Code Explanation

```js
var trap = function (height) {
```
- We define the function `trap` that takes the `height` array.

---

```js
    let left = 0;
    let right = height.length - 1;
```
- We initialize two pointers:
  - `left` starts at the beginning of the array (index `0`).
  - `right` starts at the end of the array (index `n-1`).
- These two pointers will move towards each other.

---

```js
    let leftMax = 0;
    let rightMax = 0;
```
- `leftMax` tracks the tallest bar we've seen so far from the **left side** (as `left` pointer moves right).
- `rightMax` tracks the tallest bar we've seen so far from the **right side** (as `right` pointer moves left).
- Both start at `0` because we haven't seen any bars yet.

---

```js
    let totalWater = 0;
```
- Accumulator for the total trapped water.

---

```js
    while (left < right) {
```
- We loop until the two pointers meet. When `left >= right`, every position has been processed.

---

```js
        if (height[left] < height[right]) {
```
- **Which side do we process?** We process the side with the **shorter** bar.
- If the left bar is shorter, we process the left side. Why? Because `height[right]` is taller, so there's definitely a wall on the right that can hold water. The bottleneck is the left side.

---

```js
            if (height[left] >= leftMax) {
                leftMax = height[left];
```
- If the current left bar is **taller or equal to** the running `leftMax`, it becomes the new `leftMax`.
- No water can sit on top of this bar — it's the tallest on the left so far, so water would spill over.

---

```js
            } else {
                totalWater += leftMax - height[left];
            }
```
- If the current left bar is **shorter** than `leftMax`, water sits on top of it.
- Water amount = `leftMax - height[left]`. (We don't need `rightMax` here because we already know the right side is tall enough — that's what the `height[left] < height[right]` check guarantees.)

---

```js
            left++;
```
- Move the left pointer one step to the right.

---

```js
        } else {
```
- If `height[right] <= height[left]`, the right bar is the shorter (or equal) one. We process the right side.

---

```js
            if (height[right] >= rightMax) {
                rightMax = height[right];
```
- If the current right bar is **taller or equal to** the running `rightMax`, it becomes the new `rightMax`.
- No water on top of this bar.

---

```js
            } else {
                totalWater += rightMax - height[right];
            }
```
- If the current right bar is **shorter** than `rightMax`, water = `rightMax - height[right]`.

---

```js
            right--;
```
- Move the right pointer one step to the left.

---

```js
        }
    }
```
- End of the `if-else` block and the `while` loop.

---

```js
    return totalWater;
```
- Return the total trapped water.

---

### Dry Run — Two Pointers (Optimized)

---

#### Example 1: `height = [0,1,0,2,1,0,1,3,2,1,2,1]`

```
Index:    0  1  2  3  4  5  6  7  8  9  10 11
Height:   0  1  0  2  1  0  1  3  2  1  2  1
```

**Initial State:** `left = 0`, `right = 11`, `leftMax = 0`, `rightMax = 0`, `totalWater = 0`

| Iter | left | right | h[left] | h[right] | Condition | Action | leftMax | rightMax | totalWater |
|------|------|-------|---------|----------|-----------|--------|---------|----------|------------|
| 1 | 0 | 11 | 0 | 1 | h[left] < h[right] → process left | h[0]=0 >= leftMax=0 → update leftMax=0 | **0** | 0 | 0 |
| | | | | | | left++ → left=1 | | | |
| 2 | 1 | 11 | 1 | 1 | h[left] ≮ h[right] → process right | h[11]=1 >= rightMax=0 → update rightMax=1 | 0 | **1** | 0 |
| | | | | | | right-- → right=10 | | | |
| 3 | 1 | 10 | 1 | 2 | h[left] < h[right] → process left | h[1]=1 >= leftMax=0 → update leftMax=1 | **1** | 1 | 0 |
| | | | | | | left++ → left=2 | | | |
| 4 | 2 | 10 | 0 | 2 | h[left] < h[right] → process left | h[2]=0 < leftMax=1 → water += 1-0 = **1** | 1 | 1 | **1** |
| | | | | | | left++ → left=3 | | | |
| 5 | 3 | 10 | 2 | 2 | h[left] ≮ h[right] → process right | h[10]=2 >= rightMax=1 → update rightMax=2 | 1 | **2** | 1 |
| | | | | | | right-- → right=9 | | | |
| 6 | 3 | 9 | 2 | 1 | h[left] ≮ h[right] → process right | h[9]=1 < rightMax=2 → water += 2-1 = **1** | 1 | 2 | **2** |
| | | | | | | right-- → right=8 | | | |
| 7 | 3 | 8 | 2 | 2 | h[left] ≮ h[right] → process right | h[8]=2 >= rightMax=2 → update rightMax=2 | 1 | **2** | 2 |
| | | | | | | right-- → right=7 | | | |
| 8 | 3 | 7 | 2 | 3 | h[left] < h[right] → process left | h[3]=2 >= leftMax=1 → update leftMax=2 | **2** | 2 | 2 |
| | | | | | | left++ → left=4 | | | |
| 9 | 4 | 7 | 1 | 3 | h[left] < h[right] → process left | h[4]=1 < leftMax=2 → water += 2-1 = **1** | 2 | 2 | **3** |
| | | | | | | left++ → left=5 | | | |
| 10 | 5 | 7 | 0 | 3 | h[left] < h[right] → process left | h[5]=0 < leftMax=2 → water += 2-0 = **2** | 2 | 2 | **5** |
| | | | | | | left++ → left=6 | | | |
| 11 | 6 | 7 | 1 | 3 | h[left] < h[right] → process left | h[6]=1 < leftMax=2 → water += 2-1 = **1** | 2 | 2 | **6** |
| | | | | | | left++ → left=7 | | | |

Now `left = 7`, `right = 7` → `left < right` is **false** → loop ends.

**Return totalWater = 6** ✅

---

#### Example 2: `height = [4,2,0,3,2,5]`

```
Index:    0  1  2  3  4  5
Height:   4  2  0  3  2  5
```

**Initial State:** `left = 0`, `right = 5`, `leftMax = 0`, `rightMax = 0`, `totalWater = 0`

| Iter | left | right | h[left] | h[right] | Condition | Action | leftMax | rightMax | totalWater |
|------|------|-------|---------|----------|-----------|--------|---------|----------|------------|
| 1 | 0 | 5 | 4 | 5 | h[left] < h[right] → process left | h[0]=4 >= leftMax=0 → update leftMax=4 | **4** | 0 | 0 |
| | | | | | | left++ → left=1 | | | |
| 2 | 1 | 5 | 2 | 5 | h[left] < h[right] → process left | h[1]=2 < leftMax=4 → water += 4-2 = **2** | 4 | 0 | **2** |
| | | | | | | left++ → left=2 | | | |
| 3 | 2 | 5 | 0 | 5 | h[left] < h[right] → process left | h[2]=0 < leftMax=4 → water += 4-0 = **4** | 4 | 0 | **6** |
| | | | | | | left++ → left=3 | | | |
| 4 | 3 | 5 | 3 | 5 | h[left] < h[right] → process left | h[3]=3 < leftMax=4 → water += 4-3 = **1** | 4 | 0 | **7** |
| | | | | | | left++ → left=4 | | | |
| 5 | 4 | 5 | 2 | 5 | h[left] < h[right] → process left | h[4]=2 < leftMax=4 → water += 4-2 = **2** | 4 | 0 | **9** |
| | | | | | | left++ → left=5 | | | |

Now `left = 5`, `right = 5` → `left < right` is **false** → loop ends.

**Return totalWater = 9** ✅

---

### Time and Space Complexity — Optimized

**Time Complexity: O(n)**
- We use a single `while` loop with two pointers.
- In each iteration, either `left` moves right or `right` moves left.
- The pointers start at opposite ends and meet in the middle → at most `n` iterations.
- Total: **O(n)**

**Space Complexity: O(1)**
- We only use a constant number of variables: `left`, `right`, `leftMax`, `rightMax`, `totalWater`.
- No extra arrays or data structures!
- Total: **O(1)**

---

### Comparison: Brute Force vs Optimized

| Aspect | Brute Force (Prefix Arrays) | Optimized (Two Pointers) |
|--------|---------------------------|--------------------------|
| **Time Complexity** | O(n) | O(n) |
| **Space Complexity** | O(n) | O(1) ✅ |
| **Number of Passes** | 3 passes | 1 pass ✅ |
| **Extra Arrays** | 2 arrays of size n | None ✅ |
| **Readability** | Easier to understand | Slightly harder |
| **Core Idea** | Precompute leftMax & rightMax for every index | Process shorter side with two pointers |
| **Best For** | Understanding the intuition | Optimal interviews |

> **Summary:** Both approaches share the same core idea — for each bar, water = `min(leftMax, rightMax) - height`. The brute force precomputes all values first, while the two-pointer approach cleverly computes them on the fly, eliminating the need for extra space.

---

### 🧠 Pattern to Memorize

#### Pattern Name: **"Prefix Max / Suffix Max"** → optimized with **"Two Pointers from Both Ends"**

#### When to Spot This Pattern

Ask yourself these questions. If you answer **YES** to most of them, this pattern likely applies:

| Question | Trapping Rain Water answer |
|----------|---------------------------|
| Does each element's answer depend on the **max/min from the left** AND the **max/min from the right**? | ✅ Yes — `leftMax[i]` and `rightMax[i]` |
| Is the answer at each position determined by the **smaller** of the two sides? (`min` of left and right) | ✅ Yes — `min(leftMax, rightMax)` |
| Is the array processed **linearly** (no sorting, no nested structure)? | ✅ Yes — single pass through the array |
| Can you process from **both ends inward** because the side you don't process acts as a guaranteed boundary? | ✅ Yes — the taller side is always safe |

#### The Two-Step Template

**Step 1 (Brute Force):** Build prefix and suffix arrays.
```
leftMax[i]  = max(height[0..i])      ← scan left to right
rightMax[i] = max(height[i..n-1])    ← scan right to left
answer[i]   = f(leftMax[i], rightMax[i], height[i])
```

**Step 2 (Optimize):** Replace arrays with two pointers + two variables.
```
left pointer  → moves right,  tracks leftMax  (single variable)
right pointer ← moves left,   tracks rightMax (single variable)
Process the shorter side — the taller side is a safe boundary.
```

#### Trigger Phrases in Problem Statements

When you see these words/patterns in a problem, think of this approach:

- "**Trap**" / "**contain**" / "**hold**" water/liquid
- "Find the **maximum area**" or "**maximum container**"
- "Each position depends on **elements to its left AND right**"
- "**Elevation map**" / "**histogram**" / "**heights**"
- "**Bounded by the shorter** of two sides"

#### Similar Problems to Practice

| # | Problem | Difficulty | Key Connection |
|---|---------|-----------|----------------|
| 11 | [Container With Most Water](https://leetcode.com/problems/container-with-most-water/) | Medium | Two pointers from both ends, process shorter side |
| 42 | [Trapping Rain Water](https://leetcode.com/problems/trapping-rain-water/) | Hard | This problem! Prefix max + suffix max → two pointers |
| 84 | [Largest Rectangle in Histogram](https://leetcode.com/problems/largest-rectangle-in-histogram/) | Hard | Uses left/right boundary for each bar (monotonic stack variant) |
| 238 | [Product of Array Except Self](https://leetcode.com/problems/product-of-array-except-self/) | Medium | Prefix and suffix arrays → optimize to O(1) space |
| 135 | [Candy](https://leetcode.com/problems/candy/) | Hard | Left-to-right pass + right-to-left pass |
| 407 | [Trapping Rain Water II](https://leetcode.com/problems/trapping-rain-water-ii/) | Hard | 2D version — same concept with BFS + priority queue |
| 755 | [Pour Water](https://leetcode.com/problems/pour-water/) | Medium | Simulation variant of water on elevation map |

#### Quick Recall Cheat Sheet

```
🔑 Formula:    water[i] = min(leftMax, rightMax) - height[i]

🐢 Brute:      Build leftMax[] and rightMax[] arrays → O(n) space
🚀 Optimized:  Two pointers + 2 variables → O(1) space

💡 Core trick:  Process the SHORTER side.
                The taller side = safe boundary.
                Only need the max from YOUR side.
```
