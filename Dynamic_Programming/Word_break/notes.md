# [Word Break — LeetCode 139](https://leetcode.com/problems/word-break/description/)

---

## Understanding the Problem

You are given:
- A string `s` (e.g., `"leetcode"`)
- A list of dictionary words `wordDict` (e.g., `["leet", "code"]`)

**Goal:** Return `true` if `s` can be split into one or more words that ALL exist in `wordDict`.

**Key rules:**
- You must use the **entire** string `s` — no leftover characters allowed.
- You **can reuse** the same word from `wordDict` multiple times.
- The order of words in the split must match the order in `s`.

---

## Why Can `"catsandog"` Return `false`?

> **Input:** `s = "catsandog"`, `wordDict = ["cats", "dog", "sand", "and", "cat"]`
> **Output:** `false`

At first glance this looks like it should work — there are matching words like `"cat"`, `"cats"`, `"sand"`, `"and"`, `"dog"`. But notice the string ends in **`"og"`**, not `"dog"`.

Let's try every possible way to split the string:

| Split attempt | Words used | Remaining after all splits | Valid? |
|---|---|---|---|
| `"cat"` + `"sand"` + ? | cat, sand | `"og"` — not in dict ❌ | ❌ |
| `"cat"` + `"sand"` + ? | cat, and... | wait, `"sand"` ≠ `"and"` path | — |
| `"cat"` + `"s"` + ? | `"s"` not in dict | — | ❌ |
| `"cats"` + `"and"` + ? | cats, and | `"og"` — not in dict ❌ | ❌ |
| `"cats"` + `"and"` + `"og"` | — | `"og"` not in dict ❌ | ❌ |
| `"cats"` + `"dog"` + ? | cats, dog | nothing left to split `"an"` before `"dog"`... | ❌ |

**The core problem:** No matter how you slice it, you always end up with the leftover `"og"` at the end, which is not in the dictionary. The word `"dog"` starts at index 6, but the string ends at index 9 — you'd need the `"d"` from before, and that `"d"` is already "consumed" by `"and"` or `"sand"`.

```
c a t s a n d o g
          ↑       ↑
          The "d" here is part of "sand" or "and"
          So "dog" can never start cleanly — "og" is always left over
```

> **Key rule reminder:** You must consume the **entire** string. Even one leftover character makes it `false`.

---

## Building Intuition With an Example First

Before jumping to algorithms, let's think about how **you** would solve this manually.

> String: `"leetcode"`, wordDict: `["leet", "code"]`

You'd probably do this:
1. Look at the **start** of the string.
2. Ask: "Does any word in my dictionary match the beginning?"
   - Does `"leet"` match the start? → YES! (`"leetcode"` starts with `"leet"`)
3. Now chop off `"leet"` and look at the **remaining** part: `"code"`
4. Ask: "Does any word match the start of `"code"`?"
   - Does `"code"` match? → YES!
5. Nothing left. We used the whole string → ✅ `true`

This is exactly how our algorithm will work — a **greedy prefix-matching** approach repeated recursively!

---

> Now let's try: `"catsandog"`, wordDict: `["cats", "dog", "sand", "and", "cat"]`

1. Start of `"catsandog"`. Try each word:
   - `"cat"` matches → remaining: `"sandog"`
   - `"cats"` matches → remaining: `"andog"`
2. Try `"sandog"`:
   - `"sand"` matches → remaining: `"og"` — but nothing matches `"og"` ❌
   - `"and"` matches? No — `"sandog"` starts with `"s"`, not `"and"` ❌
3. Try `"andog"`:
   - `"and"` matches → remaining: `"og"` — nothing matches ❌
4. All paths fail → return `false`

**Key insight:** We need to try ALL possible ways to split the string, because one split might fail while another succeeds.

---

## How Did We Arrive at the Brute Force?

The manual approach above is essentially **recursion**: take a prefix of `s`, check if it's in `wordDict`, and then recurse on the remaining suffix.

### The Core Recursive Idea

```
canBreak(s, start):
    if start == len(s) → entire string consumed → return true
    
    for end from start+1 to len(s):
        prefix = s[start..end]          ← try this chunk
        if prefix is in wordDict:
            if canBreak(s, end):        ← can we break the rest?
                return true
    
    return false  ← no split worked
```

We use an index `start` that tracks **where we are in the string**. At each step, we try every possible "next word" (all substrings from `start` to some `end`), check if it's in the dictionary, and recurse on what's left.

---

## Algorithm (Brute Force Recursion)

