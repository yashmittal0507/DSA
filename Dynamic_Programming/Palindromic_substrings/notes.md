### [Leetcode 647. Palindromic Substrings](https://leetcode.com/problems/palindromic-substrings/description/)

---

### Problem Statement

Given a string `s`, return the **number of palindromic substrings** in it.

A string is a **palindrome** when it reads the same backward as forward.

A **substring** is a contiguous sequence of characters within the string.

**Example 1**: `s = "aaaaa"` → Output: `15`
**Example 2**: `s = "racecar"` → Output: `10`

---

### Algorithm

#### Why DP?

This is a **counting** problem ("count the number of palindromic substrings") — which is Pattern 2 from our DP recognition checklist. The brute force approach would check every possible substring and verify if it's a palindrome, giving O(n³) time. DP optimizes this by **storing whether a substring is already a palindrome** and reusing that information for longer substrings.

#### Core Idea — Bottom-Up 2D DP (Interval DP)

We use a 2D boolean table `dp[i][j]` where:
- `dp[i][j] = true` means the substring `s[i...j]` (from index `i` to index `j`) is a palindrome.
- `dp[i][j] = false` means it is NOT a palindrome.

We fill this table starting from the **smallest substrings** (length 1 and 2) and build up to **longer substrings** (length 3, 4, ..., n).

#### The Key Recurrence

For a substring `s[i...j]` to be a palindrome, **two conditions** must hold:
1. The **first and last characters** match: `s[i] === s[j]`
2. The **middle portion** `s[i+1...j-1]` is already a palindrome: `dp[i+1][j-1] === true`

```
dp[i][j] = (s[i] === s[j]) AND dp[i+1][j-1]
```

> **Why does this work?** Think of the word "racecar". To check if the full string is a palindrome, we confirm that:
> - `r` (first) === `r` (last) ✓
> - The middle `aceca` is already a palindrome ✓ (which we already computed and stored!)
>
> This is the **optimal substructure** — the answer for a bigger problem is built from answers of smaller sub-problems.

#### Base Cases

1. **Length 1** (single characters): Every single character is always a palindrome → `dp[i][i] = true`
2. **Length 2** (two characters): A 2-character substring is a palindrome if both characters are the same → `dp[i][i+1] = true` when `s[i] === s[i+1]`

> **Why do we need separate base cases for length 1 and 2?** Because for length 2, the "middle portion" `dp[i+1][j-1]` becomes `dp[i+1][i]` — where `i+1 > i`, meaning the start index is greater than the end index. This is an invalid range in our dp table. So we can't use the general recurrence for length 2; we handle it directly.

---

#### Video explanation

https://namastedev.com/learn/namaste-dsa/palindromic-substrings

### Code Explanation (Line by Line)

**TC: O(n²) | SC: O(n²)**

```js
var countSubstrings = function (s) {
```
- Declares the function that takes the string `s`.

```js
    const n = s.length;
```
- Stores the length of the string in `n`.

```js
    let noOfPalindromicSubstrings = 0;
```
- Initialize our counter to `0`. This will track how many palindromic substrings we find.

```js
    const dp = Array.from({ length: n }, () => Array(n).fill(false));
```
- Creates an `n × n` 2D array, initialized to all `false`.
- `dp[i][j]` will be `true` if the substring `s[i...j]` is a palindrome.

```js
    // Base case 1 & 2: Length 1 and Length 2
    for (let i = 0; i < n; i++) {
        let j = i;
        dp[i][j] = true;
        noOfPalindromicSubstrings++;
```
- **Base Case 1**: Every single character `s[i]` is a palindrome.
- `j = i` means we're looking at the substring `s[i...i]` (just one character).
- Mark it `true` and increment the count.

