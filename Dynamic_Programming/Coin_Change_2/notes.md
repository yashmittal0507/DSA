### [Coin Change Problem II:Leet code 518](https://leetcode.com/problems/coin-change-ii/description/) 

---

## Understanding the Problem

We are given an `amount` and an array of `coins`. We need to find **how many unique combinations** of coins add up to the amount.

**Key word: "combinations" not "permutations"**
- `[1, 2, 2]` and `[2, 1, 2]` use the same coins → they are the **same** combination.
- We must count this only **once**, not multiple times.

---

## How did we arrive at the Brute Force approach?

### Step 1: The Naive Idea (and why it fails)

The first thought is: "At each step, try every coin, subtract it from the remaining amount, and recurse."

```
function count(remAmount) {
    if (remAmount === 0) return 1;
    if (remAmount < 0) return 0;
    let result = 0;
    for (let i = 0; i < coins.length; i++) {
        result += count(remAmount - coins[i]);
    }
    return result;
}
```

**Problem:** This counts **permutations**, not combinations!  
For `amount = 3, coins = [1, 2]`, it would count:
- `1 + 1 + 1` ✅
- `1 + 2` ✅
- `2 + 1` ❌ (this is the same as `1 + 2`, just reordered!)

It gives **3** instead of the correct answer **2**.

#### Dry Run of Naive Approach: `amount = 3, coins = [1, 2]`

```
count(remAmount) is written as c(rem)

c(3)                                              ← start: try ALL coins at every step
├── i=0: use coin 1 → c(3-1) = c(2)
│   ├── i=0: use coin 1 → c(2-1) = c(1)
│   │   ├── i=0: use coin 1 → c(1-1) = c(0)
│   │   │   └── rem === 0 → return 1 ✅           ✅ [1, 1, 1]
│   │   └── i=1: use coin 2 → c(1-2) = c(-1)
│   │       └── rem < 0 → return 0 ❌
│   │   c(1) returns 1
│   │
│   └── i=1: use coin 2 → c(2-2) = c(0)
│       └── rem === 0 → return 1 ✅               ✅ [1, 2]
│   c(2) returns 1 + 1 = 2
│
└── i=1: use coin 2 → c(3-2) = c(1)              ← we picked coin 2 FIRST
    ├── i=0: use coin 1 → c(1-1) = c(0)          ← then coin 1 AFTER — this is [2, 1]!
    │   └── rem === 0 → return 1 ✅               ✅ [2, 1] ← DUPLICATE of [1, 2]!
    └── i=1: use coin 2 → c(1-2) = c(-1)
        └── rem < 0 → return 0 ❌
    c(1) returns 1

c(3) returns 2 + 1 = 3 ❌  (WRONG! should be 2)
```

| Step | Call | What happens | Coins picked so far | Result |
|------|------|-------------|---------------------|--------|
| 1 | `c(3)` | Try coin at i=0 (coin=1), call `c(2)` | [1] | — |
| 2 | `c(2)` | Try coin at i=0 (coin=1), call `c(1)` | [1, 1] | — |
| 3 | `c(1)` | Try coin at i=0 (coin=1), call `c(0)` | [1, 1, 1] | — |
| 4 | `c(0)` | rem === 0, **valid!** | [1, 1, 1] ✅ | return 1 |
| 5 | `c(1)` | Try coin at i=1 (coin=2), call `c(-1)` | [1, 1, 2] | — |
| 6 | `c(-1)` | rem < 0, overshot | — | return 0 |
| 7 | `c(1)` | No more coins | — | return 1 |
| 8 | `c(2)` | Try coin at i=1 (coin=2), call `c(0)` | [1, 2] | — |
| 9 | `c(0)` | rem === 0, **valid!** | [1, 2] ✅ | return 1 |
| 10 | `c(2)` | No more coins | — | return 2 |
| 11 | `c(3)` | Try coin at i=1 (coin=2), call `c(1)` | [2] | — |
| 12 | `c(1)` | Try coin at i=0 (coin=1), call `c(0)` | [2, 1] | — |
| 13 | `c(0)` | rem === 0, **valid!** | **[2, 1] ❌ DUPLICATE!** | return 1 |

**See the problem?** At Step 12, after picking coin `2` first, we go back to coin `1` (i=0). This creates `[2, 1]` which is the same combination as `[1, 2]` from Step 8 — just in a different order. The naive approach has no way to prevent this.

### Step 2: Why do duplicates happen?

Duplicates happen because at every step we try **all** coins, including coins we already used in earlier positions. This means we can pick coin `2` first and then coin `1`, OR pick coin `1` first and then coin `2` — creating the same combination in different orders.

### Step 3: The Fix — Enforce an ordering using `startCoin`

**Key Insight:** If we enforce a rule that we can only pick coins **from left to right** (i.e., once we move to a later coin, we never go back to an earlier one), then we can never create the same combination in a different order.

