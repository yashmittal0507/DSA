### [Leetcode 91. Decode Ways](https://leetcode.com/problems/decode-ways/description/)

## 1. Problem — What Are We Actually Doing?

Imagine you have a secret code where each letter of the alphabet has a number:

```
A = 1,  B = 2,  C = 3, ... Z = 26
```

Someone sends you a string of digits like `"226"`. Your job: **how many different ways** can you split this string into valid letter codes?

### Examples to Build Intuition

**Example 1: `s = "12"`**
- Split as `"1" + "2"` → A + B = `"AB"` ✅
- Split as `"12"` → L = `"L"` ✅
- **Answer: 2 ways**

**Example 2: `s = "226"`**
- `"2" + "2" + "6"` → B + B + F = `"BBF"` ✅
- `"22" + "6"` → V + F = `"VF"` ✅
- `"2" + "26"` → B + Z = `"BZ"` ✅
- `"226"` → ❌ (226 > 26, no letter for it)
- **Answer: 3 ways**

**Example 3: `s = "06"`**
- `"0"` → ❌ (no letter for 0)
- `"06"` → ❌ (leading zero, not a valid code)
- **Answer: 0 ways**

---

## 2. The Key Insight — Think Like You're Reading Left to Right

Imagine you're standing at the **start** of the string and you need to decide how to take the first "bite":

> **At every position, you have at most 2 choices:**
> 1. **Take 1 digit** → move forward by 1
> 2. **Take 2 digits** → move forward by 2

This is **exactly** like climbing stairs where you can take 1 or 2 steps at a time!  
The only difference: **some steps are blocked** (invalid codes like `0` or `37`).

### When is a choice valid?

| Choice | Valid When | Example Valid | Example Invalid |
|--------|-----------|---------------|-----------------|
| Take 1 digit | The digit is `1–9` (not `0`) | `"3"` → C ✅ | `"0"` → nothing ❌ |
| Take 2 digits | The two digits form `10–26` | `"12"` → L ✅ | `"06"` ❌, `"27"` ❌ |

**Why not `01–09`?** Because `"06"` is NOT the same as `"6"`. The encoding uses `"6"` for F, not `"06"`. So two-digit codes only start from `10`.

---

## 3. Brute Force Solution (Pure Recursion)

Before jumping to DP, let's solve it the **simplest possible way** — just recursion, no memoization, no table.

### Building the Intuition From an Example

Let's think through `s = "226"` and **discover** the recursive structure naturally — before writing any code.

**The question:** "How many ways can we decode `"226"`?"

This feels hard to answer all at once. So instead of thinking about the whole string, let's ask a smarter question:

> **"In any valid decoding of `"226"`, what was the LAST letter?"**

The last letter must have come from either:
- **The last 1 digit** of the string: `"6"` → maps to F ✅ (6 is in [1–9])
- **The last 2 digits** of the string: `"26"` → maps to Z ✅ (26 is in [10–26])

Can the last letter come from the last 3 digits (`"226"`)? No — 226 > 26, so no letter maps to it.

So every valid decoding of `"226"` must end in either **F** or **Z**. Now for each case, ask: **"What comes before that last letter?"**

```
Case 1: Last letter is F (from peeling "6")
  → The remaining part before it is "22"
  → How many ways to decode "22"? → SAME problem, smaller input!

Case 2: Last letter is Z (from peeling "26")
  → The remaining part before it is "2"
  → How many ways to decode "2"? → SAME problem, smaller input!

Total: ways("226") = ways("22") + ways("2")
```

We've reduced the original problem into **two smaller problems of the same type**. That's recursion!

#### Apply the same thinking to the subproblems

**For `ways("22")`:**
> "What was the last letter in any valid decoding of `"22"`?"
- Last 1 digit: `"2"` → B ✅ → remaining part is `"2"` → `ways("2")`
- Last 2 digits: `"22"` → V ✅ (22 is in [10–26]) → remaining part is `""` → `ways("")`
- `ways("22") = ways("2") + ways("")`

**For `ways("2")`:**
> "What was the last letter in any valid decoding of `"2"`?"
- Last 1 digit: `"2"` → B ✅ → remaining part is `""` → `ways("")`
- Last 2 digits: only 1 char in the string, can't peel 2 → no contribution
- `ways("2") = ways("")`

**For `ways("")`:**
> The string is empty — we successfully decoded every digit.
> This means we found **1 complete valid decoding**. Return **1**.

#### Filling back up (bottom of the call tree → top)

