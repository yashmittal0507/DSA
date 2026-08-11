# Unique Paths (LeetCode #62)

## Problem Statement

There is a robot on an `m x n` grid. The robot is initially located at the **top-left corner** (i.e., `grid[0][0]`). The robot tries to move to the **bottom-right corner** (i.e., `grid[m-1][n-1]`). The robot can only move either **down** or **right** at any point in time.

Given the two integers `m` and `n`, return the **number of possible unique paths** that the robot can take to reach the bottom-right corner.

### Examples

**Example 1:**
```
Input: m = 3, n = 7
Output: 28
```

**Example 2:**
```
Input: m = 3, n = 2
Output: 3
Explanation: From the top-left corner, there are a total of 3 ways to reach the bottom-right corner:
1. Right -> Down -> Down
2. Down -> Down -> Right
3. Down -> Right -> Down
```

### Constraints
- `1 <= m, n <= 100`

---

## Understanding the Problem (Simple Language)

Imagine you have a grid (like a chessboard) with `m` rows and `n` columns.

- You start at the **top-left** cell.
- You want to reach the **bottom-right** cell.
- You can **only move RIGHT or DOWN** — never left, never up.
- Question: **How many different routes can you take?**

### Let's Visualize with Example 2 (m=3, n=2)

```
Grid (3 rows, 2 columns):

  Col0  Col1
   ┌─────┬─────┐
R0 │  S  │     │    S = Start
   ├─────┼─────┤
R1 │     │     │
   ├─────┼─────┤
R2 │     │  E  │    E = End
   └─────┴─────┘
```

All possible paths from S to E:
```
Path 1: Right → Down → Down        (R,D,D)
Path 2: Down → Right → Down        (D,R,D)
Path 3: Down → Down → Right        (D,D,R)
```
Answer = **3**

---

## Building the Intuition (Step by Step with Example)

Let's think about this problem by working through a small example: **m=3, n=3** (3×3 grid).

### Step 1: Think from the destination backwards

To reach cell `(2,2)` (bottom-right), I must have come from either:
- `(1,2)` — the cell **above** it (I moved DOWN to reach `(2,2)`)
- `(2,1)` — the cell **to the left** of it (I moved RIGHT to reach `(2,2)`)

So:
```
paths(2,2) = paths(1,2) + paths(2,1)
```

This is the **KEY INSIGHT**: The number of ways to reach any cell = ways to reach the cell above + ways to reach the cell to the left.

### Step 2: What about the edges?

- **First row** (row 0): You can only reach any cell in the first row by going RIGHT, RIGHT, RIGHT... There's only **1 way** to reach each cell in the first row.
- **First column** (col 0): You can only reach any cell in the first column by going DOWN, DOWN, DOWN... There's only **1 way** to reach each cell in the first column.

### Step 3: Fill the grid for m=3, n=3

```
Step-by-step grid filling:

  Col0  Col1  Col2
   ┌─────┬─────┬─────┐
R0 │  1  │  1  │  1  │  ← only one way (all right moves)
   ├─────┼─────┼─────┤
R1 │  1  │  2  │  3  │  ← (1,1)=1+1=2, (1,2)=1+2=3
   ├─────┼─────┼─────┤
R2 │  1  │  3  │  6  │  ← (2,1)=1+3=4? No! (2,1)=1+2=3, (2,2)=3+3=6
   └─────┴─────┴─────┘

Let me recompute carefully:
(0,0)=1  (0,1)=1  (0,2)=1
(1,0)=1  (1,1)= (0,1)+(1,0) = 1+1 = 2    (1,2)= (0,2)+(1,1) = 1+2 = 3
(2,0)=1  (2,1)= (1,1)+(2,0) = 2+1 = 3    (2,2)= (1,2)+(2,1) = 3+3 = 6
```

Answer for m=3, n=3 = **6** ✅

### Step 4: The Recurrence Relation

From the above example, we derived:
```
paths(i, j) = paths(i-1, j) + paths(i, j-1)

Base cases:
  paths(0, j) = 1  for all j   (first row)
  paths(i, 0) = 1  for all i   (first column)
```

This is a classic **Dynamic Programming** problem!

---

## Approach 1: Brute Force (Simple Recursion)

### Algorithm

1. Start from `(0, 0)`.
2. At each cell, try two choices: go **right** `(i, j+1)` or go **down** `(i+1, j)`.
3. If we reach `(m-1, n-1)`, we found **1 valid path** → return 1.
4. If we go out of bounds → return 0.
5. Total paths = paths from going right + paths from going down.

### Code (JavaScript)

```javascript
// Function to count unique paths using simple recursion (brute force)
// Parameters: m = number of rows, n = number of columns
var uniquePaths = function(m, n) {

    // Direction array: [row_offset, col_offset]
    // [1,0] = move DOWN (row+1), [0,1] = move RIGHT (col+1)
    const dir = [[1, 0], [0, 1]];

    // Helper function that counts paths from cell (i, j) to cell (m-1, n-1)
    const gridTraversal = (i, j) => {

        // BASE CASE 1: If we've gone out of bounds (beyond the grid),
        // this is not a valid path, so return 0
        if (i >= m || j >= n) return 0;

        // BASE CASE 2: If we've reached the destination (bottom-right corner),
        // we found one valid path, so return 1
        if (i === m - 1 && j === n - 1) return 1;

        // LOCAL variable to accumulate paths from this cell
        // MUST be local (inside the function), NOT shared/outer — see explanation below
        let noOfPaths = 0;

        // Try each direction (DOWN and RIGHT)
        for (let [r, c] of dir) {
            let nr = i + r;   // new row after moving in this direction
            let nc = j + c;   // new column after moving in this direction
            noOfPaths += gridTraversal(nr, nc);  // add paths found via this direction
        }

        // Return total paths from this cell
        return noOfPaths;
    };

    // Start the recursion from the top-left corner (0, 0)
    return gridTraversal(0, 0);
};
```

