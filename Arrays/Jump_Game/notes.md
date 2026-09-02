### [Leetcode 55. Jump Game](https://leetcode.com/problems/jump-game/description/)

---

### Problem Statement

You are given an integer array `nums`. You are initially positioned at the array's **first index**, and each element in the array represents your maximum jump length at that position.

Return `true` if you can reach the last index, or `false` otherwise.

**Constraints:**
- `1 <= nums.length <= 10^4`
- `0 <= nums[i] <= 10^5`

---

### Understanding the Problem

Imagine you are playing a board game where you start at the very first tile (index 0). Your goal is to reach the last tile. 

Each tile has a number written on it. This number tells you the **maximum** number of steps you can jump forward from that tile. For example, if you are on a tile with the number `3`, you can choose to jump 1 step, 2 steps, or 3 steps forward.

The question simply asks: Is it possible to reach the last tile, or will you get stuck somewhere along the way? If you land on a tile with `0` and you don't have enough momentum from a previous jump to get past it, you're stuck!

---

### Building Intuition Using an Example

Let's take `nums = [2, 3, 1, 1, 4]` and visualize the jumps.

```
Index:   0    1    2    3    4
Value:   2    3    1    1    4

Start at index 0 (Value = 2). 
We can jump 1 step to index 1, or 2 steps to index 2.

If we jump to index 1 (Value = 3):
From index 1, we can jump 1 step (to index 2), 2 steps (to index 3), or 3 steps (to index 4).
Jumping 3 steps lands us directly on index 4 (the last index). We win!
```

Now consider `nums = [3, 2, 1, 0, 4]`:
```
Index:   0    1    2    3    4
Value:   3    2    1    0    4

Start at index 0 (Value = 3).
Max jump is 3 steps. We could reach index 1, 2, or 3.
- Jump to index 1 (Value = 2): Max reach from here is index 1 + 2 = 3.
- Jump to index 2 (Value = 1): Max reach from here is index 2 + 1 = 3.
- Jump to index 3 (Value = 0): Max reach from here is index 3 + 0 = 3.

No matter what choices we make, the furthest we can ever get is index 3. 
At index 3, the value is 0, so we can't jump any further. We can never reach index 4.
```

**Brute Force Idea:** At every index, try all possible jumps. For example, if the value is 3, recursively try jumping 1 step, then try 2 steps, then try 3 steps. If any of these paths eventually reach the last index, return true.

**Greedy (Optimized) Idea:** Instead of testing every single jump path one by one, just keep track of the "furthest index" we can possibly reach at any given time. As we iterate through the array, if our current position is within our "furthest index" reach, we update our "furthest index" with the maximum of what we already had and what we can reach from the current tile. If we ever hit a tile that is beyond our "furthest index", it means we got stuck. If our "furthest index" becomes greater than or equal to the last index, we can definitely reach the end!

---

### Brute Force Approach — Recursion with Memoization

#### Algorithm Steps

1. Define a recursive function `solve(index)` that returns `true` if we can reach the last index from the current `index`.
2. **Base case:** If `index >= n - 1` (where `n` is the length of `nums`), return `true` because we've reached or passed the end.
3. If we've already computed the answer for the current `index`, return the cached result to avoid redundant work (memoization).
4. Find the maximum jump we can make from the current `index`, which is `nums[index]`.
5. Iterate `i` from `1` up to `nums[index]`. This simulates trying every possible jump length.
6. For each jump length `i`, make a recursive call `solve(index + i)`. If any call returns `true`, then it is possible to reach the end. Cache this result as `true` and return `true`.
7. If the loop finishes and none of the jumps reached the end, cache the result as `false` for this `index` and return `false`.

#### Code

