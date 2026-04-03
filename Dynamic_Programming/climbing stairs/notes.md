### [Leetcode 70. Climbing Stairs](https://leetcode.com/problems/climbing-stairs/description/?envType=problem-list-v2&envId=dynamic-programming)

---

### Algorithm

- Basically we can climb either 1 or 2 stairs at a time.
- So distinct ways to reach the nth stair = distinct ways to reach (n-1)th stair + distinct ways to reach (n-2)th stair.
- This is similar to fibonacci series.

- So distinct ways to reach nth stair is as below:

  ```distinct[n] =distint[n-1] + distinct[n-2]``` 

- Base cases are:

  ```distinct[0] = 1```  <-- you are already at 0th stair so there 0 ways to reach 0
  ```distinct[1] = 1```  <-- you can only take 1 step to reach 1st stair so only 1 way to reach 1.

  constraint are given as `1 <= n <= 45` so only base case 0 is not needed.

### video explantion

https://namastedev.com/learn/namaste-dsa/climbing-stairs

### Top down solution explanation

- This is the top down [solution](./solution_top_down.js)

```js
let dp = {};                                                // Line 11
var climbStairs = function (n) {                            // Line 12
    if (n == 1 || n == 0) {                                 // Line 13
        return 1                                            // Line 14
    }
    if (!dp[n]) {                                           // Line 17
        dp[n] = climbStairs(n - 1) + climbStairs(n - 2);   // Line 18
    }
    return dp[n]                                            // Line 20
};
```

**Line 11 — `let dp = {};`**
- We create an empty object `dp` **outside** the function.
- This acts as our **memo/cache** — it will store already computed results.
- Since it's outside, it **persists across recursive calls** and doesn't reset.

**Line 12 — `var climbStairs = function (n) {`**
- The function takes `n` (the stair number we want to reach).

**Line 13-14 — Base case**
```js
if (n == 1 || n == 0) {
    return 1
}
```
- If `n` is `0` → there's **1 way** to stay at ground (do nothing).
- If `n` is `1` → there's **1 way** to reach stair 1 (take 1 step).
- These are our **stopping conditions** for recursion — we know the answer directly, no need to recurse further.

**Line 17 — Memoization check**
```js
if (!dp[n]) {
```
- Before computing, we check: **have we already solved this `n` before?**
- `dp[n]` is `undefined` if not computed yet → `!undefined` = `true` → we enter the block and compute it.
- `dp[n]` has a value if already computed → `!value` = `false` → we **skip** the block and directly return the cached result.

**Line 18 — The recursive call (core logic)**
```js
dp[n] = climbStairs(n - 1) + climbStairs(n - 2);
```
- This is where the actual work happens.
- To reach stair `n`, you came from either stair `n-1` (1 step) or stair `n-2` (2 steps).
- So: `ways(n) = ways(n-1) + ways(n-2)`
- The result is **stored in `dp[n]`** so we never compute it again.

**Line 20 — Return the result**
```js
return dp[n]
```
- Return the stored result — either freshly computed (Line 18) or fetched from cache (skipped Line 18).

---

#### Quick Dry Run: `climbStairs(3)`

**① Call `climbStairs(3)`**
- Line 13: `n == 1 || n == 0` → `3 == 1 || 3 == 0` → **false**
- Line 17: `!dp[3]` → `!undefined` → **true**, enter block
- Line 18: compute `climbStairs(2) + climbStairs(1)`
- ⏸️ Pause — resolve `climbStairs(2)` first

    **② Call `climbStairs(2)`**
    - Line 13: `2 == 1 || 2 == 0` → **false**
    - Line 17: `!dp[2]` → `!undefined` → **true**, enter block
    - Line 18: compute `climbStairs(1) + climbStairs(0)`
    - ⏸️ Pause — resolve `climbStairs(1)` first

        **③ Call `climbStairs(1)`**
        - Line 13: `1 == 1` → **true** ✅
        - Line 14: `return 1`

        **④ Call `climbStairs(0)`**
        - Line 13: `0 == 0` → **true** ✅
        - Line 14: `return 1`

    **② Back in `climbStairs(2)`**
    - Line 18: `dp[2] = 1 + 1 = 2` → **stored!**
    - Line 20: `return dp[2]` → `return 2`

    **⑤ Call `climbStairs(1)`**
    - Line 13: `1 == 1` → **true** ✅
    - Line 14: `return 1`

