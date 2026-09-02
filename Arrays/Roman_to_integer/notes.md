### [Leetcode 13. Roman to Integer](https://leetcode.com/problems/roman-to-integer/description/)

---

### Problem Statement

Roman numerals are represented by seven different symbols:

| Symbol | Value |
|---|---|
| I | 1 |
| V | 5 |
| X | 10 |
| L | 50 |
| C | 100 |
| D | 500 |
| M | 1000 |

For example, `2` is written as `II` in Roman numeral, just two ones added together. `12` is written as `XII`, which is simply `X + II`. The number `27` is written as `XXVII`, which is `XX + V + II`.

Roman numerals are usually written largest to smallest from left to right. However, the numeral for four is not `IIII`. Instead, the number four is written as `IV`. Because the one is before the five we subtract it making four. The same principle applies to the number nine, which is written as `IX`. There are six instances where subtraction is used:

- `I` can be placed before `V` (5) and `X` (10) to make 4 and 9.
- `X` can be placed before `L` (50) and `C` (100) to make 40 and 90.
- `C` can be placed before `D` (500) and `M` (1000) to make 400 and 900.

Given a roman numeral string `s`, convert it to an integer.

**Constraints:**
- `1 <= s.length <= 15`
- `s` contains only the characters `('I', 'V', 'X', 'L', 'C', 'D', 'M')`
- It is guaranteed that `s` is a valid roman numeral in the range `[1, 3999]`

---

### Understanding the Problem

Imagine you're reading a Roman numeral string like `"MCMXCIV"` and you need to figure out what number it represents.

The basic rule is simple: each Roman letter has a value, and you **add** them up left to right. For example `"XVI"` = 10 + 5 + 1 = 16.

But there's a twist — the **subtraction rule**. When a **smaller** value appears **before** a **larger** value, you **subtract** the smaller one instead of adding it. For example:
- `"IV"` → The `I` (1) comes before `V` (5), and since 1 < 5, we subtract: 5 − 1 = **4**.
- `"IX"` → 10 − 1 = **9**.
- `"XL"` → 50 − 10 = **40**.

So the algorithm boils down to: **go through each character, and decide whether to add or subtract its value based on the next character.**

Key things to notice:
1. There are only 7 symbols to deal with — `I, V, X, L, C, D, M`.
2. The subtraction rule only applies when a **smaller value** is immediately **before** a **larger value**.
3. The input is always a valid Roman numeral.

---

### Building Intuition Using an Example

Let's take `s = "MCMXCIV"` (which equals 1994).

First, let's map each character to its value:

```
Position:   0     1     2     3     4     5     6
Char:       M     C     M     X     C     I     V
Value:     1000  100  1000   10   100    1     5
```

Now let's walk through it left to right, comparing each character to the **next** one:

```
M (1000)  →  next is C (100).   1000 > 100  →  ADD 1000.  Total = 1000
C (100)   →  next is M (1000).  100 < 1000  →  SUBTRACT 100.  Total = 900
M (1000)  →  next is X (10).    1000 > 10   →  ADD 1000.  Total = 1900
X (10)    →  next is C (100).   10 < 100    →  SUBTRACT 10.  Total = 1890
C (100)   →  next is I (1).     100 > 1     →  ADD 100.  Total = 1990
I (1)     →  next is V (5).     1 < 5       →  SUBTRACT 1.  Total = 1989
V (5)     →  no next char.                  →  ADD 5.  Total = 1994
```

Result: **1994** ✅

The pattern is clear: if the current value is **less than** the next value, **subtract** it. Otherwise, **add** it. The last character is always added (no next character to compare with).

**Brute Force Idea:** We can explicitly handle all 6 subtraction pairs (`IV`, `IX`, `XL`, `XC`, `CD`, `CM`) by checking two characters at a time. When we find a subtraction pair, we add its combined value and skip both characters. Otherwise, we add the single character value. This uses an explicit lookup for all 13 possible tokens (7 single + 6 pairs).

**Optimized Idea:** Instead of handling pairs explicitly, we use the simple comparison rule: if `value[current] < value[next]`, subtract; otherwise, add. This is cleaner, requires no pair lookups, and processes the string in a single pass.

---

### Brute Force Approach — Explicit Pair Matching

#### Algorithm Steps