```js
var canJump = function(nums) {
    const n = nums.length;
    // -1: unvisited, 0: cannot reach end, 1: can reach end
    const memo = new Array(n).fill(-1);

    function solve(index) {
        // Base case: if we've reached or passed the last index
        if (index >= n - 1) return true;

        // If we've already computed this state, return it
        if (memo[index] !== -1) {
            return memo[index] === 1;
        }

        const maxJump = nums[index];
        // Try jumping anywhere from 1 step up to maxJump steps
        for (let i = 1; i <= maxJump; i++) {
            if (solve(index + i)) {
                memo[index] = 1;
                return true;
            }
        }

        // If no jump leads to the end, mark as false
        memo[index] = 0;
        return false;
    }

    return solve(0);
};
```

#### Line-by-Line Code Explanation

```js
var canJump = function(nums) {
```
- Define the main function taking the array `nums`.

```js
    const n = nums.length;
```
- Store the size of the array for convenience.

```js
    const memo = new Array(n).fill(-1);
```
- Create a memoization array of size `n` initialized to `-1`. This will remember if an index can reach the end (`1`) or cannot (`0`), to avoid recalculating.

```js
    function solve(index) {
```
- Define our recursive helper function that tries to reach the end starting from `index`.

```js
        if (index >= n - 1) return true;
```
- **Base Case:** If we have reached or exceeded the last index, return `true`. We made it!

```js
        if (memo[index] !== -1) {
            return memo[index] === 1;
        }
```
- **Memoization Check:** If we have previously visited this index, return the stored result. `1` means true, `0` means false.

```js
        const maxJump = nums[index];
```
- Look at the value at the current index. This is our maximum jump distance.

```js
        for (let i = 1; i <= maxJump; i++) {
```
- Loop through all possible jump sizes, from `1` up to `maxJump`.

```js
            if (solve(index + i)) {
```
- Recursively call `solve` for the new index we jump to (`index + i`). If it returns `true`...

```js
                memo[index] = 1;
                return true;
            }
        }
```
- ...then we know we can reach the end from the current index too! We cache `1` (true) in `memo` and return `true`.

```js
        memo[index] = 0;
        return false;
    }
```
- If we tried all possible jumps from this index and none of them worked, it's a dead end. We cache `0` (false) in `memo` and return `false`.

```js
    return solve(0);
};
```
- Start the whole process from the first index (index `0`).

---

#### Dry Run — Brute Force

##### Example 1: `nums = [2, 3, 1, 1, 4]`
`n = 5`

| Call | index | Value (maxJump) | Loop Choices (`i`) | Result | Reasoning |
|---|---|---|---|---|---|
| `solve(0)` | 0 | 2 | Try `i = 1` -> call `solve(1)` | | |
| `solve(1)` | 1 | 3 | Try `i = 1` -> call `solve(2)` | | |
| `solve(2)` | 2 | 1 | Try `i = 1` -> call `solve(3)` | | |
| `solve(3)` | 3 | 1 | Try `i = 1` -> call `solve(4)` | | |
| `solve(4)` | 4 | 4 | Base case (`4 >= 4`) | **true** | Reached the last index! |
| `solve(3)` | 3 | 1 | Received `true` from `solve(4)` | **true** | Save to memo & return true |
| `solve(2)` | 2 | 1 | Received `true` from `solve(3)` | **true** | Save to memo & return true |
| `solve(1)` | 1 | 3 | Received `true` from `solve(2)` | **true** | Save to memo & return true |
| `solve(0)` | 0 | 2 | Received `true` from `solve(1)` | **true** | Save to memo & return true |

**Result:** `true`

##### Example 2: `nums = [3, 2, 1, 0, 4]`
`n = 5`