```
function canBreak(s, start, wordDict):

    BASE CASE:
    if start == len(s):
        return true   ← consumed the whole string, valid!
    
    RECURSIVE CASE:
    for end = start+1 to len(s)+1:
        prefix = s[start : end]
        if prefix is in wordDict:
            if canBreak(s, end, wordDict) == true:
                return true
    
    return false
```

**Convert wordDict to a Set** for O(1) lookup instead of O(n) list search.

---

### 🔍 Breaking Down the Algorithm — What Do `start` and `end` Actually Mean?

Think of it like a **"sliding knife"** on the string.

`start` = your **left hand** — marks where you are currently standing.
`end` = your **right hand / knife** — slides right to cut off a chunk.

```
s = "leetcode"
     ^   ^
     |   end (slides right, trying every possible cut)
     start (fixed at this level of recursion)
```

**The loop tries every possible "first cut":**

```
start = 0  (standing at the beginning)

end = 1  →  cut = s[0:1] = "l"       → not in dict ❌ skip
end = 2  →  cut = s[0:2] = "le"      → not in dict ❌ skip
end = 3  →  cut = s[0:3] = "lee"     → not in dict ❌ skip
end = 4  →  cut = s[0:4] = "leet"    → IN DICT ✅
              → Recurse: can we break the REST? → canBreak(s, 4)
end = 5  →  cut = s[0:5] = "leetc"   → not in dict ❌ skip
...
```

**What happens when a cut works?**

When `"leet"` is found in the dict, you ask: *"OK, assuming I cut here, can the REST of the string also be broken?"*

The rest is `s[4:]` = `"code"`. So you call `canBreak(s, 4)`:

```
canBreak(s, 4):
  start = 4  (now standing at index 4)
  end = 5  →  "c"     → ❌ skip
  end = 6  →  "co"    → ❌ skip
  end = 7  →  "cod"   → ❌ skip
  end = 8  →  "code"  → ✅ → canBreak(s, 8)

canBreak(s, 8):
  start == len(s) == 8  →  return TRUE ✅  (nothing left!)
```

**The chain of returns bubbles back up:**

```
Level 1: start=0, end slides → finds "leet" at end=4
Level 2:             start=4, end slides → finds "code" at end=8
Level 3:                         start=8 == len(s) → DONE ✅

canBreak(8) → true
canBreak(4) → true  (because inner call returned true)
canBreak(0) → true ✅
```

**Why `return false` at the bottom?**

If the `end` loop finishes without ever finding a valid word that **also** leads to a successful rest-of-string, it means: *"I'm stuck here — no way forward from this position."*

> **One-line summary:**
> `canBreak(start)` = "Can I break `s` starting from position `start`?"
> Try every possible **first word** (`s[start:end]`). If it's in the dict AND the **remaining part** can also be broken → `true`. If nothing works → `false`.

---



```python
def wordBreak(s, wordDict):
    wordSet = set(wordDict)          # ← Why Set? Explained below ⬇️

    def canBreak(start):
        if start == len(s):
            return True                       # used entire string
        
        for end in range(start + 1, len(s) + 1):   # ← Why len(s)+1? Explained below ⬇️
            prefix = s[start:end]
            if prefix in wordSet:
                if canBreak(end):             # try to break the rest
                    return True
        
        return False

    return canBreak(0)
```

### Code (Brute Force — JavaScript)

```javascript
var wordBreak = function(s, wordDict) {
    const wordSet = new Set(wordDict);
    const n = s.length;

    function canBreak(start) {
        if (start === n) return true;          // used entire string

        for (let end = start + 1; end <= n; end++) {
            const prefix = s.slice(start, end);
            if (wordSet.has(prefix)) {
                if (canBreak(end)) return true; // try to break the rest
            }
        }

        return false;
    }

    return canBreak(0);
};
```

---

### ❓ Why `set(wordDict)` and not just use `wordDict` directly?

Every time we do `if prefix in wordSet`, Python has to search for that word.

- **If `wordDict` is a List `[]`:** Python scans the list from the beginning, checking each word one by one until it finds a match or reaches the end. This is **O(n)** — slow for large dictionaries.
- **If `wordSet` is a Set `{}`:** Python uses a hash table — it computes the hash of `prefix` and jumps directly to that location. This is **O(1)** — instant, regardless of dictionary size.

```
wordDict = ["cats", "dog", "sand", "and", "cat"]

Check "leet" in wordDict (list):  cats? ❌  dog? ❌  sand? ❌  and? ❌  cat? ❌  → scanned ALL 5
Check "leet" in wordSet  (set):   hash("leet") → jump to slot → not found ❌  → checked ONCE
```

