### [Burst Balloons: LeetCode 312](https://leetcode.com/problems/burst-balloons/)

---

## Understanding the Problem

You have `n` balloons, each has a number painted on it. Burst a balloon at index `i` to collect coins equal to `nums[i-1] * nums[i] * nums[i+1]`.

- If the balloon at `i-1` or `i+1` doesn't exist (out of bounds), treat it as if its value is **1**.
- Once a balloon is burst, it's **gone** — its neighbors become adjacent to each other.
- Burst **all** balloons. Return the **maximum coins** you can collect.

### Examples from LeetCode

**Example 1:** `nums = [3, 1, 5, 8]` → **Output: 167**

```
nums = [3, 1, 5, 8]
Burst 1 (index 1): coins = 3 * 1 * 5 = 15   → array becomes [3, 5, 8]
Burst 5 (index 1): coins = 3 * 5 * 8 = 120  → array becomes [3, 8]
Burst 3 (index 0): coins = 1 * 3 * 8 = 24   → array becomes [8]
Burst 8 (index 0): coins = 1 * 8 * 1 = 8    → array becomes []

Total = 15 + 120 + 24 + 8 = 167 ✅
```

**Example 2:** `nums = [1, 5]` → **Output: 10**

```
Burst 1 (index 0): coins = 1 * 1 * 5 = 5  → array becomes [5]
Burst 5 (index 0): coins = 1 * 5 * 1 = 5  → array becomes []
Total = 5 + 5 = 10

OR:

Burst 5 (index 1): coins = 1 * 5 * 1 = 5  → array becomes [1]
Burst 1 (index 0): coins = 1 * 1 * 1 = 1  → array becomes []
Total = 5 + 1 = 6

Best = 10 ✅
```

---

## Building the Intuition — How do we even think about this?

### Step 1: The Simple "Burst One by One" Idea

Let's use **Example 1: `[3, 1, 5, 8]`** to think naively.

The most natural approach: "Try bursting each balloon first, collect coins, then recursively solve what's left."

```
Start: [3, 1, 5, 8]

Option A: Burst index 0 (value 3) first
  coins = 1 * 3 * 1 = 3  (boundaries are virtual 1s)
  Remaining: [1, 5, 8] → solve([1, 5, 8])

Option B: Burst index 1 (value 1) first
  coins = 3 * 1 * 5 = 15
  Remaining: [3, 5, 8] → solve([3, 5, 8])

Option C: Burst index 2 (value 5) first
  coins = 1 * 5 * 8 = 40
  Remaining: [3, 1, 8] → solve([3, 1, 8])

Option D: Burst index 3 (value 8) first
  coins = 5 * 8 * 1 = 40
  Remaining: [3, 1, 5] → solve([3, 1, 5])
```

For each remaining array, we recursively try all orderings. This leads to **O(n!)** time.

But there's a deeper problem...

---

### Step 2: Why "Burst First" is Hard — The Changing Neighbors Problem

Look at the recursion for "solve the remaining array":

```
Original: [3, 1, 5, 8]
Burst 1 (index 1): remaining = [3, 5, 8]

Now in [3, 5, 8]:
  - Index 0 is 3, its right neighbor is NOW 5 (was 1 before!)
  - Index 1 is 5, its left neighbor is NOW 3 (was 1 before!)

The neighbors changed because we burst 1. So the subproblem
solve([3, 5, 8]) is NOT just solve([index 0..0]) + solve([index 2..3])
— the array structure completely changed!
```

**The Core Problem:** When you burst a balloon, the neighbors of all surrounding balloons change. The subproblem (remaining array) **doesn't have a clean relationship** to any part of the original problem. No two branches share a subproblem → NO reuse → exponential!

---

### Step 3: The Key Insight — Think in REVERSE: "Which balloon is LAST to burst?"

This is the most important idea. Let's build it from scratch.

#### Why "first to burst" doesn't work (the problem):

When you burst a balloon, its neighbors change. So you can't easily break the problem into smaller independent pieces — every burst affects the surrounding context.

#### The flip: think about the LAST balloon instead

Ask yourself: **"What if I already knew which balloon would be the very last one I burst in this section?"**

Here's why that's magical:
- The **last balloon** to burst means **every other balloon in that section is already gone**.
- So when you finally burst that last balloon, it has **no other balloons around it** — only the two **fixed walls** (boundaries) of the section.
- The neighbors of the last balloon are **100% predictable** — they don't change!

**Simple analogy:** Imagine you're the last person to leave a room. You don't know what order everyone else left — but you know that when *you* leave, you're alone with just the door on your left and the door on your right.

#### But we DON'T know which balloon should be last!

That's fine — **we try ALL of them**, one by one, and pick the best. This is exactly what brute force does.

For the full range `solve(left=0, right=5)`, the balloons we can choose as "last" are indices `left+1` to `right-1` = **1, 2, 3, 4** (values 3, 1, 5, 8). We try them **in order**, just like a for-loop.

#### Worked example with `nums = [3, 1, 5, 8]`:

```
padded = [1, 3, 1, 5, 8, 1]   (indices 0 to 5)
          ↑                ↑
       left wall        right wall
       (index 0)        (index 5)
       NEVER burst      NEVER burst

Balloons to try as "last": index 1 (3), index 2 (1), index 3 (5), index 4 (8)
We try each one and pick whichever gives the maximum coins.
```

---

**Try last = 1 (balloon 3 is last to burst in the full range):**

```
When 3 is the LAST to burst between walls 0 and 5:
  - Balloons 1, 5, 8 are ALL ALREADY GONE by then
  - 3's neighbors at that moment = wall[0] (value 1) and wall[5] (value 1)
  - Coins from bursting 3 last = 1 × 3 × 1 = 3

  The problem splits into two rooms:
    solve(left=0, right=1) = nothing between walls 0 and 1 → 0
    solve(left=1, right=5) = burst [1, 5, 8] between walls [3] and [1] → ?

  Total = 3 + 0 + solve(1, 5)
```

---

**Try last = 2 (balloon 1 is last to burst in the full range):**

```
When 1 is the LAST to burst between walls 0 and 5:
  - Balloons 3, 5, 8 are ALL ALREADY GONE by then
  - 1's neighbors at that moment = wall[0] (value 1) and wall[5] (value 1)
  - Coins from bursting 1 last = 1 × 1 × 1 = 1

  The problem splits into two rooms:
    solve(left=0, right=2) = burst [3] between walls [1] and [1] → ?
    solve(left=2, right=5) = burst [5, 8] between walls [1] and [1] → ?

  Total = 1 + solve(0, 2) + solve(2, 5)
```

---

**Try last = 3 (balloon 5 is last to burst in the full range):**

```
When 5 is the LAST to burst between walls 0 and 5:
  - Balloons 3, 1, 8 are ALL ALREADY GONE by then
  - 5's neighbors at that moment = wall[0] (value 1) and wall[5] (value 1)
  - Coins from bursting 5 last = 1 × 5 × 1 = 5

  The problem splits into two rooms:
    solve(left=0, right=3) = burst [3, 1] between walls [1] and [5] → ?
    solve(left=3, right=5) = burst [8] between walls [5] and [1] → ?

  Total = 5 + solve(0, 3) + solve(3, 5)
```

