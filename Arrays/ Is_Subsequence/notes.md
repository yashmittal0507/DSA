### [Leetcode 392. Is Subsequence](https://leetcode.com/problems/is-subsequence/description/)

---

### Problem Statement

Given two strings `s` and `t`, return `true` if `s` is a **subsequence** of `t`, or `false` otherwise.

A subsequence of a string is a new string that is formed from the original string by deleting some (can be none) of the characters without disturbing the relative positions of the remaining characters. (i.e., `"ace"` is a subsequence of `"abcde"` while `"aec"` is not).

**Example 1:**
```
Input: s = "abc", t = "ahbgdc"
Output: true
```

**Example 2:**
```
Input: s = "axc", t = "ahbgdc"
Output: false
```

**Constraints:**
- `0 <= s.length <= 100`
- `0 <= t.length <= 10^4`
- `s` and `t` consist only of lowercase English letters.

**Follow-up:** If there are a huge number of incoming `s` strings (billions) that you need to check one-by-one against the same `t`, how would you change your approach?

---

### Understanding the Problem

Think of string `t` as a long queue of letters, and string `s` as a shopping list of letters you need to "pick up" from that queue **in order**, without ever going backward.

You are allowed to skip over any letters in `t` that you don't need. You just cannot rearrange them. So `s` is a subsequence of `t` if you can walk through `t` from left to right and, along the way, pick out every letter of `s` in the exact order it appears in `s`.

Notice this is different from a **substring** — the letters of `s` don't need to be next to each other in `t`, they just need to appear in the same relative order.

---

### Building Intuition Using an Example

Let's take `s = "abc"` and `t = "ahbgdc"`.

```
t:  a  h  b  g  d  c
    ↑        ↑     ↑
    a        b     c   <-- these are the letters of s, found in order
```

- Start looking for `'a'` (first letter of `s`). We find it immediately at `t[0]`.
- Now look for `'b'`, starting *after* where we found `'a'`. We skip `'h'` (not needed) and find `'b'` at `t[2]`.
- Now look for `'c'`, starting *after* where we found `'b'`. We skip `'g'` and `'d'`, and find `'c'` at `t[5]`.
- We ran out of letters to look for in `s` — every letter was found in order, so `"abc"` **is** a subsequence of `"ahbgdc"`. Answer: `true`.

Now try `s = "axc"` and `t = "ahbgdc"`.

```
t:  a  h  b  g  d  c
    ↑
    a   ...but where is 'x'? It never appears in t at all!
```

- We find `'a'` at `t[0]`.
- We look for `'x'` starting after that position, but scan all the way to the end of `t` and never find an `'x'`. We're stuck — `"axc"` is **not** a subsequence. Answer: `false`.

**Brute Force Idea:** At every position, imagine we're not sure whether "using" a matching character is truly necessary — so we try both possibilities: match it now, or skip it in `t` and look for it again later. We explore every way of trying to line up `s` inside `t`, remembering (memoizing) answers we've already worked out so we don't repeat work.

**Optimized (Greedy) Idea:** Whenever we see a character in `t` that matches the next character we need from `s`, just take it immediately — there is never a reason to wait for a "better" matching occurrence later, since taking the earliest one only leaves *more* of `t` available for the remaining letters. This means we only need a single left-to-right pass with two pointers, no branching, no memoization.

---

### Brute Force Approach — Recursion with Memoization

The recursion explores two choices whenever a character matches: **take it** (advance both pointers) or **skip it anyway and look for another occurrence later** (advance only the pointer into `t`). A naive solver doesn't know the "skip when matched" choice is always wasteful, so it tries it anyway — memoization keeps this from exploding exponentially, but we still end up computing an answer for every `(i, j)` pair, giving us `O(n · m)` work.

#### Algorithm Steps

1. Define `solve(i, j)` = "can the remainder of `s` starting at index `i` be found as a subsequence in the remainder of `t` starting at index `j`?"
2. **Base case 1:** If `i === s.length`, every character of `s` has already been matched — return `true`.
3. **Base case 2:** If `j === t.length`, we've run out of `t` but still have unmatched characters in `s` — return `false`.
4. If `memo[i][j]` was already computed, return it directly (avoid redundant recursion).
5. If `s[i] === t[j]`, we have two choices — recursively try taking the match (`solve(i+1, j+1)`) OR skipping it anyway (`solve(i, j+1)`). If either succeeds, the answer is `true`.
6. If `s[i] !== t[j]`, our only choice is to skip ahead in `t`: return `solve(i, j+1)`.
7. Cache the computed result in `memo[i][j]` before returning it.
8. Kick off the recursion with `solve(0, 0)`.

#### Code

```js
var isSubsequence = function(s, t) {
    const n = s.length;
    const m = t.length;
    // memo[i][j] caches the answer for solve(i, j); undefined means "not computed yet"
    const memo = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(undefined));

    function solve(i, j) {
        if (i === n) return true;
        if (j === m) return false;
        if (memo[i][j] !== undefined) return memo[i][j];

        let result;
        if (s[i] === t[j]) {
            // Take this match, or skip this character of t and keep looking
            result = solve(i + 1, j + 1) || solve(i, j + 1);
        } else {
            result = solve(i, j + 1);
        }

        memo[i][j] = result;
        return result;
    }

    return solve(0, 0);
};
```

