### Dynamic Programming Usage Hints
- How can we identify if the problem can be solved using DP?
    - We need to look for some keywords in the question like `shortest path`, `longest path`, `minimum cost`, `maximum cost`, `optimal path`, `no of paths`,`count` etc.
    - Mainly Optimzation problems can be solved using DP and using Greedy.

- DP mainly uses the concept of storing the results. But How do we store those results, When do we store those results and Where do we store those results and reuse it, these parameters keeps on changing based on the problem.

- DP focuses on DRY (Do not repeat yourself) principle. 

> DP is an optimisation technique used to solve problems that can be broken down into overlapping subproblems that have an optimal structure.

> Overlapping Subproblems: While solving a big problems, we repeatedly solve same smaller problems.

> Optimal Substructure: The solution to the big problem can be constructed from solution of smaller sub problems.

> Remember: DP is about storing and reusing the results of smaller sub problems, instead of recalculating again.

> Dynamic Programming is simply optimized recursion To understand DP, you must first understand recursion.

### DP vs Greedy

```
Greedy - Make the best local choice and hope to reach the global optimal solution.

DP -  Explore all possibilities ,if you find overlapping subproblems ,store result of subproblems in some data structure and reuse it to reach the final result.
```

---

## 🔍 How to Recognize a Dynamic Programming Problem

The most important skill in DP is **recognizing** when a problem requires DP in the first place. Here are the patterns to look for:

### Pattern 1 — Optimization (Min / Max)
> **Keywords:** "minimum cost", "maximum profit", "longest", "shortest", "least number of"

The problem asks you to **minimize or maximize** some value. You have multiple choices at each step, and the locally best choice doesn't guarantee the globally best answer (unlike Greedy).

**Examples:**
- _"Find the minimum number of coins to make amount."_ → **Coin Change (LC 322)**
- _"Find the longest increasing subsequence."_ → **LIS (LC 300)**

**Why DP?** You need to explore all possibilities and pick the optimal one. Brute force is exponential → DP stores intermediate results.

---

### Pattern 2 — Counting (Number of Ways)
> **Keywords:** "how many ways", "count the number of", "total number of distinct"

The problem asks you to **count** the total number of ways to do something. Each decision branches into sub-problems, and many branches overlap.

**Examples:**
- _"How many distinct ways can you climb to the top?"_ → **Climbing Stairs (LC 70)**
- _"How many unique paths from top-left to bottom-right?"_ → **Unique Paths (LC 62)**
- _"How many ways to decode this string?"_ → **Decode Ways (LC 91)**

**Why DP?** The recursion tree has massive overlap (like Fibonacci). Memoization collapses exponential → polynomial.

---

### Pattern 3 — Decision Making (Take or Skip)
> **Keywords:** "rob", "select", "include or exclude", "pick", "choose"

At each step, you make a **binary decision** — take this item or skip it. Taking it affects what you can do next.

**Examples:**
- _"Rob houses but can't rob two adjacent ones."_ → **House Robber (LC 198)**
- _"Select items to maximize value without exceeding weight."_ → **0/1 Knapsack**
- _"Can you partition into two subsets with equal sum?"_ → **Partition Equal Subset Sum (LC 416)**

**Recurrence pattern:** `dp[i] = max(take + dp[i-2], skip + dp[i-1])` or similar.

---

### Pattern 4 — String Matching / Comparison
> **Keywords:** "edit distance", "common subsequence", "transform one string to another", "pattern matching"

You're comparing **two strings** (or a string against a pattern). The state is usually two pointers — one in each string.

**Examples:**
- _"Find the minimum operations to convert word1 to word2."_ → **Edit Distance (LC 72)**
- _"Find the longest common subsequence."_ → **LCS (LC 1143)**
- _"Does the string match the pattern?"_ → **Regular Expression Matching (LC 10)**

**State:** `dp[i][j]` = answer for `str1[0..i]` vs `str2[0..j]`

---

### Pattern 5 — Grid / Matrix Traversal
> **Keywords:** "grid", "matrix", "top-left to bottom-right", "minimum path", "can only move right or down"

You're navigating a 2D grid with restricted movement. The state is your current `(row, col)` position.

**Examples:**
- _"Find the minimum cost path from top-left to bottom-right."_ → **Minimum Path Sum (LC 64)**
- _"Find the largest square of 1s in a binary matrix."_ → **Maximal Square (LC 221)**

**State:** `dp[r][c]` = answer for reaching cell `(r, c)`

---

### Pattern 6 — Subsequence / Subset
> **Keywords:** "subsequence", "subset", "subarray", "partition"