---

**Try last = 4 (balloon 8 is last to burst in the full range):**

```
When 8 is the LAST to burst between walls 0 and 5:
  - Balloons 3, 1, 5 are ALL ALREADY GONE by then
  - 8's neighbors at that moment = wall[0] (value 1) and wall[5] (value 1)
  - Coins from bursting 8 last = 1 × 8 × 1 = 8

  The problem splits into two rooms:
    solve(left=0, right=4) = burst [3, 1, 5] between walls [1] and [8] → ?
    solve(left=4, right=5) = nothing between walls 4 and 5 → 0

  Total = 8 + solve(0, 4) + 0
```

---

**The answer for solve(0, 5) = max of all four options.** We don't know which is best yet — we need to solve those sub-problems first. And for each sub-problem, **we apply the exact same logic: try every balloon as last, split, and recurse.**

This is exactly the for-loop in the brute force code:
```
for (let last = left + 1; last < right; last++) {
    coins = padded[left] * padded[last] * padded[right]
          + solve(left, last)
          + solve(last, right);
    max = Math.max(max, coins);
}
```

---

#### "But wait — inside the sub-problems, won't neighbors still change?"

No! Because the "last" balloon is **NOT burst yet** during the sub-problems. Let's be very precise.

Take the case `last = 2` (balloon 1 is last) for `solve(0, 5)`. The sub-problems are `solve(0, 2)` and `solve(2, 5)`.

**Key: balloon 1 (index 2) is still alive during both sub-problems. It acts as a WALL.**

```
padded = [1, 3, 1, 5, 8, 1]
          0  1  2  3  4  5

STEP 1: Solve solve(left=0, right=2) — burst everything between walls 0 and 2
        That's just balloon 3 (index 1).
        Balloon 1 (index 2) is STILL ALIVE — it's the right wall!
        So balloon 3's neighbors = padded[0]=1 and padded[2]=1
        Coins = 1 × 3 × 1 = 3

        State: [1, -, 1, 5, 8, 1]   (balloon 3 is gone, balloon 1 still here)
                ↑     ↑
              wall   wall (still alive!)

STEP 2: Solve solve(left=2, right=5) — burst everything between walls 2 and 5
        That's balloons 5 (index 3) and 8 (index 4).
        Balloon 1 (index 2) is STILL ALIVE — it's the left wall!
        (This sub-problem itself recurses: try last=3 and last=4)

STEP 3: NOW burst balloon 1 (index 2) — the LAST one
        Everyone else between walls 0 and 5 is gone.
        Its neighbors = padded[0]=1 and padded[5]=1
        Coins = 1 × 1 × 1 = 1
```

**The key insight:** When we say "last is the last to burst," it means:
- **last is NOT burst during solve(left, last) or solve(last, right)** — it's still alive!
- last acts as a **wall** — the right wall for solve(left, last) and the left wall for solve(last, right)
- Since last is still there, it **blocks** the two sub-problems from interfering with each other
- Only AFTER both sub-problems are fully solved do we finally burst last

**This is why neighbors never change unexpectedly.** The "last to burst" balloon physically separates the two sub-problems like a wall between two rooms. Each room's walls are fixed and never move.

#### The pattern (this is exactly what the code does):

```
At EVERY level of recursion:
  1. We have two fixed walls: left and right
  2. We try EACH balloon "last" (from left+1 to right-1) as the LAST to burst
  3. For each choice of "last":
     a. Coins from "last" itself = padded[left] * padded[last] * padded[right]
        (its neighbors are GUARANTEED to be left and right because everything else is gone)
     b. + solve(left, last)   ← left room (last is the right wall here)
     c. + solve(last, right)  ← right room (last is the left wall here)
  4. We pick whichever "last" gives the maximum total coins
  5. Each sub-problem repeats the same process until the room is empty (right - left <= 1)
```

**So the "neighbors changing" problem is solved at EVERY level** — not just the top level. That's why these are truly clean, independent subproblems.

---

### Step 4: The Padded Array — Why Add 1s at Both Ends

#### The problem without padding:

When you burst the very first or very last balloon in the array, there's no neighbor on one side. You'd need to write special `if` checks like:
- "If `i == 0`, left neighbor doesn't exist, treat it as 1"
- "If `i == n-1`, right neighbor doesn't exist, treat it as 1"

That's messy and error-prone.

#### The clean fix — pad with 1s:

We add a virtual balloon with value `1` on each side:

```
Original:  [3, 1, 5, 8]          (indices 0 to 3)
            ↑           ↑
       no left wall   no right wall — edge case problem!

Padded:   [1, 3, 1, 5, 8, 1]    (indices 0 to 5)
            ↑               ↑
       virtual wall     virtual wall — always there!
```

**Key rules:**
1. The virtual `1`s at index `0` and index `5` are **never burst** — they are permanent walls.
2. Any balloon at the edge of the real array now always has a neighbor (the virtual wall).
3. No special cases needed — the formula `padded[left] * padded[last] * padded[right]` always works.

**Why value `1`?** Because multiplying by `1` doesn't change anything. If the boundary is virtual, it contributes `×1`, which is neutral — just like having no boundary at all.

---

### Step 5: The Subproblem Definition

Now let's define the function we're computing, very carefully.

#### What does `dp(left, right)` mean?

```
left  = index of the left wall (boundary balloon — NOT burst)
right = index of the right wall (boundary balloon — NOT burst)

dp(left, right) = the maximum coins you can collect by bursting
                  ALL balloons that are STRICTLY BETWEEN index left and index right

                  ⚠️  Balloons AT index left and index right are NOT burst — they are the walls.
```

**Think of `left` and `right` as the two walls of a room.** `dp(left, right)` asks: "what's the best way to burst everything inside this room?"

#### Base case (empty room):

```
If right - left <= 1:
    There are no balloons between left and right.
    dp(left, right) = 0   (nothing to burst, zero coins)
```

Example: `dp(left=2, right=3)` — between index 2 and 3, there's nothing. Return 0.

#### Recursive case (non-empty room):

Try **every balloon `last` between `left` and `right`** as the **last one to burst** in this room:

```
last = the index of the balloon we choose to burst LAST in this room

For each last from left+1 to right-1:

    coins = padded[left] * padded[last] * padded[right]   ← burst "last" last (walls are left and right)
          + dp(left, last)                                ← best coins from left room
          + dp(last, right)                               ← best coins from right room

dp(left, right) = maximum of all these options
```

#### Why `left+1` to `right-1`? Why not `left` to `right`?

Because `left` and `right` are the **walls** — they are NOT balloons we can burst. The burstable balloons are only the ones **strictly inside** the walls.

```
Example: dp(left=0, right=5)

padded = [1, 3, 1, 5, 8, 1]
          0  1  2  3  4  5
          ↑                ↑
        left             right
        (wall)           (wall)
        CAN'T burst      CAN'T burst

Burstable balloons = indices 1, 2, 3, 4  (values 3, 1, 5, 8)
                     = left+1 to right-1
                     =  0+1   to   5-1
                     =   1    to    4    ✅

So "last" loops over 1, 2, 3, 4 — trying each as the last to burst.
When last=4, that means balloon 8 is the last to burst. ✅
```

