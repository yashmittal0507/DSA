# 200. Number of Islands

**Difficulty:** Medium &nbsp; | &nbsp; **Pattern:** DFS / BFS on Grid &nbsp; | &nbsp; **Companies:** Amazon, Google, Microsoft, Meta, Apple, Bloomberg

---

## 1. Problem Statement

Given an `m × n` 2D binary grid `grid` which represents a map of `'1'`s (land) and `'0'`s (water), return **the number of islands**.

An **island** is surrounded by water and is formed by connecting adjacent lands **horizontally or vertically**. You may assume all four edges of the grid are surrounded by water.

### Constraints

- `m == grid.length`
- `n == grid[i].length`
- `1 <= m, n <= 300`
- `grid[i][j]` is `'0'` or `'1'`

> [!IMPORTANT]
> The grid values are **characters** (`'0'` and `'1'`), not integers. This is a common source of bugs.

---

## 2. Understanding the Problem (Plain English)

Imagine you are looking at a map from above:

- `'1'` = land
- `'0'` = water

An **island** is a group of `'1'`s that are **connected** to each other. Two `'1'`s are connected if they are **directly next to each other** — up, down, left, or right (NOT diagonally).

**Your job:** Count how many separate islands exist on the map.

### Simple Analogy

Think of it like this: You have a piece of graph paper. Some squares are colored green (land) and the rest are blue (water). An island is any group of green squares that you can reach from one to another by only moving up/down/left/right (no diagonal jumps). You need to count how many **separate green groups** there are.

---

## 3. Examples from LeetCode

### Example 1

```
Input:
grid = [
  ["1","1","1","1","0"],
  ["1","1","0","1","0"],
  ["1","1","0","0","0"],
  ["0","0","0","0","0"]
]

Output: 1
```

**Why?** All the `1`s are connected (horizontally or vertically), so they form **one single island**.

Visualisation:

```
🟩🟩🟩🟩🟦
🟩🟩🟦🟩🟦
🟩🟩🟦🟦🟦
🟦🟦🟦🟦🟦
```

All the green squares are reachable from each other → **1 island**.

### Example 2

```
Input:
grid = [
  ["1","1","0","0","0"],
  ["1","1","0","0","0"],
  ["0","0","1","0","0"],
  ["0","0","0","1","1"]
]

Output: 3
```

**Why?** There are three separate groups of `1`s:

```
🟩🟩🟦🟦🟦      Island 1: top-left block (4 cells)
🟩🟩🟦🟦🟦
🟦🟦🟧🟦🟦      Island 2: center cell (1 cell)
🟦🟦🟦🟥🟥      Island 3: bottom-right block (2 cells)
```

No two groups are connected to each other → **3 islands**.

---

## 4. Key Insight — Why Is This a Graph Problem?

A grid is just a graph in disguise:

| Grid Concept | Graph Concept |
|---|---|
| Each cell `(row, col)` | A **node** in the graph |
| Two adjacent `'1'` cells (up/down/left/right) | An **edge** between two nodes |
| A group of connected `'1'` cells | A **connected component** |
| Count of separate islands | Count of **connected components** |

So the problem becomes: **How many connected components of `'1'`s exist in the grid?**

---

## 5. Approach 1: Brute Force Thinking (Why Simple Counting Doesn't Work)

You might think: "Can I just count the `1`s?"

**No.** Multiple `1`s can belong to the **same** island. In Example 1, there are eight `1`s but only **one** island.

You might also think: "Can I check each `1` individually and compare with others?"

**The problem:** Checking if two `1`s belong to the same island requires knowing if there's a **path** of `1`s connecting them. This naturally leads to graph traversal (DFS/BFS).

There is no shortcut — you **must** traverse the connected regions.

---

## 6. Approach 2: DFS (Depth-First Search) — The Go-To Solution

### Algorithm (Step by Step)

```
1. Initialize a counter: islands = 0
2. Loop through every cell (row, col) in the grid:
     a. If grid[row][col] == '1':
          i.   Increment islands by 1  (we found a NEW island)
          ii.  Run DFS starting from (row, col) to "sink" the entire island
               → DFS marks every connected '1' as '0' (so we don't count it again)
     b. If grid[row][col] == '0':
          → Skip it (it's water or already visited)
3. Return islands
```