Since we check `prefix in wordSet` inside a **nested loop** (once per `end` value, per `start` value), we can do this check potentially **hundreds of times**. Making each check O(1) instead of O(n) adds up to a massive speedup.

> **Rule of thumb:** Whenever you need to repeatedly ask "is X in this collection?", convert it to a `Set` first.

---

### ❓ Why `range(start + 1, len(s) + 1)` and not `range(start + 1, len(s))`?

In Python, `s[start:end]` gives characters from index `start` up to **but NOT including** `end`.

So to get the **last character** of the string (at index `len(s) - 1`), `end` must equal `len(s)`.

```
s = "code"   (len = 4, indices 0..3)

end = 1  → s[0:1] = "c"
end = 2  → s[0:2] = "co"
end = 3  → s[0:3] = "cod"
end = 4  → s[0:4] = "code"   ← end must reach len(s) to include the full word!

If we used range(start+1, len(s)):   end goes 1, 2, 3  → "code" is NEVER tried ❌
If we used range(start+1, len(s)+1): end goes 1, 2, 3, 4 → "code" IS tried ✅
```

**If we stopped at `len(s)` instead of `len(s) + 1`**, we would never be able to match a word that goes all the way to the end of the string — we'd miss `"code"` in `"leetcode"` and the answer would always be `false` even when it should be `true`.

---

---

## Dry Run: Brute Force on Example 1

> `s = "leetcode"`, `wordDict = ["leet", "code"]`
> Expected: `true`

```
canBreak(0)  → looking at "leetcode" from index 0
  try end=1: prefix = "l"       → not in dict ❌
  try end=2: prefix = "le"      → not in dict ❌
  try end=3: prefix = "lee"     → not in dict ❌
  try end=4: prefix = "leet"    → IN DICT ✅
    canBreak(4)  → looking at "code" from index 4
      try end=5: prefix = "c"      → not in dict ❌
      try end=6: prefix = "co"     → not in dict ❌
      try end=7: prefix = "cod"    → not in dict ❌
      try end=8: prefix = "code"   → IN DICT ✅
        canBreak(8)  → start == len(s) == 8 → return TRUE ✅
      ← canBreak(4) returns TRUE ✅
  ← canBreak(0) returns TRUE ✅

Final answer: true ✅
```

---

## Dry Run: Brute Force on Example 3 — Detailed Step by Step

> `s = "catsandog"`, `wordDict = ["cats", "dog", "sand", "and", "cat"]`
> Expected: `false`
### 🔑 Key thing to understand BEFORE reading the dry run

When `canBreak(end)` returns `false`, **we do NOT exit the current function**.
We just move on to the **next value of `end` in the loop**.

```python
for end in range(start + 1, n + 1):    # ← this loop keeps running!
    prefix = s[start:end]
    if prefix in wordSet:
        if canBreak(end):               # ← if THIS returns false...
            return True                 # ← ...we SKIP this line
                                        #    and loop continues to next 'end'
return False                            # ← only reach here if ALL end values failed
```

---

### 🟢 canBreak(0) — working on full string `"catsandog"`

The loop tries **end = 1, 2, 3, 4, 5, 6, 7, 8, 9** one by one:

```
end=1 → prefix = s[0:1] = "c"         → not in dict ❌ → loop continues
end=2 → prefix = s[0:2] = "ca"        → not in dict ❌ → loop continues
end=3 → prefix = s[0:3] = "cat"       → IN DICT ✅
```

`"cat"` found! → call `canBreak(3)` to check if the rest `"sandog"` can be broken.

> ⬇️ canBreak(0) loop is now **PAUSED at end=3**. We go into canBreak(3).

---

### 🟡 canBreak(3) — working on `s[3:]` = `"sandog"`

```
end=4 → prefix = s[3:4] = "s"         → not in dict ❌
end=5 → prefix = s[3:5] = "sa"        → not in dict ❌
end=6 → prefix = s[3:6] = "san"       → not in dict ❌
end=7 → prefix = s[3:7] = "sand"      → IN DICT ✅
```

`"sand"` found! → call `canBreak(7)` to check if `"og"` can be broken.

> ⬇️ canBreak(3) loop is now **PAUSED at end=7**. We go into canBreak(7).

---

### 🔴 canBreak(7) — working on `s[7:]` = `"og"`

```
end=8 → prefix = s[7:8] = "o"         → not in dict ❌
end=9 → prefix = s[7:9] = "og"        → not in dict ❌
```

Loop finished. Nothing worked. **return `False`** ❌

> ⬆️ We return to canBreak(3) which was paused at end=7.

---

### 🟡 Back in canBreak(3) — canBreak(7) just returned `false`

