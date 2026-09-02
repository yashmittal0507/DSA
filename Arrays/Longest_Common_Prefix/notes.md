### [Leetcode 14. Longest Common Prefix](https://leetcode.com/problems/longest-common-prefix/description/)

---

### Problem Statement

Write a function to find the **longest common prefix** string amongst an array of strings.

If there is no common prefix, return an empty string `""`.

**Examples:**

- **Example 1:** `strs = ["flower","flow","flight"]` → Output: `"fl"` (All three strings start with `"fl"`)
- **Example 2:** `strs = ["dog","racecar","car"]` → Output: `""` (There is no common prefix among the strings)

**Constraints:**
- `1 <= strs.length <= 200`
- `0 <= strs[i].length <= 200`
- `strs[i]` consists of only lowercase English letters

---

### Understanding the Problem

We're given an array of strings, and we need to find the **longest prefix** that is common to **all** of them.

A **prefix** is the beginning part of a string. For example, the prefixes of `"flower"` are: `""`, `"f"`, `"fl"`, `"flo"`, `"flow"`, `"flowe"`, `"flower"`.

Key things to notice:
1. The common prefix can be **empty** (if the very first characters differ, or if any string is empty).
2. The longest common prefix can never be longer than the **shortest** string in the array.
3. We need to find a prefix that **every** string in the array shares.

---

### Building Intuition Using an Example

Let's take `strs = ["flower", "flow", "flight"]`.

```
Index:   0   1   2   3   4   5
str[0]:  f   l   o   w   e   r
str[1]:  f   l   o   w
str[2]:  f   l   i   g   h   t
```

Let's compare character by character across all strings:

- **Column 0:** `f`, `f`, `f` → All same ✅ → prefix so far: `"f"`
- **Column 1:** `l`, `l`, `l` → All same ✅ → prefix so far: `"fl"`
- **Column 2:** `o`, `o`, `i` → **Mismatch!** ❌ → Stop here.

The longest common prefix is `"fl"`.

**Brute Force Idea:** Pick the first string as a candidate prefix. Then for each other string, check if it starts with this prefix. If not, **shrink** the prefix by removing the last character and try again. Keep shrinking until all strings match or the prefix becomes empty.

**Optimized Idea:** Compare character by character across all strings simultaneously. At each column index, check if all strings have the same character. Stop at the first mismatch or when any string runs out of characters.

---

### Brute Force Approach — Shrink the Prefix

#### Algorithm Steps

1. Take the first string `strs[0]` as the initial `prefix`.
2. Loop through each remaining string in the array (`strs[1]`, `strs[2]`, ...).
3. For each string, check if it starts with the current `prefix`.
4. If it doesn't, remove the last character from `prefix` and check again.
5. If `prefix` becomes empty, return `""` immediately.
6. After checking all strings, return `prefix`.

#### Code

```js
var longestCommonPrefix = function(strs) {
    let prefix = strs[0];

    for (let i = 1; i < strs.length; i++) {
        while (strs[i].indexOf(prefix) !== 0) {
            prefix = prefix.slice(0, prefix.length - 1);
            if (prefix === "") return "";
        }
    }

    return prefix;
};
```

#### Line-by-Line Code Explanation

```js
var longestCommonPrefix = function(strs) {
```
- Define the main function that takes an array of strings `strs`.

```js
    let prefix = strs[0];
```
- Start by assuming the **entire first string** is the common prefix. We'll shrink it as needed.

```js
    for (let i = 1; i < strs.length; i++) {
```
- Loop through the remaining strings starting from index `1`. We need to check each string against our candidate prefix.

```js
        while (strs[i].indexOf(prefix) !== 0) {
```
- `strs[i].indexOf(prefix)` returns the index where `prefix` is found in `strs[i]`. If the string **starts with** the prefix, this returns `0`. If it doesn't start with the prefix (returns `-1` or a position other than `0`), we enter the while loop to shrink the prefix.