### The DFS Helper Function

```
DFS(grid, row, col):
   1. If row or col is OUT OF BOUNDS → return  (we went off the grid)
   2. If grid[row][col] == '0' → return  (it's water or already visited)
   3. Mark grid[row][col] = '0'  (SINK it — mark as visited)
   4. Recursively call DFS in all 4 directions:
        DFS(grid, row - 1, col)   ← UP
        DFS(grid, row + 1, col)   ← DOWN
        DFS(grid, row, col - 1)   ← LEFT
        DFS(grid, row, col + 1)   ← RIGHT
```

### Why "Sink" the Island?

When we encounter a `'1'`, we know it's part of an island. We increment our counter. But this island might have **many cells**. If we don't mark them, we'll count the same island multiple times.

By changing `'1'` → `'0'` (sinking), we ensure every cell is only processed once. This is a clever trick to avoid needing a separate `visited` array.

> [!TIP]
> If you are **not allowed to modify the input grid**, use a separate `visited` boolean matrix of the same size instead of sinking.

### But wait — why do we need the for-loop if DFS already explores all directions?

This is a very common doubt. The confusion is:

> *"DFS goes up, down, left, right and keeps spreading. So once I trigger one DFS, shouldn't it find ALL the `'1'`s in the entire grid?"*

**No! DFS can only spread through connected `'1'`s. It CANNOT jump across water (`'0'`).**

Think of DFS like **fire** — it spreads to neighboring land cells, but it **cannot jump over water**.

Look at Example 2:

```
🟩🟩🟦🟦🟦
🟩🟩🟦🟦🟦        ← 3 separate islands with WATER between them
🟦🟦🟧🟦🟦
🟦🟦🟦🟥🟥
```

If you launch DFS from `(0,0)`, it spreads to `(0,1)`, `(1,0)`, `(1,1)` — all connected. But then it hits water (`'0'`) in every direction and **stops**. It can **never reach** `(2,2)` or `(3,3)` because there's no path of `'1'`s connecting them.

```
After DFS from (0,0):

🟦🟦🟦🟦🟦      ← DFS sank this island ✅
🟦🟦🟦🟦🟦
🟦🟦🟧🟦🟦      ← but this '1' was never visited! ❌
🟦🟦🟦🟥🟥      ← these '1's were never visited! ❌
```

**Without the for-loop, we'd return `islands = 1` and completely miss the other two islands!**

The for-loop's job is simple: **scan every cell to discover the STARTING POINT of each separate island.** Whenever it finds a `'1'` that hasn't been sunk yet, it knows this must be a **new, undiscovered island**.

> **Analogy:** You're a helicopter pilot scanning the ocean row by row. When you spot land, you send a ground team (DFS) to paint that entire island blue. But then you **keep flying** because there might be other islands the ground team couldn't reach — they can only walk on land, not swim.

**Summary:**
| What does what? | Role |
|---|---|
| **The for-loop** | Discovers the **first cell** of each new island |
| **The DFS** | Sinks the **entire island** that the for-loop just discovered |

They work **together**: the loop finds islands, DFS cleans them up so they don't get counted twice.

---

## 7. Detailed Dry Run — Example 1

> [!TIP]
> **How to read this dry run:** We go through the grid cell by cell. When we find a `'1'`, we start DFS which "spreads" to all connected `'1'`s and sinks them one by one. Think of it like pouring water on an island — it floods outward to every connected land cell.
>
> - 🟩 = land (`'1'`)
> - 🟦 = water (`'0'`)
> - ⬛ = cell we just sank in this step (was `'1'`, now `'0'`)
> - 👉 = the cell we're currently looking at

### Starting Grid

```
      c0  c1  c2  c3  c4
r0  [ 🟩, 🟩, 🟩, 🟩, 🟦 ]
r1  [ 🟩, 🟩, 🟦, 🟩, 🟦 ]
r2  [ 🟩, 🟩, 🟦, 🟦, 🟦 ]
r3  [ 🟦, 🟦, 🟦, 🟦, 🟦 ]
```

`islands = 0`

---

### Main loop scans cell (0,0) → It's a `'1'`! 🎉

**`islands = 1`** (we found a new island!)

Now we launch DFS from (0,0) to sink this entire island. Let's follow DFS step by step:

---

**DFS Step 1:** Visit **(0,0)** → It's `'1'` → **Sink it!**

```
      c0  c1  c2  c3  c4
r0  [ ⬛, 🟩, 🟩, 🟩, 🟦 ]    👈 sank (0,0)
r1  [ 🟩, 🟩, 🟦, 🟩, 🟦 ]
r2  [ 🟩, 🟩, 🟦, 🟦, 🟦 ]
r3  [ 🟦, 🟦, 🟦, 🟦, 🟦 ]
```

Now DFS checks 4 neighbors of (0,0):
- ⬆️ UP (-1,0) → **Out of bounds** → skip
- ⬇️ DOWN (1,0) → It's `'1'` → **Go there next!**
- ⬅️ LEFT (0,-1) → **Out of bounds** → skip
- ➡️ RIGHT (0,1) → will check later (DFS goes deep first)

---

**DFS Step 2:** Visit **(1,0)** → It's `'1'` → **Sink it!**

```
      c0  c1  c2  c3  c4
r0  [ 🟦, 🟩, 🟩, 🟩, 🟦 ]
r1  [ ⬛, 🟩, 🟦, 🟩, 🟦 ]    👈 sank (1,0)
r2  [ 🟩, 🟩, 🟦, 🟦, 🟦 ]
r3  [ 🟦, 🟦, 🟦, 🟦, 🟦 ]
```

DFS checks 4 neighbors of (1,0):
- ⬆️ UP (0,0) → Already `'0'` (we sank it) → skip
- ⬇️ DOWN (2,0) → It's `'1'` → **Go there next!**
- ⬅️ LEFT (1,-1) → **Out of bounds** → skip
- ➡️ RIGHT (1,1) → will check later

---

**DFS Step 3:** Visit **(2,0)** → It's `'1'` → **Sink it!**

```
      c0  c1  c2  c3  c4
r0  [ 🟦, 🟩, 🟩, 🟩, 🟦 ]
r1  [ 🟦, 🟩, 🟦, 🟩, 🟦 ]
r2  [ ⬛, 🟩, 🟦, 🟦, 🟦 ]    👈 sank (2,0)
r3  [ 🟦, 🟦, 🟦, 🟦, 🟦 ]
```

DFS checks 4 neighbors of (2,0):
- ⬆️ UP (1,0) → Already `'0'` → skip
- ⬇️ DOWN (3,0) → It's `'0'` (water) → skip
- ⬅️ LEFT (2,-1) → **Out of bounds** → skip
- ➡️ RIGHT (2,1) → It's `'1'` → **Go there next!**

---

**DFS Step 4:** Visit **(2,1)** → It's `'1'` → **Sink it!**

```
      c0  c1  c2  c3  c4
r0  [ 🟦, 🟩, 🟩, 🟩, 🟦 ]
r1  [ 🟦, 🟩, 🟦, 🟩, 🟦 ]
r2  [ 🟦, ⬛, 🟦, 🟦, 🟦 ]    👈 sank (2,1)
r3  [ 🟦, 🟦, 🟦, 🟦, 🟦 ]
```

DFS checks 4 neighbors of (2,1):
- ⬆️ UP (1,1) → It's `'1'` → **Go there next!**
- ⬇️ DOWN (3,1) → It's `'0'` (water) → skip
- ⬅️ LEFT (2,0) → Already `'0'` → skip
- ➡️ RIGHT (2,2) → It's `'0'` (water) → skip

---

**DFS Step 5:** Visit **(1,1)** → It's `'1'` → **Sink it!**

```
      c0  c1  c2  c3  c4
r0  [ 🟦, 🟩, 🟩, 🟩, 🟦 ]
r1  [ 🟦, ⬛, 🟦, 🟩, 🟦 ]    👈 sank (1,1)
r2  [ 🟦, 🟦, 🟦, 🟦, 🟦 ]
r3  [ 🟦, 🟦, 🟦, 🟦, 🟦 ]
```

DFS checks 4 neighbors of (1,1):
- ⬆️ UP (0,1) → It's `'1'` → **Go there next!**
- ⬇️ DOWN (2,1) → Already `'0'` → skip
- ⬅️ LEFT (1,0) → Already `'0'` → skip
- ➡️ RIGHT (1,2) → It's `'0'` (water) → skip