1. Create a map with all 7 single Roman values **and** all 6 subtraction pairs (`IV=4`, `IX=9`, `XL=40`, `XC=90`, `CD=400`, `CM=900`).
2. Start at index `i = 0` with `result = 0`.
3. At each position, check if the **two-character substring** starting at `i` matches a subtraction pair.
   - If yes: add the pair's value to `result`, skip both characters (`i += 2`).
   - If no: add the single character's value to `result`, move to the next character (`i += 1`).
4. Return `result`.

#### Code

```js
var romanToInt = function(s) {
    const map = {
        'I': 1, 'V': 5, 'X': 10, 'L': 50,
        'C': 100, 'D': 500, 'M': 1000,
        'IV': 4, 'IX': 9, 'XL': 40, 'XC': 90,
        'CD': 400, 'CM': 900
    };

    let result = 0;
    let i = 0;

    while (i < s.length) {
        if (i + 1 < s.length && map[s.substring(i, i + 2)] !== undefined) {
            result += map[s.substring(i, i + 2)];
            i += 2;
        } else {
            result += map[s[i]];
            i += 1;
        }
    }

    return result;
};
```

#### Line-by-Line Code Explanation

```js
var romanToInt = function(s) {
```
- Define the main function that takes a Roman numeral string `s`.

```js
    const map = {
        'I': 1, 'V': 5, 'X': 10, 'L': 50,
        'C': 100, 'D': 500, 'M': 1000,
        'IV': 4, 'IX': 9, 'XL': 40, 'XC': 90,
        'CD': 400, 'CM': 900
    };
```
- Create a lookup object containing all 7 single-character values **and** all 6 two-character subtraction pair values. This way we can check pairs directly.

```js
    let result = 0;
```
- Initialize `result` to `0`. This will hold our running total.

```js
    let i = 0;
```
- Initialize our index `i` to `0`. We'll manually advance it (sometimes by 1, sometimes by 2).

```js
    while (i < s.length) {
```
- Loop through the string until we've processed all characters.

```js
        if (i + 1 < s.length && map[s.substring(i, i + 2)] !== undefined) {
```
- Check two conditions: (a) there's at least one more character after `i`, and (b) the two-character substring starting at `i` exists in our map (meaning it's a subtraction pair like `"IV"` or `"CM"`).

```js
            result += map[s.substring(i, i + 2)];
```
- If it's a subtraction pair, add the pair's value (e.g., `"IV"` → 4, `"CM"` → 900) to our result.

```js
            i += 2;
```
- Skip **both** characters since we've already processed them as a pair.

```js
        } else {
            result += map[s[i]];
```
- Otherwise, it's a single character. Add its value (e.g., `"M"` → 1000) to our result.

```js
            i += 1;
```
- Move to the next character.

```js
        }
    }
```
- End of the while loop.

```js
    return result;
};
```
- Return the final integer value.

---

#### Dry Run — Brute Force

##### Example 1: `s = "III"`

`s.length = 3`

| `i` | Substring `s[i..i+1]` | In map? | Action | `result` |
|---|---|---|---|---|
| 0 | `"II"` | ❌ | Add `map["I"]` = 1, `i → 1` | 1 |
| 1 | `"II"` | ❌ | Add `map["I"]` = 1, `i → 2` | 2 |
| 2 | `"I"` (no pair) | ❌ | Add `map["I"]` = 1, `i → 3` | 3 |

Loop ends (`i = 3 ≥ 3`). **Return `3`** ✅

##### Example 2: `s = "LVIII"`

`s.length = 5`

| `i` | Substring `s[i..i+1]` | In map? | Action | `result` |
|---|---|---|---|---|
| 0 | `"LV"` | ❌ | Add `map["L"]` = 50, `i → 1` | 50 |
| 1 | `"VI"` | ❌ | Add `map["V"]` = 5, `i → 2` | 55 |
| 2 | `"II"` | ❌ | Add `map["I"]` = 1, `i → 3` | 56 |
| 3 | `"II"` | ❌ | Add `map["I"]` = 1, `i → 4` | 57 |
| 4 | `"I"` (no pair) | ❌ | Add `map["I"]` = 1, `i → 5` | 58 |

Loop ends (`i = 5 ≥ 5`). **Return `58`** ✅

##### Example 3: `s = "MCMXCIV"`