| Call | index | Value | Loop Choices (`i`) | Result | Reasoning |
|---|---|---|---|---|---|
| `solve(0)` | 0 | 3 | Try `i=1` -> `solve(1)` | | |
| `solve(1)` | 1 | 2 | Try `i=1` -> `solve(2)` | | |
| `solve(2)` | 2 | 1 | Try `i=1` -> `solve(3)` | | |
| `solve(3)` | 3 | 0 | Loop doesn't run (`i=1` to `0`) | **false** | Stuck! Save `memo[3]=0` |
| `solve(2)` | 2 | 1 | Try `i=2`? No, max jump is 1. | **false** | Loop ends. Save `memo[2]=0` |
| `solve(1)` | 1 | 2 | Try `i=2` -> `solve(3)` | | |
| `solve(3)` | 3 | 0 | `memo[3]` is `0` | **false** | Used memoization |
| `solve(1)` | 1 | 2 | Loop ends. | **false** | Save `memo[1]=0` |
| `solve(0)` | 0 | 3 | Try `i=2` -> `solve(2)` | | |
| `solve(2)` | 2 | 1 | `memo[2]` is `0` | **false** | Used memoization |
| `solve(0)` | 0 | 3 | Try `i=3` -> `solve(3)` | | |
| `solve(3)` | 3 | 0 | `memo[3]` is `0` | **false** | Used memoization |
| `solve(0)` | 0 | 3 | Loop ends. | **false** | Save `memo[0]=0` |

**Result:** `false`

#### Time and Space Complexity — Brute Force

| | Complexity | Reasoning |
|---|---|---|
| **Time** | **O(n²)** | In the worst case, we might have to compute the result for every index. At each index, we run a loop of size up to `n`. So, solving `n` states, each taking `O(n)` time yields `O(n²)`. |
| **Space** | **O(n)** | We use an array `memo` of size `n` and the recursion call stack can go up to `n` levels deep. Total space is `O(n)`. |

---

### Optimized Approach — Greedy

#### Algorithm Steps

1. Initialize a variable `maxReachable` to `0`. This keeps track of the furthest index we can currently reach.
2. Loop through the array from `i = 0` to `n - 1`.
3. **Crucial check:** At the start of the loop, check if `i > maxReachable`. If it is, it means our current index is beyond the maximum index we could possibly jump to from all previous steps. We are stuck! Return `false`.
4. Update `maxReachable` to be the maximum of its current value and the furthest we can reach from the current index (`i + nums[i]`). (We add `i` because `nums[i]` is just a jump distance. To find the actual landing index, we must add our starting index `i` to the jump distance).
5. **Optimization (Optional but good):** If `maxReachable` is greater than or equal to the last index (`nums.length - 1`), we can stop early and return `true`.
6. If the loop completes successfully without getting stuck, return `true`.

#### Code

```js
var canJump = function(nums) {
    let maxReachable = 0;
    
    for (let i = 0; i < nums.length; i++) {
        // If the current index is beyond our max reach, we can't move forward
        if (i > maxReachable) {
            return false;
        }
        
        // Update max reach based on the current position + jump capacity
        maxReachable = Math.max(maxReachable, i + nums[i]);
        
        // Optimization: If we can already reach the last index, early return
        if (maxReachable >= nums.length - 1) {
            return true;
        }
    }
    
    return true;
};
```

#### Line-by-Line Code Explanation

```js
var canJump = function(nums) {
```
- Define the main function taking the array `nums`.

```js
    let maxReachable = 0;
```
- This variable tracks the absolute furthest index we can jump to based on everything we've seen so far. Initially, we can only reach index 0.

```js
    for (let i = 0; i < nums.length; i++) {
```
- Start iterating through each index `i` of the array.

```js
        if (i > maxReachable) {
            return false;
        }
```
- **The "Stuck" Check:** If the current index `i` is greater than `maxReachable`, it means we physically couldn't have jumped this far from any of the preceding tiles. It's a gap we can't cross. Return `false`.

