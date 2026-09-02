### [Leetcode 45. Jump Game II](https://leetcode.com/problems/jump-game-ii/description/)

---

### Problem Statement

You are given a **0-indexed** array of integers `nums` of length `n`. You are initially positioned at `nums[0]`.

Each element `nums[i]` represents the maximum length of a forward jump from index `i`. In other words, if you are at `nums[i]`, you can jump to any `nums[i + j]` where:
- `0 <= j <= nums[i]` and
- `i + j < n`

Return the **minimum number of jumps** to reach `nums[n - 1]`. The test cases are generated such that you can reach `nums[n - 1]`.

**Constraints:**
- `1 <= nums.length <= 10^4`
- `0 <= nums[i] <= 1000`
- It's guaranteed that you can reach `nums[n - 1]`.

---

### Understanding the Problem

Imagine playing a game where you start at the first tile, and you want to reach the last tile using the **fewest jumps possible**. The number on each tile tells you the **maximum** number of steps you can jump forward.

Unlike the first "Jump Game" where you just needed to figure out *if* you can reach the end, here you are guaranteed to reach it. Your job is to find the most efficient path (minimum jumps) to get there. 

For instance, if a tile says `3`, you can jump `1`, `2`, or `3` steps. You want to choose the jump that sets you up for the best possible next jump, leading to the end in the least total jumps.

---

### Building Intuition Using an Example

Let's look at `nums = [2, 3, 1, 1, 4]`.

```text
Index:   0    1    2    3    4
Value:   2    3    1    1    4

Start at index 0. The value is 2, so we can jump up to 2 steps.
Choices:
- Jump to index 1 (value 3). From here, we can jump up to 3 steps.
- Jump to index 2 (value 1). From here, we can jump up to 1 step.

To minimize jumps, which one is better?
- If we jump to index 1, we can then jump 3 steps directly to index 4 (the end). Total jumps = 2 (0 -> 1 -> 4).
- If we jump to index 2, we can only jump 1 step to index 3, then 1 step to index 4. Total jumps = 3 (0 -> 2 -> 3 -> 4).

The minimum jumps needed is 2.
```

**Brute Force Idea:** Try every possible jump from the current index. For each valid jump, recursively calculate the minimum jumps needed to reach the end from the new index. Return the minimum of all these choices plus 1 (for the current jump). We use memoization to avoid calculating the same index multiple times.

**Greedy (Optimized) Idea:** Instead of trying every path, let's look at it in "windows" or "levels" of jumps (like a Breadth-First Search).
- From our starting position (index 0), what is the furthest we can reach? That's our first "window".
- We iterate through all indices in this window to find the *absolute furthest* we could reach with our *next* jump.
- Once we finish iterating through the current window, we *must* make a jump to move into the next window. We then update our current window to end at that *absolute furthest* reachable index.
- We repeat this until our window reaches or passes the end of the array.

---

### Brute Force Approach — Recursion with Memoization

#### Algorithm Steps

1. Create a `solve(index)` function that returns the minimum jumps to reach the end from `index`.
2. **Base Case:** If `index >= n - 1`, we are already at or past the end, so `0` jumps are needed.
3. If we've already computed the minimum jumps for this `index`, return it from the `memo` array.
4. Set `minJumps` to a very large value (like `Infinity`).
5. Look at the current value `nums[index]`, which is the maximum jump we can make.
6. Loop `i` from `1` to `nums[index]` to try all possible jump lengths.
7. For each jump `i`, recursively call `solve(index + i)`. This tells us how many jumps are needed from the landing spot.
8. If the landing spot can reach the end, update `minJumps = Math.min(minJumps, 1 + solve(index + i))`.
9. Cache the calculated `minJumps` in `memo[index]` and return it.

#### Code

