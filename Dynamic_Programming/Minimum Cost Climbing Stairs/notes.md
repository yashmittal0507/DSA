### [Leetcode 746. Minimum Cost Climbing Stairs](https://leetcode.com/problems/min-cost-climbing-stairs/description/?envType=problem-list-v2&envId=dynamic-programming)

---

### Algorithm

- Lets take a example .
```javascript
    Input: cost = [10,15,20]
Output: 15
Explanation: You will start at index 1.
- Pay 15 and climb two steps to reach the top.
The total cost is 15.

```
- The top of the floor is at index n i.e 3 in this case.
- So the minimum Cost to reach 3 will be: minimumCost to reach 2 + cost[2] or minimumCost to reach 1 + cost[1].
 `minimumCost(3) = minimimumCost(2) + cost[2] or minimumCost(1) + cost[1]`
 - Similarly minimumCost to reach 2 will be : minimumCost to reach 1 + cost[1] or minimumCost to reach 0 + cost[0]
 `minimumCost(2) = minimumCost(1) + cost[1] or minimumCost(0) + cost[0]`
- Base case as mentioned will be ,either we can start from index 0 or index 1.
 so minimumCost(0)=cost[0] and minimumCost(1)=cost[1]

- So here we can see overlapping sub problems and we can use dynamic programming to solve this problem.. Here minmum Cost of 1 is overlapping.

so final formula will be:
`minimumCost(i) = Math.min(minimumCost(i-1) + cost[i-1], minimumCost(i-2) + cost[i-2])` 

`Base case minimimumCost(0) = 0 and minimumCost(1) = 0 since we can start from 0 or 1 so to reach 0 or 1 we are not paying any cost.
But yes once we are going to top from 0 or 1 then we add the cost of step 0 or 1 to reach to the top.`

### video explantion

https://namastedev.com/learn/namaste-dsa/minimum-cost-climbing-stairs

### Solution

#### Using Bottom Up approach using iteration (Tabulation)

see this [solution](./solution_bottom_up.js)

---

### Code Explanation (Line by Line)

```javascript
var minCostClimbingStairs = function (cost) {
```
- **Line 31:** Declares the function `minCostClimbingStairs` which takes one parameter:
  - `cost` → array where `cost[i]` is the cost of stepping on step `i`.

```javascript
    let n = cost.length;
```
- **Line 32:** Stores the total number of steps. The **top of the floor** is at index `n` (one position beyond the last element of the array).

```javascript
    const minimumCostDP = [0, 0]
```
- **Line 33:** Initializes the DP array with base cases:
  - `minimumCostDP[0] = 0` → cost to **reach** step 0 is `0` (we can start here for free).
  - `minimumCostDP[1] = 0` → cost to **reach** step 1 is `0` (we can start here for free too).
  - **Important:** This is the cost to *reach* a step, NOT the cost to *leave* it. The cost of the step itself (`cost[i]`) is paid when you *climb from* that step.

```javascript
    for (let i = 2; i <= n; i++) {
```
- **Line 34:** Loop from `i = 2` up to and **including** `n`. We go up to `n` (not `n-1`) because the top of the floor is at position `n` (beyond the last step in the cost array).

```javascript
        minimumCostDP[i] = Math.min(
            minimumCostDP[i - 1] + cost[i - 1],
            minimumCostDP[i - 2] + cost[i - 2]
        )
```
- **Line 35:** The **core DP recurrence**. To reach step `i`, we have two choices:
  - **Option A:** Come from step `i-1` → pay `minimumCostDP[i-1]` (cost to reach `i-1`) + `cost[i-1]` (cost to climb from `i-1`).
  - **Option B:** Come from step `i-2` → pay `minimumCostDP[i-2]` (cost to reach `i-2`) + `cost[i-2]` (cost to climb from `i-2`).
  - We take the **minimum** of both options.

```javascript
    console.log(minimumCostDP);
```
- **Line 37:** Prints the entire DP table for debugging/visualization.

```javascript
    return minimumCostDP[n];
```
- **Line 38:** Returns `minimumCostDP[n]` — the minimum cost to reach the **top of the floor** (position `n`).

---

### Dry Run

---

#### 🔹 Dry Run — Example 1: `cost = [10, 15, 20]`

