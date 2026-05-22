### [Maximum Subarray: LeetCode 53](https://leetcode.com/problems/maximum-subarray/description/)

---

### Problem Statement

Given an integer array `nums`, find the **subarray** with the largest sum, and return its sum.

A **subarray** is a contiguous non-empty sequence of elements within an array.

**Example 1:** `nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]` → Output: **6** (subarray `[4, -1, 2, 1]`)
**Example 2:** `nums = [1]` → Output: **1** (subarray `[1]`)
**Example 3:** `nums = [5, 4, -1, 7, 8]` → Output: **23** (subarray `[5, 4, -1, 7, 8]`)

**Constraints:** `1 <= nums.length <= 10^5`, `-10^4 <= nums[i] <= 10^4`

---

### 🧠 Understanding the Problem — What Is a Subarray?

Before solving anything, let's be very clear about what a **subarray** is:

```
Array:     [-2, 1, -3, 4, -1, 2, 1, -5, 4]
Indices:     0  1   2  3   4  5  6   7  8
```

A **subarray** = a slice of **consecutive** elements from the array. You pick a starting index `i` and ending index `j` (where `i <= j`), and take everything between them.

**Valid subarrays (examples):**
- `[1]` (index 1 to 1) → sum = 1
- `[4, -1, 2]` (index 3 to 5) → sum = 5
- `[4, -1, 2, 1]` (index 3 to 6) → sum = 6 ← this is the answer!
- `[-2, 1, -3, 4, -1, 2, 1, -5, 4]` (entire array) → sum = 1

**Invalid (these are NOT subarrays):**
- `[1, 4, 2]` (indices 1, 3, 5) → ❌ not consecutive! There are gaps.
- `[]` → ❌ must have at least one element.

> **In simple words:** Imagine highlighting a portion of the array with a marker — you can only highlight a single continuous stretch, no gaps allowed. We want the highlighted portion whose numbers add up to the biggest total.

---

### 🎯 The Core Question

> "At each element, should I **continue** the previous subarray, or **start fresh** from here?"

That's it. That's the entire problem boiled down to one decision.

**Why?** Because if the running sum so far is **negative**, it will only **drag down** whatever comes next. In that case, it's better to throw away the old subarray and start a new one from the current element.

**Example (think of it like money 💰):**

Imagine you're walking along a road and collecting/losing money at each step:

```
Step:   -2   1   -3   4   -1   2   1   -5   4
```

- At step `-2`: You have -₹2. Bad start.
- At step `1`: Should you keep the -₹2 and add ₹1 (total = -₹1)? Or throw it away and start fresh with ₹1 (total = ₹1)?
  → **Start fresh!** ₹1 > -₹1. The old debt was dragging you down.
- At step `-3`: Running sum = ₹1 + (-₹3) = -₹2. Hmm, negative again.
- At step `4`: Should you keep -₹2 and add ₹4 (total = ₹2)? Or start fresh with ₹4?
  → **Start fresh!** ₹4 > ₹2. Drop the baggage!
- Continue this way...

---

## Approach 1: Brute Force — Try Every Possible Subarray

### The Idea

If we don't know any clever tricks, the most obvious approach is:

1. Try **every possible starting index** `i`
2. For each start, try **every possible ending index** `j` (where `j >= i`)
3. Calculate the **sum** of elements from `i` to `j`
4. Keep track of the **maximum** sum seen so far

### Brute Force Code

```js
// O(n²) — Check all subarrays
var maxSubArray = function(nums) {
    let maxSum = -Infinity;  // start with worst possible

    for (let i = 0; i < nums.length; i++) {        // pick start
        let currentSum = 0;
        for (let j = i; j < nums.length; j++) {    // extend end
            currentSum += nums[j];                  // add next element
            maxSum = Math.max(maxSum, currentSum);   // update best
        }
    }

    return maxSum;
};
```

```python
# O(n²) — Check all subarrays
def maxSubArray(nums):
    max_sum = float('-inf')  # start with worst possible

    for i in range(len(nums)):          # pick start
        current_sum = 0
        for j in range(i, len(nums)):   # extend end
            current_sum += nums[j]      # add next element
            max_sum = max(max_sum, current_sum)  # update best

    return max_sum
```

### Why `-Infinity` and not `0`?

