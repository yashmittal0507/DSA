### LeetCode:125 [Valid Palindrome](https://leetcode.com/problems/valid-palindrome/description/)

---

### Problem Statement

A phrase is a **palindrome** if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward. Alphanumeric characters include letters and numbers.

Given a string `s`, return `true` if it is a palindrome, or `false` otherwise.

**Constraints:**
- `1 <= s.length <= 2 * 10^5`
- `s` consists only of printable ASCII characters.

**Examples:**

- **Example 1:** `s = "A man, a plan, a canal: Panama"` → Output: `true` (after cleaning: `"amanaplanacanalpanama"` is a palindrome)
- **Example 2:** `s = "race a car"` → Output: `false` (after cleaning: `"raceacar"` is NOT a palindrome)
- **Example 3:** `s = " "` → Output: `true` (after cleaning: `""` — an empty string is a palindrome)

---

### Understanding the Problem

Imagine someone gives you a sentence with spaces, punctuation, and mixed-case letters. Your job is to **ignore all the junk** (spaces, commas, colons, etc.) and only look at the **letters and numbers**. Then you ask: "Does this read the same forward and backward?"

For example, `"A man, a plan, a canal: Panama"`:
- Strip out everything that isn't a letter or number → `"AmsnasplanacanalPanama"`
- Convert to lowercase → `"amanaplanacanalpanama"`
- Read it backward → `"amanaplanacanalpanama"`
- Same? **Yes!** It's a palindrome.

---

### Building Intuition Using an Example

Let's use `s = "race a car"`:

1. First, we identify which characters are alphanumeric: `r`, `a`, `c`, `e`, `a`, `c`, `a`, `r`.
2. Convert them all to lowercase (they already are): `"raceacar"`.
3. Now, is `"raceacar"` the same backward? Backward is `"racaecar"`.
4. Comparing: `"raceacar"` vs `"racaecar"` — at position 3, we have `e` vs `a`. **Not the same!**
5. So it's **not** a palindrome.

**Key insight:** We're comparing the first character with the last, the second with the second-last, and so on. If any pair mismatches, it's not a palindrome. This naturally leads to a **two-pointer** technique — but first, let's see a simpler brute force approach.

---

## Brute Force Approach — Clean & Reverse

### Algorithm

The most straightforward way:

1. Iterate through the string and **filter out** only alphanumeric characters, converting each to lowercase. Build a new "cleaned" string.
2. **Reverse** the cleaned string.
3. Compare the cleaned string with its reversed version. If they are equal, it's a palindrome.

**Why is this the brute force?**
It works perfectly, but it creates **two extra strings** in memory (the cleaned string and its reverse), giving us `O(n)` extra space. We can do better.

### Full Solution Code

```js
var isPalindrome = function(s) {
    let cleaned = "";

    for (let i = 0; i < s.length; i++) {
        const char = s[i].toLowerCase();
        if ((char >= 'a' && char <= 'z') || (char >= '0' && char <= '9')) {
            cleaned += char;
        }
    }

    const reversed = cleaned.split("").reverse().join("");

    return cleaned === reversed;
};
```

### Line-by-Line Code Explanation

```js
    let cleaned = "";
```
- We initialize an empty string that will hold only the valid (alphanumeric, lowercase) characters.

---

```js
    for (let i = 0; i < s.length; i++) {
```
- We loop through every character in the original string `s`.

---

```js
        const char = s[i].toLowerCase();
```
- We take the current character and convert it to lowercase. This way, `'A'` and `'a'` are treated the same.

---

```js
        if ((char >= 'a' && char <= 'z') || (char >= '0' && char <= '9')) {
            cleaned += char;
        }
```
- We check if the character is a letter (`a`–`z`) or a digit (`0`–`9`).
- If yes, we append it to our `cleaned` string. If not (spaces, commas, colons, etc.), we skip it.

---

```js
    const reversed = cleaned.split("").reverse().join("");
```
- `split("")` breaks the cleaned string into an array of individual characters.
- `.reverse()` reverses that array in place.
- `.join("")` joins the reversed array back into a string.
- Now `reversed` holds the cleaned string read backward.

---

```js
    return cleaned === reversed;
```
- We directly compare. If the cleaned string is the same forward and backward, it's a palindrome → return `true`. Otherwise → `false`.

---

### Dry Run — Brute Force

#### Example 1: `s = "A man, a plan, a canal: Panama"`

**Step 1: Build the cleaned string**

