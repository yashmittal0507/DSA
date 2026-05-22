### [Partition Equal Subset Sum: LeetCode 416](https://leetcode.com/problems/partition-equal-subset-sum/description/)

---

## Understanding the Problem

Given an integer array `nums`, return `true` if you can **partition** the array into **two subsets** such that the **sum of elements in both subsets is equal**.

**Examples from LeetCode:**
- `nums = [1, 5, 11, 5]` → **true** (subsets: `[1, 5, 5]` and `[11]`, both sum to 11)
- `nums = [1, 2, 3, 5]` → **false** (no way to split into two equal-sum subsets)

**Constraints:**
- `1 <= nums.length <= 200`
- `1 <= nums[i] <= 100`

---

## Breaking Down the Problem with an Example

Let's think about this step by step using `nums = [1, 5, 11, 5]`.

### Step 1: What does "equal partition" really mean?

If we split the array into two subsets with equal sum, then:
- Total sum = sum of subset1 + sum of subset2
- If both are equal: total sum = 2 × subset_sum
- So: **subset_sum = total_sum / 2**

For `[1, 5, 11, 5]`: total = 22, so each subset must sum to **11**.

### Step 2: The first quick check

If the total sum is **odd**, we can NEVER split it into two equal integer sums. Return `false` immediately.

Example: `[1, 2, 3, 5]` → total = 11 (odd) → **impossible** → return `false`.

### Step 3: The real question

> **"Can we find a subset of `nums` that sums to exactly `total_sum / 2`?"**

We don't need to find BOTH subsets! If one subset sums to `total/2`, the remaining elements automatically sum to `total/2` too.

So this problem **reduces to**: **"Given an array, can we pick some elements that sum to a target?"** — This is the classic **Subset Sum** problem, which is a variation of the **0/1 Knapsack**!

### Step 4: Why is it 0/1 Knapsack?

For each number in the array, we have exactly **two choices**:
- **Include it** in the subset (pick it → "1")
- **Exclude it** from the subset (skip it → "0")

Each element can be used **at most once** (unlike Coin Change where coins are unlimited). That's what makes it **0/1** Knapsack.

---

## How did we arrive at the Brute Force approach?

### Building intuition with `nums = [1, 5, 11, 5]`, target = 11

Let's try to find a subset that sums to 11 by making include/exclude decisions for each element:

```
Start: target = 11, considering nums[0] = 1
  
  Option A: INCLUDE 1 → remaining target = 11 - 1 = 10
    Now consider nums[1] = 5
      Option A1: INCLUDE 5 → remaining = 10 - 5 = 5
        Now consider nums[2] = 11
          INCLUDE 11 → remaining = 5 - 11 = -6 ❌ (overshot)
          EXCLUDE 11 → remaining = 5
            Now consider nums[3] = 5
              INCLUDE 5 → remaining = 5 - 5 = 0 ✅ FOUND IT! [1, 5, 5]
              
  Option B: EXCLUDE 1 → remaining target = 11
    Now consider nums[1] = 5
      ... and so on
```

**Pattern we see:** At each element, we branch into two paths (include/exclude). This is a **binary decision tree** — perfect for recursion!

### The recursive structure

```
canPartition(index, remaining_target):
    - If remaining_target == 0 → return true (found a valid subset!)
    - If remaining_target < 0  → return false (overshot)
    - If index >= len(nums)    → return false (no more elements to try)
    
    - TRY INCLUDING nums[index]: canPartition(index + 1, remaining_target - nums[index])
    - TRY EXCLUDING nums[index]: canPartition(index + 1, remaining_target)
    
    - Return true if EITHER path returns true
```

**Why `index + 1` and not `index`?** Because each element can be used **only once**. Once we decide to include/exclude `nums[index]`, we move to the next element.

---

## Algorithm (Brute Force Recursion)

### Where does the `target` come from?

Before we start recursing, we need to figure out **what sum to look for**:

1. **Calculate `totalSum`** = sum of all elements in the array
2. **If `totalSum` is odd → return `false` immediately.** You can't split an odd number into two equal integers (e.g., 11 / 2 = 5.5, not possible with integers).
3. **`target = totalSum / 2`** — If we can find ANY subset that sums to exactly `target`, the remaining elements will automatically sum to `target` too (since `totalSum - target = target`). So we only need to find **one** subset.

> Example: `nums = [1, 5, 11, 5]` → totalSum = 22 → target = 22 / 2 = **11**
> We just need to find a subset summing to 11. If we find `[1, 5, 5]` (sum = 11), the leftover `[11]` also sums to 11. ✅

```
function canPartition(nums):
    totalSum = sum of all elements
    if totalSum is odd → return false       ← quick exit: odd sums can never be split equally
    target = totalSum / 2                   ← this is the sum we need ONE subset to reach
    return canFindSubset(0, target)         ← now search for a subset summing to target

function canFindSubset(index, remaining):
    BASE CASES:
    1. if remaining == 0       → return true   (found valid subset!)
    2. if remaining < 0        → return false   (overshot the target)
    3. if index >= len(nums)   → return false   (no elements left)
    
    RECURSIVE CASE:
    include = canFindSubset(index + 1, remaining - nums[index])   ← pick this element
    exclude = canFindSubset(index + 1, remaining)                 ← skip this element
    
    return include OR exclude   ← true if EITHER path works
```

---

## Brute Force Code

### Python

