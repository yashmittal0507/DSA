# Unbounded Knapsack

## 1. What is the Unbounded Knapsack?

### 1.1 The Story (Real-World Analogy)

Imagine you walk into a **grocery store** with a bag that can hold at most **W kg** of items. The store has **n types** of items on the shelf — each item has a **weight** and a **value (profit)**. The store has **unlimited stock** of every item. You can pick **as many copies of any item** as you want, as long as the total weight doesn't exceed W.

**Your goal:** Fill the bag to **maximize** the total value.

> 🔑 **Key Difference from 0/1 Knapsack:**
> - **0/1 Knapsack** → Each item is available **only once**. You either take it or leave it (0 or 1).
> - **Unbounded Knapsack** → Each item is available in **unlimited supply**. You can take it 0 times, 1 time, 2 times, 10 times… as many times as you want!

---

### 1.2 Formal Definition

```
Given:
  - n items, each with a weight w[i] and a value v[i]
  - A knapsack with maximum capacity W

Find:
  - The maximum total value you can achieve
  - You can use each item UNLIMITED number of times
  - Total weight of selected items must be ≤ W
```

### 1.3 Simple Example

```
Items:
  Item A → weight = 2, value = 5
  Item B → weight = 3, value = 8
  Item C → weight = 5, value = 13

Knapsack capacity W = 10

Option 1: Take 5 copies of Item A → weight = 10, value = 25
Option 2: Take 2 copies of Item B + 2 copies of Item A → weight = 10, value = 26
Option 3: Take 2 copies of Item C → weight = 10, value = 26
Option 4: Take 1 Item C + 1 Item B + 1 Item A → weight = 10, value = 26

Multiple optimal answers with value = 26!
```

---

## 2. How is Unbounded Knapsack Different from 0/1 Knapsack?

This is the **most critical** thing to understand. The only difference is **what happens after you "take" an item**.

### Side-by-Side Comparison