---

**DFS Step 6:** Visit **(0,1)** → It's `'1'` → **Sink it!**

```
      c0  c1  c2  c3  c4
r0  [ 🟦, ⬛, 🟩, 🟩, 🟦 ]    👈 sank (0,1)
r1  [ 🟦, 🟦, 🟦, 🟩, 🟦 ]
r2  [ 🟦, 🟦, 🟦, 🟦, 🟦 ]
r3  [ 🟦, 🟦, 🟦, 🟦, 🟦 ]
```

DFS checks 4 neighbors of (0,1):
- ⬆️ UP (-1,1) → **Out of bounds** → skip
- ⬇️ DOWN (1,1) → Already `'0'` → skip
- ⬅️ LEFT (0,0) → Already `'0'` → skip
- ➡️ RIGHT (0,2) → It's `'1'` → **Go there next!**

---

**DFS Step 7:** Visit **(0,2)** → It's `'1'` → **Sink it!**

```
      c0  c1  c2  c3  c4
r0  [ 🟦, 🟦, ⬛, 🟩, 🟦 ]    👈 sank (0,2)
r1  [ 🟦, 🟦, 🟦, 🟩, 🟦 ]
r2  [ 🟦, 🟦, 🟦, 🟦, 🟦 ]
r3  [ 🟦, 🟦, 🟦, 🟦, 🟦 ]
```

DFS checks 4 neighbors of (0,2):
- ⬆️ UP (-1,2) → **Out of bounds** → skip
- ⬇️ DOWN (1,2) → It's `'0'` (water) → skip
- ⬅️ LEFT (0,1) → Already `'0'` → skip
- ➡️ RIGHT (0,3) → It's `'1'` → **Go there next!**

---

**DFS Step 8:** Visit **(0,3)** → It's `'1'` → **Sink it!**

```
      c0  c1  c2  c3  c4
r0  [ 🟦, 🟦, 🟦, ⬛, 🟦 ]    👈 sank (0,3)
r1  [ 🟦, 🟦, 🟦, 🟩, 🟦 ]
r2  [ 🟦, 🟦, 🟦, 🟦, 🟦 ]
r3  [ 🟦, 🟦, 🟦, 🟦, 🟦 ]
```

DFS checks 4 neighbors of (0,3):
- ⬆️ UP (-1,3) → **Out of bounds** → skip
- ⬇️ DOWN (1,3) → It's `'1'` → **Go there next!**
- ⬅️ LEFT (0,2) → Already `'0'` → skip
- ➡️ RIGHT (0,4) → It's `'0'` (water) → skip

---

**DFS Step 9:** Visit **(1,3)** → It's `'1'` → **Sink it!** (last land cell!)

```
      c0  c1  c2  c3  c4
r0  [ 🟦, 🟦, 🟦, 🟦, 🟦 ]
r1  [ 🟦, 🟦, 🟦, ⬛, 🟦 ]    👈 sank (1,3)
r2  [ 🟦, 🟦, 🟦, 🟦, 🟦 ]
r3  [ 🟦, 🟦, 🟦, 🟦, 🟦 ]
```

DFS checks 4 neighbors of (1,3):
- ⬆️ UP (0,3) → Already `'0'` → skip
- ⬇️ DOWN (2,3) → It's `'0'` (water) → skip
- ⬅️ LEFT (1,2) → It's `'0'` (water) → skip
- ➡️ RIGHT (1,4) → It's `'0'` (water) → skip

**All neighbors are `'0'` → DFS has nowhere else to go → starts returning back!**

---

### DFS is done! Let's see the path it took:

```
(0,0) → (1,0) → (2,0) → (2,1) → (1,1) → (0,1) → (0,2) → (0,3) → (1,3)
```

It sank **all 8 land cells** in one DFS traversal. They were all part of **one connected island**.

### Final grid — everything is water now:

```
      c0  c1  c2  c3  c4
r0  [ 🟦, 🟦, 🟦, 🟦, 🟦 ]
r1  [ 🟦, 🟦, 🟦, 🟦, 🟦 ]
r2  [ 🟦, 🟦, 🟦, 🟦, 🟦 ]
r3  [ 🟦, 🟦, 🟦, 🟦, 🟦 ]
```