#### Line-by-Line Code Explanation

```js
var isSubsequence = function(s, t) {
```
- Define the main function taking both strings.

```js
    const n = s.length;
    const m = t.length;
```
- Store the lengths for convenience and readability.

```js
    const memo = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(undefined));
```
- Build a 2D table with `(n+1)` rows and `(m+1)` columns, all initialized to `undefined`, meaning "not computed yet."

```js
    function solve(i, j) {
```
- Our recursive helper: "can `s[i:]` be matched as a subsequence inside `t[j:]`?"

```js
        if (i === n) return true;
```
- **Base case:** We've already matched every character of `s`. Success!

```js
        if (j === m) return false;
```
- **Base case:** We've run out of `t` but `s` still has unmatched characters left. Failure.

```js
        if (memo[i][j] !== undefined) return memo[i][j];
```
- **Memoization check:** If we've solved this exact `(i, j)` state before, reuse the cached answer instead of recomputing it.

```js
        let result;
        if (s[i] === t[j]) {
            result = solve(i + 1, j + 1) || solve(i, j + 1);
        } else {
            result = solve(i, j + 1);
        }
```
- If the current characters match, try **taking** the match first (`solve(i+1, j+1)`); only if that fails do we fall back to **skipping** this matching character anyway (`solve(i, j+1)`), just in case a later occurrence works out better. If they don't match, our only move is to skip ahead in `t`.

```js
        memo[i][j] = result;
        return result;
    }
```
- Cache the result for this `(i, j)` pair before returning, so future calls to the same state are instant.

```js
    return solve(0, 0);
};
```
- Start the search from the very beginning of both strings.

---

#### Dry Run — Brute Force

##### Example 1: `s = "abc"`, `t = "ahbgdc"`

`s`: `a`(0) `b`(1) `c`(2) — `n = 3`
`t`: `a`(0) `h`(1) `b`(2) `g`(3) `d`(4) `c`(5) — `m = 6`

| Call | s[i] vs t[j] | Action | Result |
|---|---|---|---|
| `solve(0,0)` | `a` vs `a` — match | try `solve(1,1)` first | |
| `solve(1,1)` | `b` vs `h` — no match | must skip → `solve(1,2)` | |
| `solve(1,2)` | `b` vs `b` — match | try `solve(2,3)` first | |
| `solve(2,3)` | `c` vs `g` — no match | must skip → `solve(2,4)` | |
| `solve(2,4)` | `c` vs `d` — no match | must skip → `solve(2,5)` | |
| `solve(2,5)` | `c` vs `c` — match | try `solve(3,6)` first | |
| `solve(3,6)` | `i === n` | base case | **true** |
| `solve(2,5)` | took `solve(3,6)` | short-circuit (skip branch not needed) | **true** |
| `solve(2,4)` | got `true` from skip call | | **true** |
| `solve(2,3)` | got `true` from skip call | | **true** |
| `solve(1,2)` | took `solve(2,3)` | short-circuit | **true** |
| `solve(1,1)` | got `true` from skip call | | **true** |
| `solve(0,0)` | took `solve(1,1)` | short-circuit (skip branch `solve(0,1)` never explored!) | **true** |

**Result:** `true` ✅

##### Example 2: `s = "axc"`, `t = "ahbgdc"`

`s`: `a`(0) `x`(1) `c`(2) — `n = 3`
`t`: `a`(0) `h`(1) `b`(2) `g`(3) `d`(4) `c`(5) — `m = 6`

| Call | s[i] vs t[j] | Action | Result |
|---|---|---|---|
| `solve(0,0)` | `a` vs `a` — match | try `solve(1,1)` first | |
| `solve(1,1)` | `x` vs `h` — no match | skip → `solve(1,2)` | |
| `solve(1,2)` | `x` vs `b` — no match | skip → `solve(1,3)` | |
| `solve(1,3)` | `x` vs `g` — no match | skip → `solve(1,4)` | |
| `solve(1,4)` | `x` vs `d` — no match | skip → `solve(1,5)` | |
| `solve(1,5)` | `x` vs `c` — no match | skip → `solve(1,6)` | |
| `solve(1,6)` | `j === m` | base case | **false** |
| `solve(1,5)`…`solve(1,1)` | bubble the `false` back up | (all cached in memo) | **false** |
| `solve(0,0)` | take-branch `solve(1,1)` was `false`, so now try skip-branch `solve(0,1)` | | |
| `solve(0,1)` | `a` vs `h` — no match | skip → `solve(0,2)` | |
| `solve(0,2)` | `a` vs `b` — no match | skip → `solve(0,3)` | |
| `solve(0,3)` | `a` vs `g` — no match | skip → `solve(0,4)` | |
| `solve(0,4)` | `a` vs `d` — no match | skip → `solve(0,5)` | |
| `solve(0,5)` | `a` vs `c` — no match | skip → `solve(0,6)` | |
| `solve(0,6)` | `j === m` | base case | **false** |
| `solve(0,5)`…`solve(0,1)` | bubble the `false` back up | | **false** |
| `solve(0,0)` | both `solve(1,1)` and `solve(0,1)` are `false` | | **false** |