You're selecting elements from a sequence while maintaining or ignoring order.

**Examples:**
- _"Find the longest increasing subsequence."_ → **LIS (LC 300)**
- _"Find the maximum sum contiguous subarray."_ → **Maximum Subarray (LC 53)**
- _"Can you assign + and - to reach the target?"_ → **Target Sum (LC 494)**

---

### Pattern 7 — Interval / Range
> **Keywords:** "burst", "merge", "between i and j", "matrix chain", "parenthesization"

You're making decisions about **ranges/intervals** and combining results of sub-ranges.

**Examples:**
- _"Burst balloons to maximize coins."_ → **Burst Balloons (LC 312)**
- _"Find the number of unique BSTs."_ → **Unique BSTs (LC 96)**

**State:** `dp[i][j]` = answer for the sub-range `[i, j]`

---

### Pattern 8 — State Machine
> **Keywords:** "buy and sell stock", "cooldown", "transaction fee", "at most k transactions"

You track multiple **states** (e.g., holding stock / not holding stock / in cooldown) and transition between them.

**Examples:**
- _"Maximize profit with at most one transaction."_ → **Best Time to Buy & Sell Stock (LC 121)**
- _"Maximize profit with cooldown."_ → **Best Time to Buy & Sell Stock with Cooldown (LC 309)**

---

### 🧠 Quick Checklist — Is this a DP Problem?

Ask yourself these questions in order:

| # | Question | If YES → |
|---|----------|----------|
| 1 | Does it ask for **min/max/count/longest/shortest**? | Likely DP (or Greedy — try to disprove Greedy first) |
| 2 | Do I have **choices** at each step that affect future choices? | DP territory |
| 3 | Can I define a **recursive solution** but it has **overlapping subproblems**? | Confirmed DP — add memoization |
| 4 | Does the **optimal solution** use optimal solutions of **sub-problems**? | Optimal substructure → DP works |
| 5 | Can a **greedy** approach be disproved with a counter-example? | DP, not Greedy |
| 6 | Does the brute-force recursion have **exponential** time complexity? | DP will optimize it |

> **DP Solving Framework:**
> 1. Write the **brute-force recursive** solution first
> 2. Identify **overlapping subproblems** in the recursion tree
> 3. Add **memoization** (top-down) → validate correctness
> 4. Convert to **tabulation** (bottom-up) → optimize space
> 5. Apply **space optimization** if possible (e.g., keep only prev row)

---

## 📋 Most Frequently Asked DP Problems on LeetCode

### Tier 1 — Must-Do (Very High Frequency)

These problems appear in almost every FAANG/MAANG company's interview loop. **Master these first.**