| `i` | `s[i]` | `s[i].toLowerCase()` | Is alphanumeric? | `cleaned` |
|---|---|---|---|---|
| 0 | `'A'` | `'a'` | Yes | `"a"` |
| 1 | `' '` | `' '` | No | `"a"` |
| 2 | `'m'` | `'m'` | Yes | `"am"` |
| 3 | `'a'` | `'a'` | Yes | `"ama"` |
| 4 | `'n'` | `'n'` | Yes | `"aman"` |
| 5 | `','` | `','` | No | `"aman"` |
| 6 | `' '` | `' '` | No | `"aman"` |
| 7 | `'a'` | `'a'` | Yes | `"amana"` |
| 8 | `' '` | `' '` | No | `"amana"` |
| 9 | `'p'` | `'p'` | Yes | `"amanap"` |
| 10 | `'l'` | `'l'` | Yes | `"amanapl"` |
| 11 | `'a'` | `'a'` | Yes | `"amanapla"` |
| 12 | `'n'` | `'n'` | Yes | `"amanaplan"` |
| 13 | `','` | `','` | No | `"amanaplan"` |
| 14 | `' '` | `' '` | No | `"amanaplan"` |
| 15 | `'a'` | `'a'` | Yes | `"amanaplana"` |
| 16 | `' '` | `' '` | No | `"amanaplana"` |
| 17 | `'c'` | `'c'` | Yes | `"amanaplanac"` |
| 18 | `'a'` | `'a'` | Yes | `"amanaplanaca"` |
| 19 | `'n'` | `'n'` | Yes | `"amanaplanacn"` — wait, let's be careful.

Let me re-read: `"A man, a plan, a canal: Panama"`.

Characters: `A`, ` `, `m`, `a`, `n`, `,`, ` `, `a`, ` `, `p`, `l`, `a`, `n`, `,`, ` `, `a`, ` `, `c`, `a`, `n`, `a`, `l`, `:`, ` `, `P`, `a`, `n`, `a`, `m`, `a`

Cleaned (lowercase, alphanumeric only): `a`, `m`, `a`, `n`, `a`, `p`, `l`, `a`, `n`, `a`, `c`, `a`, `n`, `a`, `l`, `p`, `a`, `n`, `a`, `m`, `a`

→ `cleaned = "amanaplanacanalpanama"` (21 characters)

**Step 2: Reverse it**

`reversed = "amanaplanacanalpanama"`

**Step 3: Compare**

`"amanaplanacanalpanama" === "amanaplanacanalpanama"` → `true` ✅

---

#### Example 2: `s = "race a car"`

Characters: `r`, `a`, `c`, `e`, ` `, `a`, ` `, `c`, `a`, `r`

Cleaned: `r`, `a`, `c`, `e`, `a`, `c`, `a`, `r` → `cleaned = "raceacar"`

Reversed: `"racaecar"`

Compare: `"raceacar" === "racaecar"` → `false` ✅

---

#### Example 3: `s = " "`

No alphanumeric characters → `cleaned = ""`

Reversed: `""`

Compare: `"" === ""` → `true` ✅

---

### Time and Space Complexity — Brute Force

**Time Complexity: O(n)**
- We iterate through the string once to build `cleaned` → `O(n)`.
- `.split("").reverse().join("")` iterates through the cleaned string → `O(n)`.
- The final comparison `===` is `O(n)`.
- Total: `O(n) + O(n) + O(n)` = **O(n)**.

**Space Complexity: O(n)**
- `cleaned` stores up to `n` characters → `O(n)`.
- `reversed` stores another copy → `O(n)`.
- The `.split("")` array also takes `O(n)`.
- Total extra space: **O(n)**.

---

## Optimized Approach — Two Pointers (In-Place)

### Algorithm

Instead of building a new cleaned string and reversing it, we can check the palindrome **directly on the original string** using two pointers:

1. Place a `left` pointer at the start (index `0`) and a `right` pointer at the end (index `s.length - 1`).
2. On each iteration, check if `s[left]` is non-alphanumeric — if so, skip it by incrementing `left` and `continue`.
3. Check if `s[right]` is non-alphanumeric — if so, skip it by decrementing `right` and `continue`.
4. Now both pointers are on valid characters. Compare `s[left]` (lowercased) with `s[right]` (lowercased).
   - If they don't match → not a palindrome, return `false`.
   - If they match → move `left` forward and `right` backward, continue.
5. If the pointers cross without finding a mismatch → it's a palindrome, return `true`.

**Why is this better?**
We never create any extra strings. We work directly on the input, using only two pointer variables. Space drops from `O(n)` to `O(1)`.

### Full Solution Code