**Result:** `false` ✅ (Notice how, because there was no valid answer, the brute force had to explore **both** the "take" and "skip" branches from `solve(0,0)` — this doubled-up exploration is exactly what makes this approach slower than the optimized one.)

#### Time and Space Complexity — Brute Force (Recursive)

| | Complexity | Reasoning |
|---|---|---|
| **Time** | **O(n · m)** | There are `(n+1) × (m+1)` possible `(i, j)` states. Memoization guarantees each state is computed only once, and each computation does `O(1)` work besides the recursive calls. So total work is bounded by the number of states: `O(n · m)`. |
| **Space** | **O(n · m)** | The `memo` table itself takes `O(n · m)` space. The recursion call stack can go as deep as `O(n + m)`, but that's dominated by the memo table's size. |

---

### Brute Force Approach — Iterative (Bottom-Up Tabulation)

This is the same idea as the recursive version above, just built from the bottom up instead of top down, filling a table directly instead of using function calls.

#### Algorithm Steps

1. Create a 2D table `dp` of size `(n+1) × (m+1)`, where `dp[i][j]` means "can `s[i:]` be matched as a subsequence inside `t[j:]`?"
2. **Base row:** `dp[n][j] = true` for every `j`, since an empty remainder of `s` is always trivially a subsequence of anything.
3. Leave `dp[i][m] = false` for every `i < n` (default array value), since a non-empty remainder of `s` can never be found inside an empty remainder of `t`.
4. Fill the table starting from `i = n - 1` down to `0`, and for each `i`, from `j = m - 1` down to `0` (i.e., build it from the answers we already know, working backward).
5. If `s[i] === t[j]`: `dp[i][j] = dp[i+1][j+1] || dp[i][j+1]` (take the match, or skip it anyway).
6. If `s[i] !== t[j]`: `dp[i][j] = dp[i][j+1]` (only choice is to skip ahead in `t`).
7. The final answer is `dp[0][0]`.

#### Code

```js
var isSubsequence = function(s, t) {
    const n = s.length;
    const m = t.length;

    // dp[i][j] = true if s[i:] can be found as a subsequence within t[j:]
    const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(false));

    // Base case: an empty s (i === n) is always a subsequence, no matter what's left of t
    for (let j = 0; j <= m; j++) {
        dp[n][j] = true;
    }

    // Fill the table from the bottom-right corner upward
    for (let i = n - 1; i >= 0; i--) {
        for (let j = m - 1; j >= 0; j--) {
            if (s[i] === t[j]) {
                // Take this match, or skip it and look further in t
                dp[i][j] = dp[i + 1][j + 1] || dp[i][j + 1];
            } else {
                // Characters differ, we can only skip ahead in t
                dp[i][j] = dp[i][j + 1];
            }
        }
    }

    return dp[0][0];
};
```

#### Line-by-Line Code Explanation

```js
    const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(false));
```
- Build the `(n+1) × (m+1)` table, defaulting every cell to `false`.

```js
    for (let j = 0; j <= m; j++) {
        dp[n][j] = true;
    }
```
- Set the entire last row (`i = n`) to `true` — once we've matched all of `s`, we're always done, regardless of how much of `t` is left.

```js
    for (let i = n - 1; i >= 0; i--) {
        for (let j = m - 1; j >= 0; j--) {
```
- Work backward: fill each row `i` from `n-1` down to `0`, and within each row, fill each column `j` from `m-1` down to `0`. This guarantees that whenever we compute `dp[i][j]`, we already know `dp[i+1][j+1]` and `dp[i][j+1]` (they were computed in an earlier iteration).

```js
            if (s[i] === t[j]) {
                dp[i][j] = dp[i + 1][j + 1] || dp[i][j + 1];
            } else {
                dp[i][j] = dp[i][j + 1];
            }
```
- Same transition logic as the recursive version: on a match, either take it (`dp[i+1][j+1]`) or skip it (`dp[i][j+1]`); on a mismatch, we must skip (`dp[i][j+1]`).

```js
        }
    }

    return dp[0][0];
};
```
- Once the whole table is filled, `dp[0][0]` holds the answer for the original question: can all of `s` be matched inside all of `t`?

#### Dry Run — Brute Force (Iterative)

##### Example 1: `s = "abc"`, `t = "ahbgdc"`

`s`: `a`(0) `b`(1) `c`(2). `t`: `a`(0) `h`(1) `b`(2) `g`(3) `d`(4) `c`(5).

Base row: `dp[3][0..6] = true`.