```python
def canPartition(nums):
    total_sum = sum(nums)                    # Step 1: Get total sum
    if total_sum % 2 != 0:                   # Step 2: If odd, impossible
        return False
    target = total_sum // 2                  # Step 3: Each subset must sum to this

    def canFindSubset(index, remaining):
        if remaining == 0:                   # Found a subset that sums to target!
            return True
        if remaining < 0 or index >= len(nums):  # Overshot or no elements left
            return False
        
        # Try including nums[index] OR excluding it
        include = canFindSubset(index + 1, remaining - nums[index])
        exclude = canFindSubset(index + 1, remaining)
        
        return include or exclude            # True if either path works
    
    return canFindSubset(0, target)
```

### Line-by-line explanation

```python
def canPartition(nums):
    total_sum = sum(nums)                    # Calculate total sum of all elements
    if total_sum % 2 != 0:                   # Odd sum can't be split equally → return False
        return False
    target = total_sum // 2                  # Target for one subset = half of total

    def canFindSubset(index, remaining):     # index = current element, remaining = how much more we need
        if remaining == 0:                   # We've picked elements that sum exactly to target
            return True
        if remaining < 0 or index >= len(nums):  # remaining < 0: picked too much; index >= n: no elements left
            return False
        
        include = canFindSubset(index + 1, remaining - nums[index])  # INCLUDE: subtract current element from remaining, move to next
        exclude = canFindSubset(index + 1, remaining)                # EXCLUDE: keep remaining same, move to next
        
        return include or exclude            # If ANY path finds a valid subset, return True
    
    return canFindSubset(0, target)          # Start from index 0, need to find subset summing to target
```

### JavaScript

```javascript
var canPartition = function(nums) {
    const totalSum = nums.reduce((a, b) => a + b, 0);  // Get total sum
    if (totalSum % 2 !== 0) return false;                // Odd sum → impossible
    const target = totalSum / 2;                         // Each subset must sum to this

    const canFindSubset = (index, remaining) => {
        if (remaining === 0) return true;                // Found valid subset
        if (remaining < 0 || index >= nums.length) return false;  // Overshot or exhausted
        
        const include = canFindSubset(index + 1, remaining - nums[index]);  // Include current
        const exclude = canFindSubset(index + 1, remaining);                // Exclude current
        
        return include || exclude;                       // Either path works
    };

    return canFindSubset(0, target);
};
```

**Time Complexity:** O(2^n) — at each element we branch into 2 choices, for n elements.
**Space Complexity:** O(n) — recursion call stack depth.

---

## Dry Run (Brute Force): `nums = [1, 5, 11, 5]`

**Setup:** total = 22, target = 22/2 = **11**. We need to find a subset summing to 11.

> `canFindSubset(index, remaining)` is written as `f(i, rem)` for brevity.

```
f(i, rem) → i = index in nums, rem = remaining target to reach
nums = [1, 5, 11, 5]
```

---

### 🟢 CALL 1: `f(0, 11)` — considering nums[0] = 1

- remaining = 11 ≠ 0, not < 0, index 0 < 4 → no base case hit
- **Branch A (INCLUDE 1):** call `f(1, 11-1)` = `f(1, 10)`
- **Branch B (EXCLUDE 1):** call `f(1, 11)` — we'll come to this later

---

### 🟢 CALL 2: `f(1, 10)` — included 1, now considering nums[1] = 5

- Picked so far: `[1]`, remaining = 10
- **Branch A (INCLUDE 5):** call `f(2, 10-5)` = `f(2, 5)`

---

### 🟢 CALL 3: `f(2, 5)` — considering nums[2] = 11

- Picked so far: `[1, 5]`, remaining = 5
- **Branch A (INCLUDE 11):** call `f(3, 5-11)` = `f(3, -6)`

### 🟢 CALL 4: `f(3, -6)`
- remaining = -6 < 0 ❌ → return **false** (overshot)

#### ⬅️ Back to CALL 3

- Include 11 returned **false**
- **Branch B (EXCLUDE 11):** call `f(3, 5)` — remaining stays 5

### 🟢 CALL 5: `f(3, 5)` — considering nums[3] = 5

- Picked so far: `[1, 5]`, remaining = 5
- **Branch A (INCLUDE 5):** call `f(4, 5-5)` = `f(4, 0)`

### 🟢 CALL 6: `f(4, 0)`
- remaining = 0 ✅ → return **true**! 🎉
- **Subset found: `[1, 5, 5]` sums to 11!**

#### ⬅️ Back to CALL 5
- Include returned **true** → `true or exclude` = **true** (short-circuit, no need to check exclude)

#### ⬅️ Back to CALL 3
- Exclude 11 returned **true** → return **true**

#### ⬅️ Back to CALL 2
- Include 5 returned **true** → return **true** (short-circuit)

#### ⬅️ Back to CALL 1
- Include 1 returned **true** → return **true** (short-circuit, Branch B never explored)

### **Final Answer: `true`** ✅

---

### Summary: Path that found the answer

```
f(0,11) → INCLUDE 1 → f(1,10) → INCLUDE 5 → f(2,5) → EXCLUDE 11 → f(3,5) → INCLUDE 5 → f(4,0) ✅

Subset: [1, 5, 5] → sum = 11 ✅
Remaining: [11] → sum = 11 ✅
```

