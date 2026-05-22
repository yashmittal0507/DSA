### [Combination Sum IV: Leet code 377](https://leetcode.com/problems/combination-sum-iv/description/)

---

## Understanding the Problem

We are given an array of **distinct positive integers** `nums` and a `target` integer.  
We need to find **how many ways** we can pick numbers from `nums` (with repetition allowed) that **sum up to `target`**.

**The big twist: ORDER MATTERS here!**

`[1, 2, 1]` and `[2, 1, 1]` use the same numbers but in different orders → they are counted as **two different ways**.

> **Wait — "Combination" Sum but order matters? Isn't that a "Permutation"?**
>
> Yes! Despite the name, this problem actually counts **ordered sequences** (permutations). The word "combination" in the title is misleading. The problem statement itself clarifies this — it says "the order of the sequence matters." Just remember: this is the opposite of Coin Change II.

---

### Concrete Example to Build Intuition

Let's take `nums = [1, 2, 3]`, `target = 4`.

**All the ways to make 4 (order matters):**

```
(1, 1, 1, 1)   ← four 1s
(1, 1, 2)      ← two 1s then 2
(1, 2, 1)      ← 1, then 2, then 1   ← different from [1,1,2] because ORDER matters!
(1, 3)         ← 1 then 3
(2, 1, 1)      ← 2, then two 1s      ← different from [1,1,2] and [1,2,1]!
(2, 2)         ← two 2s
(3, 1)         ← 3 then 1            ← different from [1,3]!
```

**Answer: 7**