| i | s[i] | dp[i][5] (t=c) | dp[i][4] (t=d) | dp[i][3] (t=g) | dp[i][2] (t=b) | dp[i][1] (t=h) | dp[i][0] (t=a) |
|---|---|---|---|---|---|---|---|
| 2 | `c` | match → `dp[3][6]\|\|dp[2][6]` = **true** | `dp[2][5]` = **true** | `dp[2][4]` = **true** | `dp[2][3]` = **true** | `dp[2][2]` = **true** | `dp[2][1]` = **true** |
| 1 | `b` | `dp[1][6]` = **false** | `dp[1][5]` = **false** | `dp[1][4]` = **false** | match → `dp[2][3]\|\|dp[1][3]` = **true** | `dp[1][2]` = **true** | `dp[1][1]` = **true** |
| 0 | `a` | `dp[0][6]` = **false** | `dp[0][5]` = **false** | `dp[0][4]` = **false** | `dp[0][3]` = **false** | `dp[0][2]` = **false** | match → `dp[1][1]\|\|dp[0][1]` = **true** |

**Result:** `dp[0][0] = true` ✅

##### Example 2: `s = "axc"`, `t = "ahbgdc"`

`s`: `a`(0) `x`(1) `c`(2). `t`: `a`(0) `h`(1) `b`(2) `g`(3) `d`(4) `c`(5).

Base row: `dp[3][0..6] = true`.

| i | s[i] | dp[i][5] (t=c) | dp[i][4] (t=d) | dp[i][3] (t=g) | dp[i][2] (t=b) | dp[i][1] (t=h) | dp[i][0] (t=a) |
|---|---|---|---|---|---|---|---|
| 2 | `c` | match → **true** | **true** | **true** | **true** | **true** | **true** |
| 1 | `x` | no match anywhere → **false** | **false** | **false** | **false** | **false** | **false** |
| 0 | `a` | **false** | **false** | **false** | **false** | **false** | match → `dp[1][1]\|\|dp[0][1]` = `false \|\| false` = **false** |