Because all numbers could be **negative**! e.g., `nums = [-3, -2, -1]`. The answer is `-1` (the least negative). If we started `maxSum = 0`, we'd return 0 — which is wrong because you MUST pick at least one element.

### Line by Line Explanation

| What we said in English | What the code does |
|---|---|
| "Start with the worst possible answer" | `maxSum = -Infinity` |
| "Try every starting point" | `for (let i = 0; ...)` |
| "Reset sum for this new starting point" | `currentSum = 0` |
| "Extend the subarray one element at a time" | `for (let j = i; ...)` |
| "Add the new element to running total" | `currentSum += nums[j]` |
| "Is this the best subarray so far?" | `maxSum = Math.max(maxSum, currentSum)` |

### Time & Space Complexity (Brute Force)

- **Time:** O(n²) — two nested loops
- **Space:** O(1) — just a few variables

---

### 🔍 Brute Force Dry Run — Example 1: `nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]`

We try every starting index `i`, extend `j` from `i` to end, and track the running sum.

**📍 i = 0 (start from -2)**

| j | nums[j] | currentSum | maxSum |
|---|---------|------------|--------|
| 0 | -2 | -2 | **-2** |
| 1 | 1 | -1 | -2 |
| 2 | -3 | -4 | -2 |
| 3 | 4 | 0 | -2 |
| 4 | -1 | -1 | -2 |
| 5 | 2 | 1 | **1** |
| 6 | 1 | 2 | **2** |
| 7 | -5 | -3 | 2 |
| 8 | 4 | 1 | 2 |

**📍 i = 1 (start from 1)**

| j | nums[j] | currentSum | maxSum |
|---|---------|------------|--------|
| 1 | 1 | 1 | 2 |
| 2 | -3 | -2 | 2 |
| 3 | 4 | 2 | 2 |
| 4 | -1 | 1 | 2 |
| 5 | 2 | 3 | **3** |
| 6 | 1 | 4 | **4** |
| 7 | -5 | -1 | 4 |
| 8 | 4 | 3 | 4 |

**📍 i = 2 (start from -3)**

| j | nums[j] | currentSum | maxSum |
|---|---------|------------|--------|
| 2 | -3 | -3 | 4 |
| 3 | 4 | 1 | 4 |
| 4 | -1 | 0 | 4 |
| 5 | 2 | 2 | 4 |
| 6 | 1 | 3 | 4 |
| 7 | -5 | -2 | 4 |
| 8 | 4 | 2 | 4 |

**📍 i = 3 (start from 4)** ⭐ This is where the magic happens!

| j | nums[j] | currentSum | maxSum |
|---|---------|------------|--------|
| 3 | 4 | 4 | 4 |
| 4 | -1 | 3 | 4 |
| 5 | 2 | 5 | **5** |
| 6 | 1 | **6** | **6** 🏆 |
| 7 | -5 | 1 | 6 |
| 8 | 4 | 5 | 6 |

> Found it! Subarray from index 3 to 6 → `[4, -1, 2, 1]` → sum = **6**

**📍 i = 4 to 8** — none of these beat 6 (you can verify), so maxSum stays **6**.

✅ **Answer = 6**

---

## Approach 2: Kadane's Algorithm — The Optimized O(n) Solution

### The Key Insight 💡

Look at the brute force — we're checking **every** subarray. But do we really need to?

Think about it this way: as we walk through the array, at each element we only have **two choices**:

1. **Extend** the current subarray (add this element to the running sum)
2. **Start fresh** from this element (throw away the old subarray)

**When should we start fresh?** When the running sum is **negative**! A negative sum will only reduce whatever comes next.

```
If currentSum + nums[i]  <  nums[i]
   (extending)              (starting fresh)
```

This simplifies to: **if `currentSum < 0`, start fresh**.

> **Analogy:** Imagine you're carrying a bag of money (positive) or debt (negative). At each step you collect a new amount. If your bag has DEBT in it, **drop the bag** and start a new one! The debt will only make things worse.

### The Algorithm (Kadane's Algorithm)

```
1. Start with currentSum = nums[0] and maxSum = nums[0]
2. For each element from index 1 onwards:
   a. currentSum = max(nums[i], currentSum + nums[i])
      → "Should I start fresh or extend?"
   b. maxSum = max(maxSum, currentSum)
      → "Is this the best I've ever seen?"
3. Return maxSum
```

