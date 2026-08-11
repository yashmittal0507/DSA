# LeetCode 1020: [Number of Enclaves](https://leetcode.com/problems/number-of-enclaves/description/)

## Problem Statement

You are given an `m x n` binary matrix `grid`, where:
- `0` represents a **sea** cell
- `1` represents a **land** cell

A **move** consists of walking from one land cell to a **4-directionally adjacent** land cell (up, down, left, right).

**Return the number of land cells in `grid` for which we CANNOT walk off the boundary of the grid in any number of moves.**

In simple words: Count all land cells (`1`s) that are **completely surrounded by water** and have **no path of land cells leading to any edge of the grid**.

### Constraints
- `m == grid.length`
- `n == grid[i].length`
- `1 <= m, n <= 500`
- `grid[i][j]` is either `0` or `1`

---

## Understanding the Problem with an Example

### Example 1

```
grid = [[0,0,0,0],
        [1,0,1,0],
        [0,1,1,0],
        [0,0,0,0]]
```

Let's visualize the grid (L = Land, ~ = Sea):

```
     col0  col1  col2  col3
row0:  ~     ~     ~     ~
row1:  L     ~     L     ~
row2:  ~     L     L     ~
row3:  ~     ~     ~     ~
```

Now let's check each land cell:

- **(1,0)** → This land is at column 0, which IS the **left boundary**. So it CAN walk off the grid. **NOT an enclave.**
- **(1,2)** → This land is in the middle. Can it reach any boundary through land? Its land neighbors are (2,2) and (2,1). None of them are on the boundary. **It's an ENCLAVE.**
- **(2,1)** → Land neighbors: (2,2) and (1,2) — again no path to boundary. **ENCLAVE.**
- **(2,2)** → Land neighbors: (1,2) and (2,1) — no path to boundary. **ENCLAVE.**

**Answer: 3** (three enclave cells)

### Example 2

```
grid = [[0,1,1,0],
        [0,0,1,0],
        [0,0,1,0],
        [0,0,0,0]]
```

```
     col0  col1  col2  col3
row0:  ~     L     L     ~
row1:  ~     ~     L     ~
row2:  ~     ~     L     ~
row3:  ~     ~     ~     ~
```

- **(0,1)** → Row 0 is the **top boundary**. CAN walk off. Not an enclave.
- **(0,2)** → Row 0 is the **top boundary**. CAN walk off. Not an enclave.
- **(1,2)** → Connected to (0,2) which is on boundary → CAN reach boundary. Not an enclave.
- **(2,2)** → Connected to (1,2) → (0,2) boundary → CAN reach boundary. Not an enclave.

**Answer: 0** (all land cells can reach boundary)

---

## Building the Intuition (using Example 1)

Let's think step by step about how to solve this:

```
     col0  col1  col2  col3
row0:  ~     ~     ~     ~
row1:  L     ~     L     ~
row2:  ~     L     L     ~
row3:  ~     ~     ~     ~
```

### Observation 1: What makes a land cell "safe" (not an enclave)?

A land cell is **NOT** an enclave if:
- It is **on the boundary** itself (row 0, last row, col 0, or last col), OR
- It is **connected** (through a chain of land cells) to a boundary land cell.

### Observation 2: What makes a land cell an "enclave"?

A land cell IS an enclave if:
- It is **NOT on the boundary** AND
- It has **NO path** of land cells leading to any boundary land cell.

### Observation 3: Two ways to think about this

**Way 1 (Check FROM each cell — Brute Force):**
For EVERY land cell, ask: "Can I reach the boundary?" Do a DFS/BFS from that cell. If it can't reach boundary → it's an enclave. Problem: We check the same connected component again and again.

**Way 2 (Check FROM boundary — Optimized):**
Start from all **boundary** land cells. Do DFS/BFS to mark every land cell reachable from the boundary. After marking, any land cell that is STILL unmarked must be an enclave. This visits each cell at most once.

### Tracing Example 1 with Way 2 (Optimized):

```
Step 1: Find boundary land cells
   - Scan all edges of the grid
   - Found: (1,0) is land on left boundary
   - No other boundary land cells

Step 2: DFS from (1,0)
   - Visit (1,0), mark as sea (0). Check neighbors:
     - (0,0) = sea → skip
     - (2,0) = sea → skip
     - (1,1) = sea → skip
   - DFS ends. Only (1,0) was reachable from boundary.

Step 3: Count remaining land cells
   Grid is now:
     col0  col1  col2  col3
   [  0     0     0     0  ]
   [  0     0     1     0  ]     ← (1,2) still land
   [  0     1     1     0  ]     ← (2,1) and (2,2) still land
   [  0     0     0     0  ]

   Count of 1s = 3
```

**Answer: 3** ✅

This matches our expected output and shows exactly why the optimized approach works!

