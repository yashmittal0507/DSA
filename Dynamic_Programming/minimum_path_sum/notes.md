# Minimum Path Sum (LeetCode #64)

## Problem Statement

Given a `m x n` grid filled with **non-negative numbers**, find a path from **top-left** to **bottom-right**, which **minimizes the sum** of all numbers along its path.

**Note:** You can only move either **down** or **right** at any point in time.

### Examples

**Example 1:**
```
Input: grid = [[1,3,1],[1,5,1],[4,2,1]]
Output: 7
Explanation: The path 1 → 3 → 1 → 1 → 1 minimizes the sum.
```
```
Grid visualization:
  Col0  Col1  Col2
   ┌─────┬─────┬─────┐
R0 │  1  │  3  │  1  │
   ├─────┼─────┼─────┤
R1 │  1  │  5  │  1  │
   ├─────┼─────┼─────┤
R2 │  4  │  2  │  1  │
   └─────┴─────┴─────┘

Path: (0,0)→(0,1)→(0,2)→(1,2)→(2,2) = 1+3+1+1+1 = 7
```

**Example 2:**
```
Input: grid = [[1,2,3],[4,5,6]]
Output: 12
Explanation: The path 1 → 2 → 3 → 6 minimizes the sum.
```
```
Grid visualization:
  Col0  Col1  Col2
   ┌─────┬─────┬─────┐
R0 │  1  │  2  │  3  │
   ├─────┼─────┼─────┤
R1 │  4  │  5  │  6  │
   └─────┴─────┴─────┘

Path: (0,0)→(0,1)→(0,2)→(1,2) = 1+2+3+6 = 12
```

### Constraints
- `m == grid.length`
- `n == grid[i].length`
- `1 <= m, n <= 200`
- `0 <= grid[i][j] <= 200`

---

## Understanding the Problem (Simple Language)

Imagine you have a grid (like a chessboard) with numbers in each cell.

- You start at the **top-left** cell.
- You want to reach the **bottom-right** cell.
- You can **only move RIGHT or DOWN** — never left, never up.
- Every cell you step on, you **collect its number** (adds to your total cost).
- Question: **What is the smallest possible total cost to go from start to end?**

### How is this different from "Unique Paths"?

| Unique Paths | Minimum Path Sum |
|---|---|
| Empty grid (no values in cells) | Each cell has a number |
| Count **how many** paths exist | Find the **cheapest** path |
| Answer = count of paths | Answer = minimum sum |
| `paths(i,j) = paths(above) + paths(left)` | `minCost(i,j) = grid[i][j] + min(minCost(above), minCost(left))` |

The movement rules are the same (only right/down), but instead of **counting** paths, we're **minimizing cost**.

---

## Building the Intuition (Step by Step with Example)

Let's think about this problem by working through **Example 1**: `grid = [[1,3,1],[1,5,1],[4,2,1]]`

```
  Col0  Col1  Col2
   ┌─────┬─────┬─────┐
R0 │  1  │  3  │  1  │
   ├─────┼─────┼─────┤
R1 │  1  │  5  │  1  │
   ├─────┼─────┼─────┤
R2 │  4  │  2  │  1  │
   └─────┴─────┴─────┘
```

### Step 1: Think from the destination backwards

To reach cell `(2,2)`, I must have come from either:
- `(1,2)` — the cell **above** it (I moved DOWN to reach `(2,2)`)
- `(2,1)` — the cell **to the left** (I moved RIGHT to reach `(2,2)`)

To minimize the total cost to reach `(2,2)`, I should pick whichever neighbor has a **smaller** minimum cost to reach it, then add `grid[2][2]`.

So:
```
minCost(2,2) = grid[2][2] + min(minCost(1,2), minCost(2,1))
```

This is the **KEY INSIGHT**: The minimum cost to reach any cell = **that cell's value + the minimum of (cost to reach cell above, cost to reach cell to the left)**.

### Step 2: What about the edges?

- **First row** (row 0): You can only reach any cell by going RIGHT. So cost at `(0,j)` = sum of all cells from `(0,0)` to `(0,j)`.
- **First column** (col 0): You can only reach any cell by going DOWN. So cost at `(i,0)` = sum of all cells from `(0,0)` to `(i,0)`.

```
First row costs:
(0,0) = 1
(0,1) = 1 + 3 = 4
(0,2) = 1 + 3 + 1 = 5

First column costs:
(0,0) = 1
(1,0) = 1 + 1 = 2
(2,0) = 1 + 1 + 4 = 6
```

### Step 3: Fill the grid