### Why Does This Work? (The DP Connection)

Kadane's Algorithm is actually **Dynamic Programming** in disguise!

Let `dp[i]` = maximum subarray sum **ending at index i**

The recurrence relation is:
```
dp[i] = max(nums[i], dp[i-1] + nums[i])
```

Translation:
- `nums[i]` → start a new subarray at index `i`
- `dp[i-1] + nums[i]` → extend the previous best subarray to include index `i`

The final answer = `max(dp[0], dp[1], ..., dp[n-1])` = the best ending-at among all positions.

**But we don't need the full dp array!** We only ever look at `dp[i-1]` to compute `dp[i]`. So we can just use a single variable `currentSum` instead of an array. This is **space optimization** from O(n) to O(1).

### Optimized Code (Kadane's Algorithm)

```js
// O(n) time, O(1) space — Kadane's Algorithm
var maxSubArray = function(nums) {
    let currentSum = nums[0];   // best sum ending at current position
    let maxSum = nums[0];       // best sum seen so far (overall answer)

    for (let i = 1; i < nums.length; i++) {
        // Choice: extend previous subarray OR start fresh from nums[i]
        currentSum = Math.max(nums[i], currentSum + nums[i]);

        // Update overall best
        maxSum = Math.max(maxSum, currentSum);
    }

    return maxSum;
};
```

```python
# O(n) time, O(1) space — Kadane's Algorithm
def maxSubArray(nums):
    current_sum = nums[0]   # best sum ending at current position
    max_sum = nums[0]       # best sum seen so far (overall answer)

    for i in range(1, len(nums)):
        # Choice: extend previous subarray OR start fresh from nums[i]
        current_sum = max(nums[i], current_sum + nums[i])

        # Update overall best
        max_sum = max(max_sum, current_sum)

    return max_sum
```

### Line by Line Explanation

| What we said in English | What the code does |
|---|---|
| "Start: first element is both the current and best subarray" | `currentSum = nums[0]; maxSum = nums[0]` |
| "Walk through remaining elements one by one" | `for (let i = 1; ...)` |
| "Should I extend or start fresh?" | `currentSum = Math.max(nums[i], currentSum + nums[i])` |
| "Is this the best subarray I've ever seen?" | `maxSum = Math.max(maxSum, currentSum)` |
| "Return the best" | `return maxSum` |

### Time & Space Complexity (Kadane's)

- **Time:** O(n) — single pass through the array
- **Space:** O(1) — just two variables

---

### 🔍 Kadane's Dry Run — Example 1: `nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]`

**Initialize:** `currentSum = -2`, `maxSum = -2`

Starting from index 1, at each step we ask: **"Extend or start fresh?"**

| i | nums[i] | extend (currentSum + nums[i]) | fresh (nums[i]) | Decision | currentSum | maxSum |
|---|---------|-------------------------------|-----------------|----------|------------|--------|
| — | -2 | — | — | init | **-2** | **-2** |
| 1 | 1 | -2 + 1 = **-1** | **1** | 1 > -1 → 🆕 Start fresh! | **1** | **1** |
| 2 | -3 | 1 + (-3) = **-2** | **-3** | -2 > -3 → 📎 Extend | **-2** | 1 |
| 3 | 4 | -2 + 4 = **2** | **4** | 4 > 2 → 🆕 Start fresh! | **4** | **4** |
| 4 | -1 | 4 + (-1) = **3** | **-1** | 3 > -1 → 📎 Extend | **3** | 4 |
| 5 | 2 | 3 + 2 = **5** | **2** | 5 > 2 → 📎 Extend | **5** | **5** |
| 6 | 1 | 5 + 1 = **6** | **1** | 6 > 1 → 📎 Extend | **6** | **6** 🏆 |
| 7 | -5 | 6 + (-5) = **1** | **-5** | 1 > -5 → 📎 Extend | **1** | 6 |
| 8 | 4 | 1 + 4 = **5** | **4** | 5 > 4 → 📎 Extend | **5** | 6 |

✅ **Answer = 6** (subarray `[4, -1, 2, 1]`, indices 3 to 6)

**Let's follow the story 📖:**

