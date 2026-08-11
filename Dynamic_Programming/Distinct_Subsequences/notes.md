### [Distinct Subsequences: LeetCode 115](https://leetcode.com/problems/distinct-subsequences/description/)

---

## Understanding the Problem

Given two strings `s` and `t`, return the **number of distinct subsequences** of `s` which equals `t`.

**What is a subsequence?**
A subsequence is formed by deleting some (or no) characters from a string **without changing the order** of the remaining characters.

**What does "distinct subsequences" mean?**
We need to count **how many different ways** we can delete characters from `s` to get `t`. Each different set of deletions that produces `t` counts as one distinct subsequence.

### Examples from LeetCode

**Example 1:** `s = "rabbbit"`, `t = "rabbit"`
- **Output: 3**
- There are 3 `b`'s in "ra**bbb**it". We need exactly 2 `b`'s for "rabbit". We can pick any 2 out of 3:

```
s = "r a b b b i t"
     0 1 2 3 4 5 6

Way 1: r(0) a(1) b(2) b(3) i(5) t(6) → "rabbit"  (skip b at index 4)
Way 2: r(0) a(1) b(2) b(4) i(5) t(6) → "rabbit"  (skip b at index 3)
Way 3: r(0) a(1) b(3) b(4) i(5) t(6) → "rabbit"  (skip b at index 2)
```

**Example 2:** `s = "babgbag"`, `t = "bag"`
- **Output: 5**

```
s = "b a b g b a g"
     0 1 2 3 4 5 6

Way 1: b(0) a(1) g(3)  → "bag"
Way 2: b(0) a(1) g(6)  → "bag"
Way 3: b(0) a(5) g(6)  → "bag"
Way 4: b(2) a(5) g(6)  → "bag"
Way 5: b(4) a(5) g(6)  → "bag"
```

---

## Building the Intuition

### Step 1: What are we really counting?

Let's use `s = "babgbag"`, `t = "bag"`.

We want: how many ways can we **pick characters from s (in order)** to spell out t?

Think of each character in `s` as having a checkbox: ☑ keep it or ☐ delete it. We need to find all checkbox combinations where the kept characters spell `t`.

### Step 2: Think about it one character at a time — from the END

Let's compare characters from the **end** of both strings using pointers `i` (for s) and `j` (for t).

**Why from the end?** Same reason as Edit Distance — working from the end means each decision cleanly reduces the problem to a **prefix** of the strings (`s[0..i-1]`, `t[0..j-1]`), which is exactly what recursion needs.

---

#### 🟢 Case 1: Characters MATCH — `s[i] == t[j]`

```
s = "babgba g"       t = "ba g"
            ↑                ↑
         i=6, 'g'         j=2, 'g'

'g' == 'g'  →  MATCH!
```

When they match, we have **two choices**:

**Choice A — USE this match:** Pair s[6] with t[2]. Both are "done". Now count ways to form `t[0..1]` = "ba" from `s[0..5]` = "babgba".

```
→ solve(5, 1)   "how many ways to form 'ba' from 'babgba'?"
```

**Choice B — SKIP s[i]:** Even though s[6]='g' matches t[2]='g', we **choose NOT to use it**. Why would we ever skip a perfectly good match? Because there might be **other copies of 'g' earlier in s** that could also be used, and those would give us **different subsequences**.

Let's see what happens if we skip s[6]='g':

```
s = "b a b g b a g"       t = "b a g"
     0 1 2 3 4 5  ✗            0 1 2
                  6(skipped)

We crossed out s[6]. Now the question becomes:
"How many ways to form the FULL t = 'bag' from the SHORTER s[0..5] = 'babgba'?"

                       s = "b a b g b a"    t = "b a g"
                            0 1 2 3 4 5          0 1 2

Notice: t is still 'bag' (ALL 3 characters) — because we didn't use s[6] for anything.
        s shrinks to 'babgba' — we just removed the last character.

Can we still form 'bag' from 'babgba'?  YES! → b(0) a(1) g(3) is one way.
This is the subsequence b(0) a(1) g(3) — which does NOT use s[6] at all.
```

**Key insight:** Skipping keeps `j` the same (we still need to match t[2]='g'), but moves `i` left (try the rest of s without s[6]).

```
→ solve(5, 2)   "how many ways to form 'bag' from 'babgba'?"
```

**Why is skipping important?** If we ONLY took Choice A (use the match), we'd miss subsequences that pair t[2]='g' with an **earlier** 'g'. For example, the subsequence `b(0) a(1) g(3)` uses g at index **3**, not index 6. We'd never find it if we always forced s[6] to match t[2].

```
Choice A finds: subsequences that END with g(6)  →  b(0)a(1)g(6), b(0)a(5)g(6), b(2)a(5)g(6), b(4)a(5)g(6)
Choice B finds: subsequences that DON'T use g(6) →  b(0)a(1)g(3)

Together: all 5 ways ✅
Without Choice B: we'd miss b(0)a(1)g(3) and wrongly answer 4 ❌
```

**Total = solve(5, 1) + solve(5, 2)**

