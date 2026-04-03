### [Leetcode 509. Fibonacci Number](https://leetcode.com/problems/fibonacci-number/description/?envType=problem-list-v2&envId=dynamic-programming)

---

## Overlapping Subproblems in Recursive Fibonacci

The naive recursive approach recalculates the **same subproblems** many times. Below is the full recursion tree for `fib(5)`:

```mermaid
graph TD
    A["fib(5)"] --> B["fib(4)"]
    A --> C["fib(3) ⚠️"]

    B --> D["fib(3) ⚠️"]
    B --> E["fib(2) ⚠️"]

    D --> F["fib(2) ⚠️"]
    D --> G["fib(1) ✅"]

    F --> H["fib(1) ✅"]
    F --> I["fib(0) ✅"]

    E --> J["fib(1) ✅"]
    E --> K["fib(0) ✅"]

    C --> L["fib(2) ⚠️"]
    C --> M["fib(1) ✅"]

    L --> N["fib(1) ✅"]
    L --> O["fib(0) ✅"]

### Legend
- 🟡 **Yellow (⚠️)** — `fib(3)` calculated **2 times**
- 🔴 **Red (⚠️)** — `fib(2)` calculated **3 times**
- 🟢 **Green (✅)** — Base cases (`fib(1)`, `fib(0)`) — no further splitting
```
### Call Frequency Table

| Subproblem | Times Computed |
|------------|:--------------:|
| `fib(5)`   |       1        |
| `fib(4)`   |       1        |
| `fib(3)`   |       2        |
| `fib(2)`   |       3        |
| `fib(1)`   |       5        |
| `fib(0)`   |       3        |
| **Total**  |     **15**     |

> **Key Takeaway:** To compute just `fib(5)`, the naive recursion makes **15 function calls** instead of 6 unique computations. This grows exponentially — `fib(n)` has **O(2ⁿ)** time complexity because nearly every call branches into two more calls, and previously solved subproblems are never reused.
>
> This is exactly the problem **Dynamic Programming** solves — by storing (memoizing) results of subproblems, each `fib(k)` is computed only **once**, bringing the time complexity down to **O(n)**.

- When we solved Fibonnaci series using recursion then Time Complexity was O(2^n) and Space Complexity was O(n).
-- There are mainy overlapping subproblems in the recursive solution. For example, when calculating fib(5), we calculate fib(3) twice, fib(2) three times, and so on. This redundancy leads to the exponential time complexity.
- But we can solve this problem using DP and optimize the time complexity to O(n) and Space Complexity to O(1).

### Algorithm

- There are 2 ways of implementationg DP 
    1. Memoization (Top-Down)
        - It is solved using recursion.

    2. Tabulation (Bottom-Up)
        - It is solved using iteration.


- Solving using Memoization (Top-Down)
    - We will use recursion + extra space to store the results of subproblems.
    - For storing the results of subproblems we can use Map or object as retrieving result becomes very fast in O(1) TC.

- Solving using Tabulation (Bottom-Up)
    - We will use iteration  where we store the base cases [0,1] and then calculate the result for n.
    The solution is in [bottom_up](./solution_bottom_up.js)
    
    
### Dry Run

Reference code:
```js
let resultStore = {};                              // Line 17
var fib = function (n) {                           // Line 18
    if (n <= 1) {                                  // Line 20
        return n;                                  // Line 21
    }
    if (!resultStore[n]) {                         // Line 23
        resultStore[n] = fib(n - 1) + fib(n - 2); // Line 24
    }
    return resultStore[n]                          // Line 26
};
```

> `resultStore` is declared **outside** the function (Line 17), so it **persists across all calls** and keeps accumulating cached results.

---

#### Example 1: `fib(2)` → Output: **1**

**Initial state:** `resultStore = {}`

**① Call `fib(2)`**
- Line 20: `n <= 1` → `2 <= 1` → **false**, skip
- Line 23: `!resultStore[2]` → `!undefined` → **true**, enter block
- Line 24: Need to compute `fib(n-1) + fib(n-2)` = `fib(1) + fib(0)`
- ⏸️ Pause `fib(2)` — first we must resolve `fib(1)`

    **② Call `fib(1)`**
    - Line 20: `n <= 1` → `1 <= 1` → **true** ✅
    - Line 21: `return 1`
    - 🔙 Returns **1** back to `fib(2)`

    **③ Call `fib(0)`**
    - Line 20: `n <= 1` → `0 <= 1` → **true** ✅
    - Line 21: `return 0`
    - 🔙 Returns **0** back to `fib(2)`

