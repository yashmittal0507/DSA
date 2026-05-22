### [Maximum Product Subarray: LeetCode 152](https://leetcode.com/problems/maximum-product-subarray/)

---

## Understanding the Problem

Given an integer array `nums`, find a **contiguous subarray** (containing at least one number) that has the **largest product**, and return that product.

**Key words:**
- **"contiguous subarray"** — elements must be next to each other (no skipping!)
- **"product"** — we are multiplying, NOT adding (this changes everything!)

**Constraints:**
- `1 <= nums.length <= 2 * 10^4`
- `-10 <= nums[i] <= 10`
- The product of any subarray fits in a 32-bit integer.

---

### Examples from LeetCode

**Example 1:** `nums = [2, 3, -2, 4]` → Output: **6**
- The subarray `[2, 3]` has the largest product: `2 × 3 = 6`
- Why not `[2, 3, -2, 4]`? Because `2 × 3 × -2 × 4 = -48` (negative!)

**Example 2:** `nums = [-2, 0, -1]` → Output: **0**
- Possible subarrays and their products:
  - `[-2]` → -2
  - `[-2, 0]` → 0
  - `[-2, 0, -1]` → 0
  - `[0]` → 0
  - `[0, -1]` → 0
  - `[-1]` → -1
- The best we can get is **0**
- Why not `[-2, -1] = 2`? Because `[-2, -1]` is **NOT a subarray** — there's a `0` between them! A subarray must be contiguous.

**Example 3:** `nums = [-2, 3, -4]` → Output: **24**
- The entire array `[-2, 3, -4]` has the largest product: `-2 × 3 × -4 = 24`
- Two negatives multiply to give a positive! `-2 × 3 = -6`, then `-6 × -4 = 24`
- This is the example that shows **why tracking the minimum (most negative) product matters** — the `-6` looks bad, but it becomes the best answer when multiplied by another negative!

---

## Why is this problem tricky? (The key insight you MUST understand)

If you've solved **Maximum Subarray (Sum)**, you might think: "Just use Kadane's algorithm but replace `+` with `×`!"

**That does NOT work. Here's why:**

### With addition (Maximum Subarray Sum):
- Adding a negative number **always makes the sum smaller**
- So if the running sum goes negative, you simply restart from the current element
- You only need to track the **maximum** running sum

### With multiplication (Maximum Product Subarray):
- Multiplying by a negative number **flips the sign**!
- A very negative product × a negative number = a very **positive** product!
- So you can't just throw away negative products — they might become the best answer later!

#### Example that shows why:

```
nums = [-2, 3, -4]

If we only track max product:
  Index 0: max = -2
  Index 1: max(-2 × 3, 3) = max(-6, 3) = 3
  Index 2: max(3 × -4, -4) = max(-12, -4) = -4
  
  Answer: 3  ❌  WRONG!

The REAL answer is: -2 × 3 × -4 = 24  ✅

What happened? At index 1, the minimum product was -6.
At index 2, that -6 × -4 = 24 → the actual maximum!
We lost the -6 because we were only tracking the maximum.
```

> **💡 KEY INSIGHT:** In multiplication, today's **minimum** (most negative) product can become tomorrow's **maximum** product — if multiplied by another negative number! So we must track **BOTH** the running maximum AND running minimum at every position.

---

## Brute Force Approach

### Idea

Try **every possible subarray**, compute its product, and keep the maximum.

A subarray is defined by a **start index** and an **end index**. So:
- Fix a start index `i`
- Try every end index `j` from `i` to `n-1`
- Compute the product of `nums[i..j]`
- Track the overall maximum product

### Algorithm (Brute Force)

```
maxProduct = nums[0]

for i = 0 to n-1:                    // pick start of subarray
    currentProduct = 1
    for j = i to n-1:                // extend subarray one element at a time
        currentProduct = currentProduct × nums[j]
        maxProduct = max(maxProduct, currentProduct)

return maxProduct
```

> **Why start `maxProduct` at `nums[0]` and not `0`?**
> Because all elements could be negative! If `nums = [-3]`, the answer is `-3`, not `0`.

### Code — Brute Force (JavaScript)