We do this by passing a `startCoin` index:
- At each recursive call, we only try coins from index `startCoin` onwards.
- When we pick coin at index `i`, the next call uses `startCoin = i` (not `i + 1`, because we **can reuse** the same coin — this is unbounded).

This ensures:
- If we pick coin `1` (index 0) first, we can still pick coin `1` or coin `2` next.
- But if we pick coin `2` (index 1) first, we can **only** pick coin `2` next — never go back to coin `1`.
- This way, coins are always picked in non-decreasing order of their index → **no duplicate combinations**.

---

## Algorithm (Brute Force Recursion)

```
function noOfUniqueCombinations(remAmount, startCoin):
    
    BASE CASES:
    1. if remAmount === 0  →  return 1   (found a valid combination!)
    2. if remAmount < 0    →  return 0   (overshot, not valid)
    
    RECURSIVE CASE:
    combinations = 0
    for i = startCoin to n-1:                         // only try coins from startCoin onwards
        combinations += noOfUniqueCombinations(remAmount - coins[i], i)   // pass 'i' (not i+1) since same coin can be reused
    
    return combinations
```

**Why `i` and not `i + 1` in the recursive call?**
- Because the problem allows **unlimited** use of each coin.
- Passing `i` means "you can use this same coin again".
- If coins could only be used once (like 0/1 knapsack), we'd pass `i + 1`.

---

## Dry Run (with `startCoin`): `amount = 3, coins = [1, 2]`

Expected answer: **2** (combinations: `[1,1,1]` and `[1,2]`)

> Remember: `coins[0] = 1` and `coins[1] = 2`
> 
> The rule: when we pick a coin at index `i`, the next call can only use coins from index `i` onwards. This prevents going backwards and creating duplicates.

---

### 🟢 CALL 1: `noOfUniqueCombinations(3, 0)`

- **Remaining amount:** 3
- **startCoin = 0**, so we are **allowed to use:** coin `1` (index 0) and coin `2` (index 1)
- The loop runs for `i = 0` and `i = 1`. Let's try each:

---

#### 👉 Loop iteration i = 0: We pick coin `1`

- Subtract coin value: `3 - 1 = 2`
- We pass `i = 0` as the next startCoin (so the next call can still use coin `1` again)

### 🟢 CALL 2: `noOfUniqueCombinations(2, 0)`

- **Remaining amount:** 2
- **Coins picked so far:** `[1]`
- **startCoin = 0**, so we are **allowed to use:** coin `1` (index 0) and coin `2` (index 1)

---

#### 👉 Loop iteration i = 0: We pick coin `1` again

- Subtract: `2 - 1 = 1`

### 🟢 CALL 3: `noOfUniqueCombinations(1, 0)`

- **Remaining amount:** 1
- **Coins picked so far:** `[1, 1]`
- **startCoin = 0**, so we are **allowed to use:** coin `1` (index 0) and coin `2` (index 1)

---

#### 👉 Loop iteration i = 0: We pick coin `1` again

- Subtract: `1 - 1 = 0`

### 🟢 CALL 4: `noOfUniqueCombinations(0, 0)`

- **Remaining amount:** 0 ✅
- **rem === 0, so we found a valid combination!**
- **Combination found: `[1, 1, 1]`** → return **1**

---

#### ⬅️ Back to CALL 3 (rem=1, coins so far: `[1, 1]`)

We got 1 from i=0. Now the loop continues:

#### 👉 Loop iteration i = 1: We pick coin `2`

- Subtract: `1 - 2 = -1`

### 🟢 CALL 5: `noOfUniqueCombinations(-1, 1)`

- **Remaining amount:** -1 ❌
- **rem < 0, we overshot!** (1+1+2 = 4 > 3)
- → return **0**

---

#### ⬅️ Back to CALL 3 (rem=1, coins so far: `[1, 1]`)

- Result from i=0: **1**
- Result from i=1: **0**
- **Total for CALL 3 = 1 + 0 = 1** → return **1**

---

#### ⬅️ Back to CALL 2 (rem=2, coins so far: `[1]`)

We got 1 from i=0. Now the loop continues:

#### 👉 Loop iteration i = 1: We pick coin `2`

- Subtract: `2 - 2 = 0`

### 🟢 CALL 6: `noOfUniqueCombinations(0, 1)`

- **Remaining amount:** 0 ✅
- **rem === 0, so we found a valid combination!**
- **Combination found: `[1, 2]`** → return **1**

---

#### ⬅️ Back to CALL 2 (rem=2, coins so far: `[1]`)

- Result from i=0: **1** (that was the `[1,1,1]` path)
- Result from i=1: **1** (that was the `[1,2]` path)
- **Total for CALL 2 = 1 + 1 = 2** → return **2**

---

#### ⬅️ Back to CALL 1 (rem=3, coins so far: `[]`)

We got 2 from i=0. Now the loop continues:

#### 👉 Loop iteration i = 1: We pick coin `2` first

- Subtract: `3 - 2 = 1`
- We pass `i = 1` as the next startCoin

### 🟢 CALL 7: `noOfUniqueCombinations(1, 1)`

