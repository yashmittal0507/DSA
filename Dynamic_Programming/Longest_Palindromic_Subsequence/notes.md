### [Longest Palindromic Subsequence: LeetCode 516](https://leetcode.com/problems/longest-palindromic-subsequence/description/)

---

## Understanding the Problem

Given a string `s`, find the length of the **longest palindromic subsequence** in it.

**What is a subsequence?**
A subsequence is derived by **deleting some (or no) characters without changing the relative order** of the remaining characters.

Example: `"ace"` is a subsequence of `"abcde"` — we deleted `b` and `d`, but `a`, `c`, `e` still appear **in order**.

**What is a palindrome?**
A string that reads the **same forwards and backwards**.

Examples: `"aba"`, `"abba"`, `"a"`, `"bb"` are palindromes.

**What is a palindromic subsequence?**
A subsequence that is also a palindrome.

**LeetCode Examples:**

| # | s | Longest Palindromic Subsequence | Answer |
|---|---|--------------------------------|--------|
| 1 | `"bbbab"` | `"bbbb"` | **4** |
| 2 | `"cbbd"` | `"bb"` | **2** |

> **Example 1 Explanation:** `"bbbab"` → We can pick `b` at index 0, `b` at index 1, `b` at index 2, and `b` at index 4 → `"bbbb"` which is a palindrome of length 4.

> **Example 2 Explanation:** `"cbbd"` → We can pick `b` at index 1 and `b` at index 2 → `"bb"` which is a palindrome of length 2.

**Constraints:**
- `1 <= s.length <= 1000`
- `s` consists only of lowercase English letters.

---

## How did we arrive at the approach?

### Step 1: Let's think with an example

Take `s = "bbbab"`. We want the longest subsequence that reads the same forwards and backwards.

Let's try to think about what makes a subsequence palindromic:
- A palindrome has the **same characters** on the **left and right ends**.
- If we look at `s = "bbbab"`, the **first** character is `'b'` and the **last** character is `'b'` — they **match**!
- Since both ends are the same, they can **both** be part of our palindrome. Now we only need to find the longest palindromic subsequence in the **middle part** `"bba"`.

What if the ends **don't** match? Take `s = "cbbd"`:
- First character = `'c'`, Last character = `'d'` — they **don't match**.
- We can't use BOTH of them in our palindrome (a palindrome needs matching ends).
- So we have two choices:
  - **Skip the first character** → find LPS in `"bbd"`
  - **Skip the last character** → find LPS in `"cbb"`
  - Take the **maximum** of both options.

### Step 2: Building the Intuition

Let's define `LPS(i, j)` = length of the longest palindromic subsequence in `s[i..j]` (from index `i` to index `j`, inclusive).

Let's trace through `s = "bbbab"`:

```
Full string: b b b a b
             i=0       j=4

s[0] = 'b', s[4] = 'b' → They MATCH! ✅
So both 'b's are part of the palindrome.
LPS(0,4) = 2 + LPS(1,3)     ← +2 because we include BOTH ends

Now solve LPS(1,3) for "bba":
s[1] = 'b', s[3] = 'a' → They DON'T match ❌
LPS(1,3) = max(LPS(2,3), LPS(1,2))

  LPS(2,3) for "ba": s[2]='b', s[3]='a' → DON'T match ❌
    = max(LPS(3,3), LPS(2,2))
    = max(1, 1) = 1     ← single chars are palindromes of length 1

  LPS(1,2) for "bb": s[1]='b', s[2]='b' → MATCH ✅
    = 2 + LPS(2,1)
    = 2 + 0 = 2         ← LPS(2,1): i > j means empty string, return 0

LPS(1,3) = max(1, 2) = 2

LPS(0,4) = 2 + 2 = 4 ✅  (the palindrome is "bbbb")
```

### Step 3: The Recurrence

From our example, we can see the pattern clearly:

```
LPS(i, j) =
  Base cases:
    if i > j:        return 0             ← empty substring
    if i == j:       return 1             ← single character is always a palindrome

  Recursive cases:
    if s[i] == s[j]: 2 + LPS(i+1, j-1)   ← both ends match, include both, solve middle
    else:            max(LPS(i+1, j), LPS(i, j-1))  ← skip one end, try both options
```

**Why `+2` when characters match?** Because we're including **both** the left and right characters in our palindrome, so we add 2 (not 1).

**Why `max()` when they don't match?** Same logic as LCS — we don't know which character to skip, so we try both and take the better result.

---

## Brute Force (Recursion)

### Algorithm

```
function LPS(s, i, j):
    if i > j:  return 0                    ← crossed pointers, empty
    if i == j: return 1                    ← single character palindrome

    if s[i] == s[j]:
        return 2 + LPS(s, i+1, j-1)       ← match! include both ends
    else:
        return max(LPS(s, i+1, j), LPS(s, i, j-1))  ← skip one end
```

