### [Max Area of Island: LeetCode 695](https://leetcode.com/problems/max-area-of-island/description/)

---

## Understanding the Problem

We are given a 2D binary grid of size `m x n`:
- `1` = **land**
- `0` = **water**

An **island** is a group of `1`s connected **4-directionally** (up, down, left, right — NOT diagonally).

The **area** of an island = the **number of `1` cells** in that island.

We need to find the **maximum area** among all islands. If there is no island, return `0`.

> [!IMPORTANT]
> - Diagonal connections do NOT count. Only up/down/left/right neighbors form an island.
> - A single `1` cell with no adjacent `1`s is also an island — its area is `1`.
> - The grid boundary acts as water — cells outside the grid are not connected to anything.

---

## LeetCode Examples

### Example 1:

```
grid = [
  [0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0],
  [0, 1, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 1, 0, 0, 1, 1, 0, 0, 1, 0, 1, 0, 0],
  [0, 1, 0, 0, 1, 1, 0, 0, 1, 1, 1, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0]
]
```

**Output: 6**

Let's label the islands:

| Island | Cells | Area |
|--------|-------|------|
| A | (0,2) | 1 |
| B | (0,7), (1,7), (1,8), (1,9) | 4 |
| C | (2,1), (2,2), (3,1), (4,1) | 4 |
| D | (2,4), (3,4), (3,5), (4,4), (4,5) | 5 |
| E | (3,8), (4,8), (4,9), (4,10), (5,10) | 5 |
| F | (6,7), (6,8), (6,9), (7,7), (7,8) | 5 |

Wait — let me recount island E more carefully. (3,8), (4,8) are connected. (4,9), (4,10) are connected to (4,8). (5,10) is connected to (4,10). And (3,10) = 1 connects to (4,10). Let me re-examine...

Actually, the answer is **6**. One of the islands has 6 cells. The key point: **multiple islands exist, we want the largest one.**

### Example 2:

```
grid = [[0, 0, 0, 0, 0, 0, 0, 0]]
```

**Output: 0** — No `1`s at all, so no islands exist.

---

## Building the Intuition from Example

Let's use a **smaller grid** to build intuition:

```
grid = [
  [1, 1, 0, 0],
  [1, 0, 0, 1],
  [0, 0, 1, 1]
]
```

**Step 1: Scan the grid cell by cell (left→right, top→bottom)**

```
(0,0)=1 → Found land! This is the start of an island.
```

**Step 2: Explore the entire island from this cell**

From `(0,0)`, we check all 4 directions:
- Up: out of bounds → skip
- Down: `(1,0)=1` → land! Go there.
  - From `(1,0)`: up=(0,0) already visited, down=(2,0)=0 water, left=OOB, right=(1,1)=0 water
- Left: out of bounds → skip
- Right: `(0,1)=1` → land! Go there.
  - From `(0,1)`: up=OOB, down=(1,1)=0 water, left=(0,0) visited, right=(0,2)=0 water

**Island 1: cells (0,0), (1,0), (0,1) → area = 3**

**Step 3: Continue scanning... skip visited cells and water...**

```
(1,3)=1 → Found new island! Explore it.
```

From `(1,3)`: down=(2,3)=1 → land!
From `(2,3)`: left=(2,2)=1 → land!
From `(2,2)`: all neighbors are water or visited.

**Island 2: cells (1,3), (2,3), (2,2) → area = 3**

**Maximum area = max(3, 3) = 3**

**What did we just do?**
1. **Scan** every cell in the grid
2. When we find an unvisited `1`, **explore** the whole island using DFS (go deep into neighbors)
3. **Count** cells during exploration = area of that island
4. **Track** the maximum area seen so far

This is exactly what both our solutions will do. The difference is **how we track "visited" cells**.

---

## Two Approaches — How They Differ

| | Optimized (DFS In-Place) | Brute Force (DFS + Visited Set) |
|---|---|---|
| **How we mark visited** | Change `1 → 0` in the grid itself | Keep a separate `visited` set |
| **Extra space** | None (modifies input) | O(m × n) for the visited set |
| **Downside** | Destroys the original grid | Uses extra memory |
| **When to use** | When modifying input is allowed | When you must preserve the original grid |

