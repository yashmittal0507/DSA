### [Leetcode 122. Best Time to Buy and Sell Stock II](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/description/)

---

### Problem Statement

You are given an integer array `prices` where `prices[i]` is the price of a given stock on the `i`th day.

On each day, you may decide to buy and/or sell the stock. You can only hold **at most one share** of the stock at any time. However, you can buy it then immediately sell it on the **same day**.

Find and return the **maximum profit** you can achieve.

**Constraints:**
- `1 <= prices.length <= 3 * 10^4`
- `0 <= prices[i] <= 10^4`

---

### Understanding the Problem

Imagine you're a stock trader who can see into the future — you know the stock price for every day. Your goal is to maximize profit by buying and selling as many times as you want, with these rules:

1. You can only hold **one share at a time** — you must sell before buying again.
2. You can buy and sell on the **same day** (buy → sell instantly).
3. You want to find the **maximum total profit** from all your transactions combined.

Unlike the "Buy and Sell Stock I" problem (where you can only make ONE transaction), here you can make **unlimited transactions**. The key question is: **which days should you buy and which days should you sell?**

---

### Building Intuition Using an Example

Let's take `prices = [7, 1, 5, 3, 6, 4]` and think about what happens visually.

```
Price
  7 |  *
  6 |                    *
  5 |           *
  4 |                          *
  3 |                 *
  2 |
  1 |        *
    +--+--+--+--+--+--+--
       0  1  2  3  4  5    Day
```

Now, as a trader who can see the future, what's the best strategy?

```
Day 0 → Day 1: Price drops from 7 to 1  → DON'T BUY on day 0
Day 1 → Day 2: Price rises from 1 to 5  → BUY on day 1, SELL on day 2 → Profit = 5 - 1 = 4
Day 2 → Day 3: Price drops from 5 to 3  → DON'T BUY on day 2 (we already sold)
Day 3 → Day 4: Price rises from 3 to 6  → BUY on day 3, SELL on day 4 → Profit = 6 - 3 = 3
Day 4 → Day 5: Price drops from 6 to 4  → DON'T BUY on day 4 (we already sold)

Total profit = 4 + 3 = 7
```

