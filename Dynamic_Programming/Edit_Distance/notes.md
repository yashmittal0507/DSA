### [Edit Distance: LeetCode 72](https://leetcode.com/problems/edit-distance/description/)

---

## Understanding the Problem

We are given two strings `word1` and `word2`. We need to find the **minimum number of operations** required to convert `word1` into `word2`.

We are allowed **3 operations**:
1. **Insert** a character
2. **Delete** a character
3. **Replace** a character

### Examples from LeetCode

**Example 1:** `word1 = "horse"`, `word2 = "ros"`
- **Output: 3**
- horse → **r**orse (replace 'h' with 'r')
- rorse → ro**s**e (remove 'r' at index 2... wait, actually: remove the 'r' → rose)
- rose → ros (remove 'e')

**Example 2:** `word1 = "intention"`, `word2 = "execution"`
- **Output: 5**
- intention → **e**nention (replace 'i' with 'e')
- enention → e**x**ention (replace 'n' with 'x')
- exention → exe**c**tion (replace 'n' with 'c')
- exection → execu**t**ion (insert 'u')
- execution ✅

---

## Building the Intuition — How do we even think about this?

### Step 1: Think of it like Autocorrect

Imagine you typed `"horse"` on your phone, but you actually meant to type `"ros"`. The autocorrect needs to figure out: **what is the fewest number of key fixes (insert, delete, or replace a letter) to change "horse" into "ros"?**

That's literally this problem. We need to transform `word1` into `word2` using the **minimum** number of these operations.

### Step 2: The Simplest Strategy — Compare one character at a time

Let's think about the simplest possible approach. We look at **one character at a time** and decide what to do.

Let's use a tiny example first: Convert `"cat"` → `"car"`

```
word1 = "cat"
word2 = "car"

Let's compare from LEFT to RIGHT (easier to visualize first):

Position 0:  word1[0] = 'c'  vs  word2[0] = 'c'  →  SAME! ✅ No operation needed. Move on.
Position 1:  word1[1] = 'a'  vs  word2[1] = 'a'  →  SAME! ✅ No operation needed. Move on.
Position 2:  word1[2] = 't'  vs  word2[2] = 'r'  →  DIFFERENT! ❌

We need to fix position 2. We can:
  → REPLACE 't' with 'r'  →  "cat" becomes "car" ✅  (1 operation)

Total: 1 operation
```

**Easy!** When characters match, skip. When they don't, do something about it.

### Step 3: Why do we compare from RIGHT to LEFT (end to start)?

The `"cat"` → `"car"` example worked smoothly left-to-right because **both strings have the same length**. But what happens when the lengths are **different**?

Let's try left-to-right on `"horse"` → `"ros"`:

```
word1 = "horse"  (length 5)
word2 = "ros"    (length 3)

Left-to-right comparison:

Position 0:  word1[0] = 'h'  vs  word2[0] = 'r'  →  DIFFERENT ❌
             We REPLACE 'h' with 'r'.  word1 becomes "rorse".
             But wait... now all the indices shifted? Did the string change?
             What position do we look at next?

Position 1:  word1[1] = 'o'  vs  word2[1] = 'o'  →  SAME ✅

Position 2:  word1[2] = 'r'  vs  word2[2] = 's'  →  DIFFERENT ❌
             Do we replace? But if we DELETE 'r' instead, 
             then word1 becomes "rose" → now position 2 has 's' which matches!
             But deleting shifted everything... what index do we use now? 😵
```

**The problem:** When we INSERT or DELETE from the left side, all the indices **after** that point shift around. This makes it really hard to track "where are we in the string?"

**Right-to-left fixes this cleanly.** When we work from the **end** of the strings:
- **DELETE** the last character → the string just gets shorter, remaining part is untouched
- **INSERT** at the end → it goes at the end, remaining part is untouched  
- **REPLACE** the last character → only the last character changes, remaining part is untouched

```
Right-to-left:  word1 = "horse",  word2 = "ros"
                               ↑                ↑
                          i = 4 (end)       j = 2 (end)

If we DELETE 'e':     remaining word1 = "hors"  → just word1[0..3], clean!
If we INSERT 's':     word2's 's' is matched    → remaining word2 = "ro", clean!
If we REPLACE 'e'→'s': both are handled         → remaining = "hors" & "ro", clean!

No index shifting, no confusion! Each operation cleanly reduces the problem 
to a SMALLER version of the same problem (a prefix of the original strings).
```

> **💡 Bottom line:** Right-to-left comparison means each operation shrinks the problem from the end, giving us clean subproblems like `word1[0..i-1]` and `word2[0..j-1]`. This is exactly what recursion needs — **a smaller version of the same problem**.

---

### Step 4: But what ARE the 3 operations? (Seeing them VISUALLY)

When characters don't match, we have **3 choices**. Let me show you each one with a real example:

**Converting `"horse"` → `"ros"`. Let's look at the LAST characters:**

```
word1 = "h o r s e"
                  ↑ word1's last char = 'e'

word2 = "r o s"
              ↑ word2's last char = 's'

'e' ≠ 's'  →  They don't match! What can we do?
```

---

#### 🔵 Operation 1: INSERT

**"Insert word2's character at the end of word1"**

```
BEFORE:  word1 = "h o r s e"     word2 = "r o s"
                                               ↑
                                         we need 's'

ACTION:  Insert 's' at the end of word1

AFTER:   word1 = "h o r s e s"   word2 = "r o s"
                             ↑                 ↑
                         newly inserted     now matched!

The 's' at end of word1 NOW matches 's' at end of word2. ✅
So word2's last character is "taken care of". We move word2's pointer left.

But word1 is now LONGER — we still have all its original characters to deal with.

Remaining problem: convert "horse" → "ro"
                            ↑↑↑↑↑      ↑↑
                    (all of word1     (word2 WITHOUT the last 's'
                     is still there)   because we already matched it)
```