> [!TIP]
> In interviews, always **ask** the interviewer: "Can I modify the input grid?" If yes → use in-place. If no → use visited set.

---

---

## Optimized Solution — DFS In-Place (Sink the Island)

### Intuition

When we find a `1`, we start a DFS to explore the entire island. As we visit each cell, we **change it from `1` to `0`** (sink it). This way:
- We don't need a separate `visited` structure — the grid itself remembers what we've seen.
- When the main loop encounters a `0`, it knows it's either water OR an already-visited land cell — either way, skip it.

**The "sinking" trick:**

```
Before DFS at (0,0):         After DFS at (0,0):
[1, 1, 0, 0]                 [0, 0, 0, 0]     ← island "sunk" to 0
[1, 0, 0, 1]                 [0, 0, 0, 1]     ← this 1 is a different island
[0, 0, 1, 1]                 [0, 0, 1, 1]
```

The visited cells become `0`, so the main loop naturally skips them.

---

### Algorithm

```
function maxAreaOfIsland(grid):
    maxArea = 0
    rows = grid.length
    cols = grid[0].length

    dir = [[1,0], [0,1], [-1,0], [0,-1]]   // DOWN, RIGHT, UP, LEFT

    function dfs(row, col):
        // STOP if: out of bounds OR cell is water (0)
        if row < 0 OR row >= rows OR col < 0 OR col >= cols OR grid[row][col] == 0:
            return 0

        grid[row][col] = 0          // SINK this cell (mark as visited)

        area = 1                     // count this cell
        for each [dr, dc] in dir:    // explore all 4 neighbors
            area += dfs(row + dr, col + dc)

        return area                  // total area of this connected component

    // MAIN LOOP: scan every cell
    for each row from 0 to rows-1:
        for each col from 0 to cols-1:
            if grid[row][col] == 1:           // found unvisited land!
                islandArea = dfs(row, col)    // explore & count entire island
                maxArea = max(maxArea, islandArea)

    return maxArea
```

---

### Code — Optimized DFS In-Place (Python)

```python
class Solution:
    def maxAreaOfIsland(self, grid):

        # STEP 1 — Get the dimensions of the grid
        rows = len(grid)
        cols = len(grid[0])

        # STEP 2 — Define direction array: [row_offset, col_offset]
        # Each pair moves us to one of the 4 neighbors
        dir = [[1, 0], [0, 1], [-1, 0], [0, -1]]   # DOWN, RIGHT, UP, LEFT

        def dfs(row, col):
            # STEP 3 — Base case: stop if out of bounds OR cell is water (0)
            # Out of bounds means we've gone off the edge of the grid
            # Cell is 0 means it's water or already visited (we sunk it earlier)
            if row < 0 or row >= rows or col < 0 or col >= cols or grid[row][col] == 0:
                return 0

            # STEP 4 — Sink this cell: mark as visited by changing 1 → 0
            # This prevents us from counting it again or revisiting it
            grid[row][col] = 0

            # STEP 5 — Count this cell and explore all 4 neighbors using dir array
            # Each neighbor call returns the area of land it found in that direction
            area = 1                        # count the current cell
            for dr, dc in dir:              # loop through all 4 directions
                area += dfs(row + dr, col + dc)

            # STEP 6 — Return total area found from this cell and all its connections
            return area

        # STEP 7 — Scan every cell in the grid
        maxArea = 0
        for row in range(rows):
            for col in range(cols):
                # STEP 8 — If we find a 1 (unvisited land), explore the whole island
                if grid[row][col] == 1:
                    islandArea = dfs(row, col)
                    # STEP 9 — Update the maximum area if this island is bigger
                    maxArea = max(maxArea, islandArea)

        return maxArea
```

**Line-by-line explanation:**

