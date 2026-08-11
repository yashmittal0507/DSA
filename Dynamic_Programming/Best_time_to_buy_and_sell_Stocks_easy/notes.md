### [Best Time to Buy and Sell Stock: LeetCode 121](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/description/)

---

## Understanding the Problem

You are given an array `prices` where `prices[i]` is the price of a given stock on the **i-th day**.

You want to **maximize your profit** by choosing a **single day to buy** and a **different day in the future to sell** the stock.

Return the **maximum profit** you can achieve. If you **cannot** make any profit, return `0`.

**Key constraints:**
- You can only make **one transaction** (one buy + one sell).
- You **must buy before you sell** (buy day < sell day).
- You **cannot sell on the same day** you buy.

**LeetCode Examples:**

| # | prices | Max Profit | Explanation |
|---|--------|-----------|-------------|
| 1 | `[7, 1, 5, 3, 6, 4]` | **5** | Buy on day 2 (price=1), sell on day 5 (price=6), profit = 6-1 = 5 |
| 2 | `[7, 6, 4, 3, 1]` | **0** | Prices keep decreasing, no profit possible |

> **Example 1 Explanation:** `[7, 1, 5, 3, 6, 4]` → The cheapest day to buy is day 2 (price=1). After that, the most expensive day is day 5 (price=6). Profit = 6 - 1 = **5**.

> **Example 2 Explanation:** `[7, 6, 4, 3, 1]` → Prices only go down. No matter when you buy, every future price is lower. So you can't make a profit → return **0**.

**Constraints:**
- `1 <= prices.length <= 10^5`
- `0 <= prices[i] <= 10^4`

---

## How did we arrive at the approach?

### Step 1: Let's think with an example

Take `prices = [7, 1, 5, 3, 6, 4]`.

The question is simple: **find the pair (buy_day, sell_day)** where `buy_day < sell_day` and `prices[sell_day] - prices[buy_day]` is **maximized**.

Let's list all possible buy-sell pairs and their profits:

```
Buy day 0 (price=7):
  Sell day 1 (price=1): profit = 1 - 7 = -6  ❌
  Sell day 2 (price=5): profit = 5 - 7 = -2  ❌
  Sell day 3 (price=3): profit = 3 - 7 = -4  ❌
  Sell day 4 (price=6): profit = 6 - 7 = -1  ❌
  Sell day 5 (price=4): profit = 4 - 7 = -3  ❌

Buy day 1 (price=1):
  Sell day 2 (price=5): profit = 5 - 1 =  4  ✅
  Sell day 3 (price=3): profit = 3 - 1 =  2  ✅
  Sell day 4 (price=6): profit = 6 - 1 =  5  ✅ ← BEST!
  Sell day 5 (price=4): profit = 4 - 1 =  3  ✅

Buy day 2 (price=5):
  Sell day 3 (price=3): profit = 3 - 5 = -2  ❌
  Sell day 4 (price=6): profit = 6 - 5 =  1  ✅
  Sell day 5 (price=4): profit = 4 - 5 = -1  ❌

Buy day 3 (price=3):
  Sell day 4 (price=6): profit = 6 - 3 =  3  ✅
  Sell day 5 (price=4): profit = 4 - 3 =  1  ✅

Buy day 4 (price=6):
  Sell day 5 (price=4): profit = 4 - 6 = -2  ❌
```

**Maximum profit = 5** (buy at price 1, sell at price 6) ✅

### Step 2: Building the Intuition

From the example above, we notice something important:

**To maximize profit = sell_price - buy_price, we need:**
1. The **buy_price** to be as **small as possible**
2. The **sell_price** to be as **large as possible** (and it must come AFTER the buy day)

So the key insight is: **as we scan through each day, we want to know what's the cheapest price we've seen SO FAR (before today)**. Then the profit on that day = today's price - cheapest price seen so far.

```
Day 0: price = 7, min_so_far = 7, profit = 7 - 7 = 0
Day 1: price = 1, min_so_far = 1, profit = 1 - 1 = 0
Day 2: price = 5, min_so_far = 1, profit = 5 - 1 = 4
Day 3: price = 3, min_so_far = 1, profit = 3 - 1 = 2
Day 4: price = 6, min_so_far = 1, profit = 6 - 1 = 5  ← BEST!
Day 5: price = 4, min_so_far = 1, profit = 4 - 1 = 3

Maximum profit = 5 ✅
```

**This is the core idea!** We just need ONE pass through the array, tracking the minimum price seen so far and the maximum profit at each step.

