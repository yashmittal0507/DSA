### [Leetcode 238. Product of Array Except Self](https://leetcode.com/problems/product-of-array-except-self/description/)

---

### Problem Statement

Given an integer array `nums`, return an array `answer` such that `answer[i]` is equal to the product of all the elements of `nums` except `nums[i]`.

The product of any prefix or suffix of `nums` is **guaranteed** to fit in a **32-bit** integer.

You must write an algorithm that runs in `O(n)` time and **without using the division operation**.

**Constraints:**
- `2 <= nums.length <= 10^5`
- `-30 <= nums[i] <= 30`
- The product of any prefix or suffix of `nums` is guaranteed to fit in a 32-bit integer.

**Follow up:** Can you solve it in `O(1)` extra space complexity? (The output array does not count as extra space for space complexity analysis.)

---

### Understanding the Problem

Imagine you have a row of numbers. For each number in the row, you need to find the **product of all the OTHER numbers** — every number except the one you're currently looking at.

For example, if you have `[1, 2, 3, 4]`:
- For position 0 (the number `1`): multiply everything else → `2 × 3 × 4 = 24`
- For position 1 (the number `2`): multiply everything else → `1 × 3 × 4 = 12`
- For position 2 (the number `3`): multiply everything else → `1 × 2 × 4 = 8`
- For position 3 (the number `4`): multiply everything else → `1 × 2 × 3 = 6`

