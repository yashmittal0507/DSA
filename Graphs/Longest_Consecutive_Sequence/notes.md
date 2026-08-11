# 128. Longest Consecutive Sequence

**Difficulty:** Medium &nbsp; | &nbsp; **Pattern:** Hash Set / Union-Find &nbsp; | &nbsp; **Companies:** Amazon, Google, Microsoft, Meta, Apple

---

## 1. Problem Statement

Given an unsorted array of integers `nums`, return the **length of the longest consecutive elements sequence**.

You must write an algorithm that runs in **O(n)** time.

### Constraints

- `0 <= nums.length <= 10⁵`
- `-10⁹ <= nums[i] <= 10⁹`

---

## 2. Understanding the Problem (Plain English)

### The Setup

You're given a bag of random numbers. You need to find the **longest chain of consecutive numbers** hiding in that bag.

"Consecutive" means numbers that come **one after another** without gaps: `1, 2, 3, 4` is consecutive; `1, 3, 5` is NOT consecutive (there are gaps).

### What's Asked?

Find the **length** of the longest such chain. You don't need to return the chain itself — just how long it is.

### Simple Analogy

Imagine you dump a box of numbered cards on a table, all scattered. You want to arrange them into runs (like in a card game): 3-4-5-6, 10-11-12, etc. What's the **longest run** you can make?

### Important Notes

