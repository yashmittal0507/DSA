### LeetCode:28 [Find the Index of the First Occurrence in a String](https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/description/)

---

### Problem Statement

Given two strings `needle` and `haystack`, return the index of the first occurrence of `needle` in `haystack`, or `-1` if `needle` is not part of `haystack`.

**Constraints:**
- `1 <= haystack.length, needle.length <= 10^4`
- `haystack` and `needle` consist of only lowercase English characters.

**Examples:**

- **Example 1:** `haystack = "sadbutsad"`, `needle = "sad"` → Output: `0`
- **Example 2:** `haystack = "leetcode"`, `needle = "leeto"` → Output: `-1`

---

### Understanding the Problem

Imagine you are looking for a specific word (`needle`) inside a sentence or a longer word (`haystack`). You want to find exactly where that word starts. If the word is not there at all, you say it's not found (return `-1`). 
For example, if the `haystack` is "sadbutsad" and the `needle` is "sad", "sad" appears twice. The first time it appears is at the very beginning (index 0). 

---

### Building Intuition Using an Example

Let's say `haystack = "hello"` and `needle = "ll"`.

1. We look at the first two letters of "hello", which are "he". Does "he" equal "ll"? No.
2. We slide one position to the right. We look at the next two letters: "el". Does "el" equal "ll"? No.
3. We slide one position to the right again. The next two letters are "ll". Does "ll" equal "ll"? Yes!
4. We found the match starting at index 2 (the first 'l' in "hello"). We return 2.

This sliding window idea is the core of our approach.

---

## Brute Force Approach — Clean String Slicing

### Algorithm

The most straightforward way to solve this is to leverage the language's built-in string slicing capabilities.

1. We slide a window across the `haystack`.
2. For each starting position `i`, we simply **slice out** a substring of the exact length as the `needle`.
3. We then directly compare this extracted substring with the `needle` using `===`.
4. If they match, we return the starting index `i`.

**Why is this the brute force?**
While it's incredibly easy to read and practically fast, it forces the computer to create a brand new string in memory (`substring`) on every single loop iteration. This results in an $O(M)$ space complexity.

### Full Solution Code

```js
var strStr = function(haystack, needle) {
    if (needle === "") return 0;
    
    const limit = haystack.length - needle.length;
    
    for (let i = 0; i <= limit; i++) {
        const window = haystack.substring(i, i + needle.length);
        
        if (window === needle) {
            return i;
        }
    }
    
    return -1;
};
```

### Line-by-Line Code Explanation

```js
    const limit = haystack.length - needle.length;
```
- We calculate the stopping point for our loop to avoid checking impossible positions.
- **Beginner Explanation:** Imagine `haystack` is `"hello"` (length 5) and `needle` is `"ll"` (length 2). 
  - `5 - 2 = 3`. This means the *last possible starting position* for our needle is at index 3 (the `"lo"` at the end of `"hello"`).
  - If we try to start checking at index 4 (the final `"o"`), there is only 1 letter left in the haystack. A 2-letter needle can't possibly fit inside 1 letter!
  - So, `haystack.length - needle.length` simply gives us the very last index where the needle could physically fit without sticking out the end.

---

```js
    for (let i = 0; i <= limit; i++) {
```
- We start iterating from index `0` up to our calculated `limit`.
- **Why `<=` instead of `<`?** 
  - A common bug is writing `i < limit`. But consider the simplest case: `haystack = "a"`, `needle = "a"`. 
  - The limit is `1 - 1 = 0`. 
  - If you use `< 0`, the loop never runs! You must use `<= 0` so the loop checks that final, perfectly-sized window.

---

```js
        const window = haystack.substring(i, i + needle.length);
```
- `.substring(start, end)` creates a new string from the `haystack` starting at index `i` and ending right before `i + needle.length`.
- This perfectly extracts a chunk of the haystack that is exactly the same size as our needle.

---

```js
        if (window === needle) {
            return i;
        }
    }
```
- We directly compare the extracted `window` to the `needle`.
- If they are exactly the same, we found our match! Return the current starting index `i`.

---

```js
    return -1;
};
```
- If the loop finishes checking every possible window and never returned, the needle is not inside the haystack. Return `-1`.

---

### Dry Run — String Slicing

#### Example 2: `haystack = "leetcode"`, `needle = "leeto"`

`haystack.length = 8`, `needle.length = 5`. Loop `i` goes from `0` to `3`.

| `i` | `i + needle.length` | `window = haystack.substring(...)` | `window === needle?` | Action |
|---|---|---|---|---|
| `0` | `5` | `"leetc"` | No (`"leetc"` != `"leeto"`) | Continue |
| `1` | `6` | `"eetco"` | No | Continue |
| `2` | `7` | `"etcod"` | No | Continue |
| `3` | `8` | `"tcode"` | No | Continue |

Loop ends. **Returns -1** ✅

---

### Time and Space Complexity — Brute Force

**Time Complexity: O(n * m)**
- Creating a substring of length `m` takes `O(m)` time, and we do this up to `n` times, so it's `O(n * m)`.

**Space Complexity: O(m)**
- The `.substring()` method creates a **new string** of length `m` in memory on each iteration. This forces extra memory allocation during the check.

---

## Optimized Approach — Space-Optimized Character-by-Character Simulation