```js
var jump = function(nums) {
    const n = nums.length;
    // Memoization array, initialized with -1
    const memo = new Array(n).fill(-1);
    
    function solve(index) {
        // Base case: If we reach or pass the last index, 0 jumps are needed
        if (index >= n - 1) {
            return 0;
        }
        
        // If already computed, return the cached result
        if (memo[index] !== -1) {
            return memo[index];
        }
        
        const maxJump = nums[index];
        let minJumps = Infinity;
        
        // Try all possible jumps from the current index
        for (let i = 1; i <= maxJump; i++) {
            // Calculate jumps needed from the next position
            const jumpsNeeded = solve(index + i);
            
            // If the next position can reach the end, update minJumps
            if (jumpsNeeded !== Infinity) {
                minJumps = Math.min(minJumps, 1 + jumpsNeeded);
            }
        }
        
        // Store the result in memo and return
        memo[index] = minJumps;
        return minJumps;
    }
    
    return solve(0);
};
```

#### Line-by-Line Code Explanation

```js
var jump = function(nums) {
    const n = nums.length;
```
- Define the main function and store the array length.

```js
    const memo = new Array(n).fill(-1);
```
- Create an array to remember the minimum jumps needed from each index. Initialize with `-1` to mean "uncalculated".

```js
    function solve(index) {
```
- Define our recursive function to find min jumps starting from `index`.

```js
        if (index >= n - 1) {
            return 0;
        }
```
- **Base Case:** If we are at the last index (or somehow past it), we need 0 jumps to get there.

```js
        if (memo[index] !== -1) {
            return memo[index];
        }
```
- **Memoization:** If we already calculated the answer for this index, just return it.

```js
        const maxJump = nums[index];
        let minJumps = Infinity;
```
- `maxJump` is how far we can jump from here. We initialize `minJumps` to `Infinity` because we want to find the minimum.

```js
        for (let i = 1; i <= maxJump; i++) {
```
- Try every single jump length from `1` up to `maxJump`.

```js
            const jumpsNeeded = solve(index + i);
```
- Recursively find out how many jumps it takes to get to the end from where we land (`index + i`).

```js
            if (jumpsNeeded !== Infinity) {
                minJumps = Math.min(minJumps, 1 + jumpsNeeded);
            }
        }
```
- If the spot we jumped to can actually reach the end, we update `minJumps`. The `1` accounts for the jump we just made from the current index to `index + i`.

```js
        memo[index] = minJumps;
        return minJumps;
    }
```
- Save the best result for this index in our `memo` array so we don't have to calculate it again, and return it.

```js
    return solve(0);
};
```
- Start the whole process from index 0.

---

#### Dry Run — Brute Force

**Example:** `nums = [2, 3, 1, 1, 4]`

| Call | index | Value | Loop | Recursive Call | Result of Call | minJumps | Memo |
|---|---|---|---|---|---|---|---|
| `solve(0)` | 0 | 2 | `i = 1` | `solve(1)` | | | |
| `solve(1)` | 1 | 3 | `i = 1` | `solve(2)` | | | |
| `solve(2)` | 2 | 1 | `i = 1` | `solve(3)` | | | |
| `solve(3)` | 3 | 1 | `i = 1` | `solve(4)` | | | |
| `solve(4)` | 4 | 4 | - | - | **0** (Base Case)| - | - |
| `solve(3)` | 3 | 1 | `i = 1` | returns 0 | 0 | `min(Inf, 1 + 0)` = **1** | `memo[3] = 1` |
| `solve(2)` | 2 | 1 | `i = 1` | returns 1 | 1 | `min(Inf, 1 + 1)` = **2** | `memo[2] = 2` |
| `solve(1)` | 1 | 3 | `i = 1` | returns 2 | 2 | `min(Inf, 1 + 2)` = 3 | |
| `solve(1)` | 1 | 3 | `i = 2` | `solve(3)` | 1 (from memo) | `min(3, 1 + 1)` = 2 | |
| `solve(1)` | 1 | 3 | `i = 3` | `solve(4)` | 0 (from base case)| `min(2, 1 + 0)` = **1** | `memo[1] = 1` |
| `solve(0)` | 0 | 2 | `i = 1` | returns 1 | 1 | `min(Inf, 1 + 1)` = 2 | |
| `solve(0)` | 0 | 2 | `i = 2` | `solve(2)` | 2 (from memo) | `min(2, 1 + 2)` = 2 | `memo[0] = 2` |

