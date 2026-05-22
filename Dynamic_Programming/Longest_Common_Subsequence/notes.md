### [Longest Common Subsequence: LeetCode 1143](https://leetcode.com/problems/longest-common-subsequence/description/)

---

## Understanding the Problem

Given two strings `text1` and `text2`, return the length of their **longest common subsequence (LCS)**. If there is no common subsequence, return `0`.

**What is a subsequence?**
A subsequence is a sequence derived from another string by **deleting some (or no) characters without changing the relative order** of the remaining characters.

Example: `"ace"` is a subsequence of `"abcde"` — we deleted `b` and `d`, but `a`, `c`, `e` still appear **in order**.

> `"aec"` is **NOT** a subsequence of `"abcde"` — because `e` comes before `c` in `"aec"`, but after `c` in `"abcde"`. Order matters!

**What is a common subsequence?**
A subsequence that appears in **both** strings.

**LeetCode Examples:**

| # | text1 | text2 | LCS | Answer |
|---|-------|-------|-----|--------|
| 1 | `"abcde"` | `"ace"` | `"ace"` | **3** |
| 2 | `"abc"` | `"abc"` | `"abc"` | **3** |
| 3 | `"abc"` | `"def"` | (none) | **0** |

---

## How did we arrive at the approach?

### Step 1: What choices do we have?

We compare characters from both strings. At any point we're looking at one character from `text1` (index `i`) and one from `text2` (index `j`). Two cases arise:

**Case 1: Characters match** → `text1[i] === text2[j]`
- This character is part of the LCS! Count it (+1) and move both pointers forward.

**Case 2: Characters don't match** → `text1[i] !== text2[j]`
- We can't use both. So we try **two options**:
  - Skip `text1[i]` → move `i` forward, keep `j`
  - Skip `text2[j]` → keep `i`, move `j` forward
- Take the **maximum** of both options.

#### 💡 Why two options? Let's see with the example:

`text1 = "abcde"`, `text2 = "ace"`. We've already matched `'a'` at position 0. Now we're at `i=1, j=1` → `text1[1]='b'` vs `text2[1]='c'`. They don't match!

**The problem is: we don't know which character is "useless".** Maybe `'b'` is useless, or maybe `'c'` is useless. We can't tell without trying both:

**Option A: Skip `'b'` from text1** (move `i` forward, keep `j`)

> "Maybe `'b'` is just not useful. Let me ignore it and compare the remaining `"cde"` with `"ce"`."

```
text1:  a  [b]  c  d  e       ← skip 'b', move to 'c'
text2:  a   c   e              ← stay at 'c'

Remaining comparison: "cde" vs "ce"
This finds: 'c' matches 'c', 'e' matches 'e' → LCS = 2
```

**Option B: Skip `'c'` from text2** (keep `i`, move `j` forward)

> "Maybe `'c'` from text2 isn't the best match right now. Let me ignore it and compare `"bcde"` with `"e"`."

```
text1:  a   b   c  d  e       ← stay at 'b'
text2:  a  [c]  e              ← skip 'c', move to 'e'

Remaining comparison: "bcde" vs "e"
This finds: only 'e' matches 'e' → LCS = 1
```

**We take max(Option A, Option B) = max(2, 1) = 2** ✅

Option A was better here! Skipping `'b'` led to a longer subsequence than skipping `'c'`.

> **Why can't we skip both?** That could miss a valid match! What if one of those characters matches something later? By trying both options separately, we guarantee we never miss the best answer.
>
> Think of it like a fork in the road 🍴 — you walk down **both** paths, see which leads to a longer subsequence, and pick the better one. That's the `max()`.

### Step 2: The Recurrence

```
LCS(i, j) =
  if text1[i] == text2[j]:  1 + LCS(i+1, j+1)       ← match! take it, move both
  else:                     max(LCS(i+1, j), LCS(i, j+1))  ← skip one, try both
```

**Base case:** If `i` reaches end of `text1` OR `j` reaches end of `text2` → return `0` (no more characters to compare).

---

## Brute Force (Recursion)

### Algorithm

```
function LCS(i, j):
    if i >= len(text1) or j >= len(text2):
        return 0

    if text1[i] == text2[j]:
        return 1 + LCS(i+1, j+1)
    else:
        return max(LCS(i+1, j), LCS(i, j+1))
```