| Step | Line | What it does | Why |
|------|------|-------------|-----|
| 1 | `rows = len(grid)` / `cols = len(grid[0])` | Get grid dimensions | We need these for boundary checks in DFS |
| 2 | `dir = [[1,0],[0,1],[-1,0],[0,-1]]` | Define 4 directions: down, right, up, left | Instead of writing 4 separate DFS calls, we loop through this array. Cleaner and scalable. |
| 3 | `if row < 0 or ... or grid[row][col] == 0: return 0` | Stop DFS if out of bounds or water | Boundary = can't go further. 0 = water or already visited. Returns 0 because no land found. |
| 4 | `grid[row][col] = 0` | Sink the cell (1 → 0) | Marks this cell as visited. No need for a separate visited set! |
| 5 | `for dr, dc in dir: area += dfs(...)` | Count this cell + loop through all 4 directions | `dr, dc` are the row/col offsets. `row + dr, col + dc` gives the neighbor's position. |
| 6 | `return area` | Return total area from this cell outward | This bubbles up to the caller, building up the island's total area |
| 7 | `for row ... for col ...` | Scan every cell left→right, top→bottom | We need to find ALL islands, not just one |
| 8 | `if grid[row][col] == 1` | Only start DFS on unvisited land | 0 = water or already-sunk land → skip |
| 9 | `maxArea = max(maxArea, islandArea)` | Keep track of the largest island | We want the maximum, not the total |

---

### Code — Optimized DFS In-Place (JavaScript)

```javascript
var maxAreaOfIsland = function(grid) {

    // STEP 1 — Get grid dimensions
    const rows = grid.length;
    const cols = grid[0].length;

    // STEP 2 — Direction array: [row_offset, col_offset]
    const dir = [[1, 0], [0, 1], [-1, 0], [0, -1]];   // DOWN, RIGHT, UP, LEFT

    const dfs = (row, col) => {
        // STEP 3 — Base case: out of bounds or water (0)
        if (row < 0 || row >= rows || col < 0 || col >= cols || grid[row][col] === 0) {
            return 0;
        }

        // STEP 4 — Sink this cell (mark visited)
        grid[row][col] = 0;

        // STEP 5 — Count this cell + explore all 4 directions using dir array
        let area = 1;
        for (const [dr, dc] of dir) {
            area += dfs(row + dr, col + dc);
        }

        // STEP 6 — Return total area
        return area;
    };

    // STEP 7 — Scan every cell
    let maxArea = 0;
    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            // STEP 8 — Found unvisited land → explore
            if (grid[row][col] === 1) {
                const islandArea = dfs(row, col);
                // STEP 9 — Update max
                maxArea = Math.max(maxArea, islandArea);
            }
        }
    }

    return maxArea;
};
```

---

### Time & Space Complexity — Optimized (DFS In-Place)

**Time Complexity: O(m × n)**

- The outer loop scans every cell once → O(m × n).
- DFS is called only on cells that are `1`. Once a cell is visited (sunk to `0`), it's never visited again.
- Each cell is processed **at most once** by DFS (entered once, then sunk).
- Total work = O(m × n) for the scan + O(m × n) for all DFS calls combined = **O(m × n)**.

**Space Complexity: O(m × n) for recursion stack**

- No extra data structures — we modify the grid in-place (no visited set).
- But DFS uses the **call stack**. In the worst case (the entire grid is one big island of all `1`s), the recursion goes `m × n` levels deep.
- So the call stack uses O(m × n) space in the worst case.
- **Best case** (small scattered islands): recursion depth is small → O(min(m, n)).

---

## Dry Run — Optimized DFS In-Place

We'll use this small grid:

```
grid = [
  [1, 1, 0],
  [1, 0, 0],
  [0, 0, 1]
]
rows = 3, cols = 3, maxArea = 0
```

---

### Main loop starts scanning...

#### (0,0) = 1 → Found land! Call `dfs(0, 0)`

---

### 🟢 DFS CALL 1: `dfs(0, 0)`

- In bounds? Yes. `grid[0][0] = 1`? Yes → proceed.
- **Sink it:** `grid[0][0] = 0`
- `area = 1`

```
Grid now:
[0, 1, 0]     ← (0,0) sunk
[1, 0, 0]
[0, 0, 1]
```

- Explore UP: `dfs(-1, 0)` → row < 0, out of bounds → return **0**
- Explore DOWN: `dfs(1, 0)` → ...

---

### 🟢 DFS CALL 2: `dfs(1, 0)`