---

## Brute Force — Recursive DFS from Boundary (with fresh visited per boundary cell)

### How is this similar to the Optimized Solution?

Both brute force and optimized follow the **exact same 2-step plan**:

1. **DFS from every boundary land cell** to find all land reachable from the boundary.
2. **Count remaining land cells** that were NOT reached — those are enclaves.

**The only difference**: The optimized solution marks visited cells by **modifying the grid in-place** (`grid[r][c] = 0`), so all DFS calls share one state and never revisit a cell. The brute force creates a **fresh `visited` array for each boundary land cell's DFS**, so if two boundary cells belong to the same connected component, the entire component is traversed **twice** — redundant work.

### Algorithm

1. Create a `reachable` 2D array (all `false`). This tracks which cells can reach the boundary.
2. For every **boundary** land cell `(i, j)`:
   - Create a **fresh `visited` array** (all `false`).
   - Run a DFS from `(i, j)`. During DFS, mark cells in both `visited` (to avoid loops within this DFS) and `reachable` (to track globally reachable cells).
3. After all boundary DFS calls, scan the grid. Count land cells (`1`) where `reachable[i][j]` is still `false`.
4. Return the count.

### Brute Force Code (Recursive DFS)

```js
var numEnclaves = function (grid) {
    let rows = grid.length;
    let cols = grid[0].length;
    let reachable = Array.from({ length: rows }, () => Array(cols).fill(false));

    const dfs = (r, c, visited) => {
        if (r < 0 || r >= rows || c < 0 || c >= cols) return;
        if (grid[r][c] === 0 || visited[r][c]) return;

        visited[r][c] = true;
        reachable[r][c] = true;

        dfs(r - 1, c, visited);
        dfs(r + 1, c, visited);
        dfs(r, c - 1, visited);
        dfs(r, c + 1, visited);
    };

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if ((i === 0 || i === rows - 1 || j === 0 || j === cols - 1) && grid[i][j] === 1) {
                let visited = Array.from({ length: rows }, () => Array(cols).fill(false));
                dfs(i, j, visited);
            }
        }
    }

    let count = 0;
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if (grid[i][j] === 1 && !reachable[i][j]) count++;
        }
    }

    return count;
};
```

### Line-by-Line Explanation

```js
var numEnclaves = function (grid) {
```
- Declares the main function that takes a 2D binary `grid`.

---

```js
    let rows = grid.length;
    let cols = grid[0].length;
    let reachable = Array.from({ length: rows }, () => Array(cols).fill(false));
```
- `rows` and `cols` store the grid dimensions. `reachable` is a 2D boolean array — `reachable[r][c] = true` means cell `(r,c)` can reach the boundary. Starts all `false`.

---

```js
    const dfs = (r, c, visited) => {
```
- Defines a recursive DFS. `r, c` is the current cell. `visited` is a 2D boolean array passed in to avoid revisiting cells **within this specific DFS call**.

---

```js
        if (r < 0 || r >= rows || c < 0 || c >= cols) return;
```
- **Bounds check**: If we step outside the grid, stop.

---

```js
        if (grid[r][c] === 0 || visited[r][c]) return;
```
- If the cell is **sea** (`0`) or **already visited in this DFS call**, stop.

---

```js
        visited[r][c] = true;
        reachable[r][c] = true;
```
- Mark the cell as visited (for this DFS) and as reachable (globally). `visited` prevents loops within one DFS. `reachable` remembers the result across all DFS calls.

---

```js
        dfs(r - 1, c, visited);
        dfs(r + 1, c, visited);
        dfs(r, c - 1, visited);
        dfs(r, c + 1, visited);
```
- Recursively explore all 4 neighbors (up, down, left, right) — **same as the optimized DFS**.

---

```js
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if ((i === 0 || i === rows - 1 || j === 0 || j === cols - 1) && grid[i][j] === 1) {
                let visited = Array.from({ length: rows }, () => Array(cols).fill(false));
                dfs(i, j, visited);
            }
        }
    }
```
- **Same boundary scan as optimized**: Loop through every cell, only start DFS from boundary land cells. **Key difference**: A **fresh `visited` array** is created for EACH boundary cell. So if two boundary cells are in the same component, that component is traversed twice — redundant work!

---

```js
    let count = 0;
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if (grid[i][j] === 1 && !reachable[i][j]) count++;
        }
    }
```
- **Same counting step as optimized**: Scan the grid. Any land cell (`1`) that is NOT reachable from boundary is an enclave.

---

```js
    return count;
```
- Return the total enclave count.

---

### Side-by-Side: Brute Force vs Optimized