### Main loop continues scanning remaining cells...

(0,1), (0,2), ... (3,4) → every cell is `'0'` now → nothing triggers another DFS.

### **Final Answer: `islands = 1`** ✅

---

## 8. Detailed Dry Run — Example 2

### Starting Grid

```
      c0  c1  c2  c3  c4
r0  [ 🟩, 🟩, 🟦, 🟦, 🟦 ]
r1  [ 🟩, 🟩, 🟦, 🟦, 🟦 ]
r2  [ 🟦, 🟦, 🟧, 🟦, 🟦 ]     (🟧 = island 2, 🟥 = island 3 — colored differently to show they're separate)
r3  [ 🟦, 🟦, 🟦, 🟥, 🟥 ]
```

`islands = 0`

---

### 🏝️ Island 1 — Found at cell (0,0)

Main loop scans (0,0) → It's `'1'`! → **`islands = 1`**

DFS starts from (0,0) and spreads to all connected `'1'`s:

**Step 1:** Sink (0,0) → check neighbors → DOWN (1,0) is `'1'` → go there

**Step 2:** Sink (1,0) → check neighbors → DOWN (2,0) is `'0'`, UP (0,0) is `'0'` → go RIGHT (1,1)

**Step 3:** Sink (1,1) → check neighbors → UP (0,1) is `'1'` → go there

**Step 4:** Sink (0,1) → check neighbors → all are `'0'` or out of bounds → **done!**

```
DFS path: (0,0) → (1,0) → (1,1) → (0,1)
```

**Grid after sinking island 1:**

```
      c0  c1  c2  c3  c4
r0  [ 🟦, 🟦, 🟦, 🟦, 🟦 ]     ← island 1 completely sunk
r1  [ 🟦, 🟦, 🟦, 🟦, 🟦 ]
r2  [ 🟦, 🟦, 🟧, 🟦, 🟦 ]
r3  [ 🟦, 🟦, 🟦, 🟥, 🟥 ]
```

---

### Main loop keeps scanning...

- (0,1) → `'0'` → skip
- (0,2) → `'0'` → skip
- ... all the way to ...
- (2,1) → `'0'` → skip

---

### 🏝️ Island 2 — Found at cell (2,2)

Main loop scans (2,2) → It's `'1'`! → **`islands = 2`**

DFS starts from (2,2):

**Step 1:** Sink (2,2) → check all 4 neighbors:
- ⬆️ UP (1,2) → `'0'` → skip
- ⬇️ DOWN (3,2) → `'0'` → skip
- ⬅️ LEFT (2,1) → `'0'` → skip
- ➡️ RIGHT (2,3) → `'0'` → skip

**All neighbors are water → DFS ends immediately.** This island was just 1 cell!

```
DFS path: (2,2) → done!
```

**Grid after sinking island 2:**

```
      c0  c1  c2  c3  c4
r0  [ 🟦, 🟦, 🟦, 🟦, 🟦 ]
r1  [ 🟦, 🟦, 🟦, 🟦, 🟦 ]
r2  [ 🟦, 🟦, 🟦, 🟦, 🟦 ]     ← island 2 sunk (was just 1 cell)
r3  [ 🟦, 🟦, 🟦, 🟥, 🟥 ]
```

---

### Main loop keeps scanning...

- (2,3) → `'0'` → skip
- (2,4) → `'0'` → skip
- (3,0) → `'0'` → skip
- (3,1) → `'0'` → skip
- (3,2) → `'0'` → skip

---

### 🏝️ Island 3 — Found at cell (3,3)

Main loop scans (3,3) → It's `'1'`! → **`islands = 3`**

DFS starts from (3,3):

**Step 1:** Sink (3,3) → check neighbors:
- ⬆️ UP (2,3) → `'0'` → skip
- ⬇️ DOWN (4,3) → **Out of bounds** → skip
- ⬅️ LEFT (3,2) → `'0'` → skip
- ➡️ RIGHT (3,4) → It's `'1'` → **go there!**

**Step 2:** Sink (3,4) → check neighbors:
- ⬆️ UP (2,4) → `'0'` → skip
- ⬇️ DOWN (4,4) → **Out of bounds** → skip
- ⬅️ LEFT (3,3) → Already `'0'` (just sank it) → skip
- ➡️ RIGHT (3,5) → **Out of bounds** → skip