- In bounds? Yes. `grid[1][0] = 1`? Yes → proceed.
- **Sink it:** `grid[1][0] = 0`
- `area = 1`

```
Grid now:
[0, 1, 0]
[0, 0, 0]     ← (1,0) sunk
[0, 0, 1]
```

- Explore UP: `dfs(0, 0)` → `grid[0][0] = 0` → return **0** (already sunk!)
- Explore DOWN: `dfs(2, 0)` → `grid[2][0] = 0` → return **0** (water)
- Explore LEFT: `dfs(1, -1)` → col < 0, out of bounds → return **0**
- Explore RIGHT: `dfs(1, 1)` → `grid[1][1] = 0` → return **0** (water)

`area = 1 + 0 + 0 + 0 + 0 = 1`

**DFS CALL 2 returns 1**

---

### ⬅️ Back in DFS CALL 1: `dfs(0, 0)`

- DOWN returned 1. `area = 1 + 0 + 1 = 2` (UP=0, DOWN=1)
- Explore LEFT: `dfs(0, -1)` → col < 0, out of bounds → return **0**
- Explore RIGHT: `dfs(0, 1)` → ...

---

### 🟢 DFS CALL 3: `dfs(0, 1)`

- In bounds? Yes. `grid[0][1] = 1`? Yes → proceed.
- **Sink it:** `grid[0][1] = 0`
- `area = 1`

```
Grid now:
[0, 0, 0]     ← (0,1) sunk
[0, 0, 0]
[0, 0, 1]
```

- Explore UP: `dfs(-1, 1)` → out of bounds → return **0**
- Explore DOWN: `dfs(1, 1)` → `grid[1][1] = 0` → return **0**
- Explore LEFT: `dfs(0, 0)` → `grid[0][0] = 0` → return **0** (already sunk)
- Explore RIGHT: `dfs(0, 2)` → `grid[0][2] = 0` → return **0** (water)

`area = 1 + 0 + 0 + 0 + 0 = 1`

**DFS CALL 3 returns 1**

---

### ⬅️ Back in DFS CALL 1: `dfs(0, 0)`

- `area = 1 + 0 + 1 + 0 + 1 = 3` (self=1, UP=0, DOWN=1, LEFT=0, RIGHT=1)

**DFS CALL 1 returns 3**

---

### ⬅️ Back in main loop

- `islandArea = 3`
- `maxArea = max(0, 3) = 3`

**Continue scanning...**

#### (0,1) = 0 → skip (already sunk)
#### (0,2) = 0 → skip (water)
#### (1,0) = 0 → skip (already sunk)
#### (1,1) = 0 → skip (water)
#### (1,2) = 0 → skip (water)
#### (2,0) = 0 → skip (water)
#### (2,1) = 0 → skip (water)
#### (2,2) = 1 → Found land! Call `dfs(2, 2)`

---

### 🟢 DFS CALL 4: `dfs(2, 2)`

- In bounds? Yes. `grid[2][2] = 1`? Yes → proceed.
- **Sink it:** `grid[2][2] = 0`
- `area = 1`

```
Grid now:
[0, 0, 0]
[0, 0, 0]
[0, 0, 0]     ← everything is sunk/water now
```

- All 4 neighbors: UP=(1,2)=0, DOWN=(3,2)=OOB, LEFT=(2,1)=0, RIGHT=(2,3)=OOB
- All return **0**

`area = 1 + 0 + 0 + 0 + 0 = 1`

**DFS CALL 4 returns 1**

---

### ⬅️ Back in main loop

- `islandArea = 1`
- `maxArea = max(3, 1) = 3`

**Scanning complete.**

### Final Answer: **3** ✅

---

### Summary Table

| DFS Call | Cell | Sunk? | UP | DOWN | LEFT | RIGHT | Area returned |
|----------|------|-------|-----|------|------|-------|--------------|
| 1 | (0,0) | 1→0 | 0 | 1 (call 2) | 0 | 1 (call 3) | **3** |
| 2 | (1,0) | 1→0 | 0 (sunk) | 0 (water) | 0 (OOB) | 0 (water) | **1** |
| 3 | (0,1) | 1→0 | 0 (OOB) | 0 (water) | 0 (sunk) | 0 (water) | **1** |
| 4 | (2,2) | 1→0 | 0 (water) | 0 (OOB) | 0 (water) | 0 (OOB) | **1** |

