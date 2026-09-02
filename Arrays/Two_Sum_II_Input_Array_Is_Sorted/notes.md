### [Leetcode 167. Two Sum II - Input Array Is Sorted](https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/description/)

---

### Problem Statement

You are given a **1-indexed** array of integers `numbers` that is already sorted in **non-decreasing order**. Find two numbers such that they add up to a specific `target` number. Let these two numbers be `numbers[index1]` and `numbers[index2]`, where `1 <= index1 < index2 <= numbers.length`.

Return the indices of the two numbers, `index1` and `index2`, **added by one**, as an integer array `[index1, index2]` of length 2.

The tests are generated such that there is **exactly one solution**. You may not use the same element twice.

Your solution **must** use only constant extra space.

**Example 1:**
```
Input: numbers = [2,7,11,15], target = 9
Output: [1,2]
Explanation: The sum of 2 and 7 is 9. Therefore, index1 = 1, index2 = 2. We return [1, 2].
```

**Example 2:**
```
Input: numbers = [2,3,4], target = 6
Output: [1,3]
Explanation: The sum of 2 and 4 is 6. Therefore index1 = 1, index2 = 3. We return [1, 3].
```

**Example 3:**
```
Input: numbers = [-1,0], target = -1
Output: [1,2]
Explanation: The sum of -1 and 0 is -1. Therefore index1 = 1, index2 = 2. We return [1, 2].
```

**Constraints:**
- `2 <= numbers.length <= 3 * 10^4`
- `-1000 <= numbers[i] <= 1000`
- `numbers` is sorted in non-decreasing order.
- `-1000 <= target <= 1000`
- The tests are generated such that there is exactly one solution.

---

### Understanding the Problem

You're handed a list of numbers that's already sorted from smallest to largest. Somewhere in that list, exactly two numbers (at two different positions) add up to `target`. Your job is to find *where* those two numbers live — not their values, but their **1-indexed positions** in the array.

The key hint the problem is practically shouting at you is: **"the array is already sorted"**. That's not a random detail — it's what makes an efficient solution possible without needing extra memory (the problem explicitly demands `O(1)` extra space).

---

### Building Intuition Using an Example

Let's take `numbers = [2, 7, 11, 15]` and `target = 9`.

Picture two fingers: one pointing at the **smallest** number (leftmost) and one pointing at the **largest** number (rightmost).

```
numbers:  2    7    11    15
          ↑                ↑
        left              right
```

- Add the numbers under both fingers: `2 + 15 = 17`. That's **too big** — bigger than our target of `9`.
- Since the array is sorted, the only way to get a *smaller* sum is to drop the bigger number. So we move the `right` finger one step to the left (to `11`).

```
numbers:  2    7    11    15
          ↑          ↑
        left        right
```

- Add again: `2 + 11 = 13`. Still too big. Move `right` one more step left (to `7`).

```
numbers:  2    7    11    15
          ↑    ↑
        left  right
```

- Add again: `2 + 7 = 9`. That's exactly our target! We found it — index positions `0` and `1` (0-indexed), which become `1` and `2` once we add 1 for the 1-indexed answer the problem wants.

**Why does moving a single finger at a time work?** Because the array is sorted:
- If the current sum is **too large**, the *only* way to shrink it is to swap out the larger of the two numbers for a smaller one — so we move `right` inward (`right--`).
- If the current sum is **too small**, the *only* way to grow it is to swap out the smaller of the two numbers for a bigger one — so we move `left` inward (`left++`).

This lets the two fingers "walk toward each other," and since neither finger ever needs to backtrack, we only ever take at most `n` total steps.

**Brute Force Idea:** If we didn't trust this two-pointer trick, we could just try **every possible pair** of numbers (ignoring the fact that the array is sorted) and check if any pair sums to `target`. This is the classic nested-loop approach — reliable, but it does a lot of unnecessary work since it never takes advantage of the sorted order.

**Optimized (Two Pointer) Idea:** Exactly what we just walked through — start with one pointer at each end and let the sorted order guide which pointer moves, narrowing the search window by one element every single step.

---

### Brute Force Approach — Recursion

The recursive version simply checks every pair `(i, j)` with `i < j`, one at a time, completely ignoring that the array happens to be sorted — exactly like the optimized solution's logic of "check a pair, then move on," just without the smart pruning that lets us skip huge chunks of pairs.

#### Algorithm Steps