```
ways("") = 1                                   ← base case: fully decoded
ways("2") = ways("") = 1                       ← one way: "2" → B
ways("22") = ways("2") + ways("") = 1 + 1 = 2  ← "BB" and "V"
ways("226") = ways("22") + ways("2") = 2 + 1 = 3 ✅
```

We found the answer 3 **just by repeatedly asking "what was the last letter, and what came before it?"** — that single question drives the entire recursion.

---

### When Can We NOT Peel?

Two guards block the peeling and make some paths return 0:

**Guard 1 — The last digit is `'0'`:**

`'0'` has no letter mapping. If we tried to peel it as a single digit, we'd be claiming some letter maps to 0 — which is false. So we skip the 1-digit peel entirely.

```
ways("30"):
  Last 1 digit = "0" → blocked ❌ (no letter maps to 0)
  Last 2 digits = "30" → 30 > 26 → blocked ❌
  ways("30") = 0
```

**Guard 2 — The last two digits are outside [10, 26]:**

Two-digit codes are valid only for `10` through `26`. Anything outside this range (e.g., `"06"`, `"27"`, `"99"`) has no letter mapping.

```
ways("227"):
  Last 1 digit = "7" → B ✅ → ways("22")
  Last 2 digits = "27" → 27 > 26 → blocked ❌
  ways("227") = ways("22") = 2   (only [1, 1, 7] path survives the two-digit check)
```

---

### The Algorithm We Just Derived

From the example above, the pattern is clear. At every call, ask "what was the last letter?" — peel it off, recurse on the rest, and sum valid results:

```
function findDecodingWays(remainingString):

    BASE CASES:
    1. if remainingString === '' → return 1   (decoded everything, found a valid way!)
    2. if remainingString === '0' → return 0  (lone '0' has no letter mapping)

    Let n    = length of remainingString
    Let oneDigit = last 1 character          (could be this letter)
    Let twoDigit = last 2 characters         (could be this letter)

    RECURSIVE CASE:
    ways = 0

    if oneDigit is NOT '0':            ← peel last 1 digit as a single letter
        ways += findDecodingWays(remainingString without last 1 char)

    if twoDigit is in [10, 26]:        ← peel last 2 digits as one letter
        ways += findDecodingWays(remainingString without last 2 chars)

    return ways
```

> **Notice:** the call `findDecodingWays(s)` on the full string is the starting point. It peels from the back, calls itself on the shorter prefix, and those calls peel further back — until we reach `""` (success) or `"0"` (dead end).

---

### The Idea — Shrink From the Back

To summarise: instead of building answers from index 0 to n (like tabulation does), this approach **peels digits off the end** of the string and recurses on the remaining prefix.

> `findDecodingWays(s)` = "How many ways to decode this string `s`?"
>
> At each call, peel off **the last 1 digit** (if valid) and/or **the last 2 digits** (if they form 10–26), and ask the same question about the shorter remaining string.

### The Code

```js
var numDecodings = function (s) {
    const findDecodingWays = (remainingString) => {
        const n = remainingString.length;
        let ans = 0;

        // Base cases
        if (remainingString === '') return 1;   // fully decoded → 1 valid way
        if (remainingString === '0') return 0;  // a lone '0' can't be decoded

        const oneDigit = remainingString.substring(n - 1);   // the last digit
        const twoDigit = remainingString.substring(n - 2);   // the last two digits

        // Choice 1: peel off 1 digit from the end (if it's not '0')
        if (oneDigit !== '0') {
            ans += findDecodingWays(remainingString.substring(0, n - 1));
        }

        // Choice 2: peel off 2 digits from the end (if they form 10–26)
        if (twoDigit >= 10 && twoDigit <= 26) {
            ans += findDecodingWays(remainingString.substring(0, n - 2));
        }

        return ans;
    };

    return findDecodingWays(s);
};
```

### Why the Two Base Cases?

| Base Case | Meaning | Returns |
|-----------|---------|---------|
| `remainingString === ''` | We successfully peeled off the whole string — every digit found a valid letter | `1` (one complete decoding) |
| `remainingString === '0'` | A single `'0'` is left — no letter maps to `0` alone | `0` (this path is invalid) |

The `'0'` base case also catches the mid-string `'0'` problem indirectly: if a recursive call lands on `"X0"` where X can't pair, the next peel leaves `"0"` and returns 0.

### Complexity — Why It's Slow