```
BRUTE FORCE:                              OPTIMIZED:
─────────────────────────                 ─────────────────────────
1. Scan boundary land cells               1. Scan boundary land cells
2. For EACH: create FRESH visited,        2. For EACH: DFS modifies grid
   DFS marks reachable[][]                   in-place (grid[r][c] = 0)
   → same component traversed               → each cell visited ONCE
     MULTIPLE times!                           across ALL DFS calls
3. Count land where !reachable            3. Count remaining 1s
```

---

### Brute Force Dry Run — Example 1

```
grid = [[0,0,0,0],
        [1,0,1,0],
        [0,1,1,0],
        [0,0,0,0]]

rows = 4, cols = 4
reachable = all false
```

#### Step 1: Scan boundary cells for land

| Cell | Boundary? | Land? | Action |
|------|-----------|-------|--------|
| (0,0)-(0,3) | ✅ row 0 | all 0 | Skip |
| (1,0) | ✅ col 0 | **1** | **Create fresh visited, DFS!** |
| (1,3) | ✅ col 3 | 0 | Skip |
| (2,0) | ✅ col 0 | 0 | Skip |
| (2,3) | ✅ col 3 | 0 | Skip |
| (3,0)-(3,3) | ✅ row 3 | all 0 | Skip |

**Only one boundary land cell: (1,0)**

---

#### DFS from (1,0) with fresh visited:

```
dfs(1, 0, visited):
   - In bounds? ✅   grid[1][0] = 1, visited = false ✅
   - visited[1][0] = true, reachable[1][0] = true
   - dfs(0, 0): grid[0][0] = 0 (sea) → return
   - dfs(2, 0): grid[2][0] = 0 (sea) → return
   - dfs(1,-1): out of bounds → return
   - dfs(1, 1): grid[1][1] = 0 (sea) → return
   - Done. Only (1,0) was marked reachable.
```

```
reachable after Step 1:
[false, false, false, false]
[TRUE,  false, false, false]  ← only (1,0) is reachable
[false, false, false, false]
[false, false, false, false]
```

---

#### Step 2: Count land cells where `reachable` is false

| Cell | grid value | reachable? | Enclave? |
|------|-----------|-----------|----------|
| (1,0) | 1 | ✅ true | No |
| (1,2) | 1 | ❌ false | **YES → count = 1** |
| (2,1) | 1 | ❌ false | **YES → count = 2** |
| (2,2) | 1 | ❌ false | **YES → count = 3** |

**Final Answer: 3** ✅

---

### Brute Force Dry Run — Example 2

```
grid = [[0,1,1,0],
        [0,0,1,0],
        [0,0,1,0],
        [0,0,0,0]]

rows = 4, cols = 4
reachable = all false
```

#### Step 1: Scan boundary cells for land

| Cell | Boundary? | Land? | Action |
|------|-----------|-------|--------|
| (0,1) | ✅ row 0 | **1** | **Create fresh visited₁, DFS!** |
| (0,2) | ✅ row 0 | **1** | **Create fresh visited₂, DFS!** |
| All others | boundary but 0 | — | Skip |

**Two boundary land cells: (0,1) and (0,2)**

---

#### DFS from (0,1) with fresh visited₁:

```
dfs(0, 1, visited₁):
   - visited₁[0][1] = true, reachable[0][1] = true
   - dfs(-1, 1): out of bounds → return
   - dfs(1, 1): grid[1][1] = 0 → return
   - dfs(0, 0): grid[0][0] = 0 → return
   - dfs(0, 2): grid[0][2] = 1, not visited₁ → recurse!
```

```
   dfs(0, 2, visited₁):
      - visited₁[0][2] = true, reachable[0][2] = true
      - dfs(-1, 2): out of bounds → return
      - dfs(1, 2): grid[1][2] = 1, not visited₁ → recurse!
```

```
      dfs(1, 2, visited₁):
         - visited₁[1][2] = true, reachable[1][2] = true
         - dfs(0, 2): visited₁[0][2] = true → return
         - dfs(2, 2): grid[2][2] = 1, not visited₁ → recurse!
```

```
         dfs(2, 2, visited₁):
            - visited₁[2][2] = true, reachable[2][2] = true
            - dfs(1, 2): visited₁ = true → return
            - dfs(3, 2): grid[3][2] = 0 → return
            - dfs(2, 1): grid[2][1] = 0 → return
            - dfs(2, 3): grid[2][3] = 0 → return
            - Done.
```

```
      Back in dfs(1, 2): remaining neighbors are sea/visited → done.
      Back in dfs(0, 2): remaining neighbors are sea/visited → done.
   Back in dfs(0, 1): done.
```

```
reachable after DFS from (0,1):
[false, TRUE,  TRUE,  false]
[false, false, TRUE,  false]
[false, false, TRUE,  false]
[false, false, false, false]
```

All 4 land cells are now marked reachable.

---

#### DFS from (0,2) with fresh visited₂:

**Here's the redundancy!** (0,2) is still land (`grid` is unchanged). So we create a BRAND NEW `visited₂` and traverse the ENTIRE component again:

```
dfs(0, 2, visited₂):
   - visited₂[0][2] = true, reachable[0][2] = true (already true, set again)
   - Explores (1,2) → (2,2) → (0,1) → same full traversal as before
   - All 4 cells visited AGAIN — completely wasted work!
```

> In the optimized solution, (0,2) would already be `0` (sunk), so the DFS would skip it instantly.

---

#### Step 2: Count land cells where `reachable` is false

All land cells have `reachable = true`. No enclaves.

**Final Answer: 0** ✅

---

### Brute Force — Time & Space Complexity

**Time Complexity: O(B × m × n)** where B = number of boundary land cells

- We scan all cells to find boundary land → O(m × n).
- For **each** boundary land cell, we create a fresh visited array and run DFS.
- Each DFS can visit up to O(m × n) cells.
- In the worst case, B can be O(m + n) (all boundary cells are land), so total = O((m + n) × m × n).
- For a fully-land grid, this simplifies to **O(m² × n + m × n²)**.

**Why so slow?** If 5 boundary land cells belong to the same connected component, we traverse that entire component 5 times — once per boundary cell. The optimized solution traverses it just once.

**Space Complexity: O(m × n)**

- The `reachable` array is m × n → O(m × n).
- Each `visited` array is m × n → O(m × n) (one at a time, discarded after each DFS).
- The recursion stack can go as deep as m × n.
- Total: **O(m × n)**.

---

## Optimized Solution 1 — Recursive DFS from Boundary (Top-Down)

### Key Insight

Same 2-step idea as brute force (DFS from boundary → count remaining), but instead of creating a **fresh visited array per boundary cell**, we **modify the grid in-place** — setting `grid[r][c] = 0` to mark cells as visited. This means:
- All DFS calls **share** the same state (the grid itself).
- Once a cell is sunk to `0`, no future DFS call will ever revisit it.
- **No redundant traversals** — each cell is touched at most once across ALL boundary DFS calls combined.

### Algorithm

1. Loop through all cells on the 4 edges of the grid (top row, bottom row, left col, right col).
2. If a boundary cell is land (`1`), start a recursive DFS from it.
3. The DFS marks every connected land cell as `0` (sea) — "sinking" all boundary-connected land.
4. After all boundary DFS calls finish, loop through the entire grid and count remaining `1`s.
5. Return the count.

### Optimized Code — Recursive DFS (Top-Down)

```js
var numEnclaves = function (grid) {
    let rows = grid.length;
    let cols = grid[0].length;

    const dfs = (r, c) => {
        if (r < 0 || r >= rows || c < 0 || c >= cols) return;
        if (grid[r][c] === 0) return;

        grid[r][c] = 0;

        dfs(r - 1, c);
        dfs(r + 1, c);
        dfs(r, c - 1);
        dfs(r, c + 1);
    };

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if ((i === 0 || i === rows - 1 || j === 0 || j === cols - 1) && grid[i][j] === 1) {
                dfs(i, j);
            }
        }
    }

    let count = 0;
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if (grid[i][j] === 1) count++;
        }
    }

    return count;
};
```

### Line-by-Line Explanation

```js
var numEnclaves = function (grid) {
```
- Declares the main function that takes the 2D binary `grid`.

---

```js
    let rows = grid.length;
    let cols = grid[0].length;
```
- Store grid dimensions for bounds checking.

---

```js
    const dfs = (r, c) => {
```
- Defines a recursive DFS. Unlike brute force, **no `visited` array needed** — we mark visited cells by changing `grid[r][c]` from `1` to `0` directly.

---

```js
        if (r < 0 || r >= rows || c < 0 || c >= cols) return;
```
- **Bounds check**: If we step outside the grid, stop. Nothing to process.

---

```js
        if (grid[r][c] === 0) return;
```
- If the cell is **sea** (`0`) or **already processed** (was `1`, now set to `0`), stop. This single check handles both "is it water?" and "have we visited it?" because we mark visited cells by setting them to `0`.

---

```js
        grid[r][c] = 0;
```
- **Mark as visited** by "sinking" this land cell — changing it to sea. This ensures we never revisit it AND it won't be counted as an enclave later.

---

```js
        dfs(r - 1, c);
        dfs(r + 1, c);
        dfs(r, c - 1);
        dfs(r, c + 1);
```
- Recursively explore all 4 neighbors (up, down, left, right). Each call will either find land (and continue sinking) or hit water/boundary (and return).

---