**The pattern:** Every time the price goes UP from one day to the next, we should **capture that gain**. Every time it goes DOWN, we should **skip** (don't hold the stock).

**Brute force idea:** At each day, we have a choice — buy, sell, or skip. We can try ALL possible combinations of buy/sell decisions using recursion and pick the one that gives maximum profit. We use memoization to avoid recalculating the same states.

**Greedy (optimized) idea:** We don't need to think about complex buy/sell timing. Just add up **every upward movement** — whenever `prices[i] > prices[i-1]`, add the difference to our profit. This works because the sum of all individual gains equals the maximum possible profit.

```
prices = [7, 1, 5, 3, 6, 4]

Day 1→2: 5 - 1 = +4 (price went up → add it)
Day 2→3: 3 - 5 = -2 (price went down → skip)
Day 3→4: 6 - 3 = +3 (price went up → add it)
Day 4→5: 4 - 6 = -2 (price went down → skip)

Total = 4 + 3 = 7 ✅
```

> **Why does the greedy approach equal the "best" buy-sell strategy?** Suppose the price goes 1 → 3 → 5. Buying at 1 and selling at 5 gives profit = 4. But buying at 1, selling at 3, buying at 3, selling at 5 also gives (3-1) + (5-3) = 2 + 2 = 4. They're the same! Summing consecutive increases always equals the total rise, so we never miss out on any profit.

---

### Brute Force Approach — Recursion with Memoization

#### Algorithm Steps

1. Define a recursive function `solve(index, canBuy)` where:
   - `index` = the current day (0-indexed)
   - `canBuy` = whether we're allowed to buy (`1`) or must sell (`0`)
2. **Base case:** If `index >= n` (past the last day), return `0` — no more profit possible.
3. If we **can buy** (`canBuy === 1`), we have two choices:
   - **Buy today:** Pay `prices[index]` and move to next day with `canBuy = 0` (now we must sell). Profit = `-prices[index] + solve(index + 1, 0)`
   - **Skip today:** Don't buy, move to next day still able to buy. Profit = `solve(index + 1, 1)`
   - Take the **maximum** of both choices.
4. If we **must sell** (`canBuy === 0`), we have two choices:
   - **Sell today:** Receive `prices[index]` and move to next day with `canBuy = 1` (now we can buy again). Profit = `prices[index] + solve(index + 1, 1)`
   - **Skip today:** Don't sell, move to next day still needing to sell. Profit = `solve(index + 1, 0)`
   - Take the **maximum** of both choices.
5. Use a **memoization table** `dp[index][canBuy]` to cache results and avoid redundant computation.
6. Start the recursion with `solve(0, 1)` — we begin at day 0, allowed to buy.

#### Code

```js
var maxProfit = function (prices) {
    const n = prices.length;
    const dp = Array.from({ length: n }, () => new Array(2).fill(-1));

    function solve(index, canBuy) {
        if (index >= n) return 0;

        if (dp[index][canBuy] !== -1) return dp[index][canBuy];

        let profit;

        if (canBuy) {
            const buy = -prices[index] + solve(index + 1, 0);
            const skip = solve(index + 1, 1);
            profit = Math.max(buy, skip);
        } else {
            const sell = prices[index] + solve(index + 1, 1);
            const skip = solve(index + 1, 0);
            profit = Math.max(sell, skip);
        }

        dp[index][canBuy] = profit;
        return profit;
    }

    return solve(0, 1);
};
```

#### Line-by-Line Code Explanation

```js
var maxProfit = function (prices) {
```
- Define the function that takes the `prices` array.

```js
    const n = prices.length;
```
- Store the number of days. We'll use this as our boundary check.

```js
    const dp = Array.from({ length: n }, () => new Array(2).fill(-1));
```
- Create a 2D memoization array of size `n × 2`. Each cell `dp[i][j]` stores the max profit starting from day `i` with buy-state `j` (1 = can buy, 0 = must sell). Initialized to `-1` meaning "not computed yet".

> **Why `n × 2`?** There are `n` possible days and 2 possible states (can buy or must sell). So there are `n × 2 = 2n` unique subproblems.

```js
    function solve(index, canBuy) {
```
- Define the recursive helper. `index` tracks the current day, `canBuy` tracks whether we're allowed to buy (1) or must sell (0).

```js
        if (index >= n) return 0;
```
- **Base case:** If we've gone past the last day, there's no more profit to make. Return 0.

```js
        if (dp[index][canBuy] !== -1) return dp[index][canBuy];
```
- **Memoization check:** If we've already solved this subproblem, return the cached result. This prevents recalculating the same state.

```js
        let profit;
```
- Declare a variable to store the maximum profit for this state.

```js
        if (canBuy) {
```
- If we're allowed to buy today (we don't currently hold a stock):