```js
            prefix = prefix.slice(0, prefix.length - 1);
```
- Remove the last character from `prefix`. For example, `"flower"` becomes `"flowe"`, then `"flow"`, then `"flo"`, etc.

```js
            if (prefix === "") return "";
```
- If the prefix has been shrunk to an empty string, there's no common prefix at all. Return `""` immediately.

```js
        }
    }
```
- Once `strs[i]` starts with the current `prefix`, move on to the next string.

```js
    return prefix;
};
```
- After all strings have been checked, `prefix` holds the longest common prefix. Return it.

---

#### Dry Run — Brute Force

##### Example 1: `strs = ["flower", "flow", "flight"]`

Initial `prefix = "flower"`

**Checking `strs[1] = "flow"`:**

| Iteration | `prefix` | `"flow".indexOf(prefix)` | Starts with prefix? | Action |
|---|---|---|---|---|
| 1 | `"flower"` | `-1` | ❌ | Shrink → `"flowe"` |
| 2 | `"flowe"` | `-1` | ❌ | Shrink → `"flow"` |
| 3 | `"flow"` | `0` | ✅ | Move to next string |

`prefix = "flow"`

**Checking `strs[2] = "flight"`:**

| Iteration | `prefix` | `"flight".indexOf(prefix)` | Starts with prefix? | Action |
|---|---|---|---|---|
| 1 | `"flow"` | `-1` | ❌ | Shrink → `"flo"` |
| 2 | `"flo"` | `-1` | ❌ | Shrink → `"fl"` |
| 3 | `"fl"` | `0` | ✅ | Move to next string |

`prefix = "fl"`

No more strings to check.

**Return `"fl"`** ✅

##### Example 2: `strs = ["dog", "racecar", "car"]`

Initial `prefix = "dog"`

**Checking `strs[1] = "racecar"`:**

| Iteration | `prefix` | `"racecar".indexOf(prefix)` | Starts with prefix? | Action |
|---|---|---|---|---|
| 1 | `"dog"` | `-1` | ❌ | Shrink → `"do"` |
| 2 | `"do"` | `-1` | ❌ | Shrink → `"d"` |
| 3 | `"d"` | `-1` | ❌ | Shrink → `""` |

`prefix === ""` → **Return `""`** ✅

---

#### Time and Space Complexity — Brute Force

| | Complexity | Reasoning |
|---|---|---|
| **Time** | **O(S)** | Where `S` is the sum of all characters in all strings. In the worst case, `indexOf` is called multiple times and each call scans through the string. For each of the `N` strings, we may shrink the prefix up to `M` times (length of the first string), and each `indexOf` call can take up to `M` comparisons. Worst case: `O(N × M²)`, but bounded by `O(S)` where `S` is the total number of characters across all strings. |
| **Space** | **O(M)** | Where `M` is the length of the first string. We store the `prefix` string, and `slice` creates new strings each time we shrink. The maximum size of `prefix` is `M`. |

> **Note:** The brute force uses `indexOf` and `slice` repeatedly, which creates new strings on every shrink. The optimized approach avoids this overhead entirely.

---

### Optimized Approach — Vertical (Column-by-Column) Scanning

#### The Key Insight

Instead of shrinking a candidate prefix, we can build the prefix **character by character**. Compare the same column (character position) across all strings. The moment we find a mismatch or a string that's too short, we stop.

This avoids:
- Creating new substring copies on every shrink.
- Scanning `indexOf` repeatedly.
- Processing characters beyond the mismatch point.

#### Algorithm Steps

1. Loop through each character index `i` of the first string `strs[0]`.
2. At each index `i`, get the character `char = strs[0][i]`.
3. Check this character against `strs[j][i]` for every other string `j`.
4. If any string `j` has length ≤ `i` (too short) **or** `strs[j][i] !== char` (mismatch), return `strs[0].slice(0, i)` — the prefix up to (but not including) index `i`.
5. If we finish the loop without any mismatch, the entire first string is the common prefix. Return `strs[0]`.

#### Code