### Algorithm

Instead of slicing the string and creating new memory on every loop, we can heavily optimize our **Space Complexity** to $O(1)$ by manually checking characters one by one.

1. We slide a "window" of the size of the `needle` across the `haystack`.
2. For each starting position `i`, we use an inner loop pointer `j` to check **character by character**. Does `haystack[i+j]` match `needle[j]`?
3. If we find a mismatch, we break out of the inner loop immediately and slide the window to the next `i`.
4. This guarantees we use no extra memory while still maintaining the same sliding window logic!

### Full Solution Code

```js
var strStr = function(haystack, needle) {
    if (needle === "") return 0;
    
    const limit = haystack.length - needle.length;
    
    for (let i = 0; i <= limit; i++) {
        let match = true;
        
        for (let j = 0; j < needle.length; j++) {
            if (haystack[i + j] !== needle[j]) {
                match = false;
                break;
            }
        }
        
        if (match) {
            return i;
        }
    }
    
    return -1;
};
```

### Line-by-Line Code Explanation

```js
    for (let i = 0; i <= limit; i++) {
        let match = true;
```
- We loop through every valid starting position just like the brute force.
- A boolean flag `match` tracks if the current window matches completely. We assume true until proven false.

---

```js
        for (let j = 0; j < needle.length; j++) {
```
- The inner loop iterates over every character of the `needle`.

---

```js
            if (haystack[i + j] !== needle[j]) {
                match = false;
                break;
            }
        }
```
- `haystack[i + j]` accesses the exact character in the haystack.
- If it doesn't match `needle[j]`, we found a mismatch. We set `match = false` and immediately `break` out of the inner loop to save time!

---

```js
        if (match) {
            return i;
        }
    }
```
- If `match` is still `true` after the inner loop finishes, we checked all characters and found no mismatch. Return `i`.

---

### Dry Run — Optimized Character-by-Character

#### Example 3 (Deep Dive on `i + j`): `haystack = "ababc"`, `needle = "abc"`

Why do we use `haystack[i + j]`? 
- `i` represents the **start of our current window** in the haystack.
- `j` represents how far we have looked **inside** that window.
- So, `i + j` tells us exactly which overall position in the haystack we are currently comparing.

`haystack.length = 5`, `needle.length = 3`. Outer loop `i` goes from `0` to `2`.

| `i` (Window Start) | `j` (Offset) | `i + j` (Index in Haystack) | `haystack[i+j]` | `needle[j]` | Match? | Action |
|---|---|---|---|---|---|---|
| **`0`** | `0` | `0 + 0 = 0` | `'a'` | `'a'` | Yes | Continue checking this window |
| **`0`** | `1` | `0 + 1 = 1` | `'b'` | `'b'` | Yes | Continue checking this window |
| **`0`** | `2` | `0 + 2 = 2` | `'a'` | `'c'` | **No** | **Break** (Window failed, try next `i`) |
| **`1`** | `0` | `1 + 0 = 1` | `'b'` | `'a'` | **No** | **Break** (Window failed immediately) |
| **`2`** | `0` | `2 + 0 = 2` | `'a'` | `'a'` | Yes | Continue checking this window |
| **`2`** | `1` | `2 + 1 = 3` | `'b'` | `'b'` | Yes | Continue checking this window |
| **`2`** | `2` | `2 + 2 = 4` | `'c'` | `'c'` | Yes | **Full match found! Returns 2** ✅ |

---

### Time and Space Complexity — Optimized

**Time Complexity: O(n * m)**
- Where `n` is `haystack.length` and `m` is `needle.length`.
- In the worst case (e.g., `haystack = "aaaaaaab"`, `needle = "aab"`), we check almost all `m` characters for every `n` starting position.

**Space Complexity: O(1)**
- We completely eliminated the `.substring()` memory allocation. We only use pointers (`i` and `j`) and a boolean flag, which take constant extra space.

---

### Comparison: String Slicing vs Character-by-Character

| Aspect | String Slicing (Brute Force) | Character-by-Character (Optimized) |
|--------|----------------------------|-----------------------------|
| **Theoretical Time Complexity**| `O(n * m)` | `O(n * m)` |
| **Space Complexity** | **`O(m)`** (Allocates new strings) | **`O(1)`** (Pointers only) |
| **Readability** | Extremely clean and obvious | Nested loops |
| **Best For** | Quick development | Strict memory constraints |

> **Real-World Note:** If you are writing production code (not an interview), the absolute best solution is simply `return haystack.indexOf(needle);`. 

---

### 🧠 Pattern to Memorize

#### Pattern Name: **"Space-Optimized Sliding Window"**

#### When to Spot This Pattern
- You need to search for a pattern inside an array or string.
- You are currently using `.substring()` or `.slice()`, which allocates extra memory $O(M)$.
- The interviewer asks you to optimize memory usage to $O(1)$.

#### The Two-Step Template

**Step 1:** Calculate your outer loop limit.
```js
limit = totalLength - patternLength
```

**Step 2:** Use two pointers (`i` and `j`) instead of slicing.
```js
for (i from 0 to limit) {
    match = true
    for (j from 0 to patternLength) {
        if (haystack[i+j] != pattern[j]) {
            match = false
            break;
        }
    }
    if (match) return i
}
```