```
MinCost grid (step by step):

  Col0  Col1  Col2
   ┌─────┬─────┬─────┐
R0 │  1  │  4  │  5  │   ← cumulative sum going right
   ├─────┼─────┼─────┤
R1 │  2  │  ?  │  ?  │
   ├─────┼─────┼─────┤
R2 │  6  │  ?  │  ?  │   ← cumulative sum going down
   └─────┴─────┴─────┘

Now fill remaining cells:
(1,1) = grid[1][1] + min(minCost(0,1), minCost(1,0)) = 5 + min(4, 2) = 5 + 2 = 7
(1,2) = grid[1][2] + min(minCost(0,2), minCost(1,1)) = 1 + min(5, 7) = 1 + 5 = 6
(2,1) = grid[2][1] + min(minCost(1,1), minCost(2,0)) = 2 + min(7, 6) = 2 + 6 = 8
(2,2) = grid[2][2] + min(minCost(1,2), minCost(2,1)) = 1 + min(6, 8) = 1 + 6 = 7

Final MinCost grid:
  Col0  Col1  Col2
   ┌─────┬─────┬─────┐
R0 │  1  │  4  │  5  │
   ├─────┼─────┼─────┤
R1 │  2  │  7  │  6  │
   ├─────┼─────┼─────┤
R2 │  6  │  8  │  7  │
   └─────┴─────┴─────┘
```

Answer = **7** ✅

### Step 4: The Recurrence Relation

From the above example, we derived:
```
minCost(i, j) = grid[i][j] + min(minCost(i-1, j), minCost(i, j-1))

Base cases:
  minCost(0, 0) = grid[0][0]                              (starting cell)
  minCost(0, j) = minCost(0, j-1) + grid[0][j]           (first row — can only come from left)
  minCost(i, 0) = minCost(i-1, 0) + grid[i][0]           (first column — can only come from above)
```

This is a classic **Dynamic Programming** problem!

---

## Approach 1: Brute Force (Simple Recursion)

### Algorithm

1. Start from `(0, 0)`.
2. At each cell, try two choices: go **right** `(i, j+1)` or go **down** `(i+1, j)`.
3. If we reach `(m-1, n-1)`, return `grid[m-1][n-1]` (the value of that cell).
4. If we go out of bounds → return `Infinity` (invalid path, should never be chosen).
5. Minimum cost from current cell = `grid[i][j] + min(cost going down, cost going right)`.

### Code (JavaScript)

```javascript
// Function to find minimum path sum using simple recursion (brute force)
// Parameter: grid = 2D array of non-negative numbers
var minPathSum = function(grid) {

    // Get grid dimensions
    let m = grid.length;      // number of rows
    let n = grid[0].length;   // number of columns

    // Helper function: finds minimum cost from cell (i, j) to destination (m-1, n-1)
    function solve(i, j) {

        // BASE CASE 1: If we've gone out of bounds (beyond the grid),
        // return Infinity so this path is never chosen as the minimum
        if (i >= m || j >= n) return Infinity;

        // BASE CASE 2: If we've reached the destination (bottom-right corner),
        // the cost is just the value of this cell — no more moves needed
        if (i === m - 1 && j === n - 1) return grid[i][j];

        // RECURSIVE CASE: Try both moves and take the minimum
        let down = solve(i + 1, j);    // Move down: go to next row
        let right = solve(i, j + 1);   // Move right: go to next column

        // Return: current cell's value + minimum of the two paths ahead
        return grid[i][j] + Math.min(down, right);
    }

    // Start the recursion from the top-left corner (0, 0)
    return solve(0, 0);
};
```

### Line-by-Line Explanation

| Line | Code | Explanation |
|------|------|-------------|
| 1 | `var minPathSum = function(grid)` | Main function takes the 2D grid as input |
| 2 | `let m = grid.length` | Number of rows in the grid |
| 3 | `let n = grid[0].length` | Number of columns in the grid |
| 4 | `function solve(i, j)` | Recursive helper. `i` = current row, `j` = current column |
| 5 | `if (i >= m \|\| j >= n) return Infinity` | Out of bounds → return Infinity so this invalid path is never picked by `Math.min` |
| 6 | `if (i === m-1 && j === n-1) return grid[i][j]` | Reached destination → return the cell's own value (cost of this final cell) |
| 7 | `let down = solve(i+1, j)` | Recursively find minimum cost if we move DOWN from here |
| 8 | `let right = solve(i, j+1)` | Recursively find minimum cost if we move RIGHT from here |
| 9 | `return grid[i][j] + Math.min(down, right)` | Current cell's cost + the cheaper of the two paths ahead |
| 10 | `return solve(0, 0)` | Start recursion from top-left corner (0,0) |

### Why return Infinity (not 0) for out of bounds?

In Unique Paths, we returned `0` for out of bounds because we were **counting** paths (an invalid path contributes 0).
Here, we're finding **minimum cost**. If we returned `0`, an out-of-bounds path would look like the best path (cost=0)! By returning `Infinity`, we guarantee it's never chosen by `Math.min`.

### Time & Space Complexity (Brute Force)
- **Time:** O(2^(m+n)) — At each cell we make 2 choices, and path length is (m-1)+(n-1)
- **Space:** O(m+n) — Recursion stack depth (length of one path)

---

### Dry Run: Brute Force — Example 1 (grid = [[1,3,1],[1,5,1],[4,2,1]])