If we looped from `left` to `right` (0 to 5), we'd be trying to burst the virtual walls — which makes no sense since they're not real balloons!

**Visual breakdown for `dp(left=0, right=5)` choosing `last = 4` (balloon `8` is last):**

```
padded = [1, 3, 1, 5, 8, 1]
          0  1  2  3  4  5

last = 4 (value 8) is the last to burst between walls 0 and 5:

  coins from "last" itself = padded[0] * padded[4] * padded[5]
                           =    1      *     8      *    1      = 8

  + dp(left=0, right=4) = best way to burst [3, 1, 5] between walls 1 and 8
  + dp(left=4, right=5) = nothing between walls 8 and 1 = 0
```

#### Final answer:

```
dp(left=0, right=n-1)   where n = padded.length

This solves the ENTIRE range — burst everything between the two virtual walls.
```

---

## Algorithm (Brute Force — Recursive, No Memoization)

```
1. Pad the array:  padded = [1, ...nums, 1]
2. n = padded.length       (this is nums.length + 2)
3. Call solve(left=0, right=n-1)

   Why 0 and n-1?  Because those are the two virtual walls:
     padded[0] = 1 (left wall)    padded[n-1] = 1 (right wall)

function solve(left, right):
    BASE CASE:
    if right - left <= 1: return 0   (no balloons between left and right)

    RECURSIVE CASE:
    maxCoins = 0
    for last from left+1 to right-1:           ← try each balloon as LAST to burst
        coins = padded[left] * padded[last] * padded[right]   ← "last" is last, neighbors are left and right
               + solve(left, last)                              ← coins from left room
               + solve(last, right)                             ← coins from right room
        maxCoins = max(maxCoins, coins)
    return maxCoins
```

---

## Code (Brute Force — JavaScript)

```javascript
var maxCoins = function(nums) {
    // Line 1: Pad the array with virtual 1s at both ends
    // This handles out-of-bound neighbors without special cases
    const padded = [1, ...nums, 1];

    // Line 2: Store the length of the padded array
    const n = padded.length;

    // Line 3: Recursive function — finds max coins from bursting
    //         all balloons STRICTLY between index left and right
    const solve = (left, right) => {

        // Line 4: Base case — no balloons between left and right (gap is 0 or 1)
        // right - left <= 1 means they are adjacent (no room for any balloon between them)
        if (right - left <= 1) return 0;

        // Line 5: Track the maximum coins for this range
        let max = 0;

        // Line 6: Try each balloon "last" as the LAST one to burst in range (left, right)
        for (let last = left + 1; last < right; last++) {

            // Line 7: Coins when "last" is burst last: its neighbors are the fixed walls left and right
            //         Plus coins from left room (left to last)
            //         Plus coins from right room (last to right)
            const coins = padded[left] * padded[last] * padded[right]
                        + solve(left, last)
                        + solve(last, right);

            // Line 8: Keep track of the best choice
            max = Math.max(max, coins);
        }

        // Line 9: Return the maximum achievable coins for range (left, right)
        return max;
    };

    // Line 10: Solve for the entire range — all original balloons between virtual boundaries
    //          left=0 (virtual wall) and right=n-1 (virtual wall)
    return solve(0, n - 1);
};
```

---

## Dry Run (Brute Force): `nums = [1, 5]`

**Expected Output: 10**

```
padded = [1, 1, 5, 1]   (indices 0 to 3)
n = 4
Call: solve(0, 3)
```

---

### Call `solve(0, 3)` — burst all balloons in range (0, 3)

`r - l = 3 - 0 = 3 > 1` → not base case, continue

**Try k = 1 (value = 1):**
```
coins = padded[0] * padded[1] * padded[3]  +  solve(0, 1)  +  solve(1, 3)
      =    1      *     1      *     1      +      ?         +       ?
      = 1 + solve(0, 1) + solve(1, 3)
```

  → **`solve(0, 1)`:** `r - l = 1 ≤ 1` → BASE CASE → return **0**

  → **`solve(1, 3)`:** `r - l = 2 > 1` → not base case

  Try k = 2 (value = 5):
  ```
  coins = padded[1] * padded[2] * padded[3]  +  solve(1, 2)  +  solve(2, 3)
        =    1      *     5      *     1      +      0         +       0
        = 5
  ```
  → `solve(1, 2)`: r-l=1 → BASE → **0**
  → `solve(2, 3)`: r-l=1 → BASE → **0**

  `solve(1, 3)` = max(5) = **5**

Back in `solve(0, 3)`, k=1: `coins = 1 + 0 + 5 = 6`, `max = 6`

**Try k = 2 (value = 5):**
```
coins = padded[0] * padded[2] * padded[3]  +  solve(0, 2)  +  solve(2, 3)
      =    1      *     5      *     1      +      ?         +       0
      = 5 + solve(0, 2) + 0
```

  → **`solve(0, 2)`:** `r - l = 2 > 1` → not base case

  Try k = 1 (value = 1):
  ```
  coins = padded[0] * padded[1] * padded[2]  +  solve(0,1)  +  solve(1,2)
        =    1      *     1      *     5      +     0         +     0
        = 5
  ```
  `solve(0, 2)` = **5**

Back in `solve(0, 3)`, k=2: `coins = 5 + 5 + 0 = 10`, `max = max(6, 10) = 10`

**`solve(0, 3)` returns 10 ✅**

---

### Dry Run Summary Table

| Call | k tried | coins per k | Result |
|------|---------|-------------|--------|
| solve(0,3) | k=1: 1+0+5=6,  k=2: 5+5+0=10 | max=10 | **10** |
| solve(0,1) | — | base case | **0** |
| solve(1,3) | k=2: 5+0+0=5 | max=5 | **5** |
| solve(1,2) | — | base case | **0** |
| solve(2,3) | — | base case | **0** |
| solve(0,2) | k=1: 1*1*5+0+0=5 | max=5 | **5** |

**Final Answer: 10 ✅**

---

## Dry Run (Brute Force): `nums = [3, 1, 5, 8]`

**Expected Output: 167**

```
padded = [1, 3, 1, 5, 8, 1]   (indices 0 to 5)
n = 6
Call: solve(left=0, right=5)
```

This follows the **actual execution order** — exactly how the code runs, call by call. Indentation shows nesting depth.

> **How to read:** Each `→ CALL` dives deeper into recursion. Each `← RETURN` comes back up with a result. The deeper the indentation, the deeper we are in the call stack.

---

### `solve(0, 5)` starts — trying each balloon as last

---

#### **last = 1 (value 3):** coins = padded[0]\*padded[1]\*padded[5] + solve(0,1) + solve(1,5)