> 💡 Thanks to short-circuit evaluation (`or`), once we find ONE valid path, we stop exploring. But in the worst case (answer is `false`), ALL paths are explored → O(2^n).

---

## Dry Run (Brute Force): `nums = [1, 2, 3, 5]`

**Setup:** total = 11, which is **odd** → return **false** immediately! ❌

> We don't even need to recurse. The odd-sum check catches this instantly.

---

## Optimized Approach 1: DP (Top-Down Memoization)

### Why is the brute force slow?

The brute force explores **every possible subset** — that's 2^n subsets. For n=200 (max constraint), 2^200 is astronomically large.

### Where are the overlapping subproblems?

Consider `nums = [1, 5, 11, 5]`, target = 11. Multiple paths can reach the **same** `(index, remaining)` state:

```
Path 1: INCLUDE nums[0]=1, INCLUDE nums[1]=5  → f(2, 5)   "at index 2, need 5 more"
Path 2: EXCLUDE nums[0]=1, EXCLUDE nums[1]=5  → f(2, 11)  "at index 2, need 11 more"
```

These are different states, but with **larger arrays**, many paths converge on the same `(index, remaining)`. For example with `nums = [3, 3, 3, 3, ...]`:

```
Path A: INCLUDE nums[0]=3, EXCLUDE nums[1]=3  → f(2, 8)   ← same!
Path B: EXCLUDE nums[0]=3, INCLUDE nums[1]=3  → f(2, 8)   ← same!
```

Both paths reach `f(2, 8)` — "at index 2, still need 8 more." Without memoization, we recompute the **entire subtree** below `f(2, 8)` twice. With memoization, we compute it once and reuse.

### The fix: Memoize results

Every call is uniquely identified by **two inputs**: `(index, remaining)`. We store the result for each pair so we never recompute.

### Why a 2D memo?

```
memo[index][remaining] = true/false/-1

- index can be 0, 1, ..., n-1           → n possible values
- remaining can be 0, 1, ..., target     → target+1 possible values
- Total cells = n × (target + 1)
```

For `nums = [1, 5, 11, 5]`, target = 11: memo is 4 × 12 = 48 cells.

**We initialize every cell to `-1`** (meaning "not computed yet"):
- `-1` → not yet visited
- `true` → a valid subset exists from this state
- `false` → no valid subset exists from this state

### What changes from brute force?

Only **3 lines** are added:

```
// BEFORE the recursive calls — check if we already know the answer
if (memo[index][remaining] !== -1) return memo[index][remaining];  ← cache HIT

// ... same include/exclude logic ...

// AFTER computing — save the answer before returning
memo[index][remaining] = result;    ← save for future use
```

### Algorithm (Top-Down DP)

```
Create a 2D array: memo of size n × (target + 1), filled with -1

function canFindSubset(index, remaining):
    
    BASE CASES (same as brute force):
    1. if remaining == 0       → return true
    2. if remaining < 0        → return false
    3. if index >= n           → return false
    
    MEMO CHECK (new!):
    4. if memo[index][remaining] !== -1  → return it   // already computed!
    
    RECURSIVE CASE (same as brute force):
    include = canFindSubset(index + 1, remaining - nums[index])
    exclude = canFindSubset(index + 1, remaining)
    result = include OR exclude
    
    SAVE TO MEMO (new!):
    memo[index][remaining] = result
    
    return result
```

### Code — Top-Down (Python)

```python
def canPartition(nums):
    total_sum = sum(nums)                        # Step 1: Get total sum
    if total_sum % 2 != 0:                       # Step 2: Odd sum → impossible
        return False
    target = total_sum // 2                      # Step 3: Target for one subset
    n = len(nums)

    # 2D memo: memo[index][remaining], filled with -1 ("not computed yet")
    memo = [[-1] * (target + 1) for _ in range(n)]

    def canFindSubset(index, remaining):
        if remaining == 0:                       # Found a valid subset!
            return True
        if remaining < 0 or index >= n:          # Overshot or exhausted elements
            return False
        if memo[index][remaining] != -1:         # Already computed? Return cached answer
            return memo[index][remaining]

        include = canFindSubset(index + 1, remaining - nums[index])  # Include current
        exclude = canFindSubset(index + 1, remaining)                # Exclude current
        result = include or exclude

        memo[index][remaining] = result          # Save before returning
        return result

    return canFindSubset(0, target)
```

### Line-by-line explanation

```python
def canPartition(nums):
    total_sum = sum(nums)                        # Add all elements to get total
    if total_sum % 2 != 0:                       # If total is odd, can't split equally
        return False
    target = total_sum // 2                      # We need a subset summing to half
    n = len(nums)                                # Number of elements

    # Create n rows × (target+1) columns, all -1
    # memo[i][r] = "can we find a subset from nums[i..n-1] that sums to r?"
    memo = [[-1] * (target + 1) for _ in range(n)]

    def canFindSubset(index, remaining):
        if remaining == 0:                       # We've picked elements that sum to target exactly
            return True
        if remaining < 0 or index >= n:          # remaining<0: overshot; index>=n: no elements left
            return False
        if memo[index][remaining] != -1:         # Check cache: have we solved this before?
            return memo[index][remaining]         # Yes → return saved answer, skip recomputation

        include = canFindSubset(index + 1, remaining - nums[index])  # Pick nums[index], move to next
        exclude = canFindSubset(index + 1, remaining)                # Skip nums[index], move to next
        result = include or exclude              # True if EITHER path finds a valid subset

        memo[index][remaining] = result          # Save result for this (index, remaining) pair
        return result

    return canFindSubset(0, target)              # Start: index 0, need to reach target
```