### Line-by-Line Explanation

| Line | Code | Explanation |
|------|------|-------------|
| 1 | `var uniquePaths = function(m, n)` | Main function takes grid dimensions m (rows) and n (columns) |
| 2 | `const dir = [[1,0], [0,1]]` | Direction array — `[1,0]` means down (row+1), `[0,1]` means right (col+1) |
| 3 | `const gridTraversal = (i, j) =>` | Helper recursive function. `i` = current row, `j` = current column |
| 4 | `if (i >= m \|\| j >= n) return 0` | If row or column is out of grid bounds, this path is invalid |
| 5 | `if (i === m-1 && j === n-1) return 1` | If current cell is the destination, we found 1 complete path |
| 6 | `let noOfPaths = 0` | **Local** counter for this cell — each recursive call gets its own fresh counter |
| 7 | `for (let [r, c] of dir)` | Loop through directions. `let` ensures `r`, `c` are scoped to this iteration |
| 8 | `let nr = i + r` | Calculate new row. `let` prevents it from being a global that recursion overwrites |
| 9 | `let nc = j + c` | Calculate new column. Same reason — `let` keeps it local |
| 10 | `noOfPaths += gridTraversal(nr, nc)` | Recurse into the new cell and add its path count to our local total |
| 11 | `return noOfPaths` | Return total paths found from this cell (sum of all directions) |
| 12 | `return gridTraversal(0, 0)` | Start the recursion from cell (0,0) — top-left corner |

### Time & Space Complexity (Brute Force)
- **Time:** O(2^(m+n)) — At each cell we make 2 choices, and path length is (m-1)+(n-1)
- **Space:** O(m+n) — Recursion stack depth (length of one path)

---

### 🧠 When to Use Local Variable vs Shared Outer Variable in Recursion

This is a **very common confusion**. Here's a simple rule:

#### The Golden Rule

> **If your function RETURNS a value → use LOCAL variables.**
> **If your function is VOID (returns nothing) and you need to collect results → use a SHARED outer variable.**

#### Pattern 1: RETURN-based recursion → LOCAL variable ✅

```
function solve(i, j) {
    let count = 0;               // ← LOCAL to each call
    for (let dir of directions) {
        count += solve(nr, nc);  // ← collect via RETURN values
    }
    return count;                // ← each call RETURNS its answer
}
answer = solve(0, 0);           // ← final answer comes from return
```

**Why local?** Each call is asking: "how many paths from MY cell?" It computes its OWN answer from its children's return values. If you used a shared outer variable, every recursive call would ADD to the same counter, and by the time the recursion unwinds, the counter has been inflated by overlapping additions.

**Think of it like this:** Each person (recursive call) counts their own money (local variable), asks their children how much they have (recursive return), adds it up, and reports back. Everyone has their own wallet.

#### Pattern 2: VOID function + shared variable → OUTER variable ✅

```
let result = [];                 // ← SHARED outer variable
function solve(i, j, path) {
    if (reached destination) {
        result.push([...path]);  // ← STORE result in shared variable
        return;                  // ← returns NOTHING (void)
    }
    for (let dir of directions) {
        path.push(dir);
        solve(nr, nc, path);     // ← no return value used
        path.pop();
    }
}
solve(0, 0, []);
// result now has all paths
```

**Why shared?** The function doesn't return anything. It's just exploring and when it finds a valid answer, it dumps it into the shared bucket.

#### Quick Decision Table

| Question | Local Variable | Shared Outer Variable |
|----------|:-:|:-:|
| Does the function return a computed value? | ✅ | ❌ |
| Does the function return void/nothing? | ❌ | ✅ |
| Are you **counting** (return a number)? | ✅ | ❌ |
| Are you **collecting** (store all paths/results)? | ❌ | ✅ |
| Example: "How many paths?" | ✅ | ❌ |
| Example: "Print all paths" | ❌ | ✅ |

#### Common Mistake Example (What went wrong in our bug)

```javascript
// ❌ WRONG — shared outer variable with return-based recursion
let noOfPaths = 0;  // OUTER — shared across ALL recursive calls
function solve(i, j) {
    if (destination) return 1;
    for (let dir of dirs) {
        noOfPaths += solve(nr, nc);  // Every call ADDS to same counter
    }
    return noOfPaths;  // Returns the bloated shared counter
}
// Problem: solve(1,1) adds to noOfPaths, then solve(0,1) also adds to
// the SAME noOfPaths. The counter keeps growing and never resets!
```

```javascript
// ✅ CORRECT — local variable with return-based recursion
function solve(i, j) {
    if (destination) return 1;
    let noOfPaths = 0;  // LOCAL — fresh for each call
    for (let dir of dirs) {
        noOfPaths += solve(nr, nc);  // Adds to THIS call's counter only
    }
    return noOfPaths;  // Returns only THIS cell's count
}
```

#### One-liner to remember:
> **"Return = Local, Void = Shared"**

---

### Dry Run: Brute Force — Example 2 (m=3, n=2)