```python
# canBreak(7) returned false, so:
if canBreak(end): return True    # ← condition is false, we SKIP this
# loop just continues to next end value!

end=8 → prefix = s[3:8] = "sando"    → not in dict ❌
end=9 → prefix = s[3:9] = "sandog"   → not in dict ❌
```

Loop finished. **return `False`** ❌

> ⬆️ We return to canBreak(0) which was paused at end=3.

---

### 🟢 Back in canBreak(0) — canBreak(3) just returned `false`

This is the crucial moment — **how do we try `"cats"`?**

```python
# canBreak(3) returned false, so:
if canBreak(end): return True    # ← condition is false, we SKIP this
# THE LOOP CONTINUES to end=4!

end=4 → prefix = s[0:4] = "cats"     → IN DICT ✅  ← here we try "cats"!
```

`"cats"` found! → call `canBreak(4)` to check if `"andog"` can be broken.

> ⬇️ canBreak(0) loop now **PAUSED at end=4**. We go into canBreak(4).

---

### 🟡 canBreak(4) — working on `s[4:]` = `"andog"`

```
end=5 → prefix = s[4:5] = "a"         → not in dict ❌
end=6 → prefix = s[4:6] = "an"        → not in dict ❌
end=7 → prefix = s[4:7] = "and"       → IN DICT ✅
```

`"and"` found! → call `canBreak(7)` to check if `"og"` can be broken.

> ⬇️ We go into canBreak(7) — we've seen this before!

---

### 🔴 canBreak(7) — `s[7:]` = `"og"` (computed AGAIN — wasted work!)

```
"o"  → not in dict ❌
"og" → not in dict ❌
```
**return `False`** ❌

> ⬆️ Back in canBreak(4). Loop continues.

```
end=8 → prefix = s[4:8] = "ando"     → not in dict ❌
end=9 → prefix = s[4:9] = "andog"    → not in dict ❌
```

**return `False`** ❌

> ⬆️ Back in canBreak(0). Loop continues from end=4.

---

### 🟢 canBreak(0) finishes the loop

```
end=5 → "catsa"     → not in dict ❌
end=6 → "catsan"    → not in dict ❌
end=7 → "catsand"   → not in dict ❌
end=8 → "catsando"  → not in dict ❌
end=9 → "catsandog" → not in dict ❌
```

Loop finished. All options exhausted. **return `False`** ❌

**Final answer: `false`** ✅

---

### 📊 Full Call Tree Summary

```
canBreak(0)
├── end=3: "cat" ✅ → canBreak(3)
│               ├── end=7: "sand" ✅ → canBreak(7)
│               │               ├── "o"  ❌
│               │               └── "og" ❌ → return false
│               │   canBreak(7) returned false → loop continues in canBreak(3)
│               ├── end=8: "sando"  ❌
│               └── end=9: "sandog" ❌ → return false
│   canBreak(3) returned false → loop continues in canBreak(0)!
│
├── end=4: "cats" ✅ → canBreak(4)   ← loop moved from end=3 to end=4
│               ├── end=7: "and" ✅ → canBreak(7)
│               │               └── (same as above) → return false
│               │   canBreak(7) returned false → loop continues in canBreak(4)
│               ├── end=8: "ando"  ❌
│               └── end=9: "andog" ❌ → return false
│   canBreak(4) returned false → loop continues in canBreak(0)
│
└── end=5..9: all prefixes not in dict ❌ → return false
```

**The Problem:** `canBreak(7)` (checking `"og"`) was computed **twice**. With larger strings, this repeated work explodes exponentially.

---

## Why Does Brute Force Get Slow?

| Input | Recursive calls |
|-------|----------------|
| length 10 | ~hundreds |
| length 20 | ~thousands |
| length 300 (max constraint) | potentially 2^300 — impossible! |

The brute force is **O(2^n)** in the worst case — exponential. We compute the same subproblems again and again.

**Overlapping subproblems = sign to use Dynamic Programming!**

---

## Optimized Approach 1: Top-Down DP (Memoization)

### The Fix: Cache Already-Computed Answers

Instead of recomputing `canBreak(7)` multiple times, we store the result the first time we compute it and reuse it.

```
memo = {}   ← maps start_index → true/false

function canBreak(start):
    if start == len(s): return true
    
    if start in memo: return memo[start]   ← already computed!
    
    for end = start+1 to len(s)+1:
        if s[start:end] in wordSet:
            if canBreak(end) == true:
                memo[start] = true
                return true
    
    memo[start] = false
    return false
```

### Why Only 1D Memo?

Unlike Coin Change 2 (which needed 2D memo for `[remAmount][startCoin]`), here our function only has **one** parameter that changes: `start`. So a simple 1D array/dictionary is enough.