### Step 3: But wait — can this be solved with DP?

Yes! Although the most efficient solution uses a simple one-pass greedy approach, we can also think of it using DP:

**DP thinking:** At each day `i`, we have a choice — is this the day we should sell? If we sell today, the best profit = `prices[i] - (minimum price from day 0 to day i-1)`.

So `dp[i]` = maximum profit achievable considering prices from day 0 to day i.

```
dp[i] = max(dp[i-1], prices[i] - minPrice)
```

Where `minPrice` is updated as `min(minPrice, prices[i])`.

This is essentially the same as the one-pass approach, but expressed as a DP recurrence.

---

## Brute Force (Nested Loops)

### Algorithm

The brute force approach tries **every possible pair** of buy and sell days:

```
1. Initialize maxProfit = 0
2. For each buy day i from 0 to n-2:
     For each sell day j from i+1 to n-1:
       profit = prices[j] - prices[i]
       maxProfit = max(maxProfit, profit)
3. Return maxProfit
```

### Code (JavaScript) — with line-by-line explanation

```javascript
var maxProfit = function(prices) {
    // Initialize maximum profit to 0 (worst case: no transaction gives 0 profit)
    let maxProfit = 0;

    // Outer loop: try every possible BUY day
    // We go from day 0 to day n-2 (need at least 1 day after to sell)
    for (let i = 0; i < prices.length; i++) {

        // Inner loop: try every possible SELL day AFTER the buy day
        // Sell day must be strictly after buy day (j starts from i+1)
        for (let j = i + 1; j < prices.length; j++) {

            // Calculate profit if we buy on day i and sell on day j
            let profit = prices[j] - prices[i];

            // Update maxProfit if this pair gives a better profit
            // Math.max ensures we keep the highest profit seen so far
            maxProfit = Math.max(maxProfit, profit);
        }
    }

    // Return the maximum profit found (0 if no profitable transaction exists)
    return maxProfit;
};
```

### Code (Python) — with line-by-line explanation

```python
def maxProfit(prices):
    # Start with 0 profit (if no profitable trade exists, return 0)
    max_profit = 0

    # Outer loop: iterate over every possible buy day
    # i represents the day we buy the stock
    for i in range(len(prices)):

        # Inner loop: iterate over every possible sell day after buy day
        # j represents the day we sell the stock (must be after buy day)
        for j in range(i + 1, len(prices)):

            # Calculate profit for this buy-sell pair
            profit = prices[j] - prices[i]

            # Keep track of the maximum profit seen so far
            max_profit = max(max_profit, profit)

    # Return the best profit (or 0 if prices only decrease)
    return max_profit
```

### Why is this slow?

For every buy day, we check **all** future sell days. This creates **n × (n-1) / 2** pairs.

**Time:** O(n²) — quadratic (two nested loops)
**Space:** O(1) — only a few variables

---

## Dry Run (Brute Force): `prices = [7, 1, 5, 3, 6, 4]`

Expected answer: **5**

> We try every (buy, sell) pair where buy comes before sell.