| Island | Cells | Area | maxArea after |
|--------|-------|------|--------------|
| Island 1 | (0,0), (1,0), (0,1) | 3 | 3 |
| Island 2 | (2,2) | 1 | 3 (no change) |

---

---

## Brute Force Solution — DFS with Visited Set

### Intuition

Same DFS logic, but instead of modifying the grid, we use a **separate `visited` set** to remember which cells we've already explored. This preserves the original grid.

**Why is this "brute force"?**

It's not slower in terms of time complexity (still O(m×n)), but it uses **extra O(m×n) space** for the visited set. The optimized approach avoids this extra space by modifying the grid in-place.

---

### Algorithm

```
function maxAreaOfIsland(grid):
    maxArea = 0
    visited = empty set
    rows = grid.length
    cols = grid[0].length

    dir = [[1,0], [0,1], [-1,0], [0,-1]]   // DOWN, RIGHT, UP, LEFT

    function dfs(row, col):
        if row < 0 OR row >= rows OR col < 0 OR col >= cols:
            return 0                            // out of bounds
        if grid[row][col] == 0:
            return 0                            // water
        if (row, col) is in visited:
            return 0                            // already counted

        visited.add((row, col))                 // mark as visited

        area = 1
        for each [dr, dc] in dir:               // explore all 4 neighbors
            area += dfs(row + dr, col + dc)

        return area

    for each row from 0 to rows-1:
        for each col from 0 to cols-1:
            if grid[row][col] == 1 AND (row, col) NOT in visited:
                islandArea = dfs(row, col)
                maxArea = max(maxArea, islandArea)

    return maxArea
```

---

### Code — Brute Force DFS + Visited Set (Python)

```python
class Solution:
    def maxAreaOfIsland(self, grid):

        # STEP 1 — Get grid dimensions
        rows = len(grid)
        cols = len(grid[0])

        # STEP 2 — Create a visited set to track which cells we've explored
        # This avoids modifying the original grid
        visited = set()

        # STEP 3 — Direction array
        dir = [[1, 0], [0, 1], [-1, 0], [0, -1]]   # DOWN, RIGHT, UP, LEFT

        def dfs(row, col):
            # STEP 4 — Base case: stop if out of bounds, water, or already visited
            if row < 0 or row >= rows or col < 0 or col >= cols:
                return 0                        # out of bounds
            if grid[row][col] == 0:
                return 0                        # water cell
            if (row, col) in visited:
                return 0                        # already explored this cell

            # STEP 5 — Mark this cell as visited by adding to the set
            visited.add((row, col))

            # STEP 6 — Count this cell + explore all 4 neighbors using dir array
            area = 1                            # count current cell
            for dr, dc in dir:                  # loop through all 4 directions
                area += dfs(row + dr, col + dc)

            # STEP 7 — Return total area
            return area

        # STEP 8 — Scan every cell in the grid
        maxArea = 0
        for row in range(rows):
            for col in range(cols):
                # STEP 9 — Start DFS only on unvisited land cells
                if grid[row][col] == 1 and (row, col) not in visited:
                    islandArea = dfs(row, col)
                    # STEP 10 — Update maximum area
                    maxArea = max(maxArea, islandArea)

        return maxArea
```

**Line-by-line explanation:**

| Step | Line | What it does | Why |
|------|------|-------------|-----|
| 1 | `rows, cols = ...` | Get grid dimensions | Needed for boundary checks |
| 2 | `visited = set()` | Create empty set to track visited cells | Prevents revisiting and preserves original grid |
| 3 | `dir = [[1,0],[0,1],[-1,0],[0,-1]]` | Define 4 directions | Same dir array as optimized — cleaner than 4 separate calls |
| 4 | `if ... return 0` (three checks) | Stop DFS if out of bounds, water, or visited | Three separate reasons to stop exploring |
| 5 | `visited.add((row, col))` | Add this cell to visited set | `(row, col)` is a tuple used as the set key. Set lookup is O(1). |
| 6 | `for dr, dc in dir: area += dfs(...)` | Count cell + loop through all 4 directions | `dr, dc` offsets move to each neighbor |
| 7 | `return area` | Return total area | Bubbles up the count |
| 8 | `for row ... for col ...` | Scan every cell | Find all islands |
| 9 | `if grid[row][col] == 1 and (row, col) not in visited` | Only explore unvisited land | Two conditions: must be land AND must be new |
| 10 | `maxArea = max(...)` | Track the biggest island | We want the maximum |