- **Time:** `O(2^n)` in the worst case. At every position, we may branch into 2 recursive calls. No memoization means `findDecodingWays("2")` inside the `"226"` call tree will be recomputed every time it appears.
- **Space:** `O(n)` for the recursion stack.

This is exactly why we add memoization in the top-down DP version.

---

## 4. Dry Run — Brute Force

**How to read these:** At every call `f(x)`, we try 2 things:
1. Peel the **last digit** off `x` (if it's not `'0'`) and recurse on what's left.
2. Peel the **last two digits** off `x` (if they form a number in `[10, 26]`) and recurse on what's left.

Then we **add** the results together. Whenever we reach `f("")` we return `1` (a successful decoding); whenever we reach `f("0")` we return `0` (dead end).

---

### Example 1: `s = "12"` → expected answer: **2**

**The 2 valid decodings:** `"AB"` and `"L"`.

**Call tree:**

```
                    f("12")
                 /          \
        peel "2" /            \ peel "12"  (12 is in [10,26] ✓)
                ↓              ↓
             f("1")          f("")
                │               │
        peel "1"│               └─ base case → returns 1
                ↓
             f("")
                │
                └─ base case → returns 1
```

**Compute values bottom-up (from the leaves of the tree):**

| Call  | Computation        | Result |
|-------|--------------------|--------|
| `f("")`  | base case       | **1**  |
| `f("1")` | `f("") = 1`     | **1**  |
| `f("12")`| `f("1") + f("") = 1 + 1` | **2** ✅ |

**Mapping to real decodings:**
- Path `f("12") → f("1") → f("")` = peel `"2"` (→ B), then peel `"1"` (→ A) = **"AB"**
- Path `f("12") → f("")` = peel `"12"` (→ L) = **"L"**

---

### Example 2: `s = "226"` → expected answer: **3**

**The 3 valid decodings:** `"BBF"`, `"VF"`, `"BZ"`.

**Call tree:**

```
                       f("226")
                     /          \
           peel "6" /            \ peel "26"  (26 in [10,26] ✓)
                   ↓              ↓
                f("22")         f("2")  ← computed AGAIN (no memo)
                /    \             │
       peel "2"/      \ peel "22"  │ peel "2"
              ↓        ↓           ↓
           f("2")    f("")       f("")
              │      = 1           = 1
      peel "2"│
              ↓
           f("")
            = 1
```

**Compute values bottom-up:**

| Call     | Computation                  | Result |
|----------|------------------------------|--------|
| `f("")`   | base case                   | **1**  |
| `f("2")`  | `f("") = 1`                 | **1**  |
| `f("22")` | `f("2") + f("") = 1 + 1`    | **2**  |
| `f("226")`| `f("22") + f("2") = 2 + 1`  | **3** ✅ |

**Mapping to real decodings:**
- `f("226") → f("22") → f("2") → f("")` : peel `"6"`, then `"2"`, then `"2"` = **"BBF"**
- `f("226") → f("22") → f("")` (via 2-digit peel `"22"`) : peel `"6"`, then `"22"` = **"VF"**
- `f("226") → f("2") → f("")` (via 2-digit peel `"26"`) : peel `"26"`, then `"2"` = **"BZ"**

> ⚠ **The inefficiency:** `f("2")` appears **twice** in the tree — once under `f("22")` and once directly under `f("226")`. The brute force recomputes it both times. For a longer input this duplication grows exponentially, which is exactly what memoization (Section 7) fixes.

---

## 5. Bottom-Up Solution (Tabulation)

### The DP Array

`dp[i]` = **number of ways to decode the first `i` characters** of the string. Goal: compute `dp[n]`.

**Base cases:**

`dp[0] = 1` — the empty prefix has exactly 1 decoding (decode nothing). This feels odd, but it's the mathematical seed the recurrence needs. Proof: for `s = "12"` the answer is 2. At `i = 2`, the two-digit transition adds `dp[0]` — if `dp[0]` were 0, the `"L"` decoding would vanish entirely. `dp[0] = 1` is the only value that keeps the formula correct.

`dp[1]` — depends on the first character: `1` if `s[0] != '0'`, else `0`.

---

```js
var numDecodings = function (s) {
    const n = s.length;
    if (n === 0 || s[0] === '0') return 0;    // quick exit: starts with 0

    const dp = new Array(n + 1).fill(0);
    dp[0] = 1;    // seed: 1 way to decode empty string
    dp[1] = 1;    // first char is valid (we checked s[0] != '0' above)

    for (let i = 2; i <= n; i++) {
        const oneDigit = Number(s.substring(i - 1, i));   // the i-th char
        const twoDigit = Number(s.substring(i - 2, i));   // last 2 chars

        if (oneDigit >= 1 && oneDigit <= 9)   dp[i] += dp[i - 1];  // choice 1
        if (twoDigit >= 10 && twoDigit <= 26) dp[i] += dp[i - 2];  // choice 2
    }

    return dp[n];
};
```

### Line-by-Line Walkthrough

| Line | What it does | Why? |
|------|-------------|------|
| `if s[0] === '0'` return 0 | If string starts with `'0'`, no valid decoding exists | `"0..."` can never form a valid letter |
| `dp[0] = 1` | Seed the empty prefix | Needed so that 2-digit checks at `i=2` work |
| `dp[1] = 1` | First character is valid | We already verified `s[0] != '0'` |
| `oneDigit = s[i-1]` | Extract the **current** single digit | Using `i-1` because `dp` is 1-indexed but string is 0-indexed |
| `twoDigit = s[i-2..i-1]` | Extract the **last two** digits | The pair ending at current position |
| `dp[i] += dp[i-1]` | If single digit is valid, add all ways from before it | "I can reach here with a 1-step jump" |
| `dp[i] += dp[i-2]` | If two-digit code is valid, add all ways from before them | "I can reach here with a 2-step jump" |

---

## 6. Dry Run — Bottom-Up

### Example 1: `s = "12"`

**Setup:** `dp = [1, 1, 0]`

**i = 2:**
- `oneDigit = s[1] = "2"` → 2 is in `[1,9]` ✅ → `dp[2] += dp[1]` → `dp[2] = 0 + 1 = 1`
- `twoDigit = s[0..1] = "12"` → 12 is in `[10,26]` ✅ → `dp[2] += dp[0]` → `dp[2] = 1 + 1 = 2`

| i | oneDigit | valid? | twoDigit | valid? | dp[i] |
|---|----------|--------|----------|--------|-------|
| 0 | — | — | — | — | **1** (seed) |
| 1 | — | — | — | — | **1** |
| 2 | 2 | ✅ | 12 | ✅ | 1 + 1 = **2** |

**Answer: `dp[2] = 2`** ✅

---

### Example 2: `s = "226"`

**Setup:** `dp = [1, 1, 0, 0]`

**i = 2:**
- `oneDigit = "2"` ✅ → `dp[2] += dp[1] = 1`
- `twoDigit = "22"` ✅ (22 is in [10,26]) → `dp[2] += dp[0] = 1`
- **`dp[2] = 2`**

**i = 3:**
- `oneDigit = "6"` ✅ → `dp[3] += dp[2] = 2`
- `twoDigit = "26"` ✅ (26 is in [10,26]) → `dp[3] += dp[1] = 1`
- **`dp[3] = 3`**

| i | oneDigit | valid? | twoDigit | valid? | dp[i] |
|---|----------|--------|----------|--------|-------|
| 0 | — | — | — | — | **1** (seed) |
| 1 | — | — | — | — | **1** |
| 2 | 2 | ✅ | 22 | ✅ | 1 + 1 = **2** |
| 3 | 6 | ✅ | 26 | ✅ | 2 + 1 = **3** |

**Answer: `dp[3] = 3`** ✅

---

### Example 3: `s = "06"`

- `s[0] === '0'` → **return 0 immediately** ✅

No DP even needed — a string starting with `0` is always invalid.

---

## 7. Top-Down Solution (Recursion + Memoization)

This is the **brute force from Section 4 with one tiny addition**: a cache (`dp` object) keyed on the remaining substring. Every time we finish computing `findDecodingWays(x)`, we stash the answer in `dp[x]`. Next time someone asks for the same substring, we return the cached value instantly.

### The Code

```js
var numDecodings = function (s) {
    let dp = {};

    const findDecodingWays = (remainingString) => {
        const n = remainingString.length;

        // Cache hit — skip all the recursion below
        if (remainingString in dp) return dp[remainingString];

        let ans = 0;

        // Base cases (same as brute force)
        if (remainingString === '') return 1;
        if (remainingString === '0') return 0;

        const oneDigit = remainingString.substring(n - 1);
        const twoDigit = remainingString.substring(n - 2);

        if (oneDigit !== '0') {
            ans += findDecodingWays(remainingString.substring(0, n - 1));
        }

        if (twoDigit >= 10 && twoDigit <= 26) {
            ans += findDecodingWays(remainingString.substring(0, n - 2));
        }

        dp[remainingString] = ans;   // stash before returning
        return ans;
    };

    return findDecodingWays(s);
};
```

### Why `in dp` and not `dp[remainingString]`?

The code has this comment:
```js
// if(dp[remainingString]) return dp[remainingString]  // this gives TLE
if (remainingString in dp) return dp[remainingString]  // this is correct
```

**Why?** Some legitimate answers are `0` (e.g., `dp["30"] = 0`). A truthy check (`if (dp[x])`) treats `0` as "not cached yet" and **recomputes it every time** — which defeats the whole point of memoization and causes Time Limit Exceeded. Using the `in` operator checks whether the **key exists**, regardless of its value, so cached zeros are honored.

### Dry Run — Tracing Calls for `s = "226"` (with memo)

```
f("226")
 ├── f("22")                                     ← compute
 │    ├── f("2")                                 ← compute
 │    │    ├── f("") → 1
 │    │    └── (twoDigit "2" not in [10,26])
 │    │    dp["2"] = 1, return 1
 │    └── f("") → 1
 │    dp["22"] = 2, return 2
 │
 └── f("2")                                      ← ⚡ MEMO HIT → dp["2"] = 1
     (no recursion below this — returned instantly)

 dp["226"] = 2 + 1 = 3   ✅
```

Compare to the brute force trace: `f("2")` was **recomputed** there. Here it's cached after its first computation, so the second call is O(1).

### Complexity

- **Time:** `O(n)` — each unique suffix is computed at most once; there are `n` of them.
- **Space:** `O(n)` for the `dp` object + `O(n)` recursion stack.

---

## 8. Complexity

| Approach | Time | Space |
|----------|------|-------|
| Brute Force (pure recursion) | O(2^n) — every position branches into 2 calls, nothing cached | O(n) recursion stack |
| Top-Down (recursion + memo) | O(n) — each unique suffix computed once | O(n) memo + O(n) stack |
| Bottom-Up (tabulation) | O(n) — one pass | O(n) for dp array (can optimize to O(1) with 2 variables) |

Top-down and bottom-up solve the **same n subproblems**, just in opposite directions. Brute force solves the same subproblems too, but recomputes them exponentially many times.

---

## 9. Brute Force vs Top-Down vs Bottom-Up — Quick Comparison

| Aspect | Brute Force | Top-Down | Bottom-Up |
|--------|-------------|----------|-----------|
| Direction | Right → Left (peels from end) | Right → Left (peels from end, with memo) | Left → Right (builds `dp[0]` to `dp[n]`) |
| State meaning | `f(rem)` = ways to decode `rem` | `f(rem)` = ways to decode `rem` (cached) | `dp[i]` = ways to decode **first i chars** |
| Uses recursion? | Yes | Yes | No |
| Cache? | ❌ None — recomputes endlessly | ✅ Object keyed on substring | ✅ Array indexed by length |
| Time | O(2^n) | O(n) | O(n) |
| Space optimization | N/A | Hard — rewrite as iterative first | Easy — just keep last 2 values → O(1) |

---

## 10. Common Pitfalls & Edge Cases

1. **`'0'` at the start** → answer is always `0`. Return early.

2. **`'0'` in the middle** → it's only valid if the digit before it is `1` or `2` (forming `"10"` or `"20"`). The DP handles this automatically: when `oneDigit = 0`, we don't add `dp[i-1]`, so the only contribution comes from the `twoDigit` check.
   - `"10"` → `twoDigit = 10` ✅ → works
   - `"30"` → `twoDigit = 30` ❌ → `dp[i] = 0` → entire string becomes undecodable

3. **Two-digit range is `[10, 26]`, NOT `[1, 26]`** → `"06"` is NOT the same as `"6"`.

4. **`dp[0] = 1`** feels wrong but is essential → it's the **seed** that makes 2-digit transitions work. Without it, the first 2-digit code would always contribute 0.

---

## 11. The "Climbing Stairs" Connection

If you've solved [Climbing Stairs (LC 70)](https://leetcode.com/problems/climbing-stairs/), Decode Ways is **the same pattern** with added validity checks:

| Climbing Stairs | Decode Ways |
|-----------------|-------------|
| `dp[i] = dp[i-1] + dp[i-2]` always | `dp[i] = dp[i-1] + dp[i-2]` only if valid |
| Every 1-step and 2-step is allowed | 1-step blocked if digit is `0` |
| | 2-step blocked if pair is outside `[10, 26]` |

That's it — same skeleton, just with guards on the transitions!