`memo[i]` = "Can the substring `s[i:]` be broken into valid words?"

### Code (Top-Down Memoization — Python)

```python
def wordBreak(s, wordDict):
    wordSet = set(wordDict)
    memo = {}

    def canBreak(start):
        if start == len(s):
            return True
        if start in memo:
            return memo[start]       # cache hit!
        
        for end in range(start + 1, len(s) + 1):
            if s[start:end] in wordSet:
                if canBreak(end):
                    memo[start] = True
                    return True
        
        memo[start] = False
        return False

    return canBreak(0)
```

### Code (Top-Down Memoization — JavaScript)

```javascript
var wordBreak = function(s, wordDict) {
    const wordSet = new Set(wordDict);
    const n = s.length;
    const memo = new Map();

    function canBreak(start) {
        if (start === n) return true;
        if (memo.has(start)) return memo.get(start);  // cache hit!

        for (let end = start + 1; end <= n; end++) {
            if (wordSet.has(s.slice(start, end))) {
                if (canBreak(end)) {
                    memo.set(start, true);
                    return true;
                }
            }
        }

        memo.set(start, false);
        return false;
    }

    return canBreak(0);
};
```

**Time:** O(n² × m) where n = len(s), m = avg word length (for substring comparison)
**Space:** O(n) for memo + O(n) call stack

---

## Dry Run: Top-Down Memoization on Example 1

> `s = "leetcode"` (n=8), `wordDict = ["leet", "code"]`
> `wordSet = {"leet", "code"}`, `memo = {} (empty Map)`
> Expected: `true`

```
canBreak(0) — checking s[0:] = "leetcode"
│  memo.has(0)? No → compute
│
│  Loop: end goes from 1 to 8
│  end=1 → s.slice(0,1) = "l"        → wordSet.has("l")? No  ❌
│  end=2 → s.slice(0,2) = "le"       → wordSet.has("le")? No  ❌
│  end=3 → s.slice(0,3) = "lee"      → wordSet.has("lee")? No  ❌
│  end=4 → s.slice(0,4) = "leet"     → wordSet.has("leet")? Yes ✅
│     → call canBreak(4)
│
│     canBreak(4) — checking s[4:] = "code"
│     │  memo.has(4)? No → compute
│     │
│     │  Loop: end goes from 5 to 8
│     │  end=5 → s.slice(4,5) = "c"      → wordSet.has("c")? No  ❌
│     │  end=6 → s.slice(4,6) = "co"     → wordSet.has("co")? No  ❌
│     │  end=7 → s.slice(4,7) = "cod"    → wordSet.has("cod")? No  ❌
│     │  end=8 → s.slice(4,8) = "code"   → wordSet.has("code")? Yes ✅
│     │     → call canBreak(8)
│     │
│     │     canBreak(8) — start === n (8 === 8)
│     │     │  return true ✅
│     │
│     │  canBreak(8) returned true
│     │  memo.set(4, true)    → memo = {4: true}
│     │  return true ✅
│
│  canBreak(4) returned true
│  memo.set(0, true)    → memo = {4: true, 0: true}
│  return true ✅

Final answer: true ✅
Final memo state: {4: true, 0: true}
```

---

## Dry Run: Top-Down Memoization on Example 2

> `s = "applepenapple"` (n=13), `wordDict = ["apple", "pen"]`
> `wordSet = {"apple", "pen"}`, `memo = {} (empty Map)`
> Expected: `true`

```
canBreak(0) — checking s[0:] = "applepenapple"
│  memo.has(0)? No → compute
│
│  Loop: end goes from 1 to 13
│  end=1 → "a"      → No  ❌
│  end=2 → "ap"     → No  ❌
│  end=3 → "app"    → No  ❌
│  end=4 → "appl"   → No  ❌
│  end=5 → "apple"  → Yes ✅
│     → call canBreak(5)
│
│     canBreak(5) — checking s[5:] = "penapple"
│     │  memo.has(5)? No → compute
│     │
│     │  Loop: end goes from 6 to 13
│     │  end=6 → "p"     → No  ❌
│     │  end=7 → "pe"    → No  ❌
│     │  end=8 → "pen"   → Yes ✅
│     │     → call canBreak(8)
│     │
│     │     canBreak(8) — checking s[8:] = "apple"
│     │     │  memo.has(8)? No → compute
│     │     │
│     │     │  Loop: end goes from 9 to 13
│     │     │  end=9  → "a"      → No  ❌
│     │     │  end=10 → "ap"     → No  ❌
│     │     │  end=11 → "app"    → No  ❌
│     │     │  end=12 → "appl"   → No  ❌
│     │     │  end=13 → "apple"  → Yes ✅
│     │     │     → call canBreak(13)
│     │     │
│     │     │     canBreak(13) — start === n (13 === 13)
│     │     │     │  return true ✅
│     │     │
│     │     │  canBreak(13) returned true
│     │     │  memo.set(8, true)    → memo = {8: true}
│     │     │  return true ✅
│     │
│     │  canBreak(8) returned true
│     │  memo.set(5, true)    → memo = {8: true, 5: true}
│     │  return true ✅
│
│  canBreak(5) returned true
│  memo.set(0, true)    → memo = {8: true, 5: true, 0: true}
│  return true ✅

Final answer: true ✅
Split found: "apple" + "pen" + "apple" (word "apple" reused!)
Final memo state: {8: true, 5: true, 0: true}
```