### Code (JavaScript) — with line-by-line explanation

```javascript
var longestPalindromeSubseq = function(s) {
    // Main function just kicks off recursion from full string
    // i=0 (start), j=s.length-1 (end)
    return lps(s, 0, s.length - 1);
};

function lps(s, i, j) {
    // BASE CASE 1: i crossed past j → empty substring, no palindrome possible
    if (i > j) return 0;

    // BASE CASE 2: single character → it's a palindrome of length 1
    if (i === j) return 1;

    // CASE 1: First and last characters match
    if (s[i] === s[j]) {
        // Both characters are part of the palindrome (+2)
        // Now solve for the remaining middle portion s[i+1..j-1]
        return 2 + lps(s, i + 1, j - 1);
    } else {
        // CASE 2: First and last characters don't match
        // Option A: Skip the first character → solve s[i+1..j]
        // Option B: Skip the last character  → solve s[i..j-1]
        // Take whichever gives a longer palindromic subsequence
        return Math.max(lps(s, i + 1, j), lps(s, i, j - 1));
    }
}
```

### Code (Python) — with line-by-line explanation

```python
def longestPalindromeSubseq(s: str) -> int:
    # Start recursion with full string boundaries
    return lps(s, 0, len(s) - 1)

def lps(s, i, j):
    # BASE CASE 1: i passed j → no characters left → length 0
    if i > j:
        return 0

    # BASE CASE 2: single character is always a palindrome of length 1
    if i == j:
        return 1

    # If first and last characters of current range match
    if s[i] == s[j]:
        # Include both in palindrome (+2), recurse on middle
        return 2 + lps(s, i + 1, j - 1)
    else:
        # They don't match — try skipping each one and take the best
        return max(lps(s, i + 1, j), lps(s, i, j - 1))
```

### Why is this slow?

Each non-matching call branches into **two** recursive calls, creating an exponential tree.

**Time:** O(2^n) — exponential!
**Space:** O(n) — recursion stack depth

---

## Dry Run (Brute Force): `s = "bbbab"`

Expected answer: **4** (LPS = `"bbbb"`)

> `i` = left pointer, `j` = right pointer into string `s = "bbbab"`

```
LPS(0, 4): s[0]='b', s[4]='b' → MATCH ✅
  → 2 + LPS(1, 3)

  LPS(1, 3): s[1]='b', s[3]='a' → MISMATCH ❌
    → max(LPS(2, 3), LPS(1, 2))

    LPS(2, 3): s[2]='b', s[3]='a' → MISMATCH ❌
      → max(LPS(3, 3), LPS(2, 2))

      LPS(3, 3): i == j → single char 'a' → return 1
      LPS(2, 2): i == j → single char 'b' → return 1

    LPS(2, 3) = max(1, 1) = 1

    LPS(1, 2): s[1]='b', s[2]='b' → MATCH ✅
      → 2 + LPS(2, 1)

      LPS(2, 1): i > j → return 0  (crossed pointers, empty)

    LPS(1, 2) = 2 + 0 = 2

  LPS(1, 3) = max(1, 2) = 2

LPS(0, 4) = 2 + 2 = 4 ✅
```

**Tracing the palindrome:** LPS(0,4) matched `b..b`, LPS(1,2) matched `bb` → palindrome = `"bbbb"` ✅

---

## Dry Run (Brute Force): `s = "cbbd"`

Expected answer: **2** (LPS = `"bb"`)

```
LPS(0, 3): s[0]='c', s[3]='d' → MISMATCH ❌
  → max(LPS(1, 3), LPS(0, 2))

  LPS(1, 3): s[1]='b', s[3]='d' → MISMATCH ❌
    → max(LPS(2, 3), LPS(1, 2))

    LPS(2, 3): s[2]='b', s[3]='d' → MISMATCH ❌
      → max(LPS(3, 3), LPS(2, 2))

      LPS(3, 3): i == j → single char 'd' → return 1
      LPS(2, 2): i == j → single char 'b' → return 1

    LPS(2, 3) = max(1, 1) = 1

    LPS(1, 2): s[1]='b', s[2]='b' → MATCH ✅
      → 2 + LPS(2, 1)

      LPS(2, 1): i > j → return 0

    LPS(1, 2) = 2 + 0 = 2

  LPS(1, 3) = max(1, 2) = 2

  LPS(0, 2): s[0]='c', s[2]='b' → MISMATCH ❌
    → max(LPS(1, 2), LPS(0, 1))

    LPS(1, 2): already computed above = 2  ← (but brute force recomputes it!)

      s[1]='b', s[2]='b' → MATCH ✅
      → 2 + LPS(2, 1) = 2 + 0 = 2

    LPS(0, 1): s[0]='c', s[1]='b' → MISMATCH ❌
      → max(LPS(1, 1), LPS(0, 0))

      LPS(1, 1): i == j → return 1
      LPS(0, 0): i == j → return 1

    LPS(0, 1) = max(1, 1) = 1

  LPS(0, 2) = max(2, 1) = 2

LPS(0, 3) = max(2, 2) = 2 ✅
```