### Code — Top-Down (JavaScript)

```javascript
var canPartition = function(nums) {
    const totalSum = nums.reduce((a, b) => a + b, 0);
    if (totalSum % 2 !== 0) return false;
    const target = totalSum / 2;
    const n = nums.length;

    // 2D memo: memo[index][remaining], filled with -1
    // Why target + 1? → remaining can be 0, 1, 2, ..., target. That's (target + 1) possible values.
    //                    If we only used `target`, we'd miss index 0 (remaining = 0 case can't be stored).
    //                    Example: target = 11 → we need indices 0 through 11 → array of size 12 = 11 + 1.
    // Why fill with -1? → We need to distinguish 3 states:
    //                      -1    = "not computed yet" (we haven't visited this subproblem)
    //                      true  = "yes, a valid subset exists from this state"
    //                      false = "no, we already checked and no valid subset exists"
    //                    If we filled with `false` instead, we couldn't tell apart "computed and the answer is false"
    //                    from "never computed." We'd recompute `false` results over and over, defeating memoization.
    const memo = Array.from({ length: n }, () => new Array(target + 1).fill(-1));

    const canFindSubset = (index, remaining) => {
        if (remaining === 0) return true;
        if (remaining < 0 || index >= n) return false;   // ← This runs BEFORE the memo check below!
        // 💡 "Wait, won't -1 in memo conflict with remaining < 0?"
        //    No! Because -1 is the VALUE stored inside memo cells, not an index.
        //    `remaining` is used as an ARRAY INDEX: memo[index][remaining].
        //    The `remaining < 0` check above catches negative values BEFORE we ever
        //    try to access memo[index][-1] (which would be an invalid array index).
        //    So by the time we reach the line below, `remaining` is guaranteed to be >= 0.
        if (memo[index][remaining] !== -1) return memo[index][remaining];

        const include = canFindSubset(index + 1, remaining - nums[index]);
        const exclude = canFindSubset(index + 1, remaining);
        const result = include || exclude;

        memo[index][remaining] = result;
        return result;
    };

    return canFindSubset(0, target);
};
```

**Time Complexity:** O(n × target) — each unique `(index, remaining)` computed once.
**Space Complexity:** O(n × target) for memo + O(n) call stack.

---

## Dry Run (Top-Down): `nums = [1, 5, 11, 5]`

### Starting State — All Variables

```
nums = [1, 5, 11, 5]
total_sum = 1 + 5 + 11 + 5 = 22
22 % 2 == 0? YES → continue (not odd)
target = 22 / 2 = 11
n = 4
```

**Initial memo array** (4 rows × 12 columns, all filled with -1):

```
              rem=0  rem=1  rem=2  rem=3  rem=4  rem=5  rem=6  ...  rem=10  rem=11
            ┌──────┬──────┬──────┬──────┬──────┬──────┬──────┬─────┬───────┬───────┐
index=0 [1] │  -1  │  -1  │  -1  │  -1  │  -1  │  -1  │  -1  │ ... │  -1   │  -1   │
            ├──────┼──────┼──────┼──────┼──────┼──────┼──────┼─────┼───────┼───────┤
index=1 [5] │  -1  │  -1  │  -1  │  -1  │  -1  │  -1  │  -1  │ ... │  -1   │  -1   │
            ├──────┼──────┼──────┼──────┼──────┼──────┼──────┼─────┼───────┼───────┤
index=2 [11]│  -1  │  -1  │  -1  │  -1  │  -1  │  -1  │  -1  │ ... │  -1   │  -1   │
            ├──────┼──────┼──────┼──────┼──────┼──────┼──────┼─────┼───────┼───────┤
index=3 [5] │  -1  │  -1  │  -1  │  -1  │  -1  │  -1  │  -1  │ ... │  -1   │  -1   │
            └──────┴──────┴──────┴──────┴──────┴──────┴──────┴─────┴───────┴───────┘

-1 means "not computed yet"
```

**How to read:** `memo[1][10]` means "from index 1 onwards (nums[1..3]), can we find a subset summing to 10?"

> `canFindSubset(index, remaining)` is written as `f(i, rem)` for brevity.

**First call:** `f(0, 11)` → "starting from index 0, can we find a subset summing to 11?"

---

### 🟢 CALL 1: `f(0, 11)` — considering nums[0] = 1

- **index = 0, remaining = 11**
- Base case checks: remaining == 0? NO. remaining < 0? NO. index >= 4? NO.
- **Check memo[0][11]:** -1 → not computed yet, proceed
- **INCLUDE nums[0]=1:** call `f(1, 11-1)` = `f(1, 10)`

---

### 🟢 CALL 2: `f(1, 10)` — considering nums[1] = 5

- **index = 1, remaining = 10**
- Picked so far: `[1]`
- Base case checks: all NO
- **Check memo[1][10]:** -1 → not computed yet, proceed
- **INCLUDE nums[1]=5:** call `f(2, 10-5)` = `f(2, 5)`

---

### 🟢 CALL 3: `f(2, 5)` — considering nums[2] = 11

