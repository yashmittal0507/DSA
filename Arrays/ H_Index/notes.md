> ⚠️ **Needs Revision** — This problem is tricky and requires multiple revisions to fully grasp the counting sort optimization.

### [Leetcode 274. H-Index](https://leetcode.com/problems/h-index/description/)

---

### Problem Statement

Given an array of integers `citations` where `citations[i]` is the number of citations a researcher received for their `ith` paper, return the researcher's h-index.

According to the definition of h-index on Wikipedia: The h-index is defined as the maximum value of `h` such that the given researcher has published at least `h` papers that have each been cited at least `h` times.

**Constraints:**
- `n == citations.length`
- `1 <= n <= 5000`
- `0 <= citations[i] <= 1000`

---

### Understanding the Problem

Imagine you are a scientist and you have published several research papers. Each paper has a certain number of citations (how many times other scientists referenced your paper).

The **H-Index** is a metric to measure both the productivity and citation impact of your publications. To have an H-Index of `3`, you need to have at least `3` papers that each have `3` or more citations. 

The question asks for the **maximum** possible `h` for a given array of citations. The highest possible H-Index a person can have is the total number of papers they published (you can't have an H-Index of 5 if you only published 4 papers!).

---

### Building Intuition Using an Example

Let's take `citations = [3, 0, 6, 1, 5]`.
The researcher has published 5 papers (so max possible H-Index is 5).

Let's check possible values of `h` from highest to lowest:

- **Can h = 5?** Do we have 5 papers with >= 5 citations?
  The papers with >= 5 citations are: `6` and `5` (only 2 papers). We need 5. So, no.

- **Can h = 4?** Do we have 4 papers with >= 4 citations?
  The papers with >= 4 citations are: `6` and `5` (only 2 papers). We need 4. So, no.

- **Can h = 3?** Do we have 3 papers with >= 3 citations?
  The papers with >= 3 citations are: `3`, `6`, and `5` (exactly 3 papers). We need 3. So, **yes!**

Since we checked from highest to lowest, `3` is our maximum valid H-Index.

**Brute Force Idea:** The highest possible H-Index is `n` (the number of papers). We can just check every possible `h` starting from `n` down to `0`. For each `h`, we loop through the array to see how many papers have `>= h` citations. If the count is `>= h`, we found our answer! We can write this elegantly using recursion.

**Optimized Idea:** Instead of repeatedly scanning the array for every possible `h` (which does a lot of redundant work), what if we count how many papers have exactly 0, 1, 2, ... up to `n` citations? 
Any paper with more than `n` citations can just be counted as having `n` citations, because an H-Index can never exceed `n`.
Once we have these counts, we can simply keep a running total of papers starting from `n` down to `0`. The first time our running total of papers becomes `>= h`, we have found our H-Index!

---

### Brute Force Approach — Recursive Evaluation

#### Algorithm Steps

1. The maximum possible H-Index is `n` (the length of the array).
2. Define a recursive function `checkH(h)` that checks if a given `h` is a valid H-Index.
3. **Base case:** If `h === 0`, return `0` (an H-Index of 0 is always valid).
4. Iterate through the `citations` array and count how many papers have citations `>= h`.
5. If the `count` is `>= h`, it means `h` is valid. Since we are checking from top to bottom, this is our maximum H-Index, so return `h`.
6. If the `count` is `< h`, it means `h` is invalid, so make a recursive call for `checkH(h - 1)`.
7. Call `checkH(n)` to start the process.

#### Code

```js
var hIndex = function(citations) {
    const n = citations.length;
    
    function checkH(h) {
        // Base case: h = 0 is always valid
        if (h === 0) return 0;
        
        let count = 0;
        for (let i = 0; i < n; i++) {
            if (citations[i] >= h) {
                count++;
            }
        }
        
        // If we have at least h papers with >= h citations
        if (count >= h) {
            return h;
        }
        
        // Otherwise, try the next smaller h
        return checkH(h - 1);
    }
    
    return checkH(n);
};
```

#### Line-by-Line Code Explanation

```js
var hIndex = function(citations) {
```
- Define the main function taking the array `citations`.

```js
    const n = citations.length;
```
- Store the number of papers `n`. This is the maximum possible H-Index.

```js
    function checkH(h) {
```
- Define our recursive function to check if `h` is valid.

```js
        if (h === 0) return 0;
```
- **Base case:** If we check down to 0, an H-Index of 0 is always possible. Return 0.

```js
        let count = 0;
```
- Initialize a counter to see how many papers meet the `h` requirement.

```js
        for (let i = 0; i < n; i++) {
```
- Loop through every paper in the `citations` array.

```js
            if (citations[i] >= h) {
                count++;
            }
        }
```
- If this paper has at least `h` citations, increment our counter.

```js
        if (count >= h) {
            return h;
        }
```
- After checking all papers, if we found at least `h` papers that meet the condition, this `h` is our H-Index! Return it.

```js
        return checkH(h - 1);
    }
```
- If we didn't find enough papers, this `h` is invalid. Recursively check `h - 1`.

```js
    return checkH(n);
};
```
- Start the whole process by checking the maximum possible H-Index, which is `n`.

---

#### Dry Run — Brute Force

##### Example 1: `citations = [3, 0, 6, 1, 5]`
`n = 5`

| Call | `h` | Loop through array `[3, 0, 6, 1, 5]` | `count` | `count >= h`? | Result | Reasoning |
|---|---|---|---|---|---|---|
| `checkH(5)` | 5 | Papers >= 5: `6`, `5` | 2 | 2 >= 5? **False** | Calls `checkH(4)` | Need 5 papers, only have 2. |
| `checkH(4)` | 4 | Papers >= 4: `6`, `5` | 2 | 2 >= 4? **False** | Calls `checkH(3)` | Need 4 papers, only have 2. |
| `checkH(3)` | 3 | Papers >= 3: `3`, `6`, `5` | 3 | 3 >= 3? **True** | Returns `3` | We have 3 papers with >= 3 citations. |

**Result:** `3`

##### Example 2: `citations = [1, 3, 1]`
`n = 3`

| Call | `h` | Loop through array `[1, 3, 1]` | `count` | `count >= h`? | Result | Reasoning |
|---|---|---|---|---|---|---|
| `checkH(3)` | 3 | Papers >= 3: `3` | 1 | 1 >= 3? **False** | Calls `checkH(2)` | Need 3 papers, only have 1. |
| `checkH(2)` | 2 | Papers >= 2: `3` | 1 | 1 >= 2? **False** | Calls `checkH(1)` | Need 2 papers, only have 1. |
| `checkH(1)` | 1 | Papers >= 1: `1`, `3`, `1` | 3 | 3 >= 1? **True** | Returns `1` | We have at least 1 paper with >= 1 citations. |

**Result:** `1`

#### Time and Space Complexity — Brute Force

| | Complexity | Reasoning |
|---|---|---|
| **Time** | **O(N²)** | In the worst case, we check `h` from `N` down to `0`. For each `h`, we loop through the entire array of size `N`. Thus `N * N = O(N²)`. |
| **Space** | **O(N)** | The recursive call stack can go `N` levels deep before returning. |

---

### Optimized Approach — Counting Sort (Recursive Version)

#### Understanding `paperCounts` — The Key Idea

Imagine you have **5 students** who scored marks on a test:

```
Students:   A    B    C    D    E
Scores:     3    0    6    1    5
```

Now you want to know: **"How many students scored 3 or more?"**

**❌ The Slow Way (Brute Force):** Go to each student one by one and ask "Did you score 3 or more?"
- A (3) → Yes ✅, B (0) → No ❌, C (6) → Yes ✅, D (1) → No ❌, E (5) → Yes ✅
- Answer: 3 students. But you had to ask **all 5 students**.
- If you now want "How many scored 4 or more?", you have to **ask all 5 again**. That's a lot of repeated work!

**✅ The Smart Way (`paperCounts`):** Sort students into groups **once**:

```
Score 0 → 1 student  (B)
Score 1 → 1 student  (D)
Score 2 → 0 students
Score 3 → 1 student  (A)
Score 4 → 0 students
Score 5 → 2 students (C and E)   ← papers with 5 OR MORE go here
```

This is what `paperCounts` looks like: **`[1, 1, 0, 1, 0, 2]`**. Each slot answers: *"How many students got exactly this score?"*

Now finding the H-Index is just simple addition from right to left:

- **h = 5:** 2 students scored ≥ 5. Is `2 >= 5`? No.
- **h = 4:** 2 + 0 = 2 students scored ≥ 4. Is `2 >= 4`? No.
- **h = 3:** 2 + 0 + 1 = **3** students scored ≥ 3. Is `3 >= 3`? **Yes!** → H-Index = **3**

You never went back to the original list. You just walked through your pre-made groups. **`paperCounts` is basically a cheat sheet** — instead of counting from the raw data every time, you build the cheat sheet once and read answers off it.

#### Algorithm Steps

1. Create a `paperCounts` array of size `n + 1` initialized to `0`. This array will store how many papers have exactly `c` citations.
2. Iterate through the `citations` array. If a paper has `>= n` citations, increment `paperCounts[n]`. Otherwise, increment `paperCounts[citations[i]]`. (We cap it at `n` because H-Index can't exceed `n`).
3. Now, we use a recursive function `findH(h, totalPapers)` to find the H-Index from top to bottom.
4. **Base Case:** If `h < 0`, return 0.
5. In the recursive step, add `paperCounts[h]` to `totalPapers`. This gives us the total number of papers with `>= h` citations.
6. If `currentTotal >= h`, then `h` is our maximum H-Index. Return `h`.
7. Otherwise, recursively call `findH(h - 1, currentTotal)`.
8. Start the process with `findH(n, 0)`.

#### Code

```js
var hIndex = function(citations) {
    const n = citations.length;
    const paperCounts = new Array(n + 1).fill(0);
    
    // Count papers for each citation number
    for (let c of citations) {
        if (c >= n) {
            paperCounts[n]++;
        } else {
            paperCounts[c]++;
        }
    }
    
    // Recursive function to calculate running sum from top to bottom
    function findH(h, totalPapers) {
        if (h < 0) return 0;
        
        const currentTotal = totalPapers + paperCounts[h];
        
        // If we have enough papers, we found the H-Index!
        if (currentTotal >= h) {
            return h;
        }
        
        // Otherwise, move to the next smaller h
        return findH(h - 1, currentTotal);
    }
    
    return findH(n, 0);
};
```

#### Line-by-Line Code Explanation

```js
var hIndex = function(citations) {
```
- Define the main function taking the array `citations`.

```js
    const n = citations.length;
    const paperCounts = new Array(n + 1).fill(0);
```
- Store the total number of papers `n`. We create an array `paperCounts` of size `n + 1` to act as "buckets". Bucket `i` will hold the number of papers with exactly `i` citations. Bucket `n` will hold papers with `n` or more citations.

```js
    for (let c of citations) {
```
- Loop through each citation count `c` in the input array.

```js
        if (c >= n) {
            paperCounts[n]++;
        } else {
            paperCounts[c]++;
        }
    }
```
- If a paper has `n` or more citations, we just put it in the last bucket `paperCounts[n]` (since an H-Index can't be more than `n`). Otherwise, we put it in the bucket matching its exact citation count `paperCounts[c]`.

```js
    function findH(h, totalPapers) {
```
- Define our recursive function to find the H-Index, keeping track of the `totalPapers` we have accumulated so far.

```js
        if (h < 0) return 0;
```
- **Base case:** If we checked all the way past 0 without returning, the H-Index is 0.

```js
        const currentTotal = totalPapers + paperCounts[h];
```
- Add the number of papers in the current bucket `h` to our running total. Now `currentTotal` represents all papers with `>= h` citations.

```js
        if (currentTotal >= h) {
            return h;
        }
```
- If our running total is at least `h`, then we've satisfied the H-Index condition! Because we are checking from `n` downwards, this is guaranteed to be the maximum possible H-Index.

```js
        return findH(h - 1, currentTotal);
    }
```
- If not, check `h - 1` and pass along our new running total.

```js
    return findH(n, 0);
};
```
- Start the recursion at `h = n`, with 0 papers accumulated so far.

---

#### Dry Run — Optimized (Counting Sort)

##### Example 1: `citations = [3, 0, 6, 1, 5]`
`n = 5`

**1. Building the `paperCounts` array:**
- `paperCounts` initialized to `[0, 0, 0, 0, 0, 0]` (size 6)
- `c = 3`: `paperCounts` becomes `[0, 0, 0, 1, 0, 0]`
- `c = 0`: `paperCounts` becomes `[1, 0, 0, 1, 0, 0]`
- `c = 6`: (`6 >= 5`, so bucket 5) `paperCounts` becomes `[1, 0, 0, 1, 0, 1]`
- `c = 1`: `paperCounts` becomes `[1, 1, 0, 1, 0, 1]`
- `c = 5`: (`5 >= 5`, so bucket 5) `paperCounts` becomes `[1, 1, 0, 1, 0, 2]`

Final `paperCounts`: `[1, 1, 0, 1, 0, 2]` (Index represents citations, value represents count of papers).

**2. Recursion to find H-Index:**

| Call | `h` | `totalPapers` | `paperCounts[h]` | `currentTotal` | `currentTotal >= h`? | Result | Reasoning |
|---|---|---|---|---|---|---|---|
| `findH(5, 0)` | 5 | 0 | 2 | 0 + 2 = **2** | 2 >= 5? **False** | Calls `findH(4, 2)` | We only have 2 papers with >= 5 citations. |
| `findH(4, 2)` | 4 | 2 | 0 | 2 + 0 = **2** | 2 >= 4? **False** | Calls `findH(3, 2)` | We only have 2 papers with >= 4 citations. |
| `findH(3, 2)` | 3 | 2 | 1 | 2 + 1 = **3** | 3 >= 3? **True** | Returns `3` | We accumulated 3 papers with >= 3 citations! |

**Result:** `3`

##### Example 2: `citations = [1, 3, 1]`
`n = 3`

**1. Building the `paperCounts` array:**
- `paperCounts` initialized to `[0, 0, 0, 0]` (size 4)
- `c = 1`: `paperCounts` becomes `[0, 1, 0, 0]`
- `c = 3`: `paperCounts` becomes `[0, 1, 0, 1]`
- `c = 1`: `paperCounts` becomes `[0, 2, 0, 1]`

Final `paperCounts`: `[0, 2, 0, 1]`

**2. Recursion to find H-Index:**

| Call | `h` | `totalPapers` | `paperCounts[h]` | `currentTotal` | `currentTotal >= h`? | Result | Reasoning |
|---|---|---|---|---|---|---|---|
| `findH(3, 0)` | 3 | 0 | 1 | 0 + 1 = **1** | 1 >= 3? **False** | Calls `findH(2, 1)` | |
| `findH(2, 1)` | 2 | 1 | 0 | 1 + 0 = **1** | 1 >= 2? **False** | Calls `findH(1, 1)` | |
| `findH(1, 1)` | 1 | 1 | 2 | 1 + 2 = **3** | 3 >= 1? **True** | Returns `1` | |

**Result:** `1`

#### Time and Space Complexity — Optimized

| | Complexity | Reasoning |
|---|---|---|
| **Time** | **O(N)** | We iterate through the `citations` array once (`O(N)`). Then we do a recursive check from `n` down to `0` (`O(N)`). Total time is strictly linear `O(N)`. |
| **Space** | **O(N)** | We create the `paperCounts` array of size `N + 1`, and our recursion stack goes at most `N` levels deep. Total space is `O(N)`. |

---

### Comparison: Brute Force vs Optimized

| | Brute Force | Optimized (Counting Sort) |
|---|---|---|
| **Time** | O(N²) | **O(N)** ✅ |
| **Space** | O(N) | O(N) |
| **Approach** | Recursively check each `h` by scanning the whole array every time. | Pre-count the citations in buckets, then do one pass to keep a running total. |
| **Efficiency** | Does redundant work checking array multiple times. | Very efficient, avoids sorting the array `O(N log N)` to achieve true `O(N)` time. |
