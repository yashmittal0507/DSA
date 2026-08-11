### [Rotting Oranges: LeetCode 994](https://leetcode.com/problems/rotting-oranges/)

---

## Understanding the Problem

You are given an `m x n` grid where each cell contains one of:
- `0` → empty cell
- `1` → **fresh** orange
- `2` → **rotten** orange

Every **minute**, any **fresh orange** that is **4-directionally adjacent** (up/down/left/right) to a **rotten orange** becomes rotten.

Return the **minimum number of minutes** until no fresh orange remains.
Return **-1** if it is **impossible** (some fresh orange is completely isolated).

> [!IMPORTANT]
> - Diagonal neighbors do **NOT** spread rot — only up/down/left/right.
> - Rotting spreads **simultaneously** from all rotten oranges each minute.
> - If there are **no fresh oranges at all**, return `0` immediately.
> - An isolated fresh orange (surrounded by only empty cells or walls) makes the answer `-1`.

---

## LeetCode Examples

### Example 1:
```
grid = [
  [2, 1, 1],
  [1, 1, 0],
  [0, 1, 1]
]
```
**Output: 4**

### Example 2:
```
grid = [
  [2, 1, 1],
  [0, 1, 1],
  [1, 0, 1]
]
```
**Output: -1** — The fresh orange at `(2,0)` has no rotten neighbors and can never be reached.

### Example 3:
```
grid = [[0, 2]]
```
**Output: 0** — No fresh oranges exist, so 0 minutes needed.

---

## Building the Intuition from an Example

Use Example 1 to understand **how rot spreads**:

```
Minute 0 (start):      Minute 1:             Minute 2:
2  1  1                2  2  1               2  2  2
1  1  0                2  1  0               2  2  0
0  1  1                0  1  1               0  1  1

Minute 3:              Minute 4 (end):
2  2  2                2  2  2
2  2  0                2  2  0
0  2  1                0  2  2
```

**Observation:** Rot spreads like a **wave** — all currently-rotten oranges spread simultaneously every minute. This is exactly what **BFS (level-by-level)** does!

- **BFS level 1** = what happens at minute 1
- **BFS level 2** = what happens at minute 2
- etc.

**Key insight:** Instead of starting BFS from ONE source cell, start from **ALL rotten oranges at once** (Multi-source BFS). This models the simultaneous spreading perfectly.

**How do we know if it's impossible?** After BFS finishes, if any fresh orange still exists (`fresh > 0`), it was unreachable → return `-1`.

---

## Two Approaches — How They Differ

| | Optimized (Multi-source BFS) | Brute Force (Simulation) |
|---|---|---|
| **Core idea** | Start BFS from all rotten oranges at once; each BFS level = 1 minute | Each minute: scan whole grid, find fresh oranges next to rotten, mark them |
| **Time Complexity** | O(m × n) | O((m × n)²) worst case |
| **Space Complexity** | O(m × n) for the queue | O(m × n) for the `toRot` list |
| **When to use** | Always — it's optimal | To understand the simulation concept |

---

## Why Not DFS? Why Does the Queue Matter?

### The Problem with DFS Here

Take this simple grid:
```
2  1  1  1  1
```

**With DFS** (like Number of Islands — dive deep):
```
Start at (0,0)=2
  → visit (0,1)=1, mark it rotten
      → visit (0,2)=1, mark it rotten
          → visit (0,3)=1, mark it rotten
              → visit (0,4)=1, mark it rotten
```
DFS visits all 4 cells in **one deep dive**. It can tell you *which cells* rotted, but **not WHEN**. It has no concept of "minute 1 vs minute 2 vs minute 3". The correct answer here is **4 minutes** — DFS can't give you that.

---

### Multi-Source — Where DFS Completely Breaks

```
2  1  1  1  2
```
Two rotten oranges, both spreading simultaneously.

**Correct answer: 2 minutes**
```
Minute 1:  2  2  1  2  2    ← (0,1) infected from left, (0,3) infected from right
Minute 2:  2  2  2  2  2    ← (0,2) infected from both sides
```

**With DFS from left source (0,0):**
```
(0,0) → (0,1) → (0,2) → (0,3) → (0,4) already rotten → done
```
DFS says depth=4 steps from `(0,0)`. The right source `(0,4)` contributed nothing because DFS already consumed everything. **Wrong answer: 4 instead of 2.**