**Result:** `dp[0][0] = false` ✅ (`'x'` never matches any character of `t`, so row `i = 1` is entirely `false`, which then forces row `i = 0`'s match at `j = 0` to also fail.)

#### Time and Space Complexity — Brute Force (Iterative)

| | Complexity | Reasoning |
|---|---|---|
| **Time** | **O(n · m)** | We fill every one of the `(n+1) × (m+1)` cells exactly once, doing `O(1)` work per cell. |
| **Space** | **O(n · m)** | The `dp` table itself needs `(n+1) × (m+1)` cells of storage. |

---

### Optimized Approach — Two Pointers (Greedy)

Since taking the earliest available match is *never* a bad choice (it only leaves more of `t` free for the remaining characters of `s`), we don't need to explore any "skip a match" branch at all. We just walk through both strings once with two pointers.

#### Algorithm Steps (Recursive / Top-Down)

1. Define `solve(i, j)`: "can `s[i:]` be found as a subsequence inside `t[j:]`?"
2. **Base case:** If `i === s.length`, we've matched every character of `s` — return `true`.
3. **Base case:** If `j === t.length`, we've run out of `t` — return `false`.
4. If `s[i] === t[j]`, greedily take the match and move both pointers forward: `solve(i + 1, j + 1)`.
5. Otherwise, only move the pointer in `t` forward: `solve(i, j + 1)`.
6. Start with `solve(0, 0)`.

#### Code

```js
var isSubsequence = function(s, t) {
    const n = s.length;
    const m = t.length;

    function solve(i, j) {
        // Every character of s has been matched in order
        if (i === n) return true;
        // We've run out of t before finishing s
        if (j === m) return false;

        if (s[i] === t[j]) {
            // Greedily take the match — it's never worse to take it as soon as it appears
            return solve(i + 1, j + 1);
        }
        // No match here, move ahead in t only
        return solve(i, j + 1);
    }

    return solve(0, 0);
};
```

#### Line-by-Line Code Explanation

```js
var isSubsequence = function(s, t) {
    const n = s.length;
    const m = t.length;
```
- Standard setup: main function, store both lengths.

```js
    function solve(i, j) {
```
- Recursive helper: `i` tracks our position in `s`, `j` tracks our position in `t`.

```js
        if (i === n) return true;
```
- **Base case:** We've matched every letter of `s`. Success.

```js
        if (j === m) return false;
```
- **Base case:** We ran out of `t` before finishing `s`. Failure.

```js
        if (s[i] === t[j]) {
            return solve(i + 1, j + 1);
        }
        return solve(i, j + 1);
```
- If the letters match, greedily take it — advance both pointers. There is no "what if we skip this match instead" branch, because taking it is provably never a worse choice. If they don't match, we simply move forward in `t` and try again.

```js
    return solve(0, 0);
};
```
- Kick off the search from the beginning of both strings.

#### Dry Run — Optimized (Recursive)

##### Example 1: `s = "abc"`, `t = "ahbgdc"`

| Call | s[i] vs t[j] | Next Call | Result |
|---|---|---|---|
| `solve(0,0)` | `a` vs `a` — match | `solve(1,1)` | |
| `solve(1,1)` | `b` vs `h` — no match | `solve(1,2)` | |
| `solve(1,2)` | `b` vs `b` — match | `solve(2,3)` | |
| `solve(2,3)` | `c` vs `g` — no match | `solve(2,4)` | |
| `solve(2,4)` | `c` vs `d` — no match | `solve(2,5)` | |
| `solve(2,5)` | `c` vs `c` — match | `solve(3,6)` | |
| `solve(3,6)` | `i === n` | base case | **true** |

Every call above simply passes the `true` back up the chain. **Result:** `true` ✅ — notice this is a single, straight-line path with **no branching at all**.

##### Example 2: `s = "axc"`, `t = "ahbgdc"`

| Call | s[i] vs t[j] | Next Call | Result |
|---|---|---|---|
| `solve(0,0)` | `a` vs `a` — match | `solve(1,1)` | |
| `solve(1,1)` | `x` vs `h` — no match | `solve(1,2)` | |
| `solve(1,2)` | `x` vs `b` — no match | `solve(1,3)` | |
| `solve(1,3)` | `x` vs `g` — no match | `solve(1,4)` | |
| `solve(1,4)` | `x` vs `d` — no match | `solve(1,5)` | |
| `solve(1,5)` | `x` vs `c` — no match | `solve(1,6)` | |
| `solve(1,6)` | `j === m` | base case | **false** |

`false` passes back up the chain. **Result:** `false` ✅ — again, a single straight-line path, this time of length 7.

##### Example 3 (edge case): `s = ""`, `t = "ahbgdc"`

| Call | s[i] vs t[j] | Next Call | Result |
|---|---|---|---|
| `solve(0,0)` | `n = 0`, so `i === n` immediately | base case | **true** |

**Result:** `true` ✅ — an empty `s` is always trivially a subsequence, so we return before ever looking at `t`.

##### Example 4: `s = "ahbgdc"`, `t = "ahbgdc"` (identical strings)

| Call | s[i] vs t[j] | Next Call | Result |
|---|---|---|---|
| `solve(0,0)` | `a` vs `a` — match | `solve(1,1)` | |
| `solve(1,1)` | `h` vs `h` — match | `solve(2,2)` | |
| `solve(2,2)` | `b` vs `b` — match | `solve(3,3)` | |
| `solve(3,3)` | `g` vs `g` — match | `solve(4,4)` | |
| `solve(4,4)` | `d` vs `d` — match | `solve(5,5)` | |
| `solve(5,5)` | `c` vs `c` — match | `solve(6,6)` | |
| `solve(6,6)` | `i === n` | base case | **true** |

**Result:** `true` ✅ — every character matches immediately, so `i` and `j` advance together the whole way.

##### Example 5: `s = "acb"`, `t = "ahbgdc"` (order violation — letters exist, but in the wrong order)

| Call | s[i] vs t[j] | Next Call | Result |
|---|---|---|---|
| `solve(0,0)` | `a` vs `a` — match | `solve(1,1)` | |
| `solve(1,1)` | `c` vs `h` — no match | `solve(1,2)` | |
| `solve(1,2)` | `c` vs `b` — no match | `solve(1,3)` | |
| `solve(1,3)` | `c` vs `g` — no match | `solve(1,4)` | |
| `solve(1,4)` | `c` vs `d` — no match | `solve(1,5)` | |
| `solve(1,5)` | `c` vs `c` — match | `solve(2,6)` | |
| `solve(2,6)` | `j === m` | base case | **false** |

**Result:** `false` ✅ — even though `'b'` does appear in `t`, it only appears *before* the `'c'` we needed first, so once we consume `t` up through the `'c'` at index 5, there's no `'b'` left afterward. This shows why matching order-sensitively (not just checking "does the letter exist") matters.

##### Example 6: `s = "aaaa"`, `t = "aabaaba"` (repeated characters)

`t` indices: `a`(0) `a`(1) `b`(2) `a`(3) `a`(4) `b`(5) `a`(6)

| Call | s[i] vs t[j] | Next Call | Result |
|---|---|---|---|
| `solve(0,0)` | `a` vs `a` — match | `solve(1,1)` | |
| `solve(1,1)` | `a` vs `a` — match | `solve(2,2)` | |
| `solve(2,2)` | `a` vs `b` — no match | `solve(2,3)` | |
| `solve(2,3)` | `a` vs `a` — match | `solve(3,4)` | |
| `solve(3,4)` | `a` vs `a` — match | `solve(4,5)` | |
| `solve(4,5)` | `i === n` | base case | **true** |

**Result:** `true` ✅ — even with repeated `'a'` characters on both sides, the greedy "take it as soon as you see it" rule still finds a valid match using only the first four `'a'`s in `t`.

#### Time and Space Complexity — Optimized (Recursive)

| | Complexity | Reasoning |
|---|---|---|
| **Time** | **O(n + m)** | Every single call advances `j` by 1 (and sometimes `i` too). Since `j` can only go from `0` to `m`, there can be at most `O(n + m)` calls total — no branching, no repeated states. |
| **Space** | **O(m)** | The recursion call stack depth is bounded by how many times `j` can increment before hitting the base case, which is at most `m + 1`. |

#### Why exactly is this O(n + m)? A detailed breakdown

It helps to compare this directly to the brute force, since that's where the `O(n · m)` came from in the first place.

**1. Every call does exactly one of two things — never both.**

Look at the code again:
```js
if (s[i] === t[j]) {
    return solve(i + 1, j + 1);   // ONE call
}
return solve(i, j + 1);           // ONE call
```
Unlike the brute force's `solve(i+1, j+1) || solve(i, j+1)` (which can make **two** recursive calls from a single invocation when there's a match), the optimized `solve` always makes **exactly one** recursive call, no matter what. There is no branching point anywhere in this function. That single fact is the whole reason the complexity collapses from a "tree" down to a "line."

