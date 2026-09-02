### [Leetcode 58. Length of Last Word](https://leetcode.com/problems/length-of-last-word/description/)

---

### Problem Statement

Given a string `s` consisting of words and spaces, return the **length of the last word** in the string.

A **word** is a maximal substring consisting of non-space characters only.

**Examples:**

- **Example 1:** `s = "Hello World"` → Output: `5` (Last word is `"World"`, length = 5)
- **Example 2:** `s = "   fly me   to   the moon  "` → Output: `4` (Last word is `"moon"`, length = 4)
- **Example 3:** `s = "luffy is still joyboy"` → Output: `6` (Last word is `"joyboy"`, length = 6)

**Constraints:**
- `1 <= s.length <= 10⁴`
- `s` consists of only English letters and spaces `' '`
- There is at least one word in `s`

---

### Understanding the Problem

We have a string that contains words separated by spaces. We need to find the **length** of the **last word** in the string.

Sounds simple, but there's a catch — the string **can have trailing spaces**. For example, `"moon  "` — the last word is `"moon"`, not the empty string after the spaces.

Key things to notice:
1. There's always at least one word, so we don't need to worry about an empty result.
2. Trailing and leading spaces are the main edge case.
3. A "word" is defined as a contiguous sequence of non-space characters.

---

### Building Intuition Using an Example

Let's take `s = "   fly me   to   the moon  "`.

```
Index:  0  1  2  3  4  5  6  7  8  9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26
Char:   ' '' '' ''f''l''y'' ''m''e'' '' '' ''t''o'' '' '' ''t''h''e'' ''m''o''o''n'' '' '
```

The words in this string are: `"fly"`, `"me"`, `"to"`, `"the"`, `"moon"`.

The **last word** is `"moon"`, which has **4** characters.

If we start from the **end** of the string, we first skip the trailing spaces (`' '`, `' '`), then count the characters of the last word (`n`, `o`, `o`, `m`) until we hit a space or the beginning of the string. We counted **4** characters → that's our answer!

**Brute Force Idea:** Split the string by spaces, filter out empty strings (from consecutive spaces), and return the length of the last element.

**Optimized Idea:** Start from the end of the string, skip any trailing spaces, then count characters until we hit a space or run out of string. No splitting, no extra arrays — just a single backward scan.

---

### Brute Force Approach — Split and Filter

#### Algorithm Steps

1. Split the string `s` by spaces using `split(' ')`.
2. Filter out any empty strings (caused by consecutive spaces).
3. Return the length of the **last** element in the filtered array.

#### Code

```js
var lengthOfLastWord = function(s) {
    const words = s.split(' ').filter(word => word.length > 0);
    return words[words.length - 1].length;
};
```

#### Line-by-Line Code Explanation

```js
var lengthOfLastWord = function(s) {
```
- Define the main function that takes a string `s`.

```js
    const words = s.split(' ').filter(word => word.length > 0);
```
- `s.split(' ')` splits the string at every space character. For `"  fly me  "`, this produces `["", "", "fly", "me", "", ""]` — note the empty strings from leading, trailing, and consecutive spaces.
- `.filter(word => word.length > 0)` removes all empty strings, leaving only the actual words: `["fly", "me"]`.

```js
    return words[words.length - 1].length;
```
- `words[words.length - 1]` gets the last element of the array (the last word).
- `.length` returns the length of that word.

```js
};
```
- End of function.

---

#### Dry Run — Brute Force

##### Example 1: `s = "Hello World"`

1. `s.split(' ')` → `["Hello", "World"]`
2. `.filter(...)` → `["Hello", "World"]` (no empty strings)
3. `words[words.length - 1]` → `"World"`
4. `"World".length` → `5`

**Return `5`** ✅

##### Example 2: `s = "   fly me   to   the moon  "`

1. `s.split(' ')` → `["", "", "", "fly", "me", "", "", "to", "", "", "the", "moon", "", ""]`
2. `.filter(...)` → `["fly", "me", "to", "the", "moon"]`
3. `words[words.length - 1]` → `"moon"`
4. `"moon".length` → `4`

**Return `4`** ✅

##### Example 3: `s = "luffy is still joyboy"`

1. `s.split(' ')` → `["luffy", "is", "still", "joyboy"]`
2. `.filter(...)` → `["luffy", "is", "still", "joyboy"]` (no empty strings)
3. `words[words.length - 1]` → `"joyboy"`
4. `"joyboy".length` → `6`

**Return `6`** ✅

#### Time and Space Complexity — Brute Force

| | Complexity | Reasoning |
|---|---|---|
| **Time** | **O(N)** | `split(' ')` scans the entire string → `O(N)`. `filter(...)` iterates over the resulting array → `O(N)` in the worst case. Overall: `O(N)`. |
| **Space** | **O(N)** | `split(' ')` creates an array of all words. In the worst case (every character is a word), this array can hold up to `N` elements. So extra space is `O(N)`. |

> **Note:** While the time complexity is the same `O(N)`, the brute force creates an entire array of all words, even though we only need the last one. This is wasteful in terms of space.

---

### Optimized Approach — Backward Scan

#### The Key Insight

We only care about the **last** word. So instead of splitting the entire string, we can start from the **end** and work backwards:

1. First, skip any trailing spaces.
2. Then, count characters until we hit a space or reach the beginning of the string.

This gives us the answer in a single backward pass with **no extra space**.

#### Algorithm Steps

1. Start at index `i = s.length - 1`.
2. **Skip trailing spaces:** Move `i` backwards while `s[i]` is a space.
3. **Count the last word:** Initialize `length = 0`. Move `i` backwards while `s[i]` is not a space, incrementing `length` for each character.
4. Return `length`.