**Notice:** `LPS(1, 2)` was computed **twice** — once from `LPS(1, 3)` and once from `LPS(0, 2)`. This is the **overlapping subproblems** that DP fixes!

---

## Optimized: DP Top-Down (Memoization)

### Why is the brute force slow?

In the dry run above, `LPS(1, 2)` was computed **twice**. For larger strings, the **same subproblems get recomputed thousands of times**.

The fix: **before computing any `LPS(i, j)`, check if we already have the answer saved. If yes, return it instantly. If no, compute it and save it.**

### Why a 2D memo?

Our recursive function depends on **two inputs**:
1. **`i`** — left boundary of current substring (0 to n-1)
2. **`j`** — right boundary of current substring (0 to n-1)

So we need a **2D table** of size `n × n`:

```
memo[i][j] = "what is the LPS length for substring s[i..j]?"

-1 means "not computed yet"
```

### What changes from brute force?

Only **3 lines** are added:

```
// BEFORE the recursive logic — check if already computed
if (memo[i][j] !== -1) return memo[i][j];       // ← cache HIT, skip!

// ... same logic as before ...

// AFTER computing — save the answer before returning
memo[i][j] = result;                              // ← save for future use
```

### Algorithm (Top-Down DP)

```
Create a 2D array: memo of size n × n, filled with -1

function LPS(s, i, j):

    BASE CASES:
    if i > j:  return 0
    if i == j: return 1

    MEMO CHECK (new!):
    if memo[i][j] !== -1:
        return memo[i][j]                // already computed, skip!

    RECURSIVE CASE (same as brute force):
    if s[i] == s[j]:
        result = 2 + LPS(s, i+1, j-1)
    else:
        result = max(LPS(s, i+1, j), LPS(s, i, j-1))

    SAVE TO MEMO (new!):
    memo[i][j] = result

    return result
```

### Code (JavaScript) — with line-by-line explanation

```javascript
var longestPalindromeSubseq = function(s) {
    const n = s.length;
    // Create n×n memo table filled with -1 (meaning "not computed yet")
    // memo[i][j] will store LPS length of substring s[i..j]
    const memo = Array.from({ length: n }, () => new Array(n).fill(-1));

    // Helper function: returns LPS length for s[i..j]
    const lps = (i, j) => {
        // BASE CASE 1: crossed pointers → empty substring → 0
        if (i > j) return 0;

        // BASE CASE 2: single character → always a palindrome of length 1
        if (i === j) return 1;

        // MEMO CHECK: if we already computed this subproblem, return saved result
        // This is what prevents exponential recomputation!
        if (memo[i][j] !== -1) return memo[i][j];

        // CASE 1: Characters at both ends match
        if (s[i] === s[j]) {
            // Both ends are part of palindrome (+2), solve the middle
            memo[i][j] = 2 + lps(i + 1, j - 1);
        } else {
            // CASE 2: Characters don't match — try skipping each end
            // lps(i+1, j) → skip left character
            // lps(i, j-1) → skip right character
            // Take the maximum
            memo[i][j] = Math.max(lps(i + 1, j), lps(i, j - 1));
        }

        // Return the computed and saved result
        return memo[i][j];
    };

    // Start with the full string: from index 0 to n-1
    return lps(0, n - 1);
};
```

### Code (Python) — with line-by-line explanation

```python
def longestPalindromeSubseq(s: str) -> int:
    n = len(s)
    # Create n×n memo table filled with -1
    # memo[i][j] = LPS length for s[i..j], -1 = not yet computed
    memo = [[-1] * n for _ in range(n)]

    def lps(i, j):
        # BASE CASE 1: pointers crossed → empty substring
        if i > j:
            return 0

        # BASE CASE 2: single character → palindrome of length 1
        if i == j:
            return 1

        # MEMO CHECK: return cached result if available
        if memo[i][j] != -1:
            return memo[i][j]

        # If both ends of current substring match
        if s[i] == s[j]:
            # Include both ends (+2) and solve the middle
            memo[i][j] = 2 + lps(i + 1, j - 1)
        else:
            # Skip one end, try both, take the best
            memo[i][j] = max(lps(i + 1, j), lps(i, j - 1))

        return memo[i][j]

    # Solve for the entire string
    return lps(0, n - 1)
```