We call `solve(0, 0)` and trace every recursive call.

```
Grid reminder (3×3):
  Col0  Col1  Col2
   ┌─────┬─────┬─────┐
R0 │  1  │  3  │  1  │
   ├─────┼─────┼─────┤
R1 │  1  │  5  │  1  │
   ├─────┼─────┼─────┤
R2 │  4  │  2  │  1  │   ← (2,2) is destination
   └─────┴─────┴─────┘
```

**Full Recursion Tree:**

```
solve(0,0)  [grid=1]
├── DOWN: solve(1,0)  [grid=1]
│   ├── DOWN: solve(2,0)  [grid=4]
│   │   ├── DOWN: solve(3,0) → i>=m → return Infinity
│   │   └── RIGHT: solve(2,1)  [grid=2]
│   │       ├── DOWN: solve(3,1) → i>=m → return Infinity
│   │       └── RIGHT: solve(2,2) → DESTINATION → return 1
│   │       → solve(2,1) = 2 + min(Inf, 1) = 2 + 1 = 3
│   │   → solve(2,0) = 4 + min(Inf, 3) = 4 + 3 = 7
│   └── RIGHT: solve(1,1)  [grid=5]
│       ├── DOWN: solve(2,1)  [grid=2]
│       │   ├── DOWN: solve(3,1) → Infinity
│       │   └── RIGHT: solve(2,2) → DESTINATION → return 1
│       │   → solve(2,1) = 2 + min(Inf, 1) = 3
│       └── RIGHT: solve(1,2)  [grid=1]
│           ├── DOWN: solve(2,2) → DESTINATION → return 1
│           └── RIGHT: solve(1,3) → j>=n → return Infinity
│           → solve(1,2) = 1 + min(1, Inf) = 1 + 1 = 2
│       → solve(1,1) = 5 + min(3, 2) = 5 + 2 = 7
│   → solve(1,0) = 1 + min(7, 7) = 1 + 7 = 8
└── RIGHT: solve(0,1)  [grid=3]
    ├── DOWN: solve(1,1)  [grid=5]
    │   ├── DOWN: solve(2,1) = 3  (same as above)
    │   └── RIGHT: solve(1,2) = 2  (same as above)
    │   → solve(1,1) = 5 + min(3, 2) = 7
    └── RIGHT: solve(0,2)  [grid=1]
        ├── DOWN: solve(1,2)  [grid=1]
        │   ├── DOWN: solve(2,2) → DESTINATION → return 1
        │   └── RIGHT: solve(1,3) → Infinity
        │   → solve(1,2) = 1 + min(1, Inf) = 2
        └── RIGHT: solve(0,3) → j>=n → return Infinity
        → solve(0,2) = 1 + min(2, Inf) = 1 + 2 = 3
    → solve(0,1) = 3 + min(7, 3) = 3 + 3 = 6
→ solve(0,0) = 1 + min(8, 6) = 1 + 6 = 7 ✅
```

**Walkthrough of each call (in order of resolution):**