### Why is this slow?

Each non-matching call branches into **two** recursive calls. This creates an exponential tree.

**Time:** O(2^(m+n)) — exponential!  
**Space:** O(m+n) — recursion stack

---

## Dry Run (Brute Force): `text1 = "abcde", text2 = "ace"`

Expected answer: **3** (LCS = `"ace"`)

> `i` points into `text1`, `j` points into `text2`

```
LCS(0,0): text1[0]='a' == text2[0]='a' ✅ MATCH
  → 1 + LCS(1,1)

  LCS(1,1): text1[1]='b' != text2[1]='c' ❌
    → max(LCS(2,1), LCS(1,2))

    LCS(2,1): text1[2]='c' == text2[1]='c' ✅ MATCH
      → 1 + LCS(3,2)

      LCS(3,2): text1[3]='d' != text2[2]='e' ❌
        → max(LCS(4,2), LCS(3,3))

        LCS(4,2): text1[4]='e' == text2[2]='e' ✅ MATCH
          → 1 + LCS(5,3)
          LCS(5,3): i=5 >= len(text1) → return 0
          → 1 + 0 = 1

        LCS(3,3): j=3 >= len(text2) → return 0

      LCS(3,2) = max(1, 0) = 1
    LCS(2,1) = 1 + 1 = 2

    LCS(1,2): text1[1]='b' != text2[2]='e' ❌
      → max(LCS(2,2), LCS(1,3))

      LCS(2,2): text1[2]='c' != text2[2]='e' ❌
        → max(LCS(3,2), LCS(2,3))
        LCS(3,2): already computed above = 1
        LCS(2,3): j=3 >= len(text2) → return 0
      LCS(2,2) = max(1, 0) = 1

      LCS(1,3): j=3 >= len(text2) → return 0

    LCS(1,2) = max(1, 0) = 1

  LCS(1,1) = max(2, 1) = 2

LCS(0,0) = 1 + 2 = 3 ✅
```

**Notice:** `LCS(3,2)` was computed **twice** — once from `LCS(2,1)` and once from `LCS(2,2)`. This is the **overlapping subproblems** that DP fixes!

---

## Optimized: DP Top-Down (Memoization)

### Why is the brute force slow?

In the dry run above, `LCS(3,2)` was computed **twice**. For small inputs this is barely noticeable, but for larger strings the **same subproblems get recomputed thousands of times**.

The fix is simple: **before computing any `LCS(i, j)`, check if we already computed it before. If yes, return the saved result. If no, compute it and save it.**

### Why a 2D memo?

Our recursive function has **two inputs** that decide the answer:
1. **`i`** — current position in text1 (can be 0, 1, ..., m)
2. **`j`** — current position in text2 (can be 0, 1, ..., n)

So we need a **2D table** of size `m × n` to store every possible `(i, j)` pair.

```
memo[i][j] = "what is the LCS length starting from text1[i] and text2[j]?"

-1 means "not computed yet"
```

### What changes from brute force?

Only **3 lines** are added:

```
// BEFORE the recursive logic — check if we already know the answer
if (memo[i][j] !== -1) return memo[i][j];       // ← cache HIT, skip!

// ... same logic as before ...

// AFTER computing — save the answer before returning
memo[i][j] = result;                              // ← save for future use
```

### Algorithm (Top-Down DP)

```
Create a 2D array: memo of size m × n, filled with -1

function LCS(i, j):

    BASE CASE:
    if i >= len(text1) or j >= len(text2):
        return 0

    MEMO CHECK (new!):
    if memo[i][j] !== -1:
        return memo[i][j]                // already computed, skip!

    RECURSIVE CASE (same as brute force):
    if text1[i] == text2[j]:
        result = 1 + LCS(i+1, j+1)
    else:
        result = max(LCS(i+1, j), LCS(i, j+1))

    SAVE TO MEMO (new!):
    memo[i][j] = result

    return result
```

### Code (Python)

```python
def longestCommonSubsequence(text1, text2):
    m, n = len(text1), len(text2)
    memo = [[-1] * n for _ in range(m)]

    def lcs(i, j):
        if i >= m or j >= n:
            return 0

        if memo[i][j] != -1:
            return memo[i][j]

        if text1[i] == text2[j]:
            memo[i][j] = 1 + lcs(i + 1, j + 1)
        else:
            memo[i][j] = max(lcs(i + 1, j), lcs(i, j + 1))

        return memo[i][j]

    return lcs(0, 0)
```