---

## Dry Run: Top-Down Memoization on Example 3

> `s = "catsandog"` (n=9), `wordDict = ["cats", "dog", "sand", "and", "cat"]`
> `wordSet = {"cats", "dog", "sand", "and", "cat"}`, `memo = {} (empty Map)`
> Expected: `false`

```
canBreak(0) — checking s[0:] = "catsandog"
│  memo.has(0)? No → compute
│
│  Loop: end goes from 1 to 9
│  end=1 → "c"     → No  ❌
│  end=2 → "ca"    → No  ❌
│  end=3 → "cat"   → Yes ✅
│     → call canBreak(3)
│
│     canBreak(3) — checking s[3:] = "sandog"
│     │  memo.has(3)? No → compute
│     │
│     │  Loop: end goes from 4 to 9
│     │  end=4 → "s"      → No  ❌
│     │  end=5 → "sa"     → No  ❌
│     │  end=6 → "san"    → No  ❌
│     │  end=7 → "sand"   → Yes ✅
│     │     → call canBreak(7)
│     │
│     │     canBreak(7) — checking s[7:] = "og"
│     │     │  memo.has(7)? No → compute
│     │     │
│     │     │  Loop: end goes from 8 to 9
│     │     │  end=8 → "o"   → No  ❌
│     │     │  end=9 → "og"  → No  ❌
│     │     │
│     │     │  Loop finished, no match found
│     │     │  memo.set(7, false)    → memo = {7: false}
│     │     │  return false ❌
│     │
│     │  canBreak(7) returned false → loop continues in canBreak(3)
│     │  end=8 → "sando"  → No  ❌
│     │  end=9 → "sandog" → No  ❌
│     │
│     │  Loop finished, no match found
│     │  memo.set(3, false)    → memo = {7: false, 3: false}
│     │  return false ❌
│
│  canBreak(3) returned false → loop continues in canBreak(0)
│  end=4 → "cats"  → Yes ✅
│     → call canBreak(4)
│
│     canBreak(4) — checking s[4:] = "andog"
│     │  memo.has(4)? No → compute
│     │
│     │  Loop: end goes from 5 to 9
│     │  end=5 → "a"     → No  ❌
│     │  end=6 → "an"    → No  ❌
│     │  end=7 → "and"   → Yes ✅
│     │     → call canBreak(7)
│     │
│     │     ⚡ CACHE HIT! memo.has(7) = true
│     │     memo.get(7) = false → return false immediately!
│     │     (Saved recomputing "og" — already know it fails)
│     │
│     │  canBreak(7) returned false → loop continues in canBreak(4)
│     │  end=8 → "ando"  → No  ❌
│     │  end=9 → "andog" → No  ❌
│     │
│     │  Loop finished, no match found
│     │  memo.set(4, false)    → memo = {7: false, 3: false, 4: false}
│     │  return false ❌
│
│  canBreak(4) returned false → loop continues in canBreak(0)
│  end=5 → "catsa"     → No  ❌
│  end=6 → "catsan"    → No  ❌
│  end=7 → "catsand"   → No  ❌
│  end=8 → "catsando"  → No  ❌
│  end=9 → "catsandog" → No  ❌
│
│  Loop finished, no match found
│  memo.set(0, false)    → memo = {7: false, 3: false, 4: false, 0: false}
│  return false ❌

Final answer: false ✅
Final memo state: {7: false, 3: false, 4: false, 0: false}
```

**Key savings from memoization:** When `canBreak(4)` tried `"and"` and called `canBreak(7)`, instead of recomputing whether `"og"` can be broken (like brute force would), it instantly got `false` from the memo cache. With longer strings, these savings grow exponentially.

---

## Optimized Approach 2: Bottom-Up DP (Tabulation) — Most Optimal

### From Recursion to Iteration: The Flip

