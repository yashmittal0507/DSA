### [Target Sum: LeetCode 494](https://leetcode.com/problems/target-sum/description/)

---

## Understanding the Problem

You are given an integer array `nums` and an integer `target`.

You want to build an **expression** by adding a `+` or `-` sign **before each element** in nums, then **concatenate all** the elements to find how many **different expressions** evaluate to the `target`.

**Simply put:** For every number, you choose to **add** it or **subtract** it. Count the total number of ways to reach `target`.

**LeetCode Examples:**

| # | nums | target | Answer | Explanation |
|---|------|--------|--------|-------------|
| 1 | `[1,1,1,1,1]` | `3` | **5** | 5 different ways to get sum = 3 |
| 2 | `[1]` | `1` | **1** | Only `+1 = 1` |

> **Example 1 Explanation:** `nums = [1,1,1,1,1]`, `target = 3`. The 5 ways are:
> - `-1 + 1 + 1 + 1 + 1 = 3`
> - `+1 - 1 + 1 + 1 + 1 = 3`
> - `+1 + 1 - 1 + 1 + 1 = 3`
> - `+1 + 1 + 1 - 1 + 1 = 3`
> - `+1 + 1 + 1 + 1 - 1 = 3`

> **Example 2 Explanation:** `nums = [1]`, `target = 1`. Only way: `+1 = 1`.

**Constraints:**
- `1 <= nums.length <= 20`
- `0 <= nums[i] <= 1000`
- `0 <= sum(nums[i]) <= 1000`
- `-1000 <= target <= 1000`

---

## How did we arrive at the approach?

### Step 1: Let's think with an example

Take `nums = [1, 1, 1, 1, 1]`, `target = 3`.

For each number, we can either **add** or **subtract** it. Let's trace a few choices:

```
Start with sum = 0

Element nums[0] = 1:
  Choice A: +1 → sum = 1
  Choice B: -1 → sum = -1

Element nums[1] = 1 (continuing from sum = 1):
  Choice A: +1 → sum = 2
  Choice B: -1 → sum = 0

Element nums[1] = 1 (continuing from sum = -1):
  Choice A: +1 → sum = 0
  Choice B: -1 → sum = -2
```

At each step, we have **2 choices** → this creates a **binary tree** of decisions!

```
                        sum=0
                       /      \
               +1 (sum=1)    -1 (sum=-1)
               /      \        /       \
        +1 (sum=2)  -1(sum=0) +1(sum=0) -1(sum=-2)
         /    \      /    \     /    \     /     \
       ... keeps branching until we process all 5 elements
```

When we reach the **last element** (index 4), if the current sum equals `target = 3`, we found **one valid way**!

### Step 2: Building the Intuition

At each index `i`, with current sum `currentSum`:
- **Option 1:** Add `nums[i]` → move to index `i+1` with sum = `currentSum + nums[i]`
- **Option 2:** Subtract `nums[i]` → move to index `i+1` with sum = `currentSum - nums[i]`