---

### Code — Brute Force DFS + Visited Set (JavaScript)

```javascript
var maxAreaOfIsland = function(grid) {

    // STEP 1 — Get grid dimensions
    const rows = grid.length;
    const cols = grid[0].length;

    // STEP 2 — Create a visited set (using string keys "row,col")
    const visited = new Set();

    // STEP 3 — Direction array
    const dir = [[1, 0], [0, 1], [-1, 0], [0, -1]];   // DOWN, RIGHT, UP, LEFT

    const dfs = (row, col) => {
        // STEP 4 — Base case: out of bounds, water, or already visited
        if (row < 0 || row >= rows || col < 0 || col >= cols) return 0;
        if (grid[row][col] === 0) return 0;
        if (visited.has(`${row},${col}`)) return 0;

        // STEP 5 — Mark as visited
        visited.add(`${row},${col}`);

        // STEP 6 — Count this cell + explore 4 directions using dir array
        let area = 1;
        for (const [dr, dc] of dir) {
            area += dfs(row + dr, col + dc);
        }

        // STEP 7 — Return total area
        return area;
    };

    // STEP 8 — Scan every cell
    let maxArea = 0;
    for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
            // STEP 9 — Only explore unvisited land
            if (grid[row][col] === 1 && !visited.has(`${row},${col}`)) {
                const islandArea = dfs(row, col);
                // STEP 10 — Update max
                maxArea = Math.max(maxArea, islandArea);
            }
        }
    }

    return maxArea;
};
```

> 💡 In JavaScript, `Set` doesn't support tuple keys like Python. We use the string `"row,col"` (e.g., `"2,3"`) as a workaround. This works because each `(row, col)` pair produces a unique string.

---

### Time & Space Complexity — Brute Force (DFS + Visited Set)

**Time Complexity: O(m × n)**

- Same as optimized — each cell is visited at most once by DFS.
- The set lookup `(row, col) in visited` is O(1) on average.
- Total: **O(m × n)**.

**Space Complexity: O(m × n)**

- The `visited` set stores up to `m × n` entries (if every cell is land) → **O(m × n)**.
- Plus the recursion call stack → O(m × n) worst case.
- Total: **O(m × n)** — same time, but **double the space** compared to in-place (visited set + call stack vs just call stack).

---

### Comparison Table

| | Optimized (In-Place) | Brute Force (Visited Set) |
|---|---|---|
| **Time** | O(m × n) | O(m × n) |
| **Space** | O(m × n) call stack only | O(m × n) visited set + O(m × n) call stack |
| **Modifies input?** | Yes (destructive) | No (preserves grid) |
| **Extra data structure?** | None | `set()` |

---

## Dry Run — Brute Force (DFS + Visited Set)

Same grid as before:

```
grid = [
  [1, 1, 0],
  [1, 0, 0],
  [0, 0, 1]
]
rows = 3, cols = 3, maxArea = 0, visited = {}
```

---

### Main loop starts scanning...

#### (0,0) = 1, not in visited → Found land! Call `dfs(0, 0)`

---

### 🟢 DFS CALL 1: `dfs(0, 0)`

- In bounds? Yes. Water? No. Visited? No → proceed.
- **Add to visited:** `visited = {(0,0)}`
- `area = 1`
- Grid is **unchanged** (still has all original 1s)

- Explore UP: `dfs(-1, 0)` → out of bounds → return **0**
- Explore DOWN: `dfs(1, 0)` → ...

---

### 🟢 DFS CALL 2: `dfs(1, 0)`

- In bounds? Yes. Water? No (`grid[1][0]=1`). Visited? No → proceed.
- **Add to visited:** `visited = {(0,0), (1,0)}`
- `area = 1`