In top-down, we start at index 0 and recurse forward.
In bottom-up, we start from the **end** of the string and build our answer **forward to the start**.

Actually, the most common bottom-up formulation goes **left to right**: we build a `dp` array where:

```
dp[i] = true  if s[0..i-1] (first i characters) can be broken into valid words
dp[i] = false otherwise
```

- `dp[0] = true` → empty string is always "breakable" (base case, like using 0 coins)
- We want `dp[n]` where `n = len(s)`

### The Core Logic: How to Fill `dp[i]`

To decide `dp[i]`, we ask:
> "Is there any split point `j` (where `0 ≤ j < i`) such that:
> 1. `dp[j] = true` (the first j characters can be broken), AND
> 2. `s[j:i]` is in the dictionary?"

If **both** conditions hold for any `j`, then `dp[i] = true`.

**Think of it like:** `dp[j]` represents a valid "landing point". If we can land at `j`, and the word from `j` to `i` is in the dict, we can also land at `i`.

```
dp[i] = OR over all j from 0 to i-1:
            (dp[j] == true) AND (s[j:i] in wordDict)
```

### Algorithm (Bottom-Up)

```
1. Create array dp of size n+1, all false
2. Set dp[0] = true    (empty prefix is always valid)

3. For i from 1 to n:              ← fill each position
       For j from 0 to i:          ← try every split point
           if dp[j] == true AND s[j:i] in wordSet:
               dp[i] = true
               break               ← found one valid split, no need to try more

4. Return dp[n]
```

### Code (Bottom-Up — Python)

```python
def wordBreak(s, wordDict):
    wordSet = set(wordDict)
    n = len(s)
    dp = [False] * (n + 1)
    dp[0] = True          # empty string is valid base case

    for i in range(1, n + 1):
        for j in range(i):
            if dp[j] and s[j:i] in wordSet:
                dp[i] = True
                break     # one valid split is enough

    return dp[n]
```

### Code (Bottom-Up — JavaScript)

```javascript
var wordBreak = function(s, wordDict) {
    const wordSet = new Set(wordDict);
    const n = s.length;
    const dp = new Array(n + 1).fill(false);
    dp[0] = true;

    for (let i = 1; i <= n; i++) {
        for (let j = 0; j < i; j++) {
            if (dp[j] && wordSet.has(s.slice(j, i))) {
                dp[i] = true;
                break;
            }
        }
    }

    return dp[n];
};
```

---

## Dry Run: Bottom-Up DP on Example 1

> `s = "leetcode"` (n=8), `wordDict = ["leet", "code"]`
> Expected: `true`

**Starting State:**
```
dp = [T, F, F, F, F, F, F, F, F]
      ↑
      dp[0] = true (base case)

Index: 0  1  2  3  4  5  6  7  8
```

---

**i = 1** → check s[0:1] = `"l"`
- j=0: dp[0]=T, `"l"` in dict? ❌
- dp[1] = false

**i = 2** → check prefixes ending at 2
- j=0: dp[0]=T, `"le"` in dict? ❌
- j=1: dp[1]=F → skip
- dp[2] = false

**i = 3** → check prefixes ending at 3
- j=0: dp[0]=T, `"lee"` in dict? ❌
- j=1: dp[1]=F → skip
- j=2: dp[2]=F → skip
- dp[3] = false

**i = 4** → check prefixes ending at 4
- j=0: dp[0]=T, `"leet"` in dict? ✅ → dp[4] = **true**, break!

```
dp = [T, F, F, F, T, F, F, F, F]
                  ↑
                  dp[4] = true  ("leet" ✅)
```

**i = 5** → check prefixes ending at 5
- j=0: dp[0]=T, `"leetc"` in dict? ❌
- j=1: dp[1]=F → skip
- j=2: dp[2]=F → skip
- j=3: dp[3]=F → skip
- j=4: dp[4]=T, `"c"` in dict? ❌
- dp[5] = false

**i = 6** → similar analysis → dp[6] = false

**i = 7** → similar analysis → dp[7] = false

**i = 8** → check prefixes ending at 8
- j=0: dp[0]=T, `"leetcode"` in dict? ❌
- j=1,2,3: dp[j]=F → skip
- j=4: dp[4]=T, `s[4:8]` = `"code"` in dict? ✅ → dp[8] = **true**, break!

```
dp = [T, F, F, F, T, F, F, F, T]
                              ↑
                              dp[8] = true ✅
```

**Final answer: dp[8] = true** ✅

---

## Dry Run: Bottom-Up DP on Example 2

> `s = "applepenapple"` (n=13), `wordDict = ["apple", "pen"]`
> Expected: `true`