```
maxProfit = 0  (starting value)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
i = 0 (Buy at price 7):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  j = 1: profit = prices[1] - prices[0] = 1 - 7 = -6
         maxProfit = max(0, -6) = 0       (no update, negative profit)

  j = 2: profit = prices[2] - prices[0] = 5 - 7 = -2
         maxProfit = max(0, -2) = 0       (no update)

  j = 3: profit = prices[3] - prices[0] = 3 - 7 = -4
         maxProfit = max(0, -4) = 0       (no update)

  j = 4: profit = prices[4] - prices[0] = 6 - 7 = -1
         maxProfit = max(0, -1) = 0       (no update)

  j = 5: profit = prices[5] - prices[0] = 4 - 7 = -3
         maxProfit = max(0, -3) = 0       (no update)

→ Buying at price 7 is too expensive, all future prices are lower!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
i = 1 (Buy at price 1):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  j = 2: profit = prices[2] - prices[1] = 5 - 1 = 4
         maxProfit = max(0, 4) = 4        ✅ NEW MAX!

  j = 3: profit = prices[3] - prices[1] = 3 - 1 = 2
         maxProfit = max(4, 2) = 4        (no update, 2 < 4)

  j = 4: profit = prices[4] - prices[1] = 6 - 1 = 5
         maxProfit = max(4, 5) = 5        ✅ NEW MAX!

  j = 5: profit = prices[5] - prices[1] = 4 - 1 = 3
         maxProfit = max(5, 3) = 5        (no update, 3 < 5)

→ Buying at price 1 is the cheapest! Best sell is at price 6.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
i = 2 (Buy at price 5):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  j = 3: profit = prices[3] - prices[2] = 3 - 5 = -2
         maxProfit = max(5, -2) = 5       (no update)

  j = 4: profit = prices[4] - prices[2] = 6 - 5 = 1
         maxProfit = max(5, 1) = 5        (no update)

  j = 5: profit = prices[5] - prices[2] = 4 - 5 = -1
         maxProfit = max(5, -1) = 5       (no update)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
i = 3 (Buy at price 3):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  j = 4: profit = prices[4] - prices[3] = 6 - 3 = 3
         maxProfit = max(5, 3) = 5        (no update)

  j = 5: profit = prices[5] - prices[3] = 4 - 3 = 1
         maxProfit = max(5, 1) = 5        (no update)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
i = 4 (Buy at price 6):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  j = 5: profit = prices[5] - prices[4] = 4 - 6 = -2
         maxProfit = max(5, -2) = 5       (no update)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
RESULT: maxProfit = 5 ✅
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

**Total pairs checked:** 5 + 4 + 3 + 2 + 1 = **15 pairs** for just 6 elements! This grows as O(n²).

---

## Dry Run (Brute Force): `prices = [7, 6, 4, 3, 1]`

Expected answer: **0** (prices only decrease)

```
maxProfit = 0

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
i = 0 (Buy at price 7):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  j = 1: profit = 6 - 7 = -1 → maxProfit = max(0, -1) = 0
  j = 2: profit = 4 - 7 = -3 → maxProfit = max(0, -3) = 0
  j = 3: profit = 3 - 7 = -4 → maxProfit = max(0, -4) = 0
  j = 4: profit = 1 - 7 = -6 → maxProfit = max(0, -6) = 0

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
i = 1 (Buy at price 6):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  j = 2: profit = 4 - 6 = -2 → maxProfit = max(0, -2) = 0
  j = 3: profit = 3 - 6 = -3 → maxProfit = max(0, -3) = 0
  j = 4: profit = 1 - 6 = -5 → maxProfit = max(0, -5) = 0

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
i = 2 (Buy at price 4):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  j = 3: profit = 3 - 4 = -1 → maxProfit = max(0, -1) = 0
  j = 4: profit = 1 - 4 = -3 → maxProfit = max(0, -3) = 0

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
i = 3 (Buy at price 3):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

  j = 4: profit = 1 - 3 = -2 → maxProfit = max(0, -2) = 0

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
RESULT: maxProfit = 0 ✅
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

**Every profit is negative!** Prices only go down, so no profitable trade exists. Return **0**.

---

## Optimized: DP Top-Down (Memoization)

### Step 1: What was wrong with brute force? Let's observe with an example

Look at our brute force for `prices = [7, 1, 5, 3, 6, 4]`:

```
When i=0 (buy at 7): we check sell at 1, 5, 3, 6, 4  → best = -1
When i=1 (buy at 1): we check sell at 5, 3, 6, 4     → best = 5
When i=2 (buy at 5): we check sell at 3, 6, 4         → best = 1
When i=3 (buy at 3): we check sell at 6, 4            → best = 3
When i=4 (buy at 6): we check sell at 4               → best = -2
```

Notice something: **for each selling day, we're checking all previous buy days.** But we don't need to! 

**Think about day 4 (price = 6) as a potential selling day.** What's the best profit if we sell on day 4?

```
profit = prices[4] - (cheapest price from day 0 to day 4)
       = 6 - min(7, 1, 5, 3, 6)
       = 6 - 1
       = 5
```

We don't need to try every buy day separately. We just need to know: **"What's the cheapest price that appeared BEFORE (or on) this day?"**

### Step 2: The "cheapest price so far" idea — let's build it with an example

For `prices = [7, 1, 5, 3, 6, 4]`, let's compute the cheapest price seen from day 0 up to each day:

```
Day 0: prices = [7]           → cheapest so far = 7  (only one price)
Day 1: prices = [7, 1]        → cheapest so far = 1  (1 < 7)
Day 2: prices = [7, 1, 5]     → cheapest so far = 1  (1 is still the cheapest)
Day 3: prices = [7, 1, 5, 3]  → cheapest so far = 1  (1 is still the cheapest)
Day 4: prices = [7, 1, 5, 3, 6] → cheapest so far = 1
Day 5: prices = [7, 1, 5, 3, 6, 4] → cheapest so far = 1
```

