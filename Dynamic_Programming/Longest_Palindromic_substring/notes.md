### [Leetcode 5. Longest Palindromic Substring](https://leetcode.com/problems/longest-palindromic-substring/description/)

---

### Problem Statement

Given a string `s`, return the **longest palindromic substring** in `s`.

A string is a **palindrome** when it reads the same backward as forward.

A **substring** is a contiguous sequence of characters within the string.

**Example 1**: `s = "babad"` → Output: `"bab"` (or `"aba"` — both are valid)
**Example 2**: `s = "cbbd"` → Output: `"bb"`

---

### Algorithm

#### Relationship with LC 647 (Palindromic Substrings)

This problem uses the **exact same DP table** as [LC 647. Palindromic Substrings](https://leetcode.com/problems/palindromic-substrings/description/). The only difference:
- **LC 647** asks: **How many** palindromic substrings? → We maintain a **counter** and increment it.
- **LC 5** asks: **Which** is the longest palindromic substring? → We maintain a **tracker** `[startIndex, endIndex]` and update it when we find a longer palindrome.

#### Core Idea — Bottom-Up 2D DP (Interval DP)

We use a 2D boolean table `dp[i][j]` where:
- `dp[i][j] = true` means the substring `s[i...j]` (from index `i` to index `j`) is a palindrome.
- `dp[i][j] = false` means it is NOT a palindrome.

We fill this table starting from the **smallest substrings** (length 1 and 2) and build up to **longer substrings** (length 3, 4, ..., n).

Alongside, we track the **start and end indices** of the longest palindrome found so far.

#### The Key Recurrence

For a substring `s[i...j]` to be a palindrome, **two conditions** must hold:
1. The **first and last characters** match: `s[i] === s[j]`
2. The **middle portion** `s[i+1...j-1]` is already a palindrome: `dp[i+1][j-1] === true`

```
dp[i][j] = (s[i] === s[j]) AND dp[i+1][j-1]
```

#### Base Cases

1. **Length 1** (single characters): Every single character is always a palindrome → `dp[i][i] = true`
2. **Length 2** (two characters): A 2-character substring is a palindrome if both characters are the same → `dp[i][i+1] = true` when `s[i] === s[i+1]`

#### Why Unconditional Assignment Works for ≥3 Loop

In LC 647 we incremented a counter for every palindrome. Here we track the longest. You might expect a length comparison like `if (j - i + 1 > currentBestLength)`, but we **don't need it** because:

- `longestPalindromeSubstring` is initialized to `[0, 0]` (length 1).
- Any length-2 palindrome (from base case) is **always longer** than the initial length 1.
- In the ≥3 loop, `strLen` increases from 3 → 4 → 5 → ... → n. So every new palindrome found is **guaranteed to be at least as long** as any previously found palindrome.
- Therefore, we can just do `longestPalindromeSubstring = [i, j]` unconditionally — the last update will always be the longest.

---

### Code Explanation (Line by Line)

**TC: O(n²) | SC: O(n²)**

```js
var longestPalindrome = function (s) {
```
- Declares the function that takes the string `s`.

```js
    const n = s.length;
```
- Stores the length of the string in `n`.

```js
    let longestPalindromeSubstring = [0, 0];
```
- Initialize our tracker to `[0, 0]` — the first character `s[0]` is always a valid palindrome of length 1.
- This array stores `[startIndex, endIndex]` of the longest palindrome found so far.

```js
    const dp = Array.from({ length: n }, () => Array(n).fill(false));
```
- Creates an `n × n` 2D array, initialized to all `false`.
- `dp[i][j]` will be `true` if the substring `s[i...j]` is a palindrome.

```js
    // Base case 1 & 2: Length 1 and Length 2
    for (let i = 0; i < n; i++) {
        let j = i;
        dp[i][j] = true
```
- **Base Case 1**: Every single character `s[i]` is a palindrome.
- `j = i` means we're looking at the substring `s[i...i]` (just one character).
- We don't need to update `longestPalindromeSubstring` here because all single characters are length 1, same as our initial `[0, 0]`.

```js
        if (i < n - 1 && s[i] === s[i + 1]) {
            dp[i][i + 1] = true;
            longestPalindromeSubstring = [i, i + 1];
        }
    }
```
- **Base Case 2**: Check if `s[i]` and `s[i+1]` are the same character.
- If yes, `s[i...i+1]` is a palindrome of length 2 → update tracker.
- Length 2 always beats the initial length 1, so no length comparison needed.
- If multiple length-2 palindromes exist (e.g., `"aabb"` has `"aa"` and `"bb"`), the last one found is stored — which is fine since any valid answer is accepted.

```js
    for (let strLen = 3; strLen <= n; strLen++) {
```
- Iterate over all **substring lengths** from 3 up to `n`.
- We start at 3 because lengths 1 and 2 are already handled as base cases.

```js
        for (let i = 0; i <= n - strLen; i++) {
            let j = i + strLen - 1;
```
- For each length, slide a window across the string.
- `i` = start index, `j` = end index of the current substring.
- `j = i + strLen - 1` calculates the end index from the start index and length.

```js
            if (s[i] === s[j] && dp[i + 1][j - 1]) {
                dp[i][j] = true;
                longestPalindromeSubstring = [i, j];
            }
```
- **The core recurrence**: Check if first and last characters match AND inner substring is a palindrome.
- If yes, mark `dp[i][j] = true` and update the tracker **unconditionally**.
- This works because `strLen` increases in the outer loop — so every palindrome found here is at least as long as any previously found palindrome.

```js
    return s.substring(longestPalindromeSubstring[0], longestPalindromeSubstring[1] + 1);
};
```
- Extract and return the actual substring using the stored `[start, end]` indices.
- `+ 1` because `substring()` is exclusive on the end index.

---

### Dry Run — Example 1: `s = "cbbd"`

**n = 4**, characters: `s[0]='c', s[1]='b', s[2]='b', s[3]='d'`

**Initial state**: `longestPalindromeSubstring = [0, 0]` → `"c"` (length 1)

Initial DP table (4×4, all `false`):

|       | j=0 | j=1 | j=2 | j=3 |
|-------|-----|-----|-----|-----|
| i=0   | F   | F   | F   | F   |
| i=1   | -   | F   | F   | F   |
| i=2   | -   | -   | F   | F   |
| i=3   | -   | -   | -   | F   |

---

#### Phase 1: Base Cases (Length 1 & Length 2)

| i | Base Case 1 (len=1) | Base Case 2 (len=2): s[i]===s[i+1]? | longestPalindromeSubstring |
|---|---------------------|--------------------------------------|----------------------------|
| 0 | dp[0][0] = ✅ `"c"` | 'c' === 'b'? ❌ | [0, 0] → `"c"` |
| 1 | dp[1][1] = ✅ `"b"` | 'b' === 'b'? ✅ → dp[1][2] = ✅ `"bb"` | **[1, 2] → `"bb"`** |
| 2 | dp[2][2] = ✅ `"b"` | 'b' === 'd'? ❌ | [1, 2] → `"bb"` |
| 3 | dp[3][3] = ✅ `"d"` | i=3 < n-1=3? ❌ Skip | [1, 2] → `"bb"` |

**DP table after base cases:**

|       | j=0 | j=1 | j=2 | j=3 |
|-------|-----|-----|-----|-----|
| i=0   | ✅  | F   | F   | F   |
| i=1   | -   | ✅  | ✅  | F   |
| i=2   | -   | -   | ✅  | F   |
| i=3   | -   | -   | -   | ✅  |

> Key moment: at i=1, `s[1]='b' === s[2]='b'`, so `"bb"` is found and tracker updates from `[0,0]` to `[1,2]`.

---

#### Phase 2: Length 3 Substrings (`strLen = 3`)

| i | j=i+2 | Substring | s[i]===s[j]? | dp[i+1][j-1]? | Result |
|---|-------|-----------|-------------|---------------|--------|
| 0 | 2 | `"cbb"` | 'c'==='b'? ❌ | — | Skip |
| 1 | 3 | `"bbd"` | 'b'==='d'? ❌ | — | Skip |

> No length-3 palindromes. Tracker stays `[1, 2]`.

---

#### Phase 3: Length 4 Substrings (`strLen = 4`)

| i | j=i+3 | Substring | s[i]===s[j]? | dp[i+1][j-1]? | Result |
|---|-------|-----------|-------------|---------------|--------|
| 0 | 3 | `"cbbd"` | 'c'==='d'? ❌ | — | Skip |

> No length-4 palindromes. Tracker stays `[1, 2]`.

**Final DP table:**

|       | j=0 | j=1 | j=2 | j=3 |
|-------|-----|-----|-----|-----|
| i=0   | ✅  | F   | F   | F   |
| i=1   | -   | ✅  | ✅  | F   |
| i=2   | -   | -   | ✅  | F   |
| i=3   | -   | -   | -   | ✅  |

**Return**: `s.substring(1, 3)` = **`"bb"`** ✅

**All palindromic substrings in `"cbbd"`:**
| Length | Palindromes | Longest? |
|--------|-------------|----------|
| 1 | `"c"`, `"b"`, `"b"`, `"d"` | ❌ |
| 2 | `"bb"` | ✅ **longest** |

---

### Dry Run — Example 2: `s = "babad"`

**n = 5**, characters: `s[0]='b', s[1]='a', s[2]='b', s[3]='a', s[4]='d'`

**Initial state**: `longestPalindromeSubstring = [0, 0]` → `"b"` (length 1)

Initial DP table (5×5, all `false`):

|       | j=0 | j=1 | j=2 | j=3 | j=4 |
|-------|-----|-----|-----|-----|-----|
| i=0   | F   | F   | F   | F   | F   |
| i=1   | -   | F   | F   | F   | F   |
| i=2   | -   | -   | F   | F   | F   |
| i=3   | -   | -   | -   | F   | F   |
| i=4   | -   | -   | -   | -   | F   |

---

#### Phase 1: Base Cases (Length 1 & Length 2)

| i | Base Case 1 (len=1) | Base Case 2 (len=2): s[i]===s[i+1]? | longestPalindromeSubstring |
|---|---------------------|--------------------------------------|----------------------------|
| 0 | dp[0][0] = ✅ `"b"` | 'b' === 'a'? ❌ | [0, 0] → `"b"` |
| 1 | dp[1][1] = ✅ `"a"` | 'a' === 'b'? ❌ | [0, 0] → `"b"` |
| 2 | dp[2][2] = ✅ `"b"` | 'b' === 'a'? ❌ | [0, 0] → `"b"` |
| 3 | dp[3][3] = ✅ `"a"` | 'a' === 'd'? ❌ | [0, 0] → `"b"` |
| 4 | dp[4][4] = ✅ `"d"` | i=4 < n-1=4? ❌ Skip | [0, 0] → `"b"` |

> No adjacent characters are the same in `"babad"`, so **no length-2 palindromes**. Tracker stays `[0, 0]`.

**DP table after base cases:**

|       | j=0 | j=1 | j=2 | j=3 | j=4 |
|-------|-----|-----|-----|-----|-----|
| i=0   | ✅  | F   | F   | F   | F   |
| i=1   | -   | ✅  | F   | F   | F   |
| i=2   | -   | -   | ✅  | F   | F   |
| i=3   | -   | -   | -   | ✅  | F   |
| i=4   | -   | -   | -   | -   | ✅  |

---

#### Phase 2: Length 3 Substrings (`strLen = 3`)

| i | j=i+2 | Substring | s[i]===s[j]? | dp[i+1][j-1]? | Result | longestPalindromeSubstring |
|---|-------|-----------|-------------|---------------|--------|----------------------------|
| 0 | 2 | `"bab"` | 'b'==='b'? ✅ | dp[1][1]=✅ | dp[0][2] = ✅ | **[0, 2] → `"bab"`** |
| 1 | 3 | `"aba"` | 'a'==='a'? ✅ | dp[2][2]=✅ | dp[1][3] = ✅ | **[1, 3] → `"aba"`** |
| 2 | 4 | `"bad"` | 'b'==='d'? ❌ | — | Skip | [1, 3] → `"aba"` |

> Two length-3 palindromes found: `"bab"` and `"aba"`. Since `strLen` is the same, the last one found (`"aba"`) is stored. Both are valid answers per the problem.

**DP table after length 3:**

|       | j=0 | j=1 | j=2 | j=3 | j=4 |
|-------|-----|-----|-----|-----|-----|
| i=0   | ✅  | F   | ✅  | F   | F   |
| i=1   | -   | ✅  | F   | ✅  | F   |
| i=2   | -   | -   | ✅  | F   | F   |
| i=3   | -   | -   | -   | ✅  | F   |
| i=4   | -   | -   | -   | -   | ✅  |

---

#### Phase 3: Length 4 Substrings (`strLen = 4`)

| i | j=i+3 | Substring | s[i]===s[j]? | dp[i+1][j-1]? | Result |
|---|-------|-----------|-------------|---------------|--------|
| 0 | 3 | `"baba"` | 'b'==='a'? ❌ | — | Skip |
| 1 | 4 | `"abad"` | 'a'==='d'? ❌ | — | Skip |

> No length-4 palindromes. Tracker stays `[1, 3]`.

---

#### Phase 4: Length 5 Substrings (`strLen = 5`)

| i | j=i+4 | Substring | s[i]===s[j]? | dp[i+1][j-1]? | Result |
|---|-------|-----------|-------------|---------------|--------|
| 0 | 4 | `"babad"` | 'b'==='d'? ❌ | — | Skip |

> No length-5 palindromes. Tracker stays `[1, 3]`.

**Final DP table:**

|       | j=0 | j=1 | j=2 | j=3 | j=4 |
|-------|-----|-----|-----|-----|-----|
| i=0   | ✅  | F   | ✅  | F   | F   |
| i=1   | -   | ✅  | F   | ✅  | F   |
| i=2   | -   | -   | ✅  | F   | F   |
| i=3   | -   | -   | -   | ✅  | F   |
| i=4   | -   | -   | -   | -   | ✅  |

**Return**: `s.substring(1, 4)` = **`"aba"`** ✅

> Note: `"bab"` is also a valid answer. Our algorithm returns `"aba"` because when two palindromes have the same length, the one found later (higher `i`) overwrites the earlier one. Both answers are accepted by LeetCode.

**All palindromic substrings in `"babad"`:**
| Length | Palindromes | Longest? |
|--------|-------------|----------|
| 1 | `"b"`, `"a"`, `"b"`, `"a"`, `"d"` | ❌ |
| 3 | `"bab"`, `"aba"` | ✅ **longest (tie)** |

---

### Complexity Analysis

| | Time Complexity | Space Complexity | Notes |
|---|----------------|-----------------|-------|
| Optimized Solution (2D DP) | **O(n²)** | **O(n²)** | Two nested loops iterate over all (i, j) pairs. The n×n DP table stores boolean values. |

- **Time**: The base case loop runs O(n). The nested loop for lengths 3 to n runs O(n) × O(n) = O(n²). Total = O(n²).
- **Space**: The `dp` table is an n × n 2D array = O(n²).

---

### DP Pattern Used

This problem uses the **Interval / Range DP** pattern (Pattern 7 from our DP introduction):
- **State**: `dp[i][j]` = whether substring `s[i...j]` is a palindrome
- **Transition**: `dp[i][j] = (s[i] === s[j]) && dp[i+1][j-1]`
- **Iteration Order**: Process substrings by increasing length (length 1 → 2 → 3 → ... → n) to ensure `dp[i+1][j-1]` is already computed when we need it.
- **Answer Extraction**: Instead of counting (LC 647), we track `[startIndex, endIndex]` and update whenever a palindrome is found. Since lengths increase, the last update is always the longest.

> This is the same 2D DP table used in [LC 647. Palindromic Substrings](https://leetcode.com/problems/palindromic-substrings/description/) — just with a different tracking mechanism (longest tracker vs counter).