#### Code

```js
var lengthOfLastWord = function(s) {
    let i = s.length - 1;
    let length = 0;

    // Skip trailing spaces
    while (i >= 0 && s[i] === ' ') {
        i--;
    }

    // Count characters of the last word
    while (i >= 0 && s[i] !== ' ') {
        length++;
        i--;
    }

    return length;
};
```

#### Line-by-Line Code Explanation

```js
var lengthOfLastWord = function(s) {
```
- Define the main function that takes a string `s`.

```js
    let i = s.length - 1;
```
- Start our pointer `i` at the **last** character of the string. We'll scan backwards from here.

```js
    let length = 0;
```
- Initialize `length` to `0`. This will count the characters in the last word.

```js
    // Skip trailing spaces
    while (i >= 0 && s[i] === ' ') {
        i--;
    }
```
- Move backwards through the string as long as the current character is a space. This skips any trailing spaces like in `"moon  "`. The `i >= 0` check prevents going out of bounds. After this loop, `i` points to the last character of the last word (or `-1` if the string was all spaces — but the constraints guarantee at least one word).

```js
    // Count characters of the last word
    while (i >= 0 && s[i] !== ' ') {
        length++;
        i--;
    }
```
- Now we count! Move backwards through the string as long as the current character is **not** a space. Each non-space character belongs to the last word, so we increment `length`. The loop stops when we hit a space (the boundary before the last word) or reach the beginning of the string.

```js
    return length;
};
```
- Return the counted length.

---

#### Dry Run — Optimized

##### Example 1: `s = "Hello World"`

`s.length = 11`, start at `i = 10`

**Phase 1: Skip trailing spaces**

| `i` | `s[i]` | Is space? | Action |
|---|---|---|---|
| 10 | `d` | ❌ | Stop skipping |

No trailing spaces to skip. `i = 10`.

**Phase 2: Count last word characters**

| `i` | `s[i]` | Is space? | Action | `length` |
|---|---|---|---|---|
| 10 | `d` | ❌ | Count, `i → 9` | 1 |
| 9 | `l` | ❌ | Count, `i → 8` | 2 |
| 8 | `r` | ❌ | Count, `i → 7` | 3 |
| 7 | `o` | ❌ | Count, `i → 6` | 4 |
| 6 | `W` | ❌ | Count, `i → 5` | 5 |
| 5 | `' '` | ✅ | Stop counting | 5 |

**Return `5`** ✅

##### Example 2: `s = "   fly me   to   the moon  "`

`s.length = 27`, start at `i = 26`

**Phase 1: Skip trailing spaces**

| `i` | `s[i]` | Is space? | Action |
|---|---|---|---|
| 26 | `' '` | ✅ | Skip, `i → 25` |
| 25 | `' '` | ✅ | Skip, `i → 24` |
| 24 | `n` | ❌ | Stop skipping |

`i = 24`.

**Phase 2: Count last word characters**

| `i` | `s[i]` | Is space? | Action | `length` |
|---|---|---|---|---|
| 24 | `n` | ❌ | Count, `i → 23` | 1 |
| 23 | `o` | ❌ | Count, `i → 22` | 2 |
| 22 | `o` | ❌ | Count, `i → 21` | 3 |
| 21 | `m` | ❌ | Count, `i → 20` | 4 |
| 20 | `' '` | ✅ | Stop counting | 4 |

**Return `4`** ✅

##### Example 3: `s = "luffy is still joyboy"`

`s.length = 21`, start at `i = 20`

**Phase 1: Skip trailing spaces**

| `i` | `s[i]` | Is space? | Action |
|---|---|---|---|
| 20 | `y` | ❌ | Stop skipping |

No trailing spaces. `i = 20`.

**Phase 2: Count last word characters**

| `i` | `s[i]` | Is space? | Action | `length` |
|---|---|---|---|---|
| 20 | `y` | ❌ | Count, `i → 19` | 1 |
| 19 | `o` | ❌ | Count, `i → 18` | 2 |
| 18 | `b` | ❌ | Count, `i → 17` | 3 |
| 17 | `y` | ❌ | Count, `i → 16` | 4 |
| 16 | `o` | ❌ | Count, `i → 15` | 5 |
| 15 | `j` | ❌ | Count, `i → 14` | 6 |
| 14 | `' '` | ✅ | Stop counting | 6 |

**Return `6`** ✅

#### Time and Space Complexity — Optimized

| | Complexity | Reasoning |
|---|---|---|
| **Time** | **O(N)** | In the worst case, we scan the entire string backwards (e.g., if the last word starts at the beginning). Both while loops combined visit each character at most once. Total: `O(N)`. In the best case (no trailing spaces, short last word), it's much faster than `O(N)`. |
| **Space** | **O(1)** | We only use two variables (`i` and `length`). No arrays, no string splitting, no extra data structures. Constant space. |

---

### Comparison: Brute Force vs Optimized

| | Brute Force (Split & Filter) | Optimized (Backward Scan) |
|---|---|---|
| **Time** | O(N) | **O(N)** ✅ |
| **Space** | O(N) | **O(1)** ✅ |
| **Approach** | Split the entire string into words, filter empty strings, return the length of the last word. | Scan backwards: skip trailing spaces, then count characters until the next space. |
| **Extra Allocations** | Creates an array of all words (wasteful since we only need the last one). | None — just two integer variables. |
| **Code Simplicity** | Very concise (one-liner possible) but relies on built-in `split` and `filter`. | Slightly more code but uses only basic operations — no library methods needed. |
| **Key Insight** | Let `split` handle the parsing. | We only need the last word, so start from the end. |
