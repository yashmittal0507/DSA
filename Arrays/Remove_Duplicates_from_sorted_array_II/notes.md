### [Leetcode 80. Remove Duplicates from Sorted Array II](https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/description/)

---

### Problem Statement

Given an integer array `nums` sorted in **non-decreasing order**, remove some duplicates **in-place** such that each unique element appears **at most twice**. The relative order of the elements should be kept the same.

Return `k` — the number of elements after modification. The first `k` elements of `nums` should hold the final result. It does not matter what you leave beyond `k`.

**Constraints:**
- `1 <= nums.length <= 3 * 10^4`
- `-10^4 <= nums[i] <= 10^4`
- `nums` is sorted in **non-decreasing** order.

---

### Understanding the Problem

Imagine you have a sorted list of numbers, and some numbers repeat many times. You're allowed to keep **at most 2 copies** of each number. You need to:
1. Modify the array **in-place** (no creating a new array).
2. Push the "valid" elements to the front.
3. Return how many valid elements there are.

For example, `[1,1,1,2,2,3]` → the number `1` appears 3 times but we can only keep 2. So the result is `[1,1,2,2,3,_]` and we return `k = 5`.

---

### Building Intuition Using an Example

Let's take `nums = [1, 1, 1, 2, 2, 3]` and walk through what we need to do:

```
Original:  [1, 1, 1, 2, 2, 3]
            ^  ^  ^
            OK OK Too many 1s! Skip this one.
                     ^  ^  ^
                     OK OK OK

Result:    [1, 1, 2, 2, 3, _]  → k = 5
```

The key insight is: **for each element, we need to check if it has already appeared twice.** If yes, skip it. If not, keep it.

**Brute force idea:** Use an extra array or a hashmap to count occurrences, then copy valid elements back. This uses extra space.

**Optimized idea:** Use a **two-pointer** technique. One pointer (`k`) tracks where to place the next valid element. For any element at position `i`, we compare it with the element at position `k - 2`. If they're different, this element is safe to include (it won't create a third duplicate at position `k`).

---

### Brute Force Approach

#### Algorithm Steps

1. Create a **frequency map** (object/hashmap) to count occurrences of each number.
2. Create a **write pointer** `k = 0` to track where to write next in the original array.
3. Iterate through the original array. For each element:
   - If its count in the frequency map is **> 0**, write it to `nums[k]`, increment `k`, and decrement the count.
   - But we cap the initial count at **2** so we never write more than 2 copies.
4. Return `k`.

> **Note:** Since the array is sorted, duplicates are adjacent. We first build the frequency map, then cap each count at 2, and finally overwrite the array from the front.

#### Code

```js
var removeDuplicates = function (nums) {
    const freq = {};

    // Step 1: Count frequency of each element
    for (const num of nums) {
        freq[num] = (freq[num] || 0) + 1;
    }

    // Step 2: Cap each frequency at 2
    for (const key in freq) {
        if (freq[key] > 2) {
            freq[key] = 2;
        }
    }

    // Step 3: Rebuild the array using capped frequencies
    let k = 0;
    for (const key in freq) {
        const count = freq[key];
        for (let i = 0; i < count; i++) {
            nums[k] = Number(key);
            k++;
        }
    }

    return k;
};
```

#### Line-by-Line Code Explanation

```js
var removeDuplicates = function (nums) {
```
- Define the function that takes a sorted array `nums`.

```js
    const freq = {};
```
- Create an empty object to store the frequency (count) of each number.

```js
    for (const num of nums) {
        freq[num] = (freq[num] || 0) + 1;
    }
```
- Loop through every number in `nums`. If `freq[num]` doesn't exist yet, default to `0`, then add `1`. This builds our frequency count.

```js
    for (const key in freq) {
        if (freq[key] > 2) {
            freq[key] = 2;
        }
    }
```
- Loop through each key in the frequency map. If any number appears more than 2 times, cap it at 2.

```js
    let k = 0;
```
- Initialize write pointer `k` at `0`. This tracks the next position to write to in `nums`.

```js
    for (const key in freq) {
        const count = freq[key];
        for (let i = 0; i < count; i++) {
            nums[k] = Number(key);
            k++;
        }
    }
```
- For each unique number, write it `count` times (at most 2) into `nums` starting at index `k`. We use `Number(key)` because object keys are strings.

```js
    return k;
```
- Return the total number of valid elements written.

---

#### Dry Run — Brute Force

##### Example 1: `nums = [1, 1, 1, 2, 2, 3]`

**Step 1 — Build frequency map:**

| Iteration | num | freq after |
|-----------|-----|-----------|
| 1 | 1 | `{1: 1}` |
| 2 | 1 | `{1: 2}` |
| 3 | 1 | `{1: 3}` |
| 4 | 2 | `{1: 3, 2: 1}` |
| 5 | 2 | `{1: 3, 2: 2}` |
| 6 | 3 | `{1: 3, 2: 2, 3: 1}` |

**Step 2 — Cap at 2:**