- **index = 2, remaining = 5**
- Picked so far: `[1, 5]`
- Base case checks: all NO
- **Check memo[2][5]:** -1 → not computed yet, proceed
- **INCLUDE nums[2]=11:** call `f(3, 5-11)` = `f(3, -6)`

### 🟢 CALL 4: `f(3, -6)`

- **index = 3, remaining = -6**
- Base case: remaining < 0 ❌ → return **false**
- (No memo access — remaining is negative, base case returns before memo check)

#### ⬅️ Back to CALL 3 (index=2, rem=5)

- `include = false` (from CALL 4)
- **EXCLUDE nums[2]=11:** call `f(3, 5)` — remaining stays 5

### 🟢 CALL 5: `f(3, 5)` — considering nums[3] = 5

- **index = 3, remaining = 5**
- Picked so far: `[1, 5]` (skipped 11)
- Base case checks: all NO
- **Check memo[3][5]:** -1 → not computed yet, proceed
- **INCLUDE nums[3]=5:** call `f(4, 5-5)` = `f(4, 0)`

### 🟢 CALL 6: `f(4, 0)`

- **index = 4, remaining = 0**
- Base case: remaining == 0 ✅ → return **true**! 🎉
- **Subset found: `[1, 5, 5]` sums to 11!**

#### ⬅️ Back to CALL 5 (index=3, rem=5)

- `include = true` (from CALL 6)
- Short-circuit: `result = true or exclude` → **true** (no need to compute exclude)
- 💾 **Save:** `memo[3][5] = true`

```
              rem=0  rem=1  rem=2  rem=3  rem=4  rem=5  rem=6  ...  rem=10  rem=11
            ┌──────┬──────┬──────┬──────┬──────┬──────┬──────┬─────┬───────┬───────┐
index=0 [1] │  -1  │  -1  │  -1  │  -1  │  -1  │  -1  │  -1  │ ... │  -1   │  -1   │
            ├──────┼──────┼──────┼──────┼──────┼──────┼──────┼─────┼───────┼───────┤
index=1 [5] │  -1  │  -1  │  -1  │  -1  │  -1  │  -1  │  -1  │ ... │  -1   │  -1   │
            ├──────┼──────┼──────┼──────┼──────┼──────┼──────┼─────┼───────┼───────┤
index=2 [11]│  -1  │  -1  │  -1  │  -1  │  -1  │  -1  │  -1  │ ... │  -1   │  -1   │
            ├──────┼──────┼──────┼──────┼──────┼──────┼──────┼─────┼───────┼───────┤
index=3 [5] │  -1  │  -1  │  -1  │  -1  │  -1  │ TRUE │  -1  │ ... │  -1   │  -1   │
            └──────┴──────┴──────┴──────┴──────┴──────┴──────┴─────┴───────┴───────┘
                                                  ↑ memo[3][5] = true
```

- → return **true**

#### ⬅️ Back to CALL 3 (index=2, rem=5)

- `include = false` (from CALL 4, tried including 11)
- `exclude = true` (from CALL 5, skipped 11)
- `result = false or true` = **true**
- 💾 **Save:** `memo[2][5] = true`

```
              rem=0  rem=1  rem=2  rem=3  rem=4  rem=5  rem=6  ...  rem=10  rem=11
            ┌──────┬──────┬──────┬──────┬──────┬──────┬──────┬─────┬───────┬───────┐
index=0 [1] │  -1  │  -1  │  -1  │  -1  │  -1  │  -1  │  -1  │ ... │  -1   │  -1   │
            ├──────┼──────┼──────┼──────┼──────┼──────┼──────┼─────┼───────┼───────┤
index=1 [5] │  -1  │  -1  │  -1  │  -1  │  -1  │  -1  │  -1  │ ... │  -1   │  -1   │
            ├──────┼──────┼──────┼──────┼──────┼──────┼──────┼─────┼───────┼───────┤
index=2 [11]│  -1  │  -1  │  -1  │  -1  │  -1  │ TRUE │  -1  │ ... │  -1   │  -1   │  ← NEW
            ├──────┼──────┼──────┼──────┼──────┼──────┼──────┼─────┼───────┼───────┤
index=3 [5] │  -1  │  -1  │  -1  │  -1  │  -1  │ TRUE │  -1  │ ... │  -1   │  -1   │
            └──────┴──────┴──────┴──────┴──────┴──────┴──────┴─────┴───────┴───────┘
                                                  ↑ memo[2][5] = true
```

- → return **true**

#### ⬅️ Back to CALL 2 (index=1, rem=10)

- `include = true` (from CALL 3)
- Short-circuit: `result = true or exclude` → **true**
- 💾 **Save:** `memo[1][10] = true`

```
              rem=0  rem=1  rem=2  rem=3  rem=4  rem=5  rem=6  ...  rem=10  rem=11
            ┌──────┬──────┬──────┬──────┬──────┬──────┬──────┬─────┬───────┬───────┐
index=0 [1] │  -1  │  -1  │  -1  │  -1  │  -1  │  -1  │  -1  │ ... │  -1   │  -1   │
            ├──────┼──────┼──────┼──────┼──────┼──────┼──────┼─────┼───────┼───────┤
index=1 [5] │  -1  │  -1  │  -1  │  -1  │  -1  │  -1  │  -1  │ ... │ TRUE  │  -1   │  ← NEW
            ├──────┼──────┼──────┼──────┼──────┼──────┼──────┼─────┼───────┼───────┤
index=2 [11]│  -1  │  -1  │  -1  │  -1  │  -1  │ TRUE │  -1  │ ... │  -1   │  -1   │
            ├──────┼──────┼──────┼──────┼──────┼──────┼──────┼─────┼───────┼───────┤
index=3 [5] │  -1  │  -1  │  -1  │  -1  │  -1  │ TRUE │  -1  │ ... │  -1   │  -1   │
            └──────┴──────┴──────┴──────┴──────┴──────┴──────┴─────┴───────┴───────┘
                                                                      ↑ memo[1][10] = true
```