```javascript
var maxProduct = function(nums) {
    let maxProd = nums[0];
    
    for (let i = 0; i < nums.length; i++) {
        let currentProduct = 1;
        for (let j = i; j < nums.length; j++) {
            currentProduct *= nums[j];
            maxProd = Math.max(maxProd, currentProduct);
        }
    }
    
    return maxProd;
};
```

### Code — Brute Force (Python)

```python
def maxProduct(nums):
    max_prod = nums[0]
    
    for i in range(len(nums)):
        current_product = 1
        for j in range(i, len(nums)):
            current_product *= nums[j]
            max_prod = max(max_prod, current_product)
    
    return max_prod
```

**Time Complexity:** O(n²) — two nested loops
**Space Complexity:** O(1) — no extra space

---

## Dry Run (Brute Force): `nums = [2, 3, -2, 4]`

Expected answer: **6**

> We try every subarray starting at each index, keep a running product, and track the max.

---

### Starting at i = 0:

| j | Subarray | currentProduct | maxProd |
|---|----------|---------------|---------|
| 0 | `[2]` | 1 × 2 = **2** | max(-∞, 2) = **2** |
| 1 | `[2, 3]` | 2 × 3 = **6** | max(2, 6) = **6** |
| 2 | `[2, 3, -2]` | 6 × -2 = **-12** | max(6, -12) = **6** |
| 3 | `[2, 3, -2, 4]` | -12 × 4 = **-48** | max(6, -48) = **6** |

---

### Starting at i = 1:

| j | Subarray | currentProduct | maxProd |
|---|----------|---------------|---------|
| 1 | `[3]` | 1 × 3 = **3** | max(6, 3) = **6** |
| 2 | `[3, -2]` | 3 × -2 = **-6** | max(6, -6) = **6** |
| 3 | `[3, -2, 4]` | -6 × 4 = **-24** | max(6, -24) = **6** |

---

### Starting at i = 2:

| j | Subarray | currentProduct | maxProd |
|---|----------|---------------|---------|
| 2 | `[-2]` | 1 × -2 = **-2** | max(6, -2) = **6** |
| 3 | `[-2, 4]` | -2 × 4 = **-8** | max(6, -8) = **6** |

---

### Starting at i = 3:

| j | Subarray | currentProduct | maxProd |
|---|----------|---------------|---------|
| 3 | `[4]` | 1 × 4 = **4** | max(6, 4) = **6** |

---

### **Final Answer: maxProd = 6** ✅ (from subarray `[2, 3]`)

> We checked all 10 subarrays. The brute force works but is slow — O(n²). For large arrays (up to 20,000 elements), we need something better.

---

## Optimized Approach: Track Both Max and Min (O(n))

### Let's build this algorithm step by step (don't skip ahead!)

Instead of throwing the algorithm at you, let's **discover it together** by starting from what you already know and fixing problems as they come up.

---

### Step 1: Start from what you know — Kadane's Algorithm (for sums)

You've already solved **Maximum Subarray (Sum)**. In that problem, at each element you ask:

> "Should I **extend** the previous subarray, or **start fresh** here?"

```
curMax = max(nums[i], curMax + nums[i])
```

Only 2 choices. Simple. This works because with addition:
- Adding a positive → sum gets bigger ✅
- Adding a negative → sum gets smaller ❌
- So the running max tells you everything you need

**Can we do the same thing for products?** Let's try:

```
curMax = max(nums[i], curMax × nums[i])
```

Let's test this on `nums = [-2, 3, -4]` (expected answer: **24**):

```
Index 0: curMax = -2,             result = -2
Index 1: curMax = max(3, -2×3) = max(3, -6) = 3,     result = 3
Index 2: curMax = max(-4, 3×-4) = max(-4, -12) = -4,  result = 3  ❌ WRONG!
```

**Answer: 3** ❌ — but the correct answer is **24** (`-2 × 3 × -4`)!

What went wrong? At index 1, the product `[-2, 3] = -6` looked terrible, so we threw it away. But at index 2, that `-6 × -4 = 24` would have been amazing! **We lost it because we only kept the maximum.**

---

### Step 2: The "negative flip" problem — why products are different from sums

With **sums**: a negative running total is always bad. It can never help you later.