**① Back in `climbStairs(3)`**
- Line 18: `dp[3] = 2 + 1 = 3` → **stored!**
- Line 20: `return dp[3]` → `return 3`

```
dp = { 2: 2, 3: 3 }
```

> ✅ **Answer: 3** — There are 3 distinct ways to climb to stair 3.

### Bottom up solution explanation

- This is the bottom up [solution](./solution_bottom_up.js)

```js
var climbStairs = function (n) {                                        // Line 18
    let distinctWays = [1, 1]                                           // Line 19
    for (let i = 2; i <= n; i++) {                                      // Line 21
        distinctWays[i] = distinctWays[i - 1] + distinctWays[i - 2];    // Line 22
    }
    return distinctWays[n]                                              // Line 24
};
```

**Line 18 — `var climbStairs = function (n) {`**
- The function takes `n` (the stair number we want to reach).
- Unlike top-down, this approach uses **no recursion** — it solves the problem iteratively, building the answer from the bottom up.

**Line 19 — `let distinctWays = [1, 1]`**
- We create an array and directly fill in the **base cases**:
  - `distinctWays[0] = 1` → 1 way to be at stair 0 (do nothing)
  - `distinctWays[1] = 1` → 1 way to reach stair 1 (take 1 step)
- This is our **starting point** — we already know the answer for stair 0 and stair 1.

**Line 21 — `for (let i = 2; i <= n; i++)`**
- We start the loop from `i = 2` because stair 0 and stair 1 are already solved.
- The loop runs **up to and including `n`**, building the answer for each stair one by one.

**Line 22 — `distinctWays[i] = distinctWays[i - 1] + distinctWays[i - 2]`**
- This is the core logic — **exactly the same formula** as top-down.
- Ways to reach stair `i` = ways to reach `i-1` (then take 1 step) + ways to reach `i-2` (then take 2 steps).
- The result is stored in the array at index `i`.
- Since we're going **left to right**, `distinctWays[i-1]` and `distinctWays[i-2]` are **always already computed** — no recursion needed!

**Line 24 — `return distinctWays[n]`**
- After the loop finishes, `distinctWays[n]` holds our final answer — return it.

---

#### Quick Dry Run: `climbStairs(3)`

**Initial state:** `distinctWays = [1, 1]`

**Loop iteration `i = 2`:**
- Line 22: `distinctWays[2] = distinctWays[1] + distinctWays[0]`
- `distinctWays[2] = 1 + 1 = 2`
- Array: `[1, 1, 2]`

**Loop iteration `i = 3`:**
- Line 22: `distinctWays[3] = distinctWays[2] + distinctWays[1]`
- `distinctWays[3] = 2 + 1 = 3`
- Array: `[1, 1, 2, 3]`

**Loop ends** (`i = 4 > n`, condition `i <= 3` is false)

**Line 24:** `return distinctWays[3]` → `return 3`

```
Index:         0    1    2    3
distinctWays: [1,   1,   2,   3]
                         ↑    ↑
                       1+1  2+1
```

> ✅ **Answer: 3** — There are 3 distinct ways to climb to stair 3.

---

#### Top-Down vs Bottom-Up Comparison

| Aspect          | Top-Down (Memoization)        | Bottom-Up (Tabulation)        |
|-----------------|-------------------------------|-------------------------------|
| **Approach**    | Recursion + cache             | Iteration + array             |
| **Direction**   | Starts from `n`, goes down    | Starts from `0`, goes up      |
| **Storage**     | `dp` object (only what's needed) | `distinctWays` array (all values) |
| **Time**        | O(n)                          | O(n)                          |
| **Space**       | O(n) call stack + O(n) cache  | O(n) array only               |
| **Stack overflow?** | Possible for very large `n` | Never (no recursion)      |