```js
var longestCommonPrefix = function(strs) {
    for (let i = 0; i < strs[0].length; i++) {
        const char = strs[0][i];

        for (let j = 1; j < strs.length; j++) {
            if (i >= strs[j].length || strs[j][i] !== char) {
                return strs[0].slice(0, i);
            }
        }
    }

    return strs[0];
};
```

#### Line-by-Line Code Explanation

```js
var longestCommonPrefix = function(strs) {
```
- Define the main function that takes an array of strings `strs`.

```js
    for (let i = 0; i < strs[0].length; i++) {
```
- Outer loop: iterate through each character index `i` of the first string. We use the first string as our reference — the common prefix can't be longer than the first string.

```js
        const char = strs[0][i];
```
- Get the character at position `i` from the first string. This is the character we expect all other strings to have at the same position.

```js
        for (let j = 1; j < strs.length; j++) {
```
- Inner loop: compare this character against the same position in every other string (starting from index `1`).

```js
            if (i >= strs[j].length || strs[j][i] !== char) {
```
- Two conditions to check:
  - `i >= strs[j].length` — String `j` is shorter than position `i`, so it can't match. For example, if `strs[j]` is `"fl"` and `i = 2`, there's no character at index 2.
  - `strs[j][i] !== char` — The character at position `i` in string `j` doesn't match the expected character from the first string.

```js
                return strs[0].slice(0, i);
```
- If either condition is true, the common prefix ends just before index `i`. Return the substring from position `0` to `i` (exclusive).

```js
            }
        }
    }
```
- If all strings match at position `i`, move to the next column.

```js
    return strs[0];
};
```
- If we made it through the entire first string without finding any mismatch, then the **entire** first string is the common prefix. This happens when the first string is the shortest and all other strings start with it.

---

#### Dry Run — Optimized

##### Example 1: `strs = ["flower", "flow", "flight"]`

```
Index:   0   1   2   3   4   5
str[0]:  f   l   o   w   e   r
str[1]:  f   l   o   w
str[2]:  f   l   i   g   h   t
```

**Column `i = 0`:** `char = 'f'`

| `j` | `strs[j]` | `strs[j][0]` | Match? | Action |
|---|---|---|---|---|
| 1 | `"flow"` | `f` | ✅ | Continue |
| 2 | `"flight"` | `f` | ✅ | Continue |

All match! Move to next column.

**Column `i = 1`:** `char = 'l'`

| `j` | `strs[j]` | `strs[j][1]` | Match? | Action |
|---|---|---|---|---|
| 1 | `"flow"` | `l` | ✅ | Continue |
| 2 | `"flight"` | `l` | ✅ | Continue |

All match! Move to next column.

**Column `i = 2`:** `char = 'o'`

| `j` | `strs[j]` | `strs[j][2]` | Match? | Action |
|---|---|---|---|---|
| 1 | `"flow"` | `o` | ✅ | Continue |
| 2 | `"flight"` | `i` | ❌ | **Mismatch!** Return `strs[0].slice(0, 2)` |

`strs[0].slice(0, 2)` = `"fl"`

**Return `"fl"`** ✅

##### Example 2: `strs = ["dog", "racecar", "car"]`

```
Index:   0   1   2
str[0]:  d   o   g
str[1]:  r   a   c   e   c   a   r
str[2]:  c   a   r
```

**Column `i = 0`:** `char = 'd'`

| `j` | `strs[j]` | `strs[j][0]` | Match? | Action |
|---|---|---|---|---|
| 1 | `"racecar"` | `r` | ❌ | **Mismatch!** Return `strs[0].slice(0, 0)` |

`strs[0].slice(0, 0)` = `""`

**Return `""`** ✅

---

#### Time and Space Complexity — Optimized