- The numbers can be **negative**: `[-1, 0, 1, 2]` → sequence of length 4
- There can be **duplicates**: `[1, 2, 2, 3]` → sequence is `1, 2, 3` → length 3 (duplicates don't help)
- The array can be **empty**: `[]` → length 0
- Order **doesn't matter** — the numbers are unsorted, and you're looking for consecutive values, not consecutive positions

---

## 3. Examples from LeetCode

### Example 1

```
Input: nums = [100, 4, 200, 1, 3, 2]
Output: 4
```

**Explanation:**

The consecutive sequence is `[1, 2, 3, 4]` → length = **4**

```
Scattered numbers:   100   4   200   1   3   2

Possible sequences:
  1 → 2 → 3 → 4        (length 4) ← LONGEST!
  100                   (length 1)
  200                   (length 1)

Answer: 4
```

### Example 2

```
Input: nums = [0, 3, 7, 2, 5, 8, 4, 6, 0, 1]
Output: 9
```

**Explanation:**

The consecutive sequence is `[0, 1, 2, 3, 4, 5, 6, 7, 8]` → length = **9**

```
Scattered numbers:   0   3   7   2   5   8   4   6   0   1

When sorted (conceptually): 0, 0, 1, 2, 3, 4, 5, 6, 7, 8

Consecutive sequence: 0 → 1 → 2 → 3 → 4 → 5 → 6 → 7 → 8
                      (length 9)

Answer: 9
```

---

## 4. Building Intuition — Why Not Just Sort?

### First Thought: Sort and Scan

The most natural idea:
1. Sort the array
2. Walk through it and count consecutive numbers
3. Track the maximum count

This works! But sorting takes **O(n log n)** time, and the problem asks for **O(n)**.

### Can We Do Better?

What if we could check "does the next number exist?" in **O(1)** time? That's exactly what a **Hash Set** gives us!

### The Key Insight

If we put all numbers into a Set, we can:
- Check if `num + 1` exists → O(1)
- Check if `num - 1` exists → O(1)

### But Wait — If We Check Every Number...

If we start counting from **every** number, we'd do a lot of duplicate work:

```
nums = [1, 2, 3, 4]

Starting from 1: 1 → 2 → 3 → 4 (length 4)
Starting from 2: 2 → 3 → 4      (length 3)  ← redundant!
Starting from 3: 3 → 4           (length 2)  ← redundant!
Starting from 4: 4               (length 1)  ← redundant!
```

### The Trick: Only Start from the BEGINNING of a Sequence

A number is the **start** of a sequence if `num - 1` does NOT exist in the set.

```
nums = [100, 4, 200, 1, 3, 2]

Set = {100, 4, 200, 1, 3, 2}

Is 100 a start? Does 99 exist? NO → 100 IS a start
Is   4 a start? Does  3 exist? YES → 4 is NOT a start (skip!)
Is 200 a start? Does 199 exist? NO → 200 IS a start
Is   1 a start? Does  0 exist? NO → 1 IS a start
Is   3 a start? Does  2 exist? YES → 3 is NOT a start (skip!)
Is   2 a start? Does  1 exist? YES → 2 is NOT a start (skip!)
```

We only count from **starts**: 100, 200, and 1. No redundant work!

---

## 5. Approach 1: Brute Force — Sort and Scan

### The Idea

1. Sort the array
2. Walk through the sorted array
3. If the current number is exactly 1 more than the previous → extend the streak
4. If it's the same as previous (duplicate) → skip it
5. Otherwise → the streak is broken, start a new one
6. Track the maximum streak

### Algorithm (Step by Step)

```
1. If nums is empty, return 0
2. Sort nums in ascending order
3. Initialize: longestStreak = 1, currentStreak = 1
4. For each index i from 1 to nums.length - 1:
     a. If nums[i] == nums[i-1]:
          → Skip (duplicate)
     b. Else if nums[i] == nums[i-1] + 1:
          → currentStreak += 1
     c. Else:
          → currentStreak = 1 (streak broken, restart)
     d. longestStreak = max(longestStreak, currentStreak)
5. Return longestStreak
```

### Code — Brute Force (JavaScript)

```javascript
/**
 * @param {number[]} nums
 * @return {number}
 */
var longestConsecutive = function(nums) {
    if (nums.length === 0) return 0;

    nums.sort((a, b) => a - b);

    let longestStreak = 1;
    let currentStreak = 1;

    for (let i = 1; i < nums.length; i++) {
        if (nums[i] === nums[i - 1]) {
            // Duplicate — skip it
            continue;
        } else if (nums[i] === nums[i - 1] + 1) {
            // Consecutive — extend the streak
            currentStreak++;
        } else {
            // Gap — streak is broken
            currentStreak = 1;
        }

        longestStreak = Math.max(longestStreak, currentStreak);
    }

    return longestStreak;
};
```

### Line-by-Line Explanation

| Line | What it does |
|---|---|
| `if (nums.length === 0) return 0;` | Edge case: empty array has no sequence |
| `nums.sort((a, b) => a - b);` | Sort numerically (JS default sort is lexicographic, so we need the comparator) |
| `let longestStreak = 1;` | At minimum, a single number is a sequence of length 1 |
| `let currentStreak = 1;` | The current consecutive run we're building |
| `for (let i = 1; ...)` | Start from index 1 since we compare with `i-1` |
| `if (nums[i] === nums[i - 1])` | Duplicate number — doesn't help or hurt, just skip |
| `else if (nums[i] === nums[i - 1] + 1)` | Next number is exactly +1 → streak continues |
| `currentStreak++` | Extend the current streak |
| `else` | There's a gap (e.g., jumped from 4 to 100) |
| `currentStreak = 1` | Reset — this number starts a new potential streak |
| `longestStreak = Math.max(...)` | Always keep track of the best streak we've seen |

---

## 6. Detailed Dry Run — Brute Force — Example 1

> [!TIP]
> **How to read this dry run:** We sort the array first, then walk through it comparing each element to the previous one. We track the current streak length and update the longest whenever we find something better.

### Input

```
nums = [100, 4, 200, 1, 3, 2]
```

### Step 1: Sort

```
nums (sorted) = [1, 2, 3, 4, 100, 200]
```

### Step 2: Initialize

```
longestStreak = 1
currentStreak = 1
```

### Step 3: Walk through sorted array

---

**i = 1:** Compare `nums[1] = 2` with `nums[0] = 1`

```
2 === 1 + 1? YES → consecutive!
currentStreak = 2
longestStreak = max(1, 2) = 2
```

---

**i = 2:** Compare `nums[2] = 3` with `nums[1] = 2`

```
3 === 2 + 1? YES → consecutive!
currentStreak = 3
longestStreak = max(2, 3) = 3
```

---

**i = 3:** Compare `nums[3] = 4` with `nums[2] = 3`

```
4 === 3 + 1? YES → consecutive!
currentStreak = 4
longestStreak = max(3, 4) = 4
```

---

**i = 4:** Compare `nums[4] = 100` with `nums[3] = 4`

```
100 === 4 + 1? NO (100 ≠ 5)
100 === 4? NO (not a duplicate)
→ Gap! Streak broken.
currentStreak = 1
longestStreak = max(4, 1) = 4
```

---

**i = 5:** Compare `nums[5] = 200` with `nums[4] = 100`

```
200 === 100 + 1? NO (200 ≠ 101)
200 === 100? NO
→ Gap! Streak broken.
currentStreak = 1
longestStreak = max(4, 1) = 4
```

---

### **Final Answer: `longestStreak = 4`** ✅

Sequence found: `1, 2, 3, 4`

---

## 7. Detailed Dry Run — Brute Force — Example 2

### Input

```
nums = [0, 3, 7, 2, 5, 8, 4, 6, 0, 1]
```

### Step 1: Sort

```
nums (sorted) = [0, 0, 1, 2, 3, 4, 5, 6, 7, 8]
```

### Step 2: Initialize

```
longestStreak = 1
currentStreak = 1
```

### Step 3: Walk through sorted array

| i | nums[i] | nums[i-1] | Comparison | currentStreak | longestStreak |
|---|---|---|---|---|---|
| 1 | 0 | 0 | Duplicate → skip | 1 | 1 |
| 2 | 1 | 0 | 1 = 0+1 → consecutive | 2 | 2 |
| 3 | 2 | 1 | 2 = 1+1 → consecutive | 3 | 3 |
| 4 | 3 | 2 | 3 = 2+1 → consecutive | 4 | 4 |
| 5 | 4 | 3 | 4 = 3+1 → consecutive | 5 | 5 |
| 6 | 5 | 4 | 5 = 4+1 → consecutive | 6 | 6 |
| 7 | 6 | 5 | 6 = 5+1 → consecutive | 7 | 7 |
| 8 | 7 | 6 | 7 = 6+1 → consecutive | 8 | 8 |
| 9 | 8 | 7 | 8 = 7+1 → consecutive | 9 | 9 |

### **Final Answer: `longestStreak = 9`** ✅

Sequence found: `0, 1, 2, 3, 4, 5, 6, 7, 8`

> [!NOTE]
> The duplicate `0` at index 1 is simply skipped. Duplicates don't break the streak, they're just ignored.

---

## 8. Brute Force — Time and Space Complexity

### Time Complexity: O(n log n)

**How did we arrive at this?**

```
Step 1: Sort the array           → O(n log n)
Step 2: Walk through the array   → O(n)

Total: O(n log n) + O(n) = O(n log n)
```

The sorting step dominates. Everything after sorting is just a single pass through the array.

### Space Complexity: O(1) or O(n)

- If we sort **in-place** (like we do above): **O(1)** extra space (ignoring the sort's internal space)
- JavaScript's `.sort()` typically uses **O(log n)** space internally
- If the problem requires not modifying the input, we'd need a copy → **O(n)**

> [!IMPORTANT]
> This approach works correctly but **violates the O(n) time requirement** stated in the problem. We need a better approach!

---

## 9. Approach 2: Optimized — Hash Set with Sequence Start Detection

### The Idea

1. Put all numbers into a **Set** (O(1) lookups)
2. For each number, check if it's the **start** of a sequence:
   - A number `num` is a start if `num - 1` is NOT in the set
3. If it IS a start, count how long the sequence goes:
   - Check `num + 1`, `num + 2`, `num + 3`, ... until the chain breaks
4. Track the maximum length

### Why This Is O(n)

Even though there are nested loops (outer loop + inner while), **each number is visited at most twice**:
- Once in the outer loop
- Once as part of a counting chain (from a sequence start)

Think about it: if `[1, 2, 3, 4]` are in the array:
- Only `1` will trigger the inner while loop (because 0 doesn't exist)
- 2, 3, 4 will be skipped in the outer loop (because 1, 2, 3 exist)
- The inner loop from 1 visits 2, 3, 4 — that's 4 steps total

So across the entire array, the inner loop does **at most n steps total**, not n steps per iteration.

### Algorithm (Step by Step)

```
1. If nums is empty, return 0
2. Create a Set from nums (removes duplicates automatically)
3. Initialize longestStreak = 0
4. For each num in the Set:
     a. If (num - 1) is NOT in the Set:
          → This is the START of a sequence!
          → currentNum = num
          → currentStreak = 1
          → While (currentNum + 1) is in the Set:
               currentNum += 1
               currentStreak += 1
          → longestStreak = max(longestStreak, currentStreak)
5. Return longestStreak
```

### Code — Optimized (JavaScript)

```javascript
/**
 * @param {number[]} nums
 * @return {number}
 */
var longestConsecutive = function(nums) {
    if (nums.length === 0) return 0;

    const numSet = new Set(nums);
    let longestStreak = 0;

    for (const num of numSet) {
        // Only start counting if this is the START of a sequence
        if (!numSet.has(num - 1)) {
            let currentNum = num;
            let currentStreak = 1;

            // Count how far the sequence goes
            while (numSet.has(currentNum + 1)) {
                currentNum++;
                currentStreak++;
            }

            longestStreak = Math.max(longestStreak, currentStreak);
        }
    }

    return longestStreak;
};
```

### Line-by-Line Explanation

| Line | What it does |
|---|---|
| `if (nums.length === 0) return 0;` | Edge case: empty array → no sequence |
| `const numSet = new Set(nums);` | Put all numbers into a Set. Duplicates are removed. Lookups are O(1). |
| `let longestStreak = 0;` | Track the best streak found so far |
| `for (const num of numSet)` | Iterate over each **unique** number |
| `if (!numSet.has(num - 1))` | **THE KEY CHECK:** Is this the start of a sequence? If `num - 1` doesn't exist, then `num` must be the first number in its sequence. |
| `let currentNum = num;` | Start counting from this number |
| `let currentStreak = 1;` | We already have 1 number in the sequence |
| `while (numSet.has(currentNum + 1))` | Keep going as long as the next consecutive number exists |
| `currentNum++;` | Move to the next number |
| `currentStreak++;` | Extend the streak |
| `longestStreak = Math.max(...)` | Update the best if this streak is longer |

---

## 10. Detailed Dry Run — Optimized — Example 1

> [!TIP]
> **How to read this dry run:** For each number, we first check if it's a sequence **start** (num - 1 not in set). If it is, we count forward. If it's NOT a start, we skip it entirely — it'll be counted when we reach its sequence's start.

### Input

```
nums = [100, 4, 200, 1, 3, 2]
```

### Step 1: Build the Set

```
numSet = {100, 4, 200, 1, 3, 2}
longestStreak = 0
```

### Step 2: Iterate through each number in the Set

---

**num = 100:**

```
Is 100 a sequence start?
  Does 99 exist in set? NO → YES, 100 IS a start!

Count forward from 100:
  currentNum = 100, currentStreak = 1
  Does 101 exist? NO → stop

currentStreak = 1
longestStreak = max(0, 1) = 1
```

---

**num = 4:**

```
Is 4 a sequence start?
  Does 3 exist in set? YES → NO, 4 is NOT a start. SKIP!
```

> Why skip? Because 4 will be counted when we start from 1 (the true start of the 1-2-3-4 sequence).

---

**num = 200:**

```
Is 200 a sequence start?
  Does 199 exist in set? NO → YES, 200 IS a start!

Count forward from 200:
  currentNum = 200, currentStreak = 1
  Does 201 exist? NO → stop

currentStreak = 1
longestStreak = max(1, 1) = 1
```

---

**num = 1:**

```
Is 1 a sequence start?
  Does 0 exist in set? NO → YES, 1 IS a start!

Count forward from 1:
  currentNum = 1, currentStreak = 1
  Does 2 exist? YES → currentNum = 2, currentStreak = 2
  Does 3 exist? YES → currentNum = 3, currentStreak = 3
  Does 4 exist? YES → currentNum = 4, currentStreak = 4
  Does 5 exist? NO  → stop

currentStreak = 4
longestStreak = max(1, 4) = 4
```

---

**num = 3:**

```
Is 3 a sequence start?
  Does 2 exist in set? YES → NO, 3 is NOT a start. SKIP!
```

---

**num = 2:**

```
Is 2 a sequence start?
  Does 1 exist in set? YES → NO, 2 is NOT a start. SKIP!
```

---

### **Final Answer: `longestStreak = 4`** ✅

### Summary of what happened

| Number | Is start? | Why? | Streak counted |
|---|---|---|---|
| 100 | ✅ Yes | 99 not in set | 1 (just 100) |
| 4 | ❌ No | 3 is in set | Skipped |
| 200 | ✅ Yes | 199 not in set | 1 (just 200) |
| 1 | ✅ Yes | 0 not in set | 4 (1→2→3→4) |
| 3 | ❌ No | 2 is in set | Skipped |
| 2 | ❌ No | 1 is in set | Skipped |

> [!NOTE]
> Only 3 numbers triggered the inner counting loop (100, 200, 1). The other 3 were skipped instantly. This is why it's O(n) — no number is counted more than once across all inner loops.

---

## 11. Detailed Dry Run — Optimized — Example 2

### Input

```
nums = [0, 3, 7, 2, 5, 8, 4, 6, 0, 1]
```

### Step 1: Build the Set

```
numSet = {0, 3, 7, 2, 5, 8, 4, 6, 1}   ← duplicate 0 is removed!
longestStreak = 0
```

### Step 2: Iterate through each number

| num | num - 1 in set? | Is start? | Action | Streak | longestStreak |
|---|---|---|---|---|---|
| 0 | -1 in set? NO | ✅ Yes | Count: 0→1→2→3→4→5→6→7→8 | 9 | 9 |
| 3 | 2 in set? YES | ❌ No | Skip | — | 9 |
| 7 | 6 in set? YES | ❌ No | Skip | — | 9 |
| 2 | 1 in set? YES | ❌ No | Skip | — | 9 |
| 5 | 4 in set? YES | ❌ No | Skip | — | 9 |
| 8 | 7 in set? YES | ❌ No | Skip | — | 9 |
| 4 | 3 in set? YES | ❌ No | Skip | — | 9 |
| 6 | 5 in set? YES | ❌ No | Skip | — | 9 |
| 1 | 0 in set? YES | ❌ No | Skip | — | 9 |

**Detailed counting from 0 (the only start):**

```
currentNum = 0, currentStreak = 1
  Does 1 exist? YES → currentNum = 1, currentStreak = 2
  Does 2 exist? YES → currentNum = 2, currentStreak = 3
  Does 3 exist? YES → currentNum = 3, currentStreak = 4
  Does 4 exist? YES → currentNum = 4, currentStreak = 5
  Does 5 exist? YES → currentNum = 5, currentStreak = 6
  Does 6 exist? YES → currentNum = 6, currentStreak = 7
  Does 7 exist? YES → currentNum = 7, currentStreak = 8
  Does 8 exist? YES → currentNum = 8, currentStreak = 9
  Does 9 exist? NO  → stop
```

### **Final Answer: `longestStreak = 9`** ✅

> [!NOTE]
> Only **one** number (0) triggered the counting loop, and it counted 9 steps. All other 8 numbers were skipped instantly because they're not sequence starts. Total work: 9 (counting) + 8 (skip checks) = 17 operations for 9 unique numbers. That's O(n)!

---

## 12. Optimized — Time and Space Complexity

### Time Complexity: O(n)

**How did we arrive at this?**

```
Step 1: Build the Set            → O(n) — insert each element once
Step 2: Outer loop               → O(n) — check each element once
Step 3: Inner while loop (TOTAL) → O(n) — each element is counted at most once
                                          across ALL inner loop executions

Total: O(n) + O(n) + O(n) = O(n)
```

**Why the inner loop is O(n) total (not O(n²)):**

The inner `while` loop only runs when we find a sequence **start**. Each non-start number is skipped in O(1). Each number can be part of **at most one** sequence, so across all starts, the inner loop visits each number at most once.

Think of it like this: the inner loop "consumes" numbers from left to right within a sequence. Once consumed, they're never touched again by any other start.

### Space Complexity: O(n)

```
The Set stores at most n elements → O(n)
```

---

## 13. Why Is This Under "Graphs"?

You might wonder — there's no graph here! But this problem **can** be modeled as a graph problem:

- Each number is a **node**
- Two numbers are connected by an **edge** if they differ by exactly 1
- Finding the longest consecutive sequence = finding the **largest connected component**

This connects to the **Union-Find** approach:

### Approach 3: Union-Find (Alternative Graph-Based Solution)

```javascript
var longestConsecutive = function(nums) {
    if (nums.length === 0) return 0;

    const parent = new Map();
    const size = new Map();

    function find(x) {
        if (parent.get(x) !== x) {
            parent.set(x, find(parent.get(x)));  // Path compression
        }
        return parent.get(x);
    }

    function union(x, y) {
        const rootX = find(x);
        const rootY = find(y);
        if (rootX === rootY) return;

        // Union by size
        if (size.get(rootX) < size.get(rootY)) {
            parent.set(rootX, rootY);
            size.set(rootY, size.get(rootY) + size.get(rootX));
        } else {
            parent.set(rootY, rootX);
            size.set(rootX, size.get(rootX) + size.get(rootY));
        }
    }

    const numSet = new Set(nums);

    // Initialize: each number is its own parent with size 1
    for (const num of numSet) {
        parent.set(num, num);
        size.set(num, 1);
    }

    // Union consecutive numbers
    for (const num of numSet) {
        if (numSet.has(num + 1)) {
            union(num, num + 1);
        }
    }

    // Find the largest component
    let longest = 0;
    for (const num of numSet) {
        if (find(num) === num) {  // Only check roots
            longest = Math.max(longest, size.get(num));
        }
    }

    return longest;
};
```

---

## 14. Common Mistakes & Edge Cases

### Common Mistakes

| Mistake | Why it's wrong |
|---|---|
| Forgetting to handle duplicates | `[1, 2, 2, 3]` — without deduplication, you might count 2 twice or break the streak |
| Starting the inner count from EVERY number | Without the `num - 1` check, you get O(n²) instead of O(n) |
| Using `nums.sort()` without comparator in JS | JS sorts lexicographically by default! `[1, 10, 2]` sorts to `[1, 10, 2]` not `[1, 2, 10]` |
| Forgetting the empty array edge case | `nums = []` should return 0, not crash |
| Using an Object instead of Set for lookups | Works but less clean. Also, object keys are strings, which can cause subtle bugs with negative numbers |

### Edge Cases

| Case | Input | Expected Output |
|---|---|---|
| Empty array | `[]` | `0` |
| Single element | `[5]` | `1` |
| All duplicates | `[7, 7, 7]` | `1` |
| All consecutive | `[3, 1, 2]` | `3` |
| Negative numbers | `[-3, -2, -1, 0]` | `4` |
| Large gap | `[1, 1000000]` | `1` |
| Already sorted | `[1, 2, 3, 4, 5]` | `5` |

---

## 15. Comparison of All Approaches

| Approach | Time | Space | Meets O(n) requirement? | When to prefer |
|---|---|---|---|---|
| **Sort + Scan** | O(n log n) | O(1) | ❌ No | Quick implementation, interviews where O(n) isn't required |
| **Hash Set** | O(n) | O(n) | ✅ Yes | Default choice — clean, optimal |
| **Union-Find** | O(n · α(n)) ≈ O(n) | O(n) | ✅ Yes | When you want to practice Union-Find / graph modeling |

> [!TIP]
> In interviews, the **Hash Set** approach is the expected answer. It's clean, efficient, and easy to explain. The Union-Find approach is a great bonus to mention if you want to show graph knowledge.

---

## 16. Related Problems

| Problem | LeetCode | What's different |
|---|---|---|
| Number of Islands | [200](https://leetcode.com/problems/number-of-islands/) | Find connected components in a 2D grid |
| Number of Provinces | [547](https://leetcode.com/problems/number-of-provinces/) | Connected components using adjacency matrix |
| Longest Increasing Subsequence | [300](https://leetcode.com/problems/longest-increasing-subsequence/) | Consecutive in terms of position, not value |
| Missing Number | [268](https://leetcode.com/problems/missing-number/) | Find a gap in 0..n sequence |
| Union Find problems | Various | Practice the Union-Find data structure |

---

## 17. Summary

```
┌──────────────────────────────────────────────────────────────┐
│      Longest Consecutive Sequence — Mental Model             │
│                                                              │
│  1. Put all numbers into a Hash Set (removes duplicates)     │
│  2. For each number in the Set:                              │
│       If (num - 1) NOT in Set → it's a sequence START        │
│         → Count forward: num, num+1, num+2, ...              │
│         → Until the chain breaks                             │
│         → Update the longest streak                          │
│  3. Return the longest streak                                │
│                                                              │
│  KEY INSIGHT: Only count from sequence STARTS                │
│  (numbers where num-1 doesn't exist)                         │
│                                                              │
│  Time: O(n)      Space: O(n)                                 │
└──────────────────────────────────────────────────────────────┘
```