**2. `j` increases by exactly 1 on every single call, with no exceptions.**

Whether the characters match (`solve(i+1, j+1)`) or not (`solve(i, j+1)`), `j` always goes up by one. It never resets, never repeats a value, and never skips backward. Since a recursive call is only made *because* we haven't hit a base case yet, and `j` starts at `0` and must eventually reach `m` (its base case, `j === m`), there can be **at most `m + 1` calls in total** — one for every value `j` can take from `0` up to `m`.

**3. `i` gets a "free ride."**

`i` only ever increases *alongside* `j` (never on its own), so it never contributes any *extra* calls beyond the ones `j` is already responsible for. `i` does give us a second possible exit ramp, though: if `i` reaches `n` before `j` reaches `m`, the recursion stops early via the `i === n` base case. So the recursion always terminates by the time it has made at most `~min(calls to exhaust s, calls to exhaust t)` calls — but since we can't always predict which base case will fire first without knowing the actual strings, we describe the *safe upper bound* as `O(n + m)`, covering both possibilities.

**4. A visual way to see it — walking a grid.**

Picture a grid with `n + 1` rows (positions in `s`) and `m + 1` columns (positions in `t`). Each call to `solve(i, j)` is one square on this grid. The optimized recursion traces out a **single path** through this grid, starting at `(0, 0)`:
- On a match, the path steps **diagonally** (right *and* down): `(i, j) → (i+1, j+1)`.
- On a mismatch, the path steps **purely sideways**: `(i, j) → (i, j+1)`.

The path stops the instant it falls off the bottom edge (`i = n`) or the right edge (`j = m`) of the grid. No matter which combination of diagonal and sideways steps it takes, a path like this can have **at most `n + m` steps** before it's forced to hit one of those two edges (it can move down at most `n` times, and sideways/across at most `m` times, since the column index `j` — which increases on *every* step — is capped at `m`). That step count *is* the number of recursive calls, which is exactly where **`O(n + m)`** comes from.

**5. Why the brute force doesn't get this bound.**

In the brute-force version, a match doesn't just take one step diagonally — it **also** spawns a second, independent path that steps sideways instead (the "skip this match anyway" branch). So instead of tracing a single path through the grid, the brute force explores a branching *tree* of paths, one branch for every match encountered along the way. That's what balloons the work from a handful of grid squares (`O(n + m)`) up to potentially *every* grid square (`O(n · m)`) — memoization only saves us from recomputing a square we've already visited, it doesn't stop us from needing to visit all of them in the first place.

---

### Optimized Approach — Iterative (Two Pointers)

#### Algorithm Steps

1. Initialize two pointers, `i = 0` (for `s`) and `j = 0` (for `t`).
2. Loop while both `i < s.length` and `j < t.length`.
3. Inside the loop, if `s[i] === t[j]`, we found the next character we need — advance `i`.
4. Regardless of whether we matched or not, always advance `j` (we always move forward through `t`).
5. After the loop ends, check if `i === s.length`. If so, every character of `s` was matched in order — return `true`. Otherwise, return `false`.

#### Code

```js
var isSubsequence = function(s, t) {
    let i = 0; // pointer for s
    let j = 0; // pointer for t

    while (i < s.length && j < t.length) {
        if (s[i] === t[j]) {
            i++; // found a match, move to the next character we need from s
        }
        j++; // always move forward in t
    }

    // If i reached the end of s, every character was matched in order
    return i === s.length;
};
```

#### Line-by-Line Code Explanation

```js
    let i = 0; // pointer for s
    let j = 0; // pointer for t
```
- `i` tracks how many characters of `s` we've successfully matched so far. `j` tracks how far we've scanned through `t`.

```js
    while (i < s.length && j < t.length) {
```
- Keep scanning as long as there's still more of `s` left to match **and** more of `t` left to scan.

```js
        if (s[i] === t[j]) {
            i++;
        }
```
- If the character `t` is currently pointing at is the one we need next from `s`, "consume" it by advancing `i`.