| Approach | Time Complexity | Space Complexity |
|----------|----------------|------------------|
| Brute Force | O(2^n) — exponential | O(n) call stack |
| **Top-Down DP** | **O(n²)** | **O(n²)** for memo + call stack |

---

## Dry Run (Top-Down DP): `s = "bbbab"`

Expected answer: **4** (LPS = `"bbbb"`)

**Starting state:** `memo` = 5×5 array, all `-1`

```
          j=0(b)  j=1(b)  j=2(b)  j=3(a)  j=4(b)
  i=0(b) [  -1,    -1,     -1,     -1,     -1  ]
  i=1(b) [  -1,    -1,     -1,     -1,     -1  ]
  i=2(b) [  -1,    -1,     -1,     -1,     -1  ]
  i=3(a) [  -1,    -1,     -1,     -1,     -1  ]
  i=4(b) [  -1,    -1,     -1,     -1,     -1  ]
```

---

### 🟢 CALL 1: `lps(0, 4)`

- **Substring:** `s[0..4]` = `"bbbab"`
- **Comparing:** s[0]='b' vs s[4]='b'
- **Check memo[0][4]:** -1 ❌ Not computed yet
- **'b' == 'b' ✅ MATCH!** → `memo[0][4] = 2 + lps(1, 3)`
- We need to compute `lps(1, 3)` first...

---

### 🟢 CALL 2: `lps(1, 3)`

- **Substring:** `s[1..3]` = `"bba"`
- **Comparing:** s[1]='b' vs s[3]='a'
- **Check memo[1][3]:** -1 ❌ Not computed yet
- **'b' != 'a' ❌ MISMATCH** → `memo[1][3] = max(lps(2, 3), lps(1, 2))`
- We need to compute `lps(2, 3)` first...

---

### 🟢 CALL 3: `lps(2, 3)`

- **Substring:** `s[2..3]` = `"ba"`
- **Comparing:** s[2]='b' vs s[3]='a'
- **Check memo[2][3]:** -1 ❌ Not computed yet
- **'b' != 'a' ❌ MISMATCH** → `memo[2][3] = max(lps(3, 3), lps(2, 2))`

---

### 🟢 CALL 4: `lps(3, 3)`

- **i == j** → single character `'a'` → **base case** → return **1**

---

### 🟢 CALL 5: `lps(2, 2)`

- **i == j** → single character `'b'` → **base case** → return **1**

---

#### ⬅️ Back to CALL 3: `lps(2, 3)`

- `max(lps(3,3), lps(2,2))` = `max(1, 1)` = **1**
- 💾 **Save:** `memo[2][3] = 1`
- → return **1**

**Memo state after CALL 3:**
```
          j=0(b)  j=1(b)  j=2(b)  j=3(a)  j=4(b)
  i=2(b) [  -1,    -1,     -1,      1,     -1  ]    ← memo[2][3] = 1
```

---

Now back in CALL 2, we got `lps(2, 3) = 1`. Now we need `lps(1, 2)`:

### 🟢 CALL 6: `lps(1, 2)`

- **Substring:** `s[1..2]` = `"bb"`
- **Comparing:** s[1]='b' vs s[2]='b'
- **Check memo[1][2]:** -1 ❌ Not computed yet
- **'b' == 'b' ✅ MATCH!** → `memo[1][2] = 2 + lps(2, 1)`

### 🟢 CALL 7: `lps(2, 1)`

- **i > j** (2 > 1) → crossed pointers → **base case** → return **0**

#### ⬅️ Back to CALL 6: `lps(1, 2)`

- `2 + lps(2, 1)` = `2 + 0` = **2**
- 💾 **Save:** `memo[1][2] = 2`
- → return **2**

**Memo state after CALL 6:**
```
          j=0(b)  j=1(b)  j=2(b)  j=3(a)  j=4(b)
  i=1(b) [  -1,    -1,      2,     -1,     -1  ]    ← memo[1][2] = 2
  i=2(b) [  -1,    -1,     -1,      1,     -1  ]
```

---

#### ⬅️ Back to CALL 2: `lps(1, 3)`

- `max(lps(2,3), lps(1,2))` = `max(1, 2)` = **2**
- 💾 **Save:** `memo[1][3] = 2`
- → return **2**

---

#### ⬅️ Back to CALL 1: `lps(0, 4)`

- `2 + lps(1, 3)` = `2 + 2` = **4**
- 💾 **Save:** `memo[0][4] = 4`
- → return **4** ✅ **Correct!**

---

### Final memo state

```
          j=0(b)  j=1(b)  j=2(b)  j=3(a)  j=4(b)
  i=0(b) [  -1,    -1,     -1,     -1,      4  ]
  i=1(b) [  -1,    -1,      2,      2,     -1  ]
  i=2(b) [  -1,    -1,     -1,      1,     -1  ]
  i=3(a) [  -1,    -1,     -1,     -1,     -1  ]
  i=4(b) [  -1,    -1,     -1,     -1,     -1  ]
```