**All neighbors exhausted → DFS done!**

```
DFS path: (3,3) → (3,4) → done!
```

**Grid after sinking island 3:**

```
      c0  c1  c2  c3  c4
r0  [ 🟦, 🟦, 🟦, 🟦, 🟦 ]
r1  [ 🟦, 🟦, 🟦, 🟦, 🟦 ]
r2  [ 🟦, 🟦, 🟦, 🟦, 🟦 ]
r3  [ 🟦, 🟦, 🟦, 🟦, 🟦 ]     ← island 3 sunk
```

---

### Main loop scans (3,4) → `'0'` → skip. **Loop finished!**

### **Final Answer: `islands = 3`** ✅

### Summary of what happened:

| Island # | Triggered at | Cells sunk by DFS | Size |
|---|---|---|---|
| 1 | (0,0) | (0,0), (1,0), (1,1), (0,1) | 4 cells |
| 2 | (2,2) | (2,2) | 1 cell |
| 3 | (3,3) | (3,3), (3,4) | 2 cells |

---

## 9. Code — DFS Solution (JavaScript)

```javascript
/**
 * @param {character[][]} grid
 * @return {number}
 */
var numIslands = function(grid) {
    if (!grid || grid.length === 0) return 0;

    const rows = grid.length;
    const cols = grid[0].length;
    let islands = 0;

    function dfs(r, c) {
        // Base cases: out of bounds OR water/already visited
        if (r < 0 || r >= rows || c < 0 || c >= cols) return;
        if (grid[r][c] === '0') return;

        // Sink the current cell
        grid[r][c] = '0';

        // Explore all 4 directions
        dfs(r - 1, c); // UP
        dfs(r + 1, c); // DOWN
        dfs(r, c - 1); // LEFT
        dfs(r, c + 1); // RIGHT
    }

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (grid[r][c] === '1') {
                islands++;
                dfs(r, c); // Sink the whole island
            }
        }
    }

    return islands;
};
```

## 10. Code — DFS Solution (Python)

```python
class Solution:
    def numIslands(self, grid: list[list[str]]) -> int:
        if not grid:
            return 0

        rows, cols = len(grid), len(grid[0])
        islands = 0

        def dfs(r, c):
            # Base cases: out of bounds OR water/already visited
            if r < 0 or r >= rows or c < 0 or c >= cols:
                return
            if grid[r][c] == '0':
                return

            # Sink the current cell
            grid[r][c] = '0'

            # Explore all 4 directions
            dfs(r - 1, c)  # UP
            dfs(r + 1, c)  # DOWN
            dfs(r, c - 1)  # LEFT
            dfs(r, c + 1)  # RIGHT

        for r in range(rows):
            for c in range(cols):
                if grid[r][c] == '1':
                    islands += 1
                    dfs(r, c)  # Sink the whole island

        return islands
```

---

## 11. Approach 3: BFS (Breadth-First Search) — Alternative

Instead of DFS (which goes deep), BFS explores **level by level** using a queue. The logic is almost the same — find a `'1'`, increment counter, and use BFS to sink the whole island.

### Algorithm

```
1. Initialize islands = 0
2. For each cell (r, c):
     If grid[r][c] == '1':
       islands += 1
       Add (r, c) to a queue
       Mark grid[r][c] = '0'
       While queue is not empty:
         Dequeue (row, col)
         For each of the 4 neighbors (nr, nc):
           If in bounds AND grid[nr][nc] == '1':
             Mark grid[nr][nc] = '0'
             Enqueue (nr, nc)
3. Return islands
```

### Code — BFS (JavaScript)

```javascript
var numIslands = function(grid) {
    if (!grid || grid.length === 0) return 0;

    const rows = grid.length;
    const cols = grid[0].length;
    let islands = 0;
    const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (grid[r][c] === '1') {
                islands++;
                grid[r][c] = '0'; // Sink immediately

                const queue = [[r, c]];

                while (queue.length > 0) {
                    const [row, col] = queue.shift();

                    for (const [dr, dc] of directions) {
                        const nr = row + dr;
                        const nc = col + dc;

                        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === '1') {
                            grid[nr][nc] = '0'; // Sink BEFORE adding to queue
                            queue.push([nr, nc]);
                        }
                    }
                }
            }
        }
    }

    return islands;
};
```