```js
        j++;
```
- Whether or not we matched, we always move forward through `t` — we never revisit a character of `t` we've already passed.

```js
    return i === s.length;
};
```
- If we successfully advanced `i` all the way to `s.length`, we matched every character of `s` in order — it's a valid subsequence. Otherwise, we ran out of `t` before finishing, so it isn't.

#### Dry Run — Optimized (Iterative)

##### Example 1: `s = "abc"`, `t = "ahbgdc"`

Start: `i = 0`, `j = 0`.

| j | t[j] | s[i] (current target) | Match? | Action |
|---|---|---|---|---|
| 0 | `a` | `a` (i=0) | Yes | `i → 1`, `j → 1` |
| 1 | `h` | `b` (i=1) | No | `j → 2` |
| 2 | `b` | `b` (i=1) | Yes | `i → 2`, `j → 3` |
| 3 | `g` | `c` (i=2) | No | `j → 4` |
| 4 | `d` | `c` (i=2) | No | `j → 5` |
| 5 | `c` | `c` (i=2) | Yes | `i → 3`, `j → 6` |

Loop ends because `i = 3 = s.length`. Return `i === s.length` → `3 === 3` → **true** ✅

##### Example 2: `s = "axc"`, `t = "ahbgdc"`

Start: `i = 0`, `j = 0`.

| j | t[j] | s[i] (current target) | Match? | Action |
|---|---|---|---|---|
| 0 | `a` | `a` (i=0) | Yes | `i → 1`, `j → 1` |
| 1 | `h` | `x` (i=1) | No | `j → 2` |
| 2 | `b` | `x` (i=1) | No | `j → 3` |
| 3 | `g` | `x` (i=1) | No | `j → 4` |
| 4 | `d` | `x` (i=1) | No | `j → 5` |
| 5 | `c` | `x` (i=1) | No | `j → 6` |

Loop ends because `j = 6 = t.length`. Return `i === s.length` → `1 === 3` → **false** ✅

##### Example 3 (edge case): `s = ""`, `t = "ahbgdc"`

Start: `i = 0`, `j = 0`. Loop condition `i < s.length` → `0 < 0` is `false`, so the loop body never runs.

Return `i === s.length` → `0 === 0` → **true** ✅

##### Example 4: `s = "ahbgdc"`, `t = "ahbgdc"` (identical strings)

Start: `i = 0`, `j = 0`.

| j | t[j] | s[i] (current target) | Match? | Action |
|---|---|---|---|---|
| 0 | `a` | `a` (i=0) | Yes | `i → 1`, `j → 1` |
| 1 | `h` | `h` (i=1) | Yes | `i → 2`, `j → 2` |
| 2 | `b` | `b` (i=2) | Yes | `i → 3`, `j → 3` |
| 3 | `g` | `g` (i=3) | Yes | `i → 4`, `j → 4` |
| 4 | `d` | `d` (i=4) | Yes | `i → 5`, `j → 5` |
| 5 | `c` | `c` (i=5) | Yes | `i → 6`, `j → 6` |

Loop ends because `i = 6 = s.length`. Return `i === s.length` → `6 === 6` → **true** ✅ — every step is a match, so both pointers march forward in lockstep.

##### Example 5: `s = "acb"`, `t = "ahbgdc"` (order violation — letters exist, but in the wrong order)

Start: `i = 0`, `j = 0`.

| j | t[j] | s[i] (current target) | Match? | Action |
|---|---|---|---|---|
| 0 | `a` | `a` (i=0) | Yes | `i → 1`, `j → 1` |
| 1 | `h` | `c` (i=1) | No | `j → 2` |
| 2 | `b` | `c` (i=1) | No | `j → 3` |
| 3 | `g` | `c` (i=1) | No | `j → 4` |
| 4 | `d` | `c` (i=1) | No | `j → 5` |
| 5 | `c` | `c` (i=1) | Yes | `i → 2`, `j → 6` |

Loop ends because `j = 6 = t.length`. Return `i === s.length` → `2 === 3` → **false** ✅ — by the time we found `'c'`, `t` had no `'b'` left after it, since `'b'` only appeared earlier (at `j = 2`), before we were even looking for it.

##### Example 6: `s = "aaaa"`, `t = "aabaaba"` (repeated characters)

Start: `i = 0`, `j = 0`.

| j | t[j] | s[i] (current target) | Match? | Action |
|---|---|---|---|---|
| 0 | `a` | `a` (i=0) | Yes | `i → 1`, `j → 1` |
| 1 | `a` | `a` (i=1) | Yes | `i → 2`, `j → 2` |
| 2 | `b` | `a` (i=2) | No | `j → 3` |
| 3 | `a` | `a` (i=2) | Yes | `i → 3`, `j → 4` |
| 4 | `a` | `a` (i=3) | Yes | `i → 4`, `j → 5` |

