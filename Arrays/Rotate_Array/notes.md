### [Leetcode 189. Rotate Array](https://leetcode.com/problems/rotate-array/description/)

---

### Problem Statement

Given an integer array `nums`, rotate the array to the right by `k` steps, where `k` is non-negative.

**Constraints:**
- `1 <= nums.length <= 10^5`
- `-2^31 <= nums[i] <= 2^31 - 1`
- `0 <= k <= 10^5`

**Follow-up:**
- Try to come up with as many solutions as you can. There are at least three different ways to solve this problem.
- Could you do it in-place with `O(1)` extra space?

---

### Understanding the Problem

Imagine you have a line of people standing in a queue: `[1, 2, 3, 4, 5, 6, 7]`. "Rotating right by 1 step" means the **last person moves to the front**, and everyone else shifts one position to the right. So after 1 rotation: `[7, 1, 2, 3, 4, 5, 6]`.

If we rotate right by `k = 3` steps, the **last 3 people** (`5, 6, 7`) move to the front, and the rest shift right:
- After 1 step: `[7, 1, 2, 3, 4, 5, 6]`
- After 2 steps: `[6, 7, 1, 2, 3, 4, 5]`
- After 3 steps: `[5, 6, 7, 1, 2, 3, 4]`

Key points:
1. The modification must be done **in-place** — we need to modify the original array, not return a new one.
2. If `k >= n` (array length), rotating `n` times brings us back to the original. So **effective rotations = `k % n`**. For example, rotating `[1, 2, 3]` by `k = 5` is the same as rotating by `5 % 3 = 2`.
3. If `k = 0` (or `k % n = 0`), the array doesn't change at all.

---

### Building Intuition Using an Example

Let's take `nums = [1, 2, 3, 4, 5, 6, 7]`, `k = 3` and think about what rotation actually does.

```
Original:  [1, 2, 3, 4, 5, 6, 7]
                          ←─────── these 3 elements move to the front
After:     [5, 6, 7, 1, 2, 3, 4]
            ↑─────↑  ↑────────↑
           last k     first n-k
           elements   elements
```

Notice the pattern: the result is just the **last `k` elements** placed before the **first `n - k` elements**. The relative order within each group stays the same!

**Brute force idea:** Create a new array, copy the last `k` elements to the front, then copy the first `n - k` elements after them. Finally, copy everything back to the original array.

```
nums = [1, 2, 3, 4, 5, 6, 7], k = 3, n = 7
k = k % n = 3 % 7 = 3

new array:
  Copy last 3: temp = [5, 6, 7, _, _, _, _]
  Copy first 4: temp = [5, 6, 7, 1, 2, 3, 4]
  Copy back to nums: nums = [5, 6, 7, 1, 2, 3, 4] ✅
```

**Optimized idea (Reverse Algorithm):** Instead of using extra space, observe what happens if we reverse parts of the array:

```
Step 1: Reverse the ENTIRE array
  [1, 2, 3, 4, 5, 6, 7]  →  [7, 6, 5, 4, 3, 2, 1]

Step 2: Reverse the FIRST k elements
  [7, 6, 5, 4, 3, 2, 1]  →  [5, 6, 7, 4, 3, 2, 1]
   ↑─────↑                    ↑─────↑
   reverse these               now correct!

Step 3: Reverse the REMAINING n-k elements
  [5, 6, 7, 4, 3, 2, 1]  →  [5, 6, 7, 1, 2, 3, 4]
            ↑────────↑                 ↑────────↑
            reverse these               now correct!

Result: [5, 6, 7, 1, 2, 3, 4] ✅
```

**Why does this work?** Reversing the whole array puts the last `k` elements at the front — but in reverse order. Then we reverse just those `k` elements to fix their order. Finally, we reverse the remaining `n - k` elements to fix their order too. Three in-place reverses, zero extra space!

---

### Brute Force Approach — Extra Array

#### Algorithm Steps

1. Calculate the effective rotation: `k = k % n`. If `k === 0`, the array is already in the correct position — return immediately.
2. Create a temporary array `temp` of size `n`.
3. Copy the **last `k` elements** of `nums` into the beginning of `temp`.
   - For each index `i` from `0` to `k - 1`: `temp[i] = nums[n - k + i]`
4. Copy the **first `n - k` elements** of `nums` into the remaining positions of `temp`.
   - For each index `i` from `0` to `n - k - 1`: `temp[k + i] = nums[i]`
5. Copy all elements from `temp` back into `nums` (to modify in-place).

> **Why `k % n`?** If `k >= n`, rotating `n` times gives the same array. So we only need the remainder. For example, `k = 10` with `n = 7` means `10 % 7 = 3` effective rotations.

#### Code