`s.length = 7`

| `i` | Substring `s[i..i+1]` | In map? | Action | `result` |
|---|---|---|---|---|
| 0 | `"MC"` | ❌ | Add `map["M"]` = 1000, `i → 1` | 1000 |
| 1 | `"CM"` | ✅ (900) | Add `map["CM"]` = 900, `i → 3` | 1900 |
| 3 | `"XC"` | ✅ (90) | Add `map["XC"]` = 90, `i → 5` | 1990 |
| 5 | `"IV"` | ✅ (4) | Add `map["IV"]` = 4, `i → 7` | 1994 |

Loop ends (`i = 7 ≥ 7`). **Return `1994`** ✅

#### Time and Space Complexity — Brute Force

| | Complexity | Reasoning |
|---|---|---|
| **Time** | **O(N)** | We iterate through the string once. Each step advances `i` by 1 or 2, so the total iterations are at most `N`. At each step, `substring` creates a 2-character string → `O(1)` work. Total: `O(N)`. |
| **Space** | **O(1)** | The map has a fixed 13 entries (doesn't grow with input). We use only a few variables (`result`, `i`). So the space is constant. |

> **Note:** Both brute force and optimized are `O(N)` time and `O(1)` space. The brute force isn't *slower* asymptotically — it's just *more verbose* in code and logic. The optimized approach is cleaner and more elegant.

---

### Optimized Approach — Simple Comparison Rule

#### The Key Insight

Instead of explicitly checking for all 6 subtraction pairs, we can use one simple rule:

> **If the current character's value is less than the next character's value, subtract it. Otherwise, add it.**

This works because in a valid Roman numeral, a smaller value appearing before a larger value **always** means subtraction. For example:
- In `"IV"`, `I (1) < V (5)` → subtract the `I`.
- In `"VI"`, `V (5) > I (1)` → add the `V`.

This eliminates the need for any pair-matching logic and makes the code much simpler.

#### Algorithm Steps

1. Create a map with just the 7 single Roman values.
2. Start with `result = 0`.
3. Loop through each character `i` from `0` to `s.length - 1`:
   - Get `currentVal = map[s[i]]`.
   - Get `nextVal = map[s[i + 1]]` (if it exists).
   - If `currentVal < nextVal`, **subtract** `currentVal` from `result`.
   - Otherwise, **add** `currentVal` to `result`.
4. Return `result`.

#### Code

```js
var romanToInt = function(s) {
    const map = {
        'I': 1, 'V': 5, 'X': 10, 'L': 50,
        'C': 100, 'D': 500, 'M': 1000
    };

    let result = 0;

    for (let i = 0; i < s.length; i++) {
        const currentVal = map[s[i]];
        const nextVal = map[s[i + 1]];

        if (nextVal && currentVal < nextVal) {
            result -= currentVal;
        } else {
            result += currentVal;
        }
    }

    return result;
};
```

#### Line-by-Line Code Explanation

```js
var romanToInt = function(s) {
```
- Define the main function that takes a Roman numeral string `s`.

```js
    const map = {
        'I': 1, 'V': 5, 'X': 10, 'L': 50,
        'C': 100, 'D': 500, 'M': 1000
    };
```
- Create a simple lookup with just the 7 basic Roman numeral values. No pairs needed!

```js
    let result = 0;
```
- Initialize `result` to `0`.

```js
    for (let i = 0; i < s.length; i++) {
```
- Loop through each character in the string, one at a time.

```js
        const currentVal = map[s[i]];
```
- Look up the value of the current character. For example, if `s[i]` is `'C'`, then `currentVal` is `100`.

```js
        const nextVal = map[s[i + 1]];
```
- Look up the value of the **next** character. If `i` is the last index, `s[i + 1]` is `undefined`, so `nextVal` becomes `undefined`.

```js
        if (nextVal && currentVal < nextVal) {
```
- Two checks: (a) `nextVal` exists (we're not at the last character), and (b) the current value is **less than** the next value. This is the subtraction rule — a smaller numeral before a larger one means subtraction.

```js
            result -= currentVal;
```
- Subtract the current value from `result`. For example, in `"IV"`, when we're at `I` (1) and next is `V` (5), we subtract 1 from result. Later when we process `V`, we add 5. Net effect: 5 − 1 = 4. ✅

```js
        } else {
            result += currentVal;
```
- Otherwise (current ≥ next, or we're at the last character), simply **add** the current value to `result`. This is the normal case.

```js
        }
    }
```
- End of the loop.

```js
    return result;
};
```
- Return the final computed integer.

---

#### Dry Run — Optimized

##### Example 1: `s = "III"`

`s.length = 3`

| `i` | `s[i]` | `currentVal` | `s[i+1]` | `nextVal` | `currentVal < nextVal?` | Action | `result` |
|---|---|---|---|---|---|---|---|
| 0 | `I` | 1 | `I` | 1 | ❌ (1 = 1) | Add 1 | 1 |
| 1 | `I` | 1 | `I` | 1 | ❌ (1 = 1) | Add 1 | 2 |
| 2 | `I` | 1 | — | `undefined` | ❌ | Add 1 | 3 |

**Return `3`** ✅

##### Example 2: `s = "LVIII"`

`s.length = 5`

| `i` | `s[i]` | `currentVal` | `s[i+1]` | `nextVal` | `currentVal < nextVal?` | Action | `result` |
|---|---|---|---|---|---|---|---|
| 0 | `L` | 50 | `V` | 5 | ❌ (50 > 5) | Add 50 | 50 |
| 1 | `V` | 5 | `I` | 1 | ❌ (5 > 1) | Add 5 | 55 |
| 2 | `I` | 1 | `I` | 1 | ❌ (1 = 1) | Add 1 | 56 |
| 3 | `I` | 1 | `I` | 1 | ❌ (1 = 1) | Add 1 | 57 |
| 4 | `I` | 1 | — | `undefined` | ❌ | Add 1 | 58 |

**Return `58`** ✅

##### Example 3: `s = "MCMXCIV"`

`s.length = 7`

| `i` | `s[i]` | `currentVal` | `s[i+1]` | `nextVal` | `currentVal < nextVal?` | Action | `result` |
|---|---|---|---|---|---|---|---|
| 0 | `M` | 1000 | `C` | 100 | ❌ (1000 > 100) | Add 1000 | 1000 |
| 1 | `C` | 100 | `M` | 1000 | ✅ (100 < 1000) | **Subtract 100** | 900 |
| 2 | `M` | 1000 | `X` | 10 | ❌ (1000 > 10) | Add 1000 | 1900 |
| 3 | `X` | 10 | `C` | 100 | ✅ (10 < 100) | **Subtract 10** | 1890 |
| 4 | `C` | 100 | `I` | 1 | ❌ (100 > 1) | Add 100 | 1990 |
| 5 | `I` | 1 | `V` | 5 | ✅ (1 < 5) | **Subtract 1** | 1989 |
| 6 | `V` | 5 | — | `undefined` | ❌ | Add 5 | 1994 |

**Return `1994`** ✅

Notice how the subtraction pairs are handled automatically:
- `CM` → subtract 100, then add 1000 = **900** ✅
- `XC` → subtract 10, then add 100 = **90** ✅
- `IV` → subtract 1, then add 5 = **4** ✅

#### Time and Space Complexity — Optimized

| | Complexity | Reasoning |
|---|---|---|
| **Time** | **O(N)** | We make exactly one pass through the string. Each character is visited once with `O(1)` work (one map lookup and one comparison). Total: `O(N)`. |
| **Space** | **O(1)** | The map has exactly 7 entries (constant, doesn't grow with input). We use only a few variables (`result`, `currentVal`, `nextVal`). So the space is constant. |

---

### Comparison: Brute Force vs Optimized

| | Brute Force (Pair Matching) | Optimized (Comparison Rule) |
|---|---|---|
| **Time** | O(N) | **O(N)** ✅ |
| **Space** | O(1) | **O(1)** ✅ |
| **Approach** | Explicitly store all 13 tokens (7 singles + 6 pairs). Check two characters at a time for pair matches. | Use a simple comparison rule: if `current < next`, subtract; otherwise, add. |
| **Map Size** | 13 entries | **7 entries** ✅ |
| **Code Simplicity** | More verbose — needs `while` loop, `substring`, boundary checks, and `i += 2` logic. | Clean and elegant — simple `for` loop with one comparison per character. |
| **Key Insight** | Treat subtraction pairs as single tokens. | A smaller value before a larger value always means subtraction. |