Loop ends because `i = 4 = s.length`. Return `i === s.length` → `4 === 4` → **true** ✅ — the two pointers naturally skip over the `'b'`s and consume exactly four `'a'`s, in order.

#### Time and Space Complexity — Optimized (Iterative)

| | Complexity | Reasoning |
|---|---|---|
| **Time** | **O(n + m)** | The pointer `j` moves forward exactly once per loop iteration and never resets, so the loop runs at most `m` times (bounded more precisely by `min` considerations, but `O(n + m)` is the standard, safe bound). We do a constant amount of work per iteration. |
| **Space** | **O(1)** | We only ever use two integer pointers, `i` and `j`, no matter how large the input strings are. |

#### Why exactly is this O(n + m)? A detailed breakdown

This is the loop version of the exact same recursion analyzed above, so the reasoning carries over directly — but it's worth re-deriving it here in terms of the `while` loop itself:

**1. `j` is incremented on every single iteration, unconditionally.**

Look at the loop body:
```js
if (s[i] === t[j]) {
    i++;
}
j++;   // this line always runs, match or not
```
`j++` sits *outside* the `if`, so it happens every time the loop body executes — no exceptions. This means **the number of loop iterations is exactly equal to how many times `j` gets incremented.**

**2. The loop's own exit condition puts a hard ceiling on that.**

The loop runs `while (i < s.length && j < t.length)`. So the loop keeps going only as long as **both** `j` hasn't yet reached `m` (`t.length`) **and** `i` hasn't yet reached `n` (`s.length`). The moment *either one* of those hits its ceiling, the loop stops immediately. That gives us two independent caps on the iteration count:
- `j` can be incremented at most `m` times before `j < t.length` becomes false.
- `i` can be incremented at most `n` times before `i < s.length` becomes false — but remember, `i` only increases on a subset of iterations (the ones with a match), so this cap alone doesn't set the iteration count; it just gives us an *earlier possible exit point* if every character of `s` gets matched before `t` runs out.

**3. Putting the two caps together.**

Since the loop must stop by the time `j` reaches `m`, **or earlier** if `i` reaches `n` first, the total number of iterations is bounded by whichever of these two limits is hit — which is always `≤ m` on its own, but since we can't know in advance which one will fire first for arbitrary inputs, `O(n + m)` is the standard combined bound that safely covers both cases without needing to reason about which string is longer.

**4. A concrete "worst case" walkthrough.**

Take an input where `s`'s characters never appear in `t` at all (e.g., `s = "xyz"`, `t = "abcdef"`). Here, `i` never increments — the `if (s[i] === t[j])` check fails every time. The loop simply runs `j` from `0` all the way up to `t.length` (`m` iterations), doing one comparison per step, then exits because `j < t.length` becomes false. That's `m` iterations right there — this is the scenario that pins down the `m` part of `O(n + m)`.

Now take the opposite extreme: `s` and `t` are identical (like Example 4 above, `s = t = "ahbgdc"`). Every character matches immediately, so `i` and `j` increase together in lockstep, and the loop exits as soon as `i` reaches `n` — which happens after exactly `n` iterations (well before `j` would have reached `m`, if `t` were longer). This is the scenario that shows why we also credit `n` in the bound: if `s` is what runs out first, the loop can stop *before* even fully scanning `t`.

**5. Why this beats the brute force's nested loops.**

The brute-force *iterative* version (nested `for` loops) tries every possible pairing of "should I use this occurrence of a matched character, or wait for a later one?" by literally filling in every `(i, j)` cell of a table — `(n + 1) × (m + 1)` cells, each needing its own bit of work, giving `O(n · m)`. The two-pointer loop above never revisits a cell and never considers "waiting for a later occurrence" as an option at all — it commits to the first match it sees and moves on for good. That's the difference between visiting **every cell in a grid** (`O(n · m)`) and walking **a single line through it, edge to edge** (`O(n + m)`).

---

### Comparison: Brute Force vs Optimized

| | Brute Force (Recursion + Memo / Tabulation) | Optimized (Two Pointers) |
|---|---|---|
| **Time** | O(n · m) | **O(n + m)** ✅ |
| **Space** | O(n · m) | **O(1)** (iterative) / O(m) (recursive) ✅ |
| **Approach** | For every position, consider taking *or* skipping a match, caching results to avoid recomputation. | Greedily take a match the instant it's found; never explore an alternative. |
| **Simplicity** | Needs a 2D table (recursive states or a tabulation grid). | Just two pointers and a single pass. |
| **Key idea** | "What if skipping this match leads to a better overall outcome?" — explored just in case. | "Taking the earliest match is never worse, so just take it." |
| **Performance** | Fine for the given constraints, but does noticeably more work than necessary. | Extremely fast, minimal memory, ideal solution. |

> **Summary:** The brute force approach doesn't realize that greedily taking the first available match is always at least as good as skipping it — so it spends `O(n · m)` time/space exploring a branch that never actually helps. The optimized two-pointer approach exploits this greedy insight directly, collapsing the problem into a single `O(n + m)` pass with `O(1)` extra space.