**Important restrictions:**
1. You **cannot** use the division operator (so you can't just compute the total product and divide by each element).
2. You must do it in **O(n)** time.

---

### Building Intuition Using an Example

Let's take `nums = [1, 2, 3, 4]`.

The easiest way to think about this: for each element, the "product of everything except itself" is actually the **product of everything to its left** multiplied by the **product of everything to its right**.

Let's visualize this:

```
Index:         0       1       2       3
Value:         1       2       3       4

Left of 0:   (nothing) = 1    ← no elements to the left
Left of 1:    1                ← just nums[0]
Left of 2:    1 × 2 = 2       ← nums[0] × nums[1]
Left of 3:    1 × 2 × 3 = 6   ← nums[0] × nums[1] × nums[2]

Right of 0:   2 × 3 × 4 = 24  ← nums[1] × nums[2] × nums[3]
Right of 1:   3 × 4 = 12      ← nums[2] × nums[3]
Right of 2:   4               ← just nums[3]
Right of 3:  (nothing) = 1    ← no elements to the right
```

Now multiply "left product" × "right product" for each index:

```
answer[0] = 1  × 24 = 24
answer[1] = 1  × 12 = 12
answer[2] = 2  × 4  = 8
answer[3] = 6  × 1  = 6
```

Result: `[24, 12, 8, 6]` ✅

**Brute Force Idea:** For each element, loop through the entire array and multiply every element except the current one. This gives us the correct answer but takes `O(N²)` time.

**Optimized Idea:** Instead of recalculating everything for each index, pre-compute prefix products (products from the left) and suffix products (products from the right) in two separate passes. Then multiply them together. Even better — we can do it with a single output array and two passes, achieving `O(1)` extra space!

---

### Brute Force Approach — Nested Loop

#### Algorithm Steps

1. Create a result array `answer` of the same size as `nums`.
2. For each index `i`, loop through the entire array.
3. Multiply all elements `nums[j]` where `j !== i`.
4. Store the product in `answer[i]`.
5. Return `answer`.

#### Code

```js
var productExceptSelf = function(nums) {
    const n = nums.length;
    const answer = new Array(n).fill(1);

    for (let i = 0; i < n; i++) {
        let product = 1;
        for (let j = 0; j < n; j++) {
            if (j !== i) {
                product *= nums[j];
            }
        }
        answer[i] = product;
    }

    return answer;
};
```

#### Line-by-Line Code Explanation

```js
var productExceptSelf = function(nums) {
```
- Define the main function taking the array `nums`.

```js
    const n = nums.length;
```
- Store the length of the array for easy reference.

```js
    const answer = new Array(n).fill(1);
```
- Create the result array `answer` of the same size, initialized with `1`.

```js
    for (let i = 0; i < n; i++) {
```
- Outer loop: go through each index `i`. This is the index we want to compute the product for.

```js
        let product = 1;
```
- Initialize the product for this particular index `i` to `1` (multiplicative identity).

```js
        for (let j = 0; j < n; j++) {
```
- Inner loop: go through every element in the array.

```js
            if (j !== i) {
                product *= nums[j];
            }
        }
```
- If `j` is not the same as `i`, multiply `nums[j]` into the product. We skip `nums[i]` because we want the product of everything **except** `nums[i]`.

```js
        answer[i] = product;
    }
```
- Store the computed product for index `i`.

```js
    return answer;
};
```
- Return the final result array.

---

#### Dry Run — Brute Force

##### Example 1: `nums = [1, 2, 3, 4]`
`n = 4`

| `i` | Inner loop multiplies | `product` | `answer[i]` | Reasoning |
|---|---|---|---|---|
| 0 | `nums[1] × nums[2] × nums[3]` = `2 × 3 × 4` | 24 | 24 | Skip `nums[0]=1`, multiply rest. |
| 1 | `nums[0] × nums[2] × nums[3]` = `1 × 3 × 4` | 12 | 12 | Skip `nums[1]=2`, multiply rest. |
| 2 | `nums[0] × nums[1] × nums[3]` = `1 × 2 × 4` | 8 | 8 | Skip `nums[2]=3`, multiply rest. |
| 3 | `nums[0] × nums[1] × nums[2]` = `1 × 2 × 3` | 6 | 6 | Skip `nums[3]=4`, multiply rest. |

**Result:** `[24, 12, 8, 6]` ✅

##### Example 2: `nums = [-1, 1, 0, -3, 3]`
`n = 5`

| `i` | Inner loop multiplies | `product` | `answer[i]` | Reasoning |
|---|---|---|---|---|
| 0 | `1 × 0 × (-3) × 3` | 0 | 0 | Any product containing `0` becomes `0`. |
| 1 | `(-1) × 0 × (-3) × 3` | 0 | 0 | Still has a `0`, so product is `0`. |
| 2 | `(-1) × 1 × (-3) × 3` | 9 | 9 | Skip the `0` at index 2. `(-1)×1×(-3)×3 = 9`. |
| 3 | `(-1) × 1 × 0 × 3` | 0 | 0 | Contains `0`, product is `0`. |
| 4 | `(-1) × 1 × 0 × (-3)` | 0 | 0 | Contains `0`, product is `0`. |

**Result:** `[0, 0, 9, 0, 0]` ✅

#### Time and Space Complexity — Brute Force

| | Complexity | Reasoning |
|---|---|---|
| **Time** | **O(N²)** | For each of the `N` elements (outer loop), we loop through all `N` elements again (inner loop). Total operations: `N × N = O(N²)`. |
| **Space** | **O(1)** | We only use the `answer` array (which doesn't count as extra space per the problem statement) and a single variable `product`. No additional data structures. |

---

### Optimized Approach — Prefix and Suffix Products (Two-Pass)

#### The Key Idea

Instead of recalculating the full product for each index, we observe a powerful pattern:

```
answer[i] = (product of all elements to the LEFT of i) × (product of all elements to the RIGHT of i)
```

We can compute these in **two simple passes**:

1. **Left-to-right pass (prefix products):** Build up a running product from the left. Before visiting index `i`, the running product contains the product of `nums[0] × nums[1] × ... × nums[i-1]`. Store it in `answer[i]`.

2. **Right-to-left pass (suffix products):** Build up a running product from the right. Before visiting index `i`, the running product contains the product of `nums[i+1] × nums[i+2] × ... × nums[n-1]`. Multiply it into the existing `answer[i]`.

After both passes, `answer[i]` contains exactly the product of all elements except `nums[i]`.

#### Algorithm Steps

1. Create a result array `answer` of size `n`, initialized to `1`.
2. **Pass 1 (Left-to-Right):** Initialize `leftProduct = 1`. For each index `i` from `0` to `n-1`:
   - Set `answer[i] = leftProduct` (product of everything before `i`).
   - Update `leftProduct *= nums[i]` (include `nums[i]` for the next index).
3. **Pass 2 (Right-to-Left):** Initialize `rightProduct = 1`. For each index `i` from `n-1` to `0`:
   - Set `answer[i] *= rightProduct` (multiply by product of everything after `i`).
   - Update `rightProduct *= nums[i]` (include `nums[i]` for the next index).
4. Return `answer`.

#### Code

```js
var productExceptSelf = function(nums) {
    const n = nums.length;
    const answer = new Array(n).fill(1);

    // Pass 1: Left-to-right — fill answer with prefix products
    let leftProduct = 1;
    for (let i = 0; i < n; i++) {
        answer[i] = leftProduct;
        leftProduct *= nums[i];
    }

    // Pass 2: Right-to-left — multiply in suffix products
    let rightProduct = 1;
    for (let i = n - 1; i >= 0; i--) {
        answer[i] *= rightProduct;
        rightProduct *= nums[i];
    }

    return answer;
};
```

#### Line-by-Line Code Explanation

```js
var productExceptSelf = function(nums) {
```
- Define the main function taking the array `nums`.

```js
    const n = nums.length;
```
- Store the array length.

```js
    const answer = new Array(n).fill(1);
```
- Create the result array initialized to `1`. This will store our final answer.

```js
    let leftProduct = 1;
```
- Initialize a variable to keep a running product of all elements seen so far from the **left side**. It starts at `1` because there's nothing to the left of the first element.

```js
    for (let i = 0; i < n; i++) {
```
- Loop from left to right through the array.

```js
        answer[i] = leftProduct;
```
- Before we include `nums[i]` in our running product, store the current `leftProduct` in `answer[i]`. At this point, `leftProduct` is the product of `nums[0] × nums[1] × ... × nums[i-1]` — everything to the left of index `i`.

```js
        leftProduct *= nums[i];
    }
```
- Now include `nums[i]` in the running product so it's available for the next index.

```js
    let rightProduct = 1;
```
- Initialize a variable to keep a running product of all elements seen so far from the **right side**. It starts at `1` because there's nothing to the right of the last element.

```js
    for (let i = n - 1; i >= 0; i--) {
```
- Loop from right to left through the array.

```js
        answer[i] *= rightProduct;
```
- Multiply `answer[i]` (which currently holds the left product) by `rightProduct`. Now `answer[i]` has the complete product of everything except `nums[i]`.

```js
        rightProduct *= nums[i];
    }
```
- Include `nums[i]` in the running right product so it's available for the next index to the left.

```js
    return answer;
};
```
- Return the final result array.

---

#### Dry Run — Optimized

##### Example 1: `nums = [1, 2, 3, 4]`
`n = 4`

**Pass 1: Left-to-Right (Prefix Products)**

| `i` | `leftProduct` (before) | `answer[i] = leftProduct` | `leftProduct *= nums[i]` | `answer` state | Reasoning |
|---|---|---|---|---|---|
| 0 | 1 | `answer[0] = 1` | `1 × 1 = 1` | `[1, 1, 1, 1]` | Nothing to the left of index 0. |
| 1 | 1 | `answer[1] = 1` | `1 × 2 = 2` | `[1, 1, 1, 1]` | Only `nums[0]=1` is to the left. Product = 1. |
| 2 | 2 | `answer[2] = 2` | `2 × 3 = 6` | `[1, 1, 2, 1]` | `nums[0] × nums[1] = 1 × 2 = 2`. |
| 3 | 6 | `answer[3] = 6` | `6 × 4 = 24` | `[1, 1, 2, 6]` | `nums[0] × nums[1] × nums[2] = 1 × 2 × 3 = 6`. |

After Pass 1: `answer = [1, 1, 2, 6]` (each slot holds the product of everything to its left)

**Pass 2: Right-to-Left (Suffix Products)**

| `i` | `rightProduct` (before) | `answer[i] *= rightProduct` | `rightProduct *= nums[i]` | `answer` state | Reasoning |
|---|---|---|---|---|---|
| 3 | 1 | `6 × 1 = 6` | `1 × 4 = 4` | `[1, 1, 2, 6]` | Nothing to the right of index 3. |
| 2 | 4 | `2 × 4 = 8` | `4 × 3 = 12` | `[1, 1, 8, 6]` | Only `nums[3]=4` is to the right. `2 × 4 = 8`. |
| 1 | 12 | `1 × 12 = 12` | `12 × 2 = 24` | `[1, 12, 8, 6]` | `nums[2] × nums[3] = 12`. `1 × 12 = 12`. |
| 0 | 24 | `1 × 24 = 24` | `24 × 1 = 24` | `[24, 12, 8, 6]` | `nums[1] × nums[2] × nums[3] = 24`. `1 × 24 = 24`. |

**Result:** `[24, 12, 8, 6]` ✅

##### Example 2: `nums = [-1, 1, 0, -3, 3]`
`n = 5`

**Pass 1: Left-to-Right (Prefix Products)**

| `i` | `leftProduct` (before) | `answer[i] = leftProduct` | `leftProduct *= nums[i]` | `answer` state |
|---|---|---|---|---|
| 0 | 1 | `answer[0] = 1` | `1 × (-1) = -1` | `[1, 1, 1, 1, 1]` |
| 1 | -1 | `answer[1] = -1` | `(-1) × 1 = -1` | `[1, -1, 1, 1, 1]` |
| 2 | -1 | `answer[2] = -1` | `(-1) × 0 = 0` | `[1, -1, -1, 1, 1]` |
| 3 | 0 | `answer[3] = 0` | `0 × (-3) = 0` | `[1, -1, -1, 0, 1]` |
| 4 | 0 | `answer[4] = 0` | `0 × 3 = 0` | `[1, -1, -1, 0, 0]` |

After Pass 1: `answer = [1, -1, -1, 0, 0]`

**Pass 2: Right-to-Left (Suffix Products)**

| `i` | `rightProduct` (before) | `answer[i] *= rightProduct` | `rightProduct *= nums[i]` | `answer` state |
|---|---|---|---|---|
| 4 | 1 | `0 × 1 = 0` | `1 × 3 = 3` | `[1, -1, -1, 0, 0]` |
| 3 | 3 | `0 × 3 = 0` | `3 × (-3) = -9` | `[1, -1, -1, 0, 0]` |
| 2 | -9 | `(-1) × (-9) = 9` | `(-9) × 0 = 0` | `[1, -1, 9, 0, 0]` |
| 1 | 0 | `(-1) × 0 = 0` | `0 × 1 = 0` | `[1, 0, 9, 0, 0]` |
| 0 | 0 | `1 × 0 = 0` | `0 × (-1) = 0` | `[0, 0, 9, 0, 0]` |

**Result:** `[0, 0, 9, 0, 0]` ✅

#### Time and Space Complexity — Optimized

| | Complexity | Reasoning |
|---|---|---|
| **Time** | **O(N)** | We make exactly two passes through the array — one left-to-right and one right-to-left. Each pass does `N` iterations with `O(1)` work per iteration. Total: `O(N) + O(N) = O(N)`. |
| **Space** | **O(1)** | We only use the `answer` array (which the problem says doesn't count as extra space) and two single variables (`leftProduct`, `rightProduct`). No additional arrays or data structures needed. |

---

### Comparison: Brute Force vs Optimized

| | Brute Force | Optimized (Prefix & Suffix) |
|---|---|---|
| **Time** | O(N²) | **O(N)** ✅ |
| **Space** | O(1) | **O(1)** ✅ |
| **Approach** | For each element, loop through the entire array to multiply all other elements. | Two passes: first builds left products, second multiplies in right products. |
| **Efficiency** | Redundant work — recalculates overlapping products for every index. | Elegant and efficient — each element is visited exactly twice total. |
| **Division?** | No division used ✅ | No division used ✅ |