- **Remaining amount:** 1
- **Coins picked so far:** `[2]`
- **⭐ startCoin = 1**, so we are **allowed to use: ONLY coin `2` (index 1)**
- **We CANNOT go back to coin `1` (index 0)!** ← This is how we prevent `[2, 1]`

---

#### 👉 Loop iteration i = 1: We pick coin `2`

- Subtract: `1 - 2 = -1`

### 🟢 CALL 8: `noOfUniqueCombinations(-1, 1)`

- **Remaining amount:** -1 ❌
- **rem < 0, we overshot!** (2+2 = 4 > 3)
- → return **0**

---

#### ⬅️ Back to CALL 7 (rem=1, coins so far: `[2]`)

- The only option (coin `2`) didn't work
- **No way to make amount 1 using only coin `2`**
- **Total for CALL 7 = 0** → return **0**

> **💡 This is the key moment!** In the naive approach, CALL 7 would have also tried coin `1` (making `[2, 1]`). But because `startCoin = 1`, we **skipped coin `1` entirely**. That's why `[2, 1]` is never counted!

---

#### ⬅️ Back to CALL 1 (rem=3, the very first call)

- Result from i=0 (picked coin `1` first): **2** (found `[1,1,1]` and `[1,2]`)
- Result from i=1 (picked coin `2` first): **0** (couldn't make 1 with only coin `2`)
- **Total = 2 + 0 = 2** ✅ **Correct answer!**

---

### Summary: All paths traced

| Path | Coins picked | Remaining | Result |
|------|-------------|-----------|--------|
| CALL 1 → 2 → 3 → **4** | [1, 1, 1] | 0 ✅ | Valid combination |
| CALL 1 → 2 → 3 → **5** | [1, 1, 2] | -1 ❌ | Overshot |
| CALL 1 → 2 → **6** | [1, 2] | 0 ✅ | Valid combination |
| CALL 1 → **7** → **8** | [2, 2] | -1 ❌ | Overshot |

**Only 2 valid combinations found: `[1,1,1]` and `[1,2]`** ✅

**Why `[2, 1]` was never generated:** When we picked coin `2` first (CALL 7), `startCoin` became `1`, which blocked coin `1` (index 0) from being tried. No going backwards = no duplicates!

---

---

## Optimized Approach: DP (Top-Down Memoization)

### Why is the brute force slow?

**Your first question might be: "I don't see any repeated calls in the amount=3 dry run. So where does DP help?"**

You're absolutely right! For `amount = 3, coins = [1, 2]`, there are **no meaningful repeated calls**. The example is too small. The repetition shows up with **larger inputs**.

Let's look at `amount = 5, coins = [1, 2, 5]` to see it happen:

#### Two different paths reach the SAME subproblem `f(1, 1)`

**Path A:** We pick `[1, 1]` first, then try coin `2`:
```
f(5,0) → pick coin 1 → f(4,0) → pick coin 1 → f(3,0) → pick coin 2 → f(1, 1)
                                                                         ↑
                                                   "need 1 more, can only use coin 2 and coin 5"
```

**Path B:** We pick `[2]` first, then try coin `2` again:
```
f(5,0) → pick coin 2 → f(3,1) → pick coin 2 → f(1, 1)
                                                  ↑
                                   same thing! "need 1 more, can only use coin 2 and coin 5"
```

Both paths arrive at `f(1, 1)` — meaning "I still need amount 1, and I can only use coins from index 1 onwards." **Without memoization, we compute this from scratch BOTH times. With memoization, we compute it once and reuse it.**

#### How the repetition grows with input size

| Input | Total calls (brute force) | Unique subproblems | Wasted (repeated) calls |
|-------|--------------------------|-------------------|------------------------|
| amount=3, coins=[1,2] | 8 | 7 | **1** (almost none!) |
| amount=5, coins=[1,2,5] | 24 | 16 | **8** |
| amount=10, coins=[1,2,5] | 80 | 31 | **49** (61% wasted!) |
| amount=20, coins=[1,2,5] | 344 | 61 | **283** (82% wasted!) |

As the amount grows, the **majority of calls are wasted repetitions**. Memoization eliminates all of them — each unique `(remAmount, startCoin)` pair is computed only once.

This is the classic **overlapping subproblems** pattern — the hallmark of Dynamic Programming.

### The fix: Remember (memoize) results

**Memoization = "If I've already computed the answer for `(remAmount, startCoin)`, just return the saved answer instead of recomputing it."**

### Why a 2D array? (Understanding the memo structure)

In our recursive function, every call has **two inputs** that decide the answer:
1. **`remAmount`** — how much amount is left (can be 0, 1, 2, ... up to `amount`)
2. **`startCoin`** — which coin index we start from (can be 0, 1, ... up to `n-1`)

So we need a **table with rows and columns** to store every possible combination:

For `amount = 3, coins = [1, 2]` (n = 2 coins):

```
memo = 2D array of size (amount + 1) × n = 4 × 2

                startCoin=0    startCoin=1
                (can use       (can use
                coin 1 & 2)    only coin 2)
              ┌──────────────┬──────────────┐
remAmount=0   │     -1       │     -1       │   ← we never store here (base case returns immediately)
              ├──────────────┼──────────────┤
remAmount=1   │     -1       │     -1       │   ← will store answer for "need 1, using coins from index _"
              ├──────────────┼──────────────┤
remAmount=2   │     -1       │     -1       │
              ├──────────────┼──────────────┤
remAmount=3   │     -1       │     -1       │
              └──────────────┴──────────────┘

-1 means "not computed yet"
```

**How to read it:** `memo[2][0]` means "how many ways to make amount 2, using coins from index 0 onwards?"

**How to write it:** After computing `noOfUniqueCombinations(2, 0) = 2`, we store `memo[2][0] = 2`

After the dry run, the filled table looks like:

```
                startCoin=0    startCoin=1
              ┌──────────────┬──────────────┐
remAmount=0   │     -1       │     -1       │   (base case, never stored)
              ├──────────────┼──────────────┤
remAmount=1   │      1       │      0       │   ← "need 1, all coins" = 1 way [1]
              ├──────────────┼──────────────┤     "need 1, only coin 2" = 0 ways
remAmount=2   │      2       │     -1       │   ← "need 2, all coins" = 2 ways [1,1] and [2]
              ├──────────────┼──────────────┤
remAmount=3   │      2       │     -1       │   ← "need 3, all coins" = 2 ways [1,1,1] and [1,2]
              └──────────────┴──────────────┘
```

**Why is this faster than a Map?**
- Map: creates a string `"2,0"` every time, then hashes it to find the value → **slow**
- Array: just goes to `memo[2][0]` directly by index → **instant**

### What changes from brute force?

Only **3 lines** are added to the brute force code:

```
// BEFORE the loop — check if we already know the answer
if (memo[remAmount][startCoin] !== -1) return memo[remAmount][startCoin];  // ← cache HIT, skip!

// ... same loop as before ...

// AFTER the loop — save the answer before returning
memo[remAmount][startCoin] = combinations;    // ← save for future use
```

### Algorithm (Top-Down DP)

```
Create a 2D array: memo of size (amount + 1) × n, filled with -1

function noOfUniqueCombinations(remAmount, startCoin):
    
    BASE CASES (same as brute force):
    1. if remAmount === 0  →  return 1
    2. if remAmount < 0    →  return 0
    
    MEMO CHECK (new!):
    3. if memo[remAmount][startCoin] !== -1  →  return it   // already computed, skip!
    
    RECURSIVE CASE (same as brute force):
    combinations = 0
    for i = startCoin to n-1:
        combinations += noOfUniqueCombinations(remAmount - coins[i], i)
    
    SAVE TO MEMO (new!):
    memo[remAmount][startCoin] = combinations
    
    return combinations
```

### Code

```javascript
var change = function (amount, coins) {
    let n = coins.length;
    // 2D array: memo[remAmount][startCoin], filled with -1 (meaning "not computed yet")
    let memo = Array.from({ length: amount + 1 }, () => new Array(n).fill(-1));

    const noOfUniqueCombinations = (remAmount, startCoin) => {
        if (remAmount === 0) return 1;
        if (remAmount < 0) return 0;

        // check if already computed
        if (memo[remAmount][startCoin] !== -1) return memo[remAmount][startCoin];

        let combinations = 0;
        for (let i = startCoin; i < n; i++) {
            combinations += noOfUniqueCombinations(remAmount - coins[i], i);
        }

        // save before returning
        memo[remAmount][startCoin] = combinations;
        return combinations;
    }

    return noOfUniqueCombinations(amount, 0);
};
```

---

## Dry Run (DP Top-Down): `amount = 3, coins = [1, 2]`

Expected answer: **2**

> Same example as the brute force dry run, but now we have a `memo` Map.
> Watch how the memo gets filled and used!

**Starting state:** `memo = {}` (empty)

---

### 🟢 CALL 1: `noOfUniqueCombinations(3, 0)`

- **Remaining amount:** 3
- **startCoin = 0**, allowed coins: coin `1` (index 0) and coin `2` (index 1)
- **Check memo for key `"3,0"`:** ❌ Not found (memo is empty)
- The loop runs for `i = 0` and `i = 1`. Let's try each:

---

#### 👉 Loop iteration i = 0: We pick coin `1`

- Subtract: `3 - 1 = 2`

### 🟢 CALL 2: `noOfUniqueCombinations(2, 0)`

- **Remaining amount:** 2
- **Coins picked so far:** `[1]`
- **startCoin = 0**, allowed coins: coin `1` and coin `2`
- **Check memo for key `"2,0"`:** ❌ Not found
- The loop runs for `i = 0` and `i = 1`:

---

#### 👉 Loop iteration i = 0: We pick coin `1`

- Subtract: `2 - 1 = 1`

### 🟢 CALL 3: `noOfUniqueCombinations(1, 0)`

- **Remaining amount:** 1
- **Coins picked so far:** `[1, 1]`
- **Check memo for key `"1,0"`:** ❌ Not found
- The loop runs for `i = 0` and `i = 1`:

---

#### 👉 Loop iteration i = 0: We pick coin `1`

- Subtract: `1 - 1 = 0`

### 🟢 CALL 4: `noOfUniqueCombinations(0, 0)`

- **Remaining amount:** 0 ✅
- **Base case! Found valid combination: `[1, 1, 1]`** → return **1**
- (Base cases are NOT stored in memo — we return immediately)

---

#### ⬅️ Back to CALL 3 (rem=1, coins so far: `[1, 1]`)

Got 1 from i=0. Loop continues:

#### 👉 Loop iteration i = 1: We pick coin `2`

- Subtract: `1 - 2 = -1`

### 🟢 CALL 5: `noOfUniqueCombinations(-1, 1)`

- **Remaining amount:** -1 ❌
- **Base case! Overshot** → return **0**

---

#### ⬅️ Back to CALL 3 (rem=1, coins so far: `[1, 1]`)

- Result from i=0: **1**
- Result from i=1: **0**
- **Total = 1 + 0 = 1**
- 💾 **Save to memo:** `memo.set("1,0", 1)`
- **memo = { "1,0" → 1 }**
- → return **1**

---

#### ⬅️ Back to CALL 2 (rem=2, coins so far: `[1]`)

Got 1 from i=0. Loop continues:

#### 👉 Loop iteration i = 1: We pick coin `2`

- Subtract: `2 - 2 = 0`

### 🟢 CALL 6: `noOfUniqueCombinations(0, 1)`

- **Remaining amount:** 0 ✅
- **Base case! Found valid combination: `[1, 2]`** → return **1**

---

#### ⬅️ Back to CALL 2 (rem=2, coins so far: `[1]`)

- Result from i=0: **1** (the `[1,1,1]` path)
- Result from i=1: **1** (the `[1,2]` path)
- **Total = 1 + 1 = 2**
- 💾 **Save to memo:** `memo.set("2,0", 2)`
- **memo = { "1,0" → 1, "2,0" → 2 }**
- → return **2**

---

#### ⬅️ Back to CALL 1 (rem=3, the first call)

Got 2 from i=0. Loop continues:

#### 👉 Loop iteration i = 1: We pick coin `2` first

- Subtract: `3 - 2 = 1`

### 🟢 CALL 7: `noOfUniqueCombinations(1, 1)`

- **Remaining amount:** 1
- **Coins picked so far:** `[2]`
- **startCoin = 1**, allowed coins: ONLY coin `2`
- **Check memo for key `"1,1"`:** ❌ Not found (we have `"1,0"` but NOT `"1,1"` — different startCoin!)

> **💡 Important:** `"1,0"` and `"1,1"` are **different keys** because they mean different things:
> - `"1,0"` = "need 1 more, can use coins `1` and `2`" → answer is 1
> - `"1,1"` = "need 1 more, can use ONLY coin `2`" → answer will be different!

---

#### 👉 Loop iteration i = 1: We pick coin `2`

- Subtract: `1 - 2 = -1`

### 🟢 CALL 8: `noOfUniqueCombinations(-1, 1)`

- **Remaining amount:** -1 ❌
- **Base case! Overshot** → return **0**

---

#### ⬅️ Back to CALL 7 (rem=1, coins so far: `[2]`)

- Only option (coin `2`) gave **0**
- **Total = 0**
- 💾 **Save to memo:** `memo.set("1,1", 0)`
- **memo = { "1,0" → 1, "2,0" → 2, "1,1" → 0 }**
- → return **0**

---

#### ⬅️ Back to CALL 1 (rem=3, the first call)

- Result from i=0 (picked coin `1` first): **2**
- Result from i=1 (picked coin `2` first): **0**
- **Total = 2 + 0 = 2**
- 💾 **Save to memo:** `memo.set("3,0", 2)`
- **Final memo = { "1,0" → 1, "2,0" → 2, "1,1" → 0, "3,0" → 2 }**
- → return **2** ✅ **Correct!**

---

### Memo state after dry run

| Key | Meaning | Value |
|-----|---------|-------|
| `"1,0"` | Need 1 more, can use coin `1` and coin `2` | 1 (just `[1]`) |
| `"2,0"` | Need 2 more, can use coin `1` and coin `2` | 2 (`[1,1]` and `[2]`) |
| `"1,1"` | Need 1 more, can use ONLY coin `2` | 0 (impossible) |
| `"3,0"` | Need 3 more, can use coin `1` and coin `2` | 2 (`[1,1,1]` and `[1,2]`) |

### Where does memoization actually save time?

In this small example (`amount = 3`), there were **no cache hits** — every key was new. The benefit shows with **larger inputs**:

For `amount = 5, coins = [1, 2, 5]`:
- Without memo: **many repeated calls** like `(2, 0)` and `(1, 0)` computed multiple times
- With memo: each `(remAmount, startCoin)` pair is computed **only once**, then reused

| Approach | Time Complexity | Space |
|----------|----------------|-------|
| Brute Force | O(n^amount) — exponential | O(amount) call stack |
| Top-Down DP | O(amount × n) | O(amount × n) for memo + call stack |

The memo reduces exponential time to **polynomial time** — a massive speedup for large inputs!

---

## Bottom-Up DP (Tabulation) — The Most Optimized Solution

### From Top-Down to Bottom-Up: What Changes?

In **top-down**, we start with the big problem and break it into smaller ones (recursion going downward).

In **bottom-up**, we flip the direction — we start by solving the **smallest subproblems first** and build up to the answer. No recursion, no call stack, just loops and an array.

| | Top-Down (Memoization) | Bottom-Up (Tabulation) |
|---|---|---|
| **Direction** | Big → Small (recursive) | Small → Big (iterative) |
| **Data structure** | 2D memo array `[amount+1][n]` | 1D dp array `[amount+1]` |
| **Recursion?** | Yes (can cause stack overflow) | No (just loops) |
| **Space** | O(amount × n) | O(amount) ← much less! |

### The 1D DP Array

In the bottom-up approach, we use a **single 1D array**:

```
dp[i] = number of ways to make amount i using the coins we've considered so far
```

- **Size:** `amount + 1` (indices 0 to amount)
- **Base case:** `dp[0] = 1` (there's exactly 1 way to make amount 0 — use no coins at all)
- **Everything else:** `dp[1], dp[2], ..., dp[amount]` starts at `0`

### The Core Logic: Why `dp[i] += dp[i - coin]`?

This is the heart of the solution. Let's understand it with a simple example:

> If I'm trying to make amount **5** and I decide to use a coin of value **2**:
> - After using that coin, I still need to make **5 - 2 = 3**
> - The number of ways to make **3** is already stored in `dp[3]`
> - So using coin **2** adds `dp[3]` more ways to make amount **5**

That's why: **`dp[i] += dp[i - coin]`** means:

> "The number of ways to make amount `i` **increases by** the number of ways to make `i - coin`"
> (because for each of those ways, we can just add one more coin of value `coin` to reach `i`)

---

### ⭐ THE MOST IMPORTANT PART: Why Does Loop Order Matter?

This is the **#1 thing** that trips people up. The code has two loops, and **the order determines whether you count combinations or permutations**:

```
✅ CORRECT (counts COMBINATIONS):        ❌ WRONG (counts PERMUTATIONS):

for coin in coins:           ← outer     for i in range(1, amount+1):    ← outer
    for i in range(coin, amount+1):          for coin in coins:          ← inner
        dp[i] += dp[i-coin]                      dp[i] += dp[i-coin]
```

**Why does putting `coin` in the outer loop give combinations?**

When `coin` is the outer loop, we **process one coin type completely before moving to the next**. This means:

1. First, we figure out all ways using **only coin 1**
2. Then, we add ways using **coin 1 AND coin 2**
3. Then, we add ways using **coin 1, coin 2, AND coin 5**
4. ...and so on

Since we process coins in order and never "go back" to earlier coins, we naturally avoid counting `[1, 2]` and `[2, 1]` as different — just like the `startCoin` trick in the recursive approach!

**Why does putting `amount` in the outer loop give permutations?**

When `amount` is the outer loop, for each amount we try **all coins**. So for amount 3:
- We try coin 1 first → path `[1, 2]` ✅
- We also try coin 2 first → path `[2, 1]` ✅ ← **duplicate!**

Both get counted because we're not restricting which coins can come after which.

> [!IMPORTANT]
> **Remember this rule:** In Coin Change 2, **coins go in the OUTER loop** to count combinations. If you swap the loops, you'll count permutations and get the wrong answer.

---

### Algorithm (Bottom-Up)

```
1. Create array dp of size (amount + 1), initialized to all 0
2. Set dp[0] = 1  (base case: 1 way to make amount 0)

3. For each coin in coins:                           ← OUTER loop: one coin type at a time
     For each amount i from coin to amount:           ← INNER loop: build up amounts
         dp[i] = dp[i] + dp[i - coin]

4. Return dp[amount]
```

---

### Code — Bottom-Up (Python)

```python
def change(amount, coins):
    dp = [0] * (amount + 1)
    dp[0] = 1  # There is 1 way to make amount 0: use no coins

    for coin in coins:                      # Pick one coin type at a time
        for i in range(coin, amount + 1):   # For each amount from coin value up to target
            dp[i] += dp[i - coin]           # Add the ways we can make (i - coin) to dp[i]

    return dp[amount]
```

### Code — Bottom-Up (JavaScript)

```javascript
var change = function(amount, coins) {
    const dp = new Array(amount + 1).fill(0);
    dp[0] = 1;  // 1 way to make amount 0

    for (const coin of coins) {                     // Outer: one coin type at a time
        for (let i = coin; i <= amount; i++) {       // Inner: build up amounts
            dp[i] += dp[i - coin];
        }
    }

    return dp[amount];
};
```

---

## Dry Run (Bottom-Up): `amount = 3, coins = [1, 2]`

Expected answer: **2** (combinations: `[1,1,1]` and `[1,2]`)

> [!TIP]
> **How to read this dry run:** We process **one coin at a time** (outer loop). For each coin, we go through amounts from left to right and update the dp array. Watch how the array fills up step by step.

### Starting State

```
dp = [1, 0, 0, 0]
      ↑
      dp[0] = 1 (base case: 1 way to make amount 0)

Index:  0   1   2   3
Means: "ways to make amount 0, 1, 2, 3"
```

---

### 🪙 Outer Loop — Processing coin = 1

We ask: "For each amount, how many NEW ways can we make it by adding coin 1?"

The inner loop runs from `i = 1` (coin value) to `i = 3` (amount).

---

**Step 1: i = 1** → Can we use coin `1` to make amount `1`?

```
dp[1] += dp[1 - 1] = dp[0] = 1

Meaning: To make amount 1, use one coin-1 → we need to make (1-1)=0 remaining.
         dp[0] = 1 (yes, there's 1 way to make 0). So dp[1] becomes 0 + 1 = 1.
         
         Way found: [1]
```

```
dp = [1, 1, 0, 0]
         ↑ updated
```

---

**Step 2: i = 2** → Can we use coin `1` to make amount `2`?

```
dp[2] += dp[2 - 1] = dp[1] = 1

Meaning: To make amount 2, use one coin-1 → we need to make (2-1)=1 remaining.
         dp[1] = 1 (yes, 1 way to make 1). So dp[2] becomes 0 + 1 = 1.

         Way found: [1, 1]
```

```
dp = [1, 1, 1, 0]
            ↑ updated
```

---

**Step 3: i = 3** → Can we use coin `1` to make amount `3`?

```
dp[3] += dp[3 - 1] = dp[2] = 1

Meaning: To make amount 3, use one coin-1 → we need to make (3-1)=2 remaining.
         dp[2] = 1 (yes, 1 way to make 2). So dp[3] becomes 0 + 1 = 1.

         Way found: [1, 1, 1]
```

```
dp = [1, 1, 1, 1]
               ↑ updated
```

---

### After processing coin 1:

```
dp = [1, 1, 1, 1]
```

| dp index | Value | Meaning |
|---|---|---|
| dp[0] | 1 | 1 way to make 0: `[]` |
| dp[1] | 1 | 1 way to make 1 using only coin 1: `[1]` |
| dp[2] | 1 | 1 way to make 2 using only coin 1: `[1,1]` |
| dp[3] | 1 | 1 way to make 3 using only coin 1: `[1,1,1]` |

> At this point, we've only considered coin `1`. So the only way to make any amount is by using all 1s.

---

### 🪙 Outer Loop — Processing coin = 2

Now we ask: "For each amount, how many NEW ways can we make it by **also** using coin 2?"

The inner loop runs from `i = 2` (coin value) to `i = 3` (amount).

> Notice: `i` starts at `2` (the coin value), not `1`. Because you can't use a coin of value 2 to make amount 1!

---

**Step 4: i = 2** → Can we use coin `2` to make amount `2`?

```
dp[2] += dp[2 - 2] = dp[0] = 1

Meaning: To make amount 2, use one coin-2 → we need to make (2-2)=0 remaining.
         dp[0] = 1 (yes, 1 way to make 0). So dp[2] becomes 1 + 1 = 2.

         New way found: [2]  (added to existing way [1,1])
```

```
dp = [1, 1, 2, 1]
            ↑ updated (was 1, now 2)
```

---

**Step 5: i = 3** → Can we use coin `2` to make amount `3`?

```
dp[3] += dp[3 - 2] = dp[1] = 1

Meaning: To make amount 3, use one coin-2 → we need to make (3-2)=1 remaining.
         dp[1] = 1 (yes, 1 way to make 1). So dp[3] becomes 1 + 1 = 2.

         New way found: [1, 2]  (added to existing way [1,1,1])
```

```
dp = [1, 1, 2, 2]
               ↑ updated (was 1, now 2)
```

---

### After processing coin 2:

```
dp = [1, 1, 2, 2]
```

| dp index | Value | All combinations |
|---|---|---|
| dp[0] | 1 | `[]` |
| dp[1] | 1 | `[1]` |
| dp[2] | 2 | `[1,1]`, `[2]` |
| dp[3] | 2 | `[1,1,1]`, `[1,2]` |

---

### No more coins to process. Loop finished!

### **Final Answer: `dp[3] = 2`** ✅

---

### Complete Step-by-Step Summary

| Step | Coin | i (amount) | Operation | dp array after |
|---|---|---|---|---|
| Start | — | — | dp[0] = 1 | `[1, 0, 0, 0]` |
| 1 | 1 | 1 | dp[1] += dp[0] = 1 | `[1, 1, 0, 0]` |
| 2 | 1 | 2 | dp[2] += dp[1] = 1 | `[1, 1, 1, 0]` |
| 3 | 1 | 3 | dp[3] += dp[2] = 1 | `[1, 1, 1, 1]` |
| 4 | 2 | 2 | dp[2] += dp[0] = 1 | `[1, 1, 2, 1]` |
| 5 | 2 | 3 | dp[3] += dp[1] = 1 | `[1, 1, 2, 2]` |

---

## Dry Run (Bottom-Up): `amount = 5, coins = [1, 2, 5]`

Expected answer: **4** (combinations: `[1,1,1,1,1]`, `[1,1,1,2]`, `[1,2,2]`, `[5]`)

### Starting State

```
dp = [1, 0, 0, 0, 0, 0]
      ↑
      base case
```

---

### 🪙 Processing coin = 1

| i | Operation | dp after |
|---|---|---|
| 1 | dp[1] += dp[0] = 1 | `[1, 1, 0, 0, 0, 0]` |
| 2 | dp[2] += dp[1] = 1 | `[1, 1, 1, 0, 0, 0]` |
| 3 | dp[3] += dp[2] = 1 | `[1, 1, 1, 1, 0, 0]` |
| 4 | dp[4] += dp[3] = 1 | `[1, 1, 1, 1, 1, 0]` |
| 5 | dp[5] += dp[4] = 1 | `[1, 1, 1, 1, 1, 1]` |

After coin 1: everything is `1` (only way is using all 1s)

---

### 🪙 Processing coin = 2

| i | Operation | dp after |
|---|---|---|
| 2 | dp[2] += dp[0] = 1 → dp[2] = 2 | `[1, 1, 2, 1, 1, 1]` |
| 3 | dp[3] += dp[1] = 1 → dp[3] = 2 | `[1, 1, 2, 2, 1, 1]` |
| 4 | dp[4] += dp[2] = 2 → dp[4] = 3 | `[1, 1, 2, 2, 3, 1]` |
| 5 | dp[5] += dp[3] = 2 → dp[5] = 3 | `[1, 1, 2, 2, 3, 3]` |

After coin 2: now includes ways using coins 1 and 2

---

### 🪙 Processing coin = 5

| i | Operation | dp after |
|---|---|---|
| 5 | dp[5] += dp[0] = 1 → dp[5] = 4 | `[1, 1, 2, 2, 3, 4]` |

After coin 5: added the way `[5]`

---

### **Final Answer: `dp[5] = 4`** ✅

| dp index | Value | All combinations |
|---|---|---|
| dp[0] | 1 | `[]` |
| dp[1] | 1 | `[1]` |
| dp[2] | 2 | `[1,1]`, `[2]` |
| dp[3] | 2 | `[1,1,1]`, `[1,2]` |
| dp[4] | 3 | `[1,1,1,1]`, `[1,1,2]`, `[2,2]` |
| dp[5] | 4 | `[1,1,1,1,1]`, `[1,1,1,2]`, `[1,2,2]`, `[5]` |

---

## ❌ What Happens If You Swap the Loops? (Common Mistake)

Let's see why putting `amount` as the outer loop gives **wrong** results:

```python
# ❌ WRONG — counts permutations
for i in range(1, amount + 1):      # outer: amount
    for coin in coins:               # inner: coins
        if i - coin >= 0:
            dp[i] += dp[i - coin]
```

### Dry run with wrong loop order: `amount = 3, coins = [1, 2]`

```
dp = [1, 0, 0, 0]

i=1: try coin 1 → dp[1] += dp[0] = 1    →  dp = [1, 1, 0, 0]
     try coin 2 → 1-2 < 0, skip

i=2: try coin 1 → dp[2] += dp[1] = 1    →  dp = [1, 1, 1, 0]
     try coin 2 → dp[2] += dp[0] = 1    →  dp = [1, 1, 2, 0]

i=3: try coin 1 → dp[3] += dp[2] = 2    →  dp = [1, 1, 2, 2]
     try coin 2 → dp[3] += dp[1] = 1    →  dp = [1, 1, 2, 3]  ← WRONG! Should be 2
```

**Result: 3** ❌ (counted `[1,1,1]`, `[1,2]`, AND `[2,1]` separately)

The extra count comes from `[2, 1]` being treated as different from `[1, 2]`.

---

## Complexity Comparison — All Approaches

| Approach | Time Complexity | Space Complexity |
|---|---|---|
| Brute Force (recursion) | O(n^amount) — exponential | O(amount) call stack |
| Top-Down DP (memo) | O(amount × n) | O(amount × n) for memo + call stack |
| **Bottom-Up DP (tabulation)** | **O(amount × n)** | **O(amount)** ← best space! |

> Where `n` = number of coin types.

The bottom-up approach has the **same time complexity** as top-down but uses **less space** (1D array instead of 2D memo + no recursion stack).

---

### Video explanation:

    https://namastedev.com/learn/namaste-dsa/coin-change-ii