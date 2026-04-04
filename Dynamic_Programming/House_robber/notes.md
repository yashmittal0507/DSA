### [Leetcode 198. House Robber](https://leetcode.com/problems/house-robber/description/)

---

### Algorithm

--- Since it is a optmization problem so we can think of applying Greedy algorithm. but it will not work here since we cannot rob adjacent houses and suppose if adjacent houses have highest value then greedy will fail.

- lets take an example: `nums = [2,7,9,3,1]`

if I need to find out maximum robbery till the last house ie. n=4 in this case , there can be 2 scenarios:

    1. calculate the robbery till i=2 and add the robbery amount at i=4 ie. nums[4]
    or
    2. calculate the robbery till i=3 and and exclude the robbery at i=4 ie. nums[4]
    
    so the formula becomes:

    maxRobbery(i) = Math.max(maxRobbery(i-2) + nums[i], maxRobbery(i-1))

    Base case 1: maximum robbery that can be done till 0th index is nums[0]
    Base case 2: maximum robbery that can be done till 1st index is max(nums[0], nums[1])
    

### Video Explanation

https://namastedev.com/learn/namaste-dsa/house-robber


### Bottom Up approach

All 3 solutions use the **bottom-up (tabulation)** approach. They build the answer from smallest subproblems (index 0, 1) up to the full array. The key recurrence is:

```
maxRobbery(i) = Math.max(maxRobbery(i-2) + nums[i], maxRobbery(i-1))
```

---

### Code Explanation (Line by Line) for Solution 1

**TC: O(n) | SC: O(n)** — uses an extra `maxRobbery` array

```js
var rob = function (houses) {
```
- Declares the function that takes `houses` (the array of money in each house).

```js
    let n = houses.length;
```
- Stores the total number of houses in `n`.

```js
    let maxRobbery = [houses[0], Math.max(houses[0], houses[1])];
```
- **Base case 1**: `maxRobbery[0] = houses[0]` → max robbery till index 0 is just `houses[0]`.
- **Base case 2**: `maxRobbery[1] = Math.max(houses[0], houses[1])` → max robbery till index 1 is whichever of the first two houses has more money.

```js
    for (let i = 2; i < n; i++) {
```
- Loop from index 2 to `n-1`, filling the DP table.

```js
        maxRobbery[i] = Math.max(maxRobbery[i - 2] + houses[i], maxRobbery[i - 1])
```
- For each house `i`, decide:
  - **Rob house `i`**: take `houses[i]` + best robbery up to `i-2` (skip adjacent).
  - **Skip house `i`**: take best robbery up to `i-1`.
- Store the maximum of both choices.

```js
    return maxRobbery[n - 1]
```
- Return the last element → the maximum robbery possible considering all houses.

---

### Code Explanation (Line by Line) for Solution 2

**TC: O(n) | SC: O(1)** — optimized space, uses two variables instead of array

```js
var robSolution2 = function (houses) {
    let n = houses.length;
```
- Store total number of houses.

```js
    if (n == 1) return houses[0];
```
- **Edge case**: if only 1 house, just rob it and return.

```js
    let p2 = houses[0];
```
- `p2` = max robbery up to index `i-2`. Initially set to `houses[0]` (base case for index 0).

```js
    let p1 = Math.max(houses[0], houses[1]);
```
- `p1` = max robbery up to index `i-1`. Initially the max of first two houses (base case for index 1).

```js
    for (let i = 2; i < n; i++) {
```
- Loop from index 2 onward.

```js
        curr = Math.max(houses[i] + p2, p1);
```
- Compute current max: either rob this house + `p2`, or skip this house and keep `p1`.

```js
        let temp = p1;
        p1 = curr;
        p2 = temp;
```
- Shift the window forward:
  - Save old `p1` into `temp`.
  - `p1` becomes `curr` (new "previous 1").
  - `p2` becomes old `p1` (new "previous 2").

```js
    return p1
```
- After the loop, `p1` holds the answer for the last house.

---

### Code Explanation (Line by Line) for Solution 3