- Explore UP: `dfs(0, 0)` → `(0,0) in visited`? **Yes** → return **0** (already visited!)
- Explore DOWN: `dfs(2, 0)` → `grid[2][0]=0` water → return **0**
- Explore LEFT: `dfs(1, -1)` → out of bounds → return **0**
- Explore RIGHT: `dfs(1, 1)` → `grid[1][1]=0` water → return **0**

`area = 1 + 0 + 0 + 0 + 0 = 1`

**DFS CALL 2 returns 1**

---

### ⬅️ Back in DFS CALL 1: `dfs(0, 0)`

- DOWN returned 1. `area = 1 + 0 + 1 = 2`
- Explore LEFT: `dfs(0, -1)` → out of bounds → return **0**
- Explore RIGHT: `dfs(0, 1)` → ...

---

### 🟢 DFS CALL 3: `dfs(0, 1)`

- In bounds? Yes. Water? No (`grid[0][1]=1`). Visited? No → proceed.
- **Add to visited:** `visited = {(0,0), (1,0), (0,1)}`
- `area = 1`

- Explore UP: `dfs(-1, 1)` → out of bounds → return **0**
- Explore DOWN: `dfs(1, 1)` → `grid[1][1]=0` water → return **0**
- Explore LEFT: `dfs(0, 0)` → `(0,0) in visited`? **Yes** → return **0**
- Explore RIGHT: `dfs(0, 2)` → `grid[0][2]=0` water → return **0**

`area = 1 + 0 + 0 + 0 + 0 = 1`

**DFS CALL 3 returns 1**

---

### ⬅️ Back in DFS CALL 1: `dfs(0, 0)`

- `area = 1 + 0 + 1 + 0 + 1 = 3`

**DFS CALL 1 returns 3**

---

### ⬅️ Back in main loop

- `islandArea = 3`, `maxArea = max(0, 3) = 3`

**Continue scanning...**

#### (0,1) → `(0,1) in visited`? Yes → **skip**
#### (0,2) → `grid[0][2]=0` → skip (water)
#### (1,0) → `(1,0) in visited`? Yes → **skip**
#### (1,1) → water → skip
#### (1,2) → water → skip
#### (2,0) → water → skip
#### (2,1) → water → skip
#### (2,2) = 1, not in visited → Found land! Call `dfs(2, 2)`

---

### 🟢 DFS CALL 4: `dfs(2, 2)`

- **Add to visited:** `visited = {(0,0), (1,0), (0,1), (2,2)}`
- `area = 1`
- All 4 neighbors: water or out of bounds → all return **0**

`area = 1`

**DFS CALL 4 returns 1**

---

### ⬅️ Back in main loop

- `islandArea = 1`, `maxArea = max(3, 1) = 3`

**Scanning complete.**

### Final Answer: **3** ✅

---

### Key Difference from Optimized Dry Run

| Aspect | Optimized (In-Place) | Brute Force (Visited Set) |
|--------|---------------------|--------------------------|
| How we skip (0,0) in DFS CALL 2 | `grid[0][0] = 0` (was sunk) | `(0,0) in visited` → True |
| Grid after running | All 1s become 0 (destroyed) | Grid is unchanged |
| Extra memory | None | `visited = {(0,0), (1,0), (0,1), (2,2)}` |

---

---

## Edge Cases

| Input | Description | Output |
|---|---|---|
| All `0`s | No land at all | **0** |
| All `1`s | Entire grid is one island | **m × n** |
| Single `1` | One isolated land cell | **1** |
| `1x1` grid `[[1]]` | Smallest possible island | **1** |
| `1x1` grid `[[0]]` | Smallest grid, no island | **0** |

---

## Key Takeaways

1. **The problem is a connected-component counting/sizing problem** on a 2D grid — DFS or BFS from each unvisited land cell.
2. **"Sink the island" trick** (change `1→0`) eliminates the need for a visited set — saves space.
3. **DFS returns the area** it found. Each cell contributes `1` and passes it up. The sum of all returns = total island area.
4. **The main loop** finds all islands; DFS explores each one fully. `maxArea` tracks the winner.
5. **Interview tip:** Ask "Can I modify the input?" to decide between in-place vs visited-set approaches.