| Key | Meaning | Value |
|-----|---------|-------|
| `memo[0][4]` | LPS of `"bbbab"` | **4** (`"bbbb"`) |
| `memo[1][3]` | LPS of `"bba"` | **2** (`"bb"`) |
| `memo[1][2]` | LPS of `"bb"` | **2** (`"bb"`) |
| `memo[2][3]` | LPS of `"ba"` | **1** (`"b"` or `"a"`) |

> Not all cells were filled! Top-down only computes what's **actually needed**. That's an advantage over bottom-up, which fills every cell.

---

## Dry Run (Top-Down DP): `s = "cbbd"`

Expected answer: **2** (LPS = `"bb"`)

**Starting state:** `memo` = 4×4 array, all `-1`

```
          j=0(c)  j=1(b)  j=2(b)  j=3(d)
  i=0(c) [  -1,    -1,     -1,     -1  ]
  i=1(b) [  -1,    -1,     -1,     -1  ]
  i=2(b) [  -1,    -1,     -1,     -1  ]
  i=3(d) [  -1,    -1,     -1,     -1  ]
```

---

### 🟢 CALL 1: `lps(0, 3)`

- **Substring:** `"cbbd"`
- s[0]='c' vs s[3]='d' → **MISMATCH ❌**
- Check memo[0][3]: -1 ❌
- → `memo[0][3] = max(lps(1, 3), lps(0, 2))`
- Compute `lps(1, 3)` first...

---

### 🟢 CALL 2: `lps(1, 3)`

- **Substring:** `"bbd"`
- s[1]='b' vs s[3]='d' → **MISMATCH ❌**
- Check memo[1][3]: -1 ❌
- → `memo[1][3] = max(lps(2, 3), lps(1, 2))`

---

### 🟢 CALL 3: `lps(2, 3)`

- **Substring:** `"bd"`
- s[2]='b' vs s[3]='d' → **MISMATCH ❌**
- Check memo[2][3]: -1 ❌
- → `max(lps(3, 3), lps(2, 2))`
- `lps(3, 3)`: i == j → return **1** (single char 'd')
- `lps(2, 2)`: i == j → return **1** (single char 'b')
- `max(1, 1)` = **1**
- 💾 **Save:** `memo[2][3] = 1`
- → return **1**

---

### 🟢 CALL 4: `lps(1, 2)`

- **Substring:** `"bb"`
- s[1]='b' vs s[2]='b' → **MATCH ✅**
- Check memo[1][2]: -1 ❌
- → `2 + lps(2, 1)`
- `lps(2, 1)`: i > j → return **0**
- `2 + 0` = **2**
- 💾 **Save:** `memo[1][2] = 2`
- → return **2**

---

#### ⬅️ Back to CALL 2: `lps(1, 3)`

- `max(lps(2,3), lps(1,2))` = `max(1, 2)` = **2**
- 💾 **Save:** `memo[1][3] = 2`
- → return **2**

---

Now back in CALL 1, we got `lps(1, 3) = 2`. Now we need `lps(0, 2)`:

### 🟢 CALL 5: `lps(0, 2)`

- **Substring:** `"cbb"`
- s[0]='c' vs s[2]='b' → **MISMATCH ❌**
- Check memo[0][2]: -1 ❌
- → `max(lps(1, 2), lps(0, 1))`

### 🟢 `lps(1, 2)`:

- **Check memo[1][2]:** ✅ **CACHE HIT! memo[1][2] = 2** → return **2** immediately! 🎉

> **💡 This is the key moment!** In brute force, we would recompute `lps(1,2)` from scratch. With memoization, we just return the saved value **instantly**!

### 🟢 CALL 6: `lps(0, 1)`

- **Substring:** `"cb"`
- s[0]='c' vs s[1]='b' → **MISMATCH ❌**
- Check memo[0][1]: -1 ❌
- → `max(lps(1, 1), lps(0, 0))`
- `lps(1, 1)`: i == j → return **1**
- `lps(0, 0)`: i == j → return **1**
- `max(1, 1)` = **1**
- 💾 **Save:** `memo[0][1] = 1`
- → return **1**

---

#### ⬅️ Back to CALL 5: `lps(0, 2)`

- `max(lps(1,2), lps(0,1))` = `max(2, 1)` = **2**
- 💾 **Save:** `memo[0][2] = 2`
- → return **2**

---

#### ⬅️ Back to CALL 1: `lps(0, 3)`

- `max(lps(1,3), lps(0,2))` = `max(2, 2)` = **2**
- 💾 **Save:** `memo[0][3] = 2`
- → return **2** ✅ **Correct!**

