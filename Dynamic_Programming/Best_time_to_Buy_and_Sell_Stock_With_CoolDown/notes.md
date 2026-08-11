# Best Time to Buy and Sell Stock with Cooldown (LeetCode #309)

## Problem Statement

You are given an array `prices` where `prices[i]` is the price of a given stock on the `iᵗʰ` day.

Find the **maximum profit** you can achieve. You may complete as many transactions as you like (i.e., buy one and sell one share of the stock multiple times) with the following restrictions:

- After you sell your stock, you **cannot buy** stock on the **next day** (i.e., cooldown one day).

**Note:** You may not engage in multiple transactions simultaneously (i.e., you must sell the stock before you buy again).

### Examples

**Example 1:**
```
Input: prices = [1, 2, 3, 0, 2]
Output: 3
Explanation: transactions = [buy, sell, cooldown, buy, sell]
```

**Example 2:**
```
Input: prices = [1]
Output: 0
```

### Constraints
- `1 <= prices.length <= 5000`
- `0 <= prices[i] <= 1000`

---

## Understanding the Problem (Simple Language)

Imagine you're trading a stock over several days. Every day you see the stock price and you decide what to do.

**Rules:**
1. You can **buy** the stock (you pay the price).
2. You can **sell** the stock (you receive the price).
3. After you **sell**, you MUST take a **one-day break (cooldown)** — you can't buy the very next day.
4. You can only hold **one stock at a time** — must sell before buying again.
5. You can also do **nothing** (rest) on any day.

**Goal:** Maximize total profit.

### Let's see with an example: `prices = [1, 2, 3, 0, 2]`

```
Day:     0     1     2     3     4
Price:   1     2     3     0     2
```

**Option A:** Buy day 0 (pay 1), Sell day 1 (get 2) → profit = 1. Cooldown day 2. Buy day 3 (pay 0), Sell day 4 (get 2) → profit = 2. **Total = 3** ✅

**Option B:** Buy day 0 (pay 1), Sell day 2 (get 3) → profit = 2. Cooldown day 3. Can't do anything on day 4 (only 1 day left). **Total = 2**

**Option C:** Buy day 0 (pay 1), Sell day 1 (get 2) → profit = 1. Cooldown day 2. Can't buy day 3 and sell day 4? Actually we CAN: buy day 3 (pay 0), sell day 4 (get 2) → profit = 2. **Total = 3** ✅

So the maximum profit is **3**.

### What makes this problem different from simple buy/sell?

| Simple Buy/Sell (LC 121) | With Cooldown (LC 309) |
|---|---|
| Only **one** transaction allowed (buy once, sell once) | **Multiple** transactions allowed |
| Return the **maximum profit** from that single transaction | Return the **total profit** maximized across all transactions |
| Buy and sell freely (no restrictions) | After selling, must wait 1 day before buying again |
| Just find the biggest price difference | Must consider cooldown constraint — sometimes skipping a sale is better |

---

## Building the Intuition (Step by Step with Example)

Let's think about this problem carefully using `prices = [1, 2, 3, 0, 2]`.

### Step 1: What choices do I have each day?

On any given day, I'm in one of **two states**:
1. **I DO NOT hold a stock** — I can either **buy** today or **rest** (do nothing).
2. **I hold a stock** — I can either **sell** today or **rest** (keep holding).

So my decision depends on **two things**:
- **Which day** am I on? → index `i`
- **Am I currently holding a stock?** → `holding` (true/false, or 1/0)

### Step 2: Let's trace through the example to see the states

```
Day 0 (price=1): I don't hold stock. Should I buy or rest?
  → If I buy: I spend 1, now I hold stock. Remaining profit from day 1 onward while holding.
  → If I rest: No cost. Remaining profit from day 1 onward while NOT holding.

Day 1 (price=2): Suppose I hold stock (bought on day 0). Should I sell or rest?
  → If I sell: I get 2. But COOLDOWN: I can't buy on day 2. So next decision is day 2+1=3, not holding.
  → If I rest: Keep holding. Next decision is day 2, still holding.

... and so on
```

### Step 3: The Recurrence Relation

Let `solve(i, holding)` = **maximum profit** from day `i` onwards, given that `holding` tells whether I currently have a stock.