```js
var isPalindrome = function(s) {
    let left = 0;
    let right = s.length - 1;

    while (left < right) {
        if (!isAlphanumeric(s[left])) {
            left++;
            continue;
        }
        if (!isAlphanumeric(s[right])) {
            right--;
            continue;
        }

        if (s[left].toLowerCase() !== s[right].toLowerCase()) {
            return false;
        }

        left++;
        right--;
    }

    return true;
};

function isAlphanumeric(char) {
    const c = char.toLowerCase();
    return (c >= 'a' && c <= 'z') || (c >= '0' && c <= '9');
}
```

### Line-by-Line Code Explanation

```js
    let left = 0;
    let right = s.length - 1;
```
- We set up two pointers. `left` starts at the very beginning of the string. `right` starts at the very end.
- **Think of it like two people reading a book** — one from the front, one from the back — and they check if they're reading the same letters.

---

```js
    while (left < right) {
```
- We keep going as long as the left pointer hasn't crossed the right pointer.
- Once they meet or cross, we've checked all necessary pairs.

---

```js
        if (!isAlphanumeric(s[left])) {
            left++;
            continue;
        }
```
- **Skip junk on the left side.** If `s[left]` is a space, comma, colon, or any non-alphanumeric character, move `left` forward and `continue` back to the top of the loop.
- `continue` means: "Don't do anything else this iteration — just go check the next character."
- This way we skip one invalid character at a time until `left` lands on a valid one.

---

```js
        if (!isAlphanumeric(s[right])) {
            right--;
            continue;
        }
```
- **Skip junk on the right side.** Same logic, but moving `right` backward.
- Again, `continue` restarts the loop — so the left-side check runs again too, which is fine. It just means we handle one skip per iteration.

---

```js
        if (s[left].toLowerCase() !== s[right].toLowerCase()) {
            return false;
        }
```
- If we reach this line, both `left` and `right` point to valid alphanumeric characters (because both `if` checks above were `false`).
- We compare them (case-insensitive). If they don't match → immediately return `false`.

---

```js
        left++;
        right--;
```
- The characters matched! Move both pointers inward to check the next pair.

---

```js
    return true;
```
- If we exited the loop without ever returning `false`, every pair matched. It's a palindrome!

---

```js
function isAlphanumeric(char) {
    const c = char.toLowerCase();
    return (c >= 'a' && c <= 'z') || (c >= '0' && c <= '9');
}
```
- A small helper function that checks if a character is a letter or digit.
- We convert to lowercase first, then check if it falls in the range `a`–`z` or `0`–`9`.

---

### Dry Run — Optimized Two Pointers

#### Example 1: `s = "A man, a plan, a canal: Panama"`

Indices:
```
 0  1  2  3  4  5  6  7  8  9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29
 A     m  a  n  ,     a     p  l  a  n  ,     a     c  a  n  a  l  :     P  a  n  a  m  a
```

Each iteration of the loop does **one thing**: either skip a junk char, or compare a valid pair. Here's every iteration:

`s = "A man, a plan, a canal: Panama"` — length 30.

Index: `0:A, 1:' ', 2:m, 3:a, 4:n, 5:',', 6:' ', 7:a, 8:' ', 9:p, 10:l, 11:a, 12:n, 13:',', 14:' ', 15:a, 16:' ', 17:c, 18:a, 19:n, 20:a, 21:l, 22:':', 23:' ', 24:P, 25:a, 26:n, 27:a, 28:m, 29:a`

| Iteration | `left` | `right` | `s[left]` | `s[right]` | What happens? | Result |
|---|---|---|---|---|---|---|
| 1 | 0 | 29 | `'A'` ✅ | `'a'` ✅ | Both valid → compare `'a'` vs `'a'` → match | left=1, right=28 |
| 2 | 1 | 28 | `' '` ❌ | — | Left is junk → `left++`, `continue` | left=2 |
| 3 | 2 | 28 | `'m'` ✅ | `'m'` ✅ | Both valid → compare `'m'` vs `'m'` → match | left=3, right=27 |
| 4 | 3 | 27 | `'a'` ✅ | `'a'` ✅ | Both valid → match | left=4, right=26 |
| 5 | 4 | 26 | `'n'` ✅ | `'n'` ✅ | Both valid → match | left=5, right=25 |
| 6 | 5 | 25 | `','` ❌ | — | Left is junk → `left++`, `continue` | left=6 |
| 7 | 6 | 25 | `' '` ❌ | — | Left is junk → `left++`, `continue` | left=7 |
| 8 | 7 | 25 | `'a'` ✅ | `'a'` ✅ | Both valid → match | left=8, right=24 |
| 9 | 8 | 24 | `' '` ❌ | — | Left is junk → `left++`, `continue` | left=9 |
| 10 | 9 | 24 | `'p'` ✅ | `'P'` ✅ | Both valid → compare `'p'` vs `'p'` → match | left=10, right=23 |
| 11 | 10 | 23 | `'l'` ✅ | `' '` ❌ | Right is junk → `right--`, `continue` | right=22 |
| 12 | 10 | 22 | `'l'` ✅ | `':'` ❌ | Right is junk → `right--`, `continue` | right=21 |
| 13 | 10 | 21 | `'l'` ✅ | `'l'` ✅ | Both valid → match | left=11, right=20 |
| 14 | 11 | 20 | `'a'` ✅ | `'a'` ✅ | Both valid → match | left=12, right=19 |
| 15 | 12 | 19 | `'n'` ✅ | `'n'` ✅ | Both valid → match | left=13, right=18 |
| 16 | 13 | 18 | `','` ❌ | — | Left is junk → `left++`, `continue` | left=14 |
| 17 | 14 | 18 | `' '` ❌ | — | Left is junk → `left++`, `continue` | left=15 |
| 18 | 15 | 18 | `'a'` ✅ | `'a'` ✅ | Both valid → match | left=16, right=17 |
| 19 | 16 | 17 | `' '` ❌ | — | Left is junk → `left++`, `continue` | left=17 |