> **Why ADD (+) and not MAX?** Because we're **counting** all possible ways, not finding the best way. Choice A and Choice B produce **different, independent sets of subsequences**. The total count is the sum.

---

#### 🔴 Case 2: Characters DON'T match — `s[i] != t[j]`

```
s = "babgb a g"       t = "ba g"
          ↑                   ↑
       i=5, 'a'            j=2, 'g'

'a' != 'g'  →  NO MATCH!
```

We **cannot** use s[5]='a' to match t[2]='g'. The only option is to **skip s[i]**.

```
→ solve(4, 2)   "skip 'a', try the rest of s"
```

---

### Step 3: Base Cases — When do we stop?

#### Base Case 1: `j < 0` — t is fully matched!

All characters of `t` have been matched. We've found **one valid subsequence**! Return **1**.

```
Example: solve(3, -1)
t = ""    (all characters matched)
s = "babg" (some characters left — that's fine, we just don't use them)

→ return 1  ("I found one way!")
```

#### Base Case 2: `i < 0` — s is exhausted, but t is NOT fully matched

We've used up all characters in `s`, but `t` still has unmatched characters. **Impossible** to form t! Return **0**.

```
Example: solve(-1, 1)
s = ""     (nothing left)
t = "ba"   (still need 'b' and 'a')

→ return 0  ("No way to form t from an empty s")
```

> **Important:** Check `j < 0` BEFORE `i < 0`. When both are -1, we want to return **1** (successfully matched everything), not 0!

---

### Step 4: The Complete Recurrence

```
solve(i, j) =
  if j < 0:           return 1                               (t fully matched!)
  if i < 0:           return 0                               (s exhausted, t not done)
  if s[i] == t[j]:    solve(i-1, j-1) + solve(i-1, j)       (use it + skip it)
  else:               solve(i-1, j)                          (can only skip s[i])
```

| Situation | What happens | Recursive call | Why |
|-----------|-------------|----------------|-----|
| **Match** | Use it OR skip it | `solve(i-1,j-1) + solve(i-1,j)` | Both choices produce valid subsequences — ADD them |
| **No match** | Skip s[i] | `solve(i-1,j)` | Can't use s[i], move on |
| **t done** | Found a way! | return 1 | All of t is matched |
| **s done** | Impossible | return 0 | No characters left to match |

---

## Brute Force (Recursion)

### Algorithm

```
function solve(i, j):
    if j < 0:  return 1       // t fully matched — found one way
    if i < 0:  return 0       // s exhausted — no way possible

    if s[i] == t[j]:
        return solve(i-1, j-1) + solve(i-1, j)    // use match + skip match
    else:
        return solve(i-1, j)                       // skip s[i]

Start: solve(s.length - 1, t.length - 1)
```

### Code (JavaScript)

```javascript
var numDistinct = function(s, t) {
    const solve = (i, j) => {
        if (j < 0) return 1;
        if (i < 0) return 0;

        if (s[i] === t[j]) {
            return solve(i - 1, j - 1) + solve(i - 1, j);
        } else {
            return solve(i - 1, j);
        }
    };

    return solve(s.length - 1, t.length - 1);
};
```

### Code Explanation (line by line)

| Line | Explanation |
|------|-------------|
| `const solve = (i, j) => {` | `i` = current index in `s`, `j` = current index in `t`. We start from the end. |
| `if (j < 0) return 1;` | All of `t` is matched — we found one valid subsequence. Return 1. |
| `if (i < 0) return 0;` | `s` is exhausted but `t` still has unmatched chars — impossible. Return 0. |
| `if (s[i] === t[j])` | Characters match — we have two choices. |
| `return solve(i-1, j-1) + solve(i-1, j);` | **Use this match** (both move left) **+** **Skip s[i]** (only i moves left). We ADD because we're counting all ways. |
| `return solve(i-1, j);` | Characters don't match — only option is skip s[i]. |
| `return solve(s.length-1, t.length-1);` | Start recursion from the last character of both strings. |

---

## Dry Run (Brute Force): `s = "babgbag"`, `t = "bag"`

Expected answer: **5**

> `s = "babgbag"` → indices: b=0, a=1, b=2, g=3, b=4, a=5, g=6
> `t = "bag"` → indices: b=0, a=1, g=2