---

### Final memo state

```
          j=0(c)  j=1(b)  j=2(b)  j=3(d)
  i=0(c) [  -1,     1,      2,      2  ]
  i=1(b) [  -1,    -1,      2,      2  ]
  i=2(b) [  -1,    -1,     -1,      1  ]
  i=3(d) [  -1,    -1,     -1,     -1  ]
```

| Key | Meaning | Value |
|-----|---------|-------|
| `memo[0][3]` | LPS of `"cbbd"` | **2** (`"bb"`) |
| `memo[1][3]` | LPS of `"bbd"` | **2** (`"bb"`) |
| `memo[0][2]` | LPS of `"cbb"` | **2** (`"bb"`) |
| `memo[1][2]` | LPS of `"bb"` | **2** (`"bb"`) ← **cache hit saved recomputation!** |
| `memo[2][3]` | LPS of `"bd"` | **1** (`"b"` or `"d"`) |
| `memo[0][1]` | LPS of `"cb"` | **1** (`"c"` or `"b"`) |

---

## Bottom-Up DP (Tabulation)

### From Top-Down to Bottom-Up: What Changes?

In **top-down**, we start with the big problem `lps(0, n-1)` and break it into smaller ones.

In **bottom-up**, we flip the direction — we solve the **smallest subproblems first** (single characters, then 2-char substrings, then 3-char, etc.) and build up to the full string. No recursion, no call stack, just loops and a table.

> [!TIP]
> Both approaches give the **exact same answer** with the **same time complexity** O(n²). Bottom-up avoids recursion overhead. But **top-down is perfectly fine** for interviews and LeetCode.

### The 2D DP Table

```
dp[i][j] = length of longest palindromic subsequence in s[i..j]
```

- **Size:** `n × n`
- **Base case:** `dp[i][i] = 1` for all `i` (every single character is a palindrome)
- **Fill order:** We must fill by **increasing substring length** (length 1 → 2 → 3 → ... → n), because `dp[i][j]` depends on `dp[i+1][j-1]`, `dp[i+1][j]`, and `dp[i][j-1]` — all of which are **smaller** substrings.

### Why fill by increasing length?

```
To compute dp[i][j], we need:
  - dp[i+1][j-1]  → shorter substring (both ends shrunk)
  - dp[i+1][j]    → shorter substring (left end shrunk)
  - dp[i][j-1]    → shorter substring (right end shrunk)

All three are substrings SHORTER than s[i..j].
So if we solve all shorter substrings first, we'll always have the values we need!
```

### The Core Logic

```
for length from 2 to n:            ← try all substring lengths
  for i from 0 to n-length:        ← try all starting positions
    j = i + length - 1             ← ending position

    if s[i] == s[j]:
        dp[i][j] = 2 + dp[i+1][j-1]    ← both ends match
    else:
        dp[i][j] = max(dp[i+1][j], dp[i][j-1])  ← skip one end
```

### Algorithm

```
1. Create 2D array dp of size n × n, initialized to 0
2. Set dp[i][i] = 1 for all i (base case: single characters)
3. For length from 2 to n:
     For i from 0 to n-length:
       j = i + length - 1
       if s[i] == s[j]:
           dp[i][j] = 2 + dp[i+1][j-1]
       else:
           dp[i][j] = max(dp[i+1][j], dp[i][j-1])
4. Return dp[0][n-1]
```

### Code (JavaScript) — with line-by-line explanation

```javascript
var longestPalindromeSubseq = function(s) {
    const n = s.length;

    // Create n×n table initialized to 0
    // dp[i][j] = LPS length of s[i..j]
    const dp = Array.from({ length: n }, () => new Array(n).fill(0));

    // BASE CASE: every single character is a palindrome of length 1
    for (let i = 0; i < n; i++) {
        dp[i][i] = 1;
    }

    // Fill table for increasing substring lengths (2, 3, ..., n)
    for (let len = 2; len <= n; len++) {
        // Try every starting index 'i' for a substring of this length
        for (let i = 0; i <= n - len; i++) {
            // Compute ending index 'j' from start 'i' and length 'len'
            const j = i + len - 1;

            if (s[i] === s[j]) {
                // Both ends match → include both (+2) + palindrome in the middle
                // dp[i+1][j-1] is the LPS of the middle part (already computed, shorter length)
                dp[i][j] = 2 + dp[i + 1][j - 1];
            } else {
                // Ends don't match → best of skipping left or skipping right
                // dp[i+1][j] = LPS without the left character (already computed)
                // dp[i][j-1] = LPS without the right character (already computed)
                dp[i][j] = Math.max(dp[i + 1][j], dp[i][j - 1]);
            }
        }
    }

    // dp[0][n-1] = LPS of the entire string s[0..n-1]
    return dp[0][n - 1];
};
```