We call `solve(0, 0)` and trace every recursive call.

```
Grid reminder (3 rows × 2 columns):
  Col0  Col1
   ┌─────┬─────┐
R0 │(0,0)│(0,1)│
   ├─────┼─────┤
R1 │(1,0)│(1,1)│
   ├─────┼─────┤
R2 │(2,0)│(2,1)│   ← (2,1) is destination (m-1, n-1)
   └─────┴─────┘
```

**Full Recursion Tree:**

```
solve(0,0)
├── DOWN: solve(1,0)
│   ├── DOWN: solve(2,0)
│   │   ├── DOWN: solve(3,0) → i>=m (3>=3) → return 0
│   │   └── RIGHT: solve(2,1) → destination! → return 1
│   │   → solve(2,0) = 0 + 1 = 1
│   └── RIGHT: solve(1,1)
│       ├── DOWN: solve(2,1) → destination! → return 1
│       └── RIGHT: solve(1,2) → j>=n (2>=2) → return 0
│       → solve(1,1) = 1 + 0 = 1
│   → solve(1,0) = 1 + 1 = 2
└── RIGHT: solve(0,1)
    ├── DOWN: solve(1,1)
    │   ├── DOWN: solve(2,1) → destination! → return 1
    │   └── RIGHT: solve(1,2) → j>=n (2>=2) → return 0
    │   → solve(1,1) = 1 + 0 = 1
    └── RIGHT: solve(0,2) → j>=n (2>=2) → return 0
    → solve(0,1) = 1 + 0 = 1
→ solve(0,0) = 2 + 1 = 3 ✅
```

**Walkthrough of each call:**

| Call # | Function Call | What happens | Returns |
|--------|-------------|--------------|---------|
| 1 | `solve(0,0)` | Not destination, not out of bounds → recurse down & right | — |
| 2 | `solve(1,0)` | Not destination, not OOB → recurse down & right | — |
| 3 | `solve(2,0)` | Not destination, not OOB → recurse down & right | — |
| 4 | `solve(3,0)` | i=3 >= m=3 → **OUT OF BOUNDS** | **0** |
| 5 | `solve(2,1)` | i=2, j=1 → i==m-1 AND j==n-1 → **DESTINATION** | **1** |
| — | `solve(2,0)` returns | 0 + 1 = 1 | **1** |
| 6 | `solve(1,1)` | Not destination, not OOB → recurse down & right | — |
| 7 | `solve(2,1)` | **DESTINATION** | **1** |
| 8 | `solve(1,2)` | j=2 >= n=2 → **OUT OF BOUNDS** | **0** |
| — | `solve(1,1)` returns | 1 + 0 = 1 | **1** |
| — | `solve(1,0)` returns | 1 + 1 = 2 | **2** |
| 9 | `solve(0,1)` | Not destination, not OOB → recurse down & right | — |
| 10 | `solve(1,1)` | Not destination, not OOB → recurse | — |
| 11 | `solve(2,1)` | **DESTINATION** | **1** |
| 12 | `solve(1,2)` | **OUT OF BOUNDS** | **0** |
| — | `solve(1,1)` returns | 1 + 0 = 1 | **1** |
| 13 | `solve(0,2)` | j=2 >= n=2 → **OUT OF BOUNDS** | **0** |
| — | `solve(0,1)` returns | 1 + 0 = 1 | **1** |
| — | `solve(0,0)` returns | 2 + 1 = **3** | **3 ✅** |