```js
var rotate = function (nums, k) {
    const n = nums.length;
    k = k % n;

    if (k === 0) return;

    const temp = new Array(n);

    for (let i = 0; i < k; i++) {
        temp[i] = nums[n - k + i];
    }

    for (let i = 0; i < n - k; i++) {
        temp[k + i] = nums[i];
    }

    for (let i = 0; i < n; i++) {
        nums[i] = temp[i];
    }
};
```

#### Line-by-Line Code Explanation

```js
var rotate = function (nums, k) {
```
- Define the function that takes the array `nums` and the number of steps `k`.

```js
    const n = nums.length;
```
- Store the length of the array. We'll use this repeatedly.

```js
    k = k % n;
```
- Reduce `k` to the effective number of rotations. If `k = 10` and `n = 7`, then `k` becomes `3` because 10 full rotations would cycle the array back. We only need the remainder.

```js
    if (k === 0) return;
```
- If `k` is 0 (or was a multiple of `n`), no rotation is needed — exit early.

```js
    const temp = new Array(n);
```
- Create a temporary array of the same size as `nums`. This is where we'll arrange elements in their rotated positions.

```js
    for (let i = 0; i < k; i++) {
        temp[i] = nums[n - k + i];
    }
```
- Copy the **last `k` elements** of `nums` to the **beginning** of `temp`. When `i = 0`, we copy `nums[n - k]` (the first of the last `k` elements) to `temp[0]`. When `i = k - 1`, we copy `nums[n - 1]` (the very last element) to `temp[k - 1]`.

```js
    for (let i = 0; i < n - k; i++) {
        temp[k + i] = nums[i];
    }
```
- Copy the **first `n - k` elements** of `nums` to positions starting at index `k` in `temp`. This places them after the rotated elements.

```js
    for (let i = 0; i < n; i++) {
        nums[i] = temp[i];
    }
```
- Copy everything from `temp` back into `nums`. This is necessary because the problem requires in-place modification — we can't just return a new array.

```js
};
```
- Close the function.

---

#### Dry Run — Brute Force

##### Example 1: `nums = [1, 2, 3, 4, 5, 6, 7]`, `k = 3`

`n = 7`, `k = 3 % 7 = 3`, `k !== 0 → continue`

**Step 1: Copy last k (3) elements to beginning of temp**

| i | Source: `nums[n - k + i]` | Index | Value | temp after |
|---|--------------------------|-------|-------|------------|
| 0 | `nums[7 - 3 + 0]` = `nums[4]` | 4 | 5 | `[5, _, _, _, _, _, _]` |
| 1 | `nums[7 - 3 + 1]` = `nums[5]` | 5 | 6 | `[5, 6, _, _, _, _, _]` |
| 2 | `nums[7 - 3 + 2]` = `nums[6]` | 6 | 7 | `[5, 6, 7, _, _, _, _]` |

**Step 2: Copy first n-k (4) elements to remaining positions in temp**

| i | Source: `nums[i]` | Destination: `temp[k + i]` | Value | temp after |
|---|-------------------|---------------------------|-------|------------|
| 0 | `nums[0]` | `temp[3]` | 1 | `[5, 6, 7, 1, _, _, _]` |
| 1 | `nums[1]` | `temp[4]` | 2 | `[5, 6, 7, 1, 2, _, _]` |
| 2 | `nums[2]` | `temp[5]` | 3 | `[5, 6, 7, 1, 2, 3, _]` |
| 3 | `nums[3]` | `temp[6]` | 4 | `[5, 6, 7, 1, 2, 3, 4]` |

**Step 3: Copy temp back to nums**

`nums = [5, 6, 7, 1, 2, 3, 4]`

**Result: `[5, 6, 7, 1, 2, 3, 4]`** ✅

---

##### Example 2: `nums = [-1, -100, 3, 99]`, `k = 2`

`n = 4`, `k = 2 % 4 = 2`, `k !== 0 → continue`

**Step 1: Copy last k (2) elements to beginning of temp**

| i | Source: `nums[n - k + i]` | Index | Value | temp after |
|---|--------------------------|-------|-------|------------|
| 0 | `nums[4 - 2 + 0]` = `nums[2]` | 2 | 3 | `[3, _, _, _]` |
| 1 | `nums[4 - 2 + 1]` = `nums[3]` | 3 | 99 | `[3, 99, _, _]` |

**Step 2: Copy first n-k (2) elements to remaining positions in temp**

| i | Source: `nums[i]` | Destination: `temp[k + i]` | Value | temp after |
|---|-------------------|---------------------------|-------|------------|
| 0 | `nums[0]` | `temp[2]` | -1 | `[3, 99, -1, _]` |
| 1 | `nums[1]` | `temp[3]` | -100 | `[3, 99, -1, -100]` |