### Code (Python) — with line-by-line explanation

```python
def longestPalindromeSubseq(s: str) -> int:
    n = len(s)

    # Create n×n table, all zeros
    dp = [[0] * n for _ in range(n)]

    # BASE CASE: single characters → palindrome of length 1
    for i in range(n):
        dp[i][i] = 1

    # Fill for increasing substring lengths
    for length in range(2, n + 1):
        for i in range(n - length + 1):
            j = i + length - 1   # ending index

            if s[i] == s[j]:
                # Both ends match → 2 + middle palindrome
                dp[i][j] = 2 + dp[i + 1][j - 1]
            else:
                # Don't match → best of skipping one end
                dp[i][j] = max(dp[i + 1][j], dp[i][j - 1])

    return dp[0][n - 1]
```

---

## Dry Run (Bottom-Up): `s = "bbbab"`

Expected answer: **4** (LPS = `"bbbb"`)

> n = 5. We build a 5×5 table.

### Step 1: Base Case — Single characters (length = 1)

Every character is a palindrome of length 1: `dp[i][i] = 1`

```
          j=0(b)  j=1(b)  j=2(b)  j=3(a)  j=4(b)
  i=0(b) [   1,     0,      0,      0,      0  ]
  i=1(b) [   0,     1,      0,      0,      0  ]
  i=2(b) [   0,     0,      1,      0,      0  ]
  i=3(a) [   0,     0,      0,      1,      0  ]
  i=4(b) [   0,     0,      0,      0,      1  ]
```

---

### Step 2: Length = 2 (substrings of length 2)

We check all substrings of length 2: `"bb"`, `"bb"`, `"ba"`, `"ab"`

**i=0, j=1:** `s[0]='b'`, `s[1]='b'` → MATCH ✅ → `dp[0][1] = 2 + dp[1][0] = 2 + 0 = 2`
**i=1, j=2:** `s[1]='b'`, `s[2]='b'` → MATCH ✅ → `dp[1][2] = 2 + dp[2][1] = 2 + 0 = 2`
**i=2, j=3:** `s[2]='b'`, `s[3]='a'` → MISMATCH ❌ → `dp[2][3] = max(dp[3][3], dp[2][2]) = max(1, 1) = 1`
**i=3, j=4:** `s[3]='a'`, `s[4]='b'` → MISMATCH ❌ → `dp[3][4] = max(dp[4][4], dp[3][3]) = max(1, 1) = 1`

```
          j=0(b)  j=1(b)  j=2(b)  j=3(a)  j=4(b)
  i=0(b) [   1,     2,      0,      0,      0  ]
  i=1(b) [   0,     1,      2,      0,      0  ]
  i=2(b) [   0,     0,      1,      1,      0  ]
  i=3(a) [   0,     0,      0,      1,      1  ]
  i=4(b) [   0,     0,      0,      0,      1  ]
```

---

### Step 3: Length = 3 (substrings of length 3)

Substrings: `"bbb"`, `"bba"`, `"bab"`

**i=0, j=2:** `s[0]='b'`, `s[2]='b'` → MATCH ✅ → `dp[0][2] = 2 + dp[1][1] = 2 + 1 = 3`
**i=1, j=3:** `s[1]='b'`, `s[3]='a'` → MISMATCH ❌ → `dp[1][3] = max(dp[2][3], dp[1][2]) = max(1, 2) = 2`
**i=2, j=4:** `s[2]='b'`, `s[4]='b'` → MATCH ✅ → `dp[2][4] = 2 + dp[3][3] = 2 + 1 = 3`

```
          j=0(b)  j=1(b)  j=2(b)  j=3(a)  j=4(b)
  i=0(b) [   1,     2,      3,      0,      0  ]
  i=1(b) [   0,     1,      2,      2,      0  ]
  i=2(b) [   0,     0,      1,      1,      3  ]
  i=3(a) [   0,     0,      0,      1,      1  ]
  i=4(b) [   0,     0,      0,      0,      1  ]
```

---

### Step 4: Length = 4 (substrings of length 4)

Substrings: `"bbba"`, `"bbab"`

**i=0, j=3:** `s[0]='b'`, `s[3]='a'` → MISMATCH ❌ → `dp[0][3] = max(dp[1][3], dp[0][2]) = max(2, 3) = 3`
**i=1, j=4:** `s[1]='b'`, `s[4]='b'` → MATCH ✅ → `dp[1][4] = 2 + dp[2][3] = 2 + 1 = 3`