#### 💡 Understanding `memo = [[-1] * n for _ in range(m)]`

Read it inside-out:

```python
# Step 1: [-1] * n → creates ONE row
# If n = 3:  [-1] * 3  →  [-1, -1, -1]

# Step 2: for _ in range(m) → repeat that row m times
# The _ means "I don't care about the loop variable, just repeat"

# Step 3: The outer [...] collects all rows into a list
# If m=5, n=3:
[[-1] * 3 for _ in range(5)]
# = [
#     [-1, -1, -1],    ← row 0
#     [-1, -1, -1],    ← row 1
#     [-1, -1, -1],    ← row 2
#     [-1, -1, -1],    ← row 3
#     [-1, -1, -1],    ← row 4
#   ]
# That's a 5×3 grid filled with -1!
```

> ⚠️ **Why not just `[[-1] * n] * m`?** It looks simpler but it's a **Python trap** — it creates `m` references to the **same** row. Changing `memo[0][0]` would change ALL rows! The list comprehension creates a **new independent row** each time, so they don't affect each other.

### Code (JavaScript)

```javascript
var longestCommonSubsequence = function(text1, text2) {
    const m = text1.length, n = text2.length;
    const memo = Array.from({ length: m }, () => new Array(n).fill(-1));

    const lcs = (i, j) => {
        if (i >= m || j >= n) return 0;

        if (memo[i][j] !== -1) return memo[i][j];

        if (text1[i] === text2[j]) {
            memo[i][j] = 1 + lcs(i + 1, j + 1);
        } else {
            memo[i][j] = Math.max(lcs(i + 1, j), lcs(i, j + 1));
        }

        return memo[i][j];
    };

    return lcs(0, 0);
};
```

---

## Dry Run (Top-Down DP): `text1 = "abcde", text2 = "ace"`

Expected answer: **3** (LCS = `"ace"`)

> Same example as the brute force dry run, but now we have a `memo` table.
> Watch how the memo gets filled and **reused**!

**Starting state:** `memo` = 5×3 array, all `-1` (not computed yet)

```
           j=0(a)  j=1(c)  j=2(e)
  i=0(a) [  -1,     -1,     -1  ]
  i=1(b) [  -1,     -1,     -1  ]
  i=2(c) [  -1,     -1,     -1  ]
  i=3(d) [  -1,     -1,     -1  ]
  i=4(e) [  -1,     -1,     -1  ]
```

---

### 🟢 CALL 1: `lcs(0, 0)`

- **Comparing:** text1[0]='a' vs text2[0]='a'
- **Check memo[0][0]:** -1 ❌ Not computed yet
- **'a' == 'a' ✅ MATCH!** → `result = 1 + lcs(1, 1)`
- We need to compute `lcs(1, 1)` first...

---

### 🟢 CALL 2: `lcs(1, 1)`

- **Comparing:** text1[1]='b' vs text2[1]='c'
- **Check memo[1][1]:** -1 ❌ Not computed yet
- **'b' != 'c' ❌ MISMATCH** → `result = max(lcs(2, 1), lcs(1, 2))`
- We need to compute `lcs(2, 1)` first...

---

### 🟢 CALL 3: `lcs(2, 1)`

- **Comparing:** text1[2]='c' vs text2[1]='c'
- **Check memo[2][1]:** -1 ❌ Not computed yet
- **'c' == 'c' ✅ MATCH!** → `result = 1 + lcs(3, 2)`
- We need to compute `lcs(3, 2)` first...

---

### 🟢 CALL 4: `lcs(3, 2)`

- **Comparing:** text1[3]='d' vs text2[2]='e'
- **Check memo[3][2]:** -1 ❌ Not computed yet
- **'d' != 'e' ❌ MISMATCH** → `result = max(lcs(4, 2), lcs(3, 3))`

---

### 🟢 CALL 5: `lcs(4, 2)`