**Result:** `2` jumps.

#### Time and Space Complexity — Brute Force

| | Complexity | Reasoning |
|---|---|---|
| **Time** | **O(n²)** | We have `n` possible states (indices). For each state, we run a loop up to `n` times. So worst-case time is O(n²). |
| **Space** | **O(n)** | We use an array `memo` of size `n`, and the recursion stack can go up to `n` levels deep. |

---

### Optimized Approach — Greedy

#### Algorithm Steps

1. Initialize `jumps = 0`, `currentEnd = 0` (end of our current jump window), and `farthest = 0` (absolute furthest we can reach).
2. Loop through the array from `i = 0` up to `n - 2`. We stop before the last index because we don't need to jump *from* the last index.
3. At each index, update `farthest = Math.max(farthest, i + nums[i])`. This finds the maximum reach from all the indices we've visited in the current window.
4. If our current index `i` reaches `currentEnd`, it means we have explored all options in the current jump window. We *must* make a jump to move forward.
5. Increment `jumps++`.
6. Update `currentEnd = farthest` to define our new jump window.
7. **Optimization:** If `currentEnd >= n - 1`, we can already reach the end. No need to loop further, just `break`.
8. Return `jumps`.

#### Code

```js
var jump = function(nums) {
    const n = nums.length;
    let jumps = 0;
    let currentEnd = 0;
    let farthest = 0;
    
    // We don't need to jump from the last index, so loop until n - 2
    for (let i = 0; i < n - 1; i++) {
        // Find the farthest index we can reach from the current window
        farthest = Math.max(farthest, i + nums[i]);
        
        // When we reach the end of the current jump window
        if (i === currentEnd) {
            jumps++;               // Make a jump
            currentEnd = farthest; // Set the end of the next window
            
            // Optimization: If we can reach the end, no need to check further
            if (currentEnd >= n - 1) {
                break;
            }
        }
    }
    
    return jumps;
};
```

#### Line-by-Line Code Explanation

```js
var jump = function(nums) {
    const n = nums.length;
    let jumps = 0;
```
- `jumps` will keep track of the minimum jumps we make.

```js
    let currentEnd = 0;
    let farthest = 0;
```
- `currentEnd` marks the boundary of how far we can go with our *current* number of jumps.
- `farthest` tracks the absolute furthest index we can reach if we take one more jump from anywhere within our current boundary.

```js
    for (let i = 0; i < n - 1; i++) {
```
- Loop through the array. We stop at `n - 2` (index `n - 1` is the last one) because our only goal is to *reach* the final index. If we are already at the last index, the game is over and we have reached our destination. Any jump made *from* the last index would only take us beyond the end of the array, and might artificially inflate our jump count. We evaluate all spaces *leading up to* the finish line to figure out the best way to get there, but we stop evaluating once we hit the finish line itself.

```js
        farthest = Math.max(farthest, i + nums[i]);
```
- Update `farthest`. From index `i`, we can reach index `i + nums[i]`. We keep the maximum value to stretch our next window as far as possible.

```js
        if (i === currentEnd) {
```
- Have we reached the end of our current jump window? If yes, we *have* to make a jump to keep moving.

```js
            jumps++;
            currentEnd = farthest;
```
- We record that we made a jump, and our new boundary (`currentEnd`) becomes the `farthest` point we discovered while scanning the previous window.

```js
            if (currentEnd >= n - 1) {
                break;
            }
        }
    }
```
- If our new boundary can reach or pass the final index, we don't need to process the rest of the array. We can stop early.

```js
    return jumps;
};
```
- Finally, return the total jumps made.

---

#### Dry Run — Optimized (Greedy)

**Example:** `nums = [2, 3, 1, 1, 4]`

`n = 5`, last index is `4`.
`jumps = 0`, `currentEnd = 0`, `farthest = 0`