DFS doesn't know that `(0,2)` was only 2 steps from the *nearest* source — it only tracks how deep it went from one starting point.

---

### Why the Queue Solves This Perfectly

The queue **groups cells by the minute they became rotten**:

```
Initial queue:  [ (0,0), (0,4) ]   ← minute 0 cells (already rotten)
                  SIZE = 2 → process exactly these 2 this minute

After minute 1: [ (0,1), (0,3) ]   ← minute 1 cells
                  SIZE = 2 → process exactly these 2 next minute

After minute 2: [ (0,2) ]          ← minute 2 cells
```

The **`size` snapshot** is the key trick:

```
size = queue.length    ← "how many cells are rotten RIGHT NOW at minute start"

for i in 0..size-1:   ← process ONLY those cells this minute
    pop cell, infect neighbors → neighbors go to the BACK of queue
                                  and won't be processed UNTIL NEXT MINUTE
```

Newly infected cells sit at the **back** of the queue. This minute only processes `size` cells from the **front**. This is what makes spreading simultaneous across all sources.

---

### DFS vs BFS — Side by Side

| | DFS | BFS (Queue) |
|---|---|---|
| **Traversal style** | Go as deep as possible first | Process all cells at current "level" first |
| **Tracks time?** | ❌ No — everything in one deep call | ✅ Yes — each loop iteration = 1 minute |
| **Multi-source?** | ❌ Breaks — one source dominates | ✅ All sources spread simultaneously |
| **What "popping" means** | Go deeper into the graph | Process one cell from the CURRENT minute's wave |

> The queue doesn't just store "rotten cells to visit." It stores them **in the order they became rotten**, and the `size` trick ensures cells infected this minute only spread *next* minute — exactly like real simultaneous spreading. DFS has no "levels" — everything is one continuous dive. BFS's queue **is** the levels.

---

---

## Optimized Solution — Multi-source BFS

### Intuition

BFS processes nodes **level by level**. One BFS level = all cells reachable in the same number of steps from the start. This maps perfectly to minutes in this problem.

**Multi-source** = we add **all rotten oranges into the queue at the start**. They all start spreading simultaneously in minute 1.

Think of it as:
- Minute 0: seeds = all rotten oranges (already in queue)
- Minute 1: all fresh oranges adjacent to minute-0 cells go rotten
- Minute 2: all fresh oranges adjacent to minute-1 cells go rotten
- ... and so on

We count `fresh` oranges upfront. Every time we rot a fresh one in BFS, we decrement `fresh`. If `fresh == 0` at the end → done. If `fresh > 0` → impossible.

---

### Algorithm

```
function orangesRotting(grid):
    rows = grid.length, cols = grid[0].length
    queue = empty queue
    fresh = 0

    // STEP 1: Collect all rotten oranges and count fresh ones
    for r in 0..rows-1:
        for c in 0..cols-1:
            if grid[r][c] == 2: queue.push((r, c))
            if grid[r][c] == 1: fresh++

    // STEP 2: If no fresh oranges, answer is already 0
    if fresh == 0: return 0

    directions = [[1,0],[-1,0],[0,1],[0,-1]]
    minutes = 0

    // STEP 3: BFS level by level (each level = 1 minute)
    while queue is not empty AND fresh > 0:
        minutes++
        size = queue.length          // only process current level's cells
        for i in 0..size-1:
            (r, c) = queue.pop_front()
            for (dr, dc) in directions:
                nr = r + dr, nc = c + dc
                if in-bounds AND grid[nr][nc] == 1:  // found fresh neighbor
                    grid[nr][nc] = 2                  // make it rotten
                    fresh--
                    queue.push((nr, nc))

    // STEP 4: If fresh == 0, all rotted; otherwise impossible
    return fresh == 0 ? minutes : -1
```

---

### Code — Optimized Multi-source BFS (JavaScript)