```js
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if ((i === 0 || i === rows - 1 || j === 0 || j === cols - 1) && grid[i][j] === 1) {
                dfs(i, j);
            }
        }
    }
```
- **Step 1**: Iterate through every cell, but only start DFS from cells that are:
  - On the **boundary** (`i === 0` = top row, `i === rows-1` = bottom row, `j === 0` = left col, `j === cols-1` = right col), AND
  - Are **land** (`grid[i][j] === 1`).
- This DFS call will sink the entire connected component of land reachable from this boundary cell.

---

```js
    let count = 0;
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if (grid[i][j] === 1) count++;
        }
    }
```
- **Step 2**: After all boundary-connected land has been sunk, scan the entire grid. Any cell still `1` is an enclave — it couldn't be reached from any boundary. Count them.

---

```js
    return count;
```
- Return the total enclave count.

---

### Optimized Recursive Dry Run — Example 1

```
grid = [[0,0,0,0],
        [1,0,1,0],
        [0,1,1,0],
        [0,0,0,0]]

rows = 4, cols = 4
```

#### Step 1: Find boundary land cells and DFS from them

We scan all cells and check if they are on boundary AND land:

| Cell | On boundary? | Land? | Action |
|------|-------------|-------|--------|
| (0,0) | ✅ row 0 | 0 (sea) | Skip |
| (0,1) | ✅ row 0 | 0 (sea) | Skip |
| (0,2) | ✅ row 0 | 0 (sea) | Skip |
| (0,3) | ✅ row 0 | 0 (sea) | Skip |
| (1,0) | ✅ col 0 | **1 (land)** | **DFS!** |
| (1,1) | ❌ | — | Skip |
| (1,2) | ❌ | — | Skip |
| (1,3) | ✅ col 3 | 0 (sea) | Skip |
| (2,0) | ✅ col 0 | 0 (sea) | Skip |
| (2,1) | ❌ | — | Skip |
| (2,2) | ❌ | — | Skip |
| (2,3) | ✅ col 3 | 0 (sea) | Skip |
| (3,0) | ✅ row 3 | 0 (sea) | Skip |
| (3,1) | ✅ row 3 | 0 (sea) | Skip |
| (3,2) | ✅ row 3 | 0 (sea) | Skip |
| (3,3) | ✅ row 3 | 0 (sea) | Skip |

**Only one boundary land cell: (1,0)**

---

#### DFS from (1,0):

```
dfs(1, 0):
   - In bounds? ✅   grid[1][0] = 1 (land) ✅
   - grid[1][0] = 0  (sink it!)
   - Grid now:
     [0, 0, 0, 0]
     [0, 0, 1, 0]  ← (1,0) changed from 1 to 0
     [0, 1, 1, 0]
     [0, 0, 0, 0]

   - dfs(0, 0): grid[0][0] = 0 → return (sea)
   - dfs(2, 0): grid[2][0] = 0 → return (sea)
   - dfs(1,-1): c < 0 → return (out of bounds)
   - dfs(1, 1): grid[1][1] = 0 → return (sea)
   - All 4 directions returned. DFS from (1,0) complete.
```

**Grid after Step 1:**

```
[0, 0, 0, 0]
[0, 0, 1, 0]
[0, 1, 1, 0]
[0, 0, 0, 0]
```

Only (1,0) was sunk. The interior land cells (1,2), (2,1), (2,2) remain untouched because they are NOT connected to (1,0) — there's sea between them.

---

#### Step 2: Count remaining `1`s

| Cell | Value | Count? |
|------|-------|--------|
| (1,2) | 1 | ✅ count = 1 |
| (2,1) | 1 | ✅ count = 2 |
| (2,2) | 1 | ✅ count = 3 |

**Final Answer: 3** ✅

---

### Optimized Recursive Dry Run — Example 2

```
grid = [[0,1,1,0],
        [0,0,1,0],
        [0,0,1,0],
        [0,0,0,0]]

rows = 4, cols = 4
```

#### Step 1: Find boundary land cells and DFS from them

Scanning boundary cells:

| Cell | On boundary? | Land? | Action |
|------|-------------|-------|--------|
| (0,0) | ✅ | 0 | Skip |
| (0,1) | ✅ row 0 | **1** | **DFS!** |
| (0,2) | ✅ row 0 | **1** | Check after (0,1) DFS |
| (0,3) | ✅ | 0 | Skip |
| (1,0) | ✅ col 0 | 0 | Skip |
| (1,3) | ✅ col 3 | 0 | Skip |
| (2,0) | ✅ col 0 | 0 | Skip |
| (2,3) | ✅ col 3 | 0 | Skip |
| (3,0)-(3,3) | ✅ row 3 | all 0 | Skip |

**Boundary land cells: (0,1) and (0,2)**

---

#### DFS from (0,1):