| Call # | Function Call | grid[i][j] | What happens | Returns |
|--------|-------------|------------|--------------|---------|
| 1 | `solve(0,0)` | 1 | Not dest, not OOB → recurse down & right | — |
| 2 | `solve(1,0)` | 1 | Not dest, not OOB → recurse | — |
| 3 | `solve(2,0)` | 4 | Not dest, not OOB → recurse | — |
| 4 | `solve(3,0)` | — | i=3 >= m=3 → **OOB** | **∞** |
| 5 | `solve(2,1)` | 2 | Not dest, not OOB → recurse | — |
| 6 | `solve(3,1)` | — | i=3 >= m=3 → **OOB** | **∞** |
| 7 | `solve(2,2)` | 1 | i=2==m-1 AND j=2==n-1 → **DESTINATION** | **1** |
| — | `solve(2,1)` returns | 2 | 2 + min(∞, 1) = 2 + 1 | **3** |
| — | `solve(2,0)` returns | 4 | 4 + min(∞, 3) = 4 + 3 | **7** |
| 8 | `solve(1,1)` | 5 | Not dest, not OOB → recurse | — |
| 9 | `solve(2,1)` | 2 | (REPEAT — same computation as call #5) | **3** |
| 10 | `solve(1,2)` | 1 | Not dest, not OOB → recurse | — |
| 11 | `solve(2,2)` | 1 | **DESTINATION** | **1** |
| 12 | `solve(1,3)` | — | j=3 >= n=3 → **OOB** | **∞** |
| — | `solve(1,2)` returns | 1 | 1 + min(1, ∞) = 1 + 1 | **2** |
| — | `solve(1,1)` returns | 5 | 5 + min(3, 2) = 5 + 2 | **7** |
| — | `solve(1,0)` returns | 1 | 1 + min(7, 7) = 1 + 7 | **8** |
| 13 | `solve(0,1)` | 3 | Not dest, not OOB → recurse | — |
| 14 | `solve(1,1)` | 5 | (REPEAT — same as call #8) | **7** |
| 15 | `solve(0,2)` | 1 | Not dest, not OOB → recurse | — |
| 16 | `solve(1,2)` | 1 | (REPEAT — same as call #10) | **2** |
| 17 | `solve(0,3)` | — | j=3 >= n=3 → **OOB** | **∞** |
| — | `solve(0,2)` returns | 1 | 1 + min(2, ∞) = 1 + 2 | **3** |
| — | `solve(0,1)` returns | 3 | 3 + min(7, 3) = 3 + 3 | **6** |
| — | `solve(0,0)` returns | 1 | 1 + min(8, 6) = 1 + 6 | **7 ✅** |

> **Notice:** `solve(1,1)` was called TWICE (call #8 and #14), `solve(2,1)` was called TWICE (call #5 and #9), `solve(1,2)` was called TWICE (call #10 and #16) — all with the same results! These **overlapping subproblems** are why we need memoization.

---

### Dry Run: Brute Force — Example 2 (grid = [[1,2,3],[4,5,6]])

```
Grid reminder (2×3):
  Col0  Col1  Col2
   ┌─────┬─────┬─────┐
R0 │  1  │  2  │  3  │
   ├─────┼─────┼─────┤
R1 │  4  │  5  │  6  │   ← (1,2) is destination
   └─────┴─────┴─────┘
```

**Full Recursion Tree:**

```
solve(0,0)  [grid=1]
├── DOWN: solve(1,0)  [grid=4]
│   ├── DOWN: solve(2,0) → i>=m (2>=2) → return Infinity
│   └── RIGHT: solve(1,1)  [grid=5]
│       ├── DOWN: solve(2,1) → i>=m → return Infinity
│       └── RIGHT: solve(1,2) → DESTINATION → return 6
│       → solve(1,1) = 5 + min(Inf, 6) = 5 + 6 = 11
│   → solve(1,0) = 4 + min(Inf, 11) = 4 + 11 = 15
└── RIGHT: solve(0,1)  [grid=2]
    ├── DOWN: solve(1,1)  [grid=5]
    │   ├── DOWN: solve(2,1) → Infinity
    │   └── RIGHT: solve(1,2) → DESTINATION → return 6
    │   → solve(1,1) = 5 + min(Inf, 6) = 11
    └── RIGHT: solve(0,2)  [grid=3]
        ├── DOWN: solve(1,2) → DESTINATION → return 6
        └── RIGHT: solve(0,3) → j>=n (3>=3) → Infinity
        → solve(0,2) = 3 + min(6, Inf) = 3 + 6 = 9
    → solve(0,1) = 2 + min(11, 9) = 2 + 9 = 11
→ solve(0,0) = 1 + min(15, 11) = 1 + 11 = 12 ✅
```

**Summary table:**

| Call # | Function Call | grid[i][j] | Returns | How |
|--------|-------------|------------|---------|-----|
| 1 | `solve(0,0)` | 1 | **12** | 1 + min(15, 11) |
| 2 | `solve(1,0)` | 4 | 15 | 4 + min(∞, 11) |
| 3 | `solve(2,0)` | — | ∞ | OOB |
| 4 | `solve(1,1)` | 5 | 11 | 5 + min(∞, 6) |
| 5 | `solve(2,1)` | — | ∞ | OOB |
| 6 | `solve(1,2)` | 6 | 6 | DESTINATION |
| 7 | `solve(0,1)` | 2 | 11 | 2 + min(11, 9) |
| 8 | `solve(1,1)` | 5 | 11 | REPEAT of call #4 |
| 9 | `solve(0,2)` | 3 | 9 | 3 + min(6, ∞) |
| 10 | `solve(1,2)` | 6 | 6 | DESTINATION |
| 11 | `solve(0,3)` | — | ∞ | OOB |

> `solve(1,1)` called TWICE (call #4 and #8). This is the overlapping subproblem!

---

## Approach 2: Top-Down DP (Memoization) — Optimized Recursion

### Why Memoize?

In the brute force dry run above, we saw `solve(1,1)`, `solve(2,1)`, and `solve(1,2)` were each called **multiple times** with the exact same result. For larger grids, the same subproblem gets solved **hundreds or thousands of times**. Memoization stores the result the first time so we just look it up later.

### Algorithm

1. Same recursion as brute force.
2. **Before computing**, check if we've already solved this `(i, j)` → if yes, return stored result.
3. **After computing**, store the result in a `memo` table (2D array).

### Code (JavaScript)

```javascript
// Function to find minimum path sum using Top-Down DP (Memoization)
// Parameter: grid = 2D array of non-negative numbers
var minPathSum = function(grid) {

    // Get grid dimensions
    let m = grid.length;      // number of rows
    let n = grid[0].length;   // number of columns

    // Create a 2D memo table initialized with -1
    // memo[i][j] will store the minimum cost from (i,j) to (m-1,n-1)
    // -1 means "not yet computed"
    let memo = Array.from({ length: m }, () => Array(n).fill(-1));

    // Helper function: finds minimum cost from (i,j) to destination, with memoization
    function solve(i, j) {

        // BASE CASE 1: Out of bounds → return Infinity (invalid path)
        if (i >= m || j >= n) return Infinity;

        // BASE CASE 2: Reached destination → return the cell's value
        if (i === m - 1 && j === n - 1) return grid[i][j];

        // MEMO CHECK: If we've already computed minCost from (i,j), return stored result
        // This avoids redundant computation — the KEY optimization over brute force
        if (memo[i][j] !== -1) return memo[i][j];

        // RECURSIVE CASE: Try both moves and take the minimum
        let down = solve(i + 1, j);    // Move down: go to next row
        let right = solve(i, j + 1);   // Move right: go to next column

        // STORE the result: current cell's value + min of the two paths ahead
        // Next time solve(i,j) is called, we skip recursion and return this directly
        memo[i][j] = grid[i][j] + Math.min(down, right);

        // Return the stored result
        return memo[i][j];
    }

    // Start recursion from top-left corner
    return solve(0, 0);
};
```

### Line-by-Line Explanation

| Line | Code | Explanation |
|------|------|-------------|
| 1 | `var minPathSum = function(grid)` | Main function takes the 2D grid as input |
| 2 | `let m = grid.length` | Get the number of rows |
| 3 | `let n = grid[0].length` | Get the number of columns |
| 4 | `let memo = Array.from(...)` | Create m×n 2D array filled with -1. Each cell will cache the min cost from that position to the destination. |
| 5 | `function solve(i, j)` | Recursive helper. `i` = row, `j` = column of current cell. |
| 6 | `if (i >= m \|\| j >= n) return Infinity` | Out of bounds → return Infinity so this path is never chosen by `Math.min`. |
| 7 | `if (i === m-1 && j === n-1) return grid[i][j]` | Reached destination → return just this cell's value. No more moves to make. |
| 8 | `if (memo[i][j] !== -1) return memo[i][j]` | **Memo check**: if already computed, return cached result — avoids recomputation! |
| 9 | `let down = solve(i+1, j)` | Recursively find min cost if we move DOWN from here. |
| 10 | `let right = solve(i, j+1)` | Recursively find min cost if we move RIGHT from here. |
| 11 | `memo[i][j] = grid[i][j] + Math.min(down, right)` | **Store** the result: this cell's value + cheaper path ahead. Future calls to solve(i,j) return this in O(1). |
| 12 | `return memo[i][j]` | Return the stored result. |
| 13 | `return solve(0, 0)` | Kick off recursion from (0,0). |

### Time & Space Complexity (Top-Down)

**Time: O(m × n)**

1. **Without memoization (brute force):** At each cell, we branch into 2 calls. Path length is `(m-1) + (n-1)` moves. So worst case = **O(2^(m+n))** — exponential!

2. **With memoization:** Before computing `solve(i, j)`, we check `if (memo[i][j] !== -1)`. If already computed, we return in **O(1)**.

3. **How many unique `(i, j)` pairs?** `i` ranges `0` to `m-1`, `j` ranges `0` to `n-1`. So **m × n** unique cells.

4. **Each unique cell is computed only ONCE.** First call does real work, every subsequent call hits memo → O(1).

5. **Total = m × n × O(1) = O(m × n)**

**Space: O(m × n)**

- **Memo table:** m × n cells → O(m × n)
- **Recursion stack:** Maximum depth = (m-1) + (n-1) → O(m + n)
- **Total:** O(m × n) (dominates)

---

### Dry Run: Top-Down (Memoization) — Example 1 (grid = [[1,3,1],[1,5,1],[4,2,1]])

```
Grid:
  Col0  Col1  Col2
   ┌─────┬─────┬─────┐
R0 │  1  │  3  │  1  │
   ├─────┼─────┼─────┤
R1 │  1  │  5  │  1  │
   ├─────┼─────┼─────┤
R2 │  4  │  2  │  1  │
   └─────┴─────┴─────┘

Initial memo table (3×3), all -1:
     Col0  Col1  Col2
R0 [  -1,   -1,   -1 ]
R1 [  -1,   -1,   -1 ]
R2 [  -1,   -1,   -1 ]
```

**Call-by-call trace:**

```
Call solve(0,0):
  Not destination, not OOB, memo[0][0]=-1 → compute
  │
  ├── Call solve(1,0):  [DOWN from (0,0)]
  │     Not destination, not OOB, memo[1][0]=-1 → compute
  │     │
  │     ├── Call solve(2,0):  [DOWN from (1,0)]
  │     │     Not destination, not OOB, memo[2][0]=-1 → compute
  │     │     │
  │     │     ├── Call solve(3,0):  [DOWN from (2,0)]
  │     │     │     i=3 >= m=3 → OUT OF BOUNDS → return Infinity
  │     │     │
  │     │     └── Call solve(2,1):  [RIGHT from (2,0)]
  │     │           Not destination, not OOB, memo[2][1]=-1 → compute
  │     │           │
  │     │           ├── Call solve(3,1):  [DOWN from (2,1)]
  │     │           │     i=3 >= m=3 → OUT OF BOUNDS → return Infinity
  │     │           │
  │     │           └── Call solve(2,2):  [RIGHT from (2,1)]
  │     │                 i=2==m-1 AND j=2==n-1 → DESTINATION → return grid[2][2] = 1
  │     │
  │     │           memo[2][1] = grid[2][1] + min(Inf, 1) = 2 + 1 = 3
  │     │           ┌───────────────────────────────┐
  │     │           │ Memo updated:                 │
  │     │           │      Col0  Col1  Col2         │
  │     │           │ R0 [  -1,   -1,   -1 ]        │
  │     │           │ R1 [  -1,   -1,   -1 ]        │
  │     │           │ R2 [  -1,    3,   -1 ] ← NEW  │
  │     │           └───────────────────────────────┘
  │     │           return 3
  │     │
  │     │     memo[2][0] = grid[2][0] + min(Inf, 3) = 4 + 3 = 7
  │     │     ┌───────────────────────────────┐
  │     │     │ Memo updated:                 │
  │     │     │      Col0  Col1  Col2         │
  │     │     │ R0 [  -1,   -1,   -1 ]        │
  │     │     │ R1 [  -1,   -1,   -1 ]        │
  │     │     │ R2 [   7,    3,   -1 ] ← NEW  │
  │     │     └───────────────────────────────┘
  │     │     return 7
  │     │
  │     └── Call solve(1,1):  [RIGHT from (1,0)]
  │           Not destination, not OOB, memo[1][1]=-1 → compute
  │           │
  │           ├── Call solve(2,1):  [DOWN from (1,1)]
  │           │     memo[2][1] = 3 → ALREADY COMPUTED! ⚡ Return 3 immediately
  │           │     (No recursion needed — memoization saves us!)
  │           │
  │           └── Call solve(1,2):  [RIGHT from (1,1)]
  │                 Not destination, not OOB, memo[1][2]=-1 → compute
  │                 │
  │                 ├── Call solve(2,2):  [DOWN from (1,2)]
  │                 │     DESTINATION → return grid[2][2] = 1
  │                 │
  │                 └── Call solve(1,3):  [RIGHT from (1,2)]
  │                       j=3 >= n=3 → OUT OF BOUNDS → return Infinity
  │
  │                 memo[1][2] = grid[1][2] + min(1, Inf) = 1 + 1 = 2
  │                 ┌───────────────────────────────┐
  │                 │ Memo updated:                 │
  │                 │      Col0  Col1  Col2         │
  │                 │ R0 [  -1,   -1,   -1 ]        │
  │                 │ R1 [  -1,   -1,    2 ] ← NEW  │
  │                 │ R2 [   7,    3,   -1 ]        │
  │                 └───────────────────────────────┘
  │                 return 2
  │
  │           memo[1][1] = grid[1][1] + min(3, 2) = 5 + 2 = 7
  │           ┌───────────────────────────────┐
  │           │ Memo updated:                 │
  │           │      Col0  Col1  Col2         │
  │           │ R0 [  -1,   -1,   -1 ]        │
  │           │ R1 [  -1,    7,    2 ] ← NEW  │
  │           │ R2 [   7,    3,   -1 ]        │
  │           └───────────────────────────────┘
  │           return 7
  │
  │     memo[1][0] = grid[1][0] + min(7, 7) = 1 + 7 = 8
  │     ┌───────────────────────────────┐
  │     │ Memo updated:                 │
  │     │      Col0  Col1  Col2         │
  │     │ R0 [  -1,   -1,   -1 ]        │
  │     │ R1 [   8,    7,    2 ] ← NEW  │
  │     │ R2 [   7,    3,   -1 ]        │
  │     └───────────────────────────────┘
  │     return 8
  │
  └── Call solve(0,1):  [RIGHT from (0,0)]
        Not destination, not OOB, memo[0][1]=-1 → compute
        │
        ├── Call solve(1,1):  [DOWN from (0,1)]
        │     memo[1][1] = 7 → ALREADY COMPUTED! ⚡ Return 7 immediately
        │
        └── Call solve(0,2):  [RIGHT from (0,1)]
              Not destination, not OOB, memo[0][2]=-1 → compute
              │
              ├── Call solve(1,2):  [DOWN from (0,2)]
              │     memo[1][2] = 2 → ALREADY COMPUTED! ⚡ Return 2 immediately
              │
              └── Call solve(0,3):  [RIGHT from (0,2)]
                    j=3 >= n=3 → OUT OF BOUNDS → return Infinity

              memo[0][2] = grid[0][2] + min(2, Inf) = 1 + 2 = 3
              ┌───────────────────────────────┐
              │ Memo updated:                 │
              │      Col0  Col1  Col2         │
              │ R0 [  -1,   -1,    3 ] ← NEW  │
              │ R1 [   8,    7,    2 ]        │
              │ R2 [   7,    3,   -1 ]        │
              └───────────────────────────────┘
              return 3

        memo[0][1] = grid[0][1] + min(7, 3) = 3 + 3 = 6
        ┌───────────────────────────────┐
        │ Memo updated:                 │
        │      Col0  Col1  Col2         │
        │ R0 [  -1,    6,    3 ]← NEW   │
        │ R1 [   8,    7,    2 ]        │
        │ R2 [   7,    3,   -1 ]        │
        └───────────────────────────────┘
        return 6

  memo[0][0] = grid[0][0] + min(8, 6) = 1 + 6 = 7
  ┌─────────────────────────────────────┐
  │ Final memo table:                   │
  │      Col0  Col1  Col2               │
  │ R0 [   7,    6,    3 ]              │
  │ R1 [   8,    7,    2 ]              │
  │ R2 [   7,    3,   -1 ]              │
  │                                     │
  │ Note: memo[2][2] is never stored    │
  │ because it's the destination        │
  │ (base case returns grid[2][2]=1)    │
  └─────────────────────────────────────┘
  return 7 ✅
```

**Summary table of all calls:**

| Call # | Function | grid[i][j] | Memo Hit? | Action | Returns | Memo Update |
|--------|----------|-----------|-----------|--------|---------|-------------|
| 1 | `solve(0,0)` | 1 | No (-1) | Recurse | 7 | memo[0][0]=7 |
| 2 | `solve(1,0)` | 1 | No (-1) | Recurse | 8 | memo[1][0]=8 |
| 3 | `solve(2,0)` | 4 | No (-1) | Recurse | 7 | memo[2][0]=7 |
| 4 | `solve(3,0)` | — | — | OOB | ∞ | — |
| 5 | `solve(2,1)` | 2 | No (-1) | Recurse | 3 | memo[2][1]=3 |
| 6 | `solve(3,1)` | — | — | OOB | ∞ | — |
| 7 | `solve(2,2)` | 1 | — | Destination | 1 | — |
| 8 | `solve(1,1)` | 5 | No (-1) | Recurse | 7 | memo[1][1]=7 |
| 9 | `solve(2,1)` | — | **YES ⚡** | Return cached | 3 | — |
| 10 | `solve(1,2)` | 1 | No (-1) | Recurse | 2 | memo[1][2]=2 |
| 11 | `solve(2,2)` | 1 | — | Destination | 1 | — |
| 12 | `solve(1,3)` | — | — | OOB | ∞ | — |
| 13 | `solve(0,1)` | 3 | No (-1) | Recurse | 6 | memo[0][1]=6 |
| 14 | `solve(1,1)` | — | **YES ⚡** | Return cached | 7 | — |
| 15 | `solve(0,2)` | 1 | No (-1) | Recurse | 3 | memo[0][2]=3 |
| 16 | `solve(1,2)` | — | **YES ⚡** | Return cached | 2 | — |
| 17 | `solve(0,3)` | — | — | OOB | ∞ | — |

> **Key observation:** Calls #9, #14, and #16 are all **memo hits** ⚡. Without memoization, each would trigger full sub-trees of recursion. For this 3×3 grid, we saved 3 redundant sub-trees. For larger grids, the savings are enormous!

---

### Dry Run: Top-Down (Memoization) — Example 2 (grid = [[1,2,3],[4,5,6]])

```
Grid (2×3):
  Col0  Col1  Col2
   ┌─────┬─────┬─────┐
R0 │  1  │  2  │  3  │
   ├─────┼─────┼─────┤
R1 │  4  │  5  │  6  │   ← (1,2) is destination
   └─────┴─────┴─────┘

Initial memo table (2×3), all -1:
     Col0  Col1  Col2
R0 [  -1,   -1,   -1 ]
R1 [  -1,   -1,   -1 ]
```

**Call-by-call trace:**

```
Call solve(0,0):
  Not destination, not OOB, memo[0][0]=-1 → compute
  │
  ├── Call solve(1,0):  [DOWN from (0,0)]
  │     Not destination, not OOB, memo[1][0]=-1 → compute
  │     │
  │     ├── Call solve(2,0):  [DOWN from (1,0)]
  │     │     i=2 >= m=2 → OUT OF BOUNDS → return Infinity
  │     │
  │     └── Call solve(1,1):  [RIGHT from (1,0)]
  │           Not destination, not OOB, memo[1][1]=-1 → compute
  │           │
  │           ├── Call solve(2,1):  [DOWN from (1,1)]
  │           │     i=2 >= m=2 → OUT OF BOUNDS → return Infinity
  │           │
  │           └── Call solve(1,2):  [RIGHT from (1,1)]
  │                 i=1==m-1 AND j=2==n-1 → DESTINATION → return grid[1][2] = 6
  │
  │           memo[1][1] = grid[1][1] + min(Inf, 6) = 5 + 6 = 11
  │           ┌───────────────────────────┐
  │           │ Memo updated:             │
  │           │      Col0  Col1  Col2     │
  │           │ R0 [  -1,   -1,   -1 ]    │
  │           │ R1 [  -1,   11,   -1 ]    │
  │           └───────────────────────────┘
  │           return 11
  │
  │     memo[1][0] = grid[1][0] + min(Inf, 11) = 4 + 11 = 15
  │     ┌───────────────────────────┐
  │     │ Memo updated:             │
  │     │      Col0  Col1  Col2     │
  │     │ R0 [  -1,   -1,   -1 ]    │
  │     │ R1 [  15,   11,   -1 ]    │
  │     └───────────────────────────┘
  │     return 15
  │
  └── Call solve(0,1):  [RIGHT from (0,0)]
        Not destination, not OOB, memo[0][1]=-1 → compute
        │
        ├── Call solve(1,1):  [DOWN from (0,1)]
        │     memo[1][1] = 11 → ALREADY COMPUTED! ⚡ Return 11 immediately
        │
        └── Call solve(0,2):  [RIGHT from (0,1)]
              Not destination, not OOB, memo[0][2]=-1 → compute
              │
              ├── Call solve(1,2):  [DOWN from (0,2)]
              │     DESTINATION → return grid[1][2] = 6
              │
              └── Call solve(0,3):  [RIGHT from (0,2)]
                    j=3 >= n=3 → OUT OF BOUNDS → return Infinity

              memo[0][2] = grid[0][2] + min(6, Inf) = 3 + 6 = 9
              ┌───────────────────────────┐
              │ Memo updated:             │
              │      Col0  Col1  Col2     │
              │ R0 [  -1,   -1,    9 ]    │
              │ R1 [  15,   11,   -1 ]    │
              └───────────────────────────┘
              return 9

        memo[0][1] = grid[0][1] + min(11, 9) = 2 + 9 = 11
        ┌───────────────────────────┐
        │ Memo updated:             │
        │      Col0  Col1  Col2     │
        │ R0 [  -1,   11,    9 ]    │
        │ R1 [  15,   11,   -1 ]    │
        └───────────────────────────┘
        return 11

  memo[0][0] = grid[0][0] + min(15, 11) = 1 + 11 = 12
  ┌─────────────────────────────────────┐
  │ Final memo table:                   │
  │      Col0  Col1  Col2               │
  │ R0 [  12,   11,    9 ]              │
  │ R1 [  15,   11,   -1 ]              │
  │                                     │
  │ Note: memo[1][2] is never stored    │
  │ (destination — base case)           │
  └─────────────────────────────────────┘
  return 12 ✅
```

**Summary table:**

| Call # | Function | grid[i][j] | Memo Hit? | Action | Returns | Memo Update |
|--------|----------|-----------|-----------|--------|---------|-------------|
| 1 | `solve(0,0)` | 1 | No (-1) | Recurse | 12 | memo[0][0]=12 |
| 2 | `solve(1,0)` | 4 | No (-1) | Recurse | 15 | memo[1][0]=15 |
| 3 | `solve(2,0)` | — | — | OOB | ∞ | — |
| 4 | `solve(1,1)` | 5 | No (-1) | Recurse | 11 | memo[1][1]=11 |
| 5 | `solve(2,1)` | — | — | OOB | ∞ | — |
| 6 | `solve(1,2)` | 6 | — | Destination | 6 | — |
| 7 | `solve(0,1)` | 2 | No (-1) | Recurse | 11 | memo[0][1]=11 |
| 8 | `solve(1,1)` | — | **YES ⚡** | Return cached | 11 | — |
| 9 | `solve(0,2)` | 3 | No (-1) | Recurse | 9 | memo[0][2]=9 |
| 10 | `solve(1,2)` | 6 | — | Destination | 6 | — |
| 11 | `solve(0,3)` | — | — | OOB | ∞ | — |

> **Key observation:** Call #8 is a **memo hit** ⚡ — `solve(1,1)` was already computed in call #4. Without memoization, it would re-compute the entire sub-tree again.

---

## Reading the Memo Table — What does each cell mean?

The memo table stores the **minimum cost from that cell to the destination**.

```
Example 1 final memo:
     Col0  Col1  Col2
R0 [   7,    6,    3 ]
R1 [   8,    7,    2 ]
R2 [   7,    3,   -1 ]

Reading it:
- memo[0][0] = 7  → min cost from (0,0) to (2,2) is 7 (the answer!)
- memo[0][2] = 3  → min cost from (0,2) to (2,2) is 3 (path: 1→1→1)
- memo[2][0] = 7  → min cost from (2,0) to (2,2) is 7 (path: 4→2→1)
- memo[2][1] = 3  → min cost from (2,1) to (2,2) is 3 (path: 2→1)

The optimal path can be traced: (0,0)→(0,1)→(0,2)→(1,2)→(2,2)
Cost: 1 + 3 + 1 + 1 + 1 = 7 ✅
```