- → return **true**

#### ⬅️ Back to CALL 1 (index=0, rem=11)

- `include = true` (from CALL 2)
- Short-circuit: `result = true or exclude` → **true**
- 💾 **Save:** `memo[0][11] = true`

```
              rem=0  rem=1  rem=2  rem=3  rem=4  rem=5  rem=6  ...  rem=10  rem=11
            ┌──────┬──────┬──────┬──────┬──────┬──────┬──────┬─────┬───────┬───────┐
index=0 [1] │  -1  │  -1  │  -1  │  -1  │  -1  │  -1  │  -1  │ ... │  -1   │ TRUE  │  ← NEW
            ├──────┼──────┼──────┼──────┼──────┼──────┼──────┼─────┼───────┼───────┤
index=1 [5] │  -1  │  -1  │  -1  │  -1  │  -1  │  -1  │  -1  │ ... │ TRUE  │  -1   │
            ├──────┼──────┼──────┼──────┼──────┼──────┼──────┼─────┼───────┼───────┤
index=2 [11]│  -1  │  -1  │  -1  │  -1  │  -1  │ TRUE │  -1  │ ... │  -1   │  -1   │
            ├──────┼──────┼──────┼──────┼──────┼──────┼──────┼─────┼───────┼───────┤
index=3 [5] │  -1  │  -1  │  -1  │  -1  │  -1  │ TRUE │  -1  │ ... │  -1   │  -1   │
            └──────┴──────┴──────┴──────┴──────┴──────┴──────┴─────┴───────┴───────┘
                                                                               ↑ memo[0][11] = true
```

- → return **true** ✅ **FINAL ANSWER!**

---

### Summary: All calls traced

| Call | Function | What happened | Result |
|------|----------|--------------|--------|
| 1 | `f(0, 11)` | Include 1, call f(1,10) | true |
| 2 | `f(1, 10)` | Include 5, call f(2,5) | true |
| 3 | `f(2, 5)` | Include 11 → false, Exclude 11 → true | true |
| 4 | `f(3, -6)` | Base case: remaining < 0 | false |
| 5 | `f(3, 5)` | Include 5 → true (short-circuit) | true |
| 6 | `f(4, 0)` | Base case: remaining == 0 | true |

### Final memo state (only 4 of 48 cells filled!)

| Memo Cell | Meaning | Value | Why |
|---|---|---|---|
| `memo[3][5]` | Can nums[3..] make sum 5? | **true** | nums[3]=5, pick it → remaining=0 ✅ |
| `memo[2][5]` | Can nums[2..] make sum 5? | **true** | Skip 11, then nums[3]=5 works |
| `memo[1][10]` | Can nums[1..] make sum 10? | **true** | Pick 5, then f(2,5) is true |
| `memo[0][11]` | Can nums[0..] make sum 11? | **true** | Pick 1, then f(1,10) is true |

> 💡 Only 4 out of 48 cells were filled! The rest stayed as `-1` (never needed). That's the beauty of top-down — it only computes what's actually needed, unlike bottom-up which fills everything.

### Where does memoization save time here?

In this example, we found the answer quickly (short-circuit on the first path). The memo would **really** help in cases where the answer is `false` — the brute force would explore ALL 2^n paths, while memoization caps it at n × target unique states.

| Input | Brute Force Calls | Unique States (with memo) |
|---|---|---|
| n=4, target=11 | Up to 2^4 = 16 | At most 4 × 12 = 48 |
| n=20, target=100 | Up to 2^20 = 1,048,576 | At most 20 × 101 = 2,020 |
| n=200, target=10000 | 2^200 ≈ 10^60 💀 | At most 200 × 10001 = 2,000,200 ✅ |

---

## Optimized Approach 2: DP (Bottom-Up Tabulation)

### From Top-Down to Bottom-Up: What Changes?

In **top-down**, we start with the big problem and break it into smaller ones (recursion going downward).

In **bottom-up**, we flip the direction — we solve the **smallest subproblems first** and build up to the answer. No recursion, no call stack, just loops and an array.

| | Top-Down (Memoization) | Bottom-Up (Tabulation) |
|---|---|---|
| **Direction** | Big → Small (recursive) | Small → Big (iterative) |
| **Data structure** | 2D memo array `[n][target+1]` | 1D dp array `[target+1]` |
| **Recursion?** | Yes (can cause stack overflow) | No (just loops) |
| **Space** | O(n × target) | O(target) ← much less! |

### The 1D DP Array

Instead of tracking `(index, remaining)`, we can ask a simpler question:

> **`dp[j]` = Can we form sum `j` using some subset of the elements processed so far?**

- `dp[0] = true` — we can always make sum 0 (pick nothing)
- For each number `num` in the array, we update: for any sum `j` that we could already make, we can now also make `j + num`

### ⭐ Why iterate RIGHT to LEFT (the most important part)?