| key | freq before | freq after |
|-----|------------|-----------|
| 1 | 3 | **2** (capped) |
| 2 | 2 | 2 (unchanged) |
| 3 | 1 | 1 (unchanged) |

`freq = {1: 2, 2: 2, 3: 1}`

**Step 3 — Rebuild array:**

| key | count | Writes | nums after | k after |
|-----|-------|--------|-----------|---------|
| 1 | 2 | nums[0]=1, nums[1]=1 | `[1, 1, _, _, _, _]` | 2 |
| 2 | 2 | nums[2]=2, nums[3]=2 | `[1, 1, 2, 2, _, _]` | 4 |
| 3 | 1 | nums[4]=3 | `[1, 1, 2, 2, 3, _]` | 5 |

**Return `k = 5`** ✅ → `nums = [1, 1, 2, 2, 3, _]`

---

##### Example 2: `nums = [0, 0, 1, 1, 1, 1, 2, 3, 3]`

**Step 1 — Build frequency map:**

| num | freq after all iterations |
|-----|--------------------------|
| 0 | 2 |
| 1 | 4 |
| 2 | 1 |
| 3 | 2 |

`freq = {0: 2, 1: 4, 2: 1, 3: 2}`

**Step 2 — Cap at 2:**

| key | freq before | freq after |
|-----|------------|-----------|
| 0 | 2 | 2 |
| 1 | 4 | **2** (capped) |
| 2 | 1 | 1 |
| 3 | 2 | 2 |

`freq = {0: 2, 1: 2, 2: 1, 3: 2}`

**Step 3 — Rebuild array:**

| key | count | Writes | nums after | k after |
|-----|-------|--------|-----------|---------|
| 0 | 2 | nums[0]=0, nums[1]=0 | `[0, 0, _, _, _, _, _, _, _]` | 2 |
| 1 | 2 | nums[2]=1, nums[3]=1 | `[0, 0, 1, 1, _, _, _, _, _]` | 4 |
| 2 | 1 | nums[4]=2 | `[0, 0, 1, 1, 2, _, _, _, _]` | 5 |
| 3 | 2 | nums[5]=3, nums[6]=3 | `[0, 0, 1, 1, 2, 3, 3, _, _]` | 7 |

**Return `k = 7`** ✅ → `nums = [0, 0, 1, 1, 2, 3, 3, _, _]`

---

#### Time and Space Complexity — Brute Force

| | Complexity | Reasoning |
|--|-----------|-----------|
| **Time** | **O(n)** | We iterate through the array once to build the frequency map (O(n)), once to cap values (O(unique elements) ≤ O(n)), and once to rebuild (O(n)). Total = O(n). |
| **Space** | **O(n)** | We use a hashmap `freq` that stores up to `n` unique keys in the worst case. |

---

### Optimized Approach — Two Pointer

#### Key Insight

Since the array is **sorted**, all duplicates are adjacent. We don't need a hashmap to count — we can just compare the current element with the element **2 positions back** in the "valid" portion of the array.

If `nums[i] !== nums[k - 2]`, then placing `nums[i]` at position `k` will never create more than 2 consecutive duplicates.

#### Algorithm Steps

1. If the array has ≤ 2 elements, return its length (nothing to remove).
2. Initialize a write pointer `k = 2` (first 2 elements are always valid).
3. Iterate from index `i = 2` to the end:
   - If `nums[i] !== nums[k - 2]`, it means this element won't create a third duplicate → write `nums[i]` at position `k` and increment `k`.
   - Otherwise, skip this element.
4. Return `k`.

#### Why compare with `k - 2` instead of `i - 2`?

`k` represents the "valid" array boundary. We compare against what's **already placed** at `k-2` because that's the real "two positions back" in our result array. Using `i - 2` would compare against the original array which might contain elements we've already skipped.

#### Code

```js
var removeDuplicates = function (nums) {
    const n = nums.length;

    if (n <= 2) return n;

    let k = 2;

    for (let i = 2; i < n; i++) {
        if (nums[i] !== nums[k - 2]) {
            nums[k] = nums[i];
            k++;
        }
    }

    return k;
};
```

#### Line-by-Line Code Explanation

```js
var removeDuplicates = function (nums) {
```
- Define the function that takes a sorted array `nums`.

```js
    const n = nums.length;
```
- Store the total length of the array.

```js
    if (n <= 2) return n;
```
- **Edge case:** If the array has 2 or fewer elements, every element is valid (we allow up to 2 copies). Return the full length.

```js
    let k = 2;
```
- Initialize the write pointer `k` at 2. The first two elements (`nums[0]` and `nums[1]`) are always valid regardless of whether they're duplicates — we can always keep at most 2, and we have at most 2 so far.

```js
    for (let i = 2; i < n; i++) {
```
- Start scanning from index 2 to the end. We already "accepted" indices 0 and 1.

```js
        if (nums[i] !== nums[k - 2]) {
```
- Compare the current element with the element **2 positions back** in the valid portion. If they're different, it's safe to include — it won't create a third consecutive duplicate.