```js
        if (i < n - 1 && s[i] === s[i + 1]) {
            dp[i][i + 1] = true;
            noOfPalindromicSubstrings++;
        }
    }
```
- **Base Case 2**: Check if `s[i]` and `s[i+1]` are the same character.
- If yes, the 2-character substring `s[i...i+1]` is a palindrome.
- `i < n - 1` prevents going out of bounds (can't check `s[i+1]` when `i` is the last index).

```js
    for (let strLen = 3; strLen <= n; strLen++) {
```
- Now iterate over all **substring lengths** from 3 up to `n` (the full string length).
- We start at 3 because lengths 1 and 2 are already handled as base cases.

```js
        for (let i = 0; i <= n - strLen; i++) {
            let j = i + strLen - 1;
```
- For each length, slide a window across the string.
- `i` = start index, `j` = end index of the current substring.
- `j = i + strLen - 1` calculates the end index from the start index and length.
- `i <= n - strLen` ensures `j` doesn't go out of bounds.

```js
            if (s[i] === s[j] && dp[i + 1][j - 1]) {
                dp[i][j] = true;
                noOfPalindromicSubstrings++;
            }
```
- **The core recurrence**: Check if:
  1. First and last characters match → `s[i] === s[j]`
  2. The inner substring is already a palindrome → `dp[i+1][j-1]` is `true`
- If both conditions hold, mark `dp[i][j] = true` and increment the count.

```js
    return noOfPalindromicSubstrings;
};
```
- Return the total count of palindromic substrings.

---

### Dry Run — Example 1: `s = "aaaaa"`

**n = 5**, characters: `s[0]='a', s[1]='a', s[2]='a', s[3]='a', s[4]='a'`

Initial DP table (5×5, all `false`):

|       | j=0 | j=1 | j=2 | j=3 | j=4 |
|-------|-----|-----|-----|-----|-----|
| i=0   | F   | F   | F   | F   | F   |
| i=1   | -   | F   | F   | F   | F   |
| i=2   | -   | -   | F   | F   | F   |
| i=3   | -   | -   | -   | F   | F   |
| i=4   | -   | -   | -   | -   | F   |

> Note: We only use the **upper triangle** (where `i <= j`), since substrings go from left to right.

---

#### Phase 1: Base Cases (Length 1 & Length 2)

| i | Base Case 1 (len=1) | Base Case 2 (len=2) | Count |
|---|---------------------|---------------------|-------|
| 0 | dp[0][0] = ✅ `"a"` | s[0]='a' === s[1]='a' → dp[0][1] = ✅ `"aa"` | 2 |
| 1 | dp[1][1] = ✅ `"a"` | s[1]='a' === s[2]='a' → dp[1][2] = ✅ `"aa"` | 4 |
| 2 | dp[2][2] = ✅ `"a"` | s[2]='a' === s[3]='a' → dp[2][3] = ✅ `"aa"` | 6 |
| 3 | dp[3][3] = ✅ `"a"` | s[3]='a' === s[4]='a' → dp[3][4] = ✅ `"aa"` | 8 |
| 4 | dp[4][4] = ✅ `"a"` | i=4 < n-1=4? ❌ Skip | 9 |

**DP table after base cases (count = 9):**

|       | j=0 | j=1 | j=2 | j=3 | j=4 |
|-------|-----|-----|-----|-----|-----|
| i=0   | ✅  | ✅  | F   | F   | F   |
| i=1   | -   | ✅  | ✅  | F   | F   |
| i=2   | -   | -   | ✅  | ✅  | F   |
| i=3   | -   | -   | -   | ✅  | ✅  |
| i=4   | -   | -   | -   | -   | ✅  |

---

#### Phase 2: Length 3 Substrings (`strLen = 3`)

| i | j = i+2 | Substring | s[i]===s[j]? | dp[i+1][j-1]? | Result | Count |
|---|---------|-----------|-------------|---------------|--------|-------|
| 0 | 2 | `"aaa"` | 'a'==='a' ✅ | dp[1][1]=✅ | dp[0][2] = ✅ | 10 |
| 1 | 3 | `"aaa"` | 'a'==='a' ✅ | dp[2][2]=✅ | dp[1][3] = ✅ | 11 |
| 2 | 4 | `"aaa"` | 'a'==='a' ✅ | dp[3][3]=✅ | dp[2][4] = ✅ | 12 |

**DP table after length 3 (count = 12):**

|       | j=0 | j=1 | j=2 | j=3 | j=4 |
|-------|-----|-----|-----|-----|-----|
| i=0   | ✅  | ✅  | ✅  | F   | F   |
| i=1   | -   | ✅  | ✅  | ✅  | F   |
| i=2   | -   | -   | ✅  | ✅  | ✅  |
| i=3   | -   | -   | -   | ✅  | ✅  |
| i=4   | -   | -   | -   | -   | ✅  |

---

#### Phase 3: Length 4 Substrings (`strLen = 4`)

| i | j = i+3 | Substring | s[i]===s[j]? | dp[i+1][j-1]? | Result | Count |
|---|---------|-----------|-------------|---------------|--------|-------|
| 0 | 3 | `"aaaa"` | 'a'==='a' ✅ | dp[1][2]=✅ | dp[0][3] = ✅ | 13 |
| 1 | 4 | `"aaaa"` | 'a'==='a' ✅ | dp[2][3]=✅ | dp[1][4] = ✅ | 14 |

**DP table after length 4 (count = 14):**

|       | j=0 | j=1 | j=2 | j=3 | j=4 |
|-------|-----|-----|-----|-----|-----|
| i=0   | ✅  | ✅  | ✅  | ✅  | F   |
| i=1   | -   | ✅  | ✅  | ✅  | ✅  |
| i=2   | -   | -   | ✅  | ✅  | ✅  |
| i=3   | -   | -   | -   | ✅  | ✅  |
| i=4   | -   | -   | -   | -   | ✅  |

---

#### Phase 4: Length 5 Substrings (`strLen = 5`)

| i | j = i+4 | Substring | s[i]===s[j]? | dp[i+1][j-1]? | Result | Count |
|---|---------|-----------|-------------|---------------|--------|-------|
| 0 | 4 | `"aaaaa"` | 'a'==='a' ✅ | dp[1][3]=✅ | dp[0][4] = ✅ | 15 |

**Final DP table (count = 15):**

|       | j=0 | j=1 | j=2 | j=3 | j=4 |
|-------|-----|-----|-----|-----|-----|
| i=0   | ✅  | ✅  | ✅  | ✅  | ✅  |
| i=1   | -   | ✅  | ✅  | ✅  | ✅  |
| i=2   | -   | -   | ✅  | ✅  | ✅  |
| i=3   | -   | -   | -   | ✅  | ✅  |
| i=4   | -   | -   | -   | -   | ✅  |

> All cells are ✅ because every substring of `"aaaaa"` is a palindrome!

**Return: `15`** ✅

**All 15 palindromic substrings:**
| Length | Palindromes | Count |
|--------|-------------|-------|
| 1 | `"a"`, `"a"`, `"a"`, `"a"`, `"a"` | 5 |
| 2 | `"aa"`, `"aa"`, `"aa"`, `"aa"` | 4 |
| 3 | `"aaa"`, `"aaa"`, `"aaa"` | 3 |
| 4 | `"aaaa"`, `"aaaa"` | 2 |
| 5 | `"aaaaa"` | 1 |
| **Total** | | **15** |

---

### Dry Run — Example 2: `s = "racecar"`

**n = 7**, characters: `s[0]='r', s[1]='a', s[2]='c', s[3]='e', s[4]='c', s[5]='a', s[6]='r'`

Initial DP table (7×7, all `false`)

---

#### Phase 1: Base Cases (Length 1 & Length 2)

| i | Base Case 1 (len=1) | Base Case 2 (len=2): s[i]===s[i+1]? | Count |
|---|---------------------|--------------------------------------|-------|
| 0 | dp[0][0] = ✅ `"r"` | 'r' === 'a'? ❌ | 1 |
| 1 | dp[1][1] = ✅ `"a"` | 'a' === 'c'? ❌ | 2 |
| 2 | dp[2][2] = ✅ `"c"` | 'c' === 'e'? ❌ | 3 |
| 3 | dp[3][3] = ✅ `"e"` | 'e' === 'c'? ❌ | 4 |
| 4 | dp[4][4] = ✅ `"c"` | 'c' === 'a'? ❌ | 5 |
| 5 | dp[5][5] = ✅ `"a"` | 'a' === 'r'? ❌ | 6 |
| 6 | dp[6][6] = ✅ `"r"` | i=6 < n-1=6? ❌ Skip | 7 |

> No adjacent characters are the same in `"racecar"`, so **no length-2 palindromes**.

**DP table after base cases (count = 7):**

|       | j=0 | j=1 | j=2 | j=3 | j=4 | j=5 | j=6 |
|-------|-----|-----|-----|-----|-----|-----|-----|
| i=0   | ✅  | F   | F   | F   | F   | F   | F   |
| i=1   | -   | ✅  | F   | F   | F   | F   | F   |
| i=2   | -   | -   | ✅  | F   | F   | F   | F   |
| i=3   | -   | -   | -   | ✅  | F   | F   | F   |
| i=4   | -   | -   | -   | -   | ✅  | F   | F   |
| i=5   | -   | -   | -   | -   | -   | ✅  | F   |
| i=6   | -   | -   | -   | -   | -   | -   | ✅  |

---

#### Phase 2: Length 3 Substrings (`strLen = 3`)

| i | j=i+2 | Substring | s[i]===s[j]? | dp[i+1][j-1]? | Result | Count |
|---|-------|-----------|-------------|---------------|--------|-------|
| 0 | 2 | `"rac"` | 'r'==='c'? ❌ | — | Skip | 7 |
| 1 | 3 | `"ace"` | 'a'==='e'? ❌ | — | Skip | 7 |
| 2 | 4 | `"cec"` | 'c'==='c'? ✅ | dp[3][3]=✅ | dp[2][4] = ✅ | 8 |
| 3 | 5 | `"eca"` | 'e'==='a'? ❌ | — | Skip | 8 |
| 4 | 6 | `"car"` | 'c'==='r'? ❌ | — | Skip | 8 |

> Only `"cec"` is a palindrome among length-3 substrings.

---

#### Phase 3: Length 4 Substrings (`strLen = 4`)

| i | j=i+3 | Substring | s[i]===s[j]? | dp[i+1][j-1]? | Result | Count |
|---|-------|-----------|-------------|---------------|--------|-------|
| 0 | 3 | `"race"` | 'r'==='e'? ❌ | — | Skip | 8 |
| 1 | 4 | `"acec"` | 'a'==='c'? ❌ | — | Skip | 8 |
| 2 | 5 | `"ceca"` | 'c'==='a'? ❌ | — | Skip | 8 |
| 3 | 6 | `"ecar"` | 'e'==='r'? ❌ | — | Skip | 8 |

> No length-4 palindromes found.

---

#### Phase 4: Length 5 Substrings (`strLen = 5`)

| i | j=i+4 | Substring | s[i]===s[j]? | dp[i+1][j-1]? | Result | Count |
|---|-------|-----------|-------------|---------------|--------|-------|
| 0 | 4 | `"racec"` | 'r'==='c'? ❌ | — | Skip | 8 |
| 1 | 5 | `"aceca"` | 'a'==='a'? ✅ | dp[2][4]=✅ | dp[1][5] = ✅ | 9 |
| 2 | 6 | `"cecar"` | 'c'==='r'? ❌ | — | Skip | 9 |

> `"aceca"` is a palindrome! Notice how we **reused** dp[2][4] (which we computed as ✅ in Phase 2 for `"cec"`). This is the power of DP — we don't re-check if `"cec"` is a palindrome; we just look up the stored result.

---

#### Phase 5: Length 6 Substrings (`strLen = 6`)

| i | j=i+5 | Substring | s[i]===s[j]? | dp[i+1][j-1]? | Result | Count |
|---|-------|-----------|-------------|---------------|--------|-------|
| 0 | 5 | `"raceca"` | 'r'==='a'? ❌ | — | Skip | 9 |
| 1 | 6 | `"acecar"` | 'a'==='r'? ❌ | — | Skip | 9 |

> No length-6 palindromes found.

---

#### Phase 6: Length 7 Substrings (`strLen = 7`)

| i | j=i+6 | Substring | s[i]===s[j]? | dp[i+1][j-1]? | Result | Count |
|---|-------|-----------|-------------|---------------|--------|-------|
| 0 | 6 | `"racecar"` | 'r'==='r'? ✅ | dp[1][5]=✅ | dp[0][6] = ✅ | 10 |

> `"racecar"` is a palindrome! Again, we **reused** dp[1][5] (which we computed as ✅ in Phase 4 for `"aceca"`).

**Final DP table (count = 10):**

|       | j=0 | j=1 | j=2 | j=3 | j=4 | j=5 | j=6 |
|-------|-----|-----|-----|-----|-----|-----|-----|
| i=0   | ✅  | F   | F   | F   | F   | F   | ✅  |
| i=1   | -   | ✅  | F   | F   | F   | ✅  | F   |
| i=2   | -   | -   | ✅  | F   | ✅  | F   | F   |
| i=3   | -   | -   | -   | ✅  | F   | F   | F   |
| i=4   | -   | -   | -   | -   | ✅  | F   | F   |
| i=5   | -   | -   | -   | -   | -   | ✅  | F   |
| i=6   | -   | -   | -   | -   | -   | -   | ✅  |

**Return: `10`** ✅

**All 10 palindromic substrings:**
| Length | Palindromes | Count |
|--------|-------------|-------|
| 1 | `"r"`, `"a"`, `"c"`, `"e"`, `"c"`, `"a"`, `"r"` | 7 |
| 3 | `"cec"` | 1 |
| 5 | `"aceca"` | 1 |
| 7 | `"racecar"` | 1 |
| **Total** | | **10** |

> **Key Insight from this dry run**: Notice how each palindrome **builds on the previous**:
> - `"e"` (len 1) → `"cec"` (len 3, added 'c' on both sides) → `"aceca"` (len 5, added 'a' on both sides) → `"racecar"` (len 7, added 'r' on both sides).
> - This is exactly the **chain of DP lookups**: dp[3][3] → dp[2][4] → dp[1][5] → dp[0][6].

---

### Complexity Analysis

| | Time Complexity | Space Complexity | Notes |
|---|----------------|-----------------|-------|
| Optimized Solution (2D DP) | **O(n²)** | **O(n²)** | Two nested loops iterate over all (i, j) pairs. The n×n DP table stores boolean values. |

- **Time**: The base case loop runs O(n). The nested loop for lengths 3 to n runs O(n) × O(n) = O(n²). Total = O(n²).
- **Space**: The `dp` table is an n × n 2D array = O(n²).

> **Comparison with Brute Force**: A brute force approach generates all O(n²) substrings and checks each for palindrome in O(n) time → **O(n³)** total. The DP approach avoids re-checking the inner portion by looking up the stored result → **O(n²)**.

---

### DP Pattern Used

This problem uses the **Interval / Range DP** pattern (Pattern 7 from our DP introduction):
- **State**: `dp[i][j]` = whether substring `s[i...j]` is a palindrome
- **Transition**: `dp[i][j] = (s[i] === s[j]) && dp[i+1][j-1]`
- **Iteration Order**: Process substrings by increasing length (length 1 → 2 → 3 → ... → n) to ensure `dp[i+1][j-1]` is already computed when we need it.

> This is the same 2D DP pattern used in related problems like [LC 5. Longest Palindromic Substring](https://leetcode.com/problems/longest-palindromic-substring/) and [LC 516. Longest Palindromic Subsequence](https://leetcode.com/problems/longest-palindromic-subsequence/).