1. Define `solve(i, j)`, which checks the pair `(numbers[i], numbers[j])` and then continues the search if it isn't a match.
2. **Base case:** If `i === n - 1` (we've exhausted every possible first index), there's nothing left to try — return `[]`.
3. If `j === n` (we've checked every second index for the current `i`), move on to the next first index: call `solve(i + 1, i + 2)`.
4. If `numbers[i] + numbers[j] === target`, we found our answer — return `[i + 1, j + 1]` (converting to 1-indexed positions).
5. Otherwise, this pair didn't work — check the next one: `solve(i, j + 1)`.
6. Kick off the search with `solve(0, 1)` (the very first possible pair).

#### Code

```js
var twoSum = function(numbers, target) {
    const n = numbers.length;

    function solve(i, j) {
        // No more valid first index left to try
        if (i === n - 1) return [];

        // Checked every second index for this i — move to the next i
        if (j === n) return solve(i + 1, i + 2);

        if (numbers[i] + numbers[j] === target) {
            return [i + 1, j + 1]; // convert to 1-indexed positions
        }

        // Not a match, check the next pair
        return solve(i, j + 1);
    }

    return solve(0, 1);
};
```

#### Line-by-Line Code Explanation

```js
var twoSum = function(numbers, target) {
    const n = numbers.length;
```
- Define the main function and store the array's length for convenience.

```js
    function solve(i, j) {
```
- Recursive helper: `i` is the current first index we're trying, `j` is the current second index we're trying.

```js
        if (i === n - 1) return [];
```
- **Base case:** `i` has reached the last possible position for a first index (there's no room left for a `j > i` within bounds). Nothing left to check — return an empty result.

```js
        if (j === n) return solve(i + 1, i + 2);
```
- We've walked `j` all the way past the end of the array for this particular `i`, meaning we've compared `numbers[i]` against every number after it with no luck. Move on: try the *next* first index (`i + 1`), and start its second index right after it (`i + 2`).

```js
        if (numbers[i] + numbers[j] === target) {
            return [i + 1, j + 1];
        }
```
- Check if this pair sums to the target. If so, we're done — return the 1-indexed positions.

```js
        return solve(i, j + 1);
    }
```
- Otherwise, keep the same first index `i`, but move on to check the next second index (`j + 1`).

```js
    return solve(0, 1);
};
```
- Start the whole process by checking the very first pair: index `0` and index `1`.

---

#### Dry Run — Brute Force (Recursive)

##### Example 1: `numbers = [2,7,11,15]`, `target = 9`

`n = 4`. Indices: `2`(0) `7`(1) `11`(2) `15`(3)

| Call | numbers[i] + numbers[j] | Match? | Result |
|---|---|---|---|
| `solve(0,1)` | `2 + 7 = 9` | Yes | **[1, 2]** |

**Result:** `[1, 2]` ✅ — the very first pair checked is already the answer.

##### Example 2: `numbers = [2,3,4]`, `target = 6`

`n = 3`. Indices: `2`(0) `3`(1) `4`(2)

| Call | numbers[i] + numbers[j] | Match? | Result |
|---|---|---|---|
| `solve(0,1)` | `2 + 3 = 5` | No | continue → `solve(0,2)` |
| `solve(0,2)` | `2 + 4 = 6` | Yes | **[1, 3]** |

**Result:** `[1, 3]` ✅

##### Example 3: `numbers = [-1,0]`, `target = -1`

`n = 2`. Indices: `-1`(0) `0`(1)

| Call | numbers[i] + numbers[j] | Match? | Result |
|---|---|---|---|
| `solve(0,1)` | `-1 + 0 = -1` | Yes | **[1, 2]** |

**Result:** `[1, 2]` ✅

> **Note:** None of these examples are long enough to need the "move to the next `i`" branch (`solve(i+1, i+2)`) — but on a larger array where the answer involves a later `i` (say, the last two elements), the recursion would walk `j` all the way to `n`, then wrap around to the next `i` and start over from there, re-checking a whole new batch of pairs.

#### Time and Space Complexity — Brute Force (Recursive)

| | Complexity | Reasoning |
|---|---|---|
| **Time** | **O(n²)** | In the worst case (answer near the very last pair), we check almost every one of the `~n²/2` possible pairs, one recursive call per pair. |
| **Space** | **O(n²)** | This recursion is a single unbroken chain — each call waits on the next call to return before it can return. Since JavaScript doesn't optimize away these stacked calls, the call stack grows by one frame per pair checked, so in the worst case the stack holds `O(n²)` frames — much worse than the `O(1)` space the optimized solution achieves. |

---

### Brute Force Approach — Iterative (Nested Loops)

This is the same "check every pair" idea, just written as two plain loops instead of recursive calls — removing the recursion call-stack cost, but keeping the same wasteful `O(n²)` time.

#### Algorithm Steps

1. Loop `i` from `0` to `n - 2` (every possible first index).
2. For each `i`, loop `j` from `i + 1` to `n - 1` (every possible second index after it).
3. If `numbers[i] + numbers[j] === target`, return `[i + 1, j + 1]` immediately.
4. If no pair is found after both loops finish, return `[]` (won't happen given the problem's guarantee of exactly one solution).

#### Code

```js
var twoSumIterative = function(numbers, target) {
    const n = numbers.length;

    for (let i = 0; i < n - 1; i++) {
        for (let j = i + 1; j < n; j++) {
            if (numbers[i] + numbers[j] === target) {
                return [i + 1, j + 1];
            }
        }
    }

    return [];
};
```

#### Line-by-Line Code Explanation

```js
    for (let i = 0; i < n - 1; i++) {
```
- Try every possible first index, from `0` up to (and including) `n - 2` — `i` never needs to reach `n - 1`, since there'd be no room left for a `j > i`.

```js
        for (let j = i + 1; j < n; j++) {
```
- For the current `i`, try every possible second index that comes after it, from `i + 1` up to `n - 1`.

```js
            if (numbers[i] + numbers[j] === target) {
                return [i + 1, j + 1];
            }
```
- Check the pair's sum. If it matches, return immediately with 1-indexed positions.

```js
        }
    }

    return [];
};
```
- If we finish both loops without a match, return an empty array (a fallback that the problem guarantees we'll never actually hit).

#### Dry Run — Brute Force (Iterative)

##### Example 1: `numbers = [2,7,11,15]`, `target = 9`

| i | j | numbers[i] + numbers[j] | Match? |
|---|---|---|---|
| 0 | 1 | `2 + 7 = 9` | Yes → return **[1, 2]** |

##### Example 2: `numbers = [2,3,4]`, `target = 6`

| i | j | numbers[i] + numbers[j] | Match? |
|---|---|---|---|
| 0 | 1 | `2 + 3 = 5` | No |
| 0 | 2 | `2 + 4 = 6` | Yes → return **[1, 3]** |

##### Example 3: `numbers = [-1,0]`, `target = -1`

| i | j | numbers[i] + numbers[j] | Match? |
|---|---|---|---|
| 0 | 1 | `-1 + 0 = -1` | Yes → return **[1, 2]** |

#### Time and Space Complexity — Brute Force (Iterative)

| | Complexity | Reasoning |
|---|---|---|
| **Time** | **O(n²)** | For every one of the `n` choices of `i`, we may scan up to `n` choices of `j` — giving roughly `n × n` pair checks in the worst case. |
| **Space** | **O(1)** | No recursion, no extra data structures — just two loop counters, regardless of input size. |

---

### Optimized Approach — Two Pointers (Recursive / Top-Down)

Instead of blindly checking every pair, we use the sorted order to eliminate huge numbers of pairs at once: start with the smallest and largest numbers, and let the comparison to `target` tell us exactly which single number to swap out next.

#### Algorithm Steps

1. Define `solve(left, right)`, where `left` starts at index `0` and `right` starts at the last index.
2. Compute `sum = numbers[left] + numbers[right]`.
3. If `sum === target`, we found it — return `[left + 1, right + 1]`.
4. If `sum < target`, the sum is too small — the only way to increase it is to drop the smaller number for a bigger one, so move `left` forward: `solve(left + 1, right)`.
5. If `sum > target`, the sum is too large — the only way to decrease it is to drop the larger number for a smaller one, so move `right` backward: `solve(left, right - 1)`.
6. Start with `solve(0, numbers.length - 1)`.

#### Code

```js
var twoSum = function(numbers, target) {
    function solve(left, right) {
        if (left >= right) return []; // won't happen given the guaranteed solution

        const sum = numbers[left] + numbers[right];

        if (sum === target) {
            return [left + 1, right + 1];
        } else if (sum < target) {
            // Sum too small — only a bigger number on the left side can help
            return solve(left + 1, right);
        } else {
            // Sum too large — only a smaller number on the right side can help
            return solve(left, right - 1);
        }
    }

    return solve(0, numbers.length - 1);
};
```

#### Line-by-Line Code Explanation

```js
var twoSum = function(numbers, target) {
    function solve(left, right) {
```
- `left` and `right` are our two "fingers" pointing into the sorted array.

```js
        if (left >= right) return [];
```
- Safety base case: if the two pointers have met or crossed, there's no valid pair left to check. The problem guarantees a solution exists, so this line is never actually reached, but it prevents infinite recursion in principle.

```js
        const sum = numbers[left] + numbers[right];
```
- Add the numbers at both pointers together.

```js
        if (sum === target) {
            return [left + 1, right + 1];
        }
```
- Found it! Return the 1-indexed positions.

```js
        } else if (sum < target) {
            return solve(left + 1, right);
        }
```
- The sum is too small. Since the array is sorted, the only number that could make the sum bigger is a larger `numbers[left]` — so we move `left` one step to the right.

```js
        } else {
            return solve(left, right - 1);
        }
    }
```
- The sum is too large. The only way to shrink it is a smaller `numbers[right]` — so we move `right` one step to the left.

```js
    return solve(0, numbers.length - 1);
};
```
- Start with the pointers at the two opposite ends of the array.

#### Dry Run — Optimized (Recursive)

##### Example 1: `numbers = [2,7,11,15]`, `target = 9`

| Call | left, right | sum | Comparison | Action |
|---|---|---|---|---|
| `solve(0,3)` | `2, 15` | `17` | `17 > 9` | too big → `solve(0,2)` |
| `solve(0,2)` | `2, 11` | `13` | `13 > 9` | too big → `solve(0,1)` |
| `solve(0,1)` | `2, 7` | `9` | `9 === 9` | match! → **[1, 2]** |

**Result:** `[1, 2]` ✅

##### Example 2: `numbers = [2,3,4]`, `target = 6`

| Call | left, right | sum | Comparison | Action |
|---|---|---|---|---|
| `solve(0,2)` | `2, 4` | `6` | `6 === 6` | match! → **[1, 3]** |

**Result:** `[1, 3]` ✅

##### Example 3: `numbers = [-1,0]`, `target = -1`

| Call | left, right | sum | Comparison | Action |
|---|---|---|---|---|
| `solve(0,1)` | `-1, 0` | `-1` | `-1 === -1` | match! → **[1, 2]** |

**Result:** `[1, 2]` ✅

##### Extra Example 4: `numbers = [1,3,5,7,9]`, `target = 16`

| Call | left, right | sum | Comparison | Action |
|---|---|---|---|---|
| `solve(0,4)` | `1, 9` | `10` | `10 < 16` | too small → `solve(1,4)` |
| `solve(1,4)` | `3, 9` | `12` | `12 < 16` | too small → `solve(2,4)` |
| `solve(2,4)` | `5, 9` | `14` | `14 < 16` | too small → `solve(3,4)` |
| `solve(3,4)` | `7, 9` | `16` | `16 === 16` | match! → **[4, 5]** |

**Result:** `[4, 5]` ✅ — this example shows the `left` pointer marching forward several times in a row.

##### Extra Example 5: `numbers = [-3,-1,0,2,4,5]`, `target = 1` (negative numbers)

| Call | left, right | sum | Comparison | Action |
|---|---|---|---|---|
| `solve(0,5)` | `-3, 5` | `2` | `2 > 1` | too big → `solve(0,4)` |
| `solve(0,4)` | `-3, 4` | `1` | `1 === 1` | match! → **[1, 5]** |

**Result:** `[1, 5]` ✅ — works exactly the same way with negative numbers involved.

#### Time and Space Complexity — Optimized (Recursive)

| | Complexity | Reasoning |
|---|---|---|
| **Time** | **O(n)** | Every call moves `left` forward or `right` backward by exactly one step, and the two pointers can move toward each other at most `n` times total before meeting. |
| **Space** | **O(n)** | Same reasoning as the brute force recursion: each call waits on the next before returning, so the call stack grows by one frame per step — up to `O(n)` frames in the worst case (much better than the brute force's `O(n²)`, but still not the `O(1)` the iterative version achieves). |

---

### Optimized Approach — Two Pointers (Iterative)

#### Algorithm Steps

1. Initialize `left = 0` and `right = numbers.length - 1`.
2. Loop while `left < right`.
3. Compute `sum = numbers[left] + numbers[right]`.
4. If `sum === target`, return `[left + 1, right + 1]` immediately.
5. If `sum < target`, increment `left` (we need a bigger number).
6. If `sum > target`, decrement `right` (we need a smaller number).

#### Code

```js
var twoSumIterative = function(numbers, target) {
    let left = 0;
    let right = numbers.length - 1;

    while (left < right) {
        const sum = numbers[left] + numbers[right];

        if (sum === target) {
            return [left + 1, right + 1];
        } else if (sum < target) {
            left++;
        } else {
            right--;
        }
    }

    return [];
};
```

#### Line-by-Line Code Explanation

```js
    let left = 0;
    let right = numbers.length - 1;
```
- Set up our two pointers at the opposite ends of the sorted array.

```js
    while (left < right) {
```
- Keep going as long as the pointers haven't met or crossed each other.

```js
        const sum = numbers[left] + numbers[right];
```
- Add the two numbers currently pointed to.

```js
        if (sum === target) {
            return [left + 1, right + 1];
        }
```
- Found the target sum — return the 1-indexed positions right away.

```js
        } else if (sum < target) {
            left++;
        }
```
- The sum is too small — move `left` forward to try a bigger number.

```js
        } else {
            right--;
        }
    }
```
- The sum is too large — move `right` backward to try a smaller number.

```js
    return [];
};
```
- Fallback if the pointers cross without finding a match (never actually reached, given the problem's guarantee).

#### Dry Run — Optimized (Iterative)

##### Example 1: `numbers = [2,7,11,15]`, `target = 9`

| left | right | numbers[left] | numbers[right] | sum | Comparison | Action |
|---|---|---|---|---|---|---|
| 0 | 3 | 2 | 15 | 17 | too big | `right → 2` |
| 0 | 2 | 2 | 11 | 13 | too big | `right → 1` |
| 0 | 1 | 2 | 7 | 9 | match! | return **[1, 2]** |

##### Example 2: `numbers = [2,3,4]`, `target = 6`

| left | right | numbers[left] | numbers[right] | sum | Comparison | Action |
|---|---|---|---|---|---|---|
| 0 | 2 | 2 | 4 | 6 | match! | return **[1, 3]** |

##### Example 3: `numbers = [-1,0]`, `target = -1`

| left | right | numbers[left] | numbers[right] | sum | Comparison | Action |
|---|---|---|---|---|---|---|
| 0 | 1 | -1 | 0 | -1 | match! | return **[1, 2]** |

##### Extra Example 4: `numbers = [1,3,5,7,9]`, `target = 16`

| left | right | numbers[left] | numbers[right] | sum | Comparison | Action |
|---|---|---|---|---|---|---|
| 0 | 4 | 1 | 9 | 10 | too small | `left → 1` |
| 1 | 4 | 3 | 9 | 12 | too small | `left → 2` |
| 2 | 4 | 5 | 9 | 14 | too small | `left → 3` |
| 3 | 4 | 7 | 9 | 16 | match! | return **[4, 5]** |

##### Extra Example 5: `numbers = [-3,-1,0,2,4,5]`, `target = 1` (negative numbers)

| left | right | numbers[left] | numbers[right] | sum | Comparison | Action |
|---|---|---|---|---|---|---|
| 0 | 5 | -3 | 5 | 2 | too big | `right → 4` |
| 0 | 4 | -3 | 4 | 1 | match! | return **[1, 5]** |

#### Time and Space Complexity — Optimized (Iterative)

| | Complexity | Reasoning |
|---|---|---|
| **Time** | **O(n)** | The `while` loop runs at most `n` times total, since every iteration moves `left` up or `right` down by one, and they can only travel toward each other `n` times before crossing. |
| **Space** | **O(1)** | Only two integer pointers (`left`, `right`) and a `sum` variable are used, no matter how large the input array is. This is exactly the constant extra space the problem requires. |

---

### Comparison: Brute Force vs Optimized

| | Brute Force (Nested Pairs) | Optimized (Two Pointers) |
|---|---|---|
| **Time** | O(n²) | **O(n)** ✅ |
| **Space** | O(n²) recursive / O(1) iterative | **O(n)** recursive / **O(1)** iterative ✅ |
| **Approach** | Check every possible pair `(i, j)`, ignoring that the array is sorted. | Use the sorted order to eliminate one whole "side" of pairs with every comparison. |
| **Simplicity** | Simple to think of, but wasteful. | Requires the key insight that a too-big/too-small sum tells you exactly which pointer to move. |
| **Key idea** | "Just check everything." | "The sorted order tells us which single number can never be part of a better pair — discard it." |
| **Performance** | Fine for small arrays, but scales poorly — up to ~450 million pair checks at the max constraint (`n = 3 * 10^4`). | Scales linearly — at most `30,000` steps even at the maximum input size, and meets the problem's required `O(1)` space constraint. |

> **Summary:** Both approaches use the exact same "check a sum, then move on" logic — the difference is entirely in *how much* they can skip. Brute force has no way to know it's safe to skip anything, so it checks every pair. The two-pointer approach uses the sorted order as a built-in filter: whichever comparison direction the sum is off by tells us precisely one number to discard from further consideration, cutting the search space by roughly half with every single step.