With **products**: a negative running product **CAN help you later** — if you encounter another negative number!

```
negative × negative = positive!
```

Think of it like this:
> Imagine you're carrying a debt of -6. In addition, that debt only grows worse.
> But in multiplication, if you hit a -4, that debt FLIPS: -6 × -4 = +24! 🎉

**So we can't throw away negative products.** We need to remember them.

---

### Step 3: The fix — track BOTH the maximum AND minimum product

Here's the key idea:

> At each position, keep track of TWO things:
> - `curMax` = the **largest** product of any subarray **ending here**
> - `curMin` = the **smallest** (most negative) product of any subarray **ending here**

**Why?**
- `curMax` is our current best candidate for the answer
- `curMin` is our "secret weapon" — if we hit a negative number next, `curMin × negative` could become the new `curMax`!

---

### Step 4: At each element, what are our choices?

When we arrive at `nums[i]`, we need to figure out:
- What's the **new curMax** (best product ending at index `i`)?
- What's the **new curMin** (worst product ending at index `i`)?

**For the new curMax, we pick the BIGGEST of these 3 options:**

| Choice | What it means | When is it the best? |
|--------|--------------|---------------------|
| `nums[i]` | Start a brand new subarray here | When previous products are all garbage |
| `curMax × nums[i]` | Extend the best previous subarray | When nums[i] is positive (positive × positive = bigger positive) |
| `curMin × nums[i]` | Extend the worst previous subarray | When nums[i] is negative (negative × negative = positive!) |

**For the new curMin, we pick the SMALLEST of these 3 options:**

| Choice | What it means | When is it the best? |
|--------|--------------|---------------------|
| `nums[i]` | Start a brand new subarray here | When previous products are all positive |
| `old curMax × nums[i]` | Extend the best previous subarray | When nums[i] is negative (positive × negative = most negative) |
| `curMin × nums[i]` | Extend the worst previous subarray | When nums[i] is positive (negative × positive = stays negative) |

> **💡 Notice:** For curMin, we need `old curMax × nums[i]` — not the updated curMax! That's why we save it in a `temp` variable before updating. More on this below.

---

### Step 5: Let's verify this with our failing example

`nums = [-2, 3, -4]` (expected: **24**)

**Index 0 (initialization):**
```
curMax = -2,  curMin = -2,  result = -2
```

**Index 1: nums[1] = 3**
```
New curMax = max(3,  -2 × 3,  -2 × 3) = max(3, -6, -6) = 3    ← start fresh [3]
New curMin = min(3,  -2 × 3,  -2 × 3) = min(3, -6, -6) = -6   ← extend [-2, 3] = -6

curMax = 3,  curMin = -6,  result = 3
```

> **curMin = -6** — this looks bad, but we're keeping it! 🕐 Waiting for its moment...

**Index 2: nums[2] = -4**
```
New curMax = max(-4,  3 × -4,  -6 × -4) = max(-4, -12, 24) = 24  ← 🎉 -6 × -4 = 24!
New curMin = min(-4,  3 × -4,  -6 × -4) = min(-4, -12, 24) = -12

curMax = 24,  curMin = -12,  result = 24
```

> **curMin's moment came!** The -6 we saved at index 1 multiplied by -4 gave us **24** — the correct answer! ✅