- **Comparing:** text1[4]='e' vs text2[2]='e'
- **Check memo[4][2]:** -1 ❌ Not computed yet
- **'e' == 'e' ✅ MATCH!** → `result = 1 + lcs(5, 3)`
- `lcs(5, 3)`: i=5 >= m → **base case** → return **0**
- `result = 1 + 0 = 1`
- 💾 **Save:** `memo[4][2] = 1`
- → return **1**

### 🟢 CALL 6: `lcs(3, 3)`

- j=3 >= n → **base case** → return **0**

---

#### ⬅️ Back to CALL 4: `lcs(3, 2)`

- `max(lcs(4,2), lcs(3,3))` = `max(1, 0)` = **1**
- 💾 **Save:** `memo[3][2] = 1`
- → return **1**

---

#### ⬅️ Back to CALL 3: `lcs(2, 1)`

- `1 + lcs(3, 2)` = `1 + 1` = **2**
- 💾 **Save:** `memo[2][1] = 2`
- → return **2**

---

#### ⬅️ Back to CALL 2: `lcs(1, 1)`

We got `lcs(2, 1) = 2`. Now we need `lcs(1, 2)`:

---

### 🟢 CALL 7: `lcs(1, 2)`

- **Comparing:** text1[1]='b' vs text2[2]='e'
- **Check memo[1][2]:** -1 ❌ Not computed yet
- **'b' != 'e' ❌ MISMATCH** → `result = max(lcs(2, 2), lcs(1, 3))`

---

### 🟢 CALL 8: `lcs(2, 2)`

- **Comparing:** text1[2]='c' vs text2[2]='e'
- **Check memo[2][2]:** -1 ❌ Not computed yet
- **'c' != 'e' ❌ MISMATCH** → `result = max(lcs(3, 2), lcs(2, 3))`

### 🟢 `lcs(3, 2)`:
- **Check memo[3][2]:** ✅ **CACHE HIT! memo[3][2] = 1** → return **1** immediately! 🎉

> **💡 This is the key moment!** In the brute force, we would recompute `lcs(3,2)` from scratch (calling `lcs(4,2)`, `lcs(3,3)`, etc). With memoization, we just return the saved value **instantly**!

### 🟢 `lcs(2, 3)`:
- j=3 >= n → **base case** → return **0**

#### ⬅️ Back to CALL 8: `lcs(2, 2)`

- `max(1, 0)` = **1**
- 💾 **Save:** `memo[2][2] = 1`
- → return **1**

---

### 🟢 CALL 9: `lcs(1, 3)`

- j=3 >= n → **base case** → return **0**

---

#### ⬅️ Back to CALL 7: `lcs(1, 2)`

- `max(lcs(2,2), lcs(1,3))` = `max(1, 0)` = **1**
- 💾 **Save:** `memo[1][2] = 1`
- → return **1**

---

#### ⬅️ Back to CALL 2: `lcs(1, 1)`

- `max(lcs(2,1), lcs(1,2))` = `max(2, 1)` = **2**
- 💾 **Save:** `memo[1][1] = 2`
- → return **2**

---

#### ⬅️ Back to CALL 1: `lcs(0, 0)`

- `1 + lcs(1, 1)` = `1 + 2` = **3**
- 💾 **Save:** `memo[0][0] = 3`
- → return **3** ✅ **Correct!**

---

### Final memo state

```
           j=0(a)  j=1(c)  j=2(e)
  i=0(a) [   3,     -1,     -1  ]
  i=1(b) [  -1,      2,      1  ]
  i=2(c) [  -1,      2,      1  ]
  i=3(d) [  -1,     -1,      1  ]
  i=4(e) [  -1,     -1,      1  ]
```

| Key | Meaning | Value |
|-----|---------|-------|
| `memo[0][0]` | LCS starting from "abcde" and "ace" | **3** ("ace") |
| `memo[1][1]` | LCS starting from "bcde" and "ce" | **2** ("ce") |
| `memo[2][1]` | LCS starting from "cde" and "ce" | **2** ("ce") |
| `memo[2][2]` | LCS starting from "cde" and "e" | **1** ("e") |
| `memo[3][2]` | LCS starting from "de" and "e" | **1** ("e") ← **cache hit saved recomputation!** |
| `memo[4][2]` | LCS starting from "e" and "e" | **1** ("e") |
| `memo[1][2]` | LCS starting from "bcde" and "e" | **1** ("e") |