**Case 1: `holding = 0` (I don't have a stock)**
- **Buy:** Pay `prices[i]`, now I hold stock → `-prices[i] + solve(i+1, 1)`
- **Rest:** Do nothing → `solve(i+1, 0)`
- Take the **maximum** of both options.

```
solve(i, 0) = max( -prices[i] + solve(i+1, 1),    ← buy
                    solve(i+1, 0) )                 ← rest
```

**Case 2: `holding = 1` (I have a stock)**
- **Sell:** Get `prices[i]`, but **cooldown** means next buy opportunity is day `i+2` → `prices[i] + solve(i+2, 0)`
- **Rest:** Keep holding → `solve(i+1, 1)`
- Take the **maximum** of both options.

```
solve(i, 1) = max( prices[i] + solve(i+2, 0),      ← sell (skip i+1 for cooldown)
                   solve(i+1, 1) )                   ← rest
```

**Base Case:** If `i >= n` (past the last day), there's nothing to do → return `0`.

### 🔑 Wait — Why `-prices[i]` for buying? Shouldn't profit = sell - buy?

**Your intuition is correct!** Profit **IS** `sell_price - buy_price`. But we're NOT computing it in one shot. We're **splitting** the calculation across TWO separate recursive calls — and the math works out perfectly. Here's how:

#### The Key Idea: We Track a "Running Profit"

Think of `solve(i, holding)` as returning the **total profit you can collect from day `i` onwards**. When you buy, you **spend money** (profit goes down). When you sell, you **earn money** (profit goes up). The recursion **accumulates** these +/- values.

#### Mini Example: prices = [3, 7] (just 2 days)

You'd obviously buy at 3, sell at 7 → profit = **7 - 3 = 4**. Let's see how our recursion gets the same answer:

```
solve(0, 0):  [Day 0, NOT holding, price=3]
  │
  ├── BUY:  -prices[0] + solve(1, 1)  =  -3 + solve(1, 1)
  │         │
  │         solve(1, 1): [Day 1, HOLDING, price=7]
  │           ├── SELL: prices[1] + solve(3, 0) = 7 + 0 = 7
  │           └── REST: solve(2, 1) = 0  (base case)
  │           → max(7, 0) = 7
  │         
  │         → BUY result = -3 + 7 = 4     ← This is exactly sell - buy = 7 - 3!
  │
  └── REST:  solve(1, 0) 
             → Day 1, not holding → can buy at 7 and sell... nowhere → 0
             → REST result = 0

  → solve(0, 0) = max(4, 0) = 4 ✅
```

**See what happened?**

| Step | What we did | Profit impact | Running total |
|------|------------|---------------|---------------|
| Day 0 | BUY at price 3 | **-3** | -3 |
| Day 1 | SELL at price 7 | **+7** | -3 + 7 = **4** |

The `-3` and `+7` **combine** through recursion to give: `-3 + 7 = 4` which is exactly `7 - 3 = 4`!

#### Why not just compute `sell - buy` directly?

Because in this problem, you can do **multiple transactions**! You don't know in advance:
- Which day to buy
- Which day to sell  
- How many buy/sell pairs to make
- Where to place cooldowns

By splitting it into `-prices[i]` (when buying) and `+prices[i]` (when selling), the recursion **automatically explores all possible combinations** and the profits/costs accumulate correctly.

#### Multiple transactions example: prices = [1, 2, 3, 0, 2]

Let's trace the **optimal path** (buy day 0, sell day 1, cooldown day 2, buy day 3, sell day 4):

```
Day 0: BUY  at price 1  → profit impact = -1     running total = -1
Day 1: SELL at price 2  → profit impact = +2     running total = -1 + 2 = +1
Day 2: COOLDOWN         → profit impact = 0      running total = +1
Day 3: BUY  at price 0  → profit impact = -0     running total = +1 - 0 = +1
Day 4: SELL at price 2  → profit impact = +2     running total = +1 + 2 = +3
                                                  Final profit = 3 ✅
```

**Breaking it down:**
- Transaction 1: Sell(2) - Buy(1) = **+1**
- Transaction 2: Sell(2) - Buy(0) = **+2**  
- Total = 1 + 2 = **3**

And our recursion computes: `-1 + 2 + (-0) + 2 = 3` → **same answer!**

#### Summary: The `-` and `+` ARE doing `sell - buy`, just spread across time!

```
Traditional thinking:    profit = sell_price - buy_price
Our recursion:           profit = (-buy_price) + (+sell_price)
                                   ^^^^^^^^^^^    ^^^^^^^^^^^^
                                   when we buy    when we sell
                                   (Case 1)       (Case 2)

They are MATHEMATICALLY IDENTICAL:  
  sell - buy  =  -buy + sell  =  (-buy) + (+sell)
```

> **Think of it like a bank account.** Buying = withdrawal (-). Selling = deposit (+). At the end, your balance = total deposits - total withdrawals = total profit. The recursion is just keeping track of this balance!

### Step 4: Why `i+2` when selling?

When you sell on day `i`, you get a **cooldown** on day `i+1`. So the earliest you can act again (buy) is day `i+2`. That's why we jump to `solve(i+2, 0)` — you're on day `i+2` with no stock in hand.

### Step 5: Verify with Example

```
prices = [1, 2, 3, 0, 2]

solve(0, 0):  → start here (day 0, no stock)
  Buy:  -1 + solve(1, 1)
  Rest: solve(1, 0)
  
  Let's trace the "buy day 0, sell day 1" path:
  solve(0, 0) → buy → -1 + solve(1, 1)
  solve(1, 1) → sell → 2 + solve(3, 0)     ← cooldown skips day 2!
  solve(3, 0) → buy → -0 + solve(4, 1)
  solve(4, 1) → sell → 2 + solve(6, 0)
  solve(6, 0) → i=6 >= n=5 → return 0
  
  Back-tracking: 
  solve(4,1) = 2 + 0 = 2
  solve(3,0) = max(-0 + 2, solve(4,0)) = max(2, ...) 
  solve(1,1) = max(2 + solve(3,0), solve(2,1))
  ... eventually we find the max profit = 3 ✅
```

This confirms our recurrence works!

---

## Approach 1: Brute Force (Simple Recursion)

### Algorithm

1. Define `solve(i, holding)`:
   - `i` = current day index.
   - `holding` = 0 (no stock) or 1 (have stock).
2. **Base case:** If `i >= n`, return 0 (no more days).
3. **If not holding (holding = 0):**
   - Option 1: **Buy** → `-prices[i] + solve(i+1, 1)`
   - Option 2: **Rest** → `solve(i+1, 0)`
   - Return `max(option1, option2)`.
4. **If holding (holding = 1):**
   - Option 1: **Sell** → `prices[i] + solve(i+2, 0)` (skip next day for cooldown)
   - Option 2: **Rest** → `solve(i+1, 1)`
   - Return `max(option1, option2)`.
5. Start with `solve(0, 0)` — day 0, no stock.

### Code (JavaScript)

```javascript
// Function to find maximum profit with cooldown using simple recursion (brute force)
// Parameter: prices = array of stock prices for each day
var maxProfit = function(prices) {

    // Total number of days
    let n = prices.length;

    // Helper function: finds max profit from day i onwards
    // i = current day index
    // holding = 0 means we don't have stock, 1 means we have stock
    function solve(i, holding) {

        // BASE CASE: If we've gone past the last day, no more profit can be made
        if (i >= n) return 0;

        // CASE 1: We DON'T have a stock (holding = 0)
        if (holding === 0) {
            // Option 1 (BUY): Pay prices[i], move to next day with stock
            let buy = -prices[i] + solve(i + 1, 1);

            // Option 2 (REST): Do nothing, move to next day still without stock
            let rest = solve(i + 1, 0);

            // Return the better option
            return Math.max(buy, rest);
        }

        // CASE 2: We HAVE a stock (holding = 1)
        else {
            // Option 1 (SELL): Get prices[i], but cooldown means next action on day i+2
            let sell = prices[i] + solve(i + 2, 0);

            // Option 2 (REST): Do nothing, move to next day still holding stock
            let rest = solve(i + 1, 1);

            // Return the better option
            return Math.max(sell, rest);
        }
    }

    // Start from day 0 with no stock in hand
    return solve(0, 0);
};
```

### Line-by-Line Explanation

| Line | Code | Explanation |
|------|------|-------------|
| 1 | `var maxProfit = function(prices)` | Main function takes the prices array as input |
| 2 | `let n = prices.length` | Total number of days |
| 3 | `function solve(i, holding)` | Recursive helper. `i` = day index, `holding` = 0 or 1 |
| 4 | `if (i >= n) return 0` | Past the last day → no more profit possible, return 0 |
| 5 | `if (holding === 0)` | Check if we currently DON'T have a stock |
| 6 | `let buy = -prices[i] + solve(i+1, 1)` | BUY option: pay today's price (negative profit), move to next day now holding stock |
| 7 | `let rest = solve(i+1, 0)` | REST option: do nothing, move to next day still not holding |
| 8 | `return Math.max(buy, rest)` | Choose whichever option gives more profit |
| 9 | `else` | We currently HAVE a stock |
| 10 | `let sell = prices[i] + solve(i+2, 0)` | SELL option: get today's price, skip next day (cooldown), move to day i+2 without stock |
| 11 | `let rest = solve(i+1, 1)` | REST option: do nothing, move to next day still holding |
| 12 | `return Math.max(sell, rest)` | Choose whichever option gives more profit |
| 13 | `return solve(0, 0)` | Start recursion from day 0 with no stock |

### Why `-prices[i]` when buying?

When you buy, you **spend money**. Since we're tracking **profit**, spending money is negative. If you buy at price 5, your profit contribution is -5. When you later sell at price 8, your profit contribution is +8. Net profit = -5 + 8 = 3.

### Why `i+2` when selling (not `i+1`)?

The cooldown rule says: after selling, you **cannot buy the next day**. So if you sell on day `i`:
- Day `i+1` = **cooldown** (forced rest)
- Day `i+2` = first day you can act again

We jump to `solve(i+2, 0)` to enforce this rule automatically.

### Time & Space Complexity (Brute Force)
- **Time:** O(2^n) — At each day we make 2 choices, and there are n days
- **Space:** O(n) — Recursion stack depth (at most n levels deep)

---

### Dry Run: Brute Force — Example 1 (prices = [1, 2, 3, 0, 2])

```
Prices:
Day:    0    1    2    3    4
Price:  1    2    3    0    2
n = 5
```

**Full Recursion Tree:**

We start with `solve(0, 0)` — day 0, not holding stock.

```
solve(0, 0) [day=0, price=1, NOT holding]
├── BUY: -1 + solve(1, 1)
│   solve(1, 1) [day=1, price=2, HOLDING]
│   ├── SELL: 2 + solve(3, 0)       ← cooldown skips day 2
│   │   solve(3, 0) [day=3, price=0, NOT holding]
│   │   ├── BUY: -0 + solve(4, 1)
│   │   │   solve(4, 1) [day=4, price=2, HOLDING]
│   │   │   ├── SELL: 2 + solve(6, 0) → i=6 >= n=5 → 0
│   │   │   │   → sell = 2 + 0 = 2
│   │   │   └── REST: solve(5, 1) → i=5 >= n=5 → 0
│   │   │       → rest = 0
│   │   │   → solve(4, 1) = max(2, 0) = 2
│   │   │   → buy = -0 + 2 = 2
│   │   └── REST: solve(4, 0)
│   │       solve(4, 0) [day=4, price=2, NOT holding]
│   │       ├── BUY: -2 + solve(5, 1) → -2 + 0 = -2
│   │       └── REST: solve(5, 0) → i=5 >= n=5 → 0
│   │       → solve(4, 0) = max(-2, 0) = 0
│   │       → rest = 0
│   │   → solve(3, 0) = max(2, 0) = 2
│   │   → sell = 2 + 2 = 4
│   └── REST: solve(2, 1)
│       solve(2, 1) [day=2, price=3, HOLDING]
│       ├── SELL: 3 + solve(4, 0)
│       │   solve(4, 0) [day=4, price=2, NOT holding]
│       │   ├── BUY: -2 + solve(5, 1) → -2 + 0 = -2
│       │   └── REST: solve(5, 0) → 0
│       │   → solve(4, 0) = max(-2, 0) = 0
│       │   → sell = 3 + 0 = 3
│       └── REST: solve(3, 1)
│           solve(3, 1) [day=3, price=0, HOLDING]
│           ├── SELL: 0 + solve(5, 0) → 0 + 0 = 0
│           └── REST: solve(4, 1)
│               solve(4, 1) [day=4, price=2, HOLDING]
│               ├── SELL: 2 + solve(6, 0) → 2 + 0 = 2
│               └── REST: solve(5, 1) → 0
│               → solve(4, 1) = max(2, 0) = 2
│               → rest = 2
│           → solve(3, 1) = max(0, 2) = 2
│       → solve(2, 1) = max(3, 2) = 3
│       → rest = 3
│   → solve(1, 1) = max(4, 3) = 4
│   → buy = -1 + 4 = 3
└── REST: solve(1, 0)
    solve(1, 0) [day=1, price=2, NOT holding]
    ├── BUY: -2 + solve(2, 1)
    │   solve(2, 1) = 3  (same computation as above — OVERLAPPING SUBPROBLEM!)
    │   → buy = -2 + 3 = 1
    └── REST: solve(2, 0)
        solve(2, 0) [day=2, price=3, NOT holding]
        ├── BUY: -3 + solve(3, 1)
        │   solve(3, 1) = 2  (same as above — OVERLAPPING SUBPROBLEM!)
        │   → buy = -3 + 2 = -1
        └── REST: solve(3, 0)
            solve(3, 0) = 2  (same as above — OVERLAPPING SUBPROBLEM!)
            → rest = 2
        → solve(2, 0) = max(-1, 2) = 2
        → rest = 2
    → solve(1, 0) = max(1, 2) = 2
    → rest = 2
→ solve(0, 0) = max(3, 2) = 3 ✅
```

**Summary Table (order of resolution, bottom-up):**

| Call | solve(i, holding) | Day | Price | Action Chosen | Returns | Reasoning |
|------|-------------------|-----|-------|---------------|---------|-----------|
| A | `solve(6, 0)` | 6 | — | Base case | **0** | i >= n |
| B | `solve(5, 1)` | 5 | — | Base case | **0** | i >= n |
| C | `solve(5, 0)` | 5 | — | Base case | **0** | i >= n |
| D | `solve(4, 1)` | 4 | 2 | SELL | **2** | max(2+0, 0) = max(2,0) |
| E | `solve(4, 0)` | 4 | 2 | REST | **0** | max(-2+0, 0) = max(-2,0) |
| F | `solve(3, 0)` | 3 | 0 | BUY | **2** | max(-0+2, 0) = max(2,0) |
| G | `solve(3, 1)` | 3 | 0 | REST | **2** | max(0+0, 2) = max(0,2) |
| H | `solve(2, 1)` | 2 | 3 | SELL | **3** | max(3+0, 2) = max(3,2) |
| I | `solve(2, 0)` | 2 | 3 | REST | **2** | max(-3+2, 2) = max(-1,2) |
| J | `solve(1, 1)` | 1 | 2 | SELL | **4** | max(2+2, 3) = max(4,3) |
| K | `solve(1, 0)` | 1 | 2 | REST | **2** | max(-2+3, 2) = max(1,2) |
| L | `solve(0, 0)` | 0 | 1 | BUY | **3** | max(-1+4, 2) = max(3,2) |

> **Optimal Strategy:** Buy day 0 (price 1), Sell day 1 (price 2) → profit 1. Cooldown day 2. Buy day 3 (price 0), Sell day 4 (price 2) → profit 2. **Total = 3** ✅

> **Notice the overlapping subproblems:** `solve(2,1)`, `solve(3,0)`, `solve(3,1)`, `solve(4,0)`, `solve(4,1)` were all computed multiple times with the same results! This is why we need memoization.

---

### Dry Run: Brute Force — Example 2 (prices = [1])

```
Prices:
Day:    0
Price:  1
n = 1
```

```
solve(0, 0) [day=0, price=1, NOT holding]
├── BUY: -1 + solve(1, 1) → -1 + 0 = -1    (i=1 >= n=1, base case returns 0)
└── REST: solve(1, 0) → 0                    (i=1 >= n=1, base case returns 0)
→ solve(0, 0) = max(-1, 0) = 0 ✅
```

> With only 1 day, buying would lose money (-1) and resting gives 0. So max profit = **0** ✅

---

## Approach 2: Top-Down DP (Memoization) — Optimized Recursion

### Why Memoize?

In the brute force dry run, we saw that subproblems like `solve(2,1)`, `solve(3,0)`, `solve(4,1)` were computed **multiple times**. Each `solve(i, holding)` has only `n × 2` unique combinations (n days × 2 states). But without memoization, we recompute them exponentially many times.

Memoization stores the result the **first time** we compute `solve(i, holding)`, and every subsequent call with the same `(i, holding)` just looks up the stored answer in O(1).

### Algorithm

1. Same recursion as brute force.
2. Create a `memo` table of size `n × 2` initialized to `-1` (meaning "not yet computed").
3. **Before computing**, check if `memo[i][holding] !== -1` → if yes, return stored result.
4. **After computing**, store the result in `memo[i][holding]`.

### Code (JavaScript)

```javascript
// Function to find maximum profit with cooldown using Top-Down DP (Memoization)
// Parameter: prices = array of stock prices for each day
var maxProfit = function(prices) {

    // Total number of days
    let n = prices.length;

    // Create a 2D memo table of size n × 2, initialized with -1
    // memo[i][0] = max profit from day i onward when NOT holding stock
    // memo[i][1] = max profit from day i onward when HOLDING stock
    // -1 means "not yet computed"
    let memo = Array.from({ length: n }, () => Array(2).fill(-1));

    // Helper function: finds max profit from day i onwards
    // i = current day index
    // holding = 0 (no stock) or 1 (have stock)
    function solve(i, holding) {

        // BASE CASE: Past the last day → no more profit possible
        if (i >= n) return 0;

        // MEMO CHECK: If already computed, return cached result immediately
        // This is the KEY optimization — avoids redundant recursion
        if (memo[i][holding] !== -1) return memo[i][holding];

        // CASE 1: We DON'T have a stock (holding = 0)
        if (holding === 0) {
            // Option 1 (BUY): Pay prices[i], move to next day with stock
            let buy = -prices[i] + solve(i + 1, 1);

            // Option 2 (REST): Do nothing, move to next day still without stock
            let rest = solve(i + 1, 0);

            // STORE the result in memo and return
            memo[i][holding] = Math.max(buy, rest);
            return memo[i][holding];
        }

        // CASE 2: We HAVE a stock (holding = 1)
        else {
            // Option 1 (SELL): Get prices[i], cooldown means next action on day i+2
            let sell = prices[i] + solve(i + 2, 0);

            // Option 2 (REST): Do nothing, move to next day still holding stock
            let rest = solve(i + 1, 1);

            // STORE the result in memo and return
            memo[i][holding] = Math.max(sell, rest);
            return memo[i][holding];
        }
    }

    // Start from day 0 with no stock in hand
    return solve(0, 0);
};
```

### Line-by-Line Explanation

| Line | Code | Explanation |
|------|------|-------------|
| 1 | `var maxProfit = function(prices)` | Main function takes the prices array |
| 2 | `let n = prices.length` | Total number of days |
| 3 | `let memo = Array.from(...)` | Create n×2 table filled with -1. `memo[i][0]` = max profit from day i when not holding, `memo[i][1]` = when holding. -1 = not computed yet. |
| 4 | `function solve(i, holding)` | Recursive helper. `i` = day, `holding` = 0 or 1 |
| 5 | `if (i >= n) return 0` | Past the last day → no profit possible |
| 6 | `if (memo[i][holding] !== -1) return memo[i][holding]` | **Memo check:** already computed? Return cached result. This prevents re-exploring entire sub-trees. |
| 7 | `if (holding === 0)` | Not holding a stock |
| 8 | `let buy = -prices[i] + solve(i+1, 1)` | BUY: spend today's price, move to next day now holding |
| 9 | `let rest = solve(i+1, 0)` | REST: do nothing, next day still not holding |
| 10 | `memo[i][holding] = Math.max(buy, rest)` | **Store** the best option. Future calls with same (i, 0) skip all recursion. |
| 11 | `return memo[i][holding]` | Return stored result |
| 12 | `let sell = prices[i] + solve(i+2, 0)` | SELL: get today's price, cooldown skips day i+1, resume on day i+2 not holding |
| 13 | `let rest = solve(i+1, 1)` | REST: keep holding, continue to next day |
| 14 | `memo[i][holding] = Math.max(sell, rest)` | **Store** the best option for holding state |
| 15 | `return memo[i][holding]` | Return stored result |
| 16 | `return solve(0, 0)` | Start from day 0, not holding |

### Time & Space Complexity (Top-Down)

**Time: O(n)**

1. How many unique states? `i` ranges 0 to n-1, `holding` is 0 or 1 → **n × 2 = 2n** unique states.
2. Each unique state is computed **only once** (subsequent calls hit memo → O(1)).
3. Each computation does O(1) work (just comparing two options).
4. Total = 2n × O(1) = **O(n)**.

**Space: O(n)**

- Memo table: n × 2 → O(n)
- Recursion stack: at most n levels deep → O(n)
- Total: **O(n)**

---

### Dry Run: Top-Down (Memoization) — Example 1 (prices = [1, 2, 3, 0, 2])

```
Prices:
Day:    0    1    2    3    4
Price:  1    2    3    0    2
n = 5

Initial memo table (5 × 2), all -1:
       holding=0  holding=1
Day 0 [   -1,       -1    ]
Day 1 [   -1,       -1    ]
Day 2 [   -1,       -1    ]
Day 3 [   -1,       -1    ]
Day 4 [   -1,       -1    ]
```

**Call-by-call trace:**

```
Call solve(0, 0): [day=0, NOT holding]
  Not base case, memo[0][0]=-1 → compute
  │
  ├── BUY: -prices[0] + solve(1, 1) = -1 + solve(1, 1)
  │   │
  │   Call solve(1, 1): [day=1, HOLDING]
  │     Not base case, memo[1][1]=-1 → compute
  │     │
  │     ├── SELL: prices[1] + solve(3, 0) = 2 + solve(3, 0)
  │     │   │
  │     │   Call solve(3, 0): [day=3, NOT holding]
  │     │     Not base case, memo[3][0]=-1 → compute
  │     │     │
  │     │     ├── BUY: -prices[3] + solve(4, 1) = -0 + solve(4, 1)
  │     │     │   │
  │     │     │   Call solve(4, 1): [day=4, HOLDING]
  │     │     │     Not base case, memo[4][1]=-1 → compute
  │     │     │     │
  │     │     │     ├── SELL: prices[4] + solve(6, 0) = 2 + 0 = 2
  │     │     │     │   (i=6 >= n=5 → base case → 0)
  │     │     │     │
  │     │     │     └── REST: solve(5, 1) = 0
  │     │     │         (i=5 >= n=5 → base case → 0)
  │     │     │
  │     │     │     memo[4][1] = max(2, 0) = 2
  │     │     │     ┌─────────────────────────────────────┐
  │     │     │     │ Memo updated:                       │
  │     │     │     │        holding=0  holding=1          │
  │     │     │     │ Day 0 [   -1,       -1    ]          │
  │     │     │     │ Day 1 [   -1,       -1    ]          │
  │     │     │     │ Day 2 [   -1,       -1    ]          │
  │     │     │     │ Day 3 [   -1,       -1    ]          │
  │     │     │     │ Day 4 [   -1,        2    ] ← NEW   │
  │     │     │     └─────────────────────────────────────┘
  │     │     │     return 2
  │     │     │
  │     │     │   → buy = -0 + 2 = 2
  │     │     │
  │     │     └── REST: solve(4, 0)
  │     │         │
  │     │         Call solve(4, 0): [day=4, NOT holding]
  │     │           Not base case, memo[4][0]=-1 → compute
  │     │           │
  │     │           ├── BUY: -prices[4] + solve(5, 1) = -2 + 0 = -2
  │     │           │
  │     │           └── REST: solve(5, 0) = 0
  │     │
  │     │           memo[4][0] = max(-2, 0) = 0
  │     │           ┌─────────────────────────────────────┐
  │     │           │ Memo updated:                       │
  │     │           │        holding=0  holding=1          │
  │     │           │ Day 0 [   -1,       -1    ]          │
  │     │           │ Day 1 [   -1,       -1    ]          │
  │     │           │ Day 2 [   -1,       -1    ]          │
  │     │           │ Day 3 [   -1,       -1    ]          │
  │     │           │ Day 4 [    0,        2    ] ← NEW   │
  │     │           └─────────────────────────────────────┘
  │     │           return 0
  │     │
  │     │     → rest = 0
  │     │
  │     │     memo[3][0] = max(2, 0) = 2
  │     │     ┌─────────────────────────────────────┐
  │     │     │ Memo updated:                       │
  │     │     │        holding=0  holding=1          │
  │     │     │ Day 0 [   -1,       -1    ]          │
  │     │     │ Day 1 [   -1,       -1    ]          │
  │     │     │ Day 2 [   -1,       -1    ]          │
  │     │     │ Day 3 [    2,       -1    ] ← NEW   │
  │     │     │ Day 4 [    0,        2    ]          │
  │     │     └─────────────────────────────────────┘
  │     │     return 2
  │     │
  │     │   → sell = 2 + 2 = 4
  │     │
  │     └── REST: solve(2, 1)
  │         │
  │         Call solve(2, 1): [day=2, HOLDING]
  │           Not base case, memo[2][1]=-1 → compute
  │           │
  │           ├── SELL: prices[2] + solve(4, 0) = 3 + solve(4, 0)
  │           │     memo[4][0] = 0 → ALREADY COMPUTED! ⚡ Return 0 immediately
  │           │   → sell = 3 + 0 = 3
  │           │
  │           └── REST: solve(3, 1)
  │               │
  │               Call solve(3, 1): [day=3, HOLDING]
  │                 Not base case, memo[3][1]=-1 → compute
  │                 │
  │                 ├── SELL: prices[3] + solve(5, 0) = 0 + 0 = 0
  │                 │
  │                 └── REST: solve(4, 1)
  │                       memo[4][1] = 2 → ALREADY COMPUTED! ⚡ Return 2 immediately
  │
  │                 memo[3][1] = max(0, 2) = 2
  │                 ┌─────────────────────────────────────┐
  │                 │ Memo updated:                       │
  │                 │        holding=0  holding=1          │
  │                 │ Day 0 [   -1,       -1    ]          │
  │                 │ Day 1 [   -1,       -1    ]          │
  │                 │ Day 2 [   -1,       -1    ]          │
  │                 │ Day 3 [    2,        2    ] ← NEW   │
  │                 │ Day 4 [    0,        2    ]          │
  │                 └─────────────────────────────────────┘
  │                 return 2
  │
  │           → rest = 2
  │
  │           memo[2][1] = max(3, 2) = 3
  │           ┌─────────────────────────────────────┐
  │           │ Memo updated:                       │
  │           │        holding=0  holding=1          │
  │           │ Day 0 [   -1,       -1    ]          │
  │           │ Day 1 [   -1,       -1    ]          │
  │           │ Day 2 [   -1,        3    ] ← NEW   │
  │           │ Day 3 [    2,        2    ]          │
  │           │ Day 4 [    0,        2    ]          │
  │           └─────────────────────────────────────┘
  │           return 3
  │
  │     → rest = 3
  │
  │     memo[1][1] = max(4, 3) = 4
  │     ┌─────────────────────────────────────┐
  │     │ Memo updated:                       │
  │     │        holding=0  holding=1          │
  │     │ Day 0 [   -1,       -1    ]          │
  │     │ Day 1 [   -1,        4    ] ← NEW   │
  │     │ Day 2 [   -1,        3    ]          │
  │     │ Day 3 [    2,        2    ]          │
  │     │ Day 4 [    0,        2    ]          │
  │     └─────────────────────────────────────┘
  │     return 4
  │
  │   → buy = -1 + 4 = 3
  │
  └── REST: solve(1, 0)
      │
      Call solve(1, 0): [day=1, NOT holding]
        Not base case, memo[1][0]=-1 → compute
        │
        ├── BUY: -prices[1] + solve(2, 1) = -2 + solve(2, 1)
        │     memo[2][1] = 3 → ALREADY COMPUTED! ⚡ Return 3 immediately
        │   → buy = -2 + 3 = 1
        │
        └── REST: solve(2, 0)
            │
            Call solve(2, 0): [day=2, NOT holding]
              Not base case, memo[2][0]=-1 → compute
              │
              ├── BUY: -prices[2] + solve(3, 1) = -3 + solve(3, 1)
              │     memo[3][1] = 2 → ALREADY COMPUTED! ⚡ Return 2 immediately
              │   → buy = -3 + 2 = -1
              │
              └── REST: solve(3, 0)
                    memo[3][0] = 2 → ALREADY COMPUTED! ⚡ Return 2 immediately
                  → rest = 2

              memo[2][0] = max(-1, 2) = 2
              ┌─────────────────────────────────────┐
              │ Memo updated:                       │
              │        holding=0  holding=1          │
              │ Day 0 [   -1,       -1    ]          │
              │ Day 1 [   -1,        4    ]          │
              │ Day 2 [    2,        3    ] ← NEW   │
              │ Day 3 [    2,        2    ]          │
              │ Day 4 [    0,        2    ]          │
              └─────────────────────────────────────┘
              return 2

        → rest = 2

        memo[1][0] = max(1, 2) = 2
        ┌─────────────────────────────────────┐
        │ Memo updated:                       │
        │        holding=0  holding=1          │
        │ Day 0 [   -1,       -1    ]          │
        │ Day 1 [    2,        4    ] ← NEW   │
        │ Day 2 [    2,        3    ]          │
        │ Day 3 [    2,        2    ]          │
        │ Day 4 [    0,        2    ]          │
        └─────────────────────────────────────┘
        return 2

  → rest = 2

  memo[0][0] = max(3, 2) = 3
  ┌─────────────────────────────────────────┐
  │ Final memo table:                       │
  │        holding=0  holding=1              │
  │ Day 0 [    3,       -1    ]              │
  │ Day 1 [    2,        4    ]              │
  │ Day 2 [    2,        3    ]              │
  │ Day 3 [    2,        2    ]              │
  │ Day 4 [    0,        2    ]              │
  │                                         │
  │ Note: memo[0][1] is never computed      │
  │ because we start without holding stock  │
  └─────────────────────────────────────────┘
  return 3 ✅
```

**Summary table of all calls:**

| Call # | solve(i, holding) | Day | Price | Memo Hit? | Action | Returns | Memo Update |
|--------|-------------------|-----|-------|-----------|--------|---------|-------------|
| 1 | `solve(0, 0)` | 0 | 1 | No (-1) | BUY | 3 | memo[0][0]=3 |
| 2 | `solve(1, 1)` | 1 | 2 | No (-1) | SELL | 4 | memo[1][1]=4 |
| 3 | `solve(3, 0)` | 3 | 0 | No (-1) | BUY | 2 | memo[3][0]=2 |
| 4 | `solve(4, 1)` | 4 | 2 | No (-1) | SELL | 2 | memo[4][1]=2 |
| 5 | `solve(4, 0)` | 4 | 2 | No (-1) | REST | 0 | memo[4][0]=0 |
| 6 | `solve(2, 1)` | 2 | 3 | No (-1) | SELL | 3 | memo[2][1]=3 |
| 7 | `solve(4, 0)` | 4 | — | **YES ⚡** | cached | 0 | — |
| 8 | `solve(3, 1)` | 3 | 0 | No (-1) | REST | 2 | memo[3][1]=2 |
| 9 | `solve(4, 1)` | 4 | — | **YES ⚡** | cached | 2 | — |
| 10 | `solve(1, 0)` | 1 | 2 | No (-1) | REST | 2 | memo[1][0]=2 |
| 11 | `solve(2, 1)` | 2 | — | **YES ⚡** | cached | 3 | — |
| 12 | `solve(2, 0)` | 2 | 3 | No (-1) | REST | 2 | memo[2][0]=2 |
| 13 | `solve(3, 1)` | 3 | — | **YES ⚡** | cached | 2 | — |
| 14 | `solve(3, 0)` | 3 | — | **YES ⚡** | cached | 2 | — |

> **Key observations:**
> - 5 memo hits (calls #7, #9, #11, #13, #14) ⚡ saved us from re-computing entire sub-trees!
> - Only **9 unique states** were computed (out of 10 possible = 5 days × 2 states). `memo[0][1]` was never needed because we always start not holding.
> - The answer `memo[0][0] = 3` tells us the maximum profit starting from day 0 without holding any stock.

---

### Dry Run: Top-Down (Memoization) — Example 2 (prices = [1])

```
Prices:
Day:    0
Price:  1
n = 1

Initial memo table (1 × 2):
       holding=0  holding=1
Day 0 [   -1,       -1    ]
```

```
Call solve(0, 0): [day=0, NOT holding]
  Not base case, memo[0][0]=-1 → compute
  │
  ├── BUY: -prices[0] + solve(1, 1) = -1 + 0 = -1
  │   (i=1 >= n=1 → base case → 0)
  │
  └── REST: solve(1, 0) = 0
      (i=1 >= n=1 → base case → 0)

  memo[0][0] = max(-1, 0) = 0
  ┌─────────────────────────────────────┐
  │ Final memo table:                   │
  │        holding=0  holding=1          │
  │ Day 0 [    0,       -1    ]          │
  └─────────────────────────────────────┘
  return 0 ✅
```

> Only 1 day, so buying gives -1 profit (loss) and resting gives 0. Max = **0** ✅

---

## Reading the Memo Table — What does each cell mean?

```
Final memo table for prices = [1, 2, 3, 0, 2]:

       holding=0  holding=1
Day 0 [    3,       -1    ]
Day 1 [    2,        4    ]
Day 2 [    2,        3    ]
Day 3 [    2,        2    ]
Day 4 [    0,        2    ]
```

**How to read:**
- `memo[0][0] = 3`: Starting from day 0, if you don't hold stock, the max profit you can make = **3** (this is our answer!)
- `memo[1][1] = 4`: If you're on day 1 and already holding stock, the max profit from here = **4** (you bought at some price, now from day 1 you can make 4 more)
- `memo[4][0] = 0`: On the last day with no stock, you can't make any profit = **0**
- `memo[4][1] = 2`: On the last day with stock, the best you can do is sell for price 2 = **2**

---

## Key Takeaways

### 1. State Design
The key insight is that at any point, your decision depends on:
- **Which day** you're on → index `i`
- **Whether you hold stock** → `holding` (0 or 1)

### 2. Cooldown Handling
The cooldown is elegantly handled by jumping to `i+2` instead of `i+1` after selling. No special "cooldown state" needed!

### 3. Why Negative for Buying?
We subtract the price when buying (`-prices[i]`) because buying is an **expense**. The profit is realized only when we sell. This is a common pattern in buy/sell stock problems.

### 4. Comparison with Brute Force

| | Brute Force | Top-Down DP |
|---|---|---|
| **Time** | O(2^n) — exponential | O(n) — linear |
| **Space** | O(n) — recursion stack | O(n) — memo + stack |
| **Repeated work?** | Yes — same states computed many times | No — each state computed once |
| **For n=5000?** | Impossible (2^5000) | Fast (10000 operations) |