When we've processed all elements (`i == n`):
- If `currentSum == target` → return **1** (found a valid way!)
- Otherwise → return **0** (this path doesn't work)

The **total count** = sum of all valid paths from both choices.

### Step 3: The Recurrence

```
solve(i, currentSum) =
  Base case:
    if i == n:
      if currentSum == target: return 1     ← found a valid expression!
      else:                    return 0     ← this path didn't work

  Recursive case:
    add = solve(i + 1, currentSum + nums[i])   ← choose + for nums[i]
    sub = solve(i + 1, currentSum - nums[i])   ← choose - for nums[i]
    return add + sub                            ← total ways = sum of both
```

**Why `add + sub`?** We need the **total number** of ways, so we **add** the counts from both branches (not max, because we want ALL ways).

---

## Brute Force (Recursion)

### Algorithm

```
function solve(nums, i, currentSum, target):
    if i == nums.length:
        if currentSum == target: return 1
        else: return 0

    add = solve(nums, i+1, currentSum + nums[i], target)
    sub = solve(nums, i+1, currentSum - nums[i], target)

    return add + sub
```

### Code (JavaScript) — with line-by-line explanation

```javascript
var findTargetSumWays = function(nums, target) {
    // Start recursion from index 0 with initial sum = 0
    return solve(nums, 0, 0, target);
};

function solve(nums, i, currentSum, target) {
    // BASE CASE: we've assigned +/- to all elements
    // If current running sum equals target, we found 1 valid expression
    // Otherwise, this path contributes 0 valid expressions
    if (i === nums.length) {
        return currentSum === target ? 1 : 0;
    }

    // CHOICE 1: Add nums[i] to the current sum
    // Recurse to the next index with updated sum
    const add = solve(nums, i + 1, currentSum + nums[i], target);

    // CHOICE 2: Subtract nums[i] from the current sum
    // Recurse to the next index with updated sum
    const sub = solve(nums, i + 1, currentSum - nums[i], target);

    // Total ways = ways from adding + ways from subtracting
    // We sum them because each valid path is a unique expression
    return add + sub;
}
```

### Code (Python) — with line-by-line explanation

```python
def findTargetSumWays(nums, target):
    # Kick off recursion: start at index 0, running sum = 0
    return solve(nums, 0, 0, target)

def solve(nums, i, current_sum, target):
    # BASE CASE: all elements processed
    # Return 1 if we hit the target, 0 otherwise
    if i == len(nums):
        return 1 if current_sum == target else 0

    # CHOICE 1: add nums[i]
    add = solve(nums, i + 1, current_sum + nums[i], target)

    # CHOICE 2: subtract nums[i]
    sub = solve(nums, i + 1, current_sum - nums[i], target)

    # Total valid expressions = sum of both choices
    return add + sub
```

### Why is this slow?

Each element branches into **2** choices, so the total recursive calls = **2^n**.

**Time:** O(2^n) — exponential!
**Space:** O(n) — recursion stack depth (max depth = n elements)

---

## Dry Run (Brute Force): `nums = [1,1,1,1,1]`, `target = 3`

Expected answer: **5**

> **How to read this dry run:**
> - We have 5 numbers. For each number, we choose **+ or −**.
> - That gives us **2^5 = 32 possible paths** (like flipping 5 coins).
> - We walk through **every path**, compute the final sum, and check if it equals `target = 3`.
> - Each path is one complete journey from index 0 to index 4.

### Understanding the recursion flow

At each element, the function **branches into two calls**. Think of it like this:

```
"I'm at index i with sum so far = currentSum"
  → Option A: ADD nums[i]   → go to index i+1 with sum = currentSum + nums[i]
  → Option B: SUB nums[i]   → go to index i+1 with sum = currentSum - nums[i]
  → When i reaches 5 (past the last element), check: is sum == 3?
```

### Let's trace path by path

**Starting point:** `solve(i=0, currentSum=0)` — we're at index 0, sum is 0.

---

#### 🔵 PATH 1: `+1, +1, +1, +1, +1`

We choose **ADD** at every step:

| Step | Index (i) | nums[i] | Choice | Sum Before | Sum After |
|------|-----------|---------|--------|------------|-----------|
| 1 | 0 | 1 | **+1** | 0 | 0 + 1 = **1** |
| 2 | 1 | 1 | **+1** | 1 | 1 + 1 = **2** |
| 3 | 2 | 1 | **+1** | 2 | 2 + 1 = **3** |
| 4 | 3 | 1 | **+1** | 3 | 3 + 1 = **4** |
| 5 | 4 | 1 | **+1** | 4 | 4 + 1 = **5** |

→ i = 5 (done). Sum = **5**. Is 5 == 3? **NO** ❌ → return **0**

---

#### 🔵 PATH 2: `+1, +1, +1, +1, -1`

Same as Path 1 but **subtract** at the last step:

| Step | Index (i) | nums[i] | Choice | Sum Before | Sum After |
|------|-----------|---------|--------|------------|-----------|
| 1 | 0 | 1 | **+1** | 0 | **1** |
| 2 | 1 | 1 | **+1** | 1 | **2** |
| 3 | 2 | 1 | **+1** | 2 | **3** |
| 4 | 3 | 1 | **+1** | 3 | **4** |
| 5 | 4 | 1 | **−1** | 4 | 4 − 1 = **3** |

→ i = 5 (done). Sum = **3**. Is 3 == 3? **YES** ✅ → return **1** 🎉

---

#### 🔵 PATH 3: `+1, +1, +1, -1, +1`

| Step | Index (i) | nums[i] | Choice | Sum Before | Sum After |
|------|-----------|---------|--------|------------|-----------|
| 1 | 0 | 1 | **+1** | 0 | **1** |
| 2 | 1 | 1 | **+1** | 1 | **2** |
| 3 | 2 | 1 | **+1** | 2 | **3** |
| 4 | 3 | 1 | **−1** | 3 | 3 − 1 = **2** |
| 5 | 4 | 1 | **+1** | 2 | 2 + 1 = **3** |

→ Sum = **3** == 3? **YES** ✅ → return **1** 🎉

---

#### 🔵 PATH 4: `+1, +1, +1, -1, -1`

| Step | Index (i) | nums[i] | Choice | Sum Before | Sum After |
|------|-----------|---------|--------|------------|-----------|
| 1 | 0 | 1 | **+1** | 0 | **1** |
| 2 | 1 | 1 | **+1** | 1 | **2** |
| 3 | 2 | 1 | **+1** | 2 | **3** |
| 4 | 3 | 1 | **−1** | 3 | **2** |
| 5 | 4 | 1 | **−1** | 2 | 2 − 1 = **1** |

→ Sum = **1** ≠ 3? **NO** ❌ → return **0**

---

#### 🔵 PATH 5: `+1, +1, -1, +1, +1`

| Step | Index (i) | nums[i] | Choice | Sum Before | Sum After |
|------|-----------|---------|--------|------------|-----------|
| 1 | 0 | 1 | **+1** | 0 | **1** |
| 2 | 1 | 1 | **+1** | 1 | **2** |
| 3 | 2 | 1 | **−1** | 2 | 2 − 1 = **1** |
| 4 | 3 | 1 | **+1** | 1 | 1 + 1 = **2** |
| 5 | 4 | 1 | **+1** | 2 | 2 + 1 = **3** |

→ Sum = **3** == 3? **YES** ✅ → return **1** 🎉

---

#### 🔵 PATH 6: `+1, +1, -1, +1, -1`

| Step | Index (i) | nums[i] | Choice | Sum Before | Sum After |
|------|-----------|---------|--------|------------|-----------|
| 1 | 0 | 1 | **+1** | 0 | **1** |
| 2 | 1 | 1 | **+1** | 1 | **2** |
| 3 | 2 | 1 | **−1** | 2 | **1** |
| 4 | 3 | 1 | **+1** | 1 | **2** |
| 5 | 4 | 1 | **−1** | 2 | 2 − 1 = **1** |

→ Sum = **1** ≠ 3? **NO** ❌ → return **0**

---

#### 🔵 PATH 7: `+1, +1, -1, -1, +1`

| Step | Index (i) | nums[i] | Choice | Sum Before | Sum After |
|------|-----------|---------|--------|------------|-----------|
| 1 | 0 | 1 | **+1** | 0 | **1** |
| 2 | 1 | 1 | **+1** | 1 | **2** |
| 3 | 2 | 1 | **−1** | 2 | **1** |
| 4 | 3 | 1 | **−1** | 1 | 1 − 1 = **0** |
| 5 | 4 | 1 | **+1** | 0 | 0 + 1 = **1** |

→ Sum = **1** ≠ 3? **NO** ❌ → return **0**

---

#### 🔵 PATH 8: `+1, +1, -1, -1, -1`

| Step | Index (i) | nums[i] | Choice | Sum Before | Sum After |
|------|-----------|---------|--------|------------|-----------|
| 1 | 0 | 1 | **+1** | 0 | **1** |
| 2 | 1 | 1 | **+1** | 1 | **2** |
| 3 | 2 | 1 | **−1** | 2 | **1** |
| 4 | 3 | 1 | **−1** | 1 | **0** |
| 5 | 4 | 1 | **−1** | 0 | 0 − 1 = **−1** |

→ Sum = **−1** ≠ 3? **NO** ❌ → return **0**

---

> **Pause! Let's see how the recursion collects results so far.**
>
> Paths 1-8 all started with `+1, +1` (indices 0 and 1). Now the recursion **bubbles up**:
>
> ```
> solve(i=2, cs=2)                           ← entered after choosing +1, +1
>   ├── ADD → solve(i=3, cs=3)
>   │         ├── ADD → solve(i=4, cs=4)
>   │         │         ├── Path 1: sum=5 → 0
>   │         │         └── Path 2: sum=3 → 1  ✅
>   │         │         return 0 + 1 = 1
>   │         └── SUB → solve(i=4, cs=2)
>   │                   ├── Path 3: sum=3 → 1  ✅
>   │                   └── Path 4: sum=1 → 0
>   │                   return 1 + 0 = 1
>   │         return 1 + 1 = 2
>   └── SUB → solve(i=3, cs=1)
>             ├── ADD → solve(i=4, cs=2)
>             │         ├── Path 5: sum=3 → 1  ✅
>             │         └── Path 6: sum=1 → 0
>             │         return 1 + 0 = 1
>             └── SUB → solve(i=4, cs=0)
>                       ├── Path 7: sum=1 → 0
>                       └── Path 8: sum=-1 → 0
>                       return 0 + 0 = 0
>             return 1 + 0 = 1
>   return 2 + 1 = 3             ← 3 valid paths found so far!
> ```

---

Now continuing with paths that start with `+1, −1`:

#### 🔵 PATH 9: `+1, -1, +1, +1, +1`

| Step | Index (i) | nums[i] | Choice | Sum Before | Sum After |
|------|-----------|---------|--------|------------|-----------|
| 1 | 0 | 1 | **+1** | 0 | **1** |
| 2 | 1 | 1 | **−1** | 1 | 1 − 1 = **0** |
| 3 | 2 | 1 | **+1** | 0 | **1** |
| 4 | 3 | 1 | **+1** | 1 | **2** |
| 5 | 4 | 1 | **+1** | 2 | 2 + 1 = **3** |

→ Sum = **3** == 3? **YES** ✅ → return **1** 🎉

---

#### 🔵 PATH 10: `+1, -1, +1, +1, -1`

| Step | Index (i) | nums[i] | Choice | Sum Before | Sum After |
|------|-----------|---------|--------|------------|-----------|
| 1 | 0 | 1 | **+1** | 0 | **1** |
| 2 | 1 | 1 | **−1** | 1 | **0** |
| 3 | 2 | 1 | **+1** | 0 | **1** |
| 4 | 3 | 1 | **+1** | 1 | **2** |
| 5 | 4 | 1 | **−1** | 2 | 2 − 1 = **1** |

→ Sum = **1** ≠ 3? **NO** ❌ → return **0**

---

#### 🔵 PATH 11: `+1, -1, +1, -1, +1`

| Step | Index (i) | nums[i] | Choice | Sum Before | Sum After |
|------|-----------|---------|--------|------------|-----------|
| 1 | 0 | 1 | **+1** | 0 | **1** |
| 2 | 1 | 1 | **−1** | 1 | **0** |
| 3 | 2 | 1 | **+1** | 0 | **1** |
| 4 | 3 | 1 | **−1** | 1 | 1 − 1 = **0** |
| 5 | 4 | 1 | **+1** | 0 | 0 + 1 = **1** |

→ Sum = **1** ≠ 3? **NO** ❌ → return **0**

---

#### 🔵 PATH 12: `+1, -1, +1, -1, -1`

| Step | Index (i) | nums[i] | Choice | Sum Before | Sum After |
|------|-----------|---------|--------|------------|-----------|
| 1 | 0 | 1 | **+1** | 0 | **1** |
| 2 | 1 | 1 | **−1** | 1 | **0** |
| 3 | 2 | 1 | **+1** | 0 | **1** |
| 4 | 3 | 1 | **−1** | 1 | **0** |
| 5 | 4 | 1 | **−1** | 0 | 0 − 1 = **−1** |

→ Sum = **−1** ≠ 3? **NO** ❌ → return **0**

---

#### 🔵 PATH 13: `+1, -1, -1, +1, +1`

| Step | Index (i) | nums[i] | Choice | Sum Before | Sum After |
|------|-----------|---------|--------|------------|-----------|
| 1 | 0 | 1 | **+1** | 0 | **1** |
| 2 | 1 | 1 | **−1** | 1 | **0** |
| 3 | 2 | 1 | **−1** | 0 | 0 − 1 = **−1** |
| 4 | 3 | 1 | **+1** | −1 | −1 + 1 = **0** |
| 5 | 4 | 1 | **+1** | 0 | 0 + 1 = **1** |

→ Sum = **1** ≠ 3? **NO** ❌ → return **0**

---

#### 🔵 PATHS 14-16: `+1, -1, -1, +1, -1` / `+1, -1, -1, -1, +1` / `+1, -1, -1, -1, -1`

These all end with sums of **−1**, **−1**, and **−3** respectively. All **≠ 3** ❌ → return **0** each.

---

> **Pause again! Let's bubble up results for `solve(i=1, cs=1)` (all paths starting with +1):**
>
> ```
> solve(i=1, cs=1)
>   ├── ADD → solve(i=2, cs=2) = 3     ← Paths 1-8: found 3 valid
>   └── SUB → solve(i=2, cs=0) = 1     ← Paths 9-16: found 1 valid
>   return 3 + 1 = 4                    ← 4 valid paths starting with +1
> ```

---

Now the paths starting with `−1` (indices 0):

#### 🔵 PATH 17: `-1, +1, +1, +1, +1`

| Step | Index (i) | nums[i] | Choice | Sum Before | Sum After |
|------|-----------|---------|--------|------------|-----------|
| 1 | 0 | 1 | **−1** | 0 | 0 − 1 = **−1** |
| 2 | 1 | 1 | **+1** | −1 | −1 + 1 = **0** |
| 3 | 2 | 1 | **+1** | 0 | **1** |
| 4 | 3 | 1 | **+1** | 1 | **2** |
| 5 | 4 | 1 | **+1** | 2 | 2 + 1 = **3** |

→ Sum = **3** == 3? **YES** ✅ → return **1** 🎉

---

#### 🔵 PATH 18: `-1, +1, +1, +1, -1`

| Step | Index (i) | nums[i] | Choice | Sum Before | Sum After |
|------|-----------|---------|--------|------------|-----------|
| 1 | 0 | 1 | **−1** | 0 | **−1** |
| 2 | 1 | 1 | **+1** | −1 | **0** |
| 3 | 2 | 1 | **+1** | 0 | **1** |
| 4 | 3 | 1 | **+1** | 1 | **2** |
| 5 | 4 | 1 | **−1** | 2 | 2 − 1 = **1** |

→ Sum = **1** ≠ 3? **NO** ❌ → return **0**

---

#### 🔵 PATHS 19-24: Remaining `-1, +1, ...` paths

All produce final sums of **1, −1, 1, −1, −1, −3**. All **≠ 3** ❌ → return **0** each.

> **💡 Key observation:** After choosing `−1, +1` (steps 1-2), the sum is **0** — this is the **exact same state** as after choosing `+1, −1`! Both arrive at `solve(i=2, cs=0)`. The brute force **recomputes** this entire subtree, getting the same result **1** again. This is the overlapping subproblem!

---

#### 🔵 PATHS 25-32: All paths starting with `-1, -1, ...`

After `−1, −1`, sum = **−2**. From here, with only three 1s left, the maximum we can reach is −2 + 1 + 1 + 1 = **1**, which is still < 3. So **none** of these 8 paths can reach target 3.

All return **0** ❌.

---

### Final Result: Bubbling up to the top

```
solve(i=0, cs=0)
  ├── ADD (+1) → solve(i=1, cs=1)
  │     ├── ADD (+1) → solve(i=2, cs=2) = 3   ← Paths 1-8
  │     └── SUB (−1) → solve(i=2, cs=0) = 1   ← Paths 9-16
  │     return 3 + 1 = 4
  │
  └── SUB (−1) → solve(i=1, cs=-1)
        ├── ADD (+1) → solve(i=2, cs=0) = 1   ← Paths 17-24 (SAME as above! 💡)
        └── SUB (−1) → solve(i=2, cs=-2) = 0  ← Paths 25-32
        return 1 + 0 = 1

Final answer = 4 + 1 = 5 ✅
```

### Summary of all 32 paths

| Path # | Signs: `[0] [1] [2] [3] [4]` | Final Sum | = 3? |
|--------|------------------------------|-----------|------|
| 1 | + + + + + | 5 | ❌ |
| 2 | + + + + − | **3** | ✅ |
| 3 | + + + − + | **3** | ✅ |
| 4 | + + + − − | 1 | ❌ |
| 5 | + + − + + | **3** | ✅ |
| 6 | + + − + − | 1 | ❌ |
| 7 | + + − − + | 1 | ❌ |
| 8 | + + − − − | −1 | ❌ |
| 9 | + − + + + | **3** | ✅ |
| 10 | + − + + − | 1 | ❌ |
| 11 | + − + − + | 1 | ❌ |
| 12 | + − + − − | −1 | ❌ |
| 13 | + − − + + | 1 | ❌ |
| 14 | + − − + − | −1 | ❌ |
| 15 | + − − − + | −1 | ❌ |
| 16 | + − − − − | −3 | ❌ |
| 17 | − + + + + | **3** | ✅ |
| 18 | − + + + − | 1 | ❌ |
| 19 | − + + − + | 1 | ❌ |
| 20 | − + + − − | −1 | ❌ |
| 21 | − + − + + | 1 | ❌ |
| 22 | − + − + − | −1 | ❌ |
| 23 | − + − − + | −1 | ❌ |
| 24 | − + − − − | −3 | ❌ |
| 25 | − − + + + | 1 | ❌ |
| 26 | − − + + − | −1 | ❌ |
| 27 | − − + − + | −1 | ❌ |
| 28 | − − + − − | −3 | ❌ |
| 29 | − − − + + | −1 | ❌ |
| 30 | − − − + − | −3 | ❌ |
| 31 | − − − − + | −3 | ❌ |
| 32 | − − − − − | −5 | ❌ |

**Count of ✅ = 5** → Answer = **5** ✅

> **💡 Overlapping subproblem spotted:** Look at Paths 9-16 and Paths 17-24. Both groups enter `solve(i=2, cs=0)` (after `+1,−1` and `−1,+1` respectively). Brute force computes this subtree **twice** and gets the same answer both times. This is exactly what memoization will fix!

---

## Dry Run (Brute Force): `nums = [1]`, `target = 1`

Expected answer: **1**

Only 1 element → only **2 possible paths** (2^1 = 2):

| Path # | Choice for nums[0]=1 | Final Sum | = 1? |
|--------|----------------------|-----------|------|
| 1 | **+1** | 0 + 1 = **1** | ✅ |
| 2 | **−1** | 0 − 1 = **−1** | ❌ |

```
solve(i=0, cs=0)
  ├── ADD (+1) → solve(i=1, cs=1) → cs==1 ✅ → return 1
  └── SUB (−1) → solve(i=1, cs=-1) → cs≠1 → return 0

Final: 1 + 0 = 1 ✅
```

Only one way: `+1 = 1`.

---

## Optimized: DP Top-Down (Memoization)

### Why is the brute force slow?

In the brute force dry run, we saw `solve(i=2, cs=0)` was computed **twice**. For larger inputs, the **same `(index, sum)` pair gets recomputed many times**, leading to exponential work.

The fix: **before computing any `solve(i, currentSum)`, check if we already have the answer saved. If yes, return it instantly. If no, compute it and save it.**

### Why NOT a 2D array? (Common Mistake ⚠️)

Your first instinct might be to create a 2D array for memoization like we do in most DP problems:

```javascript
// ❌ WRONG — This will NOT work for this problem!
const memo = Array.from({length: n}, () => new Array(target + 1).fill(0));
```

This approach has **3 critical problems:**

**Problem 1: `currentSum` can be NEGATIVE — arrays can't have negative indices**

When we subtract elements, the running sum goes negative. For `nums = [1,1,1,1,1]`, sums range from **-5 to +5**.

```
Path: -1, -1, -1, -1, -1 → sum = -5
Path: +1, +1, +1, +1, +1 → sum = +5
```

If we try `memo[i][-3]`, JavaScript doesn't crash — it silently creates a property on the array object that **never gets checked properly**. The memo effectively **doesn't work** for any path that goes negative.

**Problem 2: Array size `target + 1` is too small**

The sum doesn't just range from `0` to `target`. It ranges from **`-totalSum` to `+totalSum`**.

For `nums = [1,1,1,1,1]`, `target = 3`:
- `totalSum` = 5
- Possible sums = **-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5** (11 values!)
- But `new Array(target + 1)` = `new Array(4)` → only slots for indices 0, 1, 2, 3

Sums like 4, 5 would be **out of bounds**, and negative sums are completely impossible.

**Problem 3: Using `0` as "not computed" sentinel is wrong**

```javascript
// ❌ WRONG — can't distinguish "not computed" from "computed, answer is 0"
if (memo[i][currentSum] !== 0) {
    return memo[i][currentSum];
}
```

A subproblem can **legitimately return 0** — meaning "there are 0 ways to reach the target from this state." But the check `!== 0` treats that cached `0` as "not computed yet" and **recomputes** the entire subtree, defeating the purpose of memoization.

> With a 2D array you'd need to use `-1` as sentinel and `fill(-1)`, but that still doesn't solve problems 1 and 2.

### Why a Map/Dictionary? ✅

Our recursive function depends on **two changing inputs**:
1. **`i`** — the current index (0 to n)
2. **`currentSum`** — the running sum (can be negative!)

So we need a memo indexed by **(i, currentSum)**.

A **Map** (JavaScript) or **dictionary** (Python) solves all 3 problems:

| Problem | 2D Array | Map/Dictionary |
|---------|----------|----------------|
| Negative sums | ❌ Can't use negative array indices | ✅ Keys can be any value: `"2,-3"` |
| Size limits | ❌ Must pre-allocate correct size | ✅ Grows dynamically, no pre-allocation |
| "Not computed" check | ❌ `!== 0` confuses 0 results with empty | ✅ `memo.has(key)` — either the key exists or it doesn't |

```
Key: (i, currentSum) → "have we seen this state before?"
Value: number of ways to reach target from this state
```

### What changes from brute force?

Only **3 lines** are added:

```
// BEFORE the recursive logic — check if already computed
if memo has key (i, currentSum):
    return memo[(i, currentSum)]            // ← cache HIT, skip!

// ... same logic as before ...

// AFTER computing — save the answer before returning
memo[(i, currentSum)] = result              // ← save for future use
```

### Algorithm (Top-Down DP)

```
Create a memo (map/dictionary)

function solve(nums, i, currentSum, target):
    BASE CASE:
    if i == nums.length:
        return 1 if currentSum == target else 0

    MEMO CHECK (new!):
    if (i, currentSum) is in memo:
        return memo[(i, currentSum)]

    RECURSIVE CASE (same as brute force):
    add = solve(nums, i+1, currentSum + nums[i], target)
    sub = solve(nums, i+1, currentSum - nums[i], target)
    result = add + sub

    SAVE TO MEMO (new!):
    memo[(i, currentSum)] = result

    return result
```

### Code (JavaScript) — with line-by-line explanation

```javascript
var findTargetSumWays = function(nums, target) {
    // Use a Map to store computed results
    // Key format: "i,currentSum" (string key for Map)
    // Value: number of ways to reach target from state (i, currentSum)
    const memo = new Map();

    // Inner recursive function
    const solve = (i, currentSum) => {
        // BASE CASE: we've assigned +/- to all elements
        // If our running sum equals target → found 1 valid expression
        // Otherwise → 0 valid expressions from this path
        if (i === nums.length) {
            return currentSum === target ? 1 : 0;
        }

        // Create a unique key for this state: (index, currentSum)
        // Two calls with the same (i, currentSum) will always produce the same result
        const key = `${i},${currentSum}`;

        // MEMO CHECK: if we've already solved this exact state, return cached result
        // This is what prevents exponential recomputation!
        if (memo.has(key)) return memo.get(key);

        // CHOICE 1: Add nums[i] → recurse with updated sum
        const add = solve(i + 1, currentSum + nums[i]);

        // CHOICE 2: Subtract nums[i] → recurse with updated sum
        const sub = solve(i + 1, currentSum - nums[i]);

        // Total ways = ways from adding + ways from subtracting
        const result = add + sub;

        // SAVE TO MEMO: cache this result so we never recompute this state
        memo.set(key, result);

        // Return the computed result
        return result;
    };

    // Start from index 0 with sum = 0
    return solve(0, 0);
};
```

### Code (Python) — with line-by-line explanation

```python
def findTargetSumWays(nums, target):
    # Dictionary to cache results: key = (index, currentSum), value = count of ways
    memo = {}

    def solve(i, current_sum):
        # BASE CASE: all elements processed
        # Return 1 if sum equals target (valid expression), else 0
        if i == len(nums):
            return 1 if current_sum == target else 0

        # MEMO CHECK: if this (index, sum) state was already computed, return it
        # This avoids redundant work on overlapping subproblems
        if (i, current_sum) in memo:
            return memo[(i, current_sum)]

        # CHOICE 1: add nums[i] to running sum
        add = solve(i + 1, current_sum + nums[i])

        # CHOICE 2: subtract nums[i] from running sum
        sub = solve(i + 1, current_sum - nums[i])

        # Store result in memo before returning
        result = add + sub
        memo[(i, current_sum)] = result

        return result

    # Start recursion from index 0, initial sum = 0
    return solve(0, 0)
```

| Approach | Time Complexity | Space Complexity |
|----------|----------------|------------------|
| Brute Force | O(2^n) — exponential | O(n) call stack |
| **Top-Down DP** | **O(n × totalSum)** | **O(n × totalSum)** for memo + call stack |

> Where `n` = length of nums, `totalSum` = sum of all elements. The sum can range from `-totalSum` to `+totalSum`, giving `2 × totalSum + 1` possible sum values per index.

---

## Dry Run (Top-Down DP): `nums = [1,1,1,1,1]`, `target = 3`

Expected answer: **5**

**Starting state:** `memo = {}` (empty map)

> We trace every call. `i` = index, `cs` = currentSum.
> When a memo hit occurs, we mark it with 🎯.

---

### 🟢 CALL 1: `solve(i=0, cs=0)`

- **Not in memo** ❌
- nums[0] = 1
- **ADD:** solve(i=1, cs=1)
- **SUB:** solve(i=1, cs=-1)
- Need to compute both...

---

### 🟢 CALL 2: `solve(i=1, cs=1)`

- **Not in memo** ❌
- nums[1] = 1
- **ADD:** solve(i=2, cs=2)
- **SUB:** solve(i=2, cs=0)

---

### 🟢 CALL 3: `solve(i=2, cs=2)`

- **Not in memo** ❌
- nums[2] = 1
- **ADD:** solve(i=3, cs=3)
- **SUB:** solve(i=3, cs=1)

---

### 🟢 CALL 4: `solve(i=3, cs=3)`

- **Not in memo** ❌
- nums[3] = 1
- **ADD:** solve(i=4, cs=4)
- **SUB:** solve(i=4, cs=2)

---

### 🟢 CALL 5: `solve(i=4, cs=4)`

- **Not in memo** ❌
- nums[4] = 1
- **ADD:** solve(i=5, cs=5) → `i==5`, `cs=5 ≠ 3` → return **0**
- **SUB:** solve(i=5, cs=3) → `i==5`, `cs=3 == 3` ✅ → return **1**
- result = 0 + 1 = **1**
- 💾 **Save:** `memo["4,4"] = 1`
- → return **1**

---

### 🟢 CALL 6: `solve(i=4, cs=2)`

- **Not in memo** ❌
- nums[4] = 1
- **ADD:** solve(i=5, cs=3) → `cs=3 == 3` ✅ → return **1**
- **SUB:** solve(i=5, cs=1) → `cs=1 ≠ 3` → return **0**
- result = 1 + 0 = **1**
- 💾 **Save:** `memo["4,2"] = 1`
- → return **1**

---

#### ⬅️ Back to CALL 4: `solve(i=3, cs=3)`

- add = solve(i=4, cs=4) = 1
- sub = solve(i=4, cs=2) = 1
- result = 1 + 1 = **2**
- 💾 **Save:** `memo["3,3"] = 2`
- → return **2**

---

### 🟢 CALL 7: `solve(i=3, cs=1)`

- **Not in memo** ❌
- nums[3] = 1
- **ADD:** solve(i=4, cs=2) → 🎯 **MEMO HIT!** `memo["4,2"] = 1` → return **1**
- **SUB:** solve(i=4, cs=0)

### 🟢 CALL 8: `solve(i=4, cs=0)`

- **Not in memo** ❌
- nums[4] = 1
- **ADD:** solve(i=5, cs=1) → `cs=1 ≠ 3` → return **0**
- **SUB:** solve(i=5, cs=-1) → `cs=-1 ≠ 3` → return **0**
- result = 0 + 0 = **0**
- 💾 **Save:** `memo["4,0"] = 0`
- → return **0**

#### ⬅️ Back to CALL 7: `solve(i=3, cs=1)`

- add = 1, sub = 0
- result = 1 + 0 = **1**
- 💾 **Save:** `memo["3,1"] = 1`
- → return **1**

---

#### ⬅️ Back to CALL 3: `solve(i=2, cs=2)`

- add = solve(i=3, cs=3) = 2
- sub = solve(i=3, cs=1) = 1
- result = 2 + 1 = **3**
- 💾 **Save:** `memo["2,2"] = 3`
- → return **3**

---

### 🟢 CALL 9: `solve(i=2, cs=0)`

- **Not in memo** ❌
- nums[2] = 1
- **ADD:** solve(i=3, cs=1) → 🎯 **MEMO HIT!** `memo["3,1"] = 1` → return **1** 🎉
- **SUB:** solve(i=3, cs=-1)

> **💡 Key moment!** `solve(3, 1)` was already computed in CALL 7. Memoization saves us from recomputing the entire subtree!

### 🟢 CALL 10: `solve(i=3, cs=-1)`

- **Not in memo** ❌
- nums[3] = 1
- **ADD:** solve(i=4, cs=0) → 🎯 **MEMO HIT!** `memo["4,0"] = 0` → return **0** 🎉
- **SUB:** solve(i=4, cs=-2)

### 🟢 CALL 11: `solve(i=4, cs=-2)`

- **Not in memo** ❌
- nums[4] = 1
- **ADD:** solve(i=5, cs=-1) → `cs=-1 ≠ 3` → return **0**
- **SUB:** solve(i=5, cs=-3) → `cs=-3 ≠ 3` → return **0**
- result = 0 + 0 = **0**
- 💾 **Save:** `memo["4,-2"] = 0`
- → return **0**

#### ⬅️ Back to CALL 10: `solve(i=3, cs=-1)`

- add = 0, sub = 0
- result = 0 + 0 = **0**
- 💾 **Save:** `memo["3,-1"] = 0`
- → return **0**

#### ⬅️ Back to CALL 9: `solve(i=2, cs=0)`

- add = 1, sub = 0
- result = 1 + 0 = **1**
- 💾 **Save:** `memo["2,0"] = 1`
- → return **1**

---

#### ⬅️ Back to CALL 2: `solve(i=1, cs=1)`

- add = solve(i=2, cs=2) = 3
- sub = solve(i=2, cs=0) = 1
- result = 3 + 1 = **4**
- 💾 **Save:** `memo["1,1"] = 4`
- → return **4**

---

### 🟢 CALL 12: `solve(i=1, cs=-1)`

- **Not in memo** ❌
- nums[1] = 1
- **ADD:** solve(i=2, cs=0) → 🎯 **MEMO HIT!** `memo["2,0"] = 1` → return **1** 🎉
- **SUB:** solve(i=2, cs=-2)

> **💡 Another cache hit!** `solve(2, 0)` was computed in CALL 9. Saved a whole subtree!

### 🟢 CALL 13: `solve(i=2, cs=-2)`

- **Not in memo** ❌
- nums[2] = 1
- **ADD:** solve(i=3, cs=-1) → 🎯 **MEMO HIT!** `memo["3,-1"] = 0` → return **0** 🎉
- **SUB:** solve(i=3, cs=-3)

### 🟢 CALL 14: `solve(i=3, cs=-3)`

- **Not in memo** ❌
- nums[3] = 1
- **ADD:** solve(i=4, cs=-2) → 🎯 **MEMO HIT!** `memo["4,-2"] = 0` → return **0** 🎉
- **SUB:** solve(i=4, cs=-4)

### 🟢 CALL 15: `solve(i=4, cs=-4)`

- **Not in memo** ❌
- nums[4] = 1
- **ADD:** solve(i=5, cs=-3) → return **0**
- **SUB:** solve(i=5, cs=-5) → return **0**
- result = 0 + 0 = **0**
- 💾 **Save:** `memo["4,-4"] = 0`
- → return **0**

#### ⬅️ Back to CALL 14: `solve(i=3, cs=-3)`

- add = 0, sub = 0 → result = **0**
- 💾 **Save:** `memo["3,-3"] = 0`
- → return **0**

#### ⬅️ Back to CALL 13: `solve(i=2, cs=-2)`

- add = 0, sub = 0 → result = **0**
- 💾 **Save:** `memo["2,-2"] = 0`
- → return **0**

#### ⬅️ Back to CALL 12: `solve(i=1, cs=-1)`

- add = 1, sub = 0 → result = **1**
- 💾 **Save:** `memo["1,-1"] = 1`
- → return **1**

---

#### ⬅️ Back to CALL 1: `solve(i=0, cs=0)`

- add = solve(i=1, cs=1) = **4**
- sub = solve(i=1, cs=-1) = **1**
- result = 4 + 1 = **5**
- 💾 **Save:** `memo["0,0"] = 5`
- → return **5** ✅ **Correct!**

---

### Final memo state

| Key (i, cs) | Meaning | Value |
|-------------|---------|-------|
| `(0, 0)` | Ways from index 0 with sum=0 | **5** |
| `(1, 1)` | Ways from index 1 with sum=1 | **4** |
| `(1, -1)` | Ways from index 1 with sum=-1 | **1** |
| `(2, 2)` | Ways from index 2 with sum=2 | **3** |
| `(2, 0)` | Ways from index 2 with sum=0 | **1** ← cache hit saved work! |
| `(2, -2)` | Ways from index 2 with sum=-2 | **0** |
| `(3, 3)` | Ways from index 3 with sum=3 | **2** |
| `(3, 1)` | Ways from index 3 with sum=1 | **1** ← cache hit saved work! |
| `(3, -1)` | Ways from index 3 with sum=-1 | **0** ← cache hit saved work! |
| `(3, -3)` | Ways from index 3 with sum=-3 | **0** |
| `(4, 4)` | Ways from index 4 with sum=4 | **1** |
| `(4, 2)` | Ways from index 4 with sum=2 | **1** ← cache hit saved work! |
| `(4, 0)` | Ways from index 4 with sum=0 | **0** ← cache hit saved work! |
| `(4, -2)` | Ways from index 4 with sum=-2 | **0** ← cache hit saved work! |
| `(4, -4)` | Ways from index 4 with sum=-4 | **0** |

> 🎯 **6 cache hits** in this small example! For larger inputs, memoization saves exponentially more work.

---

## Dry Run (Top-Down DP): `nums = [1]`, `target = 1`

Expected answer: **1**

```
solve(i=0, cs=0)
  - Not in memo ❌
  - ADD nums[0]=1 → solve(i=1, cs=1) → i==1, cs=1==1 ✅ → return 1
  - SUB nums[0]=1 → solve(i=1, cs=-1) → i==1, cs=-1≠1 → return 0
  - result = 1 + 0 = 1
  - 💾 Save: memo["0,0"] = 1
  - → return 1 ✅
```

No memo hits here since each state is visited only once (array has only 1 element).

---

## Complexity Comparison — All Approaches

| Approach | Time Complexity | Space Complexity |
|---|---|---|
| Brute Force (recursion) | O(2^n) — exponential | O(n) call stack |
| Top-Down DP (memo) | O(n × totalSum) | O(n × totalSum) for memo + call stack |

> Where `n` = length of nums, `totalSum` = sum of all elements.
> For the Top-Down approach, each unique `(index, sum)` state is computed at most once.
> There are `n` possible indices and `2 × totalSum + 1` possible sum values, giving O(n × totalSum) unique states.