| # | Problem | Difficulty | DP Pattern | Top Companies | Frequency |
|---|---------|------------|-----------|---------------|-----------|
| **70** | [Climbing Stairs](https://leetcode.com/problems/climbing-stairs/) | 🟢 Easy | Linear DP (Fibonacci) | Amazon, Google, Meta, Microsoft, Apple | 🔥🔥🔥🔥🔥 |
| **198** | [House Robber](https://leetcode.com/problems/house-robber/) | 🟡 Medium | Linear DP (Take/Skip) | Amazon, Google, Meta, Microsoft, Cisco | 🔥🔥🔥🔥🔥 |
| **322** | [Coin Change](https://leetcode.com/problems/coin-change/) | 🟡 Medium | Unbounded Knapsack | Amazon, Google, Meta, Microsoft, Bloomberg | 🔥🔥🔥🔥🔥 |
| **121** | [Best Time to Buy and Sell Stock](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/) | 🟢 Easy | State Machine / Greedy | Amazon, Google, Meta, Microsoft, Apple, Goldman Sachs | 🔥🔥🔥🔥🔥 |
| **53** | [Maximum Subarray](https://leetcode.com/problems/maximum-subarray/) | 🟡 Medium | Kadane's / Linear DP | Amazon, Google, Meta, Microsoft, Apple, LinkedIn | 🔥🔥🔥🔥🔥 |
| **139** | [Word Break](https://leetcode.com/problems/word-break/) | 🟡 Medium | String DP | Amazon, Google, Meta, Bloomberg, Apple | 🔥🔥🔥🔥🔥 |
| **62** | [Unique Paths](https://leetcode.com/problems/unique-paths/) | 🟡 Medium | Grid DP | Amazon, Google, Meta, Microsoft, Bloomberg | 🔥🔥🔥🔥🔥 |
| **300** | [Longest Increasing Subsequence](https://leetcode.com/problems/longest-increasing-subsequence/) | 🟡 Medium | Subsequence DP | Amazon, Google, Meta, Microsoft | 🔥🔥🔥🔥🔥 |

---

### Tier 2 — Frequently Asked (High Frequency)

| # | Problem | Difficulty | DP Pattern | Top Companies | Frequency |
|---|---------|------------|-----------|---------------|-----------|
| **213** | [House Robber II](https://leetcode.com/problems/house-robber-ii/) | 🟡 Medium | Linear DP (Circular) | Amazon, Google, Microsoft | 🔥🔥🔥🔥 |
| **746** | [Min Cost Climbing Stairs](https://leetcode.com/problems/min-cost-climbing-stairs/) | 🟢 Easy | Linear DP | Amazon, Google, Microsoft | 🔥🔥🔥🔥 |
| **1143** | [Longest Common Subsequence](https://leetcode.com/problems/longest-common-subsequence/) | 🟡 Medium | 2D String DP | Amazon, Google, Meta | 🔥🔥🔥🔥 |
| **72** | [Edit Distance](https://leetcode.com/problems/edit-distance/) | 🟡 Medium | 2D String DP | Amazon, Google, Meta, Microsoft | 🔥🔥🔥🔥 |
| **91** | [Decode Ways](https://leetcode.com/problems/decode-ways/) | 🟡 Medium | Linear DP (String) | Amazon, Google, Meta, Bloomberg, Uber | 🔥🔥🔥🔥 |
| **5** | [Longest Palindromic Substring](https://leetcode.com/problems/longest-palindromic-substring/) | 🟡 Medium | Expand / 2D DP | Amazon, Google, Meta, Microsoft | 🔥🔥🔥🔥 |
| **64** | [Minimum Path Sum](https://leetcode.com/problems/minimum-path-sum/) | 🟡 Medium | Grid DP | Amazon, Google, Meta, Goldman Sachs | 🔥🔥🔥🔥 |
| **416** | [Partition Equal Subset Sum](https://leetcode.com/problems/partition-equal-subset-sum/) | 🟡 Medium | 0/1 Knapsack | Amazon, Meta, Microsoft | 🔥🔥🔥🔥 |
| **518** | [Coin Change II](https://leetcode.com/problems/coin-change-ii/) | 🟡 Medium | Unbounded Knapsack | Amazon, Google, Bloomberg | 🔥🔥🔥 |
| **494** | [Target Sum](https://leetcode.com/problems/target-sum/) | 🟡 Medium | 0/1 Knapsack / Subset DP | Amazon, Google, Meta | 🔥🔥🔥 |

---

### Tier 3 — Good to Know (Medium Frequency)

| # | Problem | Difficulty | DP Pattern | Top Companies | Frequency |
|---|---------|------------|-----------|---------------|-----------|
| **221** | [Maximal Square](https://leetcode.com/problems/maximal-square/) | 🟡 Medium | Matrix DP | Google, Amazon, Apple | 🔥🔥🔥 |
| **152** | [Maximum Product Subarray](https://leetcode.com/problems/maximum-product-subarray/) | 🟡 Medium | Linear DP | Amazon, Google, Meta, Microsoft | 🔥🔥🔥 |
| **309** | [Best Time to Buy & Sell Stock w/ Cooldown](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/) | 🟡 Medium | State Machine DP | Amazon, Google | 🔥🔥🔥 |
| **96** | [Unique Binary Search Trees](https://leetcode.com/problems/unique-binary-search-trees/) | 🟡 Medium | Interval / Catalan | Amazon, Google | 🔥🔥 |
| **312** | [Burst Balloons](https://leetcode.com/problems/burst-balloons/) | 🔴 Hard | Interval DP | Google, Amazon | 🔥🔥 |
| **10** | [Regular Expression Matching](https://leetcode.com/problems/regular-expression-matching/) | 🔴 Hard | 2D String DP | Google, Meta, Amazon | 🔥🔥 |
| **516** | [Longest Palindromic Subsequence](https://leetcode.com/problems/longest-palindromic-subsequence/) | 🟡 Medium | 2D String DP | Amazon, Google | 🔥🔥 |
| **1049** | [Last Stone Weight II](https://leetcode.com/problems/last-stone-weight-ii/) | 🟡 Medium | 0/1 Knapsack | Google, Amazon | 🔥🔥 |
| **377** | [Combination Sum IV](https://leetcode.com/problems/combination-sum-iv/) | 🟡 Medium | Unbounded Knapsack | Google, Meta | 🔥🔥 |
| **115** | [Distinct Subsequences](https://leetcode.com/problems/distinct-subsequences/) | 🔴 Hard | 2D String DP | Google, Amazon | 🔥🔥 |

---

### Company-Wise Breakdown

| Company | Most Asked Problems | Notes |
|---------|--------------------|-------|
| **Amazon** | 70, 121, 198, 322, 139, 53, 62, 300, 91, 64 | Widest variety; loves 1D DP and Knapsack in OA |
| **Google** | 72, 300, 312, 1143, 10, 53, 322, 416, 221 | Harder variations; optimized solutions expected |
| **Meta** | 121, 139, 53, 5, 300, 1143, 72, 322 | Curated high-frequency list; speed matters |
| **Microsoft** | 70, 198, 62, 53, 121, 322, 72 | Core foundational DP patterns |
| **Apple** | 70, 121, 53, 221, 139 | Less frequent but tests fundamentals |
| **Bloomberg** | 322, 91, 139, 518, 62 | Steady presence of DP questions |

---

## 📅 30-Day DP Mastery Plan (7 Problems Per Week)

> **Strategy:** Progress from simple 1D DP → Knapsack → String DP → Grid DP → Advanced patterns.  
> Each week builds on the previous one. Solve each problem in **3 phases**: Brute Force → Memoization → Tabulation.

---

### Week 1 — Foundation: Linear DP (Days 1-7)

*Goal: Master 1D DP recurrences — the building block for everything else.*

| Day | # | Problem | Pattern | Difficulty |Why This Problem |
|-----|---|---------|---------|------------|-----------------|
| 1 | **509** | [Fibonacci Number](https://leetcode.com/problems/fibonacci-number/) | Linear DP | 🟢 Easy | The hello-world of DP. Understand recursion → memo → tabulation → space opt |
| 2 | **70** | [Climbing Stairs](https://leetcode.com/problems/climbing-stairs/) | Linear DP | 🟢 Easy | Fibonacci in disguise. Builds pattern recognition |
| 3 | **746** | [Min Cost Climbing Stairs](https://leetcode.com/problems/min-cost-climbing-stairs/) | Linear DP | 🟢 Easy | Adds cost optimization on top of climbing stairs |
| 4 | **198** | [House Robber](https://leetcode.com/problems/house-robber/) | Take/Skip DP | 🟡 Medium | Classic take-or-skip decision. Critical pattern |
| 5 | **213** | [House Robber II](https://leetcode.com/problems/house-robber-ii/) | Circular DP | 🟡 Medium | Same as above but circular — teaches how to handle constraints |
| 6 | **53** | [Maximum Subarray](https://leetcode.com/problems/maximum-subarray/) | Kadane's | 🟡 Medium | Kadane's algorithm — DP on subarrays |
| 7 | **152** | [Maximum Product Subarray](https://leetcode.com/problems/maximum-product-subarray/) | Linear DP | 🟡 Medium | Tricky variant — tracking both min and max |

**✅ Week 1 Checkpoint:** You should now be comfortable with 1D `dp[i]` recurrences and space optimization to O(1).

---

### Week 2 — Knapsack & Subset DP (Days 8-14)

*Goal: Master the knapsack family — the most tested DP pattern in interviews.*

| Day | # | Problem | Pattern | Difficulty | Why This Problem |
|-----|---|---------|---------|------------|-----------------|
| 8 | **322** | [Coin Change](https://leetcode.com/problems/coin-change/) | Unbounded Knapsack | 🟡 Medium | Classic DP. Min coins → unbounded knapsack |
| 9 | **518** | [Coin Change II](https://leetcode.com/problems/coin-change-ii/) | Unbounded Knapsack | 🟡 Medium | Count combinations. Understand order matters vs doesn't |
| 10 | **377** | [Combination Sum IV](https://leetcode.com/problems/combination-sum-iv/) | Unbounded Knapsack | 🟡 Medium | Count permutations (contrast with LC 518) |
| 11 | **416** | [Partition Equal Subset Sum](https://leetcode.com/problems/partition-equal-subset-sum/) | 0/1 Knapsack | 🟡 Medium | Can you form target sum? Classic subset sum |
| 12 | **494** | [Target Sum](https://leetcode.com/problems/target-sum/) | 0/1 Knapsack | 🟡 Medium | Assign +/- to reach target. Extension of subset sum |
| 13 | **1049** | [Last Stone Weight II](https://leetcode.com/problems/last-stone-weight-ii/) | 0/1 Knapsack | 🟡 Medium | Reduce to partition problem |
| 14 | **121** | [Best Time to Buy and Sell Stock](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/) | State Machine | 🟢 Easy | Intro to state machine DP (holding vs not holding) |

**✅ Week 2 Checkpoint:** You should be able to identify 0/1 vs unbounded knapsack and transform problems into knapsack format.

---

### Week 3 — String DP & Grid DP (Days 15-21)

*Goal: Master 2D DP tables — comparing strings and navigating grids.*

| Day | # | Problem | Pattern | Difficulty | Why This Problem |
|-----|---|---------|---------|------------|-----------------|
| 15 | **1143** | [Longest Common Subsequence](https://leetcode.com/problems/longest-common-subsequence/) | 2D String DP | 🟡 Medium | The foundational 2D string DP problem |
| 16 | **72** | [Edit Distance](https://leetcode.com/problems/edit-distance/) | 2D String DP | 🟡 Medium | Insert/Delete/Replace — builds on LCS |
| 17 | **5** | [Longest Palindromic Substring](https://leetcode.com/problems/longest-palindromic-substring/) | Palindrome DP | 🟡 Medium | Expand-around-center or 2D DP approach |
| 18 | **516** | [Longest Palindromic Subsequence](https://leetcode.com/problems/longest-palindromic-subsequence/) | 2D String DP | 🟡 Medium | Reverse string + LCS trick |
| 19 | **62** | [Unique Paths](https://leetcode.com/problems/unique-paths/) | Grid DP | 🟡 Medium | Classic 2D grid counting |
| 20 | **64** | [Minimum Path Sum](https://leetcode.com/problems/minimum-path-sum/) | Grid DP | 🟡 Medium | Grid + optimization |
| 21 | **221** | [Maximal Square](https://leetcode.com/problems/maximal-square/) | Matrix DP | 🟡 Medium | Non-obvious recurrence in a grid |

**✅ Week 3 Checkpoint:** You should be comfortable with 2D `dp[i][j]` tables and understand how to fill them row-by-row.

---

### Week 4 — Advanced Patterns & Interview Favorites (Days 22-28)

*Goal: Tackle harder patterns — interval DP, state machine, string partitioning.*

| Day | # | Problem | Pattern | Difficulty | Why This Problem |
|-----|---|---------|---------|------------|-----------------|
| 22 | **139** | [Word Break](https://leetcode.com/problems/word-break/) | String Partitioning | 🟡 Medium | String split + dictionary lookup. Very high frequency |
| 23 | **91** | [Decode Ways](https://leetcode.com/problems/decode-ways/) | Linear DP (String) | 🟡 Medium | Tricky edge cases. Tests attention to detail |
| 24 | **300** | [Longest Increasing Subsequence](https://leetcode.com/problems/longest-increasing-subsequence/) | Subsequence DP | 🟡 Medium | O(n²) DP + O(n log n) optimization |
| 25 | **309** | [Best Time to Buy & Sell Stock with Cooldown](https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/) | State Machine | 🟡 Medium | Multi-state DP transitions |
| 26 | **96** | [Unique Binary Search Trees](https://leetcode.com/problems/unique-binary-search-trees/) | Interval / Catalan | 🟡 Medium | Beautiful recurrence (Catalan numbers) |
| 27 | **115** | [Distinct Subsequences](https://leetcode.com/problems/distinct-subsequences/) | 2D String DP | 🔴 Hard | Advanced string DP — count matching subsequences |
| 28 | **312** | [Burst Balloons](https://leetcode.com/problems/burst-balloons/) | Interval DP | 🔴 Hard | The boss of interval DP. Think "last balloon burst" |

**✅ Week 4 Checkpoint:** You've covered all major DP patterns. You should be able to identify the pattern and write the recurrence for any standard interview DP problem.

---

### 📊 30-Day Plan Summary

| Week | Theme | Problems | Difficulty Range |
|------|-------|----------|-----------------|
| 1 | Linear DP | 509, 70, 746, 198, 213, 53, 152 | Easy → Medium |
| 2 | Knapsack & Subset | 322, 518, 377, 416, 494, 1049, 121 | Easy → Medium |
| 3 | String & Grid DP | 1143, 72, 5, 516, 62, 64, 221 | Medium |
| 4 | Advanced Patterns | 139, 91, 300, 309, 96, 115, 312 | Medium → Hard |

**Total: 28 problems across 4 weeks**

> **💡 How to solve each problem:**
> 1. **Read** the problem and identify the DP pattern (use the checklist above)
> 2. **Brute force** recursive solution first — draw the recursion tree
> 3. **Top-down** (memoization) — add a cache to your recursive solution
> 4. **Bottom-up** (tabulation) — convert to iterative with a DP table
> 5. **Space optimize** if possible — do you really need the full table?

> **⏰ Time per problem:** ~45-60 mins. If stuck for 30 mins, look at the approach/hint (not the code). Then implement yourself.