```
dfs(0, 1):
   - grid[0][1] = 1 ✅
   - grid[0][1] = 0 (sink!)
   - dfs(-1, 1): r < 0 → return
   - dfs(1, 1): grid[1][1] = 0 → return
   - dfs(0, 0): grid[0][0] = 0 → return
   - dfs(0, 2): grid[0][2] = 1 → recurse!
```

```
   dfs(0, 2):
      - grid[0][2] = 1 ✅
      - grid[0][2] = 0 (sink!)
      - dfs(-1, 2): r < 0 → return
      - dfs(1, 2): grid[1][2] = 1 → recurse!
```

```
      dfs(1, 2):
         - grid[1][2] = 1 ✅
         - grid[1][2] = 0 (sink!)
         - dfs(0, 2): grid[0][2] = 0 → return (already sunk)
         - dfs(2, 2): grid[2][2] = 1 → recurse!
```

```
         dfs(2, 2):
            - grid[2][2] = 1 ✅
            - grid[2][2] = 0 (sink!)
            - dfs(1, 2): grid[1][2] = 0 → return (already sunk)
            - dfs(3, 2): grid[3][2] = 0 → return
            - dfs(2, 1): grid[2][1] = 0 → return
            - dfs(2, 3): grid[2][3] = 0 → return
            - Done.
```

```
         Back in dfs(1, 2):
         - dfs(1, 1): grid[1][1] = 0 → return
         - dfs(1, 3): grid[1][3] = 0 → return
         - Done.
```

```
      Back in dfs(0, 2):
      - dfs(0, 1): grid[0][1] = 0 → return (already sunk)
      - dfs(0, 3): grid[0][3] = 0 → return
      - Done.
```

```
   Back in dfs(0, 1): All directions done.
```

**Grid after DFS from (0,1):**

```
[0, 0, 0, 0]
[0, 0, 0, 0]
[0, 0, 0, 0]
[0, 0, 0, 0]
```

All land cells have been sunk! They were all connected to boundary cell (0,1).

---

#### DFS from (0,2):

When we reach (0,2) in the boundary scan, `grid[0][2]` is now `0` (already sunk by the previous DFS). So the condition `grid[i][j] === 1` is false → **skip**.

---

#### Step 2: Count remaining `1`s

The entire grid is `0`. No `1`s remain.

**Final Answer: 0** ✅

---

### Optimized Recursive — Time & Space Complexity

**Time Complexity: O(m × n)**

- The boundary scan iterates through all cells → O(m × n).
- Each cell is visited by DFS **at most once** because once we set `grid[r][c] = 0`, it's never processed again.
- The final count scan iterates through all cells → O(m × n).
- Total: O(m × n) + O(m × n) = **O(m × n)**.

**Why so much faster than brute force?** In brute force, we ran DFS for each cell independently (O(m×n) calls × O(m×n) each). Here, we only run DFS from boundary cells, and each cell is touched at most once across ALL DFS calls combined.

**Space Complexity: O(m × n)**

- No extra `visited` array — we modify the grid in-place.
- But the **recursion stack** can go as deep as O(m × n) in the worst case (e.g., a snake-like path of all 1s).
- Total: **O(m × n)** for the recursion stack.

---

## Optimized Solution 2 — Iterative BFS from Boundary

### Key Insight

Exact same idea as the recursive DFS solution above, but instead of using recursion (which uses the call stack), we use an **explicit queue** for BFS. This avoids stack overflow on very large grids and is often easier to reason about.

### Algorithm

1. Create a **queue**. Scan all boundary cells — if a boundary cell is land (`1`), add it to the queue and immediately set it to `0`.
2. **BFS loop**: While the queue is not empty, dequeue a cell, check all 4 neighbors. If a neighbor is land (`1`), set it to `0` and enqueue it.
3. After BFS finishes, scan the entire grid and count remaining `1`s — these are enclaves.
4. Return the count.

### Optimized Code — Iterative BFS

```js
var numEnclaves = function (grid) {
    let rows = grid.length;
    let cols = grid[0].length;
    let queue = [];

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if ((i === 0 || i === rows - 1 || j === 0 || j === cols - 1) && grid[i][j] === 1) {
                queue.push([i, j]);
                grid[i][j] = 0;
            }
        }
    }

    let directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];

    while (queue.length > 0) {
        let [r, c] = queue.shift();

        for (let [dr, dc] of directions) {
            let nr = r + dr;
            let nc = c + dc;

            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === 1) {
                grid[nr][nc] = 0;
                queue.push([nr, nc]);
            }
        }
    }

    let count = 0;
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if (grid[i][j] === 1) count++;
        }
    }

    return count;
};
```

### Line-by-Line Explanation

```js
var numEnclaves = function (grid) {
```
- Declares the main function that takes the 2D binary `grid`.

---

```js
    let rows = grid.length;
    let cols = grid[0].length;
    let queue = [];
```
- Store grid dimensions. Initialize an empty `queue` that will hold `[row, col]` pairs for BFS processing.