**TC: O(n) | SC: O(1)** — no explicit base cases, starts both pointers at 0

```js
var robSoution3 = function (houses) {
    let n = houses.length;
```
- Store total number of houses.

```js
    let previous1 = 0;
```
- `previous1` = max robbery up to `i-1`. Starts at 0 (no houses robbed yet).

```js
    let previous2 = 0;
```
- `previous2` = max robbery up to `i-2`. Starts at 0.

```js
    for (let i = 0; i < n; i++) {
```
- Loop starts from index **0** (no separate base cases needed).

```js
        let temp = previous1;
```
- Save `previous1` before overwriting.

```js
        curr = Math.max(previous2 + houses[i], previous1);
```
- Decide: rob house `i` (add `houses[i]` to `previous2`) or skip (keep `previous1`).

```js
        previous1 = curr;
        previous2 = temp;
```
- Shift window: `previous1` = current answer, `previous2` = old `previous1`.

```js
    return curr
```
- Return the final computed value.

> **Key difference from Solution 2**: No explicit base cases. By initializing both pointers to 0 and starting the loop at `i=0`, the base cases are handled naturally within the loop iterations.

---

### Dry Run for Solution 1

**`maxRobbery[i] = Math.max(maxRobbery[i-2] + houses[i], maxRobbery[i-1])`**

#### Example 1: `nums = [1, 2, 3, 1]`

| Step | i | houses[i] | maxRobbery[i-2] + houses[i] | maxRobbery[i-1] | maxRobbery[i] | maxRobbery array |
|------|---|-----------|----------------------------|-----------------|---------------|------------------|
| Base | 0 | 1 | — | — | 1 | `[1]` |
| Base | 1 | 2 | — | — | max(1,2) = 2 | `[1, 2]` |
| Loop | 2 | 3 | maxRobbery[0]+3 = 1+3 = **4** | maxRobbery[1] = **2** | max(4, 2) = **4** | `[1, 2, 4]` |
| Loop | 3 | 1 | maxRobbery[1]+1 = 2+1 = **3** | maxRobbery[2] = **4** | max(3, 4) = **4** | `[1, 2, 4, 4]` |

**Return**: `maxRobbery[3]` = **4** ✅

#### Example 2: `nums = [2, 7, 9, 3, 1]`

| Step | i | houses[i] | maxRobbery[i-2] + houses[i] | maxRobbery[i-1] | maxRobbery[i] | maxRobbery array |
|------|---|-----------|----------------------------|-----------------|---------------|------------------|
| Base | 0 | 2 | — | — | 2 | `[2]` |
| Base | 1 | 7 | — | — | max(2,7) = 7 | `[2, 7]` |
| Loop | 2 | 9 | maxRobbery[0]+9 = 2+9 = **11** | maxRobbery[1] = **7** | max(11, 7) = **11** | `[2, 7, 11]` |
| Loop | 3 | 3 | maxRobbery[1]+3 = 7+3 = **10** | maxRobbery[2] = **11** | max(10, 11) = **11** | `[2, 7, 11, 11]` |
| Loop | 4 | 1 | maxRobbery[2]+1 = 11+1 = **12** | maxRobbery[3] = **11** | max(12, 11) = **12** | `[2, 7, 11, 11, 12]` |

**Return**: `maxRobbery[4]` = **12** ✅

---

### Dry Run for Solution 2

**`curr = Math.max(houses[i] + p2, p1)`** — then shift `p2 = old p1`, `p1 = curr`

#### Example 1: `nums = [1, 2, 3, 1]`

**Initial**: `p2 = houses[0] = 1`, `p1 = max(houses[0], houses[1]) = max(1, 2) = 2`

| Step | i | houses[i] | houses[i] + p2 | p1 (skip) | curr = max(...) | p2 (after) | p1 (after) |
|------|---|-----------|---------------|-----------|-----------------|------------|------------|
| 1 | 2 | 3 | 3 + 1 = **4** | **2** | max(4, 2) = **4** | 2 | 4 |
| 2 | 3 | 1 | 1 + 2 = **3** | **4** | max(3, 4) = **4** | 4 | 4 |