```
solve(6, 2): s[6]='g' == t[2]='g' ✅ MATCH
│            → solve(5, 1) + solve(5, 2)
│
├─── USE MATCH: solve(5, 1)
│    s[5]='a' == t[1]='a' ✅ MATCH → solve(4, 0) + solve(4, 1)
│    │
│    ├─── USE MATCH: solve(4, 0)
│    │    s[4]='b' == t[0]='b' ✅ MATCH → solve(3, -1) + solve(3, 0)
│    │    │
│    │    ├─── USE MATCH: solve(3, -1)
│    │    │    j < 0 → return 1 ✅ (found one way!)
│    │    │
│    │    └─── SKIP: solve(3, 0)
│    │         s[3]='g' ≠ t[0]='b' ❌ → solve(2, 0)
│    │         │
│    │         └─── solve(2, 0)
│    │              s[2]='b' == t[0]='b' ✅ → solve(1, -1) + solve(1, 0)
│    │              │
│    │              ├─── solve(1, -1): j < 0 → return 1 ✅
│    │              │
│    │              └─── solve(1, 0)
│    │                   s[1]='a' ≠ t[0]='b' ❌ → solve(0, 0)
│    │                   │
│    │                   └─── solve(0, 0)
│    │                        s[0]='b' == t[0]='b' ✅ → solve(-1, -1) + solve(-1, 0)
│    │                        ├─── solve(-1, -1): j < 0 → return 1 ✅
│    │                        └─── solve(-1, 0): i < 0 → return 0
│    │                        solve(0, 0) = 1 + 0 = 1
│    │                   solve(1, 0) = 1
│    │              solve(2, 0) = 1 + 1 = 2
│    │         solve(3, 0) = 2
│    │    solve(4, 0) = 1 + 2 = 3
│    │
│    └─── SKIP: solve(4, 1)
│         s[4]='b' ≠ t[1]='a' ❌ → solve(3, 1)
│         │
│         └─── solve(3, 1)
│              s[3]='g' ≠ t[1]='a' ❌ → solve(2, 1)
│              │
│              └─── solve(2, 1)
│                   s[2]='b' ≠ t[1]='a' ❌ → solve(1, 1)
│                   │
│                   └─── solve(1, 1)
│                        s[1]='a' == t[1]='a' ✅ → solve(0, 0) + solve(0, 1)
│                        ├─── solve(0, 0) = 1  (already computed above)
│                        └─── solve(0, 1)
│                             s[0]='b' ≠ t[1]='a' ❌ → solve(-1, 1)
│                             solve(-1, 1): i < 0 → return 0
│                             solve(0, 1) = 0
│                        solve(1, 1) = 1 + 0 = 1
│                   solve(2, 1) = 1
│              solve(3, 1) = 1
│         solve(4, 1) = 1
│
│    solve(5, 1) = 3 + 1 = 4
│
└─── SKIP: solve(5, 2)
     s[5]='a' ≠ t[2]='g' ❌ → solve(4, 2)
     │
     └─── solve(4, 2)
          s[4]='b' ≠ t[2]='g' ❌ → solve(3, 2)
          │
          └─── solve(3, 2)
               s[3]='g' == t[2]='g' ✅ → solve(2, 1) + solve(2, 2)
               │
               ├─── solve(2, 1) = 1  (already computed above)
               │
               └─── solve(2, 2)
                    s[2]='b' ≠ t[2]='g' ❌ → solve(1, 2)
                    │
                    └─── solve(1, 2)
                         s[1]='a' ≠ t[2]='g' ❌ → solve(0, 2)
                         │
                         └─── solve(0, 2)
                              s[0]='b' ≠ t[2]='g' ❌ → solve(-1, 2)
                              solve(-1, 2): i < 0 → return 0
                              solve(0, 2) = 0
                         solve(1, 2) = 0
                    solve(2, 2) = 0
               solve(3, 2) = 1 + 0 = 1
          solve(4, 2) = 1
     solve(5, 2) = 1

solve(6, 2) = solve(5, 1) + solve(5, 2) = 4 + 1 = 5 ✅
```

### Building the answer — where do the 5 ways come from?

```
solve(6, 2) = 5
├── solve(5, 1) = 4      ← "USE g at index 6, now form 'ba' from 'babgba'"
│   ├── solve(4, 0) = 3  ← "USE a at index 5, now form 'b' from 'babgb'"
│   │   Found 3 ways:  b(0), b(2), b(4)  → gives b(0)a(5)g(6), b(2)a(5)g(6), b(4)a(5)g(6)
│   └── solve(4, 1) = 1  ← "SKIP a at index 5, form 'ba' from 'babgb'"
│       Found 1 way:   b(0)a(1)  → gives b(0)a(1)g(6)
└── solve(5, 2) = 1      ← "SKIP g at index 6, form 'bag' from 'babgba'"
    Found 1 way:  b(0)a(1)g(3)  → gives b(0)a(1)g(3)
```

All 5 ways: `b(0)a(1)g(3)`, `b(0)a(1)g(6)`, `b(0)a(5)g(6)`, `b(2)a(5)g(6)`, `b(4)a(5)g(6)` ✅

---

## Dry Run (Brute Force): `s = "rabbbit"`, `t = "rabbit"`

Expected answer: **3**

> `s = "rabbbit"` → indices: r=0, a=1, b=2, b=3, b=4, i=5, t=6
> `t = "rabbit"` → indices: r=0, a=1, b=2, b=3, i=4, t=5