| Aspect | 0/1 Knapsack | Unbounded Knapsack |
|--------|-------------|-------------------|
| Item availability | Each item available **once** | Each item available **unlimited** times |
| After taking item `i` | Move to next item `i+1` (can't reuse `i`) | **Stay** at item `i` (can reuse it) |
| Recursive choice | `take i → solve(i+1, W-w[i])` | `take i → solve(i, W-w[i])` ← **stays at i** |
| Skip item `i` | `skip i → solve(i+1, W)` | `skip i → solve(i+1, W)` ← same |
| Real-world example | Packing unique items for a trip | Shopping with unlimited stock |

> 💡 **The ONE-LINE difference in code:**
> - **0/1 Knapsack:** When you TAKE item `i`, you move to `i+1` → `solve(i+1, W - w[i])`
> - **Unbounded Knapsack:** When you TAKE item `i`, you STAY at `i` → `solve(i, W - w[i])`
>
> That's it! Everything else is the same!

### Why do we "stay" at item `i`?

Because if you took item `i` once, you're allowed to take it again! So you should still consider it. You only move to `i+1` when you decide to **stop** picking item `i` (i.e., skip it).

---

## 3. Recursive Solution — Building Intuition

### 3.1 The Choices at Each Step

For every item `i`, with remaining capacity `W`, you have **two choices**:

```
Choice 1: SKIP item i
  → Don't take this item
  → Move to next item: solve(i + 1, W)

Choice 2: TAKE item i (only if w[i] <= W)
  → Add its value: v[i]
  → Reduce capacity: W - w[i]
  → Stay at same item (can take again!): solve(i, W - w[i])
  
Answer = max(Choice 1, Choice 2)
```

### 3.2 Brute Force Recursive Code

```javascript
function unboundedKnapsack(weights, values, W, i) {
    // Base Case: No items left OR no capacity left
    if (i >= weights.length || W === 0) {
        return 0;
    }

    // Choice 1: SKIP item i → move to next item
    let skip = unboundedKnapsack(weights, values, W, i + 1);

    // Choice 2: TAKE item i (if it fits) → STAY at item i
    let take = 0;
    if (weights[i] <= W) {
        take = values[i] + unboundedKnapsack(weights, values, W - weights[i], i);
        //                                                                    ^
        //                                              Notice: i, NOT i+1 !!
        //                                     We stay at same item because we can pick it again
    }

    return Math.max(skip, take);
}
```

### 3.3 Recursion Tree — Visualizing the Overlapping Subproblems

```
Items: weight = [2, 3], values = [5, 8], W = 5

                        solve(0, 5)
                       /            \
               skip item 0          take item 0 (w=2)
               solve(1, 5)          5 + solve(0, 3)
              /          \           /            \
        skip item 1    take(w=3) skip item 0    take item 0 (w=2)
        solve(2,5)=0  8+solve(1,2) solve(1,3)  5 + solve(0, 1)
                       /    \        /    \        /        \
                   skip   take   skip  take(w=3) skip     take(w=2)
                 solve(2,2) X   solve(2,3) X     solve(1,1) can't!
                   =0              =0            /    \
                                              skip   take(w=3)
                                            solve(2,1) can't!
                                              =0

Notice: solve(1, 3), solve(0, 3), etc. get called multiple times!
These are OVERLAPPING SUBPROBLEMS → Use DP!
```

---

## 4. Top-Down (Memoization) Solution

We simply cache the results using a 2D map/array with keys `(i, W)`.

```javascript
function unboundedKnapsack(weights, values, capacity) {
    const n = weights.length;
    const memo = {};

    function solve(i, W) {
        // Base Case
        if (i >= n || W === 0) return 0;

        // Check cache
        const key = `${i},${W}`;
        if (memo[key] !== undefined) return memo[key];

        // Choice 1: Skip item i
        let skip = solve(i + 1, W);

        // Choice 2: Take item i (stay at i)
        let take = 0;
        if (weights[i] <= W) {
            take = values[i] + solve(i, W - weights[i]);  // i, NOT i+1
        }

        memo[key] = Math.max(skip, take);
        return memo[key];
    }

    return solve(0, capacity);
}
```

**Time Complexity:** O(n × W) — each unique `(i, W)` pair computed once  
**Space Complexity:** O(n × W) for the cache + O(n + W) recursion stack

---

## 5. Bottom-Up (Tabulation) Solution

### 5.1 Standard 2D Table

```javascript
function unboundedKnapsack(weights, values, W) {
    const n = weights.length;

    // dp[i][w] = max value using items 0..i with capacity w
    const dp = Array.from({ length: n + 1 }, () => Array(W + 1).fill(0));

    for (let i = 1; i <= n; i++) {
        for (let w = 0; w <= W; w++) {
            // Skip item i-1
            dp[i][w] = dp[i - 1][w];

            // Take item i-1 (if it fits) — STAY at row i (not i-1!)
            if (weights[i - 1] <= w) {
                dp[i][w] = Math.max(
                    dp[i][w],
                    values[i - 1] + dp[i][w - weights[i - 1]]
                    //               ^^^  ← dp[i][...] NOT dp[i-1][...]
                    // This is the KEY difference from 0/1 knapsack!
                    // We use dp[i] (same row) because we can reuse item i
                );
            }
        }
    }

    return dp[n][W];
}
```

> ⚠️ **Critical Observation:**
> - In **0/1 Knapsack**: `dp[i][w] = max(dp[i-1][w], v[i] + dp[i-1][w - wt[i]])` → uses previous row `i-1`
> - In **Unbounded Knapsack**: `dp[i][w] = max(dp[i-1][w], v[i] + dp[i][w - wt[i]])` → uses **current row** `i`
>
> Using the **same row** means we're allowing the item to be picked again!

### 5.2 Space-Optimized 1D Solution

Since we only reference the current row `dp[i]` and the previous row `dp[i-1]`, and the unbounded version references the **same row** for the "take" case, we can compress to a single 1D array.

```javascript
function unboundedKnapsack(weights, values, W) {
    const n = weights.length;
    const dp = Array(W + 1).fill(0);
    // dp[w] = max value achievable with capacity w

    for (let i = 0; i < n; i++) {
        for (let w = weights[i]; w <= W; w++) {  // ← LEFT to RIGHT
            dp[w] = Math.max(dp[w], values[i] + dp[w - weights[i]]);
        }
    }

    return dp[W];
}
```

> 💡 **Why LEFT to RIGHT (not right to left)?**
> - In **0/1 Knapsack** 1D optimization, we iterate **right to left** to prevent using an item more than once.
> - In **Unbounded Knapsack**, we iterate **left to right** because we WANT to use an item multiple times!
>
> When we process `dp[w]`, the value `dp[w - weights[i]]` might already include item `i` (since we processed it earlier in this iteration). That's exactly what we want — reusing item `i`!

**Time Complexity:** O(n × W)  
**Space Complexity:** O(W)

---

## 6. How to Detect: "Is This an Unbounded Knapsack Problem?"

This is the most important section for interviews. **Pattern recognition** is more valuable than memorizing solutions.

### 6.1 The Detection Checklist

Ask yourself these **5 questions** in order:

| # | Question | If YES → |
|---|----------|----------|
| 1 | Is there a **set of items/choices** to pick from? | Could be knapsack family |
| 2 | Is there a **constraint/capacity** to stay within? | Knapsack pattern confirmed |
| 3 | Can items be **reused/repeated** unlimited times? | **Unbounded** Knapsack ✅ |
| 4 | Is the goal to **maximize/minimize/count**? | Confirms DP is needed |
| 5 | Is there a **binary decision** at each step (take or skip)? | Knapsack structure confirmed |

### 6.2 Keyword Triggers 🔑

When you see these **keywords/phrases** in a problem, think **Unbounded Knapsack**:

```
✅ "unlimited supply"
✅ "can use each item multiple times"
✅ "coins of different denominations" (you have infinite coins)
✅ "cut a rod into pieces" (you can cut any length multiple times)
✅ "how many ways to make change"
✅ "minimum number of [items] to reach [target]"
✅ "can reuse elements"
✅ "unlimited copies"
✅ "combinations that sum to target"
```

### 6.3 The Transformation Framework

Every unbounded knapsack problem can be mapped to this template:

```
items[]     →  the choices you can pick from
weights[]   →  the "cost" of each choice
values[]    →  the "benefit" of each choice
W (capacity) →  the constraint/target

Objective   →  maximize value / minimize cost / count ways
```

**Example Mappings:**

| Problem | items | weights | values | W (capacity) | Objective |
|---------|-------|---------|--------|-------------|-----------|
| Coin Change (LC 322) | coins | coin values | 1 (each coin = 1 step) | amount | Minimize # coins |
| Coin Change II (LC 518) | coins | coin values | — | amount | Count # ways |
| Rod Cutting | rod lengths | lengths | prices | total rod length | Maximize price |
| Integer Break (LC 343) | numbers 1..n | number itself | — | n | Maximize product |
| Perfect Squares (LC 279) | squares 1,4,9,16... | square values | 1 (each = 1 step) | n | Minimize # squares |

### 6.4 Quick Decision Tree

```
Is there a fixed set of items/choices?
├── YES → Is there a capacity/target constraint?
│   ├── YES → Can items be REUSED?
│   │   ├── YES → 🎯 UNBOUNDED KNAPSACK
│   │   └── NO  → 🎒 0/1 KNAPSACK
│   └── NO  → Probably not knapsack
└── NO  → Not a knapsack problem
```

### 6.5  0/1 vs Unbounded — Side-by-Side Problem Comparison

| 0/1 Knapsack Problem | Unbounded Knapsack Problem | Why? |
|----------------------|---------------------------|------|
| Partition Equal Subset Sum (LC 416) | Coin Change (LC 322) | Coins have unlimited supply |
| Target Sum (LC 494) | Coin Change II (LC 518) | Each coin can be used multiple times |
| Last Stone Weight II (LC 1049) | Perfect Squares (LC 279) | Squares can be reused |
| Ones and Zeroes (LC 474) | Combination Sum IV (LC 377) | Numbers can be reused |

---

## 7. Classic Unbounded Knapsack Variations

The unbounded knapsack appears in **three main flavors**:

### Variation 1: Maximize Value
> "What is the **maximum** value/profit you can achieve?"

```
Example: Rod Cutting Problem
Given a rod of length N and prices for each length, cut the rod to maximize profit.

Template:
dp[w] = max(dp[w], values[i] + dp[w - weights[i]])
Initialize: dp[0] = 0, rest = 0 (or -Infinity if exact capacity needed)
```

### Variation 2: Minimize Count
> "What is the **minimum number** of items to reach the target?"

```
Example: Coin Change (LC 322)
Given coins, find minimum coins to make the amount.

Template:
dp[w] = min(dp[w], 1 + dp[w - weights[i]])
Initialize: dp[0] = 0, rest = Infinity (impossible until proven otherwise)
Return: dp[W] === Infinity ? -1 : dp[W]
```

### Variation 3: Count Ways
> "In **how many ways** can you reach the target?"

```
Example: Coin Change II (LC 518)
Count # of combinations to make the amount.

Template:
dp[w] = dp[w] + dp[w - weights[i]]
Initialize: dp[0] = 1 (one way to make amount 0 — use nothing)
Return: dp[W]
```

> ⚠️ **Tricky Part — Combinations vs Permutations:**
>
> **Combinations** (order doesn't matter): Iterate items in outer loop, capacity in inner loop.
> ```javascript
> for (let i = 0; i < n; i++)           // items outer
>     for (let w = coins[i]; w <= W; w++) // capacity inner
>         dp[w] += dp[w - coins[i]];
> ```
> Example: {1,2} and {2,1} count as ONE way → **Coin Change II (LC 518)**
>
> **Permutations** (order matters): Iterate capacity in outer loop, items in inner loop.
> ```javascript
> for (let w = 1; w <= W; w++)           // capacity outer
>     for (let i = 0; i < n; i++)        // items inner
>         if (coins[i] <= w)
>             dp[w] += dp[w - coins[i]];
> ```
> Example: {1,2} and {2,1} count as TWO ways → **Combination Sum IV (LC 377)**
>
> This is a **very common interview trap**. Understand why switching the loop order changes the result!

---

## 8. Most Frequently Asked Unbounded Knapsack Problems

### Tier 1 — Must-Do (Very High Frequency)

| # | Problem | Difficulty | Variation | Top Companies | Frequency |
|---|---------|------------|-----------|---------------|-----------|
| **322** | [Coin Change](https://leetcode.com/problems/coin-change/) | 🟡 Medium | Minimize Count | Amazon, Google, Meta, Microsoft, Bloomberg | 🔥🔥🔥🔥🔥 |
| **518** | [Coin Change II](https://leetcode.com/problems/coin-change-ii/) | 🟡 Medium | Count Ways (Combinations) | Amazon, Google, Bloomberg, Goldman Sachs | 🔥🔥🔥🔥 |
| **279** | [Perfect Squares](https://leetcode.com/problems/perfect-squares/) | 🟡 Medium | Minimize Count | Amazon, Google, Microsoft | 🔥🔥🔥🔥 |
| **377** | [Combination Sum IV](https://leetcode.com/problems/combination-sum-iv/) | 🟡 Medium | Count Ways (Permutations) | Google, Meta, Amazon | 🔥🔥🔥 |
| **343** | [Integer Break](https://leetcode.com/problems/integer-break/) | 🟡 Medium | Maximize Value | Amazon, Google | 🔥🔥🔥 |

### Tier 2 — Frequently Asked

| # | Problem | Difficulty | Variation | Top Companies | Frequency |
|---|---------|------------|-----------|---------------|-----------|
| **139** | [Word Break](https://leetcode.com/problems/word-break/) | 🟡 Medium | Can reach target? | Amazon, Google, Meta, Bloomberg, Apple | 🔥🔥🔥🔥 |
| **983** | [Minimum Cost For Tickets](https://leetcode.com/problems/minimum-cost-for-tickets/) | 🟡 Medium | Minimize Cost | Amazon, Bloomberg, Google | 🔥🔥🔥 |
| — | Rod Cutting Problem | — | Maximize Value | Amazon, Microsoft (commonly in OA) | 🔥🔥🔥 |

### Tier 3 — Good to Know

| # | Problem | Difficulty | Variation | Top Companies | Frequency |
|---|---------|------------|-----------|---------------|-----------|
| **1449** | [Form Largest Integer With Digits That Add up to Target](https://leetcode.com/problems/form-largest-integer-with-digits-that-add-up-to-target/) | 🔴 Hard | Maximize Value | Google | 🔥🔥 |
| **1547** | [Minimum Cost to Cut a Stick](https://leetcode.com/problems/minimum-cost-to-cut-a-stick/) | 🔴 Hard | Minimize Cost (Interval) | Amazon, Google | 🔥🔥 |

---

## 9. Detailed Walkthrough of Key Problems

### 9.1 Coin Change (LC 322) — Minimize Count

**Problem:** Given coins `[1, 5, 11]` and amount `15`, find minimum coins needed.

**Mapping to Unbounded Knapsack:**
```
items     = coins = [1, 5, 11]
weights   = coin values = [1, 5, 11]
capacity  = amount = 15
objective = MINIMIZE the count of coins used
```

**Why Unbounded?** Each coin can be used **unlimited** times.

**Solution:**

```javascript
function coinChange(coins, amount) {
    // dp[w] = minimum coins needed to make amount w
    const dp = Array(amount + 1).fill(Infinity);
    dp[0] = 0;  // 0 coins needed for amount 0

    for (let i = 0; i < coins.length; i++) {                // for each coin
        for (let w = coins[i]; w <= amount; w++) {           // left to right (unbounded!)
            dp[w] = Math.min(dp[w], 1 + dp[w - coins[i]]);  // take 1 coin + solve rest
        }
    }

    return dp[amount] === Infinity ? -1 : dp[amount];
}
```

**Dry Run:** `coins = [1, 5, 11]`, `amount = 15`

```
Initial: dp = [0, ∞, ∞, ∞, ∞, ∞, ∞, ∞, ∞, ∞, ∞, ∞, ∞, ∞, ∞, ∞]
                0  1  2  3  4  5  6  7  8  9  10 11 12 13 14 15

After coin = 1 (use coin 1 repeatedly):
dp = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]

After coin = 5:
dp[5]  = min(5, 1 + dp[0]) = min(5, 1) = 1
dp[6]  = min(6, 1 + dp[1]) = min(6, 2) = 2
dp[10] = min(10, 1 + dp[5]) = min(10, 2) = 2
dp[15] = min(15, 1 + dp[10]) = min(15, 3) = 3

After coin = 11:
dp[11] = min(11, 1 + dp[0]) = min(11, 1) = 1
dp[12] = min(12, 1 + dp[1]) = min(12, 2) = 2
dp[15] = min(3, 1 + dp[4]) = min(3, 5) = 3

Final: dp[15] = 3 → Answer: 3 coins (5 + 5 + 5)
```

---

### 9.2 Coin Change II (LC 518) — Count Combinations

**Problem:** Given coins `[1, 2, 5]` and amount `5`, count the number of combinations.

**Why this is different from Combination Sum IV:** Order does NOT matter. `{1,2,2}` and `{2,1,2}` are the **same** combination.

**Solution:**

```javascript
function change(amount, coins) {
    const dp = Array(amount + 1).fill(0);
    dp[0] = 1;  // 1 way to make amount 0 (use nothing)

    for (let i = 0; i < coins.length; i++) {          // items OUTER → combinations
        for (let w = coins[i]; w <= amount; w++) {     // left to right (unbounded!)
            dp[w] += dp[w - coins[i]];
        }
    }

    return dp[amount];
}
```

**Dry Run:** `coins = [1, 2, 5]`, `amount = 5`

```
Initial: dp = [1, 0, 0, 0, 0, 0]

After coin = 1:
dp = [1, 1, 1, 1, 1, 1]
(Only way: use all 1s → {1}, {1,1}, {1,1,1}, {1,1,1,1}, {1,1,1,1,1})

After coin = 2:
dp[2] = 1 + dp[0] = 1 + 1 = 2  → {1,1} and {2}
dp[3] = 1 + dp[1] = 1 + 1 = 2  → {1,1,1} and {1,2}
dp[4] = 1 + dp[2] = 1 + 2 = 3  → {1,1,1,1}, {1,1,2}, {2,2}
dp[5] = 1 + dp[3] = 1 + 2 = 3  → {1,1,1,1,1}, {1,1,1,2}, {1,2,2}

After coin = 5:
dp[5] = 3 + dp[0] = 3 + 1 = 4  → add {5}

Final: dp[5] = 4 → Answer: 4 combinations
{1,1,1,1,1}, {1,1,1,2}, {1,2,2}, {5}
```

---

### 9.3 Perfect Squares (LC 279)

**Problem:** Given `n = 12`, find the least number of perfect squares that sum to `n`.

**Mapping to Unbounded Knapsack:**
```
items     = perfect squares = [1, 4, 9] (squares ≤ 12)
weights   = square values = [1, 4, 9]
capacity  = n = 12
objective = MINIMIZE count
```

**Solution:**

```javascript
function numSquares(n) {
    const dp = Array(n + 1).fill(Infinity);
    dp[0] = 0;

    for (let i = 1; i * i <= n; i++) {          // generate squares: 1, 4, 9, 16...
        const sq = i * i;
        for (let w = sq; w <= n; w++) {          // left to right (unbounded!)
            dp[w] = Math.min(dp[w], 1 + dp[w - sq]);
        }
    }

    return dp[n];
}

// n = 12 → dp[12] = 3 (4 + 4 + 4)
```

---

## 10. Common Mistakes & Interview Tips

### ❌ Mistake 1: Using `i+1` instead of `i` when taking an item
```javascript
// WRONG: This makes it 0/1 knapsack!
take = values[i] + solve(i + 1, W - weights[i]);

// CORRECT: Stay at same item for unbounded
take = values[i] + solve(i, W - weights[i]);
```

### ❌ Mistake 2: Wrong loop direction in 1D optimization
```javascript
// WRONG: Right to left = 0/1 knapsack behavior
for (let w = W; w >= weights[i]; w--)

// CORRECT: Left to right = allows reusing items
for (let w = weights[i]; w <= W; w++)
```

### ❌ Mistake 3: Confusing combinations vs permutations
```javascript
// Combinations (LC 518) — items outer, capacity inner
for (items) for (capacity)

// Permutations (LC 377) — capacity outer, items inner
for (capacity) for (items)
```

### ❌ Mistake 4: Wrong initialization
```javascript
// For MINIMIZE problems:
dp[0] = 0;  // base case: 0 items needed for target 0
// rest = Infinity (impossible until proven)

// For COUNT problems:
dp[0] = 1;  // base case: 1 way to achieve target 0 (take nothing)
// rest = 0 (no ways found yet)

// For MAXIMIZE problems:
dp[0] = 0;  // base case: 0 value with 0 capacity
// rest = 0 (or -Infinity if exact capacity is required)
```

---

## 11. Summary Cheat Sheet

```
┌─────────────────────────────────────────────────────────┐
│                  UNBOUNDED KNAPSACK                     │
│                                                         │
│  When to use:                                           │
│  • Items can be reused/repeated unlimited times         │
│  • There's a capacity/target constraint                 │
│  • Goal: maximize, minimize, or count                   │
│                                                         │
│  Key code difference from 0/1:                          │
│  • Recursive: solve(i, W-w[i]) instead of solve(i+1,.) │
│  • 2D table:  dp[i][w-w[i]] instead of dp[i-1][w-w[i]] │
│  • 1D loop:   LEFT→RIGHT instead of RIGHT→LEFT         │
│                                                         │
│  Three flavors:                                         │
│  1. Maximize → dp[w] = max(dp[w], val + dp[w-wt])      │
│  2. Minimize → dp[w] = min(dp[w], 1 + dp[w-wt])        │
│  3. Count    → dp[w] = dp[w] + dp[w-wt]                │
│                                                         │
│  Combinations vs Permutations (Count problems):         │
│  • Combinations: for(items) for(capacity)               │
│  • Permutations: for(capacity) for(items)               │
│                                                         │
│  Must-Do Problems: LC 322, 518, 279, 377, 343           │
└─────────────────────────────────────────────────────────┘
```
