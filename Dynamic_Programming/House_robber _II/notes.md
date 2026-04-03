### [Leetcode 213. House Robber II](https://leetcode.com/problems/house-robber-ii/description/)

---

### Algorithm

--- The problem is a variation of the classic House Robber problem, with the added constraint that the first and last houses are now considered adjacent (circular array). This means we cannot rob both the first and last houses simultaneously.

- Now here there can be two cases:
    Case 1: When we start from n=0 to n-2 as we cannot rob the last house if we start from 1st house.

    Case 2: When we start from n=1 to n-1 as we cannot rob the first house if want to rob the last house.

- For the both the Cases we are going to use the same logic as we used in [House Robber I](../House_robber/notes.md#algorithm).

- Final answer will be `Max(Case1, Case2)`.
    
    

### Video Explanation

https://namastedev.com/learn/namaste-dsa/house-robber-ii


### Bottom Up approach

The solution uses the same bottom-up recurrence from House Robber I, but runs it **twice** on two different sub-arrays to handle the circular constraint:
- **Case 1**: houses `[0 ... n-2]` (include first, exclude last)
- **Case 2**: houses `[1 ... n-1]` (exclude first, include last)

Final answer = `Math.max(Case1, Case2)`

---

### Code Explanation (Line by Line)

**TC: O(n) | SC: O(1)**

#### Main function: `rob`

```js
var rob = function (houses) {
    const n = houses.length;
```
- Store total number of houses.

```js
    if (n === 1) return houses[0];
```
- **Edge case**: only 1 house → no circular constraint, just rob it.

```js
    const firstWay = calcMaxRobbery(0, n - 2, houses);
```
- **Case 1**: Run House Robber I logic on indices `0` to `n-2` (exclude last house).

```js
    const secondWay = calcMaxRobbery(1, n - 1, houses);
```
- **Case 2**: Run House Robber I logic on indices `1` to `n-1` (exclude first house).

```js
    return Math.max(firstWay, secondWay);
```
- Return the maximum of both cases → this guarantees we never rob both the first and last house.

---

#### Helper function: `calcMaxRobbery`

This is the same logic as House Robber I Solution 3 (no explicit base cases), but with configurable `start` and `end`.

```js
const calcMaxRobbery = (start, end, houses) => {
    let previous1 = 0;
    let previous2 = 0;
```
- `previous1` = max robbery up to `i-1`, initialized to 0.
- `previous2` = max robbery up to `i-2`, initialized to 0.

```js
    for (let i = start; i <= end; i++) {
```
- Loop from `start` to `end` (inclusive) — this is what makes it work for sub-arrays.

```js
        let temp = previous1;
```
- Save `previous1` before overwriting.

```js
        const curr = Math.max(previous2 + houses[i], previous1);
```
- **Rob house `i`**: `previous2 + houses[i]` (skip adjacent, add current).
- **Skip house `i`**: keep `previous1`.
- Take the max of both.

```js
        previous1 = curr;
        previous2 = temp;
```
- Shift window forward: `previous1` becomes current answer, `previous2` becomes old `previous1`.

```js
    return previous1
```
- Return the max robbery for this sub-array.

---

### Dry Run

#### Example 1: `nums = [2, 3, 2]`

`n = 3`, `n !== 1` → proceed to both cases.

##### Case 1: `calcMaxRobbery(0, 1, [2, 3, 2])` — houses[0..1] = `[2, 3]`

**Initial**: `previous1 = 0`, `previous2 = 0`

| Step | i | houses[i] | previous2 + houses[i] | previous1 (skip) | curr = max(...) | previous2 (after) | previous1 (after) |
|------|---|-----------|----------------------|------------------|-----------------|-------------------|-------------------|
| 1 | 0 | 2 | 0 + 2 = **2** | **0** | max(2, 0) = **2** | 0 | 2 |
| 2 | 1 | 3 | 0 + 3 = **3** | **2** | max(3, 2) = **3** | 2 | 3 |

**firstWay** = **3**

##### Case 2: `calcMaxRobbery(1, 2, [2, 3, 2])` — houses[1..2] = `[3, 2]`

**Initial**: `previous1 = 0`, `previous2 = 0`

| Step | i | houses[i] | previous2 + houses[i] | previous1 (skip) | curr = max(...) | previous2 (after) | previous1 (after) |
|------|---|-----------|----------------------|------------------|-----------------|-------------------|-------------------|
| 1 | 1 | 3 | 0 + 3 = **3** | **0** | max(3, 0) = **3** | 0 | 3 |
| 2 | 2 | 2 | 0 + 2 = **2** | **3** | max(2, 3) = **3** | 3 | 3 |

**secondWay** = **3**

##### Final: `Math.max(3, 3)` = **3** ✅

---

#### Example 2: `nums = [1, 2, 3, 1]`

`n = 4`, `n !== 1` → proceed to both cases.

##### Case 1: `calcMaxRobbery(0, 2, [1, 2, 3, 1])` — houses[0..2] = `[1, 2, 3]`

**Initial**: `previous1 = 0`, `previous2 = 0`

| Step | i | houses[i] | previous2 + houses[i] | previous1 (skip) | curr = max(...) | previous2 (after) | previous1 (after) |
|------|---|-----------|----------------------|------------------|-----------------|-------------------|-------------------|
| 1 | 0 | 1 | 0 + 1 = **1** | **0** | max(1, 0) = **1** | 0 | 1 |
| 2 | 1 | 2 | 0 + 2 = **2** | **1** | max(2, 1) = **2** | 1 | 2 |
| 3 | 2 | 3 | 1 + 3 = **4** | **2** | max(4, 2) = **4** | 2 | 4 |

**firstWay** = **4**

##### Case 2: `calcMaxRobbery(1, 3, [1, 2, 3, 1])` — houses[1..3] = `[2, 3, 1]`

**Initial**: `previous1 = 0`, `previous2 = 0`

| Step | i | houses[i] | previous2 + houses[i] | previous1 (skip) | curr = max(...) | previous2 (after) | previous1 (after) |
|------|---|-----------|----------------------|------------------|-----------------|-------------------|-------------------|
| 1 | 1 | 2 | 0 + 2 = **2** | **0** | max(2, 0) = **2** | 0 | 2 |
| 2 | 2 | 3 | 0 + 3 = **3** | **2** | max(3, 2) = **3** | 2 | 3 |
| 3 | 3 | 1 | 2 + 1 = **3** | **3** | max(3, 3) = **3** | 3 | 3 |

**secondWay** = **3**

##### Final: `Math.max(4, 3)` = **4** ✅

---

### Complexity Analysis

| | Time Complexity | Space Complexity | Notes |
|--|----------------|-----------------|-------|
| `rob` | O(n) | O(1) | Calls `calcMaxRobbery` twice → 2 × O(n) = O(n) |
| `calcMaxRobbery` | O(n) | O(1) | Same as House Robber I Solution 3 (two-variable approach) |

> **Key insight**: By splitting the circular problem into two linear sub-problems and taking the max, we reduce House Robber II to two runs of House Robber I.