---

```js
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if ((i === 0 || i === rows - 1 || j === 0 || j === cols - 1) && grid[i][j] === 1) {
                queue.push([i, j]);
                grid[i][j] = 0;
            }
        }
    }
```
- **Seed the queue**: Scan every cell. If it's on the boundary AND is land, push it into the queue and immediately sink it (set to `0`). We sink it NOW to prevent adding it again later. After this loop, the queue contains all boundary land cells, and they've been marked as processed.

---

```js
    let directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];
```
- A helper array representing the 4 movement directions: up `[-1,0]`, down `[1,0]`, left `[0,-1]`, right `[0,1]`. This avoids writing 4 separate `if` blocks.

---

```js
    while (queue.length > 0) {
```
- **BFS loop**: Keep processing cells until the queue is empty.

---

```js
        let [r, c] = queue.shift();
```
- Dequeue the **first** element (FIFO — First In, First Out). This gives us the next cell to process. Destructure into `r` (row) and `c` (col).

---

```js
        for (let [dr, dc] of directions) {
            let nr = r + dr;
            let nc = c + dc;
```
- Loop through all 4 directions. `nr, nc` are the neighbor's coordinates.

---

```js
            if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === 1) {
                grid[nr][nc] = 0;
                queue.push([nr, nc]);
            }
```
- If the neighbor is **in bounds** AND is **land** (`1`): sink it (set to `0`) and add to queue for further exploration. Setting it to `0` before enqueueing prevents duplicate processing.

---

```js
    let count = 0;
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if (grid[i][j] === 1) count++;
        }
    }
```
- After BFS has sunk all boundary-connected land, scan the grid. Any remaining `1` is an enclave.

---

```js
    return count;
```
- Return the enclave count.

---

### Iterative BFS Dry Run — Example 1

```
grid = [[0,0,0,0],
        [1,0,1,0],
        [0,1,1,0],
        [0,0,0,0]]

rows = 4, cols = 4
```

#### Phase 1: Seed the queue with boundary land cells

Scan all cells, check boundary + land:

| Cell | Boundary? | Land? | Action |
|------|-----------|-------|--------|
| (0,0) | ✅ | 0 | Skip |
| (0,1) | ✅ | 0 | Skip |
| (0,2) | ✅ | 0 | Skip |
| (0,3) | ✅ | 0 | Skip |
| (1,0) | ✅ col 0 | **1** | **Enqueue [1,0], grid[1][0] = 0** |
| (1,1) | ❌ | — | Skip |
| (1,2) | ❌ | — | Skip |
| (1,3) | ✅ | 0 | Skip |
| (2,0) | ✅ | 0 | Skip |
| (2,1) | ❌ | — | Skip |
| (2,2) | ❌ | — | Skip |
| (2,3) | ✅ | 0 | Skip |
| (3,0)-(3,3) | ✅ | all 0 | Skip |

```
queue = [[1, 0]]
grid:
[0, 0, 0, 0]
[0, 0, 1, 0]  ← (1,0) is now 0
[0, 1, 1, 0]
[0, 0, 0, 0]
```

---

#### Phase 2: BFS loop

**Iteration 1:** Dequeue `[1, 0]` → `r=1, c=0`. Queue after shift: `[]`

| Direction | nr, nc | In bounds? | Land? | Action |
|-----------|--------|-----------|-------|--------|
| Up [-1,0] | 0, 0 | ✅ | 0 | Skip |
| Down [1,0] | 2, 0 | ✅ | 0 | Skip |
| Left [0,-1] | 1, -1 | ❌ | — | Skip |
| Right [0,1] | 1, 1 | ✅ | 0 | Skip |

No new cells added. Queue: `[]` → **BFS ends.**

```
grid (unchanged):
[0, 0, 0, 0]
[0, 0, 1, 0]
[0, 1, 1, 0]
[0, 0, 0, 0]
```

---

#### Phase 3: Count remaining `1`s

| Cell | Value |
|------|-------|
| (1,2) | 1 ✅ → count = 1 |
| (2,1) | 1 ✅ → count = 2 |
| (2,2) | 1 ✅ → count = 3 |

**Final Answer: 3** ✅

---

### Iterative BFS Dry Run — Example 2

```
grid = [[0,1,1,0],
        [0,0,1,0],
        [0,0,1,0],
        [0,0,0,0]]

rows = 4, cols = 4
```

#### Phase 1: Seed the queue

| Cell | Boundary? | Land? | Action |
|------|-----------|-------|--------|
| (0,1) | ✅ row 0 | **1** | **Enqueue [0,1], grid[0][1] = 0** |
| (0,2) | ✅ row 0 | **1** | **Enqueue [0,2], grid[0][2] = 0** |
| All others | boundary cells are 0 or interior | — | Skip |