> **Notice:** `solve(1,1)` was called TWICE (call #6 and #10) — same result both times! This **overlapping subproblem** is why we need memoization.

---

### Dry Run: Brute Force — Example 1 (m=3, n=7)

For m=3, n=7, the recursion tree is very large (28 paths!). Let me show the key structure:

```
solve(0,0) = solve(1,0) + solve(0,1)

The tree grows exponentially. Key observations:
- Total moves needed: (3-1) + (7-1) = 2 + 6 = 8 moves (2 downs, 6 rights)
- Many subproblems repeat: solve(1,3) gets called multiple times from different paths
- Final answer: 28

Here's a simplified trace showing just the final computation at each cell:

  Col0  Col1  Col2  Col3  Col4  Col5  Col6
   ┌─────┬─────┬─────┬─────┬─────┬─────┬─────┐
R0 │  1  │  1  │  1  │  1  │  1  │  1  │  1  │
   ├─────┼─────┼─────┼─────┼─────┼─────┼─────┤
R1 │  1  │  2  │  3  │  4  │  5  │  6  │  7  │
   ├─────┼─────┼─────┼─────┼─────┼─────┼─────┤
R2 │  1  │  3  │  6  │ 10  │ 15  │ 21  │ 28  │
   └─────┴─────┴─────┴─────┴─────┴─────┴─────┘

Answer = 28 ✅
```

Each cell = cell above + cell to the left. The brute force recursion computes this same thing, but with MANY repeated calls.

---

## Approach 2: Top-Down DP (Memoization) — Optimized Recursion

### Why Memoize?

In the brute force dry run above, we saw `solve(1,1)` was called **twice** with the exact same result. For larger grids, the same subproblem gets solved **hundreds or thousands of times**. Memoization stores the result the first time so we just look it up later.

### Algorithm

1. Same recursion as brute force.
2. **Before computing**, check if we've already solved this `(i, j)` → if yes, return stored result.
3. **After computing**, store the result in a `memo` table (2D array or hashmap).

### Code (JavaScript)

```javascript
// Function to count unique paths using Top-Down DP (Memoization)
// Parameters: m = number of rows, n = number of columns
var uniquePaths = function(m, n) {

    // Create a 2D memo table initialized with -1
    // memo[i][j] will store the number of paths from (i,j) to (m-1,n-1)
    // -1 means "not yet computed"
    let memo = Array.from({ length: m }, () => Array(n).fill(-1));

    // Helper function: counts paths from (i,j) to destination, with memoization
    function solve(i, j) {

        // BASE CASE 1: Reached destination → 1 valid path found
        if (i === m - 1 && j === n - 1) return 1;

        // BASE CASE 2: Out of bounds → not a valid path
        if (i >= m || j >= n) return 0;

        // MEMO CHECK: If we've already computed paths from (i,j), return stored result
        // This avoids redundant computation — the KEY optimization over brute force
        if (memo[i][j] !== -1) return memo[i][j];

        // RECURSIVE CASE: Try both moves and sum the paths
        let down = solve(i + 1, j);    // Move down: row increases by 1
        let right = solve(i, j + 1);   // Move right: column increases by 1

        // STORE the result in memo table before returning
        // Next time solve(i,j) is called, we skip the recursion and return this directly
        memo[i][j] = down + right;

        return memo[i][j];
    }

    // Start recursion from top-left corner
    return solve(0, 0);
};
```

### Line-by-Line Explanation

| Line | Code | Explanation |
|------|------|-------------|
| 1 | `let memo = Array.from(...)` | Create m×n 2D array filled with -1. Each cell will cache the path count from that position. |
| 2 | `function solve(i, j)` | Recursive helper. `i` = row, `j` = column of current cell. |
| 3 | `if (i === m-1 && j === n-1) return 1` | Reached bottom-right corner → found 1 valid path. |
| 4 | `if (i >= m \|\| j >= n) return 0` | Gone outside grid → invalid path, return 0. |
| 5 | `if (memo[i][j] !== -1) return memo[i][j]` | **Memo check**: if already computed, return cached result — avoids recomputation! |
| 6 | `let down = solve(i+1, j)` | Recursively count paths by moving DOWN. |
| 7 | `let right = solve(i, j+1)` | Recursively count paths by moving RIGHT. |
| 8 | `memo[i][j] = down + right` | **Store** the computed result so future calls to solve(i,j) are O(1). |
| 9 | `return memo[i][j]` | Return the stored result. |
| 10 | `return solve(0, 0)` | Kick off recursion from (0,0). |

### Time & Space Complexity (Top-Down)

**Time: O(m × n)**

Let's understand how we arrive at this:

1. **Without memoization (brute force):** At each cell, we branch into 2 calls (down & right). The path length is `(m-1) + (n-1)` moves. So worst case = **O(2^(m+n))** calls — exponential!

2. **With memoization:** Before computing `solve(i, j)`, we check `if (memo[i][j] !== -1)`. If already computed, we return immediately in **O(1)** — no recursion.

3. **How many unique `(i, j)` pairs exist?** `i` ranges from `0` to `m-1` (m values), `j` ranges from `0` to `n-1` (n values). So there are **m × n** unique cells.

4. **Each unique cell is computed only ONCE.** The first time `solve(i, j)` is called, it does real work (loops through 2 directions, makes 2 recursive calls). Every subsequent call to `solve(i, j)` hits the memo and returns in O(1).

5. **Work per cell:** Inside each cell's computation, we loop through 2 directions and make 2 recursive calls → O(1) work per cell (ignoring the recursive calls, which are counted separately).

6. **Total work = number of unique cells × work per cell = m × n × O(1) = O(m × n)**

```
Example: m=3, n=7
- Unique cells = 3 × 7 = 21
- Brute force would make 2^8 = 256 calls
- Memoization makes ~21 real computations + some O(1) memo hits
- Massive improvement!
```

**Space: O(m × n)**

The space comes from two sources:

1. **Memo table:** We create a 2D array of size `m × n` to store results → **O(m × n)**

2. **Recursion stack:** The deepest the recursion can go is the longest path from `(0,0)` to `(m-1, n-1)`, which is `(m-1) + (n-1)` moves = **O(m + n)** stack frames.

3. **Total space = O(m × n) + O(m + n) = O(m × n)** (since m×n dominates m+n)

```
Example: m=3, n=7
- Memo table = 3 × 7 = 21 cells of storage
- Max recursion depth = (3-1) + (7-1) = 8 stack frames
- Total ≈ 21 + 8 → O(m × n) dominates
```

---

### Dry Run: Top-Down (Memoization) — Example 2 (m=3, n=2)

```
Initial memo table (3×2), all -1:
     Col0  Col1
R0 [  -1,   -1 ]
R1 [  -1,   -1 ]
R2 [  -1,   -1 ]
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
  │     │     │     i=3 >= m=3 → OUT OF BOUNDS → return 0
  │     │     │
  │     │     └── Call solve(2,1):  [RIGHT from (2,0)]
  │     │           i=2==m-1 AND j=1==n-1 → DESTINATION → return 1
  │     │
  │     │     memo[2][0] = 0 + 1 = 1
  │     │     ┌─────────────────────────┐
  │     │     │ Memo updated:           │
  │     │     │   Col0  Col1            │
  │     │     │ [ -1,   -1 ]            │
  │     │     │ [ -1,   -1 ]            │
  │     │     │ [  1,   -1 ]  ← STORED  │
  │     │     └─────────────────────────┘
  │     │     return 1
  │     │
  │     └── Call solve(1,1):  [RIGHT from (1,0)]
  │           Not destination, not OOB, memo[1][1]=-1 → compute
  │           │
  │           ├── Call solve(2,1):  [DOWN from (1,1)]
  │           │     DESTINATION → return 1
  │           │
  │           └── Call solve(1,2):  [RIGHT from (1,1)]
  │                 j=2 >= n=2 → OUT OF BOUNDS → return 0
  │
  │           memo[1][1] = 1 + 0 = 1
  │           ┌─────────────────────────┐
  │           │ Memo updated:           │
  │           │   Col0  Col1            │
  │           │ [ -1,   -1 ]            │
  │           │ [ -1,    1 ]  ← STORED  │
  │           │ [  1,   -1 ]            │
  │           └─────────────────────────┘
  │           return 1
  │
  │     memo[1][0] = 1 + 1 = 2
  │     ┌─────────────────────────┐
  │     │ Memo updated:           │
  │     │   Col0  Col1            │
  │     │ [ -1,   -1 ]            │
  │     │ [  2,    1 ]  ← STORED  │
  │     │ [  1,   -1 ]            │
  │     └─────────────────────────┘
  │     return 2
  │
  └── Call solve(0,1):  [RIGHT from (0,0)]
        Not destination, not OOB, memo[0][1]=-1 → compute
        │
        ├── Call solve(1,1):  [DOWN from (0,1)]
        │     memo[1][1] = 1 → ALREADY COMPUTED! ⚡ Return 1 immediately
        │     (No recursion needed — this is the memoization saving us!)
        │
        └── Call solve(0,2):  [RIGHT from (0,1)]
              j=2 >= n=2 → OUT OF BOUNDS → return 0

        memo[0][1] = 1 + 0 = 1
        ┌─────────────────────────┐
        │ Memo updated:           │
        │   Col0  Col1            │
        │ [  -1,    1 ]  ← STORED │
        │ [   2,    1 ]           │
        │ [   1,   -1 ]           │
        └─────────────────────────┘
        return 1

  memo[0][0] = 2 + 1 = 3
  ┌─────────────────────────────┐
  │ Final memo table:           │
  │   Col0  Col1                │
  │ [   3,    1 ]               │
  │ [   2,    1 ]               │
  │ [   1,   -1 ]               │
  │                             │
  │ Note: memo[2][1] is never   │
  │ stored because it's the     │
  │ destination (base case)     │
  └─────────────────────────────┘
  return 3 ✅
```

**Summary table of all calls:**

| Call # | Function | Memo Hit? | Action | Returns | Memo Update |
|--------|----------|-----------|--------|---------|-------------|
| 1 | `solve(0,0)` | No (-1) | Recurse | 3 | memo[0][0]=3 |
| 2 | `solve(1,0)` | No (-1) | Recurse | 2 | memo[1][0]=2 |
| 3 | `solve(2,0)` | No (-1) | Recurse | 1 | memo[2][0]=1 |
| 4 | `solve(3,0)` | — | OOB | 0 | — |
| 5 | `solve(2,1)` | — | Destination | 1 | — |
| 6 | `solve(1,1)` | No (-1) | Recurse | 1 | memo[1][1]=1 |
| 7 | `solve(2,1)` | — | Destination | 1 | — |
| 8 | `solve(1,2)` | — | OOB | 0 | — |
| 9 | `solve(0,1)` | No (-1) | Recurse | 1 | memo[0][1]=1 |
| 10 | `solve(1,1)` | **YES ⚡** | Return cached | 1 | — |
| 11 | `solve(0,2)` | — | OOB | 0 | — |

> **Key observation:** Call #10 — `solve(1,1)` was a **memo hit**! Without memoization (brute force), this would have triggered 2 more recursive calls. For larger grids, this saves ENORMOUS computation.

---

### Dry Run: Top-Down (Memoization) — Example 1 (m=3, n=7)

```
Initial memo: 3×7 grid, all -1

The recursion starts at solve(0,0) and goes deep-left-first (DOWN first).
```

**Phase 1: The deep recursion fills the leftmost/bottom cells first**

```
solve(0,0) → solve(1,0) → solve(2,0) → solve(3,0) returns 0
                                        → solve(2,1) → solve(3,1) returns 0
                                                      → solve(2,2) → solve(3,2) returns 0
                                                                    → solve(2,3) → ... continues →
                                                                    → solve(2,4) → ...
                                                                    → solve(2,5) → ...
                                                                    → solve(2,6) → solve(3,6)=0
                                                                                  → solve(2,7)=0
                                                                                  memo[2][6]=0+0? No!
```

Let me trace this more carefully. The destination is `(2,6)`.

```
The recursion fills cells in this order (depth-first, DOWN before RIGHT):

Step 1: solve(0,0) → solve(1,0) → solve(2,0)
  solve(2,0):
    DOWN → solve(3,0) = 0  (OOB)
    RIGHT → solve(2,1):
      DOWN → solve(3,1) = 0  (OOB)
      RIGHT → solve(2,2):
        DOWN → solve(3,2) = 0
        RIGHT → solve(2,3):
          DOWN → solve(3,3) = 0
          RIGHT → solve(2,4):
            DOWN → solve(3,4) = 0
            RIGHT → solve(2,5):
              DOWN → solve(3,5) = 0
              RIGHT → solve(2,6) = 1 (DESTINATION!)
              memo[2][5] = 0+1 = 1
            memo[2][4] = 0+1 = 1
          memo[2][3] = 0+1 = 1
        memo[2][2] = 0+1 = 1
      memo[2][1] = 0+1 = 1
    memo[2][0] = 0+1 = 1

Memo after Step 1 (last row filled):
     Col0  Col1  Col2  Col3  Col4  Col5  Col6
R0 [  -1,   -1,   -1,   -1,   -1,   -1,   -1 ]
R1 [  -1,   -1,   -1,   -1,   -1,   -1,   -1 ]
R2 [   1,    1,    1,    1,    1,    1,   -1 ]
     (Note: (2,6) is destination, handled by base case, never stored)

Step 2: Back in solve(1,0):
  DOWN = solve(2,0) = 1 (already returned above)
  RIGHT → solve(1,1):
    DOWN → solve(2,1) = 1 (MEMO HIT! ⚡)
    RIGHT → solve(1,2):
      DOWN → solve(2,2) = 1 (MEMO HIT! ⚡)
      RIGHT → solve(1,3):
        DOWN → solve(2,3) = 1 (MEMO HIT! ⚡)
        RIGHT → solve(1,4):
          DOWN → solve(2,4) = 1 (MEMO HIT! ⚡)
          RIGHT → solve(1,5):
            DOWN → solve(2,5) = 1 (MEMO HIT! ⚡)
            RIGHT → solve(1,6):
              DOWN → solve(2,6) = 1 (DESTINATION base case)
              RIGHT → solve(1,7) = 0 (OOB)
              memo[1][6] = 1+0 = 1
            memo[1][5] = 1+1 = 2
          memo[1][4] = 1+2 = 3
        memo[1][3] = 1+3 = 4
      memo[1][2] = 1+4 = 5
    memo[1][1] = 1+5 = 6
  memo[1][0] = 1+6 = 7

Memo after Step 2 (row 1 filled):
     Col0  Col1  Col2  Col3  Col4  Col5  Col6
R0 [  -1,   -1,   -1,   -1,   -1,   -1,   -1 ]
R1 [   7,    6,    5,    4,    3,    2,    1 ]
R2 [   1,    1,    1,    1,    1,    1,   -1 ]

Step 3: Back in solve(0,0):
  DOWN = solve(1,0) = 7 (returned above)
  RIGHT → solve(0,1):
    DOWN → solve(1,1) = 6 (MEMO HIT! ⚡)
    RIGHT → solve(0,2):
      DOWN → solve(1,2) = 5 (MEMO HIT! ⚡)
      RIGHT → solve(0,3):
        DOWN → solve(1,3) = 4 (MEMO HIT! ⚡)
        RIGHT → solve(0,4):
          DOWN → solve(1,4) = 3 (MEMO HIT! ⚡)
          RIGHT → solve(0,5):
            DOWN → solve(1,5) = 2 (MEMO HIT! ⚡)
            RIGHT → solve(0,6):
              DOWN → solve(1,6) = 1 (MEMO HIT! ⚡)
              RIGHT → solve(0,7) = 0 (OOB)
              memo[0][6] = 1+0 = 1
            memo[0][5] = 2+1 = 3
          memo[0][4] = 3+3 = 6
        memo[0][3] = 4+6 = 10
      memo[0][2] = 5+10 = 15
    memo[0][1] = 6+15 = 21
  memo[0][0] = 7+21 = 28

Final memo table:
     Col0  Col1  Col2  Col3  Col4  Col5  Col6
R0 [  28,   21,   15,   10,    6,    3,    1 ]
R1 [   7,    6,    5,    4,    3,    2,    1 ]
R2 [   1,    1,    1,    1,    1,    1,   -1 ]

Answer = 28 ✅
```

> **Efficiency:** Without memoization, we'd make 2^8 = 256 calls. With memoization, we made only ~3×7 = 21 unique computations, and ~12 memo hits. Massive savings!

---

## Approach 3: Bottom-Up DP (Tabulation)

### Algorithm

Instead of recursion (top-down), we fill a 2D table iteratively from the base cases up.

1. Create a `dp[m][n]` table.
2. Fill base cases: `dp[0][j] = 1` for all j, `dp[i][0] = 1` for all i.
3. For each remaining cell: `dp[i][j] = dp[i-1][j] + dp[i][j-1]`.
4. Answer is `dp[m-1][n-1]`.

### Code (JavaScript)

```javascript
// Function to count unique paths using Bottom-Up DP (Tabulation)
// Parameters: m = number of rows, n = number of columns
var uniquePaths = function(m, n) {

    // Create a 2D DP table of size m × n, initialized to 0
    // dp[i][j] = number of unique paths from (0,0) to (i,j)
    let dp = Array.from({ length: m }, () => Array(n).fill(0));

    // BASE CASE: Fill first row — only 1 way to reach any cell in row 0
    // (keep moving right from start)
    for (let j = 0; j < n; j++) {
        dp[0][j] = 1;
    }

    // BASE CASE: Fill first column — only 1 way to reach any cell in col 0
    // (keep moving down from start)
    for (let i = 0; i < m; i++) {
        dp[i][0] = 1;
    }

    // FILL REMAINING CELLS: For each cell (i,j), the paths to reach it
    // = paths to reach the cell above (i-1,j) + paths to reach the cell left (i,j-1)
    // because you can only arrive from above (moved down) or from left (moved right)
    for (let i = 1; i < m; i++) {
        for (let j = 1; j < n; j++) {
            dp[i][j] = dp[i - 1][j] + dp[i][j - 1];
        }
    }

    // The answer is the number of paths to reach the bottom-right corner
    return dp[m - 1][n - 1];
};
```

### Line-by-Line Explanation

| Line | Code | Explanation |
|------|------|-------------|
| 1 | `let dp = Array.from(...)` | Create m×n table filled with 0. `dp[i][j]` = paths from (0,0) to (i,j). |
| 2 | `for (let j = 0; j < n; j++) dp[0][j] = 1` | First row: only one way to reach each cell (go right repeatedly). |
| 3 | `for (let i = 0; i < m; i++) dp[i][0] = 1` | First column: only one way to reach each cell (go down repeatedly). |
| 4 | `for (let i = 1; i < m; i++)` | Iterate rows starting from 1 (row 0 already filled). |
| 5 | `for (let j = 1; j < n; j++)` | Iterate columns starting from 1 (col 0 already filled). |
| 6 | `dp[i][j] = dp[i-1][j] + dp[i][j-1]` | **Core DP formula:** paths to (i,j) = paths from above + paths from left. |
| 7 | `return dp[m-1][n-1]` | Return paths to destination (bottom-right corner). |

### Time & Space Complexity (Bottom-Up)
- **Time:** O(m × n) — Fill each cell once
- **Space:** O(m × n) — The DP table

---

### Dry Run: Bottom-Up — Example 2 (m=3, n=2)

```
Step 1: Create dp table (3×2), all zeros:
     Col0  Col1
R0 [   0,    0 ]
R1 [   0,    0 ]
R2 [   0,    0 ]

Step 2: Fill first row (dp[0][j] = 1):
  j=0: dp[0][0] = 1
  j=1: dp[0][1] = 1
     Col0  Col1
R0 [   1,    1 ]
R1 [   0,    0 ]
R2 [   0,    0 ]

Step 3: Fill first column (dp[i][0] = 1):
  i=0: dp[0][0] = 1 (already set)
  i=1: dp[1][0] = 1
  i=2: dp[2][0] = 1
     Col0  Col1
R0 [   1,    1 ]
R1 [   1,    0 ]
R2 [   1,    0 ]

Step 4: Fill remaining cells (i=1..2, j=1):
  i=1, j=1: dp[1][1] = dp[0][1] + dp[1][0] = 1 + 1 = 2
     Col0  Col1
R0 [   1,    1 ]
R1 [   1,    2 ]
R2 [   1,    0 ]

  i=2, j=1: dp[2][1] = dp[1][1] + dp[2][0] = 2 + 1 = 3
     Col0  Col1
R0 [   1,    1 ]
R1 [   1,    2 ]
R2 [   1,    3 ]  ← Answer!

Step 5: Return dp[2][1] = 3 ✅
```

---

### Dry Run: Bottom-Up — Example 1 (m=3, n=7)

```
Step 1: Create dp table (3×7), all zeros.

Step 2: Fill first row (dp[0][j] = 1):
     Col0  Col1  Col2  Col3  Col4  Col5  Col6
R0 [   1,    1,    1,    1,    1,    1,    1 ]
R1 [   0,    0,    0,    0,    0,    0,    0 ]
R2 [   0,    0,    0,    0,    0,    0,    0 ]

Step 3: Fill first column (dp[i][0] = 1):
     Col0  Col1  Col2  Col3  Col4  Col5  Col6
R0 [   1,    1,    1,    1,    1,    1,    1 ]
R1 [   1,    0,    0,    0,    0,    0,    0 ]
R2 [   1,    0,    0,    0,    0,    0,    0 ]

Step 4: Fill remaining cells row by row:

--- Row 1 (i=1) ---
  j=1: dp[1][1] = dp[0][1] + dp[1][0] = 1 + 1 = 2
  j=2: dp[1][2] = dp[0][2] + dp[1][1] = 1 + 2 = 3
  j=3: dp[1][3] = dp[0][3] + dp[1][2] = 1 + 3 = 4
  j=4: dp[1][4] = dp[0][4] + dp[1][3] = 1 + 4 = 5
  j=5: dp[1][5] = dp[0][5] + dp[1][4] = 1 + 5 = 6
  j=6: dp[1][6] = dp[0][6] + dp[1][5] = 1 + 6 = 7

     Col0  Col1  Col2  Col3  Col4  Col5  Col6
R0 [   1,    1,    1,    1,    1,    1,    1 ]
R1 [   1,    2,    3,    4,    5,    6,    7 ]
R2 [   1,    0,    0,    0,    0,    0,    0 ]

--- Row 2 (i=2) ---
  j=1: dp[2][1] = dp[1][1] + dp[2][0] = 2 + 1 = 3
  j=2: dp[2][2] = dp[1][2] + dp[2][1] = 3 + 3 = 6
  j=3: dp[2][3] = dp[1][3] + dp[2][2] = 4 + 6 = 10
  j=4: dp[2][4] = dp[1][4] + dp[2][3] = 5 + 10 = 15
  j=5: dp[2][5] = dp[1][5] + dp[2][4] = 6 + 15 = 21
  j=6: dp[2][6] = dp[1][6] + dp[2][5] = 7 + 21 = 28

     Col0  Col1  Col2  Col3  Col4  Col5  Col6
R0 [   1,    1,    1,    1,    1,    1,    1 ]
R1 [   1,    2,    3,    4,    5,    6,    7 ]
R2 [   1,    3,    6,   10,   15,   21,   28 ]  ← Answer!

Step 5: Return dp[2][6] = 28 ✅
```

---

## Approach 4: Space-Optimized Bottom-Up DP

### Key Insight

When filling `dp[i][j]`, we only need:
- `dp[i-1][j]` → the value from the **previous row** at the same column
- `dp[i][j-1]` → the value from the **current row** at the previous column

So we don't need to store the entire 2D table — just **one row** is enough!

### Code (JavaScript)

```javascript
// Function to count unique paths with O(n) space optimization
// Parameters: m = number of rows, n = number of columns
var uniquePaths = function(m, n) {

    // Use a single 1D array representing the "current row" of the DP table
    // Initialize with all 1s (this represents the first row — base case)
    let prev = Array(n).fill(1);

    // Process each row starting from row 1
    // After each iteration, prev[] will hold the dp values for that row
    for (let i = 1; i < m; i++) {

        // For each column starting from 1 (column 0 stays 1 — base case)
        for (let j = 1; j < n; j++) {

            // prev[j] currently holds dp[i-1][j] (value from row above)
            // prev[j-1] already holds dp[i][j-1] (value from left, already updated this row)
            // So: prev[j] = dp[i-1][j] + dp[i][j-1] = prev[j] + prev[j-1]
            prev[j] = prev[j] + prev[j - 1];
        }
    }

    // The last element holds dp[m-1][n-1] — our answer
    return prev[n - 1];
};
```

### Line-by-Line Explanation

| Line | Code | Explanation |
|------|------|-------------|
| 1 | `let prev = Array(n).fill(1)` | 1D array of size n, all 1s. Represents row 0 (base case: 1 way to reach each cell in first row). |
| 2 | `for (let i = 1; i < m; i++)` | Process each row from 1 to m-1. |
| 3 | `for (let j = 1; j < n; j++)` | Process each column from 1 to n-1 (column 0 stays 1). |
| 4 | `prev[j] = prev[j] + prev[j-1]` | **Key trick:** `prev[j]` (before update) = value from row above. `prev[j-1]` (already updated) = value from left in current row. Add them to get current cell's value. |
| 5 | `return prev[n-1]` | Last element = paths to bottom-right corner. |

### Time & Space Complexity (Space-Optimized)
- **Time:** O(m × n)
- **Space:** O(n) — Just one array! 🎉

---

### Dry Run: Space-Optimized — Example 2 (m=3, n=2)

```
Step 1: Initialize prev = [1, 1]  (represents row 0)

Step 2: i=1 (processing row 1):
  j=1: prev[1] = prev[1] + prev[0] = 1 + 1 = 2
  prev = [1, 2]  (now represents row 1)

Step 3: i=2 (processing row 2):
  j=1: prev[1] = prev[1] + prev[0] = 2 + 1 = 3
  prev = [1, 3]  (now represents row 2)

Return prev[1] = 3 ✅
```

### Dry Run: Space-Optimized — Example 1 (m=3, n=7)

```
Step 1: Initialize prev = [1, 1, 1, 1, 1, 1, 1]  (row 0)

Step 2: i=1 (processing row 1):
  j=1: prev[1] = 1 + 1 = 2    → prev = [1, 2, 1, 1, 1, 1, 1]
  j=2: prev[2] = 1 + 2 = 3    → prev = [1, 2, 3, 1, 1, 1, 1]
  j=3: prev[3] = 1 + 3 = 4    → prev = [1, 2, 3, 4, 1, 1, 1]
  j=4: prev[4] = 1 + 4 = 5    → prev = [1, 2, 3, 4, 5, 1, 1]
  j=5: prev[5] = 1 + 5 = 6    → prev = [1, 2, 3, 4, 5, 6, 1]
  j=6: prev[6] = 1 + 6 = 7    → prev = [1, 2, 3, 4, 5, 6, 7]

Step 3: i=2 (processing row 2):
  j=1: prev[1] = 2 + 1 = 3    → prev = [1, 3, 3, 4, 5, 6, 7]
  j=2: prev[2] = 3 + 3 = 6    → prev = [1, 3, 6, 4, 5, 6, 7]
  j=3: prev[3] = 4 + 6 = 10   → prev = [1, 3, 6, 10, 5, 6, 7]
  j=4: prev[4] = 5 + 10 = 15  → prev = [1, 3, 6, 10, 15, 6, 7]
  j=5: prev[5] = 6 + 15 = 21  → prev = [1, 3, 6, 10, 15, 21, 7]
  j=6: prev[6] = 7 + 21 = 28  → prev = [1, 3, 6, 10, 15, 21, 28]

Return prev[6] = 28 ✅
```

---

## Summary of All Approaches

| Approach | Time | Space | Key Idea |
|----------|------|-------|----------|
| Brute Force (Recursion) | O(2^(m+n)) | O(m+n) | Try all paths, many recomputations |
| Top-Down DP (Memoization) | O(m×n) | O(m×n) | Cache results to avoid recomputation |
| Bottom-Up DP (Tabulation) | O(m×n) | O(m×n) | Fill table iteratively from base cases |
| Space-Optimized DP | O(m×n) | O(n) | Only keep previous row |

### Which to Use?
- **Interviews:** Start with brute force to show understanding, then optimize to top-down or bottom-up.
- **Production:** Space-optimized solution is ideal.
- **Learning:** Top-down is the easiest jump from brute force — just add a memo table!