```js
            nums[k] = nums[i];
            k++;
```
- Place the current element at position `k` (the next available slot in the valid portion) and advance `k`.

```js
        }
```
- If `nums[i] === nums[k - 2]`, we skip this element entirely — adding it would mean three or more of the same value in a row.

```js
    }

    return k;
```
- Return the count of valid elements.

---

#### Dry Run — Optimized

##### Example 1: `nums = [1, 1, 1, 2, 2, 3]`

`n = 6`, `n > 2` → proceed. `k = 2`.

First two elements are always kept: positions 0 and 1 → `[1, 1, ...]`

| Step | i | nums[i] | k | nums[k-2] | nums[i] !== nums[k-2]? | Action | nums after | k after |
|------|---|---------|---|-----------|----------------------|--------|-----------|---------|
| 1 | 2 | 1 | 2 | nums[0] = **1** | 1 !== 1? **No** | Skip | `[1, 1, 1, 2, 2, 3]` | 2 |
| 2 | 3 | 2 | 2 | nums[0] = **1** | 2 !== 1? **Yes** | nums[2] = 2, k++ | `[1, 1, 2, 2, 2, 3]` | 3 |
| 3 | 4 | 2 | 3 | nums[1] = **1** | 2 !== 1? **Yes** | nums[3] = 2, k++ | `[1, 1, 2, 2, 2, 3]` | 4 |
| 4 | 5 | 3 | 4 | nums[2] = **2** | 3 !== 2? **Yes** | nums[4] = 3, k++ | `[1, 1, 2, 2, 3, 3]` | 5 |

**Return `k = 5`** ✅ → First 5 elements: `[1, 1, 2, 2, 3]`

---

##### Example 2: `nums = [0, 0, 1, 1, 1, 1, 2, 3, 3]`

`n = 9`, `n > 2` → proceed. `k = 2`.

First two elements kept: positions 0 and 1 → `[0, 0, ...]`

| Step | i | nums[i] | k | nums[k-2] | nums[i] !== nums[k-2]? | Action | nums after | k after |
|------|---|---------|---|-----------|----------------------|--------|-----------|---------|
| 1 | 2 | 1 | 2 | nums[0] = **0** | 1 !== 0? **Yes** | nums[2] = 1, k++ | `[0, 0, 1, 1, 1, 1, 2, 3, 3]` | 3 |
| 2 | 3 | 1 | 3 | nums[1] = **0** | 1 !== 0? **Yes** | nums[3] = 1, k++ | `[0, 0, 1, 1, 1, 1, 2, 3, 3]` | 4 |
| 3 | 4 | 1 | 4 | nums[2] = **1** | 1 !== 1? **No** | Skip | `[0, 0, 1, 1, 1, 1, 2, 3, 3]` | 4 |
| 4 | 5 | 1 | 4 | nums[2] = **1** | 1 !== 1? **No** | Skip | `[0, 0, 1, 1, 1, 1, 2, 3, 3]` | 4 |
| 5 | 6 | 2 | 4 | nums[2] = **1** | 2 !== 1? **Yes** | nums[4] = 2, k++ | `[0, 0, 1, 1, 2, 1, 2, 3, 3]` | 5 |
| 6 | 7 | 3 | 5 | nums[3] = **1** | 3 !== 1? **Yes** | nums[5] = 3, k++ | `[0, 0, 1, 1, 2, 3, 2, 3, 3]` | 6 |
| 7 | 8 | 3 | 6 | nums[4] = **2** | 3 !== 2? **Yes** | nums[6] = 3, k++ | `[0, 0, 1, 1, 2, 3, 3, 3, 3]` | 7 |

**Return `k = 7`** ✅ → First 7 elements: `[0, 0, 1, 1, 2, 3, 3]`

---

#### Time and Space Complexity — Optimized

| | Complexity | Reasoning |
|--|-----------|-----------|
| **Time** | **O(n)** | We scan through the array exactly once with a single `for` loop. Each element is visited once. |
| **Space** | **O(1)** | We only use a few variables (`n`, `k`, `i`). No extra data structures. Everything is done in-place. |

---

### Comparison: Brute Force vs Optimized

| | Brute Force (Hashmap) | Optimized (Two Pointer) |
|--|----------------------|------------------------|
| **Time** | O(n) | O(n) |
| **Space** | O(n) | **O(1)** ✅ |
| **Extra data structures?** | Yes (hashmap) | No |
| **In-place?** | Partially (rebuilds from map) | Fully in-place |
| **Key idea** | Count frequencies, cap at 2, rebuild | Compare with element 2 positions back |
| **Simplicity** | Easy to understand | Slightly trickier, but very elegant |

> **Key insight:** Since the array is sorted, we can exploit the fact that duplicates are adjacent. By comparing `nums[i]` with `nums[k - 2]`, we guarantee at most 2 copies of any value. This pattern generalizes: to allow at most `m` duplicates, compare with `nums[k - m]`.