```javascript
var orangesRotting = function(grid) {

    // STEP 1 — Get grid dimensions
    const rows = grid.length;
    const cols = grid[0].length;

    // STEP 2 — Queue for BFS and counter for fresh oranges
    const queue = [];
    let fresh = 0;

    // STEP 3 — Scan the grid: collect all rotten oranges into queue, count fresh
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (grid[r][c] === 2) queue.push([r, c]);
            else if (grid[r][c] === 1) fresh++;
        }
    }

    // STEP 4 — Edge case: no fresh oranges → 0 minutes needed
    if (fresh === 0) return 0;

    // STEP 5 — Direction array: down, up, right, left
    const directions = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    let minutes = 0;

    // STEP 6 — BFS: process level by level (each level = 1 minute)
    while (queue.length > 0 && fresh > 0) {
        minutes++;                          // one minute passes per BFS level
        const size = queue.length;          // how many cells to process this minute
        for (let i = 0; i < size; i++) {
            const [r, c] = queue.shift();   // take one rotten orange from the front
            for (const [dr, dc] of directions) {
                const nr = r + dr;
                const nc = c + dc;
                // STEP 7 — If neighbor is a fresh orange, rot it
                if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === 1) {
                    grid[nr][nc] = 2;       // mark as rotten so we don't process it again
                    fresh--;               // one less fresh orange
                    queue.push([nr, nc]);  // it will spread rot next minute
                }
            }
        }
    }

    // STEP 8 — If all fresh oranges are gone, return time; else impossible
    return fresh === 0 ? minutes : -1;
};
```

**Line-by-line explanation:**

| Step | Line | What it does | Why |
|------|------|-------------|-----|
| 1 | `rows = grid.length` / `cols = grid[0].length` | Get grid dimensions | Needed for boundary checks |
| 2 | `queue = []` / `fresh = 0` | Initialize BFS queue and fresh counter | Queue holds rotten oranges to spread from; fresh tracks remaining healthy ones |
| 3 | `for r ... for c` (scan) | Collect all rotten oranges into queue; count fresh | Multi-source BFS starts from ALL rotten cells at once |
| 4 | `if (fresh === 0) return 0` | Early exit if no fresh oranges | Nothing to wait for — already done |
| 5 | `directions = [...]` | Define 4 neighbor offsets | Same pattern used across all grid problems |
| 6 | `while (queue.length > 0 && fresh > 0)` | Keep processing while: there are rotten cells to spread from AND fresh oranges still exist | Both conditions must be true; stop early if no more fresh |
| 6b | `minutes++` | Increment time per BFS level | Each full pass through the current queue = 1 minute |
| 6c | `const size = queue.length` | Snapshot the current level's size | We must process ONLY this level's cells this minute — not cells added during this iteration |
| 6d | `queue.shift()` | Take a rotten orange from the front | FIFO order ensures level-by-level BFS |
| 7 | `grid[nr][nc] = 2; fresh--; queue.push(...)` | Rot the fresh neighbor, decrement counter, add to queue | Marking as `2` prevents re-processing it later |
| 8 | `return fresh === 0 ? minutes : -1` | Final check | If any fresh remains, it was unreachable → `-1` |

---

### Code — Optimized Multi-source BFS (Python)

```python
from collections import deque

class Solution:
    def orangesRotting(self, grid):

        # STEP 1 — Get grid dimensions
        rows = len(grid)
        cols = len(grid[0])

        # STEP 2 — Queue for BFS and counter for fresh oranges
        queue = deque()
        fresh = 0

        # STEP 3 — Scan the grid: collect rotten oranges, count fresh
        for r in range(rows):
            for c in range(cols):
                if grid[r][c] == 2:
                    queue.append((r, c))     # all rotten oranges are BFS sources
                elif grid[r][c] == 1:
                    fresh += 1               # count fresh oranges

        # STEP 4 — Edge case: no fresh oranges
        if fresh == 0:
            return 0

        # STEP 5 — Direction array: down, up, right, left
        directions = [[1, 0], [-1, 0], [0, 1], [0, -1]]
        minutes = 0

        # STEP 6 — BFS level by level (each level = 1 minute)
        while queue and fresh > 0:
            minutes += 1                     # one minute passes per BFS level
            for _ in range(len(queue)):      # process only current level's cells
                r, c = queue.popleft()       # take rotten orange from front
                for dr, dc in directions:
                    nr, nc = r + dr, c + dc
                    # STEP 7 — Rot fresh neighbors
                    if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1:
                        grid[nr][nc] = 2     # mark as rotten
                        fresh -= 1           # one less fresh orange
                        queue.append((nr, nc))   # will spread next minute

        # STEP 8 — Return result
        return minutes if fresh == 0 else -1
```

---

### Time & Space Complexity — Optimized (Multi-source BFS)

**Time Complexity: O(m × n)**