> If this were combinations (order doesn't matter), the answer would be only **4**: `[1,1,1,1]`, `[1,1,2]`, `[1,3]`, `[2,2]`. But because order matters, we count every different sequence separately.

---

## How did we arrive at the Brute Force approach?

### Step 1: Think about it as "what can I pick first?"

At each step, I have a remaining target. I can pick **any** number from `nums` as my next element.

If I pick number `x`, the remaining target becomes `remaining - x`, and I recurse.

```
For target = 4, nums = [1, 2, 3]:

→ Pick 1 first: now I need to make 3 more ways
→ Pick 2 first: now I need to make 2 more ways
→ Pick 3 first: now I need to make 1 more way

Total ways = (ways to make 3) + (ways to make 2) + (ways to make 1)
```

This naturally **counts permutations** — picking `1` first then `2`, and picking `2` first then `1`, are tracked as separate branches in the recursion tree. That's exactly what we want!

### Step 2: What are the base cases?

- If `remaining === 0`: we successfully filled the sequence! Return **1** (found one valid way).
- If `remaining < 0`: we picked too much, this path is invalid. Return **0**.

### Step 3: Notice this is the OPPOSITE of Coin Change II

In **Coin Change II**, the naive approach (trying all coins at every step) was **wrong** because it counted permutations, and we had to add a `startCoin` trick to avoid duplicates.

In **Combination Sum IV**, the naive approach (trying all nums at every step) is **exactly right** because the problem **wants** permutations.

No `startCoin` needed — we try all numbers at every step!

---

## Algorithm (Brute Force Recursion)

```
function countWays(remaining):
    
    BASE CASES:
    1. if remaining === 0  →  return 1   (found a valid sequence!)
    2. if remaining < 0   →  return 0   (overshot, invalid path)
    
    RECURSIVE CASE:
    ways = 0
    for each num in nums:               // try ALL numbers at each step (order matters!)
        ways += countWays(remaining - num)
    
    return ways
```

**Call it with:** `countWays(target)`

---

## Dry Run (Brute Force): `nums = [1, 2]`, `target = 3`

Let's use a small example first. With `nums = [1, 2]`, `target = 3`:

**All valid sequences:**
- `(1, 1, 1)` ✅
- `(1, 2)` ✅
- `(2, 1)` ✅

**Expected answer: 3**

> `countWays(n)` is written as `f(n)` to keep things short.

```
f(3)                                             ← remaining = 3, try all nums
├── pick 1 → f(3-1) = f(2)
│   ├── pick 1 → f(2-1) = f(1)
│   │   ├── pick 1 → f(1-1) = f(0)
│   │   │   └── remaining = 0 ✅               ← [1, 1, 1] found! return 1
│   │   └── pick 2 → f(1-2) = f(-1)
│   │       └── remaining < 0 ❌ return 0
│   │   f(1) returns 1 + 0 = 1
│   │
│   └── pick 2 → f(2-2) = f(0)
│       └── remaining = 0 ✅                   ← [1, 2] found! return 1
│   f(2) returns 1 + 1 = 2
│
└── pick 2 → f(3-2) = f(1)                     ← same f(1) as above! (computed again)
    ├── pick 1 → f(1-1) = f(0)
    │   └── remaining = 0 ✅                   ← [2, 1] found! return 1
    └── pick 2 → f(1-2) = f(-1)
        └── remaining < 0 ❌ return 0
    f(1) returns 1 + 0 = 1

f(3) returns 2 + 1 = 3 ✅
```

| Call | What we tried | Result |
|------|---------------|--------|
| `f(3)` | try 1 → `f(2)`, try 2 → `f(1)` | 2 + 1 = 3 |
| `f(2)` | try 1 → `f(1)`, try 2 → `f(0)` | 1 + 1 = 2 |
| `f(1)` *(first time)* | try 1 → `f(0)`, try 2 → `f(-1)` | 1 + 0 = 1 |
| `f(0)` | base case ✅ | 1 |
| `f(-1)` | base case ❌ | 0 |
| `f(1)` *(second time)* | try 1 → `f(0)`, try 2 → `f(-1)` | 1 + 0 = 1 **← REPEATED!** |

**Spotted the problem?** `f(1)` is computed **twice** (once when we picked `1` first, once when we picked `2` first). For larger inputs, this repetition explodes exponentially.

---

## Optimized Approach: Top-Down DP (Memoization)

### Why is brute force slow?

From the dry run above, `f(1)` was computed twice. For larger targets and more numbers, the same subproblems get recomputed thousands of times.

For `nums = [1, 2, 3]`, `target = 10`:
- `f(1)` is reached from `f(2)` (via 1), from `f(3)` (via 2), from `f(4)` (via 3) — and each of those is reached from many paths above them.
- The number of repeated computations grows **exponentially**.

### The 1D Memo Array

Notice that in this problem, the recursive function has only **one input that changes**: `remaining`.

Unlike Coin Change II (which needed a 2D memo with `[remaining][startCoin]`), here we don't track `startCoin` at all — because we're allowed to use any number at any position. So we only need a **1D memo array**!

```
memo[i] = number of ways to make target i
```

For `target = 3, nums = [1, 2]`:

```
memo = [-1, -1, -1, -1]    (size: target + 1)
        ↑    ↑    ↑    ↑
      idx0  idx1  idx2  idx3

-1 means "not computed yet"
```

After computing `f(1) = 1`, we save `memo[1] = 1`. The next time `f(1)` is needed, we return `1` instantly without recursing.

### Algorithm (Top-Down DP)

```
Create array: memo of size (target + 1), filled with -1

function countWays(remaining):
    
    BASE CASES (same as brute force):
    1. if remaining === 0  →  return 1
    2. if remaining < 0   →  return 0
    
    MEMO CHECK (new!):
    3. if memo[remaining] !== -1  →  return memo[remaining]   // already computed!
    
    RECURSIVE CASE (same as brute force):
    ways = 0
    for each num in nums:
        ways += countWays(remaining - num)
    
    SAVE TO MEMO (new!):
    memo[remaining] = ways
    
    return ways
```

### Code (Top-Down DP — JavaScript)

```javascript
var combinationSum4 = function(nums, target) {
    const memo = new Array(target + 1).fill(-1);

    const countWays = (remaining) => {
        if (remaining === 0) return 1;
        if (remaining < 0) return 0;

        if (memo[remaining] !== -1) return memo[remaining];

        let ways = 0;
        for (const num of nums) {
            ways += countWays(remaining - num);
        }

        memo[remaining] = ways;
        return ways;
    };

    return countWays(target);
};
```

### Code (Top-Down DP — Python)

```python
def combinationSum4(nums, target):
    memo = [-1] * (target + 1)

    def countWays(remaining):
        if remaining == 0:
            return 1
        if remaining < 0:
            return 0
        if memo[remaining] != -1:
            return memo[remaining]

        ways = 0
        for num in nums:
            ways += countWays(remaining - num)

        memo[remaining] = ways
        return ways

    return countWays(target)
```

---

## Dry Run (Top-Down DP): `nums = [1, 2]`, `target = 3`

**Expected answer: 3**

Starting state: `memo = [-1, -1, -1, -1]`

---

### 🟢 CALL 1: `countWays(3)`

- **remaining = 3**
- **Check `memo[3]`:** -1 ❌ Not computed yet
- Try all nums:

---

#### 👉 Try num = 1: `countWays(3 - 1) = countWays(2)`

### 🟢 CALL 2: `countWays(2)`

- **remaining = 2**
- **Check `memo[2]`:** -1 ❌ Not computed yet
- Try all nums:

---

#### 👉 Try num = 1: `countWays(2 - 1) = countWays(1)`

### 🟢 CALL 3: `countWays(1)`

- **remaining = 1**
- **Check `memo[1]`:** -1 ❌ Not computed yet
- Try all nums:

---

#### 👉 Try num = 1: `countWays(1 - 1) = countWays(0)`

### 🟢 CALL 4: `countWays(0)`

- **remaining = 0** ✅ Base case! → return **1**

---

#### ⬅️ Back to CALL 3 (remaining=1)

- Got 1 from num=1. Try next num:

#### 👉 Try num = 2: `countWays(1 - 2) = countWays(-1)`

### 🟢 CALL 5: `countWays(-1)`

- **remaining = -1** ❌ Base case! → return **0**

---

#### ⬅️ Back to CALL 3 (remaining=1)

- From num=1: **1**, from num=2: **0**
- **Total ways = 1 + 0 = 1**
- 💾 **Save:** `memo[1] = 1`
- **memo = [-1, 1, -1, -1]**
- → return **1**

---

#### ⬅️ Back to CALL 2 (remaining=2)

- Got 1 from num=1. Try next num:

#### 👉 Try num = 2: `countWays(2 - 2) = countWays(0)`

- **remaining = 0** ✅ Base case! → return **1**

---

#### ⬅️ Back to CALL 2 (remaining=2)

- From num=1: **1**, from num=2: **1**
- **Total ways = 1 + 1 = 2**
- 💾 **Save:** `memo[2] = 2`
- **memo = [-1, 1, 2, -1]**
- → return **2**

---

#### ⬅️ Back to CALL 1 (remaining=3)

- Got 2 from num=1. Try next num:

#### 👉 Try num = 2: `countWays(3 - 2) = countWays(1)`

### 🟢 CALL 6: `countWays(1)`

- **remaining = 1**
- **Check `memo[1]`:** ✅ **Cache HIT! `memo[1] = 1`**
- → return **1** instantly (no recursion!)

> **This is where memoization saves work!** Without it, we'd recompute `f(1)` from scratch (which means calls to `f(0)` and `f(-1)` all over again). With memo, we skip all of that.

---

#### ⬅️ Back to CALL 1 (remaining=3)

- From num=1: **2**, from num=2: **1**
- **Total ways = 2 + 1 = 3**
- 💾 **Save:** `memo[3] = 3`
- **Final memo = [-1, 1, 2, 3]**
- → return **3** ✅

---

### Final Memo State

| `memo[i]` | Value | Meaning |
|-----------|-------|---------|
| `memo[0]` | -1 | Base case, never stored |
| `memo[1]` | 1 | 1 way to make 1: `(1)` |
| `memo[2]` | 2 | 2 ways: `(1,1)` and `(2)` |
| `memo[3]` | 3 | 3 ways: `(1,1,1)`, `(1,2)`, `(2,1)` |

---

## Bottom-Up DP (Tabulation) — Most Optimized

### From Top-Down to Bottom-Up

In top-down, we start from `target` and recurse down to 0.  
In bottom-up, we flip — we start from 0 and build up to `target`.

| | Top-Down | Bottom-Up |
|--|--|--|
| **Direction** | `target` → 0 (recursion) | 0 → `target` (iteration) |
| **Array** | 1D memo (size `target+1`) | 1D dp (size `target+1`) |
| **Recursion** | Yes | No |
| **Space** | O(target) + call stack | O(target) only |

### The DP Array

```
dp[i] = number of ways to make amount i (order matters)
```

- **Base case:** `dp[0] = 1` — there's exactly **1 way** to make 0: use **no numbers at all**
- Everything else starts at **0**

### The Core Logic: `dp[i] += dp[i - num]`

Think of it this way:
> "If the **last** number I pick is `num`, then I need to make `i - num` from the previous picks."
> The number of ways to make `i - num` is already stored in `dp[i - num]`.
> So picking `num` as the last element contributes `dp[i - num]` new ways to `dp[i]`.

That's why: `dp[i] += dp[i - num]` for every `num` in `nums`.

### ⭐ THE KEY CONTRAST WITH COIN CHANGE II: Loop Order

This is the most important insight connecting these two problems:

```
Coin Change II (COMBINATIONS, order doesn't matter):
    for coin in coins:          ← COIN is the OUTER loop
        for i in range(coin, amount+1):
            dp[i] += dp[i - coin]

Combination Sum IV (PERMUTATIONS, order matters):
    for i in range(1, target+1):   ← AMOUNT is the OUTER loop
        for num in nums:
            if i - num >= 0:
                dp[i] += dp[i - num]
```

**Why does putting `amount` in the outer loop give permutations?**

When `i` (the target amount) is the outer loop, for **each amount** we try **all possible "last elements"**. This means:
- For `dp[3]`, we consider: "last element is 1 → `dp[2]` ways" **AND** "last element is 2 → `dp[1]` ways"
- `dp[2]` already includes both `(1,1)` and `(2)` as **complete sequences**
- So appending 1 to each of those gives `(1,1,1)` and `(2,1)` — correctly counting `(2,1)` as distinct from `(1,2)` which came from a different branch

**Why does putting `coin` in the outer loop give combinations?**  
See [Coin Change II notes](../Coin_Change_2/notes.md) — the coin-outer approach processes each coin type exhaustively before moving on, which naturally prevents counting the same unordered set multiple times.

> **Remember this rule:**
> - Count **combinations** (order doesn't matter) → **coin in OUTER loop**
> - Count **permutations** (order matters) → **amount in OUTER loop**

---

### Algorithm (Bottom-Up)

```
1. Create array dp of size (target + 1), initialized to all 0
2. Set dp[0] = 1  (base case: 1 way to make 0)

3. For i from 1 to target:                    ← OUTER loop: each target amount
     For each num in nums:                     ← INNER loop: try each number as the last pick
         if i - num >= 0:
             dp[i] = dp[i] + dp[i - num]

4. Return dp[target]
```

---

### Code (Bottom-Up — Python)

```python
def combinationSum4(nums, target):
    dp = [0] * (target + 1)
    dp[0] = 1  # 1 way to make 0: pick nothing

    for i in range(1, target + 1):          # For each amount from 1 to target
        for num in nums:                     # Try every num as the last element
            if i - num >= 0:
                dp[i] += dp[i - num]

    return dp[target]
```

### Code (Bottom-Up — JavaScript)

```javascript
var combinationSum4 = function(nums, target) {
    const dp = new Array(target + 1).fill(0);
    dp[0] = 1;  // 1 way to make 0

    for (let i = 1; i <= target; i++) {        // Outer: each target amount
        for (const num of nums) {              // Inner: try each num as last element
            if (i - num >= 0) {
                dp[i] += dp[i - num];
            }
        }
    }

    return dp[target];
};
```

---

## Dry Run (Bottom-Up): Example 1 from LeetCode

**`nums = [1, 2, 3]`, `target = 4`**

All valid sequences:
```
(1, 1, 1, 1)  (1, 1, 2)  (1, 2, 1)  (1, 3)
(2, 1, 1)     (2, 2)     (3, 1)
```

**Expected answer: 7**

### Starting State

```
dp = [1, 0, 0, 0, 0]
      ↑
      dp[0] = 1 (base case)

Index:  0   1   2   3   4
```

---

### 🔢 i = 1 (How many ways to make amount 1?)

For each num in `[1, 2, 3]`:

```
num=1: i - num = 1 - 1 = 0 ≥ 0 ✅  →  dp[1] += dp[0] = 1
num=2: i - num = 1 - 2 = -1 < 0 ❌  →  skip
num=3: i - num = 1 - 3 = -2 < 0 ❌  →  skip
```

```
dp[1] = 0 + 1 = 1

Sequence found: (1)

dp = [1, 1, 0, 0, 0]
         ↑ updated
```

---

### 🔢 i = 2 (How many ways to make amount 2?)

```
num=1: i - num = 2 - 1 = 1 ≥ 0 ✅  →  dp[2] += dp[1] = 1
num=2: i - num = 2 - 2 = 0 ≥ 0 ✅  →  dp[2] += dp[0] = 1
num=3: i - num = 2 - 3 = -1 < 0 ❌  →  skip
```

```
dp[2] = 0 + 1 + 1 = 2

Sequences found: (1,1) and (2)

dp = [1, 1, 2, 0, 0]
            ↑ updated
```

---

### 🔢 i = 3 (How many ways to make amount 3?)

```
num=1: i - num = 3 - 1 = 2 ≥ 0 ✅  →  dp[3] += dp[2] = 2
num=2: i - num = 3 - 2 = 1 ≥ 0 ✅  →  dp[3] += dp[1] = 1
num=3: i - num = 3 - 3 = 0 ≥ 0 ✅  →  dp[3] += dp[0] = 1
```

```
dp[3] = 0 + 2 + 1 + 1 = 4

Sequences found: 
  "end with 1" → append 1 to all ways of making 2: (1,1,1) and (2,1)
  "end with 2" → append 2 to all ways of making 1: (1,2)
  "end with 3" → append 3 to the 1 way of making 0: (3)
  = (1,1,1), (2,1), (1,2), (3)

dp = [1, 1, 2, 4, 0]
               ↑ updated
```

---

### 🔢 i = 4 (How many ways to make amount 4?)

```
num=1: i - num = 4 - 1 = 3 ≥ 0 ✅  →  dp[4] += dp[3] = 4
num=2: i - num = 4 - 2 = 2 ≥ 0 ✅  →  dp[4] += dp[2] = 2
num=3: i - num = 4 - 3 = 1 ≥ 0 ✅  →  dp[4] += dp[1] = 1
```

```
dp[4] = 0 + 4 + 2 + 1 = 7

Sequences found:
  "end with 1" → append 1 to all 4 ways of making 3: (1,1,1,1), (2,1,1), (1,2,1), (3,1)
  "end with 2" → append 2 to all 2 ways of making 2: (1,1,2), (2,2)
  "end with 3" → append 3 to all 1 way of making 1: (1,3)

dp = [1, 1, 2, 4, 7]
                  ↑ updated
```

---

### **Final Answer: `dp[4] = 7`** ✅

### Complete Step-by-Step Summary

| Step | i | num | `dp[i - num]` | `dp[i]` after | What it means |
|------|---|-----|--------------|---------------|---------------|
| Start | — | — | — | `[1,0,0,0,0]` | base: 1 way to make 0 |
| 1 | 1 | 1 | `dp[0]` = 1 | `[1,1,0,0,0]` | `(1)` |
| 2 | 2 | 1 | `dp[1]` = 1 | `[1,1,1,0,0]` | `(1,1)` |
| 3 | 2 | 2 | `dp[0]` = 1 | `[1,1,2,0,0]` | `(2)` |
| 4 | 3 | 1 | `dp[2]` = 2 | `[1,1,2,2,0]` | `(1,1,1)` `(2,1)` |
| 5 | 3 | 2 | `dp[1]` = 1 | `[1,1,2,3,0]` | `(1,2)` |
| 6 | 3 | 3 | `dp[0]` = 1 | `[1,1,2,4,0]` | `(3)` |
| 7 | 4 | 1 | `dp[3]` = 4 | `[1,1,2,4,4]` | `(1,1,1,1)` `(2,1,1)` `(1,2,1)` `(3,1)` |
| 8 | 4 | 2 | `dp[2]` = 2 | `[1,1,2,4,6]` | `(1,1,2)` `(2,2)` |
| 9 | 4 | 3 | `dp[1]` = 1 | `[1,1,2,4,7]` | `(1,3)` |

---

## Dry Run: Example 2 from LeetCode

**`nums = [9]`, `target = 3`**

Can we make 3 using only 9s? No — 9 > 3, so we can't even use it once.

**Expected answer: 0**

```
dp = [1, 0, 0, 0]   (size = target+1 = 4)

i=1: num=9 → 1-9 = -8 < 0, skip → dp[1] = 0
i=2: num=9 → 2-9 = -7 < 0, skip → dp[2] = 0
i=3: num=9 → 3-9 = -6 < 0, skip → dp[3] = 0
```

**Final Answer: `dp[3] = 0`** ✅

---

## ❌ What Happens If You Swap the Loops? (Getting Combinations Instead of Permutations)

If we swap the loops (put coin in the outer loop, like Coin Change II):

```python
# ❌ WRONG for this problem — counts combinations, not permutations
for num in nums:                      # outer: number
    for i in range(num, target + 1):  # inner: amount
        dp[i] += dp[i - num]
```

### Dry run with swapped loops: `nums = [1, 2, 3]`, `target = 4`

```
Starting: dp = [1, 0, 0, 0, 0]

Process num = 1:
  i=1: dp[1] += dp[0] = 1  →  dp = [1, 1, 0, 0, 0]
  i=2: dp[2] += dp[1] = 1  →  dp = [1, 1, 1, 0, 0]
  i=3: dp[3] += dp[2] = 1  →  dp = [1, 1, 1, 1, 0]
  i=4: dp[4] += dp[3] = 1  →  dp = [1, 1, 1, 1, 1]

Process num = 2:
  i=2: dp[2] += dp[0] = 1  →  dp = [1, 1, 2, 1, 1]
  i=3: dp[3] += dp[1] = 1  →  dp = [1, 1, 2, 2, 1]
  i=4: dp[4] += dp[2] = 2  →  dp = [1, 1, 2, 2, 3]

Process num = 3:
  i=3: dp[3] += dp[0] = 1  →  dp = [1, 1, 2, 3, 3]
  i=4: dp[4] += dp[1] = 1  →  dp = [1, 1, 2, 3, 4]

Final dp[4] = 4 ← WRONG! Should be 7.
```

**Result: 4** ❌  
This counts only **unordered** combinations: `[1,1,1,1]`, `[1,1,2]`, `[1,3]`, `[2,2]`.  
It misses `(1,2,1)`, `(2,1,1)`, `(3,1)` because it never allows a smaller number to appear after a larger one.

---

## Side-by-Side: Combination Sum IV vs Coin Change II

| | Coin Change II (LC 518) | Combination Sum IV (LC 377) |
|--|--|--|
| **Question** | How many combinations? | How many ordered sequences? |
| **Order matters?** | ❌ No | ✅ Yes |
| **`[1,2]` vs `[2,1]`** | Same — count once | Different — count separately |
| **Outer loop** | `for coin in coins` | `for i in range(1, target+1)` |
| **Inner loop** | `for i in range(coin, amount+1)` | `for num in nums` |
| **Memo dimensions** | 2D `[amount][startCoin]` | 1D `[remaining]` |

---

## Complexity Comparison — All Approaches

| Approach | Time Complexity | Space Complexity |
|---|---|---|
| Brute Force (recursion) | O(n^target) — exponential | O(target) call stack |
| Top-Down DP (memo) | O(target × n) | O(target) for memo + call stack |
| **Bottom-Up DP (tabulation)** | **O(target × n)** | **O(target)** ← best! |

> Where `n` = length of `nums`.

---

## Follow-Up: What if negative numbers are allowed?

If `nums` could contain negative numbers (e.g., `nums = [1, -1]`, `target = 1`), there would be **infinite** valid sequences: `(1)`, `(1, 1, -1, 1)`, `(1, 1, -1, 1, 1, -1, 1)`, etc.

To handle negative numbers, you'd need to impose a **length limit** on the sequence (e.g., "combinations of length at most k"). This turns it into a 2D DP problem: `dp[i][len]` = ways to make amount `i` using exactly `len` elements.