> [!WARNING]
> In BFS, always sink the cell **before** adding it to the queue (not when you dequeue it). If you sink when dequeuing, the same cell can be added to the queue multiple times by different neighbors, wasting time and memory.

---

## 12. Approach 4: Union-Find (Disjoint Set Union)

Union-Find is an alternative for counting connected components. It works by:

1. Initially, every `'1'` cell is its own "parent" (its own island)
2. For each `'1'` cell, check its right and bottom neighbors. If the neighbor is also `'1'`, **union** them (merge them into the same group)
3. At the end, count the number of distinct groups

This approach is more useful when you need **dynamic connectivity** (e.g., cells becoming land over time — see LeetCode 305: Number of Islands II). For this static problem, DFS/BFS is simpler.

---

## 13. DFS vs BFS — When to Pick Which?

| Aspect | DFS | BFS |
|---|---|---|
| **Implementation** | Recursive (cleaner code) | Iterative with queue |
| **Space** | O(m×n) worst case (call stack) | O(min(m, n)) for queue |
| **Stack overflow risk?** | Yes, for very large grids (300×300) | No |
| **When to prefer** | Small–medium grids, quick to write | Large grids, or when shortest path is needed |

> [!TIP]
> For interviews, **DFS** is usually preferred because the code is shorter and easier to write under time pressure. But mention BFS as an alternative to show depth of knowledge.

---

## 14. Complexity Analysis

### DFS / BFS Solution

| | Complexity | Explanation |
|---|---|---|
| **Time** | **O(m × n)** | We visit every cell at most once. The DFS/BFS for each cell does constant work per cell. |
| **Space** | **O(m × n)** | Worst case: the entire grid is land, so the DFS recursion stack (or BFS queue) can hold all cells. |

Where `m` = number of rows, `n` = number of columns.

---

## 15. Common Mistakes & Edge Cases

### Common Mistakes

| Mistake | Why it's wrong |
|---|---|
| Comparing `grid[r][c] === 1` (number) | Grid contains **strings** `'1'` and `'0'`, not numbers |
| Not marking cells as visited | Causes infinite loops or double-counting |
| Checking diagonal neighbors | The problem says **horizontal and vertical** only |
| Sinking in BFS after dequeue instead of before enqueue | Causes duplicate entries in the queue |

### Edge Cases

| Case | Expected Output |
|---|---|
| Empty grid `[]` | `0` |
| Grid with all `'0'`s | `0` |
| Grid with all `'1'`s | `1` |
| Grid with single cell `[["1"]]` | `1` |
| Each `'1'` is isolated (no two `'1'`s are adjacent) | Count of all `'1'`s |

---

## 16. Related Problems

Once you're comfortable with this problem, try these in order:

| Problem | LeetCode | What's different |
|---|---|---|
| Flood Fill | [733](https://leetcode.com/problems/flood-fill/) | Same DFS/BFS on grid, but you fill with a color instead of counting |
| Max Area of Island | [695](https://leetcode.com/problems/max-area-of-island/) | Instead of counting islands, find the **largest** one (track size during DFS) |
| Surrounded Regions | [130](https://leetcode.com/problems/surrounded-regions/) | Flip `O`s to `X`s, but only if they're not connected to the boundary |
| Number of Enclaves | [1020](https://leetcode.com/problems/number-of-enclaves/) | Count land cells that can't reach the boundary |
| Number of Islands II | [305](https://leetcode.com/problems/number-of-islands-ii/) | Islands are added dynamically — Union-Find is the right approach here |

---

## 17. Summary

```
┌─────────────────────────────────────────────────────┐
│         Number of Islands — Mental Model            │
│                                                     │
│  1. Scan the grid left→right, top→bottom            │
│  2. When you hit a '1':                             │
│       → That's a NEW island. Count it.              │
│       → DFS/BFS to SINK the entire island ('1'→'0') │
│  3. Keep scanning. Already-sunk cells won't trigger │
│     another count.                                  │
│  4. Return the count.                               │
│                                                     │
│  Time: O(m × n)    Space: O(m × n)                 │
└─────────────────────────────────────────────────────┘
```