| | Complexity | Reasoning |
|---|---|---|
| **Time** | **O(N × P)** | Where `N` is the number of strings and `P` is the length of the longest common prefix. The outer loop runs `P` times (once for each character in the prefix), and the inner loop runs `N - 1` times (checking each remaining string). So total comparisons = `P × (N - 1)` ≈ `O(N × P)`. We **stop at the first mismatch**, so we never look at characters beyond the prefix — that's what makes this efficient. |
| **Space** | **O(1)** | We only use loop variables (`i`, `j`, `char`). No extra arrays, no repeated string copies. The only string creation is the final `slice` for the result (which is unavoidable). |

---

### Comparison: Brute Force vs Optimized

| | Brute Force (Shrink Prefix) | Optimized (Vertical Scanning) |
|---|---|---|
| **Time** | O(N × M²) worst case | **O(N × P)** ✅ |
| **Space** | O(M) | **O(1)** ✅ |
| **Approach** | Start with the entire first string as prefix. Shrink by removing the last character until every string starts with it. | Compare column by column across all strings. Stop at first mismatch. |
| **Extra Allocations** | Creates a new string with `slice` on every shrink. `indexOf` scans the string each time. | No intermediate strings. Only one `slice` at the very end. |
| **Early Termination** | Must finish checking each string before moving to the next, though stops if prefix becomes empty. | Stops immediately at the exact mismatch position — never looks at characters beyond the prefix. |
| **Key Insight** | Assume the longest possible prefix and shrink it. | Build the prefix character by character; stop at the first difference. |

---

### 🧠 Pattern Recognizer — When Will You See This Again?

#### Pattern 1: "Find something common across multiple strings/arrays"

**How to spot it:** The problem asks you to find a common element, substring, prefix, suffix, or overlap across a **collection** of items.

**What to do:** Use **vertical scanning** — compare the same position across all items simultaneously, column by column. Stop at the first disagreement.

**Similar problems:**
- Longest Common Prefix (this problem)
- Find common characters across all strings
- Intersection of multiple arrays

> 💡 **Mental shortcut:** "Common across many? Scan column by column."

---

#### Pattern 2: "Shrink until it fits" (Start big, reduce)

**How to spot it:** You have a candidate answer and need to **shrink or trim** it until it satisfies a condition across all inputs.

**What to do:** Start with the maximum possible answer, then **reduce** it one step at a time until every input agrees. This is the brute force pattern we used here.

**Similar problems:**
- Longest Common Prefix (brute force approach)
- Minimum window that contains all characters
- Shortest superstring

> 💡 **Mental shortcut:** "Start with the biggest guess, keep chopping until everyone's happy."

---

#### Pattern 3: "Compare character by character across strings"

**How to spot it:** The problem involves comparing characters at the **same index** across multiple strings, or processing strings in lockstep.

**What to do:** Use **nested loops** — outer loop for position, inner loop for which string. Break early on mismatch.

**Similar problems:**
- Longest Common Prefix (optimized approach)
- Group Anagrams (compare sorted characters)
- Isomorphic Strings (character mapping)

> 💡 **Mental shortcut:** "Same position, all strings? Two nested loops — position outside, strings inside."

---

#### Pattern 4: "Answer is bounded by the smallest/shortest input"

**How to spot it:** The answer can never exceed the **minimum** value in the input. Here, the common prefix can never be longer than the shortest string.

**What to do:** Identify the **limiting factor** early. This helps you set loop bounds and avoid out-of-bounds errors.

**Similar problems:**
- Longest Common Prefix (bounded by shortest string)
- Container With Most Water (bounded by shorter wall)
- Minimum in Rotated Sorted Array

> 💡 **Mental shortcut:** "The weakest link decides the limit."

---

#### Quick Decision Flowchart

```
Problem says "common" or "shared" across multiple inputs?
  │
  ├── YES → Are you comparing at the SAME POSITION across all?
  │           ├── YES → Vertical Scanning (column by column)
  │           └── NO  → Sort + Compare adjacent, or HashMap
  │
  └── NO → Is it about matching/comparing TWO strings?
              ├── YES → Two Pointers or DP (e.g., LCS, Edit Distance)
              └── NO  → Re-read the problem 😄
```