**If we had only tracked curMax (like Kadane's), we would have lost the -6 and gotten 3 instead of 24.**

---

### Step 6: Why do we need `temp` (saving old curMax)?

Look at the formulas again:
```
curMax = max(nums[i], curMax × nums[i], curMin × nums[i])      ← we update curMax FIRST
curMin = min(nums[i], ??? × nums[i], curMin × nums[i])         ← then we compute curMin
```

For curMin, one of the choices is `old curMax × nums[i]`. But we already **overwrote** curMax in the line above! The old value is gone!

**Solution:** Save it before overwriting: `temp = curMax`

**Let's see what goes wrong WITHOUT temp:**

Using `nums = [2, 3, -2, 4]` at **index 2** (`nums[i] = -2`):

```
Before this step:  curMax = 6 (from [2,3]),  curMin = 3 (from [3])
```

We compute curMax first:
```
curMax = max(-2, 6 × -2, 3 × -2) = max(-2, -12, -6) = -2     ← curMax is NOW -2
```

Now for curMin — **WITHOUT temp:**
```
curMin = min(-2, curMin × -2) = min(-2, 3 × -2) = min(-2, -6) = -6    ❌
```
We only considered 2 choices. We missed `old curMax × nums[i]` = `6 × -2 = -12`!

**WITH temp:**
```
temp = 6   (saved before curMax was overwritten)
curMin = min(-2, temp × -2, curMin × -2) = min(-2, 6 × -2, 3 × -2) = min(-2, -12, -6) = -12    ✅
```

| | curMin | Correct? |
|---|--------|---------|
| Without temp | -6 | ❌ Missed the -12 |
| With temp | -12 | ✅ Captured the true minimum |

**Why -12 matters:** If a future element is `-2`, then `-12 × -2 = 24` but `-6 × -2 = 12`. Wrong curMin → wrong final answer!

---

### Step 7: What about zeros?

If `nums[i] = 0`:
```
curMax × 0 = 0,  curMin × 0 = 0,  nums[i] = 0

curMax = max(0, 0, 0) = 0     ← resets to 0
curMin = min(0, 0, 0) = 0     ← resets to 0
```

A zero **breaks** the product chain — any subarray containing `0` has product `0`. The `max(nums[i], ...)` naturally handles this by "starting fresh" at the next element.

---

### Putting it all together — The Complete Algorithm

```
Initialize:
    curMax = nums[0]     ← max product ending at current position
    curMin = nums[0]     ← min product ending at current position
    result = nums[0]     ← global best answer

For each element nums[i] from index 1 onwards:
    
    temp = curMax                    ← save old curMax (we need it for curMin)
    
    curMax = max(nums[i],            ← Choice 1: start fresh
                curMax × nums[i],    ← Choice 2: extend the max subarray
                curMin × nums[i])    ← Choice 3: extend the min subarray (negative flip!)
    
    curMin = min(nums[i],            ← Choice 1: start fresh
                temp × nums[i],      ← Choice 2: extend the OLD max subarray
                curMin × nums[i])    ← Choice 3: extend the min subarray
    
    result = max(result, curMax)     ← update global best

Return result
```

### Quick summary of the idea:

> 1. Walk through the array, one element at a time
> 2. At each element, compute the best product ending here (`curMax`) and worst product ending here (`curMin`)
> 3. Each of them = best/worst of 3 choices: start fresh, extend max, extend min
> 4. Keep updating the global `result`
> 5. `curMin` is our "secret weapon" — it saves negative products that can flip to positive later

---

### Code — Optimized (JavaScript)

```javascript
var maxProduct = function(nums) {
    let curMax = nums[0];
    let curMin = nums[0];
    let result = nums[0];

    for (let i = 1; i < nums.length; i++) {
        let temp = curMax;  // save old curMax before overwriting

        curMax = Math.max(nums[i], curMax * nums[i], curMin * nums[i]);
        curMin = Math.min(nums[i], temp * nums[i], curMin * nums[i]);

        result = Math.max(result, curMax);
    }

    return result;
};
```

### Code — Optimized (Python)

```python
def maxProduct(nums):
    cur_max = nums[0]
    cur_min = nums[0]
    result = nums[0]

    for i in range(1, len(nums)):
        temp = cur_max  # save old cur_max before overwriting

        cur_max = max(nums[i], cur_max * nums[i], cur_min * nums[i])
        cur_min = min(nums[i], temp * nums[i], cur_min * nums[i])

        result = max(result, cur_max)

    return result
```

**Time Complexity:** O(n) — single pass through the array
**Space Complexity:** O(1) — only 3 extra variables

---

## Dry Run (Optimized): `nums = [2, 3, -2, 4]`

Expected answer: **6**

> We track `curMax` (max product ending here), `curMin` (min product ending here), and `result` (global best).
> At each step, we pick the best of 3 choices: start fresh, extend max, or extend min.

---

### 🟢 Initialization (index 0):

```
nums[0] = 2

curMax = 2    ← max product ending at index 0
curMin = 2    ← min product ending at index 0
result = 2    ← best so far
```

---

### 🟢 Index 1: nums[1] = 3

We have 3 choices for curMax:
```
Choice 1: Start fresh             → nums[1]          = 3
Choice 2: Extend previous max     → curMax × nums[1] = 2 × 3 = 6
Choice 3: Extend previous min     → curMin × nums[1] = 2 × 3 = 6
```

We have 3 choices for curMin:
```
Choice 1: Start fresh             → nums[1]          = 3
Choice 2: Extend previous max     → temp × nums[1]   = 2 × 3 = 6
Choice 3: Extend previous min     → curMin × nums[1] = 2 × 3 = 6
```

```
temp = curMax = 2                           ← save old curMax

curMax = max(3, 6, 6) = 6                   ← extending [2,3] gives product 6
curMin = min(3, 6, 6) = 3                   ← worst case is just [3]
result = max(2, 6) = 6                      ← new best! 🎉
```

> **What this means:** The best subarray ending at index 1 is `[2, 3]` with product **6**.

---

### 🟢 Index 2: nums[2] = -2

We have 3 choices for curMax:
```
Choice 1: Start fresh             → nums[2]          = -2
Choice 2: Extend previous max     → curMax × nums[2] = 6 × (-2) = -12
Choice 3: Extend previous min     → curMin × nums[2] = 3 × (-2) = -6
```

We have 3 choices for curMin:
```
Choice 1: Start fresh             → nums[2]          = -2
Choice 2: Extend previous max     → temp × nums[2]   = 6 × (-2) = -12
Choice 3: Extend previous min     → curMin × nums[2] = 3 × (-2) = -6
```

```
temp = curMax = 6                           ← save old curMax

curMax = max(-2, -12, -6) = -2             ← best option is start fresh at [-2]
curMin = min(-2, -12, -6) = -12            ← worst is [2, 3, -2] = -12
result = max(6, -2) = 6                    ← no improvement, 6 is still the best
```

> **What this means:** Every subarray ending at index 2 has a negative product. The "best" is just `[-2]`. But we keep `curMin = -12` because if we hit another negative later, `-12 × negative = positive`!

---

### 🟢 Index 3: nums[3] = 4

We have 3 choices for curMax:
```
Choice 1: Start fresh             → nums[3]          = 4
Choice 2: Extend previous max     → curMax × nums[3] = -2 × 4 = -8
Choice 3: Extend previous min     → curMin × nums[3] = -12 × 4 = -48
```

We have 3 choices for curMin:
```
Choice 1: Start fresh             → nums[3]          = 4
Choice 2: Extend previous max     → temp × nums[3]   = -2 × 4 = -8
Choice 3: Extend previous min     → curMin × nums[3] = -12 × 4 = -48
```

```
temp = curMax = -2                          ← save old curMax

curMax = max(4, -8, -48) = 4               ← best option is start fresh at [4]
curMin = min(4, -8, -48) = -48             ← worst is [2, 3, -2, 4] = -48
result = max(6, 4) = 6                     ← no improvement, 6 is still the best
```

> **What this means:** Starting fresh at `[4]` is the best ending at index 3. The global answer remains **6**.

---

### ✅ Loop finished! Final Answer: **result = 6**

### Step-by-Step Summary Table

| Index | nums[i] | temp | curMax | curMin | result | Best subarray ending here |
|-------|---------|------|--------|--------|--------|--------------------------|
| 0 | 2 | — | 2 | 2 | 2 | `[2]` |
| 1 | 3 | 2 | 6 | 3 | **6** | `[2, 3]` |
| 2 | -2 | 6 | -2 | -12 | **6** | `[-2]` (but keeping -12 for later!) |
| 3 | 4 | -2 | 4 | -48 | **6** | `[4]` |

---

## Dry Run (Optimized): `nums = [-2, 0, -1]`

Expected answer: **0**

---

### 🟢 Initialization (index 0):

```
nums[0] = -2

curMax = -2
curMin = -2
result = -2
```

---

### 🟢 Index 1: nums[1] = 0

```
temp = curMax = -2

Choices for curMax:
  Start fresh:       0
  Extend max:        -2 × 0 = 0
  Extend min:        -2 × 0 = 0

curMax = max(0, 0, 0) = 0

Choices for curMin:
  Start fresh:       0
  Extend old max:    -2 × 0 = 0
  Extend min:        -2 × 0 = 0

curMin = min(0, 0, 0) = 0

result = max(-2, 0) = 0
```

> **What this means:** The zero **resets everything**! Both curMax and curMin become 0. Any subarray including `0` has product `0`. This effectively "cuts" the array — subarrays on the left of `0` can't connect to subarrays on the right.

---

### 🟢 Index 2: nums[2] = -1

```
temp = curMax = 0

Choices for curMax:
  Start fresh:       -1
  Extend max:        0 × (-1) = 0
  Extend min:        0 × (-1) = 0

curMax = max(-1, 0, 0) = 0

Choices for curMin:
  Start fresh:       -1
  Extend old max:    0 × (-1) = 0
  Extend min:        0 × (-1) = 0

curMin = min(-1, 0, 0) = -1

result = max(0, 0) = 0
```

---

### ✅ Loop finished! Final Answer: **result = 0**

### Step-by-Step Summary Table

| Index | nums[i] | temp | curMax | curMin | result | Why |
|-------|---------|------|--------|--------|--------|-----|
| 0 | -2 | — | -2 | -2 | -2 | Only element so far |
| 1 | 0 | -2 | 0 | 0 | **0** | Zero resets everything |
| 2 | -1 | 0 | 0 | -1 | **0** | Can't beat 0 from here |

> **Why not `[-2, -1] = 2`?** Because `[-2, -1]` is NOT contiguous — there's a `0` at index 1 between them! A valid subarray must be a continuous slice of the array. `[-2, 0, -1]` is valid but its product is `0`.

---

## Bonus Dry Run: `nums = [-2, 3, -4]` (Shows why tracking min matters!)

Expected answer: **24** (the entire array: `-2 × 3 × -4 = 24`)

---

### 🟢 Initialization (index 0):

```
curMax = -2,  curMin = -2,  result = -2
```

### 🟢 Index 1: nums[1] = 3

```
temp = curMax = -2

curMax = max(3, -2 × 3, -2 × 3) = max(3, -6, -6) = 3         ← start fresh [3]
curMin = min(3, -2 × 3, -2 × 3) = min(3, -6, -6) = -6        ← extend [-2, 3] = -6

result = max(-2, 3) = 3
```

> **Critical moment:** `curMin = -6` from subarray `[-2, 3]`. This looks terrible, but **hold onto it**!

### 🟢 Index 2: nums[2] = -4

```
temp = curMax = 3

curMax = max(-4, 3 × -4, -6 × -4) = max(-4, -12, 24) = 24    ← 🎉 -6 × -4 = 24!
curMin = min(-4, 3 × -4, -6 × -4) = min(-4, -12, 24) = -12

result = max(3, 24) = 24
```

> **🎉 THIS is why we track the minimum!** The curMin of `-6` (from `[-2, 3]`) multiplied by `-4` gave us `24` — the correct answer! If we had only tracked curMax, we would have lost the `-6` and missed the answer entirely.

### ✅ Final Answer: **result = 24**

### Summary Table

| Index | nums[i] | temp | curMax | curMin | result | Key observation |
|-------|---------|------|--------|--------|--------|----------------|
| 0 | -2 | — | -2 | -2 | -2 | |
| 1 | 3 | -2 | 3 | **-6** | 3 | curMin = -6 saved for later! |
| 2 | -4 | 3 | **24** | -12 | **24** | curMin × negative = new max! |

---

## Complexity Comparison — All Approaches

| Approach | Time Complexity | Space Complexity |
|---|---|---|
| Brute Force (two loops) | O(n²) | O(1) |
| **Optimized (track max & min)** | **O(n)** | **O(1)** |

> The optimized approach is better in time while using the same constant space!

---

## Quick Recap — What to Remember

1. **Products behave differently from sums** — negative × negative = positive, so you can't just throw away negative products
2. **Track both `curMax` AND `curMin`** at every position — the min can become the max after multiplying by a negative
3. **Three choices at each step:** start fresh, extend max, extend min → take the best for max, worst for min
4. **Zero resets both** curMax and curMin to 0 (naturally handled by the max/min logic)
5. **Save `temp = curMax`** before updating, because you need the old value when computing curMin