> Not all cells were filled! Top-down only computes what's **actually needed**. That's an advantage over bottom-up, which fills every cell.

| Approach | Time Complexity | Space Complexity |
|----------|----------------|------------------|
| Brute Force | O(2^(m+n)) — exponential | O(m+n) call stack |
| **Top-Down DP** | **O(m × n)** | **O(m × n)** for memo + call stack |

---

## Bottom-Up DP (Tabulation)

### From Top-Down to Bottom-Up: What Changes?

In **top-down**, we start with the big problem `lcs(0, 0)` and break it into smaller ones (recursion going downward).

In **bottom-up**, we flip the direction — we solve the **smallest subproblems first** (comparing single characters at the end of both strings) and build up to the answer. No recursion, no call stack, just loops and a table.

> [!TIP]
> Both approaches give the **exact same answer** with the **same time complexity** O(m × n). Bottom-up avoids recursion overhead and can be space-optimized. But **top-down is perfectly fine** for interviews and LeetCode — use whichever you understand better!

### The 2D DP Table

```
dp[i][j] = length of LCS of text1[0..i-1] and text2[0..j-1]
```

- **Size:** `(m+1) × (n+1)` where `m = len(text1)`, `n = len(text2)`
- **Why +1?** We need a row/column of zeros for the base case (empty string)
- **Base case:** `dp[0][j] = 0` for all `j`, `dp[i][0] = 0` for all `i` (LCS with empty string = 0)

### The Core Logic

We fill the table row by row. For each cell `dp[i][j]`:

```
if text1[i-1] == text2[j-1]:       ← characters match
    dp[i][j] = 1 + dp[i-1][j-1]    ← take the match + LCS of remaining (diagonal)

else:                               ← characters don't match
    dp[i][j] = max(dp[i-1][j], dp[i][j-1])   ← best of skipping either character
```

> **Why `i-1` and `j-1`?** Because `dp[i][j]` represents the first `i` characters of text1 and first `j` characters of text2. The actual character indices are `i-1` and `j-1` (0-indexed strings).

### Algorithm

```
1. Create 2D array dp of size (m+1) × (n+1), initialized to 0
2. For i from 1 to m:
     For j from 1 to n:
       if text1[i-1] == text2[j-1]:
           dp[i][j] = 1 + dp[i-1][j-1]
       else:
           dp[i][j] = max(dp[i-1][j], dp[i][j-1])
3. Return dp[m][n]
```

### Code (Python)

```python
def longestCommonSubsequence(text1, text2):
    m, n = len(text1), len(text2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]

    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if text1[i - 1] == text2[j - 1]:
                dp[i][j] = 1 + dp[i - 1][j - 1]
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])

    return dp[m][n]
```

### Code (JavaScript)

```javascript
var longestCommonSubsequence = function(text1, text2) {
    const m = text1.length, n = text2.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));

    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            if (text1[i - 1] === text2[j - 1]) {
                dp[i][j] = 1 + dp[i - 1][j - 1];
            } else {
                dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
            }
        }
    }

    return dp[m][n];
};
```

---

## Dry Run (Bottom-Up): `text1 = "abcde", text2 = "ace"`

Expected answer: **3** (LCS = `"ace"`)

> m = 5, n = 3. We build a 6×4 table (rows 0-5, columns 0-3).

### Starting State — All zeros

```
        ""    a    c    e
         j=0  j=1  j=2  j=3
  ""  i=0 [ 0,   0,   0,   0 ]
  a   i=1 [ 0,   0,   0,   0 ]
  b   i=2 [ 0,   0,   0,   0 ]
  c   i=3 [ 0,   0,   0,   0 ]
  d   i=4 [ 0,   0,   0,   0 ]
  e   i=5 [ 0,   0,   0,   0 ]
```

---

### Row i=1 (text1[0] = 'a')

**j=1:** text1[0]='a' == text2[0]='a' ✅ MATCH → `dp[1][1] = 1 + dp[0][0] = 1 + 0 = 1`
**j=2:** text1[0]='a' != text2[1]='c' ❌ → `dp[1][2] = max(dp[0][2], dp[1][1]) = max(0, 1) = 1`
**j=3:** text1[0]='a' != text2[2]='e' ❌ → `dp[1][3] = max(dp[0][3], dp[1][2]) = max(0, 1) = 1`