`left (17) >= right (17)` → loop ends. **Returns `true`** ✅

---

#### Example 2: `s = "race a car"`

Index: `0:r, 1:a, 2:c, 3:e, 4:' ', 5:a, 6:' ', 7:c, 8:a, 9:r`

| Iteration | `left` | `right` | `s[left]` | `s[right]` | What happens? | Result |
|---|---|---|---|---|---|---|
| 1 | 0 | 9 | `'r'` ✅ | `'r'` ✅ | Both valid → compare → match | left=1, right=8 |
| 2 | 1 | 8 | `'a'` ✅ | `'a'` ✅ | Both valid → match | left=2, right=7 |
| 3 | 2 | 7 | `'c'` ✅ | `'c'` ✅ | Both valid → match | left=3, right=6 |
| 4 | 3 | 6 | `'e'` ✅ | `' '` ❌ | Right is junk → `right--`, `continue` | right=5 |
| 5 | 3 | 5 | `'e'` ✅ | `'a'` ✅ | Both valid → compare `'e'` vs `'a'` → **mismatch!** | **Return `false`** |

**Returns `false`** ✅

---

#### Example 3: `s = " "`

Index: `0:' '`

- `left = 0`, `right = 0`. 
- `left < right`? → `0 < 0`? → **No**. Loop never runs.

**Returns `true`** ✅

---

### Time and Space Complexity — Optimized

**Time Complexity: O(n)**
- Each pointer (`left` and `right`) moves at most `n` steps total across the entire execution.
- Every character is visited at most once.
- Total: **O(n)**.

**Space Complexity: O(1)**
- We only use two pointer variables (`left`, `right`) and no extra strings or arrays.
- The `isAlphanumeric` helper uses constant space.
- Total extra space: **O(1)**.

---

### Comparison: Brute Force vs Optimized

| Aspect | Clean & Reverse (Brute Force) | Two Pointers (Optimized) |
|--------|-------------------------------|--------------------------|
| **Time Complexity** | `O(n)` | `O(n)` |
| **Space Complexity** | **`O(n)`** (extra strings) | **`O(1)`** (pointers only) |
| **Readability** | Very clean and obvious | Slightly more logic |
| **Extra Memory** | `cleaned` + `reversed` strings | None |
| **Best For** | Quick understanding / prototyping | Interviews / memory-constrained |

> **Interview Tip:** Interviewers almost always expect the two-pointer approach for palindrome problems. Start by explaining the brute force, then optimize — this shows strong problem-solving skills.

---

### 🧠 Pattern to Memorize

#### Pattern Name: **"Two-Pointer Palindrome Check"**

#### When to Spot This Pattern
- You need to check if something reads the same forward and backward.
- The input contains "noise" (non-alphanumeric chars) you need to skip.
- You want to avoid creating extra strings for `O(1)` space.

#### The Template

```js
left = 0, right = length - 1

while (left < right) {
    if (!isValid(s[left]))  { left++;  continue }
    if (!isValid(s[right])) { right--; continue }
    
    if (normalize(s[left]) !== normalize(s[right])) return false
    
    left++
    right--
}
return true
```

This same pattern applies to many problems:
- **Valid Palindrome II** (can delete at most one character)
- **Palindrome Linked List** (use slow/fast to find the middle)
- **Two Sum II** (sorted array, two pointers moving inward)