```
solve(0, 5), last=1:
│
├─→ CALL solve(0, 1)
│   right - left = 1 ≤ 1 → BASE CASE
│   ← RETURN 0
│
├─→ CALL solve(1, 5)
│   right - left = 4 > 1 → recurse
│   │
│   ├── last=2: coins = padded[1]*padded[2]*padded[5] + solve(1,2) + solve(2,5)
│   │           = 3*1*1 = 3
│   │   │
│   │   ├─→ CALL solve(1, 2)
│   │   │   right - left = 1 → BASE CASE
│   │   │   ← RETURN 0
│   │   │
│   │   ├─→ CALL solve(2, 5)
│   │   │   right - left = 3 > 1 → recurse
│   │   │   │
│   │   │   ├── last=3: coins = padded[2]*padded[3]*padded[5] + solve(2,3) + solve(3,5)
│   │   │   │           = 1*5*1 = 5
│   │   │   │   │
│   │   │   │   ├─→ CALL solve(2, 3) → BASE → 0
│   │   │   │   │
│   │   │   │   ├─→ CALL solve(3, 5)
│   │   │   │   │   right - left = 2 > 1 → recurse
│   │   │   │   │   last=4: coins = padded[3]*padded[4]*padded[5] + solve(3,4) + solve(4,5)
│   │   │   │   │           = 5*8*1 = 40
│   │   │   │   │   ├─→ CALL solve(3, 4) → BASE → 0
│   │   │   │   │   ├─→ CALL solve(4, 5) → BASE → 0
│   │   │   │   │   coins = 40 + 0 + 0 = 40
│   │   │   │   │   ← RETURN solve(3,5) = 40
│   │   │   │   │
│   │   │   │   coins = 5 + 0 + 40 = 45,  max = 45
│   │   │   │
│   │   │   ├── last=4: coins = padded[2]*padded[4]*padded[5] + solve(2,4) + solve(4,5)
│   │   │   │           = 1*8*1 = 8
│   │   │   │   │
│   │   │   │   ├─→ CALL solve(2, 4)
│   │   │   │   │   right - left = 2 > 1 → recurse
│   │   │   │   │   last=3: coins = padded[2]*padded[3]*padded[4] + solve(2,3) + solve(3,4)
│   │   │   │   │           = 1*5*8 = 40
│   │   │   │   │   ├─→ CALL solve(2, 3) → BASE → 0
│   │   │   │   │   ├─→ CALL solve(3, 4) → BASE → 0
│   │   │   │   │   coins = 40 + 0 + 0 = 40
│   │   │   │   │   ← RETURN solve(2,4) = 40
│   │   │   │   │
│   │   │   │   ├─→ CALL solve(4, 5) → BASE → 0
│   │   │   │   │
│   │   │   │   coins = 8 + 40 + 0 = 48,  max = max(45, 48) = 48
│   │   │   │
│   │   │   ← RETURN solve(2,5) = 48
│   │   │
│   │   coins = 3 + 0 + 48 = 51,  max = 51
│   │
│   ├── last=3: coins = padded[1]*padded[3]*padded[5] + solve(1,3) + solve(3,5)
│   │           = 3*5*1 = 15
│   │   │
│   │   ├─→ CALL solve(1, 3)
│   │   │   right - left = 2 > 1 → recurse
│   │   │   last=2: coins = padded[1]*padded[2]*padded[3] + solve(1,2) + solve(2,3)
│   │   │           = 3*1*5 = 15
│   │   │   ├─→ CALL solve(1, 2) → BASE → 0
│   │   │   ├─→ CALL solve(2, 3) → BASE → 0
│   │   │   coins = 15 + 0 + 0 = 15
│   │   │   ← RETURN solve(1,3) = 15
│   │   │
│   │   ├─→ CALL solve(3, 5)          ← SAME call as before! Recomputed!
│   │   │   last=4: 5*8*1 + 0 + 0 = 40
│   │   │   ← RETURN solve(3,5) = 40
│   │   │
│   │   coins = 15 + 15 + 40 = 70,  max = max(51, 70) = 70
│   │
│   ├── last=4: coins = padded[1]*padded[4]*padded[5] + solve(1,4) + solve(4,5)
│   │           = 3*8*1 = 24
│   │   │
│   │   ├─→ CALL solve(1, 4)
│   │   │   right - left = 3 > 1 → recurse
│   │   │   │
│   │   │   ├── last=2: coins = padded[1]*padded[2]*padded[4] + solve(1,2) + solve(2,4)
│   │   │   │           = 3*1*8 = 24
│   │   │   │   ├─→ CALL solve(1, 2) → BASE → 0
│   │   │   │   ├─→ CALL solve(2, 4)    ← SAME call as before! Recomputed!
│   │   │   │   │   last=3: 1*5*8 + 0 + 0 = 40
│   │   │   │   │   ← RETURN solve(2,4) = 40
│   │   │   │   coins = 24 + 0 + 40 = 64,  max = 64
│   │   │   │
│   │   │   ├── last=3: coins = padded[1]*padded[3]*padded[4] + solve(1,3) + solve(3,4)
│   │   │   │           = 3*5*8 = 120
│   │   │   │   ├─→ CALL solve(1, 3)    ← SAME call as before! Recomputed!
│   │   │   │   │   last=2: 3*1*5 + 0 + 0 = 15
│   │   │   │   │   ← RETURN solve(1,3) = 15
│   │   │   │   ├─→ CALL solve(3, 4) → BASE → 0
│   │   │   │   coins = 120 + 15 + 0 = 135,  max = max(64, 135) = 135
│   │   │   │
│   │   │   ← RETURN solve(1,4) = 135
│   │   │
│   │   ├─→ CALL solve(4, 5) → BASE → 0
│   │   │
│   │   coins = 24 + 135 + 0 = 159,  max = max(70, 159) = 159
│   │
│   ← RETURN solve(1,5) = 159
│
coins = 1*3*1 + 0 + 159 = 3 + 159 = 162,  max = 162
```

---

#### **last = 2 (value 1):** coins = padded[0]\*padded[2]\*padded[5] + solve(0,2) + solve(2,5)

```
solve(0, 5), last=2:
│
├─→ CALL solve(0, 2)
│   right - left = 2 > 1 → recurse
│   last=1: coins = padded[0]*padded[1]*padded[2] + solve(0,1) + solve(1,2)
│           = 1*3*1 = 3
│   ├─→ CALL solve(0, 1) → BASE → 0
│   ├─→ CALL solve(1, 2) → BASE → 0
│   coins = 3 + 0 + 0 = 3
│   ← RETURN solve(0,2) = 3
│
├─→ CALL solve(2, 5)        ← SAME call as before! Recomputed!
│   (same recursion as above)
│   ← RETURN solve(2,5) = 48
│
coins = 1*1*1 + 3 + 48 = 1 + 3 + 48 = 52,  max = max(162, 52) = 162
```

---

#### **last = 3 (value 5):** coins = padded[0]\*padded[3]\*padded[5] + solve(0,3) + solve(3,5)

```
solve(0, 5), last=3:
│
├─→ CALL solve(0, 3)
│   right - left = 3 > 1 → recurse
│   │
│   ├── last=1: coins = padded[0]*padded[1]*padded[3] + solve(0,1) + solve(1,3)
│   │           = 1*3*5 = 15
│   │   ├─→ CALL solve(0, 1) → BASE → 0
│   │   ├─→ CALL solve(1, 3)    ← Recomputed again!
│   │   │   last=2: 3*1*5 + 0 + 0 = 15
│   │   │   ← RETURN solve(1,3) = 15
│   │   coins = 15 + 0 + 15 = 30,  max = 30
│   │
│   ├── last=2: coins = padded[0]*padded[2]*padded[3] + solve(0,2) + solve(2,3)
│   │           = 1*1*5 = 5
│   │   ├─→ CALL solve(0, 2)    ← Recomputed again!
│   │   │   last=1: 1*3*1 + 0 + 0 = 3
│   │   │   ← RETURN solve(0,2) = 3
│   │   ├─→ CALL solve(2, 3) → BASE → 0
│   │   coins = 5 + 3 + 0 = 8,  max = max(30, 8) = 30
│   │
│   ← RETURN solve(0,3) = 30
│
├─→ CALL solve(3, 5)        ← Recomputed again!
│   last=4: 5*8*1 + 0 + 0 = 40
│   ← RETURN solve(3,5) = 40
│
coins = 1*5*1 + 30 + 40 = 5 + 30 + 40 = 75,  max = max(162, 75) = 162
```