```
        ""    a    c    e
  ""  i=0 [ 0,   0,   0,   0 ]
  a   i=1 [ 0,   1,   1,   1 ]  ← "a" matches "a", LCS so far = "a" (length 1)
```

> **Reading the row:** By the end of row 1, `dp[1][3] = 1` means LCS("a", "ace") = 1 → the common subsequence is `"a"`.

---

### Row i=2 (text1[1] = 'b')

**j=1:** 'b' != 'a' ❌ → `dp[2][1] = max(dp[1][1], dp[2][0]) = max(1, 0) = 1`
**j=2:** 'b' != 'c' ❌ → `dp[2][2] = max(dp[1][2], dp[2][1]) = max(1, 1) = 1`
**j=3:** 'b' != 'e' ❌ → `dp[2][3] = max(dp[1][3], dp[2][2]) = max(1, 1) = 1`

```
        ""    a    c    e
  ""  i=0 [ 0,   0,   0,   0 ]
  a   i=1 [ 0,   1,   1,   1 ]
  b   i=2 [ 0,   1,   1,   1 ]  ← 'b' not in "ace", no improvement
```

---

### Row i=3 (text1[2] = 'c')

**j=1:** 'c' != 'a' ❌ → `dp[3][1] = max(dp[2][1], dp[3][0]) = max(1, 0) = 1`
**j=2:** 'c' == 'c' ✅ MATCH → `dp[3][2] = 1 + dp[2][1] = 1 + 1 = 2`
**j=3:** 'c' != 'e' ❌ → `dp[3][3] = max(dp[2][3], dp[3][2]) = max(1, 2) = 2`

```
        ""    a    c    e
  ""  i=0 [ 0,   0,   0,   0 ]
  a   i=1 [ 0,   1,   1,   1 ]
  b   i=2 [ 0,   1,   1,   1 ]
  c   i=3 [ 0,   1,   2,   2 ]  ← 'c' matches! LCS grows to "ac" (length 2)
```

> **Key moment!** At `dp[3][2]`, 'c' matched 'c'. We look diagonally at `dp[2][1] = 1` (LCS of "ab" and "a" = 1, which is "a") and add 1 → LCS is now "ac" = 2.

---

### Row i=4 (text1[3] = 'd')

**j=1:** 'd' != 'a' ❌ → `dp[4][1] = max(dp[3][1], dp[4][0]) = max(1, 0) = 1`
**j=2:** 'd' != 'c' ❌ → `dp[4][2] = max(dp[3][2], dp[4][1]) = max(2, 1) = 2`
**j=3:** 'd' != 'e' ❌ → `dp[4][3] = max(dp[3][3], dp[4][2]) = max(2, 2) = 2`

```
        ""    a    c    e
  ""  i=0 [ 0,   0,   0,   0 ]
  a   i=1 [ 0,   1,   1,   1 ]
  b   i=2 [ 0,   1,   1,   1 ]
  c   i=3 [ 0,   1,   2,   2 ]
  d   i=4 [ 0,   1,   2,   2 ]  ← 'd' not in "ace", no improvement
```

---

### Row i=5 (text1[4] = 'e')

**j=1:** 'e' != 'a' ❌ → `dp[5][1] = max(dp[4][1], dp[5][0]) = max(1, 0) = 1`
**j=2:** 'e' != 'c' ❌ → `dp[5][2] = max(dp[4][2], dp[5][1]) = max(2, 1) = 2`
**j=3:** 'e' == 'e' ✅ MATCH → `dp[5][3] = 1 + dp[4][2] = 1 + 2 = 3`

```
        ""    a    c    e
  ""  i=0 [ 0,   0,   0,   0 ]
  a   i=1 [ 0,   1,   1,   1 ]
  b   i=2 [ 0,   1,   1,   1 ]
  c   i=3 [ 0,   1,   2,   2 ]
  d   i=4 [ 0,   1,   2,   2 ]
  e   i=5 [ 0,   1,   2,   3 ]  ← 'e' matches! LCS = "ace" (length 3) 🎉
```

### **Final Answer: `dp[5][3] = 3`** ✅

---

