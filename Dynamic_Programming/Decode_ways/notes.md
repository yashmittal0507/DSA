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

## 3. Building the DP Formula — Explained With an Example

### What does `dp[i]` mean?

`dp[i]` = **number of ways to decode the first `i` characters** of the string.

Our goal is to find `dp[n]` where `n` is the length of the string.

### Let's Build the Intuition Step-by-Step with `s = "226"`

Instead of jumping to the formula, let's **discover** it by asking: at each position, what are my options?

---

#### Step 1: `dp[0]` — The empty string `""`

How many ways to decode nothing? **1 way** (do nothing).

> This feels weird, but it's a necessary **seed**. You'll see why in Step 3.

```
dp[0] = 1       Decodings of "": { "" }     (1 way — the empty decoding)
```

---

#### Step 2: `dp[1]` — The string `"2"`

The first character is `'2'`. Is it a valid single digit? Yes (`2` → B).

```
dp[1] = 1       Decodings of "2": { "B" }    (1 way)
```

---

#### Step 3: `dp[2]` — The string `"22"`

Now we're at the second character. Here's where the **two choices** appear:

**Choice 1 — Take the last 1 digit as its own letter:**
```
Take "2" (the 2nd char) as a single letter → B
This means the part BEFORE it, "2", must already be decoded.
How many ways to decode "2"?  That's dp[1] = 1  → { "B" }
So we get: each decoding of "2" + "B" at the end  →  { "B" + "B" } = { "BB" }
```

**Choice 2 — Take the last 2 digits as one letter:**
```
Take "22" (chars 1 & 2 together) as one letter → V (22 is in [10,26] ✅)
This means the part BEFORE them, "", must already be decoded.
How many ways to decode ""?  That's dp[0] = 1  → { "" }
So we get: each decoding of "" + "V" at the end  →  { "" + "V" } = { "V" }
```

> **THIS is why dp[0] = 1 matters!** If dp[0] were 0, we'd lose the "V" decoding entirely.

**Combining both choices:**
```
dp[2] = dp[1] + dp[0] = 1 + 1 = 2
Decodings of "22": { "BB", "V" }    (2 ways)
```

---

#### Step 4: `dp[3]` — The full string `"226"`

Same logic again — what are my choices for the **last** character(s)?

**Choice 1 — Take the last 1 digit `"6"` as its own letter:**
```
Take "6" → F
The part BEFORE it is "22", which has dp[2] = 2 decodings → { "BB", "V" }
So we get: { "BB"+"F", "V"+"F" } = { "BBF", "VF" }
→ contributes dp[2] = 2 ways
```

**Choice 2 — Take the last 2 digits `"26"` as one letter:**
```
Take "26" → Z (26 is in [10,26] ✅)
The part BEFORE them is "2", which has dp[1] = 1 decoding → { "B" }
So we get: { "B"+"Z" } = { "BZ" }
→ contributes dp[1] = 1 way
```

**Combining both choices:**
```
dp[3] = dp[2] + dp[1] = 2 + 1 = 3
Decodings of "226": { "BBF", "VF", "BZ" }    (3 ways) ✅
```

---

### Now the Formula Makes Sense!

After seeing the example, the formula just says:

```
dp[i] = 0  (start with zero, then add valid choices)

Choice 1: Can the last digit stand alone as a letter? (is it 1–9?)
    YES → dp[i] += dp[i-1]
    Meaning: "Take every way to decode the part BEFORE this digit,
              and add this new letter at the end"

Choice 2: Can the last TWO digits form a letter together? (is it 10–26?)
    YES → dp[i] += dp[i-2]
    Meaning: "Take every way to decode the part BEFORE these 2 digits,
              and add this new letter at the end"
```

**The KEY insight:** `dp[i-1]` and `dp[i-2]` already contain ALL the ways to decode the earlier part. We don't need to recount them — we just **extend** each of those existing decodings with one more letter.

### Visualizing it:

```
String:    "  2   2   6  "
Index:      0   1   2

dp[3] asks: "How many ways to decode ALL 3 characters?"

Option A: [  decode "22" somehow  ] + [ "6" as F ]
           ←── dp[2] ways ──→        ← 1 letter →
           { "BB", "V" }          +     "F"
           = { "BBF", "VF" }      →  dp[2] = 2 ways

Option B: [  decode "2" somehow   ] + [ "26" as Z ]
           ←── dp[1] ways ──→        ← 1 letter  →
           { "B" }                +     "Z"
           = { "BZ" }             →  dp[1] = 1 way

Total: dp[3] = 2 + 1 = 3
```

### Base Cases

#### Why `dp[0] = 1`? — It's reverse-engineered, not intuitive!

"1 way to decode an empty string" sounds weird. That's because `dp[0] = 1` is **NOT** derived from real-world logic. It's **reverse-engineered** from what the formula needs to produce correct results.