1. **i=0:** Start with -2. Not great, but it's all we have.
2. **i=1:** We have ₹1. Old sum was -₹2 (debt!). Drop the debt, start fresh with ₹1!
3. **i=2:** Got -₹3. Extending gives -₹2, starting fresh gives -₹3. Extend (less bad).
4. **i=3:** Got ₹4! Old sum is -₹2 (debt again). Drop it, start fresh with ₹4!
5. **i=4:** Got -₹1. Extending gives ₹3, which is better than -₹1 alone. Keep going.
6. **i=5:** Got ₹2. Extending gives ₹5. Nice, keep building!
7. **i=6:** Got ₹1. Extending gives ₹6. **Best so far!** 🏆
8. **i=7:** Got -₹5. Extending gives ₹1. Still positive, keep the subarray.
9. **i=8:** Got ₹4. Extending gives ₹5. Good, but doesn't beat our max of 6.

---

### 🔍 Kadane's Dry Run — Example 2: `nums = [1]`

**Initialize:** `currentSum = 1`, `maxSum = 1`

The loop `for i = 1` doesn't execute (only 1 element).

✅ **Answer = 1** (the only element is the answer)

---

### 🔍 Kadane's Dry Run — Example 3: `nums = [5, 4, -1, 7, 8]`

**Initialize:** `currentSum = 5`, `maxSum = 5`

| i | nums[i] | extend (currentSum + nums[i]) | fresh (nums[i]) | Decision | currentSum | maxSum |
|---|---------|-------------------------------|-----------------|----------|------------|--------|
| — | 5 | — | — | init | **5** | **5** |
| 1 | 4 | 5 + 4 = **9** | **4** | 9 > 4 → 📎 Extend | **9** | **9** |
| 2 | -1 | 9 + (-1) = **8** | **-1** | 8 > -1 → 📎 Extend | **8** | 9 |
| 3 | 7 | 8 + 7 = **15** | **7** | 15 > 7 → 📎 Extend | **15** | **15** |
| 4 | 8 | 15 + 8 = **23** | **8** | 23 > 8 → 📎 Extend | **23** | **23** 🏆 |

✅ **Answer = 23** (the entire array `[5, 4, -1, 7, 8]` is the max subarray)

> **Notice:** We never started fresh! The running sum was always positive, so extending was always better. Even the -1 didn't hurt enough to abandon the subarray.

---

### 🔍 Bonus Dry Run — All Negative: `nums = [-3, -5, -1, -4]`

This is an edge case that confuses many people. When ALL numbers are negative, the answer is the **least negative** number.

**Initialize:** `currentSum = -3`, `maxSum = -3`

| i | nums[i] | extend (currentSum + nums[i]) | fresh (nums[i]) | Decision | currentSum | maxSum |
|---|---------|-------------------------------|-----------------|----------|------------|--------|
| — | -3 | — | — | init | **-3** | **-3** |
| 1 | -5 | -3 + (-5) = **-8** | **-5** | -5 > -8 → 🆕 Start fresh! | **-5** | -3 |
| 2 | -1 | -5 + (-1) = **-6** | **-1** | -1 > -6 → 🆕 Start fresh! | **-1** | **-1** 🏆 |
| 3 | -4 | -1 + (-4) = **-5** | **-4** | -4 > -5 → 🆕 Start fresh! | **-4** | -1 |

✅ **Answer = -1** (subarray `[-1]` — the least negative element)

> **Key Insight:** When everything is negative, we keep starting fresh at every step, and maxSum tracks the "least bad" option. We never extend because the old sum always adds more negativity.

---

### ⚡ Summary

| Approach | Time | Space | Idea |
|----------|------|-------|------|
| Brute Force | O(n²) | O(1) | Try every subarray, track max sum |
| Kadane's Algorithm | O(n) | O(1) | At each element: extend or start fresh |

**Kadane's Algorithm in one sentence:**

> Walk through the array. At each element, either **extend** the current subarray or **start a new one** (whichever gives a bigger sum). Track the maximum sum you've ever seen.

**The decision formula:**

```
currentSum = max(nums[i], currentSum + nums[i])
                 ↑ start fresh    ↑ extend
```

If `currentSum` was negative → `nums[i]` alone is bigger → start fresh.
If `currentSum` was positive → `currentSum + nums[i]` is bigger → extend.