```js
        maxReachable = Math.max(maxReachable, i + nums[i]);
```
- **Why `i + nums[i]` and not just `nums[i]`?** Think of it like walking on a giant ruler. `i` is where you are currently standing (your starting index), and `nums[i]` is how far you can jump from there (your distance).
  - If you are standing at index 2 (`i = 2`) and can jump 3 steps forward (`nums[i] = 3`), you will land on index 5 (`2 + 3 = 5`).
  - If we only updated `maxReachable` to `nums[i]` (which is 3), we'd be saying we can only reach index 3, completely ignoring that we started our jump from index 2! 
  - Therefore, `i + nums[i]` calculates the actual **absolute index** we will land on. We then take the maximum between our old `maxReachable` and this new landing index to push our reachable boundary as far right as possible.

```js
        if (maxReachable >= nums.length - 1) {
            return true;
        }
```
- **Early Exit:** If our `maxReachable` is already at or past the final index, we don't even need to check the rest of the array. We know we can win. Return `true`.

```js
    }
    
    return true;
};
```
- If we successfully check all indices (or if the array is just length 1), we return `true`.

---

#### Dry Run — Optimized (Greedy)

##### Example 1: `nums = [2, 3, 1, 1, 4]`

`maxReachable = 0`
Last index is `4`.

| i | nums[i] | i > maxReachable? | Update maxReachable (`Math.max(old, i + nums[i])`) | maxReachable >= 4? |
|---|---|---|---|---|
| 0 | 2 | 0 > 0? **No** | `Math.max(0, 0 + 2)` = **2** | 2 >= 4? No |
| 1 | 3 | 1 > 2? **No** | `Math.max(2, 1 + 3)` = **4** | 4 >= 4? **Yes!** |

**Result:** `true` (Stopped early!)

##### Example 2: `nums = [3, 2, 1, 0, 4]`

`maxReachable = 0`
Last index is `4`.

| i | nums[i] | i > maxReachable? | Update maxReachable (`Math.max(old, i + nums[i])`) | maxReachable >= 4? |
|---|---|---|---|---|
| 0 | 3 | 0 > 0? **No** | `Math.max(0, 0 + 3)` = **3** | 3 >= 4? No |
| 1 | 2 | 1 > 3? **No** | `Math.max(3, 1 + 2)` = **3** | 3 >= 4? No |
| 2 | 1 | 2 > 3? **No** | `Math.max(3, 2 + 1)` = **3** | 3 >= 4? No |
| 3 | 0 | 3 > 3? **No** | `Math.max(3, 3 + 0)` = **3** | 3 >= 4? No |
| 4 | 4 | 4 > 3? **Yes!** | **Return false** | |

**Result:** `false` (Got stuck at index 4 because `maxReachable` was stuck at 3).

#### Time and Space Complexity — Optimized

| | Complexity | Reasoning |
|---|---|---|
| **Time** | **O(n)** | We loop through the array exactly once. Inside the loop, we only do constant time `O(1)` operations (comparisons and max). Total time is `O(n)`. |
| **Space** | **O(1)** | We only use a single variable `maxReachable` to keep track of state, regardless of how large the input array is. |

---

### Comparison: Brute Force vs Optimized

| | Brute Force (Recursion + Memoization) | Optimized (Greedy) |
|---|---|---|
| **Time** | O(n²) | **O(n)** ✅ |
| **Space** | O(n) | **O(1)** ✅ |
| **Approach** | Try all jump sizes recursively, memoize results. | Track the maximum reachable index iteratively. |
| **Simplicity** | Requires thinking in recursion trees. | Very simple loop. |
| **Key idea** | Can this state eventually lead to the end? | As long as I'm not stuck, how far can I stretch my reach? |
| **Performance** | Can get Time Limit Exceeded (TLE) if not memoized, slow even with it. | extremely fast, single pass. |

> **Summary:** The greedy solution is extremely powerful here because we only care about the *potential* to reach the end, not the exact path. As long as our `maxReachable` boundary keeps expanding and covers our current position, we are safe. This reduces the problem from exploring branching paths to simply maintaining a "high score" of reachability.