**That's why INSERT gives us `solve(i, j-1)`:**
- `i` stays the same (we didn't consume any character from word1)
- `j` moves left by 1 (word2's last character is handled)

---

#### 🔴 Operation 2: DELETE

**"Delete word1's last character"**

```
BEFORE:  word1 = "h o r s e"     word2 = "r o s"
                          ↑
                    this 'e' doesn't help us

ACTION:  Delete 'e' from word1

AFTER:   word1 = "h o r s"       word2 = "r o s"
                        ↑                     ↑
                  'e' is gone          's' still needs matching

We got rid of the unhelpful 'e'. word1 shrinks by 1.
But word2 is unchanged — 's' still needs to be matched.

Remaining problem: convert "hors" → "ros"
                            ↑↑↑↑     ↑↑↑
                    (word1 WITHOUT   (all of word2
                     the last 'e')    is still there)
```

**That's why DELETE gives us `solve(i-1, j)`:**
- `i` moves left by 1 (we removed word1's last character)
- `j` stays the same (word2's last character still needs matching)

---

#### 🟢 Operation 3: REPLACE

**"Replace word1's last character with word2's last character"**

```
BEFORE:  word1 = "h o r s e"     word2 = "r o s"
                          ↑                   ↑
                         'e'                 's'

ACTION:  Replace 'e' with 's' in word1

AFTER:   word1 = "h o r s s"     word2 = "r o s"
                          ↑                   ↑
                  now it's 's'         and this is 's' too!

Both last characters now match! ✅
Both pointers can move left.

Remaining problem: convert "hors" → "ro"
                            ↑↑↑↑     ↑↑
                    (word1 WITHOUT    (word2 WITHOUT
                     the last char)    the last char)
```

**That's why REPLACE gives us `solve(i-1, j-1)`:**
- `i` moves left by 1 (word1's last character is handled)
- `j` moves left by 1 (word2's last character is handled)

---

### Step 5: What if the characters MATCH?

```
word1 = "h o r s s"     word2 = "r o s"
                  ↑                   ↑
                 's'                 's'

's' == 's'  →  They MATCH! 🎉

No operation needed! Just move both pointers left.

Remaining problem: convert "hors" → "ro"
```

**When characters match → `solve(i-1, j-1)` with NO cost added** (unlike replace which adds 1).

---

### Step 6: When do we STOP? (Base Cases)

Recursion keeps shrinking the problem (moving `i` and `j` left). At some point, one of them goes below 0 — meaning one string is fully processed. **That's when we stop.**

But the question is: **what do we return when we stop?**

#### Base Case 1: word1 is fully processed (`i < 0`), but word2 still has characters

**Think of it this way:** We've already handled all of word1's characters. But word2 still has some characters left that need to exist in the final result.

**What's the only option?** INSERT every remaining character of word2. There's no other choice!

```
Example: We're solving solve(-1, 2) where word2 = "ros"

word1 = ""    (i went below 0, nothing left in word1)
word2 = "r o s"
         ↑ ↑ ↑
     j=0  j=1  j=2  →  j is currently at 2, so indices 0, 1, 2 still remain

We need to INSERT 3 characters: 'r', 'o', 's'

How many characters remain? j + 1 = 2 + 1 = 3

Step by step:
  ""  — INSERT 'r' →  "r"      (1 operation)
  "r" — INSERT 'o' →  "ro"     (2 operations)
  "ro" — INSERT 's' → "ros"    (3 operations)  ✅

Answer: return j + 1
```

> **Why `j + 1` and not just `j`?** Because `j` is a **0-based index**. When `j = 2`, there are 3 characters remaining (at indices 0, 1, 2). So the count is `j + 1`.

---

#### Base Case 2: word2 is fully processed (`j < 0`), but word1 still has characters

**Think of it this way:** word2 is done — we've already matched everything word2 needs. But word1 still has leftover characters that don't belong in the final result.

**What's the only option?** DELETE every remaining character of word1. There's no other choice!

```
Example: We're solving solve(4, -1) where word1 = "horse"

word1 = "h o r s e"
         ↑ ↑ ↑ ↑ ↑
     i=0  i=1  ...  i=4  →  i is currently at 4, so indices 0, 1, 2, 3, 4 still remain

word2 = ""    (j went below 0, nothing left in word2)

We need to DELETE 5 characters: 'h', 'o', 'r', 's', 'e'

How many characters remain? i + 1 = 4 + 1 = 5

Step by step:
  "horse" — DELETE 'e' →  "hors"   (1 operation)
  "hors"  — DELETE 's' →  "hor"    (2 operations)
  "hor"   — DELETE 'r' →  "ho"     (3 operations)
  "ho"    — DELETE 'o' →  "h"      (4 operations)
  "h"     — DELETE 'h' →  ""       (5 operations)  ✅

Answer: return i + 1
```

> **Why `i + 1` and not just `i`?** Same reason — `i` is 0-based. When `i = 4`, there are 5 characters left (indices 0, 1, 2, 3, 4). Count = `i + 1`.

---

#### Quick summary of base cases:

| Condition | What it means | What to do | Return value |
|-----------|--------------|------------|-------------|
| `i < 0` | word1 is empty | INSERT all remaining word2 chars | `j + 1` |
| `j < 0` | word2 is empty | DELETE all remaining word1 chars | `i + 1` |

---

#### ❓ "But what about when BOTH i and j become 0? Or both become -1?"

**This is a very natural doubt!** Let's trace through it:

```
Suppose both pointers reach 0:

solve(0, 0) → Compare word1[0] vs word2[0]

Case A: They MATCH (e.g., word1[0]='r', word2[0]='r')
  → return solve(-1, -1)

Case B: They DON'T MATCH (e.g., word1[0]='h', word2[0]='r')
  → Try REPLACE: solve(-1, -1)   ← both go to -1
  → Try DELETE:  solve(-1, 0)    ← i goes to -1
  → Try INSERT:  solve(0, -1)    ← j goes to -1
```

**So what does `solve(-1, -1)` return?**

```
solve(-1, -1):
  → i < 0 triggers the FIRST base case
  → return j + 1 = -1 + 1 = 0

Answer: 0  ✅  (both strings are empty — no operations needed!)
```

**The existing base case `i < 0 → return j + 1` already handles this perfectly!**

- When `i = -1, j = -1`: returns `-1 + 1 = 0` → both strings exhausted, 0 operations ✅
- When `i = -1, j = 0`: returns `0 + 1 = 1` → word2 has 1 char left, need 1 insert ✅
- When `i = -1, j = 2`: returns `2 + 1 = 3` → word2 has 3 chars left, need 3 inserts ✅

> **💡 No extra base case needed!** The formula `j + 1` naturally gives `0` when `j = -1`. That's the beauty of this design — one base case handles ALL scenarios where word1 is exhausted, including when BOTH strings are exhausted.

---

### Step 7: Putting it ALL together

Now we can write the full decision process:

```
Given: word1 with pointer i, word2 with pointer j (both starting at the END)

1. If word1 is empty (i < 0): INSERT all remaining word2 chars → return j + 1
2. If word2 is empty (j < 0): DELETE all remaining word1 chars → return i + 1
3. If word1[i] == word2[j]:   No operation needed              → solve(i-1, j-1)
4. If word1[i] != word2[j]:   Try all 3, pick the cheapest:
                               → 1 + min(
                                   solve(i, j-1),     ← INSERT
                                   solve(i-1, j),     ← DELETE
                                   solve(i-1, j-1)    ← REPLACE
                                 )
```

> **💡 Why do we try ALL three and pick the minimum?** Because we don't know in advance which operation leads to the fewest total operations. Sometimes inserting is better, sometimes deleting is better, sometimes replacing is better. The only way to find the optimal answer is to **try all three and pick the best one**.

### Quick Reference: The 3 Operations Summary

| Operation | What it does | What moves | Next call | Easy way to remember |
|-----------|-------------|------------|-----------|---------------------|
| **Insert** | Add word2[j] to word1 | j moves left (✅ matched), i stays | `solve(i, j-1)` | "word2 shrinks" |
| **Delete** | Remove word1[i] | i moves left (🗑️ removed), j stays | `solve(i-1, j)` | "word1 shrinks" |
| **Replace** | Change word1[i] → word2[j] | both move left (✅ both handled) | `solve(i-1, j-1)` | "both shrink" |
| **Match** | Nothing (free!) | both move left | `solve(i-1, j-1)` | "both shrink, NO cost" |

---

## Algorithm (Brute Force Recursion)

```
function solve(i, j):

    BASE CASES:
    1. if i < 0  →  return j + 1    (insert remaining j+1 chars of word2)
    2. if j < 0  →  return i + 1    (delete remaining i+1 chars of word1)

    RECURSIVE CASE:
    if word1[i] == word2[j]:
        return solve(i-1, j-1)      (characters match, no operation needed)
    else:
        insert  = solve(i, j-1)     (insert word2[j] into word1)
        delete  = solve(i-1, j)     (delete word1[i] from word1)
        replace = solve(i-1, j-1)   (replace word1[i] with word2[j])
        return 1 + min(insert, delete, replace)
```

### Code (Brute Force — Python)

```python
def minDistance(word1, word2):
    def solve(i, j):
        if i < 0:
            return j + 1
        if j < 0:
            return i + 1

        if word1[i] == word2[j]:
            return solve(i - 1, j - 1)
        else:
            insert_op  = solve(i, j - 1)
            delete_op  = solve(i - 1, j)
            replace_op = solve(i - 1, j - 1)
            return 1 + min(insert_op, delete_op, replace_op)

    return solve(len(word1) - 1, len(word2) - 1)
```

### Code (Brute Force — JavaScript)

```javascript
var minDistance = function(word1, word2) {
    const solve = (i, j) => {
        if (i < 0) return j + 1;
        if (j < 0) return i + 1;

        if (word1[i] === word2[j]) {
            return solve(i - 1, j - 1);
        } else {
            let insertOp  = solve(i, j - 1);
            let deleteOp  = solve(i - 1, j);
            let replaceOp = solve(i - 1, j - 1);
            return 1 + Math.min(insertOp, deleteOp, replaceOp);
        }
    };

    return solve(word1.length - 1, word2.length - 1);
};
```

---

## Dry Run (Brute Force): `word1 = "horse"`, `word2 = "ros"`

Expected answer: **3**

> Remember: `i` indexes word1, `j` indexes word2. We start from the **last characters**.
>
> `word1 = "horse"` → indices: h=0, o=1, r=2, s=3, e=4
> `word2 = "ros"`   → indices: r=0, o=1, s=2

---

### 🟢 CALL 1: `solve(4, 2)` — Compare word1[4]='e' vs word2[2]='s'

- **'e' ≠ 's'** → Characters don't match! Try all 3 operations:
  - **Insert:** `solve(4, 1)` — "insert 's', move j left"
  - **Delete:** `solve(3, 2)` — "delete 'e', move i left"
  - **Replace:** `solve(3, 1)` — "replace 'e' with 's', move both left"
- Answer = `1 + min(solve(4,1), solve(3,2), solve(3,1))`
- Let's explore each branch:

---

#### 👉 Branch 1 — INSERT: `solve(4, 1)`

### 🟢 CALL 2: `solve(4, 1)` — Compare word1[4]='e' vs word2[1]='o'

- **'e' ≠ 'o'** → Try all 3:
  - Insert: `solve(4, 0)`, Delete: `solve(3, 1)`, Replace: `solve(3, 0)`

### 🟢 CALL 3: `solve(4, 0)` — Compare word1[4]='e' vs word2[0]='r'

- **'e' ≠ 'r'** → Try all 3:
  - Insert: `solve(4, -1)` → **base case: i=4, return 4+1 = 5**
  - Delete: `solve(3, 0)` → (we'll compute this)
  - Replace: `solve(3, -1)` → **base case: j<0, return 3+1 = 4**

This tree expands **exponentially**. That's why brute force is O(3^(m+n)) — at each mismatch, we branch into 3 calls!

> **💡 The key observation:** Many subproblems like `solve(3, 1)` appear in MULTIPLE branches. This is the **overlapping subproblems** pattern → DP will help!

---

### Summary: How the answer builds up (showing only the optimal path)

Instead of tracing the entire exponential tree (which is enormous), let's trace the **optimal sequence of decisions** that leads to the answer **3**:

```
solve(4, 2): 'e' vs 's' → REPLACE 'e' with 's' (cost 1) → solve(3, 1)
solve(3, 1): 's' vs 'o' → DELETE 's' (cost 1)            → solve(2, 1)
solve(2, 1): 'r' vs 'o' → DELETE 'r' (cost 1)            → solve(1, 1)
solve(1, 1): 'o' vs 'o' → MATCH! (cost 0)                → solve(0, 0)
solve(0, 0): 'h' vs 'r' → REPLACE 'h' with 'r' (cost 1)  → solve(-1, -1)
solve(-1,-1): i < 0      → return 0 (actually j+1 = 0)

Wait — that gives 4, not 3! Let's find the actual optimal path:
```

The actual optimal path:

```
solve(4, 2): 'e' vs 's' → DELETE 'e' (cost 1)             → solve(3, 2)
solve(3, 2): 's' vs 's' → MATCH! (cost 0)                 → solve(2, 1)
solve(2, 1): 'r' vs 'o' → DELETE 'r' (cost 1)             → solve(1, 1)
solve(1, 1): 'o' vs 'o' → MATCH! (cost 0)                 → solve(0, 0)
solve(0, 0): 'h' vs 'r' → REPLACE 'h' with 'r' (cost 1)   → solve(-1, -1)
solve(-1,-1): both done  → return 0

Total = 1 + 0 + 1 + 0 + 1 + 0 = 3 ✅
```

| Step | Subproblem | word1[i] | word2[j] | Decision | Cost | Resulting word1 state |
|------|-----------|----------|----------|----------|------|----------------------|
| 1 | solve(4,2) | 'e' | 's' | DELETE 'e' | 1 | "hors" |
| 2 | solve(3,2) | 's' | 's' | MATCH | 0 | "hors" (s matched) |
| 3 | solve(2,1) | 'r' | 'o' | DELETE 'r' | 1 | "hos" |
| 4 | solve(1,1) | 'o' | 'o' | MATCH | 0 | "hos" (o matched) |
| 5 | solve(0,0) | 'h' | 'r' | REPLACE 'h'→'r' | 1 | "ros" ✅ |

**Final: "horse" → "hors" → "hos" → "ros"** = 3 operations ✅

> **⚠️ The brute force explores ALL possible paths (not just the optimal one).** It tries insert, delete, AND replace at every mismatch, then returns the minimum. The recursion tree is exponential — which is why we need DP!

---

## Why Brute Force is Slow — Overlapping Subproblems

Let's see how the same subproblem gets computed multiple times:

```
solve(4, 2)
├── INSERT  → solve(4, 1) → ... → eventually calls solve(2, 0), solve(1, 0), ...
├── DELETE  → solve(3, 2) → ... → eventually calls solve(2, 0), solve(1, 0), ...
└── REPLACE → solve(3, 1) → ... → eventually calls solve(2, 0), solve(1, 0), ...
                                                      ↑            ↑
                                               SAME subproblems reached from
                                               DIFFERENT branches!
```

For `word1 = "horse"` (m=5) and `word2 = "ros"` (n=3):
- **Unique subproblems:** (m+1) × (n+1) = 6 × 4 = **24**
- **Brute force calls:** Much more than 24 — many are **repeated**!

| Approach | Time Complexity | Space |
|----------|----------------|-------|
| Brute Force | O(3^(m+n)) — exponential | O(m+n) call stack |

---

## Optimized Approach: DP (Top-Down Memoization)

### The fix: Remember (memoize) results

**Memoization = "If I've already computed the answer for `(i, j)`, just return the saved answer instead of recomputing it."**

### Why a 2D array?

Every recursive call has **two inputs** that decide the answer:
1. **`i`** — current index in word1 (can be 0, 1, ... up to `m-1`)
2. **`j`** — current index in word2 (can be 0, 1, ... up to `n-1`)

So we need a **table with rows and columns** to store every possible combination:

For `word1 = "horse"` (m=5), `word2 = "ros"` (n=3):

```
memo = 2D array of size m × n = 5 × 3

             j=0 (r)    j=1 (o)    j=2 (s)
           ┌──────────┬──────────┬──────────┐
  i=0 (h)  │   -1     │   -1     │   -1     │
           ├──────────┼──────────┼──────────┤
  i=1 (o)  │   -1     │   -1     │   -1     │
           ├──────────┼──────────┼──────────┤
  i=2 (r)  │   -1     │   -1     │   -1     │
           ├──────────┼──────────┼──────────┤
  i=3 (s)  │   -1     │   -1     │   -1     │
           ├──────────┼──────────┼──────────┤
  i=4 (e)  │   -1     │   -1     │   -1     │
           └──────────┴──────────┴──────────┘

-1 means "not computed yet"
```

**How to read it:** `memo[2][1]` means "minimum ops to convert word1[0..2] ('hor') to word2[0..1] ('ro')"

### What changes from brute force?

Only **3 lines** are added:

```
// BEFORE the recursive logic — check if we already know the answer
if (memo[i][j] !== -1) return memo[i][j];   // ← cache HIT, skip!

// ... same logic as before ...

// AFTER computing — save the answer before returning
memo[i][j] = result;    // ← save for future use
return result;
```

### Algorithm (Top-Down DP)

```
Create a 2D array: memo of size m × n, filled with -1

function solve(i, j):

    BASE CASES (same as brute force):
    1. if i < 0  →  return j + 1
    2. if j < 0  →  return i + 1

    MEMO CHECK (new!):
    3. if memo[i][j] !== -1  →  return it

    RECURSIVE CASE (same as brute force):
    if word1[i] == word2[j]:
        result = solve(i-1, j-1)
    else:
        insert  = solve(i, j-1)
        delete  = solve(i-1, j)
        replace = solve(i-1, j-1)
        result = 1 + min(insert, delete, replace)

    SAVE TO MEMO (new!):
    memo[i][j] = result
    return result
```

### Code (Top-Down DP — Python)

```python
def minDistance(word1, word2):
    m, n = len(word1), len(word2)
    memo = [[-1] * n for _ in range(m)]

    def solve(i, j):
        if i < 0:
            return j + 1
        if j < 0:
            return i + 1

        if memo[i][j] != -1:
            return memo[i][j]

        if word1[i] == word2[j]:
            result = solve(i - 1, j - 1)
        else:
            insert_op  = solve(i, j - 1)
            delete_op  = solve(i - 1, j)
            replace_op = solve(i - 1, j - 1)
            result = 1 + min(insert_op, delete_op, replace_op)

        memo[i][j] = result
        return result

    return solve(m - 1, n - 1)
```

### Code (Top-Down DP — JavaScript)

```javascript
var minDistance = function(word1, word2) {
    const m = word1.length, n = word2.length;
    const memo = Array.from({ length: m }, () => new Array(n).fill(-1));

    const solve = (i, j) => {
        if (i < 0) return j + 1;
        if (j < 0) return i + 1;

        if (memo[i][j] !== -1) return memo[i][j];

        let result;
        if (word1[i] === word2[j]) {
            result = solve(i - 1, j - 1);
        } else {
            let insertOp  = solve(i, j - 1);
            let deleteOp  = solve(i - 1, j);
            let replaceOp = solve(i - 1, j - 1);
            result = 1 + Math.min(insertOp, deleteOp, replaceOp);
        }

        memo[i][j] = result;
        return result;
    };

    return solve(m - 1, n - 1);
};
```

---

## Dry Run (Top-Down DP): `word1 = "horse"`, `word2 = "ros"`

Expected answer: **3**

> `word1 = "horse"` → indices: h=0, o=1, r=2, s=3, e=4
> `word2 = "ros"`   → indices: r=0, o=1, s=2

### Starting State

```
memo = 5×3 array, initialized to -1 (meaning "not computed yet")

             j=0(r)  j=1(o)  j=2(s)
           ┌───────┬───────┬───────┐
  i=0 (h)  │  -1   │  -1   │  -1  │
           ├───────┼───────┼───────┤
  i=1 (o)  │  -1   │  -1   │  -1  │
           ├───────┼───────┼───────┤
  i=2 (r)  │  -1   │  -1   │  -1  │
           ├───────┼───────┼───────┤
  i=3 (s)  │  -1   │  -1   │  -1  │
           ├───────┼───────┼───────┤
  i=4 (e)  │  -1   │  -1   │  -1  │
           └───────┴───────┴───────┘
```

> **Legend:** 🔵 fresh computation | 🎯 cache hit (returns immediately, no recursion) | ✅ result stored in memo

---

### Recursive Call Tree

```
🔵 solve(4, 2)  'e' vs 's'  →  mismatch
│
├─ INSERT:  🔵 solve(4, 1)  'e' vs 'o'  →  mismatch
│  │
│  ├─ INSERT:  🔵 solve(4, 0)  'e' vs 'r'  →  mismatch
│  │  │
│  │  ├─ INSERT:  solve(4, -1)  →  BASE j < 0,  return 4+1 = 5
│  │  │
│  │  ├─ DELETE:  🔵 solve(3, 0)  's' vs 'r'  →  mismatch
│  │  │  │
│  │  │  ├─ INSERT:  solve(3, -1)  →  BASE j < 0,  return 3+1 = 4
│  │  │  │
│  │  │  ├─ DELETE:  🔵 solve(2, 0)  'r' vs 'r'  →  MATCH
│  │  │  │           └─ return solve(1, -1)  →  BASE j < 0,  return 1+1 = 2
│  │  │  │              ✅ memo[2][0] = 2,  return 2
│  │  │  │
│  │  │  └─ REPLACE:  solve(2, -1)  →  BASE j < 0,  return 2+1 = 3
│  │  │
│  │  │  result = 1 + min(4, 2, 3) = 3
│  │  │  ✅ memo[3][0] = 3,  return 3
│  │  │
│  │  └─ REPLACE:  solve(3, -1)  →  BASE j < 0,  return 3+1 = 4
│  │
│  │  result = 1 + min(5, 3, 4) = 4
│  │  ✅ memo[4][0] = 4,  return 4
│  │
│  ├─ DELETE:  🔵 solve(3, 1)  's' vs 'o'  →  mismatch
│  │  │
│  │  ├─ INSERT:  🎯 solve(3, 0)  →  CACHE HIT! return memo[3][0] = 3
│  │  │
│  │  ├─ DELETE:  🔵 solve(2, 1)  'r' vs 'o'  →  mismatch
│  │  │  │
│  │  │  ├─ INSERT:  🎯 solve(2, 0)  →  CACHE HIT! return memo[2][0] = 2
│  │  │  │
│  │  │  ├─ DELETE:  🔵 solve(1, 1)  'o' vs 'o'  →  MATCH
│  │  │  │           └─ return solve(0, 0)
│  │  │  │              🔵 solve(0, 0)  'h' vs 'r'  →  mismatch
│  │  │  │              ├─ INSERT:  solve(0, -1)  →  BASE j < 0,  return 0+1 = 1
│  │  │  │              ├─ DELETE:  solve(-1, 0)  →  BASE i < 0,  return 0+1 = 1
│  │  │  │              └─ REPLACE: solve(-1, -1) →  BASE i < 0,  return -1+1 = 0
│  │  │  │                 result = 1 + min(1, 1, 0) = 1
│  │  │  │                 ✅ memo[0][0] = 1,  return 1
│  │  │  │              ✅ memo[1][1] = 1,  return 1
│  │  │  │
│  │  │  └─ REPLACE:  🔵 solve(1, 0)  'o' vs 'r'  →  mismatch
│  │  │     ├─ INSERT:  solve(1, -1)  →  BASE j < 0,  return 1+1 = 2
│  │  │     ├─ DELETE:  🎯 solve(0, 0)  →  CACHE HIT! return memo[0][0] = 1
│  │  │     └─ REPLACE: solve(0, -1)  →  BASE j < 0,  return 0+1 = 1
│  │  │        result = 1 + min(2, 1, 1) = 2
│  │  │        ✅ memo[1][0] = 2,  return 2
│  │  │
│  │  │  result = 1 + min(2, 1, 2) = 2
│  │  │  ✅ memo[2][1] = 2,  return 2
│  │  │
│  │  └─ REPLACE:  🎯 solve(2, 0)  →  CACHE HIT! return memo[2][0] = 2
│  │
│  │  result = 1 + min(3, 2, 2) = 3
│  │  ✅ memo[3][1] = 3,  return 3
│  │
│  └─ REPLACE:  🎯 solve(3, 0)  →  CACHE HIT! return memo[3][0] = 3
│
│  result = 1 + min(4, 3, 3) = 4
│  ✅ memo[4][1] = 4,  return 4
│
├─ DELETE:  🔵 solve(3, 2)  's' vs 's'  →  MATCH
│           └─ return solve(2, 1)  →  🎯 CACHE HIT! return memo[2][1] = 2
│              ✅ memo[3][2] = 2,  return 2
│
└─ REPLACE:  🎯 solve(3, 1)  →  CACHE HIT! return memo[3][1] = 3

result = 1 + min(4, 2, 3) = 3
✅ memo[4][2] = 3,  return 3
```

**Final answer: 3** ✅

---

### Cache Hits Summary — What Memoization Saved

| # | Cache Hit | Inside Call | Value | What was avoided |
|---|-----------|-------------|-------|-----------------|
| 1 | `solve(3, 0)` | `solve(3, 1)` as INSERT | 3 | Re-expanding the entire `solve(3,0)` subtree |
| 2 | `solve(2, 0)` | `solve(2, 1)` as INSERT | 2 | Re-expanding the entire `solve(2,0)` subtree |
| 3 | `solve(0, 0)` | `solve(1, 0)` as DELETE | 1 | Re-expanding the entire `solve(0,0)` subtree |
| 4 | `solve(2, 0)` | `solve(3, 1)` as REPLACE | 2 | Re-expanding `solve(2,0)` a second time |
| 5 | `solve(3, 0)` | `solve(4, 1)` as REPLACE | 3 | Re-expanding `solve(3,0)` a third time |
| 6 | `solve(2, 1)` | `solve(3, 2)` as MATCH | 2 | Re-expanding the entire `solve(2,1)` subtree |
| 7 | `solve(3, 1)` | `solve(4, 2)` as REPLACE | 3 | Re-expanding the entire `solve(3,1)` subtree |

Each cache hit short-circuits an entire subtree of exponential recursion to a single lookup. That is how top-down DP achieves **O(m × n)** instead of **O(3^(m+n))**.

---

### Final Memo State

```
             j=0(r)  j=1(o)  j=2(s)
           ┌───────┬───────┬───────┐
  i=0 (h)  │   1   │  -1   │  -1  │
           ├───────┼───────┼───────┤
  i=1 (o)  │   2   │   1   │  -1  │
           ├───────┼───────┼───────┤
  i=2 (r)  │   2   │   2   │  -1  │
           ├───────┼───────┼───────┤
  i=3 (s)  │   3   │   3   │   2  │
           ├───────┼───────┼───────┤
  i=4 (e)  │   4   │   4   │   3  │  ← answer is here
           └───────┴───────┴───────┘
```

> **Notice:** Cells `(0,1)`, `(0,2)`, `(1,2)`, `(2,2)` remain `-1` — they were never needed by any path for this input. This is a key advantage of top-down over bottom-up: **it only computes the subproblems actually required**, skipping the rest.

---

| Approach | Time Complexity | Space |
|----------|----------------|-------|
| Brute Force | O(3^(m+n)) — exponential | O(m+n) call stack |
| Top-Down DP | O(m × n) | O(m × n) for memo + call stack |

---

## Bottom-Up DP (Tabulation) — The Most Optimized Solution

### From Top-Down to Bottom-Up: What Changes?

| | Top-Down (Memoization) | Bottom-Up (Tabulation) |
|---|---|---|
| **Direction** | Big → Small (recursive) | Small → Big (iterative) |
| **Data structure** | 2D memo array `[m][n]` | 2D dp array `[m+1][n+1]` |
| **Recursion?** | Yes (can cause stack overflow) | No (just loops) |
| **Base cases** | `i < 0` or `j < 0` checks | Filled in row 0 and column 0 |

### The 2D DP Table

```
dp[i][j] = minimum operations to convert word1[0..i-1] to word2[0..j-1]
```

> **⚠️ Index shift:** In bottom-up, `dp[i][j]` corresponds to `word1[0..i-1]` and `word2[0..j-1]`. So `dp[0][j]` means "convert empty string to word2[0..j-1]" and `dp[i][0]` means "convert word1[0..i-1] to empty string".

### Base Cases (first row and first column)

- **`dp[0][j] = j`** for all j → converting `""` (empty) to `word2[0..j-1]` requires `j` insertions
- **`dp[i][0] = i`** for all i → converting `word1[0..i-1]` to `""` (empty) requires `i` deletions

```
For word1 = "horse", word2 = "ros":

          ""    r     o     s
    ┌─────┬─────┬─────┬─────┐
 "" │  0  │  1  │  2  │  3  │  ← dp[0][j] = j (insert j chars)
    ├─────┼─────┼─────┼─────┤
 h  │  1  │     │     │     │
    ├─────┼─────┼─────┼─────┤
 o  │  2  │     │     │     │  ← dp[i][0] = i (delete i chars)
    ├─────┼─────┼─────┼─────┤
 r  │  3  │     │     │     │
    ├─────┼─────┼─────┼─────┤
 s  │  4  │     │     │     │
    ├─────┼─────┼─────┼─────┤
 e  │  5  │     │     │     │
    └─────┴─────┴─────┴─────┘
```

### The Core Logic: Filling each cell

For each cell `dp[i][j]`:

**If `word1[i-1] == word2[j-1]`** (characters match):
```
dp[i][j] = dp[i-1][j-1]    ← no operation needed, take diagonal value
```

**If `word1[i-1] != word2[j-1]`** (characters don't match):
```
dp[i][j] = 1 + min(
    dp[i][j-1],      ← INSERT  (cell to the LEFT)
    dp[i-1][j],      ← DELETE  (cell ABOVE)
    dp[i-1][j-1]     ← REPLACE (cell DIAGONALLY above-left)
)
```

> **💡 How to remember which cell is which operation:**
> ```
>              j-1       j
>           ┌────────┬────────┐
>   i-1     │REPLACE │ DELETE │
>           │(diag)  │ (above)│
>           ├────────┼────────┤
>   i       │INSERT  │dp[i][j]│
>           │(left)  │ = ?    │
>           └────────┴────────┘
> ```

### Algorithm (Bottom-Up)

```
1. Create 2D array dp of size (m+1) × (n+1)
2. Fill base cases:
     dp[i][0] = i for i = 0 to m    (delete all chars from word1)
     dp[0][j] = j for j = 0 to n    (insert all chars of word2)

3. For each i from 1 to m:
     For each j from 1 to n:
         if word1[i-1] == word2[j-1]:
             dp[i][j] = dp[i-1][j-1]           ← match, no cost
         else:
             dp[i][j] = 1 + min(dp[i][j-1],    ← insert
                                dp[i-1][j],     ← delete
                                dp[i-1][j-1])   ← replace

4. Return dp[m][n]
```

### Code (Bottom-Up — Python)

```python
def minDistance(word1, word2):
    m, n = len(word1), len(word2)

    # Create dp table with base cases
    dp = [[0] * (n + 1) for _ in range(m + 1)]

    # Base case: converting word1[0..i-1] to "" requires i deletions
    for i in range(m + 1):
        dp[i][0] = i

    # Base case: converting "" to word2[0..j-1] requires j insertions
    for j in range(n + 1):
        dp[0][j] = j

    # Fill the table
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if word1[i - 1] == word2[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]  # match — no operation
            else:
                dp[i][j] = 1 + min(
                    dp[i][j - 1],      # insert
                    dp[i - 1][j],      # delete
                    dp[i - 1][j - 1]   # replace
                )

    return dp[m][n]
```

### Code (Bottom-Up — JavaScript)

```javascript
var minDistance = function(word1, word2) {
    const m = word1.length, n = word2.length;

    // Create dp table
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));

    // Base cases
    for (let i = 0; i <= m; i++) dp[i][0] = i;  // delete all
    for (let j = 0; j <= n; j++) dp[0][j] = j;  // insert all

    // Fill the table
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            if (word1[i - 1] === word2[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1];  // match
            } else {
                dp[i][j] = 1 + Math.min(
                    dp[i][j - 1],      // insert
                    dp[i - 1][j],      // delete
                    dp[i - 1][j - 1]   // replace
                );
            }
        }
    }

    return dp[m][n];
};
```

---

## Dry Run (Bottom-Up): `word1 = "horse"`, `word2 = "ros"`

Expected answer: **3**

> [!TIP]
> **How to read this dry run:** We fill the table **row by row, left to right**. For each cell, we check if characters match. If yes → take diagonal. If no → 1 + min(left, above, diagonal).

### Starting State (Base Cases Filled)

```
          ""    r     o     s
          j=0   j=1   j=2   j=3
    ┌─────┬─────┬─────┬─────┐
 "" │  0  │  1  │  2  │  3  │  i=0
    ├─────┼─────┼─────┼─────┤
 h  │  1  │  ?  │  ?  │  ?  │  i=1
    ├─────┼─────┼─────┼─────┤
 o  │  2  │  ?  │  ?  │  ?  │  i=2
    ├─────┼─────┼─────┼─────┤
 r  │  3  │  ?  │  ?  │  ?  │  i=3
    ├─────┼─────┼─────┼─────┤
 s  │  4  │  ?  │  ?  │  ?  │  i=4
    ├─────┼─────┼─────┼─────┤
 e  │  5  │  ?  │  ?  │  ?  │  i=5
    └─────┴─────┴─────┴─────┘
```

---

### 📝 Row 1: i=1, word1[0] = 'h'

**Step 1: dp[1][1]** → Compare word1[0]='h' vs word2[0]='r'

```
'h' ≠ 'r' → characters DON'T match

dp[1][1] = 1 + min(
    dp[1][0],    ← INSERT  = 1
    dp[0][1],    ← DELETE  = 1
    dp[0][0]     ← REPLACE = 0
) = 1 + min(1, 1, 0) = 1 + 0 = 1

Meaning: convert "h" → "r" = 1 op (replace 'h' with 'r')
```

**Step 2: dp[1][2]** → Compare word1[0]='h' vs word2[1]='o'

```
'h' ≠ 'o' → DON'T match

dp[1][2] = 1 + min(
    dp[1][1],    ← INSERT  = 1
    dp[0][2],    ← DELETE  = 2
    dp[0][1]     ← REPLACE = 1
) = 1 + min(1, 2, 1) = 1 + 1 = 2

Meaning: convert "h" → "ro" = 2 ops (replace 'h'→'r', insert 'o')
```

**Step 3: dp[1][3]** → Compare word1[0]='h' vs word2[2]='s'

```
'h' ≠ 's' → DON'T match

dp[1][3] = 1 + min(
    dp[1][2],    ← INSERT  = 2
    dp[0][3],    ← DELETE  = 3
    dp[0][2]     ← REPLACE = 2
) = 1 + min(2, 3, 2) = 1 + 2 = 3

Meaning: convert "h" → "ros" = 3 ops
```

```
After Row 1:
          ""    r     o     s
    ┌─────┬─────┬─────┬─────┐
 "" │  0  │  1  │  2  │  3  │
    ├─────┼─────┼─────┼─────┤
 h  │  1  │  1  │  2  │  3  │  ← FILLED
    ├─────┼─────┼─────┼─────┤
 o  │  2  │  ?  │  ?  │  ?  │
    ├─────┼─────┼─────┼─────┤
 r  │  3  │  ?  │  ?  │  ?  │
    ├─────┼─────┼─────┼─────┤
 s  │  4  │  ?  │  ?  │  ?  │
    ├─────┼─────┼─────┼─────┤
 e  │  5  │  ?  │  ?  │  ?  │
    └─────┴─────┴─────┴─────┘
```

---

### 📝 Row 2: i=2, word1[1] = 'o'

**Step 4: dp[2][1]** → Compare word1[1]='o' vs word2[0]='r'

```
'o' ≠ 'r' → DON'T match

dp[2][1] = 1 + min(
    dp[2][0],    ← INSERT  = 2
    dp[1][1],    ← DELETE  = 1
    dp[1][0]     ← REPLACE = 1
) = 1 + min(2, 1, 1) = 1 + 1 = 2

Meaning: convert "ho" → "r" = 2 ops
```

**Step 5: dp[2][2]** → Compare word1[1]='o' vs word2[1]='o'

```
'o' == 'o' → characters MATCH! ✅

dp[2][2] = dp[1][1] = 1    ← take diagonal, NO cost added!

Meaning: convert "ho" → "ro" = 1 op (just handle 'h'→'r', the 'o' is free)
```

**Step 6: dp[2][3]** → Compare word1[1]='o' vs word2[2]='s'

```
'o' ≠ 's' → DON'T match

dp[2][3] = 1 + min(
    dp[2][2],    ← INSERT  = 1
    dp[1][3],    ← DELETE  = 3
    dp[1][2]     ← REPLACE = 2
) = 1 + min(1, 3, 2) = 1 + 1 = 2

Meaning: convert "ho" → "ros" = 2 ops
```

```
After Row 2:
          ""    r     o     s
    ┌─────┬─────┬─────┬─────┐
 "" │  0  │  1  │  2  │  3  │
    ├─────┼─────┼─────┼─────┤
 h  │  1  │  1  │  2  │  3  │
    ├─────┼─────┼─────┼─────┤
 o  │  2  │  2  │  1  │  2  │  ← FILLED
    ├─────┼─────┼─────┼─────┤
 r  │  3  │  ?  │  ?  │  ?  │
    ├─────┼─────┼─────┼─────┤
 s  │  4  │  ?  │  ?  │  ?  │
    ├─────┼─────┼─────┼─────┤
 e  │  5  │  ?  │  ?  │  ?  │
    └─────┴─────┴─────┴─────┘
```

---

### 📝 Row 3: i=3, word1[2] = 'r'

**Step 7: dp[3][1]** → Compare word1[2]='r' vs word2[0]='r'

```
'r' == 'r' → MATCH! ✅

dp[3][1] = dp[2][0] = 2    ← take diagonal

Meaning: convert "hor" → "r" = 2 ops (delete 'h' and 'o')
```

**Step 8: dp[3][2]** → Compare word1[2]='r' vs word2[1]='o'

```
'r' ≠ 'o' → DON'T match

dp[3][2] = 1 + min(
    dp[3][1],    ← INSERT  = 2
    dp[2][2],    ← DELETE  = 1
    dp[2][1]     ← REPLACE = 2
) = 1 + min(2, 1, 2) = 1 + 1 = 2

Meaning: convert "hor" → "ro" = 2 ops
```

**Step 9: dp[3][3]** → Compare word1[2]='r' vs word2[2]='s'

```
'r' ≠ 's' → DON'T match

dp[3][3] = 1 + min(
    dp[3][2],    ← INSERT  = 2
    dp[2][3],    ← DELETE  = 2
    dp[2][2]     ← REPLACE = 1
) = 1 + min(2, 2, 1) = 1 + 1 = 2

Meaning: convert "hor" → "ros" = 2 ops
```

```
After Row 3:
          ""    r     o     s
    ┌─────┬─────┬─────┬─────┐
 "" │  0  │  1  │  2  │  3  │
    ├─────┼─────┼─────┼─────┤
 h  │  1  │  1  │  2  │  3  │
    ├─────┼─────┼─────┼─────┤
 o  │  2  │  2  │  1  │  2  │
    ├─────┼─────┼─────┼─────┤
 r  │  3  │  2  │  2  │  2  │  ← FILLED
    ├─────┼─────┼─────┼─────┤
 s  │  4  │  ?  │  ?  │  ?  │
    ├─────┼─────┼─────┼─────┤
 e  │  5  │  ?  │  ?  │  ?  │
    └─────┴─────┴─────┴─────┘
```

---

### 📝 Row 4: i=4, word1[3] = 's'

**Step 10: dp[4][1]** → Compare 's' vs 'r' → **DON'T match**

```
dp[4][1] = 1 + min(dp[4][0]=4, dp[3][1]=2, dp[3][0]=3) = 1 + 2 = 3
```

**Step 11: dp[4][2]** → Compare 's' vs 'o' → **DON'T match**

```
dp[4][2] = 1 + min(dp[4][1]=3, dp[3][2]=2, dp[3][1]=2) = 1 + 2 = 3
```

**Step 12: dp[4][3]** → Compare 's' vs 's' → **MATCH! ✅**

```
dp[4][3] = dp[3][2] = 2    ← take diagonal

Meaning: convert "hors" → "ros" = 2 ops (the 's' is free!)
```

```
After Row 4:
          ""    r     o     s
    ┌─────┬─────┬─────┬─────┐
 "" │  0  │  1  │  2  │  3  │
    ├─────┼─────┼─────┼─────┤
 h  │  1  │  1  │  2  │  3  │
    ├─────┼─────┼─────┼─────┤
 o  │  2  │  2  │  1  │  2  │
    ├─────┼─────┼─────┼─────┤
 r  │  3  │  2  │  2  │  2  │
    ├─────┼─────┼─────┼─────┤
 s  │  4  │  3  │  3  │  2  │  ← FILLED
    ├─────┼─────┼─────┼─────┤
 e  │  5  │  ?  │  ?  │  ?  │
    └─────┴─────┴─────┴─────┘
```

---

### 📝 Row 5: i=5, word1[4] = 'e'

**Step 13: dp[5][1]** → Compare 'e' vs 'r' → **DON'T match**

```
dp[5][1] = 1 + min(dp[5][0]=5, dp[4][1]=3, dp[4][0]=4) = 1 + 3 = 4
```

**Step 14: dp[5][2]** → Compare 'e' vs 'o' → **DON'T match**

```
dp[5][2] = 1 + min(dp[5][1]=4, dp[4][2]=3, dp[4][1]=3) = 1 + 3 = 4
```

**Step 15: dp[5][3]** → Compare 'e' vs 's' → **DON'T match**

```
dp[5][3] = 1 + min(dp[5][2]=4, dp[4][3]=2, dp[4][2]=3) = 1 + 2 = 3
```

---

### ✅ Final Table

```
          ""    r     o     s
    ┌─────┬─────┬─────┬─────┐
 "" │  0  │  1  │  2  │  3  │
    ├─────┼─────┼─────┼─────┤
 h  │  1  │  1  │  2  │  3  │
    ├─────┼─────┼─────┼─────┤
 o  │  2  │  2  │  1  │  2  │
    ├─────┼─────┼─────┼─────┤
 r  │  3  │  2  │  2  │  2  │
    ├─────┼─────┼─────┼─────┤
 s  │  4  │  3  │  3  │  2  │
    ├─────┼─────┼─────┼─────┤
 e  │  5  │  4  │  4  │  3  │  ← dp[5][3] = 3 ✅
    └─────┴─────┴─────┴─────┘
```

### **Final Answer: `dp[5][3] = 3`** ✅

The 3 operations: "horse" → "rorse" (replace h→r) → "rose" (delete r) → "ros" (delete e)

---

## Dry Run (Bottom-Up): `word1 = "intention"`, `word2 = "execution"`

Expected answer: **5**

> `word1 = "intention"` (m=9) → i: n=0, t=1, e=2, n=3, t=4, i=5, o=6, n=7
>
> Wait, let me recount: i=0, n=1, t=2, e=3, n=4, t=5, i=6, o=7, n=8
>
> `word2 = "execution"` (n=9) → e=0, x=1, e=2, c=3, u=4, t=5, i=6, o=7, n=8

### Starting State (Base Cases Filled)

```
            ""    e     x     e     c     u     t     i     o     n
            j=0   j=1   j=2   j=3   j=4   j=5   j=6   j=7   j=8   j=9
      ┌─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┐
  ""  │  0  │  1  │  2  │  3  │  4  │  5  │  6  │  7  │  8  │  9  │ i=0
      ├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
  i   │  1  │     │     │     │     │     │     │     │     │     │ i=1
      ├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
  n   │  2  │     │     │     │     │     │     │     │     │     │ i=2
      ├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
  t   │  3  │     │     │     │     │     │     │     │     │     │ i=3
      ├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
  e   │  4  │     │     │     │     │     │     │     │     │     │ i=4
      ├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
  n   │  5  │     │     │     │     │     │     │     │     │     │ i=5
      ├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
  t   │  6  │     │     │     │     │     │     │     │     │     │ i=6
      ├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
  i   │  7  │     │     │     │     │     │     │     │     │     │ i=7
      ├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
  o   │  8  │     │     │     │     │     │     │     │     │     │ i=8
      ├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
  n   │  9  │     │     │     │     │     │     │     │     │     │ i=9
      └─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┘
```

> [!TIP]
> This table is large (10×10), so instead of showing every single cell computation, I'll show **each row as a summary table** with the key match/mismatch decisions, then the resulting row values.

---

### 📝 Row 1: i=1, word1[0] = 'i'

| j | word2[j-1] | Match? | Formula | dp[1][j] |
|---|-----------|--------|---------|----------|
| 1 | 'e' | ❌ | 1 + min(dp[1][0]=1, dp[0][1]=1, dp[0][0]=0) = 1+0 | **1** |
| 2 | 'x' | ❌ | 1 + min(dp[1][1]=1, dp[0][2]=2, dp[0][1]=1) = 1+1 | **2** |
| 3 | 'e' | ❌ | 1 + min(dp[1][2]=2, dp[0][3]=3, dp[0][2]=2) = 1+2 | **3** |
| 4 | 'c' | ❌ | 1 + min(dp[1][3]=3, dp[0][4]=4, dp[0][3]=3) = 1+3 | **4** |
| 5 | 'u' | ❌ | 1 + min(dp[1][4]=4, dp[0][5]=5, dp[0][4]=4) = 1+4 | **5** |
| 6 | 't' | ❌ | 1 + min(dp[1][5]=5, dp[0][6]=6, dp[0][5]=5) = 1+5 | **6** |
| 7 | 'i' | ✅ | dp[0][6] = 6 (diagonal, no cost!) | **6** |
| 8 | 'o' | ❌ | 1 + min(dp[1][7]=6, dp[0][8]=8, dp[0][7]=7) = 1+6 | **7** |
| 9 | 'n' | ❌ | 1 + min(dp[1][8]=7, dp[0][9]=9, dp[0][8]=8) = 1+7 | **8** |

**Row 1 result:** `[1, 1, 2, 3, 4, 5, 6, 6, 7, 8]`

---

### 📝 Row 2: i=2, word1[1] = 'n'

| j | word2[j-1] | Match? | Formula | dp[2][j] |
|---|-----------|--------|---------|----------|
| 1 | 'e' | ❌ | 1 + min(2, 1, 1) = 2 | **2** |
| 2 | 'x' | ❌ | 1 + min(2, 2, 1) = 2 | **2** |
| 3 | 'e' | ❌ | 1 + min(2, 3, 2) = 3 | **3** |
| 4 | 'c' | ❌ | 1 + min(3, 4, 3) = 4 | **4** |
| 5 | 'u' | ❌ | 1 + min(4, 5, 4) = 5 | **5** |
| 6 | 't' | ❌ | 1 + min(5, 6, 5) = 6 | **6** |
| 7 | 'i' | ❌ | 1 + min(6, 6, 6) = 7 | **7** |
| 8 | 'o' | ❌ | 1 + min(7, 7, 6) = 7 | **7** |
| 9 | 'n' | ✅ | dp[1][8] = 7 (diagonal!) | **7** |

**Row 2 result:** `[2, 2, 2, 3, 4, 5, 6, 7, 7, 7]`

---

### 📝 Row 3: i=3, word1[2] = 't'

| j | word2[j-1] | Match? | Formula | dp[3][j] |
|---|-----------|--------|---------|----------|
| 1 | 'e' | ❌ | 1 + min(3, 2, 2) = 3 | **3** |
| 2 | 'x' | ❌ | 1 + min(3, 2, 2) = 3 | **3** |
| 3 | 'e' | ❌ | 1 + min(3, 3, 2) = 3 | **3** |
| 4 | 'c' | ❌ | 1 + min(3, 4, 3) = 4 | **4** |
| 5 | 'u' | ❌ | 1 + min(4, 5, 4) = 5 | **5** |
| 6 | 't' | ✅ | dp[2][5] = 5 (diagonal!) | **5** |
| 7 | 'i' | ❌ | 1 + min(5, 7, 6) = 6 | **6** |
| 8 | 'o' | ❌ | 1 + min(6, 7, 7) = 7 | **7** |
| 9 | 'n' | ❌ | 1 + min(7, 7, 7) = 8 | **8** |

**Row 3 result:** `[3, 3, 3, 3, 4, 5, 5, 6, 7, 8]`

---

### 📝 Row 4: i=4, word1[3] = 'e'

| j | word2[j-1] | Match? | Formula | dp[4][j] |
|---|-----------|--------|---------|----------|
| 1 | 'e' | ✅ | dp[3][0] = 3 (diagonal!) | **3** |
| 2 | 'x' | ❌ | 1 + min(3, 3, 3) = 4 | **4** |
| 3 | 'e' | ✅ | dp[3][2] = 3 (diagonal!) | **3** |
| 4 | 'c' | ❌ | 1 + min(3, 4, 3) = 4 | **4** |
| 5 | 'u' | ❌ | 1 + min(4, 5, 4) = 5 | **5** |
| 6 | 't' | ❌ | 1 + min(5, 5, 5) = 6 | **6** |
| 7 | 'i' | ❌ | 1 + min(6, 6, 5) = 6 | **6** |
| 8 | 'o' | ❌ | 1 + min(6, 7, 6) = 7 | **7** |
| 9 | 'n' | ❌ | 1 + min(7, 8, 7) = 8 | **8** |

**Row 4 result:** `[4, 3, 4, 3, 4, 5, 6, 6, 7, 8]`

---

### 📝 Row 5: i=5, word1[4] = 'n'

| j | word2[j-1] | Match? | Formula | dp[5][j] |
|---|-----------|--------|---------|----------|
| 1 | 'e' | ❌ | 1 + min(5, 3, 4) = 4 | **4** |
| 2 | 'x' | ❌ | 1 + min(4, 4, 3) = 4 | **4** |
| 3 | 'e' | ❌ | 1 + min(4, 3, 4) = 4 | **4** |
| 4 | 'c' | ❌ | 1 + min(4, 4, 3) = 4 | **4** |
| 5 | 'u' | ❌ | 1 + min(4, 5, 4) = 5 | **5** |
| 6 | 't' | ❌ | 1 + min(5, 6, 5) = 6 | **6** |
| 7 | 'i' | ❌ | 1 + min(6, 6, 6) = 7 | **7** |
| 8 | 'o' | ❌ | 1 + min(7, 7, 6) = 7 | **7** |
| 9 | 'n' | ✅ | dp[4][8] = 7 (diagonal!) | **7** |

**Row 5 result:** `[5, 4, 4, 4, 4, 5, 6, 7, 7, 7]`

---

### 📝 Row 6: i=6, word1[5] = 't'

| j | word2[j-1] | Match? | Formula | dp[6][j] |
|---|-----------|--------|---------|----------|
| 1 | 'e' | ❌ | 1 + min(6, 4, 5) = 5 | **5** |
| 2 | 'x' | ❌ | 1 + min(5, 4, 4) = 5 | **5** |
| 3 | 'e' | ❌ | 1 + min(5, 4, 4) = 5 | **5** |
| 4 | 'c' | ❌ | 1 + min(5, 4, 4) = 5 | **5** |
| 5 | 'u' | ❌ | 1 + min(5, 5, 4) = 5 | **5** |
| 6 | 't' | ✅ | dp[5][5] = 5 (diagonal!) | **5** |
| 7 | 'i' | ❌ | 1 + min(5, 7, 6) = 6 | **6** |
| 8 | 'o' | ❌ | 1 + min(6, 7, 7) = 7 | **7** |
| 9 | 'n' | ❌ | 1 + min(7, 7, 7) = 8 | **8** |

**Row 6 result:** `[6, 5, 5, 5, 5, 5, 5, 6, 7, 8]`

---

### 📝 Row 7: i=7, word1[6] = 'i'

| j | word2[j-1] | Match? | Formula | dp[7][j] |
|---|-----------|--------|---------|----------|
| 1 | 'e' | ❌ | 1 + min(7, 5, 6) = 6 | **6** |
| 2 | 'x' | ❌ | 1 + min(6, 5, 5) = 6 | **6** |
| 3 | 'e' | ❌ | 1 + min(6, 5, 5) = 6 | **6** |
| 4 | 'c' | ❌ | 1 + min(6, 5, 5) = 6 | **6** |
| 5 | 'u' | ❌ | 1 + min(6, 5, 5) = 6 | **6** |
| 6 | 't' | ❌ | 1 + min(6, 5, 5) = 6 | **6** |
| 7 | 'i' | ✅ | dp[6][6] = 5 (diagonal!) | **5** |
| 8 | 'o' | ❌ | 1 + min(5, 7, 6) = 6 | **6** |
| 9 | 'n' | ❌ | 1 + min(6, 8, 7) = 7 | **7** |

**Row 7 result:** `[7, 6, 6, 6, 6, 6, 6, 5, 6, 7]`

---

### 📝 Row 8: i=8, word1[7] = 'o'

| j | word2[j-1] | Match? | Formula | dp[8][j] |
|---|-----------|--------|---------|----------|
| 1 | 'e' | ❌ | 1 + min(8, 6, 7) = 7 | **7** |
| 2 | 'x' | ❌ | 1 + min(7, 6, 6) = 7 | **7** |
| 3 | 'e' | ❌ | 1 + min(7, 6, 6) = 7 | **7** |
| 4 | 'c' | ❌ | 1 + min(7, 6, 6) = 7 | **7** |
| 5 | 'u' | ❌ | 1 + min(7, 6, 6) = 7 | **7** |
| 6 | 't' | ❌ | 1 + min(7, 6, 6) = 7 | **7** |
| 7 | 'i' | ❌ | 1 + min(7, 5, 6) = 6 | **6** |
| 8 | 'o' | ✅ | dp[7][7] = 5 (diagonal!) | **5** |
| 9 | 'n' | ❌ | 1 + min(5, 7, 6) = 6 | **6** |

**Row 8 result:** `[8, 7, 7, 7, 7, 7, 7, 6, 5, 6]`

---

### 📝 Row 9: i=9, word1[8] = 'n'

| j | word2[j-1] | Match? | Formula | dp[9][j] |
|---|-----------|--------|---------|----------|
| 1 | 'e' | ❌ | 1 + min(9, 7, 8) = 8 | **8** |
| 2 | 'x' | ❌ | 1 + min(8, 7, 7) = 8 | **8** |
| 3 | 'e' | ❌ | 1 + min(8, 7, 7) = 8 | **8** |
| 4 | 'c' | ❌ | 1 + min(8, 7, 7) = 8 | **8** |
| 5 | 'u' | ❌ | 1 + min(8, 7, 7) = 8 | **8** |
| 6 | 't' | ❌ | 1 + min(8, 7, 7) = 8 | **8** |
| 7 | 'i' | ❌ | 1 + min(8, 6, 7) = 7 | **7** |
| 8 | 'o' | ❌ | 1 + min(7, 5, 6) = 6 | **6** |
| 9 | 'n' | ✅ | dp[8][8] = 5 (diagonal!) | **5** |

**Row 9 result:** `[9, 8, 8, 8, 8, 8, 8, 7, 6, 5]`

---

### ✅ Final Table

```
            ""    e     x     e     c     u     t     i     o     n
      ┌─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┬─────┐
  ""  │  0  │  1  │  2  │  3  │  4  │  5  │  6  │  7  │  8  │  9  │
      ├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
  i   │  1  │  1  │  2  │  3  │  4  │  5  │  6  │  6  │  7  │  8  │
      ├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
  n   │  2  │  2  │  2  │  3  │  4  │  5  │  6  │  7  │  7  │  7  │
      ├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
  t   │  3  │  3  │  3  │  3  │  4  │  5  │  5  │  6  │  7  │  8  │
      ├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
  e   │  4  │  3  │  4  │  3  │  4  │  5  │  6  │  6  │  7  │  8  │
      ├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
  n   │  5  │  4  │  4  │  4  │  4  │  5  │  6  │  7  │  7  │  7  │
      ├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
  t   │  6  │  5  │  5  │  5  │  5  │  5  │  5  │  6  │  7  │  8  │
      ├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
  i   │  7  │  6  │  6  │  6  │  6  │  6  │  6  │  5  │  6  │  7  │
      ├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
  o   │  8  │  7  │  7  │  7  │  7  │  7  │  7  │  6  │  5  │  6  │
      ├─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┼─────┤
  n   │  9  │  8  │  8  │  8  │  8  │  8  │  8  │  7  │  6  │  5  │
      └─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┴─────┘
```

### **Final Answer: `dp[9][9] = 5`** ✅

The 5 operations: intention → **e**nention → e**x**ention → exe**c**tion → execu**t**ion → execution

---

### Complete Step-by-Step Summary (all rows)

| Row (i) | word1 char | Result row |
|---------|-----------|------------|
| 0 (base) | "" | `[0, 1, 2, 3, 4, 5, 6, 7, 8, 9]` |
| 1 | 'i' | `[1, 1, 2, 3, 4, 5, 6, 6, 7, 8]` |
| 2 | 'n' | `[2, 2, 2, 3, 4, 5, 6, 7, 7, 7]` |
| 3 | 't' | `[3, 3, 3, 3, 4, 5, 5, 6, 7, 8]` |
| 4 | 'e' | `[4, 3, 4, 3, 4, 5, 6, 6, 7, 8]` |
| 5 | 'n' | `[5, 4, 4, 4, 4, 5, 6, 7, 7, 7]` |
| 6 | 't' | `[6, 5, 5, 5, 5, 5, 5, 6, 7, 8]` |
| 7 | 'i' | `[7, 6, 6, 6, 6, 6, 6, 5, 6, 7]` |
| 8 | 'o' | `[8, 7, 7, 7, 7, 7, 7, 6, 5, 6]` |
| 9 | 'n' | `[9, 8, 8, 8, 8, 8, 8, 7, 6, 5]` |

> **Notice a pattern?** The diagonal from top-left to bottom-right has interesting values. Also notice how **matches** (where characters are equal) always take the diagonal value **without adding 1** — this is visible at positions like dp[7][7]='i'→'i', dp[8][8]='o'→'o', dp[9][9]='n'→'n'.

---

## Complexity Comparison — All Approaches

| Approach | Time Complexity | Space Complexity |
|---|---|---|
| Brute Force (recursion) | O(3^(m+n)) — exponential | O(m+n) call stack |
| Top-Down DP (memo) | O(m × n) | O(m × n) for memo + call stack |
| **Bottom-Up DP (tabulation)** | **O(m × n)** | **O(m × n)** |
| Bottom-Up DP (space optimized) | O(m × n) | **O(min(m, n))** ← best space! |

> Where `m` = length of word1, `n` = length of word2.
>
> **Space optimization note:** Since each row only depends on the **previous row**, we can use just **two 1D arrays** (or even one array + a variable) instead of the full 2D table. This reduces space from O(m×n) to O(n).

---

### Video explanation:

    https://namastedev.com/learn/namaste-dsa/edit-distance