We call this array `minPriceAtIndex`:

```
minPriceAtIndex = [7, 1, 1, 1, 1, 1]
```

**What does this mean?** If we decide to sell on day `i`, the best buying price we could have gotten is `minPriceAtIndex[i]`. So the profit of selling on day `i` = `prices[i] - minPriceAtIndex[i]`.

**How to compute it?** It's simple — for each day, compare today's price with yesterday's cheapest:

```
minPriceAtIndex[0] = prices[0]                                    ← first day, no choice
minPriceAtIndex[i] = min(minPriceAtIndex[i-1], prices[i])         ← for every other day
```

### Step 3: Now the DP part — what's the "decision" at each day?

Now that we know the cheapest buying price at each day, we can think of the problem as:

**Starting from day 0, walk through each day and decide: "Should I sell today, or wait for a better day?"**

At day `i`:
- **Option A — Sell today:** profit = `prices[i] - minPriceAtIndex[i]`
- **Option B — Skip today:** maybe a future day gives better profit → check `solve(i + 1)`

We take the **maximum** of both options!

```
solve(i) = "What's the maximum profit I can get from day i onward?"

solve(i) = max(
    prices[i] - minPriceAtIndex[i],    ← profit if I sell today  
    solve(i + 1)                        ← best profit if I skip today
)
```