```
solve(6, 5): s[6]='t' == t[5]='t' ✅ → solve(5, 4) + solve(5, 5)
│
├── USE: solve(5, 4): s[5]='i' == t[4]='i' ✅ → solve(4, 3) + solve(4, 4)
│   │
│   ├── USE: solve(4, 3): s[4]='b' == t[3]='b' ✅ → solve(3, 2) + solve(3, 3)
│   │   │
│   │   ├── USE: solve(3, 2): s[3]='b' == t[2]='b' ✅ → solve(2, 1) + solve(2, 2)
│   │   │   │
│   │   │   ├── USE: solve(2, 1): s[2]='b' ≠ t[1]='a' ❌ → solve(1, 1)
│   │   │   │   solve(1, 1): s[1]='a' == t[1]='a' ✅ → solve(0, 0) + solve(0, 1)
│   │   │   │     solve(0, 0): s[0]='r' == t[0]='r' ✅ → solve(-1,-1) + solve(-1,0)
│   │   │   │       solve(-1,-1): j<0 → 1
│   │   │   │       solve(-1, 0): i<0 → 0
│   │   │   │     solve(0, 0) = 1
│   │   │   │     solve(0, 1): s[0]='r' ≠ t[1]='a' ❌ → solve(-1, 1): i<0 → 0
│   │   │   │   solve(1, 1) = 1 + 0 = 1
│   │   │   │   solve(2, 1) = 1
│   │   │   │
│   │   │   └── SKIP: solve(2, 2): s[2]='b' == t[2]='b' ✅ → solve(1, 1) + solve(1, 2)
│   │   │       solve(1, 1) = 1  (computed above)
│   │   │       solve(1, 2): s[1]='a' ≠ t[2]='b' ❌ → solve(0, 2)
│   │   │         solve(0, 2): s[0]='r' ≠ t[2]='b' ❌ → solve(-1, 2): i<0 → 0
│   │   │       solve(1, 2) = 0
│   │   │       solve(2, 2) = 1 + 0 = 1
│   │   │
│   │   │   solve(3, 2) = 1 + 1 = 2
│   │   │
│   │   └── SKIP: solve(3, 3): s[3]='b' == t[3]='b' ✅ → solve(2, 2) + solve(2, 3)
│   │       solve(2, 2) = 1  (computed above)
│   │       solve(2, 3): s[2]='b' == t[3]='b' ✅ → solve(1, 2) + solve(1, 3)
│   │         solve(1, 2) = 0  (computed above)
│   │         solve(1, 3): s[1]='a' ≠ t[3]='b' ❌ → solve(0, 3)
│   │           solve(0, 3): s[0]='r' ≠ t[3]='b' ❌ → solve(-1, 3): i<0 → 0
│   │         solve(1, 3) = 0
│   │       solve(2, 3) = 0 + 0 = 0
│   │       solve(3, 3) = 1 + 0 = 1
│   │
│   │   solve(4, 3) = 2 + 1 = 3
│   │
│   └── SKIP: solve(4, 4): s[4]='b' ≠ t[4]='i' ❌ → solve(3, 4)
│       solve(3, 4): s[3]='b' ≠ t[4]='i' ❌ → solve(2, 4)
│       solve(2, 4): s[2]='b' ≠ t[4]='i' ❌ → solve(1, 4)
│       solve(1, 4): s[1]='a' ≠ t[4]='i' ❌ → solve(0, 4)
│       solve(0, 4): s[0]='r' ≠ t[4]='i' ❌ → solve(-1, 4): i<0 → 0
│       solve(4, 4) = 0   (no 'i' exists in s[0..4]="rabbb")
│
│   solve(5, 4) = 3 + 0 = 3
│
└── SKIP: solve(5, 5): s[5]='i' ≠ t[5]='t' ❌ → solve(4, 5)
    solve(4, 5): s[4]='b' ≠ t[5]='t' ❌ → solve(3, 5)
    solve(3, 5): s[3]='b' ≠ t[5]='t' ❌ → solve(2, 5)
    solve(2, 5): s[2]='b' ≠ t[5]='t' ❌ → solve(1, 5)
    solve(1, 5): s[1]='a' ≠ t[5]='t' ❌ → solve(0, 5)
    solve(0, 5): s[0]='r' ≠ t[5]='t' ❌ → solve(-1, 5): i<0 → 0
    solve(5, 5) = 0   (no 't' exists in s[0..5]="rabbbi")

solve(6, 5) = 3 + 0 = 3 ✅
```

### Where do the 3 ways come from?

The answer of 3 comes entirely from `solve(4, 3)` — choosing which 2 of the 3 `b`'s (at indices 2, 3, 4) to use:

```
solve(4, 3) = 3  breaks down as:
├── solve(3, 2) = 2  ← "USE b(4) for t[3], find ways for t[0..2]='rab' in s[0..3]='rabb'"
│   ├── Uses b(3) for t[2]: r(0) a(1) b(2)..wait no.. → r(0) a(1) b(3) b(4) i(5) t(6)
│   └── Uses b(2) for t[2]: r(0) a(1) b(2) b(4) i(5) t(6)
└── solve(3, 3) = 1  ← "SKIP b(4), find ways for t[0..3]='rabb' in s[0..3]='rabb'"
    └── Only way: r(0) a(1) b(2) b(3) i(5) t(6)  (must skip b at index 4)

3 ways total ✅
```