**Return**: `p1` = **4** ✅

#### Example 2: `nums = [2, 7, 9, 3, 1]`

**Initial**: `p2 = houses[0] = 2`, `p1 = max(houses[0], houses[1]) = max(2, 7) = 7`

| Step | i | houses[i] | houses[i] + p2 | p1 (skip) | curr = max(...) | p2 (after) | p1 (after) |
|------|---|-----------|---------------|-----------|-----------------|------------|------------|
| 1 | 2 | 9 | 9 + 2 = **11** | **7** | max(11, 7) = **11** | 7 | 11 |
| 2 | 3 | 3 | 3 + 7 = **10** | **11** | max(10, 11) = **11** | 11 | 11 |
| 3 | 4 | 1 | 1 + 11 = **12** | **11** | max(12, 11) = **12** | 11 | 12 |

**Return**: `p1` = **12** ✅

---

### Dry Run for Solution 3

**`curr = Math.max(previous2 + houses[i], previous1)`** — loop starts from `i=0`, no base cases

#### Example 1: `nums = [1, 2, 3, 1]`

**Initial**: `previous1 = 0`, `previous2 = 0`

| Step | i | houses[i] | previous2 + houses[i] | previous1 (skip) | curr = max(...) | previous2 (after) | previous1 (after) |
|------|---|-----------|----------------------|------------------|-----------------|-------------------|-------------------|
| 1 | 0 | 1 | 0 + 1 = **1** | **0** | max(1, 0) = **1** | 0 | 1 |
| 2 | 1 | 2 | 0 + 2 = **2** | **1** | max(2, 1) = **2** | 1 | 2 |
| 3 | 2 | 3 | 1 + 3 = **4** | **2** | max(4, 2) = **4** | 2 | 4 |
| 4 | 3 | 1 | 2 + 1 = **3** | **4** | max(3, 4) = **4** | 4 | 4 |

**Return**: `curr` = **4** ✅

> Notice how steps 1 & 2 naturally produce the same base case values as Solutions 1 & 2: after `i=0` → previous1=1 (same as `maxRobbery[0]=1`), after `i=1` → previous1=2 (same as `maxRobbery[1]=2`).

#### Example 2: `nums = [2, 7, 9, 3, 1]`

**Initial**: `previous1 = 0`, `previous2 = 0`

| Step | i | houses[i] | previous2 + houses[i] | previous1 (skip) | curr = max(...) | previous2 (after) | previous1 (after) |
|------|---|-----------|----------------------|------------------|-----------------|-------------------|-------------------|
| 1 | 0 | 2 | 0 + 2 = **2** | **0** | max(2, 0) = **2** | 0 | 2 |
| 2 | 1 | 7 | 0 + 7 = **7** | **2** | max(7, 2) = **7** | 2 | 7 |
| 3 | 2 | 9 | 2 + 9 = **11** | **7** | max(11, 7) = **11** | 7 | 11 |
| 4 | 3 | 3 | 7 + 3 = **10** | **11** | max(10, 11) = **11** | 11 | 11 |
| 5 | 4 | 1 | 11 + 1 = **12** | **11** | max(12, 11) = **12** | 11 | 12 |

**Return**: `curr` = **12** ✅

---

### Complexity Analysis

| Solution | Time Complexity | Space Complexity | Notes |
|----------|----------------|-----------------|-------|
| Solution 1 | O(n) | O(n) | Uses `maxRobbery` array of size n |
| Solution 2 | O(n) | O(1) | Uses 2 variables (`p1`, `p2`) instead of array |
| Solution 3 | O(n) | O(1) | Same as Solution 2 but no explicit base cases |

> **Takeaway**: Solution 1 → 2 → 3 is a natural progression of **space optimization**. Solution 1 stores the full DP table. Solution 2 observes we only need the last 2 values. Solution 3 further simplifies by eliminating separate base case handling.