---

#### **last = 4 (value 8):** coins = padded[0]\*padded[4]\*padded[5] + solve(0,4) + solve(4,5)

```
solve(0, 5), last=4:
│
├─→ CALL solve(0, 4)
│   right - left = 4 > 1 → recurse
│   │
│   ├── last=1: coins = padded[0]*padded[1]*padded[4] + solve(0,1) + solve(1,4)
│   │           = 1*3*8 = 24
│   │   ├─→ CALL solve(0, 1) → BASE → 0
│   │   ├─→ CALL solve(1, 4)    ← Recomputed again!
│   │   │   (same recursion: last=2 → 64, last=3 → 135)
│   │   │   ← RETURN solve(1,4) = 135
│   │   coins = 24 + 0 + 135 = 159,  max = 159
│   │
│   ├── last=2: coins = padded[0]*padded[2]*padded[4] + solve(0,2) + solve(2,4)
│   │           = 1*1*8 = 8
│   │   ├─→ CALL solve(0, 2)    ← Recomputed again!
│   │   │   ← RETURN solve(0,2) = 3
│   │   ├─→ CALL solve(2, 4)    ← Recomputed again!
│   │   │   ← RETURN solve(2,4) = 40
│   │   coins = 8 + 3 + 40 = 51,  max = max(159, 51) = 159
│   │
│   ├── last=3: coins = padded[0]*padded[3]*padded[4] + solve(0,3) + solve(3,4)
│   │           = 1*5*8 = 40
│   │   ├─→ CALL solve(0, 3)    ← Recomputed again!
│   │   │   (same recursion: last=1 → 30, last=2 → 8)
│   │   │   ← RETURN solve(0,3) = 30
│   │   ├─→ CALL solve(3, 4) → BASE → 0
│   │   coins = 40 + 30 + 0 = 70,  max = max(159, 70) = 159
│   │
│   ← RETURN solve(0,4) = 159
│
├─→ CALL solve(4, 5) → BASE → 0
│
coins = 1*8*1 + 159 + 0 = 8 + 159 = 167,  max = max(162, 167) = 167   ← NEW WINNER!
```

---

### Final result of `solve(0, 5)`:

```
last=1 (burst 3 last): 162
last=2 (burst 1 last): 52
last=3 (burst 5 last): 75
last=4 (burst 8 last): 167   ← WINNER!

solve(0, 5) = 167 ✅
```

> **Notice all the "Recomputed again!" labels above.** In brute force, calls like `solve(1,3)`, `solve(2,4)`, `solve(3,5)`, `solve(0,2)` etc. are computed **over and over** from different branches. This is exactly what memoization fixes — store the result the first time, reuse it instantly every other time.

---

## Why Brute Force is Slow — Overlapping Subproblems

For larger inputs, the same subproblems are computed multiple times from different branches:

```
solve(0, 5)
├── k=1: solve(0,1) + solve(1,5)
│         └── solve(1,5) calls → solve(1,3), solve(3,5), ...
├── k=2: solve(0,2) + solve(2,5)
│         └── solve(2,5) calls → solve(3,5), ...
│                                     ↑
│                              solve(3,5) called AGAIN!
└── k=3: solve(0,3) + solve(3,5)
                          ↑
                  solve(3,5) computed a THIRD time!
```

There are only `O(n²)` unique subproblems but brute force recomputes them exponentially.

| Approach | Time Complexity | Space Complexity |
|----------|----------------|-----------------|
| Brute Force | O(n! ~ exponential) | O(n) call stack |

---

## Optimized Solution: Top-Down DP (Memoization)

### The Fix: Store Results in a 2D Table

Every unique subproblem is identified by two integers `(left, right)`. Store the answer for each `(left, right)` pair once, never recompute it.

```
memo[left][right] = max coins from bursting all balloons strictly between left and right
```

For `nums = [3, 1, 5, 8]`, padded has 6 elements (indices 0 to 5):

```
memo = 6×6 table initialized to -1

         r=0   r=1   r=2   r=3   r=4   r=5
l=0    [ -1,   -1,   -1,   -1,   -1,   -1 ]
l=1    [ -1,   -1,   -1,   -1,   -1,   -1 ]
l=2    [ -1,   -1,   -1,   -1,   -1,   -1 ]
l=3    [ -1,   -1,   -1,   -1,   -1,   -1 ]
l=4    [ -1,   -1,   -1,   -1,   -1,   -1 ]
l=5    [ -1,   -1,   -1,   -1,   -1,   -1 ]

-1 means "not computed yet"
```

---

## Algorithm (Top-Down DP)

```
1. Pad the array:  padded = [1, ...nums, 1]
2. n = padded.length       (this is nums.length + 2)
3. Create memo[n][n] initialized to -1
4. Call solve(left=0, right=n-1)

function solve(left, right):
    BASE CASE:
    if right - left <= 1: return 0

    MEMO CHECK (new!):
    if memo[left][right] !== -1: return memo[left][right]

    RECURSIVE CASE (same as brute force):
    maxCoins = 0
    for last from left+1 to right-1:
        coins = padded[left] * padded[last] * padded[right]
               + solve(left, last)
               + solve(last, right)
        maxCoins = max(maxCoins, coins)

    SAVE RESULT (new!):
    memo[left][right] = maxCoins
    return maxCoins
```

---

## Code (Top-Down DP — JavaScript)

```javascript
var maxCoins = function(nums) {
    // Line 1: Pad nums with virtual 1s at both ends
    const padded = [1, ...nums, 1];

    // Line 2: Length of padded array
    const n = padded.length;

    // Line 3: 2D memo table of size n×n, initialized to -1 ("not computed yet")
    const memo = Array.from({ length: n }, () => new Array(n).fill(-1));

    // Line 4: Recursive function with memoization
    const solve = (left, right) => {

        // Line 5: Base case — no balloons between left and right
        if (right - left <= 1) return 0;

        // Line 6: Cache hit — already computed this subproblem, return saved answer
        if (memo[left][right] !== -1) return memo[left][right];

        // Line 7: Track best coins for this range
        let max = 0;

        // Line 8: Try each balloon "last" as the LAST to burst between left and right
        for (let last = left + 1; last < right; last++) {

            // Line 9: Coins from "last" being last + coins from left + right rooms
            const coins = padded[left] * padded[last] * padded[right]
                        + solve(left, last)
                        + solve(last, right);

            // Line 10: Keep the best result
            max = Math.max(max, coins);
        }

        // Line 11: Save result to memo before returning (avoid recomputation)
        memo[left][right] = max;

        // Line 12: Return the best coins for this range
        return max;
    };

    // Line 13: Solve for the full range — all original balloons between virtual boundaries
    //          left=0 (virtual wall) and right=n-1 (virtual wall)
    return solve(0, n - 1);
};
```