---

## Why Brute Force is Slow — Overlapping Subproblems

Notice in both dry runs, the **same subproblem** appears in multiple branches:

```
In Example 2 (babgbag/bag):
  solve(0, 0) was computed in solve(4, 0) branch AND again in solve(4, 1) branch
  solve(2, 1) was computed in solve(5, 1) branch AND again in solve(5, 2) branch

In Example 1 (rabbbit/rabbit):
  solve(1, 1) was computed in solve(3, 2) branch AND again in solve(3, 3) branch
  solve(2, 2) was computed in solve(3, 2) branch AND again in solve(3, 3) branch
```

For larger strings, the **same subproblems get recomputed exponentially many times**.

| Approach | Time Complexity | Space Complexity |
|----------|----------------|------------------|
| Brute Force | O(2^m) — exponential (each match branches into 2) | O(m+n) call stack |

> Where m = len(s), n = len(t).

---

## Optimized Approach: Top-Down DP (Memoization)

### The fix: Memoize results

**If we've already computed `solve(i, j)`, just return the saved answer instead of recomputing.**

### What changes from brute force?

Only **3 lines** are added:

```
// BEFORE recursive logic — check if already computed
if (memo[i][j] !== -1) return memo[i][j];     // ← cache HIT!

// ... same logic as brute force ...

// AFTER computing — save the result
memo[i][j] = result;                           // ← save for reuse
```

### Why a 2D memo?

The recursive function has **two inputs**: `i` (index in s) and `j` (index in t). Every unique `(i, j)` pair can give a different answer, so we need a 2D table of size `m × n`.

```
memo[i][j] = "number of ways to form t[0..j] from s[0..i]"
-1 means "not computed yet"
```

### Algorithm (Top-Down DP)

```
Create a 2D array: memo of size m × n, filled with -1

function solve(i, j):
    if j < 0:  return 1
    if i < 0:  return 0

    if memo[i][j] !== -1:  return memo[i][j]     // cache hit

    if s[i] == t[j]:
        memo[i][j] = solve(i-1, j-1) + solve(i-1, j)
    else:
        memo[i][j] = solve(i-1, j)

    return memo[i][j]

Start: solve(m - 1, n - 1)
```

### Code (JavaScript)

```javascript
var numDistinct = function(s, t) {
    const m = s.length, n = t.length;
    const memo = Array.from({ length: m }, () => new Array(n).fill(-1));

    const solve = (i, j) => {
        if (j < 0) return 1;
        if (i < 0) return 0;

        if (memo[i][j] !== -1) return memo[i][j];

        if (s[i] === t[j]) {
            memo[i][j] = solve(i - 1, j - 1) + solve(i - 1, j);
        } else {
            memo[i][j] = solve(i - 1, j);
        }

        return memo[i][j];
    };

    return solve(m - 1, n - 1);
};
```

### Code (Python)

```python
def numDistinct(s, t):
    m, n = len(s), len(t)
    memo = [[-1] * n for _ in range(m)]

    def solve(i, j):
        if j < 0:
            return 1
        if i < 0:
            return 0

        if memo[i][j] != -1:
            return memo[i][j]

        if s[i] == t[j]:
            memo[i][j] = solve(i - 1, j - 1) + solve(i - 1, j)
        else:
            memo[i][j] = solve(i - 1, j)

        return memo[i][j]

    return solve(m - 1, n - 1)
```

### Code Explanation (line by line)