`n = 3` (top of floor is at index 3)

**Base case:** `minimumCostDP = [0, 0]`

| i | Option A: `minimumCostDP[i-1] + cost[i-1]` | Option B: `minimumCostDP[i-2] + cost[i-2]` | `Math.min(A, B)` | minimumCostDP |
|---|---------------------------------------------|---------------------------------------------|-------------------|---------------|
| 2 | `minimumCostDP[1] + cost[1]` = `0 + 15` = **15** | `minimumCostDP[0] + cost[0]` = `0 + 10` = **10** | `min(15, 10)` = **10** | `[0, 0, 10]` |
| 3 | `minimumCostDP[2] + cost[2]` = `10 + 20` = **30** | `minimumCostDP[1] + cost[1]` = `0 + 15` = **15** | `min(30, 15)` = **15** | `[0, 0, 10, 15]` |

**Return:** `minimumCostDP[3]` = **15**

✅ **Output: `15`**

> **Explanation:** The cheapest path is to start at index 1 (cost = 0 to reach it), pay `cost[1] = 15`, and jump 2 steps to the top. Total = **15**.

---

#### 🔹 Dry Run — Example 2: `cost = [1, 100, 1, 1, 1, 100, 1, 1, 100, 1]`

`n = 10` (top of floor is at index 10)

**Base case:** `minimumCostDP = [0, 0]`

| i | Option A: `dp[i-1] + cost[i-1]` | Option B: `dp[i-2] + cost[i-2]` | `min(A, B)` | minimumCostDP[i] |
|---|----------------------------------|----------------------------------|-------------|------------------|
| 2 | `dp[1] + cost[1]` = `0 + 100` = **100** | `dp[0] + cost[0]` = `0 + 1` = **1** | **1** | `1` |
| 3 | `dp[2] + cost[2]` = `1 + 1` = **2** | `dp[1] + cost[1]` = `0 + 100` = **100** | **2** | `2` |
| 4 | `dp[3] + cost[3]` = `2 + 1` = **3** | `dp[2] + cost[2]` = `1 + 1` = **2** | **2** | `2` |
| 5 | `dp[4] + cost[4]` = `2 + 1` = **3** | `dp[3] + cost[3]` = `2 + 1` = **3** | **3** | `3` |
| 6 | `dp[5] + cost[5]` = `3 + 100` = **103** | `dp[4] + cost[4]` = `2 + 1` = **3** | **3** | `3` |
| 7 | `dp[6] + cost[6]` = `3 + 1` = **4** | `dp[5] + cost[5]` = `3 + 100` = **103** | **4** | `4` |
| 8 | `dp[7] + cost[7]` = `4 + 1` = **5** | `dp[6] + cost[6]` = `3 + 1` = **4** | **4** | `4` |
| 9 | `dp[8] + cost[8]` = `4 + 100` = **104** | `dp[7] + cost[7]` = `4 + 1` = **5** | **5** | `5` |
| 10 | `dp[9] + cost[9]` = `5 + 1` = **6** | `dp[8] + cost[8]` = `4 + 100` = **104** | **6** | `6` |

**Final DP table:** `[0, 0, 1, 2, 2, 3, 3, 4, 4, 5, 6]`

**Return:** `minimumCostDP[10]` = **6**

✅ **Output: `6`**

> **Path taken:** Start at index 0 → pay 1, jump to index 2 → pay 1, jump to index 4 → pay 1, jump to index 6 → pay 1, step to index 7 → pay 1, jump to index 9 → pay 1, step to top. Total = **6**.

---

### Key Takeaways

1. **Bottom-Up (Tabulation):** We build the DP table iteratively from smallest subproblems (`i=0,1`) up to the answer (`i=n`). No recursion, no stack overflow risk.

2. **Why `minimumCostDP[0] = 0` and not `cost[0]`?** Because reaching step 0 is free (you can start there). You only pay `cost[0]` when you **leave** step 0 to climb higher.

3. **Why loop to `i <= n`?** The "top" is one position beyond the last step. The last step is `cost[n-1]`, but the destination is index `n`.

4. **Time Complexity:** `O(n)` — single pass through the cost array.

5. **Space Complexity:** `O(n)` — for the DP array. (Can be optimized to `O(1)` by only keeping the last two values.)