**Proof:** Take `s = "12"`. We know the answer is `2` (`"AB"` and `"L"`).

```
dp[1] = 1  (one way to decode "1" → "A")
dp[2] = ?  (we want this to be 2)

Apply the formula at i = 2:
  oneDigit = "2" → valid  → dp[2] += dp[1]  → dp[2] = 1
  twoDigit = "12" → valid → dp[2] += dp[0]  → dp[2] = 1 + dp[0]

We need dp[2] = 2
So:  1 + dp[0] = 2  →  dp[0] MUST be 1
```

**`dp[0] = 1` is the only value that makes the formula give correct answers.** It's a mathematical seed — don't try to give it real-world meaning. Just know: **the recurrence breaks without it.**

#### Why `dp[1] = 1` (or `0`)?

- If `s[0] != '0'` → `dp[1] = 1` (one valid letter)
- If `s[0] == '0'` → `dp[1] = 0` (no letter for `0`, so 0 ways)

---

## 4. Brute Force Solution (Pure Recursion)

Before jumping to DP, let's solve it the **simplest possible way** — just recursion, no memoization, no table. This solution directly mirrors the recurrence: at every step, try both choices (take 1 digit, take 2 digits) and sum up the valid ways.

### The Idea — Shrink From the Back

Instead of building answers from index 0 to n (like tabulation does), this approach **chops digits off the end** of the string and recurses on what's left.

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

## 5. Dry Run — Brute Force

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

> ⚠ **The inefficiency:** `f("2")` appears **twice** in the tree — once under `f("22")` and once directly under `f("226")`. The brute force recomputes it both times. For a longer input this duplication grows exponentially, which is exactly what memoization (Section 8) fixes.

---

## 6. Bottom-Up Solution (Tabulation)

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

## 7. Dry Run — Bottom-Up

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

## 8. Top-Down Solution (Recursion + Memoization)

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

## 9. Complexity

| Approach | Time | Space |
|----------|------|-------|
| Brute Force (pure recursion) | O(2^n) — every position branches into 2 calls, nothing cached | O(n) recursion stack |
| Top-Down (recursion + memo) | O(n) — each unique suffix computed once | O(n) memo + O(n) stack |
| Bottom-Up (tabulation) | O(n) — one pass | O(n) for dp array (can optimize to O(1) with 2 variables) |

Top-down and bottom-up solve the **same n subproblems**, just in opposite directions. Brute force solves the same subproblems too, but recomputes them exponentially many times.

---

## 10. Brute Force vs Top-Down vs Bottom-Up — Quick Comparison

| Aspect | Brute Force | Top-Down | Bottom-Up |
|--------|-------------|----------|-----------|
| Direction | Right → Left (peels from end) | Right → Left (peels from end, with memo) | Left → Right (builds `dp[0]` to `dp[n]`) |
| State meaning | `f(rem)` = ways to decode `rem` | `f(rem)` = ways to decode `rem` (cached) | `dp[i]` = ways to decode **first i chars** |
| Uses recursion? | Yes | Yes | No |
| Cache? | ❌ None — recomputes endlessly | ✅ Object keyed on substring | ✅ Array indexed by length |
| Time | O(2^n) | O(n) | O(n) |
| Space optimization | N/A | Hard — rewrite as iterative first | Easy — just keep last 2 values → O(1) |

---

## 11. Common Pitfalls & Edge Cases

1. **`'0'` at the start** → answer is always `0`. Return early.

2. **`'0'` in the middle** → it's only valid if the digit before it is `1` or `2` (forming `"10"` or `"20"`). The DP handles this automatically: when `oneDigit = 0`, we don't add `dp[i-1]`, so the only contribution comes from the `twoDigit` check.
   - `"10"` → `twoDigit = 10` ✅ → works
   - `"30"` → `twoDigit = 30` ❌ → `dp[i] = 0` → entire string becomes undecodable

3. **Two-digit range is `[10, 26]`, NOT `[1, 26]`** → `"06"` is NOT the same as `"6"`.

4. **`dp[0] = 1`** feels wrong but is essential → it's the **seed** that makes 2-digit transitions work. Without it, the first 2-digit code would always contribute 0.

---

## 12. The "Climbing Stairs" Connection

If you've solved [Climbing Stairs (LC 70)](https://leetcode.com/problems/climbing-stairs/), Decode Ways is **the same pattern** with added validity checks:

| Climbing Stairs | Decode Ways |
|-----------------|-------------|
| `dp[i] = dp[i-1] + dp[i-2]` always | `dp[i] = dp[i-1] + dp[i-2]` only if valid |
| Every 1-step and 2-step is allowed | 1-step blocked if digit is `0` |
| | 2-step blocked if pair is outside `[10, 26]` |

That's it — same skeleton, just with guards on the transitions!