**Step 3: Copy temp back to nums**

`nums = [3, 99, -1, -100]`

**Result: `[3, 99, -1, -100]`** ✅

---

#### Time and Space Complexity — Brute Force

| | Complexity | Reasoning |
|--|-----------|-----------|
| **Time** | **O(n)** | We iterate through the array three times: once to copy the last `k` elements, once to copy the first `n - k` elements, and once to copy `temp` back to `nums`. Each iteration does O(1) work per element, so total is `O(k) + O(n - k) + O(n) = O(2n) = O(n)`. |
| **Space** | **O(n)** | We create a temporary array `temp` of the same size as the input. This extra space is proportional to the input size. |

---

### Optimized Approach — Reverse Algorithm

#### Key Insight

Instead of using extra space, we can rotate in-place by **reversing** portions of the array. The trick is based on this observation:

If we split the array into two parts — the first `n - k` elements and the last `k` elements — rotating is just **swapping these two groups**. Reversing achieves this elegantly:

1. **Reverse the whole array** — this puts the last `k` elements at the front, but in reversed order.
2. **Reverse the first `k` elements** — fixes the order of the elements that moved to the front.
3. **Reverse the remaining `n - k` elements** — fixes the order of the remaining elements.

Think of it like this: you have a deck of cards `[A, B, C | D, E]` where `|` splits the two groups. You want `[D, E, A, B, C]`:
- Reverse all: `[E, D, C, B, A]`
- Reverse first 2: `[D, E, C, B, A]`
- Reverse last 3: `[D, E, A, B, C]` ✅

#### Algorithm Steps

1. Calculate the effective rotation: `k = k % n`. If `k === 0`, return.
2. Define a helper function `reverse(start, end)` that reverses elements in `nums` between indices `start` and `end` (inclusive) using two-pointer swapping.
3. **Reverse the entire array:** `reverse(0, n - 1)`
4. **Reverse the first `k` elements:** `reverse(0, k - 1)`
5. **Reverse the remaining elements:** `reverse(k, n - 1)`

#### Code

```js
var rotate = function (nums, k) {
    const n = nums.length;
    k = k % n;

    if (k === 0) return;

    function reverse(start, end) {
        while (start < end) {
            [nums[start], nums[end]] = [nums[end], nums[start]];
            start++;
            end--;
        }
    }

    reverse(0, n - 1);
    reverse(0, k - 1);
    reverse(k, n - 1);
};
```

#### Line-by-Line Code Explanation

```js
var rotate = function (nums, k) {
```
- Define the function that takes the array `nums` and rotation count `k`.

```js
    const n = nums.length;
```
- Store the length of the array.

```js
    k = k % n;
```
- Reduce `k` to the effective number of rotations. Rotating by multiples of `n` has no effect.

```js
    if (k === 0) return;
```
- If no rotation is needed, exit early.

```js
    function reverse(start, end) {
```
- Define a helper function that reverses elements in `nums` from index `start` to index `end` (inclusive). This is a classic two-pointer reversal.

```js
        while (start < end) {
```
- Keep swapping as long as the left pointer hasn't met or crossed the right pointer.

```js
            [nums[start], nums[end]] = [nums[end], nums[start]];
```
- Swap the elements at positions `start` and `end` using **JavaScript destructuring assignment**.

> **Understanding this syntax:** This is a shorthand for swapping two values. Here's how it works step by step:
> 1. The **right side** `[nums[end], nums[start]]` creates a temporary array with the values in swapped order.
> 2. The **left side** `[nums[start], nums[end]]` unpacks (destructures) that array back into the original variables.
>
> So if `nums[start] = 3` and `nums[end] = 7`:
> - Right side creates `[7, 3]`
> - Left side assigns: `nums[start] = 7`, `nums[end] = 3`
>
> It's equivalent to writing:
> ```js
> let temp = nums[start];
> nums[start] = nums[end];
> nums[end] = temp;
> ```
> The destructuring version is just a cleaner one-liner that does the same thing!

```js
            start++;
            end--;
```
- Move both pointers inward — `start` moves right, `end` moves left — to swap the next pair.

```js
        }
    }
```
- Close the while loop and the reverse function.

```js
    reverse(0, n - 1);
```
- **Step 1:** Reverse the entire array. This puts the last `k` elements at the front, but in reverse order.

```js
    reverse(0, k - 1);
```
- **Step 2:** Reverse the first `k` elements to restore their correct order.

```js
    reverse(k, n - 1);
```
- **Step 3:** Reverse the remaining `n - k` elements to restore their correct order.

```js
};
```
- Close the function.

---

#### Dry Run — Optimized (Reverse Algorithm)