| Line | Explanation |
|------|-------------|
| `const m = s.length, n = t.length;` | Store lengths of both strings. |
| `const memo = Array.from(...)` | Create m×n 2D array filled with -1 (not computed yet). |
| `if (j < 0) return 1;` | t fully matched — found one valid way. (Base cases are BEFORE memo check because indices < 0 aren't in the memo array.) |
| `if (i < 0) return 0;` | s exhausted, t not done — impossible. |
| `if (memo[i][j] !== -1) return memo[i][j];` | **Cache hit!** Already computed this subproblem — return saved value instantly. |
| `memo[i][j] = solve(i-1,j-1) + solve(i-1,j);` | Match: count ways using this char + ways skipping this char. Save to memo. |
| `memo[i][j] = solve(i-1, j);` | No match: skip s[i]. Save to memo. |
| `return memo[i][j];` | Return the computed (and now saved) result. |

---

## Dry Run (Top-Down DP): `s = "babgbag"`, `t = "bag"`

Expected answer: **5**

> `s = "babgbag"` → indices: b=0, a=1, b=2, g=3, b=4, a=5, g=6
> `t = "bag"` → indices: b=0, a=1, g=2
>
> **Legend:** 🔵 = fresh computation | 🎯 = cache hit | 💾 = saved to memo

### Starting State

```
memo = 7×3 array, all -1

           j=0(b)  j=1(a)  j=2(g)
         ┌───────┬───────┬───────┐
i=0 (b)  │  -1   │  -1   │  -1   │
         ├───────┼───────┼───────┤
i=1 (a)  │  -1   │  -1   │  -1   │
         ├───────┼───────┼───────┤
i=2 (b)  │  -1   │  -1   │  -1   │
         ├───────┼───────┼───────┤
i=3 (g)  │  -1   │  -1   │  -1   │
         ├───────┼───────┼───────┤
i=4 (b)  │  -1   │  -1   │  -1   │
         ├───────┼───────┼───────┤
i=5 (a)  │  -1   │  -1   │  -1   │
         ├───────┼───────┼───────┤
i=6 (g)  │  -1   │  -1   │  -1   │
         └───────┴───────┴───────┘
```

### Full Call Tree (with cache hits)

```
🔵 solve(6, 2): s[6]='g' == t[2]='g' ✅ → solve(5, 1) + solve(5, 2)
│
├── 🔵 solve(5, 1): s[5]='a' == t[1]='a' ✅ → solve(4, 0) + solve(4, 1)
│   │
│   ├── 🔵 solve(4, 0): s[4]='b' == t[0]='b' ✅ → solve(3, -1) + solve(3, 0)
│   │   │
│   │   ├── solve(3, -1): j<0 → return 1
│   │   │
│   │   └── 🔵 solve(3, 0): s[3]='g' ≠ t[0]='b' ❌ → solve(2, 0)
│   │       │
│   │       └── 🔵 solve(2, 0): s[2]='b' == t[0]='b' ✅ → solve(1, -1) + solve(1, 0)
│   │           │
│   │           ├── solve(1, -1): j<0 → return 1
│   │           │
│   │           └── 🔵 solve(1, 0): s[1]='a' ≠ t[0]='b' → solve(0, 0)
│   │               │
│   │               └── 🔵 solve(0, 0): s[0]='b' == t[0]='b' → solve(-1,-1) + solve(-1,0)
│   │                   ├── solve(-1,-1): j<0 → 1
│   │                   └── solve(-1, 0): i<0 → 0
│   │                   💾 memo[0][0] = 1, return 1
│   │               💾 memo[1][0] = 1, return 1
│   │           💾 memo[2][0] = 1 + 1 = 2, return 2
│   │       💾 memo[3][0] = 2, return 2
│   │   💾 memo[4][0] = 1 + 2 = 3, return 3
│   │
│   └── 🔵 solve(4, 1): s[4]='b' ≠ t[1]='a' ❌ → solve(3, 1)
│       │
│       └── 🔵 solve(3, 1): s[3]='g' ≠ t[1]='a' ❌ → solve(2, 1)
│           │
│           └── 🔵 solve(2, 1): s[2]='b' ≠ t[1]='a' ❌ → solve(1, 1)
│               │
│               └── 🔵 solve(1, 1): s[1]='a' == t[1]='a' ✅ → solve(0, 0) + solve(0, 1)
│                   │
│                   ├── 🎯 solve(0, 0): CACHE HIT! memo[0][0] = 1, return 1
│                   │
│                   └── 🔵 solve(0, 1): s[0]='b' ≠ t[1]='a' ❌ → solve(-1, 1)
│                       solve(-1, 1): i<0 → 0
│                       💾 memo[0][1] = 0, return 0
│                   💾 memo[1][1] = 1 + 0 = 1, return 1
│               💾 memo[2][1] = 1, return 1
│           💾 memo[3][1] = 1, return 1
│       💾 memo[4][1] = 1, return 1
│
│   💾 memo[5][1] = 3 + 1 = 4, return 4
│
└── 🔵 solve(5, 2): s[5]='a' ≠ t[2]='g' ❌ → solve(4, 2)
    │
    └── 🔵 solve(4, 2): s[4]='b' ≠ t[2]='g' ❌ → solve(3, 2)
        │
        └── 🔵 solve(3, 2): s[3]='g' == t[2]='g' ✅ → solve(2, 1) + solve(2, 2)
            │
            ├── 🎯 solve(2, 1): CACHE HIT! memo[2][1] = 1, return 1
            │
            └── 🔵 solve(2, 2): s[2]='b' ≠ t[2]='g' ❌ → solve(1, 2)
                │
                └── 🔵 solve(1, 2): s[1]='a' ≠ t[2]='g' ❌ → solve(0, 2)
                    │
                    └── 🔵 solve(0, 2): s[0]='b' ≠ t[2]='g' ❌ → solve(-1, 2)
                        solve(-1, 2): i<0 → 0
                        💾 memo[0][2] = 0, return 0
                    💾 memo[1][2] = 0, return 0
                💾 memo[2][2] = 0, return 0
            💾 memo[3][2] = 1 + 0 = 1, return 1
        💾 memo[4][2] = 1, return 1
    💾 memo[5][2] = 1, return 1

💾 memo[6][2] = 4 + 1 = 5, return 5
```

**Final answer: 5** ✅

### Cache Hits Summary

| # | Cache Hit | Inside Call | Value | What was avoided |
|---|-----------|-------------|-------|------------------|
| 1 | `solve(0, 0)` | `solve(1, 1)` | 1 | Re-expanding solve(0,0) subtree |
| 2 | `solve(2, 1)` | `solve(3, 2)` | 1 | Re-expanding solve(2,1) → solve(1,1) → solve(0,0) chain |

### Final Memo State

```
           j=0(b)  j=1(a)  j=2(g)
         ┌───────┬───────┬───────┐
i=0 (b)  │   1   │   0   │   0   │
         ├───────┼───────┼───────┤
i=1 (a)  │   1   │   1   │   0   │
         ├───────┼───────┼───────┤
i=2 (b)  │   2   │   1   │   0   │
         ├───────┼───────┼───────┤
i=3 (g)  │   2   │   1   │   1   │
         ├───────┼───────┼───────┤
i=4 (b)  │   3   │   1   │   1   │
         ├───────┼───────┼───────┤
i=5 (a)  │  -1   │   4   │   1   │
         ├───────┼───────┼───────┤
i=6 (g)  │  -1   │  -1   │   5   │  ← answer
         └───────┴───────┴───────┘
```

> `memo[5][0]` and `memo[6][0]`, `memo[6][1]` remain -1 — they were never needed! Top-down only computes subproblems that are actually required.

---

## Dry Run (Top-Down DP): `s = "rabbbit"`, `t = "rabbit"`

Expected answer: **3**

> `s = "rabbbit"` → indices: r=0, a=1, b=2, b=3, b=4, i=5, t=6
> `t = "rabbit"` → indices: r=0, a=1, b=2, b=3, i=4, t=5

### Full Call Tree (with cache hits)

```
🔵 solve(6, 5): s[6]='t' == t[5]='t' ✅ → solve(5, 4) + solve(5, 5)
│
├── 🔵 solve(5, 4): s[5]='i' == t[4]='i' ✅ → solve(4, 3) + solve(4, 4)
│   │
│   ├── 🔵 solve(4, 3): s[4]='b' == t[3]='b' ✅ → solve(3, 2) + solve(3, 3)
│   │   │
│   │   ├── 🔵 solve(3, 2): s[3]='b' == t[2]='b' ✅ → solve(2, 1) + solve(2, 2)
│   │   │   │
│   │   │   ├── 🔵 solve(2, 1): s[2]='b' ≠ t[1]='a' ❌ → solve(1, 1)
│   │   │   │   │
│   │   │   │   └── 🔵 solve(1, 1): s[1]='a' == t[1]='a' ✅ → solve(0, 0) + solve(0, 1)
│   │   │   │       │
│   │   │   │       ├── 🔵 solve(0, 0): s[0]='r' == t[0]='r' ✅ → solve(-1,-1) + solve(-1,0)
│   │   │   │       │   ├── solve(-1,-1): j<0 → 1
│   │   │   │       │   └── solve(-1, 0): i<0 → 0
│   │   │   │       │   💾 memo[0][0] = 1
│   │   │   │       │
│   │   │   │       └── 🔵 solve(0, 1): s[0]='r' ≠ t[1]='a' ❌ → solve(-1, 1): i<0 → 0
│   │   │   │           💾 memo[0][1] = 0
│   │   │   │       💾 memo[1][1] = 1 + 0 = 1
│   │   │   │   💾 memo[2][1] = 1
│   │   │   │
│   │   │   └── 🔵 solve(2, 2): s[2]='b' == t[2]='b' ✅ → solve(1, 1) + solve(1, 2)
│   │   │       │
│   │   │       ├── 🎯 solve(1, 1): CACHE HIT! return 1
│   │   │       │
│   │   │       └── 🔵 solve(1, 2): s[1]='a' ≠ t[2]='b' ❌ → solve(0, 2)
│   │   │           └── 🔵 solve(0, 2): s[0]='r' ≠ t[2]='b' ❌ → solve(-1, 2): i<0 → 0
│   │   │               💾 memo[0][2] = 0
│   │   │           💾 memo[1][2] = 0
│   │   │       💾 memo[2][2] = 1 + 0 = 1
│   │   │
│   │   │   💾 memo[3][2] = 1 + 1 = 2
│   │   │
│   │   └── 🔵 solve(3, 3): s[3]='b' == t[3]='b' ✅ → solve(2, 2) + solve(2, 3)
│   │       │
│   │       ├── 🎯 solve(2, 2): CACHE HIT! return 1
│   │       │
│   │       └── 🔵 solve(2, 3): s[2]='b' == t[3]='b' ✅ → solve(1, 2) + solve(1, 3)
│   │           │
│   │           ├── 🎯 solve(1, 2): CACHE HIT! return 0
│   │           │
│   │           └── 🔵 solve(1, 3): s[1]='a' ≠ t[3]='b' ❌ → solve(0, 3)
│   │               └── 🔵 solve(0, 3): s[0]='r' ≠ t[3]='b' ❌ → solve(-1, 3): i<0 → 0
│   │                   💾 memo[0][3] = 0
│   │               💾 memo[1][3] = 0
│   │           💾 memo[2][3] = 0 + 0 = 0
│   │       💾 memo[3][3] = 1 + 0 = 1
│   │
│   │   💾 memo[4][3] = 2 + 1 = 3
│   │
│   └── 🔵 solve(4, 4): s[4]='b' ≠ t[4]='i' ❌ → solve(3, 4)
│       └── 🔵 solve(3, 4): s[3]='b' ≠ t[4]='i' ❌ → solve(2, 4)
│           └── 🔵 solve(2, 4): s[2]='b' ≠ t[4]='i' ❌ → solve(1, 4)
│               └── 🔵 solve(1, 4): s[1]='a' ≠ t[4]='i' ❌ → solve(0, 4)
│                   └── 🔵 solve(0, 4): s[0]='r' ≠ t[4]='i' ❌ → solve(-1, 4): i<0 → 0
│                       💾 memo[0][4] = 0
│                   💾 memo[1][4] = 0
│               💾 memo[2][4] = 0
│           💾 memo[3][4] = 0
│       💾 memo[4][4] = 0
│
│   💾 memo[5][4] = 3 + 0 = 3
│
└── 🔵 solve(5, 5): s[5]='i' ≠ t[5]='t' ❌ → solve(4, 5)
    └── 🔵 solve(4, 5): s[4]='b' ≠ t[5]='t' ❌ → solve(3, 5)
        └── 🔵 solve(3, 5): s[3]='b' ≠ t[5]='t' ❌ → solve(2, 5)
            └── 🔵 solve(2, 5): s[2]='b' ≠ t[5]='t' ❌ → solve(1, 5)
                └── 🔵 solve(1, 5): s[1]='a' ≠ t[5]='t' ❌ → solve(0, 5)
                    └── 🔵 solve(0, 5): s[0]='r' ≠ t[5]='t' ❌ → solve(-1, 5): i<0 → 0
                        💾 memo[0][5] = 0
                    💾 memo[1][5] = 0
                💾 memo[2][5] = 0
            💾 memo[3][5] = 0
        💾 memo[4][5] = 0
    💾 memo[5][5] = 0

💾 memo[6][5] = 3 + 0 = 3
```

**Final answer: 3** ✅

### Cache Hits Summary

| # | Cache Hit | Inside Call | Value | What was avoided |
|---|-----------|-------------|-------|------------------|
| 1 | `solve(1, 1)` | `solve(2, 2)` | 1 | Re-expanding solve(1,1) → solve(0,0) subtree |
| 2 | `solve(2, 2)` | `solve(3, 3)` | 1 | Re-expanding solve(2,2) → solve(1,1) chain |
| 3 | `solve(1, 2)` | `solve(2, 3)` | 0 | Re-expanding solve(1,2) → solve(0,2) chain |

### Final Memo State

```
           j=0(r)  j=1(a)  j=2(b)  j=3(b)  j=4(i)  j=5(t)
         ┌───────┬───────┬───────┬───────┬───────┬───────┐
i=0 (r)  │   1   │   0   │   0   │   0   │   0   │   0   │
         ├───────┼───────┼───────┼───────┼───────┼───────┤
i=1 (a)  │  -1   │   1   │   0   │   0   │   0   │   0   │
         ├───────┼───────┼───────┼───────┼───────┼───────┤
i=2 (b)  │  -1   │   1   │   1   │   0   │   0   │   0   │
         ├───────┼───────┼───────┼───────┼───────┼───────┤
i=3 (b)  │  -1   │  -1   │   2   │   1   │   0   │   0   │
         ├───────┼───────┼───────┼───────┼───────┼───────┤
i=4 (b)  │  -1   │  -1   │  -1   │   3   │   0   │   0   │
         ├───────┼───────┼───────┼───────┼───────┼───────┤
i=5 (i)  │  -1   │  -1   │  -1   │  -1   │   3   │   0   │
         ├───────┼───────┼───────┼───────┼───────┼───────┤
i=6 (t)  │  -1   │  -1   │  -1   │  -1   │  -1   │   3   │  ← answer
         └───────┴───────┴───────┴───────┴───────┴───────┘
```

> Many cells remain -1 (not needed). The computation follows a diagonal-ish pattern because characters in s and t mostly match in sequence.

---

## Complexity Comparison — All Approaches

| Approach | Time Complexity | Space Complexity |
|----------|----------------|------------------|
| Brute Force (recursion) | O(2^m) — exponential | O(m) call stack |
| **Top-Down DP (memoization)** | **O(m × n)** | **O(m × n)** for memo + call stack |

> Where m = len(s), n = len(t).

---

### Key Takeaways

1. **Counting vs. Optimizing** — This problem counts ALL ways (use `+`), unlike Edit Distance which finds the BEST way (use `min`)
2. **Match = two choices** — When characters match: USE it + SKIP it (both are valid paths)
3. **No match = one choice** — When characters don't match: SKIP s[i] (only option)
4. **Base cases matter** — `j < 0` must be checked before `i < 0` so that "both exhausted" returns 1 (success), not 0
5. **Memoization** — Avoids recomputing overlapping subproblems, reducing from O(2^m) to O(m×n)