**Starting State:**
```
dp = [T, F, F, F, F, F, F, F, F, F, F, F, F, F]
Index: 0  1  2  3  4  5  6  7  8  9 10 11 12 13
```

Key positions to check (skipping false ones):

| i | j | s[j:i] | dp[j] | In dict? | dp[i] |
|---|---|--------|-------|----------|-------|
| 5 | 0 | `"apple"` | T | ✅ | **true** |
| 8 | 5 | `"pen"` | T | ✅ | **true** |
| 13 | 8 | `"apple"` | T | ✅ | **true** |

```
dp = [T, F, F, F, F, T, F, F, T, F, F, F, F, T]
                     ↑        ↑              ↑
                   "apple"  "pen"        "apple" again (reused!)
```

**Final answer: dp[13] = true** ✅
(Split: `"apple" + "pen" + "apple"` — same word reused twice!)

---

## Dry Run: Bottom-Up DP on Example 3

> `s = "catsandog"` (n=9), `wordDict = ["cats", "dog", "sand", "and", "cat"]`
> Expected: `false`

**Starting State:**
```
dp = [T, F, F, F, F, F, F, F, F, F]
Index: 0  1  2  3  4  5  6  7  8  9
```

Let's fill each position:

| i | Valid j | s[j:i] | In dict? | dp[i] |
|---|---------|--------|----------|-------|
| 1 | — | `"c"` | ❌ | false |
| 2 | — | `"ca"` | ❌ | false |
| 3 | j=0 | `"cat"` | ✅ | **true** |
| 4 | j=0 | `"cats"` | ✅ | **true** |
| 5 | — | none match (dp[j] is T only for j=0,3,4; none give valid word) | ❌ | false |
| 6 | — | check j=3: `s[3:6]`=`"san"` ❌; j=4: `s[4:6]`=`"an"` ❌ | ❌ | false |
| 7 | j=3 | `s[3:7]`=`"sand"` ✅, dp[3]=T | ✅ | **true** |
| 7 | j=4 | `s[4:7]`=`"and"` ✅, dp[4]=T | ✅ | **true** (already set) |
| 8 | — | j=7: `s[7:8]`=`"o"` ❌; j=4: `s[4:8]`=`"ando"` ❌ | ❌ | false |
| 9 | — | j=7: `s[7:9]`=`"og"` ❌; j=4: `s[4:9]`=`"andog"` ❌; others also ❌ | ❌ | false |

```
dp = [T, F, F, T, T, F, F, T, F, F]
              ↑  ↑        ↑
           "cat" "cats"  "sand"/"and"  — but nothing reaches index 9!
```

**Final answer: dp[9] = false** ✅

The `"og"` at the end can never be matched — no path through the dictionary covers the entire string!

---

## Complexity Comparison

| Approach | Time Complexity | Space Complexity |
|----------|----------------|-----------------|
| Brute Force (recursion) | O(2^n) — exponential | O(n) call stack |
| Top-Down DP (memo) | O(n² × m) | O(n) memo + call stack |
| **Bottom-Up DP** | **O(n² × m)** | **O(n)** ← best! |

Where:
- `n` = length of string `s`
- `m` = average length of words in `wordDict` (for substring comparison)

The bottom-up approach has **no recursion overhead**, uses O(n) space, and is the most cache-friendly.

---

## Visual Summary: How dp Fills Up

```
s = "leetcode"
wordDict = ["leet", "code"]

Index:   0    1    2    3    4    5    6    7    8
         ""   "l"  "le" "le" "le" "le" "le" "le" "le"
                               e    etc
                               t
dp:      T    F    F    F    T    F    F    F    T
         ↑                   ↑                  ↑
       base               "leet"              "code"
       case               matched             matched

The TRUE values are like "stepping stones" 🪨
dp[0]=T → we find "leet" → dp[4]=T → we find "code" → dp[8]=T ✅
```

Think of `dp[i] = true` as a **valid stepping stone** — you can jump from one true position to the next using dictionary words!

---

## Key Takeaways

1. **This is a prefix-matching recursion problem** — at each step, try all prefixes, check if they're in the dict, recurse on the rest.

2. **Use a Set** for O(1) word lookup instead of scanning the list each time.

3. **dp[i] = true** means "I can validly land here" (the first `i` characters are breakable).

4. **The base case `dp[0] = true`** is crucial — it's the launching pad. Without it, nothing can ever become true.

5. **Bottom-up direction matters:** we fill left to right, using already-computed smaller results to build larger ones.

---

## Video Explanation

    https://www.youtube.com/watch?v=Sx9NNgInc3A