---

## Dry Run (Top-Down DP): `nums = [3, 1, 5, 8]`

**Expected Output: 167**

```
padded = [1, 3, 1, 5, 8, 1]
          0  1  2  3  4  5
n = 6
Call: solve(0, 5)
```

> **Legend:** 🔵 fresh computation | 🎯 cache hit (returns immediately) | ✅ result saved to memo

---

### Phase 1 — Base Cases (range size ≤ 2, gaps of 1)

All adjacent pairs return 0 immediately:

```
solve(0,1): r-l=1 → BASE → return 0
solve(1,2): r-l=1 → BASE → return 0
solve(2,3): r-l=1 → BASE → return 0
solve(3,4): r-l=1 → BASE → return 0
solve(4,5): r-l=1 → BASE → return 0
```

---

### Phase 2 — Range size 2 (one balloon between l and r)

#### 🔵 `solve(1, 3)` — balloon: index 2 (value 1), boundaries: padded[1]=3, padded[3]=5

```
memo[1][3] = -1 → compute

k = 2 (only option):
  coins = padded[1] * padded[2] * padded[3]  +  solve(1,2)  +  solve(2,3)
        =    3      *     1      *     5      +     0         +     0
        = 15

✅ memo[1][3] = 15   → return 15
```

#### 🔵 `solve(2, 4)` — balloon: index 3 (value 5), boundaries: padded[2]=1, padded[4]=8

```
memo[2][4] = -1 → compute

k = 3 (only option):
  coins = padded[2] * padded[3] * padded[4]  +  solve(2,3)  +  solve(3,4)
        =    1      *     5      *     8      +     0         +     0
        = 40

✅ memo[2][4] = 40   → return 40
```

#### 🔵 `solve(3, 5)` — balloon: index 4 (value 8), boundaries: padded[3]=5, padded[5]=1

```
memo[3][5] = -1 → compute

k = 4 (only option):
  coins = padded[3] * padded[4] * padded[5]  +  solve(3,4)  +  solve(4,5)
        =    5      *     8      *     1      +     0         +     0
        = 40

✅ memo[3][5] = 40   → return 40
```

#### 🔵 `solve(0, 2)` — balloon: index 1 (value 3), boundaries: padded[0]=1, padded[2]=1

```
memo[0][2] = -1 → compute

k = 1 (only option):
  coins = padded[0] * padded[1] * padded[2]  +  solve(0,1)  +  solve(1,2)
        =    1      *     3      *     1      +     0         +     0
        = 3

✅ memo[0][2] = 3   → return 3
```

---

### Phase 3 — Range size 3 (two balloons between l and r)

#### 🔵 `solve(1, 4)` — balloons: indices 2,3 (values 1,5), boundaries: padded[1]=3, padded[4]=8

```
memo[1][4] = -1 → compute

k = 2 (burst value-1 last):
  coins = padded[1] * padded[2] * padded[4]  +  solve(1,2)  +  solve(2,4)
        =    3      *     1      *     8      +     0         +     40
        = 24 + 0 + 40 = 64

k = 3 (burst value-5 last):
  coins = padded[1] * padded[3] * padded[4]  +  solve(1,3)  +  solve(3,4)
        =    3      *     5      *     8      +     15        +     0
        = 120 + 15 + 0 = 135

max(64, 135) = 135
✅ memo[1][4] = 135   → return 135
```

#### 🔵 `solve(0, 3)` — balloons: indices 1,2 (values 3,1), boundaries: padded[0]=1, padded[3]=5

```
memo[0][3] = -1 → compute

k = 1 (burst value-3 last):
  coins = padded[0] * padded[1] * padded[3]  +  solve(0,1)  +  solve(1,3)
        =    1      *     3      *     5      +     0         +     15
        = 15 + 0 + 15 = 30

k = 2 (burst value-1 last):
  coins = padded[0] * padded[2] * padded[3]  +  solve(0,2)  +  solve(2,3)
        =    1      *     1      *     5      +     3         +     0
        = 5 + 3 + 0 = 8

max(30, 8) = 30
✅ memo[0][3] = 30   → return 30
```

#### 🔵 `solve(2, 5)` — balloons: indices 3,4 (values 5,8), boundaries: padded[2]=1, padded[5]=1

```
memo[2][5] = -1 → compute

k = 3 (burst value-5 last):
  coins = padded[2] * padded[3] * padded[5]  +  solve(2,3)  +  solve(3,5)
        =    1      *     5      *     1      +     0         +     40
        = 5 + 0 + 40 = 45

k = 4 (burst value-8 last):
  coins = padded[2] * padded[4] * padded[5]  +  solve(2,4)  +  solve(4,5)
        =    1      *     8      *     1      +     40        +     0
        = 8 + 40 + 0 = 48

max(45, 48) = 48
✅ memo[2][5] = 48   → return 48
```

---

### Phase 4 — Range size 4 (three balloons between l and r)

#### 🔵 `solve(0, 4)` — balloons: indices 1,2,3 (values 3,1,5), boundaries: padded[0]=1, padded[4]=8

```
memo[0][4] = -1 → compute

k = 1 (burst value-3 last):
  coins = padded[0] * padded[1] * padded[4]  +  solve(0,1)  +  solve(1,4)
        =    1      *     3      *     8      +     0         +     135
        = 24 + 0 + 135 = 159

k = 2 (burst value-1 last):
  coins = padded[0] * padded[2] * padded[4]  +  solve(0,2)  +  solve(2,4)
        =    1      *     1      *     8      +     3         +     40
        = 8 + 3 + 40 = 51

k = 3 (burst value-5 last):
  coins = padded[0] * padded[3] * padded[4]  +  solve(0,3)  +  solve(3,4)
        =    1      *     5      *     8      +     30        +     0
        = 40 + 30 + 0 = 70

max(159, 51, 70) = 159
✅ memo[0][4] = 159   → return 159
```

#### 🔵 `solve(1, 5)` — balloons: indices 2,3,4 (values 1,5,8), boundaries: padded[1]=3, padded[5]=1

```
memo[1][5] = -1 → compute

k = 2 (burst value-1 last):
  coins = padded[1] * padded[2] * padded[5]  +  solve(1,2)  +  solve(2,5)
        =    3      *     1      *     1      +     0         +     48
        = 3 + 0 + 48 = 51

k = 3 (burst value-5 last):
  coins = padded[1] * padded[3] * padded[5]  +  solve(1,3)  +  solve(3,5)
        =    3      *     5      *     1      +     15        +     40
        = 15 + 15 + 40 = 70

k = 4 (burst value-8 last):
  coins = padded[1] * padded[4] * padded[5]  +  solve(1,4)  +  solve(4,5)
        =    3      *     8      *     1      +     135       +     0
        = 24 + 135 + 0 = 159

max(51, 70, 159) = 159
✅ memo[1][5] = 159   → return 159
```

---

### Phase 5 — Final Answer: `solve(0, 5)`