This is the **#1 thing** that trips people up.

```
✅ CORRECT (each element used once):        ❌ WRONG (element reused):

for num in nums:                            for num in nums:
    for j in range(target, num-1, -1):          for j in range(num, target+1):
        dp[j] = dp[j] or dp[j - num]               dp[j] = dp[j] or dp[j - num]
```

**Why right-to-left?** Let's see what goes wrong with left-to-right:

Say `nums = [2]`, target = 4, `dp = [T, F, F, F, F]`

**Left-to-right (WRONG):**
```
j=2: dp[2] = dp[2] or dp[0] = F or T = T   → dp = [T, F, T, F, F]
j=4: dp[4] = dp[4] or dp[2] = F or T = T   → dp = [T, F, T, F, T]  ← WRONG! Used 2 twice!
```

`dp[4] = true` means we can make sum 4 with just `[2]`? No! We'd need `[2, 2]` but we only have one 2.

The problem: when we set `dp[2] = true` at j=2, then at j=4 we read that **already-updated** `dp[2]` — effectively using the same element again.

**Right-to-left (CORRECT):**
```
j=4: dp[4] = dp[4] or dp[2] = F or F = F   → dp = [T, F, F, F, F]  (dp[2] is still F — hasn't been updated yet!)
j=2: dp[2] = dp[2] or dp[0] = F or T = T   → dp = [T, F, T, F, F]  ✅ Correct!
```

By going right-to-left, when we read `dp[j - num]`, it still holds the value from the **previous iteration** (before current num was processed). This ensures each element is used at most once — the **0/1 Knapsack** constraint.

> [!IMPORTANT]
> **Remember this rule:** In 0/1 Knapsack problems (each item used at most once), iterate **right-to-left** over the target. In unbounded knapsack (like Coin Change), iterate **left-to-right** (items can be reused).

---

### Algorithm (Bottom-Up DP)

```
1. Calculate totalSum. If odd → return false.
2. target = totalSum / 2
3. Create boolean array dp of size (target + 1), all false
4. Set dp[0] = true  (base case: sum 0 is always achievable)

5. For each num in nums:                              ← OUTER: process one number at a time
     For j from target down to num:                   ← INNER: RIGHT-TO-LEFT to avoid reuse
         dp[j] = dp[j] OR dp[j - num]

6. Return dp[target]
```

---

### Optimized Code — Python

```python
def canPartition(nums):
    total_sum = sum(nums)                        # Step 1: Get total sum
    if total_sum % 2 != 0:                       # Step 2: Odd sum → impossible
        return False
    target = total_sum // 2                      # Step 3: Each subset must sum to this

    dp = [False] * (target + 1)                  # Step 4: dp[j] = "can we make sum j?"
    dp[0] = True                                 # Step 5: Sum 0 is always possible (empty subset)

    for num in nums:                             # Step 6: Process one number at a time
        for j in range(target, num - 1, -1):     # Step 7: Right-to-left to ensure each num used once
            dp[j] = dp[j] or dp[j - num]         # Step 8: Can make j if we could already, OR if we could make j-num

    return dp[target]                            # Step 9: Can we make the target sum?
```

### Line-by-line explanation

```python
def canPartition(nums):
    total_sum = sum(nums)                        # Add all elements: e.g., [1,5,11,5] → 22
    if total_sum % 2 != 0:                       # 22 % 2 = 0, so we continue. If odd, return False immediately
        return False
    target = total_sum // 2                      # 22 // 2 = 11. We need a subset summing to 11

    dp = [False] * (target + 1)                  # Create array of 12 Falses: dp[0..11]
    dp[0] = True                                 # Base case: we can always make sum 0 by picking nothing

    for num in nums:                             # Outer loop: consider each number one by one
        for j in range(target, num - 1, -1):     # Inner loop: go from target DOWN to num (right-to-left)
                                                 # Why down? To prevent using the same number twice (0/1 knapsack)
                                                 # Why stop at num? Because j - num must be >= 0
            dp[j] = dp[j] or dp[j - num]         # dp[j] stays true if it was already true (existing ways without this num)
                                                 # OR becomes true if dp[j-num] was true (we can make j by adding num to a subset that made j-num)

    return dp[target]                            # Final answer: can we make sum = target?
```

### Optimized Code — JavaScript

```javascript
var canPartition = function(nums) {
    const totalSum = nums.reduce((a, b) => a + b, 0);   // Get total sum
    if (totalSum % 2 !== 0) return false;                 // Odd → impossible
    const target = totalSum / 2;                          // Target for one subset

    const dp = new Array(target + 1).fill(false);         // dp[j] = can we make sum j?
    dp[0] = true;                                         // Base case: sum 0 always possible

    for (const num of nums) {                             // Process one number at a time
        for (let j = target; j >= num; j--) {             // Right-to-left (0/1 knapsack)
            dp[j] = dp[j] || dp[j - num];                // Update: can make j with or without this num
        }
    }

    return dp[target];                                    // Can we make target sum?
};
```

**Time Complexity:** O(n × target) where target = sum/2. For constraints: O(200 × 10000) = O(2,000,000) — very fast!
**Space Complexity:** O(target) for the dp array.

---

## Dry Run (Optimized): `nums = [1, 5, 11, 5]`

**Setup:** total = 22, target = 11

```
dp = [T, F, F, F, F, F, F, F, F, F, F, F]
      0  1  2  3  4  5  6  7  8  9 10 11
```