```js
            const buy = -prices[index] + solve(index + 1, 0);
```
- **Option 1 — Buy:** We spend `prices[index]` (negative because it's a cost), then move to the next day where we must sell (`canBuy = 0`).

```js
            const skip = solve(index + 1, 1);
```
- **Option 2 — Skip:** Don't buy today, move to the next day still able to buy.

```js
            profit = Math.max(buy, skip);
```
- Take whichever option gives more profit.

```js
        } else {
```
- If we must sell today (we currently hold a stock):

```js
            const sell = prices[index] + solve(index + 1, 1);
```
- **Option 1 — Sell:** We receive `prices[index]` (positive — it's income), then move to the next day where we can buy again (`canBuy = 1`).

```js
            const skip = solve(index + 1, 0);
```
- **Option 2 — Skip:** Don't sell today, move to the next day still needing to sell.

```js
            profit = Math.max(sell, skip);
        }
```
- Take whichever option gives more profit.

```js
        dp[index][canBuy] = profit;
        return profit;
```
- Cache the result in `dp` and return it.

```js
    }

    return solve(0, 1);
};
```
- Start the recursion from day 0 with `canBuy = 1` (we begin without holding any stock, so we're allowed to buy). The return value is the maximum profit.

---

#### Dry Run — Brute Force

##### Example 1: `prices = [7, 1, 5, 3, 6, 4]`

`n = 6`

We call `solve(0, 1)` — start at day 0, can buy.

The recursion tree explores all buy/skip/sell/skip possibilities. Let's trace the key calls:

**Building from the base cases upward:**

| Call | index | canBuy | Choices | Result | Reasoning |
|------|-------|--------|---------|--------|-----------|
| `solve(6, 0)` | 6 | 0 | Base case | **0** | Past last day |
| `solve(6, 1)` | 6 | 1 | Base case | **0** | Past last day |
| `solve(5, 0)` | 5 | 0 (sell) | sell: `4 + solve(6,1) = 4+0 = 4`, skip: `solve(6,0) = 0` | **4** | Best to sell at price 4 |
| `solve(5, 1)` | 5 | 1 (buy) | buy: `-4 + solve(6,0) = -4+0 = -4`, skip: `solve(6,1) = 0` | **0** | Don't buy on last day (can't sell later) |
| `solve(4, 0)` | 4 | 0 (sell) | sell: `6 + solve(5,1) = 6+0 = 6`, skip: `solve(5,0) = 4` | **6** | Better to sell at price 6 |
| `solve(4, 1)` | 4 | 1 (buy) | buy: `-6 + solve(5,0) = -6+4 = -2`, skip: `solve(5,1) = 0` | **0** | Don't buy at price 6 |
| `solve(3, 0)` | 3 | 0 (sell) | sell: `3 + solve(4,1) = 3+0 = 3`, skip: `solve(4,0) = 6` | **6** | Better to skip and sell at day 4 |
| `solve(3, 1)` | 3 | 1 (buy) | buy: `-3 + solve(4,0) = -3+6 = 3`, skip: `solve(4,1) = 0` | **3** | Buy at 3, sell at 6 = profit 3 |
| `solve(2, 0)` | 2 | 0 (sell) | sell: `5 + solve(3,1) = 5+3 = 8`, skip: `solve(3,0) = 6` | **8** | Sell at 5, then buy at 3 and sell at 6 |
| `solve(2, 1)` | 2 | 1 (buy) | buy: `-5 + solve(3,0) = -5+6 = 1`, skip: `solve(3,1) = 3` | **3** | Skip — better to buy at day 3 |
| `solve(1, 0)` | 1 | 0 (sell) | sell: `1 + solve(2,1) = 1+3 = 4`, skip: `solve(2,0) = 8` | **8** | Skip — sell later for more |
| `solve(1, 1)` | 1 | 1 (buy) | buy: `-1 + solve(2,0) = -1+8 = 7`, skip: `solve(2,1) = 3` | **7** | Buy at 1! Then sell at 5, buy at 3, sell at 6 |
| `solve(0, 0)` | 0 | 0 (sell) | sell: `7 + solve(1,1) = 7+7 = 14`, skip: `solve(1,0) = 8` | **14** | (Not reachable from start) |
| `solve(0, 1)` | 0 | 1 (buy) | buy: `-7 + solve(1,0) = -7+8 = 1`, skip: `solve(1,1) = 7` | **7** | Skip day 0, buy at day 1 |

**Result: `7`** ✅

The optimal strategy: Buy at day 1 (price 1), sell at day 2 (price 5) → profit 4. Buy at day 3 (price 3), sell at day 4 (price 6) → profit 3. Total = 7.

---

##### Example 2: `prices = [1, 2, 3, 4, 5]`

`n = 5`

| Call | index | canBuy | Choices | Result | Reasoning |
|------|-------|--------|---------|--------|-----------|
| `solve(5, 0)` | 5 | 0 | Base case | **0** | Past last day |
| `solve(5, 1)` | 5 | 1 | Base case | **0** | Past last day |
| `solve(4, 0)` | 4 | 0 (sell) | sell: `5 + 0 = 5`, skip: `0` | **5** | Sell at 5 |
| `solve(4, 1)` | 4 | 1 (buy) | buy: `-5 + 0 = -5`, skip: `0` | **0** | Don't buy on last day |
| `solve(3, 0)` | 3 | 0 (sell) | sell: `4 + 0 = 4`, skip: `5` | **5** | Skip, sell at day 4 for more |
| `solve(3, 1)` | 3 | 1 (buy) | buy: `-4 + 5 = 1`, skip: `0` | **1** | Buy at 4, sell at 5 |
| `solve(2, 0)` | 2 | 0 (sell) | sell: `3 + 1 = 4`, skip: `5` | **5** | Skip, sell later |
| `solve(2, 1)` | 2 | 1 (buy) | buy: `-3 + 5 = 2`, skip: `1` | **2** | Buy at 3, sell at 5 |
| `solve(1, 0)` | 1 | 0 (sell) | sell: `2 + 2 = 4`, skip: `5` | **5** | Skip, sell later |
| `solve(1, 1)` | 1 | 1 (buy) | buy: `-2 + 5 = 3`, skip: `2` | **3** | Buy at 2, sell at 5 |
| `solve(0, 0)` | 0 | 0 (sell) | sell: `1 + 3 = 4`, skip: `5` | **5** | (Not reachable from start) |
| `solve(0, 1)` | 0 | 1 (buy) | buy: `-1 + 5 = 4`, skip: `3` | **4** | Buy at 1, then best path gives +5 |

**Result: `4`** ✅

The price goes up every day, so buy on day 0 (price 1), sell on day 4 (price 5). Profit = 4. This is the same as summing all consecutive gains: (2-1) + (3-2) + (4-3) + (5-4) = 1+1+1+1 = 4.

---

##### Example 3: `prices = [7, 6, 4, 3, 1]`

`n = 5`

| Call | index | canBuy | Choices | Result | Reasoning |
|------|-------|--------|---------|--------|-----------|
| `solve(5, *)` | 5 | * | Base case | **0** | Past last day |
| `solve(4, 0)` | 4 | 0 | sell: `1 + 0 = 1`, skip: `0` | **1** | Sell at 1 |
| `solve(4, 1)` | 4 | 1 | buy: `-1 + 0 = -1`, skip: `0` | **0** | Don't buy |
| `solve(3, 0)` | 3 | 0 | sell: `3 + 0 = 3`, skip: `1` | **3** | Sell at 3 |
| `solve(3, 1)` | 3 | 1 | buy: `-3 + 1 = -2`, skip: `0` | **0** | Don't buy |
| `solve(2, 0)` | 2 | 0 | sell: `4 + 0 = 4`, skip: `3` | **4** | Sell at 4 |
| `solve(2, 1)` | 2 | 1 | buy: `-4 + 3 = -1`, skip: `0` | **0** | Don't buy |
| `solve(1, 0)` | 1 | 0 | sell: `6 + 0 = 6`, skip: `4` | **6** | Sell at 6 |
| `solve(1, 1)` | 1 | 1 | buy: `-6 + 4 = -2`, skip: `0` | **0** | Don't buy |
| `solve(0, 1)` | 0 | 1 | buy: `-7 + 6 = -1`, skip: `0` | **0** | Don't buy! |

**Result: `0`** ✅

Prices only decrease — there's no profitable transaction. The best strategy is to not trade at all.

---

#### Time and Space Complexity — Brute Force

| | Complexity | Reasoning |
|--|-----------|-----------|
| **Time** | **O(n)** | There are `n × 2 = 2n` unique states (each day × buy or sell). Each state is computed once (thanks to memoization) and involves O(1) work. So total time is O(2n) = O(n). |
| **Space** | **O(n)** | The memoization table `dp` uses `n × 2` space = O(n). The recursion call stack can go up to `n` levels deep (one call per day), adding another O(n). Total: O(n) + O(n) = O(n). |

---

### Optimized Approach — Greedy (Sum of Consecutive Gains)

#### Key Insight

We don't need recursion or dynamic programming at all! The answer is simply: **add up every price increase from one day to the next**.

Why? Because every upward movement represents a profitable transaction. And since we can make unlimited transactions:
- If price goes `1 → 5`, whether we buy at 1 and sell at 5 (profit 4) OR buy at 1 sell at 3 buy at 3 sell at 5 (profit 2+2=4), the result is the same.
- If price goes `5 → 3`, we simply don't trade — no loss.

So the maximum profit is the **sum of all positive consecutive differences**: `Σ max(0, prices[i] - prices[i-1])` for `i` from 1 to n-1.

#### Algorithm Steps

1. Initialize `profit = 0`.
2. Loop through the array from index `1` to `n - 1`.
3. For each day `i`, if `prices[i] > prices[i - 1]` (price went up), add the difference to `profit`.
4. Return `profit`.

#### Code

```js
var maxProfit = function (prices) {
    let profit = 0;

    for (let i = 1; i < prices.length; i++) {
        if (prices[i] > prices[i - 1]) {
            profit += prices[i] - prices[i - 1];
        }
    }

    return profit;
};
```

#### Line-by-Line Code Explanation

```js
var maxProfit = function (prices) {
```
- Define the function that takes the `prices` array.

```js
    let profit = 0;
```
- Initialize total profit to 0. We'll accumulate gains here.

```js
    for (let i = 1; i < prices.length; i++) {
```
- Loop starting from day 1 (we need to compare with the previous day). We go through each consecutive pair of days.

```js
        if (prices[i] > prices[i - 1]) {
```
- Check if today's price is higher than yesterday's. If yes, this represents a profitable opportunity.

```js
            profit += prices[i] - prices[i - 1];
```
- Add the gain (today's price minus yesterday's price) to our total profit. This is like saying "we bought yesterday and sold today."

```js
        }
    }
```
- If the price went down or stayed the same, we do nothing — we simply don't trade that day. Close the loop.

```js
    return profit;
};
```
- Return the total accumulated profit.

---

#### Dry Run — Optimized (Greedy)

##### Example 1: `prices = [7, 1, 5, 3, 6, 4]`

`profit = 0`

| i | prices[i] | prices[i-1] | prices[i] > prices[i-1]? | Gain | profit |
|---|-----------|-------------|--------------------------|------|--------|
| 1 | 1 | 7 | 1 > 7? **No** | — | 0 |
| 2 | 5 | 1 | 5 > 1? **Yes** | 5 - 1 = 4 | 0 + 4 = **4** |
| 3 | 3 | 5 | 3 > 5? **No** | — | 4 |
| 4 | 6 | 3 | 6 > 3? **Yes** | 6 - 3 = 3 | 4 + 3 = **7** |
| 5 | 4 | 6 | 4 > 6? **No** | — | 7 |

**Result: `7`** ✅

---

##### Example 2: `prices = [1, 2, 3, 4, 5]`

`profit = 0`

| i | prices[i] | prices[i-1] | prices[i] > prices[i-1]? | Gain | profit |
|---|-----------|-------------|--------------------------|------|--------|
| 1 | 2 | 1 | 2 > 1? **Yes** | 2 - 1 = 1 | 0 + 1 = **1** |
| 2 | 3 | 2 | 3 > 2? **Yes** | 3 - 2 = 1 | 1 + 1 = **2** |
| 3 | 4 | 3 | 4 > 3? **Yes** | 4 - 3 = 1 | 2 + 1 = **3** |
| 4 | 5 | 4 | 5 > 4? **Yes** | 5 - 4 = 1 | 3 + 1 = **4** |

**Result: `4`** ✅

Every consecutive pair goes up, so we capture every gain. Equivalent to buying at 1, selling at 5.

---

##### Example 3: `prices = [7, 6, 4, 3, 1]`

`profit = 0`

| i | prices[i] | prices[i-1] | prices[i] > prices[i-1]? | Gain | profit |
|---|-----------|-------------|--------------------------|------|--------|
| 1 | 6 | 7 | 6 > 7? **No** | — | 0 |
| 2 | 4 | 6 | 4 > 6? **No** | — | 0 |
| 3 | 3 | 4 | 3 > 4? **No** | — | 0 |
| 4 | 1 | 3 | 1 > 3? **No** | — | 0 |

**Result: `0`** ✅

Prices only decrease — no profitable transaction exists. We don't trade at all.

---

#### Time and Space Complexity — Optimized

| | Complexity | Reasoning |
|--|-----------|-----------|
| **Time** | **O(n)** | We make a single pass through the array, visiting each element exactly once. Each iteration does O(1) work (one comparison and possibly one addition). Total: O(n). |
| **Space** | **O(1)** | We only use a single variable `profit`. No extra arrays, no recursion stack, no data structures. Space usage doesn't grow with input size. |

---

### Comparison: Brute Force vs Optimized

| | Brute Force (Recursion + Memoization) | Optimized (Greedy) |
|--|---------------------------------------|---------------------|
| **Time** | O(n) | O(n) |
| **Space** | O(n) | **O(1)** ✅ |
| **Approach** | Try all buy/sell/skip combinations recursively, memoize results | Sum all positive consecutive differences |
| **Extra data structures?** | Yes (2D dp array + recursion stack) | No |
| **Simplicity** | Complex — recursive thinking required | Very simple — single loop |
| **Key idea** | At each day, choose to buy/sell/skip and pick the max | Every upward price movement = free profit |
| **When to use** | Good foundation for harder variants (with cooldown, fees, or limited transactions) | Perfect for this specific problem with unlimited transactions |

> **Key insight:** The greedy approach works because with unlimited transactions, the maximum profit is always the sum of all upward price movements. This is mathematically equivalent to "buying at every valley and selling at every peak." The brute force approach, while more complex for this problem, introduces a DP framework that's essential for harder stock problems (like with transaction fees, cooldowns, or limited transactions).