**① Back in `fib(2)`**
- Line 24: `resultStore[2] = 1 + 0 = 1` → **stored!**
- Line 26: `return resultStore[2]` → `return 1`

```
resultStore = { 2: 1 }
```

> ✅ **Final Answer: `1`** — `F(2) = F(1) + F(0) = 1 + 0 = 1`

---

#### Example 2: `fib(3)` → Output: **2**

**Initial state:** `resultStore = { 2: 1 }` *(carried over from Example 1)*

**① Call `fib(3)`**
- Line 20: `n <= 1` → `3 <= 1` → **false**, skip
- Line 23: `!resultStore[3]` → `!undefined` → **true**, enter block
- Line 24: Need to compute `fib(2) + fib(1)`
- ⏸️ Pause `fib(3)` — first we must resolve `fib(2)`

    **② Call `fib(2)`**
    - Line 20: `n <= 1` → `2 <= 1` → **false**, skip
    - Line 23: `!resultStore[2]` → `!1` → **false** 🔵 **Cache hit!**
    - Line 24: Skipped (already in store)
    - Line 26: `return resultStore[2]` → `return 1`
    - 🔙 Returns **1** back to `fib(3)` — **no recursion needed!**

    **③ Call `fib(1)`**
    - Line 20: `n <= 1` → `1 <= 1` → **true** ✅
    - Line 21: `return 1`
    - 🔙 Returns **1** back to `fib(3)`

**① Back in `fib(3)`**
- Line 24: `resultStore[3] = 1 + 1 = 2` → **stored!**
- Line 26: `return resultStore[3]` → `return 2`

```
resultStore = { 2: 1, 3: 2 }
```

> ✅ **Final Answer: `2`** — `fib(2)` was a cache hit, no redundant recursion!
> `F(3) = F(2) + F(1) = 1 + 1 = 2`

---

#### Example 3: `fib(4)` → Output: **3**

**Initial state:** `resultStore = { 2: 1, 3: 2 }` *(carried over from Example 2)*

**① Call `fib(4)`**
- Line 20: `n <= 1` → `4 <= 1` → **false**, skip
- Line 23: `!resultStore[4]` → `!undefined` → **true**, enter block
- Line 24: Need to compute `fib(3) + fib(2)`
- ⏸️ Pause `fib(4)` — first we must resolve `fib(3)`

    **② Call `fib(3)`**
    - Line 20: `n <= 1` → `3 <= 1` → **false**, skip
    - Line 23: `!resultStore[3]` → `!2` → **false** 🔵 **Cache hit!**
    - Line 26: `return resultStore[3]` → `return 2`
    - 🔙 Returns **2** back to `fib(4)` — **no recursion needed!**

    **③ Call `fib(2)`**
    - Line 20: `n <= 1` → `2 <= 1` → **false**, skip
    - Line 23: `!resultStore[2]` → `!1` → **false** 🔵 **Cache hit!**
    - Line 26: `return resultStore[2]` → `return 1`
    - 🔙 Returns **1** back to `fib(4)` — **no recursion needed!**

**① Back in `fib(4)`**
- Line 24: `resultStore[4] = 2 + 1 = 3` → **stored!**
- Line 26: `return resultStore[4]` → `return 3`

```
resultStore = { 2: 1, 3: 2, 4: 3 }
```

> ✅ **Final Answer: `3`** — **Both** `fib(3)` and `fib(2)` were cache hits! Zero redundant recursion.
> `F(4) = F(3) + F(2) = 2 + 1 = 3`

---

#### 🔑 Key Observation

```
fib(2) → resultStore grows:  {}           → { 2: 1 }
fib(3) → resultStore grows:  { 2: 1 }     → { 2: 1, 3: 2 }
fib(4) → resultStore grows:  { 2: 1, 3: 2 } → { 2: 1, 3: 2, 4: 3 }
```

> Each subsequent call benefits from **all previously stored results**. With memoization, each `fib(k)` is computed **exactly once** — bringing time complexity from **O(2ⁿ)** down to **O(n)**.