| `i` | `nums[i]` | `farthest` (`Math.max(farthest, i + nums[i])`) | `i === currentEnd`? | Actions if `true` | `jumps` | `currentEnd` |
|---|---|---|---|---|---|---|
| 0 | 2 | `max(0, 0 + 2)` = **2** | `0 === 0`? **Yes** | `jumps++`, `currentEnd = 2`. | **1** | **2** |
| 1 | 3 | `max(2, 1 + 3)` = **4** | `1 === 2`? No | | 1 | 2 |
| 2 | 1 | `max(4, 2 + 1)` = **4** | `2 === 2`? **Yes** | `jumps++`, `currentEnd = 4`. | **2** | **4** |

*Note: In the code, when `currentEnd` becomes 4 at `i=2`, the loop `break`s because `4 >= 4`.*

**Result:** `2` jumps.

**Example 2:** `nums = [2, 3, 0, 1, 4]`

`n = 5`, last index is `4`.
`jumps = 0`, `currentEnd = 0`, `farthest = 0`

| `i` | `nums[i]` | `farthest` (`Math.max(farthest, i + nums[i])`) | `i === currentEnd`? | Actions if `true` | `jumps` | `currentEnd` |
|---|---|---|---|---|---|---|
| 0 | 2 | `max(0, 0 + 2)` = **2** | `0 === 0`? **Yes** | `jumps++`, `currentEnd = 2`. | **1** | **2** |
| 1 | 3 | `max(2, 1 + 3)` = **4** | `1 === 2`? No | | 1 | 2 |
| 2 | 0 | `max(4, 2 + 0)` = **4** | `2 === 2`? **Yes** | `jumps++`, `currentEnd = 4`. | **2** | **4** |

*Note: At `i=2`, `currentEnd` is updated to `4`. The loop `break`s because `4 >= 4`.*

**Result:** `2` jumps.

**Example 3:** `nums = [1, 2, 1, 1, 1]`

`n = 5`, last index is `4`.
`jumps = 0`, `currentEnd = 0`, `farthest = 0`

| `i` | `nums[i]` | `farthest` (`Math.max(farthest, i + nums[i])`) | `i === currentEnd`? | Actions if `true` | `jumps` | `currentEnd` |
|---|---|---|---|---|---|---|
| 0 | 1 | `max(0, 0 + 1)` = **1** | `0 === 0`? **Yes** | `jumps++`, `currentEnd = 1`. | **1** | **1** |
| 1 | 2 | `max(1, 1 + 2)` = **3** | `1 === 1`? **Yes** | `jumps++`, `currentEnd = 3`. | **2** | **3** |
| 2 | 1 | `max(3, 2 + 1)` = **3** | `2 === 3`? No | | 2 | 3 |
| 3 | 1 | `max(3, 3 + 1)` = **4** | `3 === 3`? **Yes** | `jumps++`, `currentEnd = 4`. | **3** | **4** |

*Note: At `i=3`, `currentEnd` is updated to `4`. The loop `break`s because `4 >= 4`.*

**Result:** `3` jumps.

#### Time and Space Complexity — Optimized

| | Complexity | Reasoning |
|---|---|---|
| **Time** | **O(n)** | We loop through the array exactly once, performing O(1) operations per iteration. |
| **Space** | **O(1)** | We only use a few integer variables (`jumps`, `currentEnd`, `farthest`), requiring constant space regardless of input size. |

---

### Comparison: Brute Force vs Optimized

| | Brute Force (Recursion + Memoization) | Optimized (Greedy) |
|---|---|---|
| **Time** | O(n²) | **O(n)** ✅ |
| **Space** | O(n) | **O(1)** ✅ |
| **Approach** | Try all jump sizes, find the minimum path recursively. | Keep track of jump boundaries and stretch them as far as possible. |
| **Simplicity** | Requires understanding recursion trees and memoization. | Simple iterative loop tracking ranges. |
| **Performance** | Can be slow on large inputs even with memoization. | Extremely fast, single pass over the array. |

> **Summary:** The greedy approach is perfect here. By looking at "windows" of reachability, we only increment our jump count when we are forced to step into a new window. This naturally gives us the minimum jumps, and we find it in a single pass without extra memory!