#### 🔵 `solve(0, 5)` — ALL four balloons, boundaries: padded[0]=1, padded[5]=1

```
memo[0][5] = -1 → compute

k = 1 (burst value-3 last):
  coins = padded[0] * padded[1] * padded[5]  +  solve(0,1)  +  solve(1,5)
        =    1      *     3      *     1      +     0         +     159
        = 3 + 0 + 159 = 162

k = 2 (burst value-1 last):
  coins = padded[0] * padded[2] * padded[5]  +  solve(0,2)  +  solve(2,5)
        =    1      *     1      *     1      +     3         +     48
        = 1 + 3 + 48 = 52

k = 3 (burst value-5 last):
  coins = padded[0] * padded[3] * padded[5]  +  solve(0,3)  +  solve(3,5)
        =    1      *     5      *     1      +     30        +     40
        = 5 + 30 + 40 = 75

k = 4 (burst value-8 last):
  coins = padded[0] * padded[4] * padded[5]  +  solve(0,4)  +  solve(4,5)
        =    1      *     8      *     1      +     159       +     0
        = 8 + 159 + 0 = 167   ← WINNER!

max(162, 52, 75, 167) = 167
✅ memo[0][5] = 167   → return 167
```

**Final Answer: 167 ✅**

---

### What Does "k=4 is best for solve(0,5)" Mean Physically?

```
k=4 (value 8) is burst LAST in the full range.
Before we burst 8, we earn dp(0,4) = 159 from bursting 3,1,5 optimally.
Then burst 8 with fixed neighbors 1 and 1: coins = 1*8*1 = 8.

Tracing the actual bursting ORDER by expanding inner recursions:
  solve(0,4) chose k=1 (value 3) as last in (0,4):
    → solve(1,4) = 135: burst 1 and 5 first, then 3
    solve(1,4) chose k=3 (value 5) as last in (1,4):
      → solve(1,3) = 15: burst 1 first, then 5
      solve(1,3) chose k=2 (value 1) as last in (1,3):
        → burst 1 last with neighbors padded[1]=3 and padded[3]=5: coins = 3*1*5 = 15

Actual bursting order (innermost "last" = actual first to burst):
  Step 1: Burst index 1 (value 1): neighbors=3,5  → coins = 3*1*5  = 15 → [3, 5, 8]
  Step 2: Burst index 1 (value 5): neighbors=3,8  → coins = 3*5*8  = 120 → [3, 8]
  Step 3: Burst index 0 (value 3): neighbors=1,8  → coins = 1*3*8  = 24 → [8]
  Step 4: Burst index 0 (value 8): neighbors=1,1  → coins = 1*8*1  = 8  → []

Total = 15 + 120 + 24 + 8 = 167 ✅  (matches LeetCode Example 1 exactly!)
```

---

### Memo State After All Calls

```
         r=0  r=1  r=2  r=3  r=4  r=5
l=0    [  0,   0,   3,  30, 159, 167 ]   ← memo[0][5] = 167 is our answer
l=1    [  0,   0,   0,  15, 135, 159 ]
l=2    [  0,   0,   0,   0,  40,  48 ]
l=3    [  0,   0,   0,   0,   0,  40 ]
l=4    [  0,   0,   0,   0,   0,   0 ]
l=5    [  0,   0,   0,   0,   0,   0 ]
```

### Cache Hits in solve(0,5) execution

| # | Cache Hit | In Call | Returned | What Was Avoided |
|---|-----------|---------|----------|-----------------|
| 1 | `solve(1,3)` | `solve(0,3)` k=1 | 15 | Re-expanding solve(1,3) subtree |
| 2 | `solve(2,4)` | `solve(1,4)` k=2 | 40 | Re-expanding solve(2,4) subtree |
| 3 | `solve(3,5)` | `solve(2,5)` k=3 | 40 | Re-expanding solve(3,5) subtree |
| 4 | `solve(0,2)` | `solve(0,3)` k=2 | 3  | Re-expanding solve(0,2) subtree |
| 5 | `solve(1,4)` | `solve(0,4)` k=1 | 135 | Re-expanding solve(1,4) subtree |
| 6 | `solve(0,3)` | `solve(0,4)` k=3 | 30 | Re-expanding solve(0,3) subtree |
| 7 | `solve(2,5)` | `solve(1,5)` k=2 | 48 | Re-expanding solve(2,5) subtree |

| Approach | Time Complexity | Space Complexity |
|----------|----------------|-----------------|
| Brute Force | O(n! ~ exponential) | O(n) call stack |
| Top-Down DP | O(n³) — n² subproblems × n choices each | O(n²) memo + O(n) stack |

---

## Bottom-Up DP (Tabulation) — Iterative Approach

### From Top-Down to Bottom-Up

Instead of starting from the big problem and recursing down, we **build solutions for small ranges first** and combine them into bigger ranges.

| | Top-Down (Memoization) | Bottom-Up (Tabulation) |
|---|---|---|
| **Direction** | Big problem → Small (recursive) | Small → Big (iterative) |
| **Start** | `solve(0, n-1)` | Fill dp for length-2 ranges first |
| **Recursion?** | Yes | No (pure loops) |
| **Risk** | Stack overflow for large n | None |

### The Iteration Order

```
We need dp[left][right] before we can compute any larger range that contains it.
So we iterate by RANGE LENGTH from small to large:

len = 2: solve ranges of size 2 (one balloon inside)
len = 3: solve ranges of size 3, uses len=2 results
len = 4: uses len=2 and len=3 results
...
len = n-1: the full range — answer is dp[0][n-1]
```

---

## Algorithm (Bottom-Up DP)

```
1. padded = [1, ...nums, 1],  n = padded.length
2. dp[n][n] initialized to 0

for len from 2 to n-1:                    ← iterate by range size
    for left from 0 to n-1-len:           ← starting index (left wall)
        right = left + len                ← ending index (right wall)
        for last from left+1 to right-1:  ← try each balloon as LAST to burst
            dp[left][right] = max(dp[left][right],
                                  padded[left]*padded[last]*padded[right]
                                  + dp[left][last] + dp[last][right])

return dp[0][n-1]
```

---

## Code (Bottom-Up DP — JavaScript)

```javascript
var maxCoins = function(nums) {
    // Line 1: Add virtual 1s at both ends
    const padded = [1, ...nums, 1];

    // Line 2: Length of padded array
    const n = padded.length;

    // Line 3: 2D dp table, size n×n, initialized to 0
    // dp[left][right] = max coins from bursting all balloons strictly between left and right
    const dp = Array.from({ length: n }, () => new Array(n).fill(0));

    // Line 4: Iterate by RANGE LENGTH from 2 up to n-1
    // len=2 → one balloon inside; len=n-1 → all balloons inside
    for (let len = 2; len < n; len++) {

        // Line 5: Try all starting positions "left" such that right = left + len stays in bounds
        for (let left = 0; left + len < n; left++) {

            // Line 6: right is the right wall for this range
            const right = left + len;

            // Line 7: Try each balloon "last" as the last to burst in range (left, right)
            for (let last = left + 1; last < right; last++) {

                // Line 8: Coins from "last" being last + previously computed sub-ranges
                const coins = padded[left] * padded[last] * padded[right]
                            + dp[left][last]
                            + dp[last][right];

                // Line 9: Update dp[left][right] if this choice is better
                dp[left][right] = Math.max(dp[left][right], coins);
            }
        }
    }

    // Line 10: The answer is the max coins for the full range
    //          left=0 (virtual wall) to right=n-1 (virtual wall)
    return dp[0][n - 1];
};
```