## Dry Run (Bottom-Up): `text1 = "abc", text2 = "abc"`

Expected answer: **3** (LCS = `"abc"`)

```
        ""    a    b    c
  ""  i=0 [ 0,   0,   0,   0 ]
  a   i=1 [ 0,   1,   1,   1 ]   ← 'a'=='a' match at j=1
  b   i=2 [ 0,   1,   2,   2 ]   ← 'b'=='b' match at j=2
  c   i=3 [ 0,   1,   2,   3 ]   ← 'c'=='c' match at j=3
```

All characters match → diagonal fills up perfectly → **`dp[3][3] = 3`** ✅

---

## Dry Run (Bottom-Up): `text1 = "abc", text2 = "def"`

Expected answer: **0** (no common characters at all)

```
        ""    d    e    f
  ""  i=0 [ 0,   0,   0,   0 ]
  a   i=1 [ 0,   0,   0,   0 ]   ← 'a' doesn't match d/e/f
  b   i=2 [ 0,   0,   0,   0 ]   ← 'b' doesn't match d/e/f
  c   i=3 [ 0,   0,   0,   0 ]   ← 'c' doesn't match d/e/f
```

No matches ever → table stays all zeros → **`dp[3][3] = 0`** ✅

---

## Understanding the DP Table Visually

Each cell `dp[i][j]` answers: **"What is the LCS length using the first `i` chars of text1 and first `j` chars of text2?"**

The three arrows that fill each cell:

```
dp[i-1][j-1]  dp[i-1][j]
     ↘             ↓
        dp[i][j] ←── dp[i][j-1]
```

- **↘ Diagonal** (`dp[i-1][j-1] + 1`): used when characters **match** — we extend the LCS
- **↓ From above** (`dp[i-1][j]`): skip current char of text1
- **← From left** (`dp[i][j-1]`): skip current char of text2

When chars don't match, we take `max(↓, ←)` — the best we can do by skipping one character.

---

## Space-Optimized Bottom-Up — O(n) Space

### Key Insight

Each row `i` only depends on row `i-1`. So we don't need the full 2D table — just **two rows** (previous and current).

We can even optimize to **one row** with a single variable to track the diagonal.

### Code (Python) — Two Rows

```python
def longestCommonSubsequence(text1, text2):
    m, n = len(text1), len(text2)
    prev = [0] * (n + 1)

    for i in range(1, m + 1):
        curr = [0] * (n + 1)
        for j in range(1, n + 1):
            if text1[i - 1] == text2[j - 1]:
                curr[j] = 1 + prev[j - 1]
            else:
                curr[j] = max(prev[j], curr[j - 1])
        prev = curr

    return prev[n]
```

### Code (JavaScript) — Two Rows

```javascript
var longestCommonSubsequence = function(text1, text2) {
    const m = text1.length, n = text2.length;
    let prev = new Array(n + 1).fill(0);

    for (let i = 1; i <= m; i++) {
        const curr = new Array(n + 1).fill(0);
        for (let j = 1; j <= n; j++) {
            if (text1[i - 1] === text2[j - 1]) {
                curr[j] = 1 + prev[j - 1];
            } else {
                curr[j] = Math.max(prev[j], curr[j - 1]);
            }
        }
        prev = curr;
    }

    return prev[n];
};
```

---

## Complexity Comparison — All Approaches

| Approach | Time Complexity | Space Complexity |
|---|---|---|
| Brute Force (recursion) | O(2^(m+n)) — exponential | O(m+n) call stack |
| Top-Down DP (memo) | O(m × n) | O(m × n) for memo + call stack |
| Bottom-Up DP (2D table) | O(m × n) | O(m × n) |
| **Bottom-Up DP (space-optimized)** | **O(m × n)** | **O(min(m, n))** ← best! |

> Where `m` = len(text1), `n` = len(text2).

---

### Key Takeaways

1. **Subsequence ≠ Substring** — subsequence can skip characters, substring must be contiguous
2. **Two choices at mismatch** — skip from text1 OR skip from text2, take the max
3. **Match = diagonal + 1** — when characters match, extend the LCS from the diagonal cell
4. **The DP table builds knowledge** — each cell uses previously solved smaller subproblems
5. **Space optimization** — since each row only needs the previous row, we can reduce from O(m×n) to O(n)