```
          j=0(b)  j=1(b)  j=2(b)  j=3(a)  j=4(b)
  i=0(b) [   1,     2,      3,      3,      0  ]
  i=1(b) [   0,     1,      2,      2,      3  ]
  i=2(b) [   0,     0,      1,      1,      3  ]
  i=3(a) [   0,     0,      0,      1,      1  ]
  i=4(b) [   0,     0,      0,      0,      1  ]
```

---

### Step 5: Length = 5 (full string)

Substring: `"bbbab"`

**i=0, j=4:** `s[0]='b'`, `s[4]='b'` → MATCH ✅ → `dp[0][4] = 2 + dp[1][3] = 2 + 2 = 4`

```
          j=0(b)  j=1(b)  j=2(b)  j=3(a)  j=4(b)
  i=0(b) [   1,     2,      3,      3,      4  ]  ← dp[0][4] = 4 🎉
  i=1(b) [   0,     1,      2,      2,      3  ]
  i=2(b) [   0,     0,      1,      1,      3  ]
  i=3(a) [   0,     0,      0,      1,      1  ]
  i=4(b) [   0,     0,      0,      0,      1  ]
```

### **Final Answer: `dp[0][4] = 4`** ✅ (LPS = `"bbbb"`)

---

## Dry Run (Bottom-Up): `s = "cbbd"`

Expected answer: **2** (LPS = `"bb"`)

> n = 4. We build a 4×4 table.

### Step 1: Base Case — `dp[i][i] = 1`

```
          j=0(c)  j=1(b)  j=2(b)  j=3(d)
  i=0(c) [   1,     0,      0,      0  ]
  i=1(b) [   0,     1,      0,      0  ]
  i=2(b) [   0,     0,      1,      0  ]
  i=3(d) [   0,     0,      0,      1  ]
```

### Step 2: Length = 2

**i=0, j=1:** `'c'` vs `'b'` → MISMATCH ❌ → `max(dp[1][1], dp[0][0]) = max(1, 1) = 1`
**i=1, j=2:** `'b'` vs `'b'` → MATCH ✅ → `2 + dp[2][1] = 2 + 0 = 2`
**i=2, j=3:** `'b'` vs `'d'` → MISMATCH ❌ → `max(dp[3][3], dp[2][2]) = max(1, 1) = 1`

```
          j=0(c)  j=1(b)  j=2(b)  j=3(d)
  i=0(c) [   1,     1,      0,      0  ]
  i=1(b) [   0,     1,      2,      0  ]
  i=2(b) [   0,     0,      1,      1  ]
  i=3(d) [   0,     0,      0,      1  ]
```

### Step 3: Length = 3

**i=0, j=2:** `'c'` vs `'b'` → MISMATCH ❌ → `max(dp[1][2], dp[0][1]) = max(2, 1) = 2`
**i=1, j=3:** `'b'` vs `'d'` → MISMATCH ❌ → `max(dp[2][3], dp[1][2]) = max(1, 2) = 2`

```
          j=0(c)  j=1(b)  j=2(b)  j=3(d)
  i=0(c) [   1,     1,      2,      0  ]
  i=1(b) [   0,     1,      2,      2  ]
  i=2(b) [   0,     0,      1,      1  ]
  i=3(d) [   0,     0,      0,      1  ]
```

### Step 4: Length = 4 (full string)

**i=0, j=3:** `'c'` vs `'d'` → MISMATCH ❌ → `max(dp[1][3], dp[0][2]) = max(2, 2) = 2`

```
          j=0(c)  j=1(b)  j=2(b)  j=3(d)
  i=0(c) [   1,     1,      2,      2  ]  ← dp[0][3] = 2 🎉
  i=1(b) [   0,     1,      2,      2  ]
  i=2(b) [   0,     0,      1,      1  ]
  i=3(d) [   0,     0,      0,      1  ]
```

### **Final Answer: `dp[0][3] = 2`** ✅ (LPS = `"bb"`)

---

## Complexity Comparison — All Approaches

| Approach | Time Complexity | Space Complexity |
|---|---|---|
| Brute Force (recursion) | O(2^n) — exponential | O(n) call stack |
| Top-Down DP (memo) | O(n²) | O(n²) for memo + call stack |
| Bottom-Up DP (2D table) | O(n²) | O(n²) |

> Where `n` = length of string `s`.

---

## Bonus: Connection to LCS

> [!TIP]
> **LPS(s) = LCS(s, reverse(s))**
>
> The longest palindromic subsequence of a string is the same as the longest common subsequence of the string and its reverse! Why? A palindrome reads the same forwards and backwards, so any palindromic subsequence appears in both the original and reversed string.
>
> Example: `s = "bbbab"`, `reverse(s) = "babbb"` → LCS = `"bbbb"` = LPS ✅
>
> This means you can reuse your LCS solution to solve LPS! But the direct approach we covered above is more intuitive and commonly expected in interviews.