---

### 🔢 Outer Loop — Processing num = 1

Inner loop: j goes from 11 down to 1

**j = 11:** `dp[11] = dp[11] or dp[11-1] = F or dp[10] = F or F = F`
**j = 10:** `dp[10] = dp[10] or dp[9] = F or F = F`
**j = 9:** `dp[9] = F or dp[8] = F`
**j = 8:** `dp[8] = F or dp[7] = F`
**j = 7:** `dp[7] = F or dp[6] = F`
**j = 6:** `dp[6] = F or dp[5] = F`
**j = 5:** `dp[5] = F or dp[4] = F`
**j = 4:** `dp[4] = F or dp[3] = F`
**j = 3:** `dp[3] = F or dp[2] = F`
**j = 2:** `dp[2] = F or dp[1] = F`
**j = 1:** `dp[1] = dp[1] or dp[1-1] = F or dp[0] = F or T = T` ✅

```
dp = [T, T, F, F, F, F, F, F, F, F, F, F]
         ↑ updated! We can make sum 1 using subset [1]
```

**Achievable sums so far:** {0, 1}

---

### 🔢 Outer Loop — Processing num = 5

Inner loop: j goes from 11 down to 5

**j = 11:** `dp[11] = F or dp[11-5] = F or dp[6] = F or F = F`
**j = 10:** `dp[10] = F or dp[5] = F or F = F`
**j = 9:** `dp[9] = F or dp[4] = F or F = F`
**j = 8:** `dp[8] = F or dp[3] = F or F = F`
**j = 7:** `dp[7] = F or dp[2] = F or F = F`
**j = 6:** `dp[6] = F or dp[1] = F or T = T` ✅
**j = 5:** `dp[5] = F or dp[0] = F or T = T` ✅

```
dp = [T, T, F, F, F, T, T, F, F, F, F, F]
                      ↑  ↑ updated!
                      5  6
      Sum 5 = [5], Sum 6 = [1, 5]
```

**Achievable sums so far:** {0, 1, 5, 6}

---

### 🔢 Outer Loop — Processing num = 11

Inner loop: j goes from 11 down to 11 (only j = 11)

**j = 11:** `dp[11] = F or dp[11-11] = F or dp[0] = F or T = T` ✅

```
dp = [T, T, F, F, F, T, T, F, F, F, F, T]
                                        ↑ updated!
                                       11
      Sum 11 = [11]
```

**Achievable sums so far:** {0, 1, 5, 6, 11}

> 💡 dp[11] is already `true`! We could stop here with an early exit optimization, but let's complete the dry run.

---

### 🔢 Outer Loop — Processing num = 5 (second 5)

Inner loop: j goes from 11 down to 5

**j = 11:** `dp[11] = T or dp[6] = T or T = T` (already true)
**j = 10:** `dp[10] = F or dp[5] = F or T = T` ✅
**j = 9:** `dp[9] = F or dp[4] = F or F = F`
**j = 8:** `dp[8] = F or dp[3] = F or F = F`
**j = 7:** `dp[7] = F or dp[2] = F or F = F`
**j = 6:** `dp[6] = T or dp[1] = T or T = T` (already true)
**j = 5:** `dp[5] = T or dp[0] = T or T = T` (already true)

```
dp = [T, T, F, F, F, T, T, F, F, F, T, T]
                                     ↑
                                    10
      Sum 10 = [5, 5]
```

**Achievable sums:** {0, 1, 5, 6, 10, 11}

---

### No more elements. Loop finished!

### **Final Answer: `dp[11] = true`** ✅

We CAN partition `[1, 5, 11, 5]` into two subsets with equal sum!

| dp index | Value | Subset(s) that make this sum |
|---|---|---|
| 0 | T | `[]` (empty) |
| 1 | T | `[1]` |
| 5 | T | `[5]` |
| 6 | T | `[1, 5]` |
| 10 | T | `[5, 5]` |
| 11 | T | `[11]` or `[1, 5, 5]` |

---

## Dry Run (Optimized): `nums = [1, 2, 3, 5]`

**Setup:** total = 1 + 2 + 3 + 5 = 11

**11 is odd → return `false` immediately!** ❌

> No DP needed. The odd-sum check is a powerful early exit.

---

## Complexity Comparison — All Approaches

| Approach | Time Complexity | Space Complexity |
|---|---|---|
| Brute Force (recursion) | O(2^n) — exponential | O(n) call stack |
| Top-Down DP (memoization) | O(n × target) | O(n × target) for memo + stack |
| **Bottom-Up DP (tabulation)** | **O(n × target)** | **O(target)** ← best space! |

> Where `n` = number of elements, `target` = total_sum / 2.

---

## Quick Reference: Partition Equal Subset Sum vs Coin Change

| | Partition Equal Subset Sum | Coin Change 2 |
|---|---|---|
| **Question** | Can we make target sum? (true/false) | How many ways to make amount? (count) |
| **Item usage** | Each element used **at most once** (0/1) | Each coin used **unlimited times** (unbounded) |
| **DP type** | 0/1 Knapsack | Unbounded Knapsack |
| **Inner loop direction** | **Right-to-left** ← (prevents reuse) | **Left-to-right** → (allows reuse) |
| **dp[j] update** | `dp[j] = dp[j] or dp[j-num]` | `dp[j] += dp[j-coin]` |