---

## Dry Run (Bottom-Up DP): `nums = [3, 1, 5, 8]`

**Expected Output: 167**

```
padded = [1, 3, 1, 5, 8, 1]
          0  1  2  3  4  5
n = 6

Initial dp (6×6, all zeros):
         r=0  r=1  r=2  r=3  r=4  r=5
l=0    [  0,   0,   0,   0,   0,   0 ]
l=1    [  0,   0,   0,   0,   0,   0 ]
l=2    [  0,   0,   0,   0,   0,   0 ]
l=3    [  0,   0,   0,   0,   0,   0 ]
l=4    [  0,   0,   0,   0,   0,   0 ]
l=5    [  0,   0,   0,   0,   0,   0 ]
```

---

### Iteration: `len = 2` (one balloon between l and r)

```
l=0, r=2:  k=1: padded[0]*padded[1]*padded[2] + dp[0][1] + dp[1][2]
                = 1*3*1 + 0 + 0 = 3      →  dp[0][2] = 3

l=1, r=3:  k=2: padded[1]*padded[2]*padded[3] + dp[1][2] + dp[2][3]
                = 3*1*5 + 0 + 0 = 15     →  dp[1][3] = 15

l=2, r=4:  k=3: padded[2]*padded[3]*padded[4] + dp[2][3] + dp[3][4]
                = 1*5*8 + 0 + 0 = 40     →  dp[2][4] = 40

l=3, r=5:  k=4: padded[3]*padded[4]*padded[5] + dp[3][4] + dp[4][5]
                = 5*8*1 + 0 + 0 = 40     →  dp[3][5] = 40
```

**dp table after len=2:**
```
         r=0  r=1  r=2  r=3  r=4  r=5
l=0    [  0,   0,   3,   0,   0,   0 ]
l=1    [  0,   0,   0,  15,   0,   0 ]
l=2    [  0,   0,   0,   0,  40,   0 ]
l=3    [  0,   0,   0,   0,   0,  40 ]
```

---

### Iteration: `len = 3` (two balloons between l and r)

```
l=0, r=3 (balloons 3,1 inside, boundaries 1 and 5):
  k=1: 1*3*5 + dp[0][1] + dp[1][3] = 15 + 0 + 15 = 30  →  dp[0][3] = 30
  k=2: 1*1*5 + dp[0][2] + dp[2][3] = 5  + 3 +  0 = 8   →  max(30,8)=30
  dp[0][3] = 30

l=1, r=4 (balloons 1,5 inside, boundaries 3 and 8):
  k=2: 3*1*8 + dp[1][2] + dp[2][4] = 24 + 0 + 40 = 64  →  dp[1][4] = 64
  k=3: 3*5*8 + dp[1][3] + dp[3][4] = 120+15 + 0 = 135  →  max(64,135)=135
  dp[1][4] = 135

l=2, r=5 (balloons 5,8 inside, boundaries 1 and 1):
  k=3: 1*5*1 + dp[2][3] + dp[3][5] = 5  + 0 + 40 = 45  →  dp[2][5] = 45
  k=4: 1*8*1 + dp[2][4] + dp[4][5] = 8  +40 +  0 = 48  →  max(45,48)=48
  dp[2][5] = 48
```

**dp table after len=3:**
```
         r=0  r=1  r=2  r=3  r=4  r=5
l=0    [  0,   0,   3,  30,   0,   0 ]
l=1    [  0,   0,   0,  15, 135,   0 ]
l=2    [  0,   0,   0,   0,  40,  48 ]
l=3    [  0,   0,   0,   0,   0,  40 ]
```

---

### Iteration: `len = 4` (three balloons between l and r)

```
l=0, r=4 (balloons 3,1,5 inside, boundaries 1 and 8):
  k=1: 1*3*8 + dp[0][1] + dp[1][4] = 24 +  0 + 135 = 159  →  dp[0][4] = 159
  k=2: 1*1*8 + dp[0][2] + dp[2][4] = 8  +  3 +  40 = 51   →  max(159,51)=159
  k=3: 1*5*8 + dp[0][3] + dp[3][4] = 40 + 30 +   0 = 70   →  max(159,70)=159
  dp[0][4] = 159

l=1, r=5 (balloons 1,5,8 inside, boundaries 3 and 1):
  k=2: 3*1*1 + dp[1][2] + dp[2][5] = 3  +  0 +  48 = 51   →  dp[1][5] = 51
  k=3: 3*5*1 + dp[1][3] + dp[3][5] = 15 + 15 +  40 = 70   →  max(51,70)=70
  k=4: 3*8*1 + dp[1][4] + dp[4][5] = 24 +135 +   0 = 159  →  max(70,159)=159
  dp[1][5] = 159
```

**dp table after len=4:**
```
         r=0  r=1  r=2  r=3  r=4  r=5
l=0    [  0,   0,   3,  30, 159,   0 ]
l=1    [  0,   0,   0,  15, 135, 159 ]
l=2    [  0,   0,   0,   0,  40,  48 ]
l=3    [  0,   0,   0,   0,   0,  40 ]
```

---

### Iteration: `len = 5` (all four balloons between l and r)

```
l=0, r=5 (ALL balloons inside, boundaries 1 and 1):
  k=1: 1*3*1 + dp[0][1] + dp[1][5] = 3  +  0 + 159 = 162  →  dp[0][5] = 162
  k=2: 1*1*1 + dp[0][2] + dp[2][5] = 1  +  3 +  48 = 52   →  max(162,52)=162
  k=3: 1*5*1 + dp[0][3] + dp[3][5] = 5  + 30 +  40 = 75   →  max(162,75)=162
  k=4: 1*8*1 + dp[0][4] + dp[4][5] = 8  +159 +   0 = 167  →  max(162,167)=167 ← WINNER!
  dp[0][5] = 167
```

**Final dp table:**
```
         r=0  r=1  r=2  r=3  r=4  r=5
l=0    [  0,   0,   3,  30, 159, 167 ]   ← dp[0][5] = 167 is the answer
l=1    [  0,   0,   0,  15, 135, 159 ]
l=2    [  0,   0,   0,   0,  40,  48 ]
l=3    [  0,   0,   0,   0,   0,  40 ]
l=4    [  0,   0,   0,   0,   0,   0 ]
l=5    [  0,   0,   0,   0,   0,   0 ]
```

**Return `dp[0][5] = 167` ✅**

---

## Complexity Summary

| Approach | Time Complexity | Space Complexity | Notes |
|----------|----------------|-----------------|-------|
| Brute Force | O(n!) exponential | O(n) call stack | No reuse of subproblems |
| Top-Down DP | O(n³) | O(n²) memo + O(n) stack | Computes only needed cells |
| Bottom-Up DP | O(n³) | O(n²) dp table, no stack | All cells filled iteratively |

> For `n = 500` (LeetCode constraint): `n³ = 125,000,000` — feasible. Brute force `n!` is astronomically large.