**Base case:** If `i >= n` (we've gone past the last day), there are no more days to sell → return `0`.

### Step 4: Let's trace through the example to verify

```
prices =         [7, 1, 5, 3, 6, 4]
minPriceAtIndex = [7, 1, 1, 1, 1, 1]

solve(0):
  Option A: sell on day 0 → profit = 7 - 7 = 0
  Option B: solve(1)
    solve(1):
      Option A: sell on day 1 → profit = 1 - 1 = 0
      Option B: solve(2)
        solve(2):
          Option A: sell on day 2 → profit = 5 - 1 = 4
          Option B: solve(3)
            solve(3):
              Option A: sell on day 3 → profit = 3 - 1 = 2
              Option B: solve(4)
                solve(4):
                  Option A: sell on day 4 → profit = 6 - 1 = 5  ← BEST!
                  Option B: solve(5)
                    solve(5):
                      Option A: sell on day 5 → profit = 4 - 1 = 3
                      Option B: solve(6) = 0  (base case)
                    solve(5) = max(3, 0) = 3
                  solve(4) = max(5, 3) = 5
                solve(3) = max(2, 5) = 5
              solve(2) = max(4, 5) = 5
            solve(1) = max(0, 5) = 5
          solve(0) = max(0, 5) = 5 ✅
```

It works! And we add **memoization** (saving results in a `memo` array) so that if `solve(i)` is ever called again, we return the cached answer instead of recomputing.

### Step 5: The Algorithm (putting it all together)

```
1. Pre-compute minPriceAtIndex array:
     minPriceAtIndex[0] = prices[0]
     minPriceAtIndex[i] = min(minPriceAtIndex[i-1], prices[i])

2. Create memo array of size n+1, filled with -1

3. Define solve(i):
     if i >= n: return 0                      ← no more days
     if memo[i] != -1: return memo[i]         ← already computed, skip!
     
     profitIfSellToday = prices[i] - minPriceAtIndex[i]
     profitIfSkip = solve(i + 1)
     
     memo[i] = max(profitIfSellToday, profitIfSkip)
     return memo[i]

4. Return solve(0)
```

### Code (JavaScript) — with line-by-line explanation

```javascript
var maxProfit = function(prices) {
    const n = prices.length;

    // Step 1: Pre-compute the minimum price seen from day 0 to day i
    // minPriceAtIndex[i] = cheapest price from day 0 to day i
    // This tells us: "if I sell on day i, what's the cheapest I could have bought?"
    const minPriceAtIndex = new Array(n);
    minPriceAtIndex[0] = prices[0]; // On day 0, the only price seen is prices[0]
    for (let i = 1; i < n; i++) {
        // Either the previous minimum is still the smallest, or today's price is smaller
        minPriceAtIndex[i] = Math.min(minPriceAtIndex[i - 1], prices[i]);
    }

    // Step 2: Create memo array filled with -1 (meaning "not computed yet")
    // memo[i] = maximum profit achievable from day i onward
    const memo = new Array(n + 1).fill(-1);

    // Step 3: Define recursive function
    // solve(i) returns: "what's the max profit I can get from day i to the last day?"
    const solve = (i) => {
        // BASE CASE: we've gone past the last day — no more profit possible
        if (i >= n) return 0;

        // MEMO CHECK: if we already computed the answer for day i, return it
        // This avoids redundant recomputation
        if (memo[i] !== -1) return memo[i];

        // OPTION 1: What if we sell on day i?
        // Profit = today's price - cheapest price we could have bought at (from day 0 to i)
        const profitIfSellToday = prices[i] - minPriceAtIndex[i];

        // OPTION 2: What if we don't sell today? Check remaining days.
        // solve(i + 1) gives the max profit from day i+1 onward
        const profitIfSkip = solve(i + 1);

        // Take the maximum of both options
        // We're asking: "Is it better to sell today or wait for a better day?"
        memo[i] = Math.max(profitIfSellToday, profitIfSkip);

        // Return the saved result
        return memo[i];
    };

    // Start from day 0
    return solve(0);
};
```

### Code (Python) — with line-by-line explanation

```python
def maxProfit(prices):
    n = len(prices)

    # Step 1: Pre-compute minimum price at each index
    # min_price_at[i] = smallest price from day 0 through day i
    min_price_at = [0] * n
    min_price_at[0] = prices[0]  # Day 0: only price seen so far
    for i in range(1, n):
        # Take minimum of previous min and current price
        min_price_at[i] = min(min_price_at[i - 1], prices[i])

    # Step 2: Create memo dict (or array) for memoization
    # memo[i] = max profit from day i onward
    memo = [-1] * (n + 1)

    # Step 3: Recursive function
    def solve(i):
        # BASE CASE: past the last day, no profit possible
        if i >= n:
            return 0

        # MEMO CHECK: already computed? return cached result
        if memo[i] != -1:
            return memo[i]

        # OPTION 1: sell on day i
        # profit = today's price - cheapest buying price up to day i
        profit_sell = prices[i] - min_price_at[i]

        # OPTION 2: skip day i, check future days
        profit_skip = solve(i + 1)

        # Take the best option
        memo[i] = max(profit_sell, profit_skip)

        return memo[i]

    # Start recursion from day 0
    return solve(0)
```

| Approach | Time Complexity | Space Complexity |
|----------|----------------|------------------|
| Brute Force | O(n²) — two nested loops | O(1) |
| **Top-Down DP** | **O(n)** — each day computed once | **O(n)** for memo + minPriceAtIndex |

---

## Dry Run (Top-Down DP): `prices = [7, 1, 5, 3, 6, 4]`

Expected answer: **5**

### Step 1: Pre-compute `minPriceAtIndex`

```
prices =         [7,  1,  5,  3,  6,  4]
                  ↓   ↓   ↓   ↓   ↓   ↓

i=0: minPriceAtIndex[0] = prices[0] = 7

i=1: minPriceAtIndex[1] = min(7, prices[1]) = min(7, 1) = 1

i=2: minPriceAtIndex[2] = min(1, prices[2]) = min(1, 5) = 1

i=3: minPriceAtIndex[3] = min(1, prices[3]) = min(1, 3) = 1

i=4: minPriceAtIndex[4] = min(1, prices[4]) = min(1, 6) = 1

i=5: minPriceAtIndex[5] = min(1, prices[5]) = min(1, 4) = 1

minPriceAtIndex = [7,  1,  1,  1,  1,  1]
```

> This tells us: from day 1 onward, the cheapest buying price is always 1 (from day 1).

### Step 2: Starting state

```
memo = [-1, -1, -1, -1, -1, -1, -1]    (size n+1 = 7, all -1)
         0    1    2    3    4    5   6
```

---

### 🟢 CALL 1: `solve(0)`

- **Day 0:** prices[0] = 7
- **Check memo[0]:** -1 ❌ Not computed yet
- **OPTION 1 — Sell today:** profit = prices[0] - minPriceAtIndex[0] = 7 - 7 = **0**
- **OPTION 2 — Skip:** need `solve(1)` → go deeper...

---

### 🟢 CALL 2: `solve(1)`

- **Day 1:** prices[1] = 1
- **Check memo[1]:** -1 ❌ Not computed yet
- **OPTION 1 — Sell today:** profit = prices[1] - minPriceAtIndex[1] = 1 - 1 = **0**
- **OPTION 2 — Skip:** need `solve(2)` → go deeper...

---

### 🟢 CALL 3: `solve(2)`

- **Day 2:** prices[2] = 5
- **Check memo[2]:** -1 ❌ Not computed yet
- **OPTION 1 — Sell today:** profit = prices[2] - minPriceAtIndex[2] = 5 - 1 = **4**
- **OPTION 2 — Skip:** need `solve(3)` → go deeper...

---

### 🟢 CALL 4: `solve(3)`

- **Day 3:** prices[3] = 3
- **Check memo[3]:** -1 ❌ Not computed yet
- **OPTION 1 — Sell today:** profit = prices[3] - minPriceAtIndex[3] = 3 - 1 = **2**
- **OPTION 2 — Skip:** need `solve(4)` → go deeper...

---

### 🟢 CALL 5: `solve(4)`

- **Day 4:** prices[4] = 6
- **Check memo[4]:** -1 ❌ Not computed yet
- **OPTION 1 — Sell today:** profit = prices[4] - minPriceAtIndex[4] = 6 - 1 = **5**
- **OPTION 2 — Skip:** need `solve(5)` → go deeper...

---

### 🟢 CALL 6: `solve(5)`

- **Day 5:** prices[5] = 4
- **Check memo[5]:** -1 ❌ Not computed yet
- **OPTION 1 — Sell today:** profit = prices[5] - minPriceAtIndex[5] = 4 - 1 = **3**
- **OPTION 2 — Skip:** need `solve(6)` → go deeper...

---

### 🟢 CALL 7: `solve(6)`

- **i >= n** (6 >= 6) → **BASE CASE** → return **0**

---

### ⬅️ Back to CALL 6: `solve(5)`

- profitIfSellToday = **3**
- profitIfSkip = solve(6) = **0**
- memo[5] = max(3, 0) = **3**
- 💾 **Save:** `memo[5] = 3`
- → return **3**

```
memo = [-1, -1, -1, -1, -1,  3, -1]
```

---

### ⬅️ Back to CALL 5: `solve(4)`

- profitIfSellToday = **5**
- profitIfSkip = solve(5) = **3**
- memo[4] = max(5, 3) = **5**
- 💾 **Save:** `memo[4] = 5`
- → return **5**

```
memo = [-1, -1, -1, -1,  5,  3, -1]
```

---

### ⬅️ Back to CALL 4: `solve(3)`

- profitIfSellToday = **2**
- profitIfSkip = solve(4) = **5**
- memo[3] = max(2, 5) = **5**
- 💾 **Save:** `memo[3] = 5`
- → return **5**

> 💡 Selling on day 3 gives only 2, but waiting (skipping to day 4+) gives 5. So it's better to wait!

```
memo = [-1, -1, -1,  5,  5,  3, -1]
```

---

### ⬅️ Back to CALL 3: `solve(2)`

- profitIfSellToday = **4**
- profitIfSkip = solve(3) = **5**
- memo[2] = max(4, 5) = **5**
- 💾 **Save:** `memo[2] = 5`
- → return **5**

> 💡 Selling on day 2 gives 4, but a future day gives 5. Better to skip!

```
memo = [-1, -1,  5,  5,  5,  3, -1]
```

---

### ⬅️ Back to CALL 2: `solve(1)`

- profitIfSellToday = **0**
- profitIfSkip = solve(2) = **5**
- memo[1] = max(0, 5) = **5**
- 💾 **Save:** `memo[1] = 5`
- → return **5**

> 💡 Selling on the cheapest day itself gives 0 profit. Obviously skip!

```
memo = [-1,  5,  5,  5,  5,  3, -1]
```

---

### ⬅️ Back to CALL 1: `solve(0)`

- profitIfSellToday = **0**
- profitIfSkip = solve(1) = **5**
- memo[0] = max(0, 5) = **5**
- 💾 **Save:** `memo[0] = 5`
- → return **5** ✅ **Correct!**

```
memo = [ 5,  5,  5,  5,  5,  3, -1]
```

---

### Final memo state

```
Index:    0    1    2    3    4    5    6
memo = [  5,   5,   5,   5,   5,   3,  -1 ]
```

| Index | Meaning | Value |
|-------|---------|-------|
| `memo[0]` | Max profit from day 0 onward | **5** (buy day 1, sell day 4) |
| `memo[1]` | Max profit from day 1 onward | **5** (buy day 1, sell day 4) |
| `memo[2]` | Max profit from day 2 onward | **5** (buy day 1, sell day 4) |
| `memo[3]` | Max profit from day 3 onward | **5** (buy day 1, sell day 4) |
| `memo[4]` | Max profit from day 4 onward | **5** (sell day 4, already bought at 1) |
| `memo[5]` | Max profit from day 5 onward | **3** (sell day 5, bought at 1) |

---

## Dry Run (Top-Down DP): `prices = [7, 6, 4, 3, 1]`

Expected answer: **0** (prices only decrease)

### Step 1: Pre-compute `minPriceAtIndex`

```
prices =         [7,  6,  4,  3,  1]

i=0: minPriceAtIndex[0] = 7
i=1: minPriceAtIndex[1] = min(7, 6) = 6
i=2: minPriceAtIndex[2] = min(6, 4) = 4
i=3: minPriceAtIndex[3] = min(4, 3) = 3
i=4: minPriceAtIndex[4] = min(3, 1) = 1

minPriceAtIndex = [7, 6, 4, 3, 1]
```

> Notice: the minimum price at each day is that day's own price! This means the cheapest buy is always "today" — there was never a cheaper day before. So selling today gives 0 profit.

### Step 2: Starting state

```
memo = [-1, -1, -1, -1, -1, -1]    (size n+1 = 6)
```

---

### 🟢 CALL 1: `solve(0)`

- prices[0]=7, minPriceAtIndex[0]=7 → profitIfSellToday = 7-7 = **0**
- Need `solve(1)`...

### 🟢 CALL 2: `solve(1)`

- prices[1]=6, minPriceAtIndex[1]=6 → profitIfSellToday = 6-6 = **0**
- Need `solve(2)`...

### 🟢 CALL 3: `solve(2)`

- prices[2]=4, minPriceAtIndex[2]=4 → profitIfSellToday = 4-4 = **0**
- Need `solve(3)`...

### 🟢 CALL 4: `solve(3)`

- prices[3]=3, minPriceAtIndex[3]=3 → profitIfSellToday = 3-3 = **0**
- Need `solve(4)`...

### 🟢 CALL 5: `solve(4)`

- prices[4]=1, minPriceAtIndex[4]=1 → profitIfSellToday = 1-1 = **0**
- Need `solve(5)`...

### 🟢 CALL 6: `solve(5)`

- i >= n (5 >= 5) → **BASE CASE** → return **0**

---

### ⬅️ Unwinding all calls:

```
solve(4) = max(0, solve(5)) = max(0, 0) = 0  → memo[4] = 0
solve(3) = max(0, solve(4)) = max(0, 0) = 0  → memo[3] = 0
solve(2) = max(0, solve(3)) = max(0, 0) = 0  → memo[2] = 0
solve(1) = max(0, solve(2)) = max(0, 0) = 0  → memo[1] = 0
solve(0) = max(0, solve(1)) = max(0, 0) = 0  → memo[0] = 0
```

### Final memo state

```
memo = [0, 0, 0, 0, 0, -1]
```

**Result: 0** ✅ — Every day, selling gives 0 profit because the price keeps dropping. The cheapest buy price is always today itself, so `prices[i] - minPriceAtIndex[i]` is always 0.

---

## Optimized: One-Pass Greedy (Most Efficient)

### The Key Insight

From our DP analysis, we realized:
- At each day, the profit if we sell = `prices[i] - minPriceSoFar`
- We just need to track `minPriceSoFar` and `maxProfit` as we go

We don't even need a memo table or recursion! Just **one pass** through the array.

### Algorithm

```
1. Initialize minPrice = prices[0] (cheapest price seen so far)
2. Initialize maxProfit = 0
3. For each day i from 1 to n-1:
     a. If prices[i] < minPrice:
          Update minPrice = prices[i]      ← found a cheaper buy day!
     b. Else:
          profit = prices[i] - minPrice    ← what if we sell today?
          maxProfit = max(maxProfit, profit) ← update best profit
4. Return maxProfit
```

### Code (JavaScript) — with line-by-line explanation

```javascript
var maxProfit = function(prices) {
    // Track the minimum price seen so far (best day to buy)
    // Initialize with the first day's price
    let minPrice = prices[0];

    // Track the maximum profit we can achieve
    // Start at 0 (worst case: don't make any transaction)
    let maxProfit = 0;

    // Scan through each day starting from day 1
    // (can't sell on day 0 since we need at least 1 day after buying)
    for (let i = 1; i < prices.length; i++) {

        if (prices[i] < minPrice) {
            // Found a cheaper price! Update our best buying day.
            // Any future sell should use this new lower price for max profit.
            minPrice = prices[i];
        } else {
            // Today's price is higher than our min → we could make a profit!
            // Calculate: if we bought at minPrice and sell today
            let profit = prices[i] - minPrice;

            // Is this the best profit we've seen? Update if yes.
            maxProfit = Math.max(maxProfit, profit);
        }
    }

    // Return the maximum profit (0 if no profitable trade exists)
    return maxProfit;
};
```

### Code (Python) — with line-by-line explanation

```python
def maxProfit(prices):
    # Minimum price seen so far — this is our best buying opportunity
    min_price = prices[0]

    # Maximum profit achieved — start at 0 (no trade = 0 profit)
    max_profit = 0

    # Start from day 1 (day 0 is the first possible buy day)
    for i in range(1, len(prices)):

        if prices[i] < min_price:
            # Today's price is cheaper than anything before
            # Update min_price — this becomes our new best buy day
            min_price = prices[i]
        else:
            # Today's price is higher — we can make a profit!
            profit = prices[i] - min_price

            # Update max_profit if this is the best we've seen
            max_profit = max(max_profit, profit)

    return max_profit
```

| Approach | Time Complexity | Space Complexity |
|----------|----------------|------------------|
| Brute Force | O(n²) | O(1) |
| Top-Down DP | O(n) | O(n) |
| **One-Pass Greedy** | **O(n)** | **O(1)** ← best! |

---

## Dry Run (One-Pass Greedy): `prices = [7, 1, 5, 3, 6, 4]`

Expected answer: **5**

```
Initial: minPrice = 7, maxProfit = 0

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
i = 1: prices[1] = 1
       1 < 7 (minPrice)?  YES ✅
       → Update minPrice = 1        ← Found a cheaper buy price!
       State: minPrice = 1, maxProfit = 0
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

i = 2: prices[2] = 5
       5 < 1 (minPrice)?  NO ❌
       → profit = 5 - 1 = 4
       → maxProfit = max(0, 4) = 4   ✅ NEW MAX!
       State: minPrice = 1, maxProfit = 4
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

i = 3: prices[3] = 3
       3 < 1 (minPrice)?  NO ❌
       → profit = 3 - 1 = 2
       → maxProfit = max(4, 2) = 4   (no update, 2 < 4)
       State: minPrice = 1, maxProfit = 4
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

i = 4: prices[4] = 6
       6 < 1 (minPrice)?  NO ❌
       → profit = 6 - 1 = 5
       → maxProfit = max(4, 5) = 5   ✅ NEW MAX!
       State: minPrice = 1, maxProfit = 5
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

i = 5: prices[5] = 4
       4 < 1 (minPrice)?  NO ❌
       → profit = 4 - 1 = 3
       → maxProfit = max(5, 3) = 5   (no update, 3 < 5)
       State: minPrice = 1, maxProfit = 5
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

RESULT: maxProfit = 5 ✅
```

**Only 5 iterations!** Compare this to the brute force which checked 15 pairs.

---

## Dry Run (One-Pass Greedy): `prices = [7, 6, 4, 3, 1]`

Expected answer: **0**

```
Initial: minPrice = 7, maxProfit = 0

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
i = 1: prices[1] = 6
       6 < 7 (minPrice)?  YES ✅
       → Update minPrice = 6
       State: minPrice = 6, maxProfit = 0
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

i = 2: prices[2] = 4
       4 < 6 (minPrice)?  YES ✅
       → Update minPrice = 4
       State: minPrice = 4, maxProfit = 0
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

i = 3: prices[3] = 3
       3 < 4 (minPrice)?  YES ✅
       → Update minPrice = 3
       State: minPrice = 3, maxProfit = 0
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

i = 4: prices[4] = 1
       1 < 3 (minPrice)?  YES ✅
       → Update minPrice = 1
       State: minPrice = 1, maxProfit = 0
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

RESULT: maxProfit = 0 ✅
```

**Every day is cheaper than the last!** We keep updating `minPrice` but never find a profitable sell day. Result is 0.

---

## Complexity Comparison — All Approaches

| Approach | Time Complexity | Space Complexity |
|---|---|---|
| Brute Force (nested loops) | O(n²) | O(1) |
| Top-Down DP (memoization) | O(n) | O(n) |
| **One-Pass Greedy** | **O(n)** | **O(1)** ← best |

> Where `n` = length of `prices` array.

---

## Summary

> [!TIP]
> **This problem is one of the simplest DP/greedy problems.** The key insight is: **to maximize profit, buy at the lowest point BEFORE the selling day.** Just track the minimum price as you go and check the profit at each step.
>
> While a full DP solution works, the one-pass greedy approach is the cleanest — just two variables (`minPrice` and `maxProfit`) and one loop. In interviews, explain the greedy insight and mention that it can also be framed as DP.