##### Example 1: `nums = [1, 2, 3, 4, 5, 6, 7]`, `k = 3`

`n = 7`, `k = 3 % 7 = 3`, `k !== 0 → continue`

**Step 1: `reverse(0, 6)` — Reverse entire array**

| Iteration | start | end | Swap | Array State |
|-----------|-------|-----|------|-------------|
| 1 | 0 | 6 | swap(1, 7) | `[7, 2, 3, 4, 5, 6, 1]` |
| 2 | 1 | 5 | swap(2, 6) | `[7, 6, 3, 4, 5, 2, 1]` |
| 3 | 2 | 4 | swap(3, 5) | `[7, 6, 5, 4, 3, 2, 1]` |
| — | 3 | 3 | start === end, stop | `[7, 6, 5, 4, 3, 2, 1]` |

**Step 2: `reverse(0, 2)` — Reverse first k (3) elements**

| Iteration | start | end | Swap | Array State |
|-----------|-------|-----|------|-------------|
| 1 | 0 | 2 | swap(7, 5) | `[5, 6, 7, 4, 3, 2, 1]` |
| — | 1 | 1 | start === end, stop | `[5, 6, 7, 4, 3, 2, 1]` |

**Step 3: `reverse(3, 6)` — Reverse remaining n-k (4) elements**

| Iteration | start | end | Swap | Array State |
|-----------|-------|-----|------|-------------|
| 1 | 3 | 6 | swap(4, 1) | `[5, 6, 7, 1, 3, 2, 4]` |
| 2 | 4 | 5 | swap(3, 2) | `[5, 6, 7, 1, 2, 3, 4]` |
| — | 5 | 4 | start > end, stop | `[5, 6, 7, 1, 2, 3, 4]` |

**Result: `[5, 6, 7, 1, 2, 3, 4]`** ✅

---

##### Example 2: `nums = [-1, -100, 3, 99]`, `k = 2`

`n = 4`, `k = 2 % 4 = 2`, `k !== 0 → continue`

**Step 1: `reverse(0, 3)` — Reverse entire array**

| Iteration | start | end | Swap | Array State |
|-----------|-------|-----|------|-------------|
| 1 | 0 | 3 | swap(-1, 99) | `[99, -100, 3, -1]` |
| 2 | 1 | 2 | swap(-100, 3) | `[99, 3, -100, -1]` |
| — | 2 | 1 | start > end, stop | `[99, 3, -100, -1]` |

**Step 2: `reverse(0, 1)` — Reverse first k (2) elements**

| Iteration | start | end | Swap | Array State |
|-----------|-------|-----|------|-------------|
| 1 | 0 | 1 | swap(99, 3) | `[3, 99, -100, -1]` |
| — | 1 | 0 | start > end, stop | `[3, 99, -100, -1]` |

**Step 3: `reverse(2, 3)` — Reverse remaining n-k (2) elements**

| Iteration | start | end | Swap | Array State |
|-----------|-------|-----|------|-------------|
| 1 | 2 | 3 | swap(-100, -1) | `[3, 99, -1, -100]` |
| — | 3 | 2 | start > end, stop | `[3, 99, -1, -100]` |

**Result: `[3, 99, -1, -100]`** ✅

---

#### Time and Space Complexity — Optimized

| | Complexity | Reasoning |
|--|-----------|-----------|
| **Time** | **O(n)** | We perform three reversals. Each reversal uses a two-pointer approach that visits each element at most once. Total swaps: `n/2` (full reverse) + `k/2` (first part) + `(n-k)/2` (second part) = `n` swaps total. So it's O(n). |
| **Space** | **O(1)** | We only use a constant number of variables (`start`, `end`, and the swap temp). The reversals happen in-place — no extra arrays or data structures needed, regardless of input size. |

---

### Comparison: Brute Force vs Optimized

| | Brute Force (Extra Array) | Optimized (Reverse Algorithm) |
|--|--------------------------|-------------------------------|
| **Time** | O(n) | O(n) |
| **Space** | O(n) | **O(1)** ✅ |
| **Extra data structures?** | Yes (temporary array) | No |
| **Key idea** | Copy last k elements to front of temp, then first n-k elements after | Reverse entire array, then reverse first k and last n-k separately |
| **Simplicity** | Very intuitive — just rearrange elements | Requires understanding why three reverses produce a rotation |
| **In-place?** | No (uses extra array, then copies back) | **Yes** ✅ |

> **Key insight:** The Reverse Algorithm works because reversing the whole array puts the last `k` elements at the front (in reversed order), and then two more reverses fix the ordering of both halves. This is a classic technique for in-place array rotation and frequently appears in interviews because it's elegant, efficient, and demonstrates understanding of array manipulation without extra space.