```
queue = [[0, 1], [0, 2]]
grid:
[0, 0, 0, 0]  ← (0,1) and (0,2) sunk
[0, 0, 1, 0]
[0, 0, 1, 0]
[0, 0, 0, 0]
```

---

#### Phase 2: BFS loop

**Iteration 1:** Dequeue `[0, 1]` → `r=0, c=1`. Queue: `[[0, 2]]`

| Direction | nr, nc | In bounds? | Land? | Action |
|-----------|--------|-----------|-------|--------|
| Up [-1,0] | -1, 1 | ❌ | — | Skip |
| Down [1,0] | 1, 1 | ✅ | 0 | Skip |
| Left [0,-1] | 0, 0 | ✅ | 0 | Skip |
| Right [0,1] | 0, 2 | ✅ | 0 (already sunk) | Skip |

Queue: `[[0, 2]]`

---

**Iteration 2:** Dequeue `[0, 2]` → `r=0, c=2`. Queue: `[]`

| Direction | nr, nc | In bounds? | Land? | Action |
|-----------|--------|-----------|-------|--------|
| Up [-1,0] | -1, 2 | ❌ | — | Skip |
| Down [1,0] | 1, 2 | ✅ | **1** | **grid[1][2]=0, enqueue [1,2]** |
| Left [0,-1] | 0, 1 | ✅ | 0 | Skip |
| Right [0,1] | 0, 3 | ✅ | 0 | Skip |

```
queue = [[1, 2]]
grid:
[0, 0, 0, 0]
[0, 0, 0, 0]  ← (1,2) sunk
[0, 0, 1, 0]
[0, 0, 0, 0]
```

---

**Iteration 3:** Dequeue `[1, 2]` → `r=1, c=2`. Queue: `[]`

| Direction | nr, nc | In bounds? | Land? | Action |
|-----------|--------|-----------|-------|--------|
| Up [-1,0] | 0, 2 | ✅ | 0 | Skip |
| Down [1,0] | 2, 2 | ✅ | **1** | **grid[2][2]=0, enqueue [2,2]** |
| Left [0,-1] | 1, 1 | ✅ | 0 | Skip |
| Right [0,1] | 1, 3 | ✅ | 0 | Skip |

```
queue = [[2, 2]]
grid:
[0, 0, 0, 0]
[0, 0, 0, 0]
[0, 0, 0, 0]  ← (2,2) sunk
[0, 0, 0, 0]
```

---

**Iteration 4:** Dequeue `[2, 2]` → `r=2, c=2`. Queue: `[]`

| Direction | nr, nc | In bounds? | Land? | Action |
|-----------|--------|-----------|-------|--------|
| Up [-1,0] | 1, 2 | ✅ | 0 | Skip |
| Down [1,0] | 3, 2 | ✅ | 0 | Skip |
| Left [0,-1] | 2, 1 | ✅ | 0 | Skip |
| Right [0,1] | 2, 3 | ✅ | 0 | Skip |

Queue: `[]` → **BFS ends.**

```
grid:
[0, 0, 0, 0]
[0, 0, 0, 0]
[0, 0, 0, 0]
[0, 0, 0, 0]
```

---

#### Phase 3: Count remaining `1`s

Entire grid is `0`. No `1`s remain.

**Final Answer: 0** ✅

---

### Iterative BFS — Time & Space Complexity

**Time Complexity: O(m × n)**

- Seeding the queue scans all cells → O(m × n).
- BFS visits each cell **at most once** (once sunk, never re-processed) → O(m × n).
- Final count scan → O(m × n).
- Total: **O(m × n)**.

**Same as recursive DFS** — the traversal strategy (BFS vs DFS) doesn't change the number of cells visited, just the order.

**Space Complexity: O(m × n)**

- The queue can hold at most O(m × n) cells in the worst case (if every cell is land and on the boundary or connected to it).
- No recursion stack needed (iterative), so we trade recursion stack for queue space.
- Total: **O(m × n)**.

---

## Summary Comparison

| Approach | Time | Space | Key Difference |
|----------|------|-------|---------------|
| **Brute Force (DFS from boundary, fresh visited)** | O(B × m × n) | O(m × n) | Fresh visited per boundary cell, repeats same component |
| **Optimized Recursive DFS (Top-Down)** | O(m × n) | O(m × n) | DFS only from boundary, each cell visited once |
| **Optimized Iterative BFS** | O(m × n) | O(m × n) | BFS only from boundary, uses queue instead of recursion |

> **Recursive vs Iterative**: Both optimized solutions have the same time and space complexity. The recursive version is shorter and more elegant. The iterative BFS version is safer for very large grids (no risk of stack overflow) and processes cells level-by-level from the boundary inward.