- The initial scan visits every cell once → O(m × n).
- BFS: each cell enters the queue at most once (once a fresh orange is marked as `2`, it's never added again). Processing each cell costs O(1) — check 4 neighbors.
- Total: O(m × n) for scan + O(m × n) for BFS = **O(m × n)**.

**Space Complexity: O(m × n)**

- The BFS queue can hold at most all `m × n` cells in the worst case (e.g., all cells are rotten at start).
- No additional visited set needed — we reuse the grid itself (mark `1 → 2`).
- Total: **O(m × n)** for the queue.

---

## Dry Run — Optimized BFS (Example 1)

```
grid = [
  [2, 1, 1],
  [1, 1, 0],
  [0, 1, 1]
]
rows=3, cols=3
```

**Initial scan:**

| Cell | Value | Action |
|------|-------|--------|
| (0,0) | 2 | Add to queue |
| (0,1) | 1 | fresh++ → fresh=1 |
| (0,2) | 1 | fresh++ → fresh=2 |
| (1,0) | 1 | fresh++ → fresh=3 |
| (1,1) | 1 | fresh++ → fresh=4 |
| (1,2) | 0 | skip |
| (2,0) | 0 | skip |
| (2,1) | 1 | fresh++ → fresh=5 |
| (2,2) | 1 | fresh++ → fresh=6 |

`queue = [(0,0)]`, `fresh = 6`, `minutes = 0`

---

### ⏱ MINUTE 1 — Process level: `[(0,0)]`

`size = 1`

**Process (0,0):**
- Down (1,0)=1 → rotten! `grid[1][0]=2`, fresh=5, queue adds (1,0)
- Up (-1,0) → OOB, skip
- Right (0,1)=1 → rotten! `grid[0][1]=2`, fresh=4, queue adds (0,1)
- Left (0,-1) → OOB, skip

```
Grid after minute 1:
2  2  1
2  1  0
0  1  1
```
`queue = [(1,0),(0,1)]`, `fresh = 4`, `minutes = 1`

---

### ⏱ MINUTE 2 — Process level: `[(1,0),(0,1)]`

`size = 2`

**Process (1,0):**
- Down (2,0)=0 → skip
- Up (0,0)=2 → skip (already rotten)
- Right (1,1)=1 → rotten! `grid[1][1]=2`, fresh=3, queue adds (1,1)
- Left (1,-1) → OOB, skip

**Process (0,1):**
- Down (1,1)=2 → skip (just rotted this minute, already marked 2)
- Up (-1,1) → OOB, skip
- Right (0,2)=1 → rotten! `grid[0][2]=2`, fresh=2, queue adds (0,2)
- Left (0,0)=2 → skip

```
Grid after minute 2:
2  2  2
2  2  0
0  1  1
```
`queue = [(1,1),(0,2)]`, `fresh = 2`, `minutes = 2`

---

### ⏱ MINUTE 3 — Process level: `[(1,1),(0,2)]`

`size = 2`

**Process (1,1):**
- Down (2,1)=1 → rotten! `grid[2][1]=2`, fresh=1, queue adds (2,1)
- Up (0,1)=2 → skip
- Right (1,2)=0 → skip
- Left (1,0)=2 → skip

**Process (0,2):**
- Down (1,2)=0 → skip
- Up (-1,2) → OOB, skip
- Right (0,3) → OOB, skip
- Left (0,1)=2 → skip

```
Grid after minute 3:
2  2  2
2  2  0
0  2  1
```
`queue = [(2,1)]`, `fresh = 1`, `minutes = 3`

---

### ⏱ MINUTE 4 — Process level: `[(2,1)]`

`size = 1`

**Process (2,1):**
- Down (3,1) → OOB, skip
- Up (1,1)=2 → skip
- Right (2,2)=1 → rotten! `grid[2][2]=2`, fresh=0, queue adds (2,2)
- Left (2,0)=0 → skip

```
Grid after minute 4:
2  2  2
2  2  0
0  2  2
```
`queue = [(2,2)]`, `fresh = 0`, `minutes = 4`

---

### Loop check: `fresh = 0` → **exit loop**

Return `fresh === 0 ? minutes : -1` → **return 4** ✅

---

## Dry Run — Optimized BFS (Example 2 — Returns -1)

```
grid = [
  [2, 1, 1],
  [0, 1, 1],
  [1, 0, 1]
]
```

**Initial scan:**
`queue = [(0,0)]`, `fresh = 6` (cells: (0,1),(0,2),(1,1),(1,2),(2,0),(2,2))

---

### ⏱ MINUTE 1 — Process `[(0,0)]`

**Process (0,0):**
- Right (0,1)=1 → rotten, fresh=5, adds (0,1)
- Down (1,0)=0 → skip, Others: OOB

```
2  2  1
0  1  1
1  0  1
```
`queue=[(0,1)]`, `fresh=5`

---

### ⏱ MINUTE 2 — Process `[(0,1)]`

**Process (0,1):**
- Right (0,2)=1 → rotten, fresh=4, adds (0,2)
- Down (1,1)=1 → rotten, fresh=3, adds (1,1)
- Left (0,0)=2 → skip, Up OOB

```
2  2  2
0  2  1
1  0  1
```
`queue=[(0,2),(1,1)]`, `fresh=3`

---

### ⏱ MINUTE 3 — Process `[(0,2),(1,1)]`

**Process (0,2):**
- Down (1,2)=1 → rotten, fresh=2, adds (1,2)
- Others: OOB/visited

**Process (1,1):**
- Up (0,1)=2 skip, Down (2,1)=0 skip, Left (1,0)=0 skip, Right (1,2)=2 (just rotted) skip

```
2  2  2
0  2  2
1  0  1
```
`queue=[(1,2)]`, `fresh=2`

---

### ⏱ MINUTE 4 — Process `[(1,2)]`

**Process (1,2):**
- Down (2,2)=1 → rotten, fresh=1, adds (2,2)
- Others: visited/OOB/water

```
2  2  2
0  2  2
1  0  2
```
`queue=[(2,2)]`, `fresh=1`

---

### ⏱ MINUTE 5 — Process `[(2,2)]`

**Process (2,2):**
- Down OOB, Up (1,2)=2 skip, Right OOB, Left (2,1)=0 skip
- **No fresh neighbors found.**

`queue=[]`, `fresh=1`

**Loop condition: `queue.length > 0 && fresh > 0`** → queue is empty → **exit loop**

`fresh = 1 ≠ 0` → cell `(2,0)` was isolated → **return -1** ✅

> `(2,0)` is surrounded by `(1,0)=0` (empty) and `(2,1)=0` (empty) and walls. It can never be reached.

---

---

## Brute Force Solution — Minute-by-Minute Simulation

### Intuition

Simulate the process exactly as described:
1. Each minute: scan the **entire grid**, find all fresh oranges that have at least one rotten neighbor
2. After the scan, mark all found fresh oranges as rotten (all at once — simultaneous)
3. Repeat until either no fresh oranges remain OR no progress is made in a minute

**Why is this "brute force"?** Each minute requires a full grid scan → O(m × n) per minute. In the worst case there are O(m × n) minutes → total O((m × n)²).

---

### Algorithm

```
function orangesRotting(grid):
    rows = grid.length, cols = grid[0].length
    directions = [[1,0],[-1,0],[0,1],[0,-1]]
    minutes = 0

    while true:
        fresh = count of cells where grid[r][c] == 1
        if fresh == 0: return minutes

        toRot = []
        for each cell (r, c) where grid[r][c] == 1:
            for (dr, dc) in directions:
                if neighbor (r+dr, c+dc) is in-bounds AND == 2:
                    toRot.push((r, c))
                    break

        if toRot is empty: return -1

        for each (r, c) in toRot:
            grid[r][c] = 2

        minutes++
```

---

### Code — Brute Force Simulation (JavaScript)

```javascript
var orangesRotting = function(grid) {

    // STEP 1 — Get grid dimensions
    const rows = grid.length;
    const cols = grid[0].length;

    // STEP 2 — Direction array: down, up, right, left
    const directions = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    let minutes = 0;

    // STEP 3 — Simulate minute by minute
    while (true) {

        // STEP 4 — Count remaining fresh oranges
        let fresh = 0;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if (grid[r][c] === 1) fresh++;
            }
        }

        // STEP 5 — If no fresh oranges, we're done
        if (fresh === 0) return minutes;

        // STEP 6 — Find all fresh oranges adjacent to at least one rotten orange
        const toRot = [];
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if (grid[r][c] === 1) {
                    for (const [dr, dc] of directions) {
                        const nr = r + dr;
                        const nc = c + dc;
                        // STEP 7 — If this fresh cell has a rotten neighbor, schedule it for rotting
                        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === 2) {
                            toRot.push([r, c]);
                            break;    // one rotten neighbor is enough; break to avoid duplicate push
                        }
                    }
                }
            }
        }

        // STEP 8 — If no orange was found to rot, it's impossible
        if (toRot.length === 0) return -1;

        // STEP 9 — Apply all rottings at once (simulate "simultaneous" spreading)
        for (const [r, c] of toRot) {
            grid[r][c] = 2;
        }

        // STEP 10 — One minute has passed
        minutes++;
    }
};
```

**Line-by-line explanation:**

| Step | Line | What it does | Why |
|------|------|-------------|-----|
| 1 | `rows, cols` | Grid dimensions | Boundary checks |
| 2 | `directions` | 4 directional offsets | Check all 4 neighbors |
| 3 | `while (true)` | Infinite loop | We don't know how many minutes upfront; we break out via return |
| 4 | Count `fresh` | Count all fresh oranges in the grid | Determine if we're done before doing any work this minute |
| 5 | `if (fresh === 0) return minutes` | Exit: all oranges are rotten | If no fresh exist, current `minutes` is the answer |
| 6 | `for r, c ... if grid[r][c] === 1` | Scan ALL fresh oranges | Only fresh oranges can be rotted this minute |
| 7 | `if ... grid[nr][nc] === 2` + `toRot.push` + `break` | If this fresh orange has a rotten neighbor, schedule it; `break` avoids pushing the same cell twice | Break after the first rotten neighbor found — one is enough |
| 8 | `if (toRot.length === 0) return -1` | No progress this minute → stuck | If no fresh orange can be rotted, remaining fresh ones are isolated forever |
| 9 | `for ... grid[r][c] = 2` | Apply all rottings simultaneously | We collect first, then apply — this is critical for correctness. If we applied during the scan, a freshly-rotted orange could incorrectly rot its neighbor in the same minute |
| 10 | `minutes++` | One minute passed | Increment only after a complete round of spreading |

---

### Time & Space Complexity — Brute Force (Simulation)

**Time Complexity: O((m × n)²)**

- Each iteration of `while`: count fresh O(m × n) + scan for toRot O(m × n) + apply O(m × n) = O(m × n) per iteration.
- Each iteration rots at least 1 orange (or we return -1), so at most `m × n` iterations.
- Total: O(m × n) iterations × O(m × n) per iteration = **O((m × n)²)**.

**Space Complexity: O(m × n)**

- `toRot` array holds at most `m × n` entries (if every fresh orange rots in one minute).
- No other extra data structures.
- Total: **O(m × n)**.

---

## Dry Run — Brute Force (Example 1)

```
Initial grid:
2  1  1
1  1  0
0  1  1
```

---

### ⏱ Check before minute 1

`fresh = 6` (not 0) → continue

**Scan fresh oranges for rotten neighbors:**
- (0,1): left=(0,0)=2 ✓ → add (0,1), break
- (0,2): left=(0,1)=1, up=OOB, down=(1,2)=0, right=OOB → no rotten → skip
- (1,0): up=(0,0)=2 ✓ → add (1,0), break
- (1,1): up=(0,1)=1, down=(2,1)=1, left=(1,0)=1, right=(1,2)=0 → no rotten → skip
- (2,1): up=(1,1)=1, down=OOB, left=(2,0)=0, right=(2,2)=1 → no rotten → skip
- (2,2): up=(1,2)=0, down=OOB, left=(2,1)=1, right=OOB → no rotten → skip

`toRot = [(0,1),(1,0)]` — not empty.

Apply: `grid[0][1]=2`, `grid[1][0]=2`, `minutes = 1`

```
After minute 1:
2  2  1
2  1  0
0  1  1
```

---

### ⏱ Check before minute 2

`fresh = 4` → continue

**Scan:**
- (0,2): left=(0,1)=2 ✓ → add (0,2), break
- (1,1): up=(0,1)=2 ✓ → add (1,1), break
- (2,1): up=(1,1)=1 (not rotten), left=(2,0)=0, right=(2,2)=1, down=OOB → no rotten → skip
- (2,2): left=(2,1)=1, up=(1,2)=0, others=OOB → no rotten → skip

`toRot = [(0,2),(1,1)]`

Apply: `grid[0][2]=2`, `grid[1][1]=2`, `minutes = 2`

```
After minute 2:
2  2  2
2  2  0
0  1  1
```

---

### ⏱ Check before minute 3

`fresh = 2` → continue

**Scan:**
- (2,1): up=(1,1)=2 ✓ → add (2,1), break
- (2,2): left=(2,1)=1 (not rotten yet — we collect first, apply after), up=(1,2)=0, others=OOB → no rotten → skip

`toRot = [(2,1)]`

Apply: `grid[2][1]=2`, `minutes = 3`

```
After minute 3:
2  2  2
2  2  0
0  2  1
```

---

### ⏱ Check before minute 4

`fresh = 1` → continue

**Scan:**
- (2,2): left=(2,1)=2 ✓ → add (2,2), break

`toRot = [(2,2)]`

Apply: `grid[2][2]=2`, `minutes = 4`

```
After minute 4:
2  2  2
2  2  0
0  2  2
```

---

### ⏱ Check before minute 5

`fresh = 0` → **return `minutes = 4`** ✅

---

## Dry Run — Brute Force (Example 2 — Returns -1)

```
Initial grid:
2  1  1
0  1  1
1  0  1
```

**Minute 1:**
- (0,1): left=(0,0)=2 ✓ → add
- (2,0): up=(1,0)=0, right=(2,1)=0, others=OOB → skip

`toRot=[(0,1)]`, Apply: (0,1)→2, minutes=1
```
2  2  1
0  1  1
1  0  1
```

**Minute 2:**
- (0,2): left=(0,1)=2 ✓ → add
- (1,1): up=(0,1)=2 ✓ → add
- (2,0): up=(1,0)=0, right=(2,1)=0, others=OOB → skip
- (2,2): left=(2,1)=0, up=(1,2)=1, others=OOB → skip

`toRot=[(0,2),(1,1)]`, Apply, minutes=2
```
2  2  2
0  2  1
1  0  1
```

**Minute 3:**
- (1,2): left=(1,1)=2 ✓ → add
- (2,0): up=(1,0)=0, right=(2,1)=0 → skip
- (2,2): left=(2,1)=0, up=(1,2)=1 → skip

`toRot=[(1,2)]`, Apply, minutes=3
```
2  2  2
0  2  2
1  0  1
```

**Minute 4:**
- (2,0): up=(1,0)=0, right=(2,1)=0, others=OOB → skip
- (2,2): left=(2,1)=0, up=(1,2)=2 ✓ → add

`toRot=[(2,2)]`, Apply, minutes=4
```
2  2  2
0  2  2
1  0  2
```

**Minute 5:**
fresh=1, only (2,0) remains.

- (2,0): up=(1,0)=0, right=(2,1)=0, down=OOB, left=OOB → **no rotten neighbor**

`toRot = []` → **empty!** → **return -1** ✅

> `(2,0)` is surrounded by empty cells and walls — unreachable.

---

## Comparison Table

| | Optimized (Multi-source BFS) | Brute Force (Simulation) |
|---|---|---|
| **Time** | O(m × n) | O((m × n)²) |
| **Space** | O(m × n) — queue | O(m × n) — toRot list |
| **Visits each cell** | At most once | Once per minute (multiple times) |
| **How it handles "simultaneous" spreading** | All rotten cells in queue spread together per BFS level | Collect all to-rot cells first, then apply them all |

---

## Edge Cases

| Input | Description | Output |
|---|---|---|
| `[[0,2]]` | No fresh oranges at all | **0** |
| `[[1]]` | One fresh orange, no rotten | **-1** (isolated) |
| `[[2]]` | Only a rotten orange | **0** (fresh=0 early exit) |
| `[[2,1]]` | One rotten adjacent to one fresh | **1** |
| All `1`s, no `2`s | All fresh, no rotten → all isolated | **-1** |

---

## Key Takeaways

1. **Multi-source BFS** is the natural fit — rotting spreads simultaneously from all rotten oranges, exactly mirroring BFS levels.
2. **Track `fresh` count upfront** — decrement when you rot a fresh orange in BFS. If it hits 0, done.
3. **Process level-by-level** — use `size = queue.length` snapshot before the inner loop so you only process the current minute's cells, not newly added ones.
4. **-1 detection** — if BFS finishes but `fresh > 0`, some orange was unreachable (blocked by empty cells or walls).
5. **Brute force** collects all cells to rot THEN applies them — this is critical. Applying during the scan would incorrectly let one orange's rotting chain-react in the same minute.
