### LeetCode: 417 [Pacific Atlantic Water Flow](https://leetcode.com/problems/pacific-atlantic-water-flow/description/)

---
## Revision Notes
   - Revisit optimized approach as its difficult to understand at first

### Problem Understanding

We are given an `m x n` grid called `heights` where `heights[r][c]` is the height of land at cell `(r, c)`.

There are **two oceans**:
- **Pacific Ocean** — touches the **top** edge and **left** edge of the grid
- **Atlantic Ocean** — touches the **bottom** edge and **right** edge of the grid

**Water flow rule:** Water can flow from a cell to an adjacent cell (up, down, left, right) **only if** the adjacent cell's height is **less than or equal to** the current cell's height. (Water flows downhill or on flat ground.)

**Goal:** Find all cells `[r, c]` from which water can reach **BOTH** the Pacific and Atlantic oceans.

```
Example 1:

heights = [[1,2,2,3,5],
           [3,2,3,4,4],
           [2,4,5,3,1],
           [6,7,1,4,5],
           [5,1,1,2,4]]

Pacific Ocean touches top and left:

        Pacific Ocean
        ↓ ↓ ↓ ↓ ↓
   P →  1  2  2  3  5  ← A
   P →  3  2  3  4  4  ← A
   P →  2  4  5  3  1  ← A
   P →  6  7  1  4  5  ← A
   P →  5  1  1  2  4  ← A
        ↑ ↑ ↑ ↑ ↑
        Atlantic Ocean

Output: [[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]]
```

```
Example 2:

heights = [[1]]
Output: [[0,0]]
(Single cell can reach both oceans trivially.)
```

---

### Building Intuition with Example

Let's think step by step using Example 1.

**Naive thinking:** For each cell, try to flow water downhill. If it reaches the top/left edge → Pacific ✅. If it reaches bottom/right edge → Atlantic ✅. If both ✅ → add to result.

Take cell `(0,4)` with height `5`:
- Can water reach Pacific? It's already on the top edge → **YES**
- Can water reach Atlantic? It's already on the right edge → **YES**
- Result: ✅ Both oceans reached

Take cell `(2,2)` with height `5`:
- Flow left: (2,2)=5 → (2,1)=4 → (2,0)=2 → left edge = **Pacific ✅**
- Flow down: (2,2)=5 → (3,2)=1 → (4,2)=1 → bottom edge = **Atlantic ✅**
- Result: ✅ Both oceans reached

Take cell `(0,0)` with height `1`:
- Already on top edge AND left edge → **Pacific ✅**
- To reach Atlantic (bottom/right edge): all neighbors have height ≥ 1, but we need to go DOWN to (1,0)=3. Wait — water flows from HIGH to LOW. Cell (0,0)=1 cannot flow to (1,0)=3 because 3 > 1. Similarly (0,0)=1 cannot flow to (0,1)=2 because 2 > 1.
- Water is **stuck** at (0,0). Cannot reach Atlantic → **Atlantic ❌**
- Result: ❌ Not in answer

**This gives us the Brute Force idea:**
> For every cell, run a DFS/BFS going downhill. Check if we can reach any Pacific border cell AND any Atlantic border cell.

**Problem with brute force:** We repeat a LOT of work. Cell `(2,2)` might be visited during DFS from `(1,1)`, `(1,2)`, `(2,1)`, etc. Each cell triggers its own full DFS.

**Optimized thinking — Reverse the flow:**
Instead of "from each cell, can water reach the ocean?", think:
> "From the ocean, which cells can water reach if it flows **uphill**?"

- Start from all Pacific border cells, do DFS/BFS going **uphill** (to cells with height ≥ current). Mark all reachable cells as `canReachPacific`.
- Start from all Atlantic border cells, do DFS/BFS going **uphill**. Mark all reachable cells as `canReachAtlantic`.
- Answer = cells that are in **BOTH** sets.

**Why is this better?** Each cell is visited at most **twice** (once from Pacific, once from Atlantic) instead of being the starting point of its own DFS.

---

### Brute Force — Recursive DFS (Top-Down: flow downhill from each cell)

**Algorithm:**
1. For each cell `(r, c)` in the grid:
   - Run DFS going **downhill** (to neighbors with height ≤ current height)
   - Track if we reach any **Pacific border** (row=0 or col=0)
   - Track if we reach any **Atlantic border** (row=m-1 or col=n-1)
   - If both → add `[r, c]` to result
2. Each DFS uses its own `visited` set to avoid revisiting cells

### Brute Force Code (Recursive)

```js
var pacificAtlantic = function (heights) {
    const m = heights.length;
    const n = heights[0].length;
    const result = [];

    const dfs = (r, c, visited) => {
        let pacific = false;
        let atlantic = false;

        if (r === 0 || c === 0) pacific = true;
        if (r === m - 1 || c === n - 1) atlantic = true;

        const directions = [[0, 1], [0, -1], [1, 0], [-1, 0]];

        for (const [dr, dc] of directions) {
            const nr = r + dr;
            const nc = c + dc;

            if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
            if (visited.has(`${nr},${nc}`)) continue;
            if (heights[nr][nc] > heights[r][c]) continue;

            visited.add(`${nr},${nc}`);
            const [p, a] = dfs(nr, nc, visited);
            if (p) pacific = true;
            if (a) atlantic = true;

            if (pacific && atlantic) return [true, true];
        }

        return [pacific, atlantic];
    };

    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            const visited = new Set();
            visited.add(`${r},${c}`);
            const [pacific, atlantic] = dfs(r, c, visited);
            if (pacific && atlantic) result.push([r, c]);
        }
    }

    return result;
};
```

### Brute Force Code Explanation

```js
const m = heights.length;
const n = heights[0].length;
const result = [];
```
- `m` = number of rows, `n` = number of columns. `result` stores cells that can reach both oceans.

---

```js
const dfs = (r, c, visited) => {
```
- DFS function takes current position `(r, c)` and a `visited` set. Returns `[reachesPacific, reachesAtlantic]`.

---

```js
    let pacific = false;
    let atlantic = false;

    if (r === 0 || c === 0) pacific = true;
    if (r === m - 1 || c === n - 1) atlantic = true;
```
- Initialize flags. If current cell is on Pacific border (top row or left col), mark `pacific = true`. If on Atlantic border (bottom row or right col), mark `atlantic = true`. A corner cell like `(0, n-1)` is on both borders.

---

```js
    const directions = [[0, 1], [0, -1], [1, 0], [-1, 0]];
```
- Four directions: right, left, down, up.

---

```js
    for (const [dr, dc] of directions) {
        const nr = r + dr;
        const nc = c + dc;
```
- Try each neighbor `(nr, nc)`.

---

```js
        if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
```
- Skip if out of bounds.

---

```js
        if (visited.has(`${nr},${nc}`)) continue;
```
- Skip if already visited in this DFS (avoid infinite loops).

---

```js
        if (heights[nr][nc] > heights[r][c]) continue;
```
- **Water flows downhill**: skip if neighbor is **taller** than current cell. Water can only flow to cells with height ≤ current.

---

```js
        visited.add(`${nr},${nc}`);
        const [p, a] = dfs(nr, nc, visited);
        if (p) pacific = true;
        if (a) atlantic = true;
```
- Mark neighbor as visited, recurse into it. If the neighbor (or any cell reachable from it) can reach Pacific or Atlantic, propagate that info up.

---

```js
        if (pacific && atlantic) return [true, true];
```
- **Early exit**: If we already know both oceans are reachable, no need to explore more neighbors.

---

```js
    return [pacific, atlantic];
```
- Return whether Pacific and Atlantic are reachable from this cell.

---

```js
for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
        const visited = new Set();
        visited.add(`${r},${c}`);
        const [pacific, atlantic] = dfs(r, c, visited);
        if (pacific && atlantic) result.push([r, c]);
    }
}
```
- For each cell, create a **fresh** visited set, run DFS, and if both oceans reachable, add to result.

---

### Brute Force Dry Run — Example 1

```
heights = [[1,2,2,3,5],
           [3,2,3,4,4],
           [2,4,5,3,1],
           [6,7,1,4,5],
           [5,1,1,2,4]]

m = 5, n = 5
```

I'll trace key cells to show how the algorithm works.

---

**Cell (0,0): height = 1**

```
visited = {"0,0"}
r=0 → pacific = true
Not on Atlantic border → atlantic = false
```

| Direction | Neighbor | Height | Check | Action |
|-----------|----------|--------|-------|--------|
| Right | (0,1) | 2 | 2 > 1 | **skip** (uphill) |
| Left | (-1,0) | — | out of bounds | **skip** |
| Down | (1,0) | 3 | 3 > 1 | **skip** (uphill) |
| Up | (0,-1) | — | out of bounds | **skip** |

Return `[true, false]` → Pacific ✅, Atlantic ❌ → **NOT in result**

---

**Cell (0,4): height = 5**

```
visited = {"0,4"}
r=0 → pacific = true
c=4 = n-1 → atlantic = true
Both already true!
```

Return `[true, true]` → **IN RESULT** ✅ → `result = [[0,4]]`

---

**Cell (1,3): height = 4**

```
visited = {"1,3"}
Not on any border → pacific = false, atlantic = false
```

| Direction | Neighbor | Height | Check | Action |
|-----------|----------|--------|-------|--------|
| Right | (1,4) | 4 | 4 ≤ 4 ✅ | Visit → DFS into (1,4) |

**DFS into (1,4):**
```
visited = {"1,3", "1,4"}
c=4=n-1 → atlantic = true
```
- Up (0,4)=5: 5 > 4 → skip
- Down (2,4)=1: 1 ≤ 4 → DFS into (2,4)
  - (2,4): c=4=n-1 → atlantic=true. Explores further but atlantic already true.
  - Returns [false, true]
- Left (1,3): visited → skip
- Returns `[false, true]`

Back at (1,3): `atlantic = true` now

| Direction | Neighbor | Height | Check | Action |
|-----------|----------|--------|-------|--------|
| Up | (0,3) | 3 | 3 ≤ 4 ✅ | Visit → DFS into (0,3) |

**DFS into (0,3):**
```
visited = {"1,3", "1,4", "2,4", ..., "0,3"}
r=0 → pacific = true
```
Returns `[true, ...]`

Back at (1,3): `pacific = true` now → `pacific && atlantic` → **early exit** → return `[true, true]`

**IN RESULT** ✅

---

**Cell (2,2): height = 5**

```
visited = {"2,2"}
Not on border → pacific = false, atlantic = false
```

| Direction | Neighbor | Height | Check | Action |
|-----------|----------|--------|-------|--------|
| Right | (2,3) | 3 | 3 ≤ 5 ✅ | Visit |

**DFS into (2,3) → (2,4):** `c=4=n-1` → `atlantic = true` propagates up

Back at (2,2): `atlantic = true`

| Direction | Neighbor | Height | Check | Action |
|-----------|----------|--------|-------|--------|
| Left | (2,1) | 4 | 4 ≤ 5 ✅ | Visit |

**DFS into (2,1) → (2,0):** `c=0` → `pacific = true` propagates up

Back at (2,2): `pacific = true` → both true → **early exit**

**IN RESULT** ✅

---

**Cell (3,0): height = 6**

```
visited = {"3,0"}
c=0 → pacific = true
```

| Direction | Neighbor | Height | Check | Action |
|-----------|----------|--------|-------|--------|
| Down | (4,0) | 5 | 5 ≤ 6 ✅ | Visit |

**DFS into (4,0):** `r=4=m-1` → `atlantic = true` → propagates up

Both true → **IN RESULT** ✅

---

**Cell (3,1): height = 7**

```
visited = {"3,1"}
Not on border → both false
```

| Direction | Neighbor | Height | Check | Action |
|-----------|----------|--------|-------|--------|
| Left | (3,0) | 6 | 6 ≤ 7 ✅ | Visit → c=0 → pacific = true |
| Down | (4,1) | 1 | 1 ≤ 7 ✅ | Visit → r=4=m-1 → atlantic = true |

Both true → **IN RESULT** ✅

---

**Cell (4,0): height = 5**

```
visited = {"4,0"}
r=4=m-1 → atlantic = true
c=0 → pacific = true
Both true immediately!
```

**IN RESULT** ✅

---

**Cell (1,1): height = 2 — NOT in result (showing why)**

```
visited = {"1,1"}
Not on border → both false
```

| Direction | Neighbor | Height | Check | Action |
|-----------|----------|--------|-------|--------|
| Right | (1,2) | 3 | 3 > 2 | **skip** |
| Left | (1,0) | 3 | 3 > 2 | **skip** |
| Down | (2,1) | 4 | 4 > 2 | **skip** |
| Up | (0,1) | 2 | 2 ≤ 2 ✅ | Visit |

**DFS into (0,1):** r=0 → `pacific = true`
- (0,1) neighbors: (0,2)=2 ≤ 2 → visit → (0,3)=3 > 2 skip. Dead ends.
- Cannot reach bottom/right edge going only downhill from height 2.

Back at (1,1): `pacific = true`, `atlantic = false` → **NOT in result** ❌

---

**Final Output:** `[[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]]` ✅

---

### Brute Force Dry Run — Example 2

```
heights = [[1]]
m = 1, n = 1
```

**Cell (0,0): height = 1**
- `r=0` → `pacific = true`. `r=0=m-1` and `c=0=n-1` → `atlantic = true`
- Both true → **IN RESULT** ✅

**Output:** `[[0,0]]` ✅

---

### Brute Force Time and Space Complexity

**Time Complexity: O((m × n)²)**
- We have `m × n` cells. For each cell, we run a DFS that can visit up to `m × n` cells.
- Total: `m × n` starting cells × `m × n` DFS per cell = **O((m × n)²)**
- **How we arrived at this:** In the worst case (flat grid where all heights are equal), every DFS visits every cell. We run m×n such DFS calls.

**Space Complexity: O(m × n)**
- Each DFS call uses a `visited` set of size up to `m × n`.
- The recursion stack can go up to `m × n` deep in the worst case.
- We create a new `visited` set per starting cell, but they don't overlap in time.
- **How we arrived at this:** The deepest the recursion can go is visiting all cells in one path = m×n. The visited set stores at most m×n entries.

---

### Optimized Solution — Recursive DFS (Bottom-Up: flow uphill from ocean borders)

#### Understanding the idea with a tiny 3×3 example

```
heights = [[1, 2, 3],
           [4, 5, 6],
           [7, 8, 9]]

        Pacific
        ↓ ↓ ↓
   P →  1  2  3  ← A
   P →  4  5  6  ← A
   P →  7  8  9  ← A
        ↑ ↑ ↑
        Atlantic
```

**Brute force thinking (what we did before):**
For cell (1,1)=5, start DFS going **downhill**:
- Go left to (1,0)=4 ≤ 5 → left edge → Pacific ✅
- Go down to (2,1)=8? NO, 8 > 5 → can't flow downhill
- Go up to (0,1)=2 ≤ 5 → top edge → Pacific ✅ (already found)
- Go right to (1,2)=6? NO, 6 > 5

Hmm, from (1,1)=5 going downhill, we can reach Pacific but NOT Atlantic. So (1,1) is NOT in the answer.

We'd repeat this DFS for ALL 9 cells. That's a lot of repeated work.

**Now let's flip the question:**

Instead of "from cell (1,1), can water flow DOWN to the ocean?", ask:
> "Starting from the ocean borders, if I walk UPHILL, which cells can I reach?"

**Why uphill?** Think of it this way:
- Normal flow: water at cell A (height 5) flows DOWN to cell B (height 3) → reaches ocean
- Reverse: starting at ocean cell B (height 3), walk UP to cell A (height 5)
- If I can walk uphill from the ocean to cell A, that means water at A CAN flow downhill back to the ocean!

**Let's try it on the 3×3 grid:**

**Step 1: Find which cells can reach Pacific (start from top row + left col, go UPHILL)**

Pacific border cells: (0,0)=1, (0,1)=2, (0,2)=3, (1,0)=4, (2,0)=7

Start at (0,0)=1. Go uphill (neighbors with height ≥ 1):
- Right (0,1)=2 ≥ 1 ✅ → mark it
- Down (1,0)=4 ≥ 1 ✅ → mark it
- From (0,1)=2: Right (0,2)=3 ≥ 2 ✅, Down (1,1)=5 ≥ 2 ✅
- From (1,0)=4: Down (2,0)=7 ≥ 4 ✅, Right (1,1)=5 ≥ 4 ✅ (already marked)
- From (0,2)=3: Down (1,2)=6 ≥ 3 ✅
- From (1,1)=5: Down (2,1)=8 ≥ 5 ✅, Right (1,2)=6 ≥ 5 ✅ (already marked)
- From (2,0)=7: Right (2,1)=8 ≥ 7 ✅ (already marked)
- From (1,2)=6: Down (2,2)=9 ≥ 6 ✅
- ...and so on

```
pacific = [[T, T, T],
           [T, T, T],
           [T, T, T]]
```
Every cell can reach Pacific! (Makes sense — heights increase going down-right, so water flows up-left toward Pacific.)

**Step 2: Find which cells can reach Atlantic (start from bottom row + right col, go UPHILL)**

Atlantic border cells: (2,0)=7, (2,1)=8, (2,2)=9, (0,2)=3, (1,2)=6

Start at (2,2)=9. Go uphill (neighbors with height ≥ 9):
- Left (2,1)=8: 8 ≥ 9? NO
- Up (1,2)=6: 6 ≥ 9? NO
- Dead end! 9 is the tallest cell.

Start at (2,1)=8. Go uphill (height ≥ 8):
- Left (2,0)=7: 7 ≥ 8? NO
- Up (1,1)=5: 5 ≥ 8? NO
- Right (2,2)=9: 9 ≥ 8 ✅ (already marked)

Start at (2,0)=7. Uphill (≥ 7):
- Up (1,0)=4: NO
- Right (2,1)=8: already marked

Start at (1,2)=6. Uphill (≥ 6):
- Up (0,2)=3: NO
- Down (2,2)=9: already marked
- Left (1,1)=5: NO

Start at (0,2)=3. Uphill (≥ 3):
- Down (1,2)=6: already marked
- Left (0,1)=2: NO

```
atlantic = [[F, F, T],
            [F, F, T],
            [T, T, T]]
```

**Step 3: Intersection (both Pacific AND Atlantic)**

```
pacific  = [[T, T, T],    atlantic = [[F, F, T],
            [T, T, T],                [F, F, T],
            [T, T, T]]                [T, T, T]]

Both T: (0,2), (1,2), (2,0), (2,1), (2,2)
```

Makes sense! The bottom row and right column have the highest values, so water from those cells can flow in both directions.

---

#### Now let's translate this into code

The key idea in code:
1. We DON'T start DFS from every cell (that was brute force)
2. We start DFS ONLY from ocean border cells
3. Instead of going downhill (`neighbor ≤ current`), we go **uphill** (`neighbor ≥ current`)
4. We use the ocean grid itself as the visited array (if `ocean[r][c]` is already `true`, skip it)

---

**Key Insight:** Instead of asking "can this cell reach the ocean?" (top-down), we ask "which cells can the ocean reach?" (bottom-up / reverse flow).

**Algorithm:**
1. Create two boolean matrices: `pacific[m][n]` and `atlantic[m][n]`
2. **Pacific DFS:** Start DFS from every cell on the **top row** and **left column** (Pacific borders). Flow **uphill** (visit neighbors with height ≥ current). Mark every reachable cell in `pacific` as `true`.
3. **Atlantic DFS:** Start DFS from every cell on the **bottom row** and **right column** (Atlantic borders). Flow uphill. Mark every reachable cell in `atlantic` as `true`.
4. **Result:** Collect all cells where `pacific[r][c] === true AND atlantic[r][c] === true`.

**Why uphill?** If water can flow FROM cell A DOWN TO the ocean border cell B, then in reverse, we can reach FROM B UP TO A. So going uphill from ocean borders finds all cells that can drain into that ocean.

### Optimized Solution Code (Recursive)

```js
var pacificAtlantic = function (heights) {
    const m = heights.length;
    const n = heights[0].length;
    const pacific = Array.from({ length: m }, () => Array(n).fill(false));
    const atlantic = Array.from({ length: m }, () => Array(n).fill(false));
    const result = [];
    const directions = [[0, 1], [0, -1], [1, 0], [-1, 0]];

    const dfs = (r, c, ocean) => {
        ocean[r][c] = true;

        for (const [dr, dc] of directions) {
            const nr = r + dr;
            const nc = c + dc;

            if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
            if (ocean[nr][nc]) continue;
            if (heights[nr][nc] < heights[r][c]) continue;

            dfs(nr, nc, ocean);
        }
    };

    for (let c = 0; c < n; c++) {
        dfs(0, c, pacific);
        dfs(m - 1, c, atlantic);
    }

    for (let r = 0; r < m; r++) {
        dfs(r, 0, pacific);
        dfs(r, n - 1, atlantic);
    }

    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            if (pacific[r][c] && atlantic[r][c]) {
                result.push([r, c]);
            }
        }
    }

    return result;
};
```

### Optimized Solution Code Explanation (Recursive)

```js
const m = heights.length;
const n = heights[0].length;
```
- `m` = rows, `n` = columns.

---

```js
const pacific = Array.from({ length: m }, () => Array(n).fill(false));
const atlantic = Array.from({ length: m }, () => Array(n).fill(false));
```
- Two 2D boolean grids. `pacific[r][c] = true` means water from `(r,c)` can reach Pacific. Same for `atlantic`. Both act as **visited arrays** too — if `ocean[r][c]` is already `true`, we don't revisit.

---

```js
const dfs = (r, c, ocean) => {
```
- DFS function. `ocean` is whichever ocean grid we're filling (pacific or atlantic).

---

```js
    ocean[r][c] = true;
```
- Mark this cell as reachable for this ocean.

---

```js
    for (const [dr, dc] of directions) {
        const nr = r + dr;
        const nc = c + dc;
```
- Loop through all 4 directions and compute neighbor coordinates.

---

```js
        if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
```
- Out of bounds check for the neighbor.

---

```js
        if (ocean[nr][nc]) continue;
```
- Already marked as reachable for this ocean → skip (this is our **visited check**).

---

```js
        if (heights[nr][nc] < heights[r][c]) continue;
```
- **Reverse flow / uphill check**: we check the condition **before** recursing. If the neighbor is **shorter** than the current cell, water can't flow from the neighbor down to us, so the neighbor doesn't drain into this ocean via this path. **Skip.** (Same check we do in brute force, just direction is flipped — `<` instead of `>`.)

---

```js
        dfs(nr, nc, ocean);
```
- Recurse into the valid neighbor.

---

```js
for (let c = 0; c < n; c++) {
    dfs(0, c, pacific);
    dfs(m - 1, c, atlantic);
}
```
- Start DFS from every cell in the **top row** (Pacific border) and **bottom row** (Atlantic border). The DFS immediately marks the cell as `true` and then explores uphill neighbors.

---

```js
for (let r = 0; r < m; r++) {
    dfs(r, 0, pacific);
    dfs(r, n - 1, atlantic);
}
```
- Start DFS from every cell in the **left column** (Pacific border) and **right column** (Atlantic border).

---

```js
for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
        if (pacific[r][c] && atlantic[r][c]) {
            result.push([r, c]);
        }
    }
}
```
- Scan the entire grid. If a cell is reachable from **both** oceans, add it to result.

---

### Optimized Solution Dry Run — Example 1

```
heights = [[1,2,2,3,5],
           [3,2,3,4,4],
           [2,4,5,3,1],
           [6,7,1,4,5],
           [5,1,1,2,4]]

m = 5, n = 5
```

**Initial State:**
```
pacific  = [[F,F,F,F,F],    atlantic = [[F,F,F,F,F],
            [F,F,F,F,F],                [F,F,F,F,F],
            [F,F,F,F,F],                [F,F,F,F,F],
            [F,F,F,F,F],                [F,F,F,F,F],
            [F,F,F,F,F]]                [F,F,F,F,F]]
```

---

#### Phase 1: Pacific DFS (from top row and left column)

**Loop 1: Top row → `dfs(0, c, pacific, heights[0][c])` for c = 0..4**

**dfs(0, 0, pacific, 1):** height=1
- pacific[0][0] = T
- Down (1,0)=3: 3 ≥ 1 ✅ → dfs(1,0, pacific, 1)
  - pacific[1][0] = T
  - Down (2,0)=2: 2 ≥ 3? NO → skip
  - Right (1,1)=2: 2 ≥ 3? NO → skip
  - Up (0,0): already T → skip
  - Left: out of bounds → skip
- Right (0,1)=2: 2 ≥ 1 ✅ → dfs(0,1, pacific, 1)
  - pacific[0][1] = T
  - Right (0,2)=2: 2 ≥ 2 ✅ → dfs(0,2, pacific, 2)
    - pacific[0][2] = T
    - Right (0,3)=3: 3 ≥ 2 ✅ → dfs(0,3, pacific, 2)
      - pacific[0][3] = T
      - Right (0,4)=5: 5 ≥ 3 ✅ → dfs(0,4, pacific, 3)
        - pacific[0][4] = T
        - Down (1,4)=4: 4 ≥ 5? NO → skip
        - Left (0,3): already T → skip
      - Down (1,3)=4: 4 ≥ 3 ✅ → dfs(1,3, pacific, 3)
        - pacific[1][3] = T
        - Right (1,4)=4: 4 ≥ 4 ✅ → dfs(1,4, pacific, 4)
          - pacific[1][4] = T
          - Down (2,4)=1: 1 ≥ 4? NO → skip
          - Left (1,3): already T → skip
        - Down (2,3)=3: 3 ≥ 4? NO → skip
        - Left (1,2)=3: 3 ≥ 4? NO → skip
      - Down (1,2)=3: 3 ≥ 3 ✅ → dfs(1,2, pacific, 3)
        - pacific[1][2] = T
        - Down (2,2)=5: 5 ≥ 3 ✅ → dfs(2,2, pacific, 3)
          - pacific[2][2] = T
          - Down (3,2)=1: 1 ≥ 5? NO → skip
          - Right (2,3)=3: 3 ≥ 5? NO → skip
          - Left (2,1)=4: 4 ≥ 5? NO → skip
          - Up (1,2): already T → skip
        - Right (1,3): already T → skip
        - Left (1,1)=2: 2 ≥ 3? NO → skip
    - Down (1,2): already T → skip
    - Left (0,1): already T → skip
  - Down (1,1)=2: 2 ≥ 2 ✅ → dfs(1,1, pacific, 2)
    - pacific[1][1] = T
    - Down (2,1)=4: 4 ≥ 2 ✅ → dfs(2,1, pacific, 2)
      - pacific[2][1] = T
      - Down (3,1)=7: 7 ≥ 4 ✅ → dfs(3,1, pacific, 4)
        - pacific[3][1] = T
        - Down (4,1)=1: 1 ≥ 7? NO → skip
        - Right (3,2)=1: 1 ≥ 7? NO → skip
        - Left (3,0)=6: 6 ≥ 7? NO → skip
      - Right (2,2): already T → skip
      - Left (2,0)=2: 2 ≥ 4? NO → skip
    - Right (1,2): already T → skip
    - Left (1,0): already T → skip
  - Left (0,0): already T → skip

**dfs(0, 1..4, pacific, ...):** All already marked T from above chain → all return immediately.

**Loop 2: Left column → `dfs(r, 0, pacific, heights[r][0])` for r = 0..4**

- dfs(0,0): already T → skip
- dfs(1,0): already T → skip
- dfs(2,0, pacific, 2): height=2
  - pacific[2][0] = T
  - Down (3,0)=6: 6 ≥ 2 ✅ → dfs(3,0, pacific, 2)
    - pacific[3][0] = T
    - Down (4,0)=5: 5 ≥ 6? NO → skip
    - Right (3,1): already T → skip
  - Right (2,1): already T → skip
  - Up (1,0): already T → skip
- dfs(3,0): already T → skip
- dfs(4,0, pacific, 5): height=5
  - pacific[4][0] = T
  - Right (4,1)=1: 1 ≥ 5? NO → skip
  - Up (3,0): already T → skip

**Pacific grid after Phase 1:**
```
pacific = [[T, T, T, T, T],
           [T, T, T, T, T],
           [T, T, T, F, F],
           [T, T, F, F, F],
           [T, F, F, F, F]]
```

---

#### Phase 2: Atlantic DFS (from bottom row and right column)

**Loop 1: Bottom row → `dfs(4, c, atlantic, heights[4][c])` for c = 0..4**

**dfs(4, 0, atlantic, 5):** height=5
- atlantic[4][0] = T
- Up (3,0)=6: 6 ≥ 5 ✅ → dfs(3,0, atlantic, 5)
  - atlantic[3][0] = T
  - Up (2,0)=2: 2 ≥ 6? NO → skip
  - Right (3,1)=7: 7 ≥ 6 ✅ → dfs(3,1, atlantic, 6)
    - atlantic[3][1] = T
    - Up (2,1)=4: 4 ≥ 7? NO → skip
    - Right (3,2)=1: 1 ≥ 7? NO → skip
    - Down (4,1)=1: 1 ≥ 7? NO → skip
  - Down (4,0): already T → skip
- Right (4,1)=1: 1 ≥ 5? NO → skip

**dfs(4, 1, atlantic, 1):** height=1
- atlantic[4][1] = T
- Up (3,1): already T → skip
- Right (4,2)=1: 1 ≥ 1 ✅ → dfs(4,2, atlantic, 1)
  - atlantic[4][2] = T
  - Up (3,2)=1: 1 ≥ 1 ✅ → dfs(3,2, atlantic, 1)
    - atlantic[3][2] = T
    - Up (2,2)=5: 5 ≥ 1 ✅ → dfs(2,2, atlantic, 1)
      - atlantic[2][2] = T
      - Up (1,2)=3: 3 ≥ 5? NO → skip
      - Right (2,3)=3: 3 ≥ 5? NO → skip
      - Left (2,1)=4: 4 ≥ 5? NO → skip
      - Down (3,2): already T → skip
    - Right (3,3)=4: 4 ≥ 1 ✅ → dfs(3,3, atlantic, 1)
      - atlantic[3][3] = T
      - Up (2,3)=3: 3 ≥ 4? NO → skip
      - Right (3,4)=5: 5 ≥ 4 ✅ → dfs(3,4, atlantic, 4)
        - atlantic[3][4] = T
        - Up (2,4)=1: 1 ≥ 5? NO → skip
        - Left (3,3): already T → skip
      - Down (4,3)=2: 2 ≥ 4? NO → skip
      - Left (3,2): already T → skip
    - Left (3,1): already T → skip
    - Down (4,2): already T → skip
  - Right (4,3)=2: 2 ≥ 1 ✅ → dfs(4,3, atlantic, 1)
    - atlantic[4][3] = T
    - Up (3,3): already T → skip
    - Right (4,4)=4: 4 ≥ 2 ✅ → dfs(4,4, atlantic, 2)
      - atlantic[4][4] = T
      - Up (3,4): already T → skip
      - Left (4,3): already T → skip
    - Left (4,2): already T → skip
  - Left (4,1): already T → skip
- Left (4,0): already T → skip

**dfs(4, 2..4):** Already marked T → skip

**Loop 2: Right column → `dfs(r, 4, atlantic, heights[r][4])` for r = 0..4**

- dfs(0, 4, atlantic, 5): height=5
  - atlantic[0][4] = T
  - Down (1,4)=4: 4 ≥ 5? NO → skip
  - Left (0,3)=3: 3 ≥ 5? NO → skip
- dfs(1, 4, atlantic, 4): height=4
  - atlantic[1][4] = T
  - Up (0,4): already T → skip
  - Down (2,4)=1: 1 ≥ 4? NO → skip
  - Left (1,3)=4: 4 ≥ 4 ✅ → dfs(1,3, atlantic, 4)
    - atlantic[1][3] = T
    - Up (0,3)=3: 3 ≥ 4? NO → skip
    - Down (2,3)=3: 3 ≥ 4? NO → skip
    - Left (1,2)=3: 3 ≥ 4? NO → skip
    - Right (1,4): already T → skip
- dfs(2, 4, atlantic, 1): height=1
  - atlantic[2][4] = T
  - Up (1,4): already T → skip
  - Down (3,4): already T → skip
  - Left (2,3)=3: 3 ≥ 1 ✅ → dfs(2,3, atlantic, 1)
    - atlantic[2][3] = T
    - Up (1,3): already T → skip
    - Left (2,2): already T → skip
    - Down (3,3): already T → skip
    - Right (2,4): already T → skip
- dfs(3, 4): already T → skip
- dfs(4, 4): already T → skip

**Atlantic grid after Phase 2:**
```
atlantic = [[F, F, F, F, T],
            [F, F, F, T, T],
            [F, F, T, T, T],
            [T, T, T, T, T],
            [T, T, T, T, T]]
```

---

#### Phase 3: Find intersection

```
pacific  = [[T, T, T, T, T],    atlantic = [[F, F, F, F, T],
            [T, T, T, T, T],                [F, F, F, T, T],
            [T, T, T, F, F],                [F, F, T, T, T],
            [T, T, F, F, F],                [T, T, T, T, T],
            [T, F, F, F, F]]                [T, T, T, T, T]]

Both TRUE:
(0,4): P=T, A=T ✅
(1,3): P=T, A=T ✅
(1,4): P=T, A=T ✅
(2,2): P=T, A=T ✅
(3,0): P=T, A=T ✅
(3,1): P=T, A=T ✅
(4,0): P=T, A=T ✅
```

**Output:** `[[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]]` ✅

---

### Optimized Solution Dry Run — Example 2

```
heights = [[1]]
m = 1, n = 1
```

**Pacific DFS:**
- dfs(0, 0, pacific, 1): pacific[0][0] = T. No valid neighbors.
- dfs(0, 0, pacific, 1): already T → skip (from left column loop)

**Atlantic DFS:**
- dfs(0, 0, atlantic, 1): atlantic[0][0] = T. No valid neighbors.
- dfs(0, 0, atlantic, 1): already T → skip

**Intersection:** pacific[0][0]=T AND atlantic[0][0]=T → `[[0,0]]` ✅

---

### Optimized Solution Time and Space Complexity

**Time Complexity: O(m × n)**
- Pacific DFS visits each cell at most once (once marked `true`, we skip it). Same for Atlantic DFS.
- Total work: 2 × (m × n) = **O(m × n)**
- **How we arrived at this:** The `ocean[r][c]` check acts as a visited guard. Each cell is marked `true` at most once per ocean. Once marked, it's never processed again. So across all DFS calls for one ocean, total cells processed ≤ m×n.

**Space Complexity: O(m × n)**
- Two boolean matrices of size m×n: **O(m × n)**
- Recursion stack: at most **O(m × n)** deep in the worst case (all cells in one chain)
- **How we arrived at this:** The two grids dominate. The recursion depth is bounded by the longest path, which is at most m×n.

> **Brute Force vs Optimized:**
> - Brute force: O((m×n)²) time — runs DFS from EVERY cell
> - Optimized: O(m×n) time — runs DFS only from BORDER cells, visits each cell at most twice
> - Space is O(m×n) for both, but optimized avoids creating new visited sets per cell

---

### Brute Force — Iterative BFS (Top-Down: flow downhill from each cell)

**Same logic as recursive brute force**, but uses a **queue** instead of recursion. For each cell, run BFS going downhill and check if any Pacific and Atlantic border cells are reached.

### Brute Force Code (Iterative BFS)

```js
var pacificAtlantic = function (heights) {
    const m = heights.length;
    const n = heights[0].length;
    const result = [];
    const directions = [[0, 1], [0, -1], [1, 0], [-1, 0]];

    const bfs = (startR, startC) => {
        let pacific = false;
        let atlantic = false;
        const visited = new Set();
        const queue = [[startR, startC]];
        visited.add(`${startR},${startC}`);

        while (queue.length > 0) {
            const [r, c] = queue.shift();

            if (r === 0 || c === 0) pacific = true;
            if (r === m - 1 || c === n - 1) atlantic = true;

            if (pacific && atlantic) return true;

            for (const [dr, dc] of directions) {
                const nr = r + dr;
                const nc = c + dc;

                if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
                if (visited.has(`${nr},${nc}`)) continue;
                if (heights[nr][nc] > heights[r][c]) continue;

                visited.add(`${nr},${nc}`);
                queue.push([nr, nc]);
            }
        }

        return pacific && atlantic;
    };

    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            if (bfs(r, c)) result.push([r, c]);
        }
    }

    return result;
};
```

### Brute Force Iterative BFS Code Explanation

```js
const bfs = (startR, startC) => {
```
- BFS function for a single starting cell. Returns `true` if both oceans are reachable.

---

```js
    let pacific = false;
    let atlantic = false;
    const visited = new Set();
    const queue = [[startR, startC]];
    visited.add(`${startR},${startC}`);
```
- Initialize ocean flags, visited set, and queue with the starting cell.

---

```js
    while (queue.length > 0) {
        const [r, c] = queue.shift();
```
- BFS loop: dequeue front element (FIFO).

---

```js
        if (r === 0 || c === 0) pacific = true;
        if (r === m - 1 || c === n - 1) atlantic = true;

        if (pacific && atlantic) return true;
```
- Check if current cell is on any ocean border. If both reached → **early return true**.

---

```js
        for (const [dr, dc] of directions) {
            const nr = r + dr;
            const nc = c + dc;

            if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
            if (visited.has(`${nr},${nc}`)) continue;
            if (heights[nr][nc] > heights[r][c]) continue;

            visited.add(`${nr},${nc}`);
            queue.push([nr, nc]);
        }
```
- For each valid neighbor: skip out-of-bounds, visited, or **uphill** cells. Otherwise enqueue.

---

```js
    return pacific && atlantic;
```
- After BFS finishes, return whether both oceans were reached.

---

```js
for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
        if (bfs(r, c)) result.push([r, c]);
    }
}
```
- Run BFS from every cell. If it returns `true`, add cell to result.

---

### Brute Force Iterative BFS Dry Run — Example 1

```
heights = [[1,2,2,3,5],
           [3,2,3,4,4],
           [2,4,5,3,1],
           [6,7,1,4,5],
           [5,1,1,2,4]]
```

**Cell (0,4): height = 5**

```
queue = [[0,4]], visited = {"0,4"}
```

| Step | Dequeue | Border Check | pacific | atlantic | Enqueue neighbors |
|------|---------|-------------|---------|----------|-------------------|
| 1 | (0,4) | r=0 → P. c=4=n-1 → A | T | T | **Early return true** ✅ |

**IN RESULT** ✅

---

**Cell (2,2): height = 5**

```
queue = [[2,2]], visited = {"2,2"}
```

| Step | Dequeue | Height | Border? | Neighbors (height ≤ current, unvisited) | Enqueue |
|------|---------|--------|---------|------------------------------------------|---------|
| 1 | (2,2) h=5 | — | No | (2,3)=3 ✅, (2,1)=4 ✅, (1,2)=3 ✅, (3,2)=1 ✅ | [(2,3),(2,1),(1,2),(3,2)] |
| 2 | (2,3) h=3 | — | No | (2,4)=1 ✅, (1,3)=4? 4>3 skip, (3,3)=4? 4>3 skip | [(2,1),(1,2),(3,2),(2,4)] |
| 3 | (2,1) h=4 | — | No | (2,0)=2 ✅, (1,1)=2 ✅, (3,1)=7? 7>4 skip | [(1,2),(3,2),(2,4),(2,0),(1,1)] |
| 4 | (1,2) h=3 | — | No | (0,2)=2 ✅, (1,1) visited, (1,3)=4? 4>3 skip | [(3,2),(2,4),(2,0),(1,1),(0,2)] |
| 5 | (3,2) h=1 | — | No | (4,2)=1 ✅, (3,1)=7? 7>1 skip, (3,3)=4? 4>1 skip | [...,(4,2)] |
| 6 | (2,4) h=1 | c=4=n-1 → A | F | **T** | (3,4)=5? 5>1 skip, (1,4)=4? 4>1 skip | |
| 7 | (2,0) h=2 | c=0 → P | **T** | T | **Both true → early return true** ✅ |

**IN RESULT** ✅

---

**Cell (1,1): height = 2 — NOT in result**

```
queue = [[1,1]], visited = {"1,1"}
```

| Step | Dequeue | Height | Border? | Neighbors (height ≤ 2, unvisited) |
|------|---------|--------|---------|--------------------------------------|
| 1 | (1,1) h=2 | No | (0,1)=2 ✅ | → enqueue (0,1) |
| 2 | (0,1) h=2 | r=0 → P=T | (0,0)=1 ✅, (0,2)=2 ✅ | → enqueue both |
| 3 | (0,0) h=1 | r=0,c=0 → P=T (already) | No new valid neighbors (all > 1) |
| 4 | (0,2) h=2 | r=0 → P=T (already) | (0,3)=3? 3>2 skip. No valid neighbors |

Queue empty. `pacific = true, atlantic = false` → return false → **NOT in result** ❌

---

### Brute Force Iterative BFS Dry Run — Example 2

```
heights = [[1]]
```

**Cell (0,0):**
- queue = [[0,0]], dequeue (0,0): r=0→P=T, c=0=n-1→A=T. Both true → return true ✅

**Output:** `[[0,0]]` ✅

---

### Brute Force Iterative BFS Time and Space Complexity

**Time: O((m × n)²)** — Same as recursive brute force. BFS from each of m×n cells, each BFS visits up to m×n cells.

**Space: O(m × n)** — Queue and visited set each hold up to m×n entries. No recursion stack needed (advantage of iterative).

---

### Optimized Solution — Iterative BFS (Bottom-Up: flow uphill from ocean borders)

**Same logic as recursive optimized**, but uses a **queue** instead of recursion. Start BFS from all Pacific border cells simultaneously, then from all Atlantic border cells.

### Optimized Solution Code (Iterative BFS)

```js
var pacificAtlantic = function (heights) {
    const m = heights.length;
    const n = heights[0].length;
    const pacific = Array.from({ length: m }, () => Array(n).fill(false));
    const atlantic = Array.from({ length: m }, () => Array(n).fill(false));
    const result = [];
    const directions = [[0, 1], [0, -1], [1, 0], [-1, 0]];

    const bfs = (queue, ocean) => {
        while (queue.length > 0) {
            const [r, c] = queue.shift();

            for (const [dr, dc] of directions) {
                const nr = r + dr;
                const nc = c + dc;

                if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
                if (ocean[nr][nc]) continue;
                if (heights[nr][nc] < heights[r][c]) continue;

                ocean[nr][nc] = true;
                queue.push([nr, nc]);
            }
        }
    };

    const pacificQueue = [];
    const atlanticQueue = [];

    for (let c = 0; c < n; c++) {
        pacific[0][c] = true;
        pacificQueue.push([0, c]);
        atlantic[m - 1][c] = true;
        atlanticQueue.push([m - 1, c]);
    }

    for (let r = 0; r < m; r++) {
        pacific[r][0] = true;
        pacificQueue.push([r, 0]);
        atlantic[r][n - 1] = true;
        atlanticQueue.push([r, n - 1]);
    }

    bfs(pacificQueue, pacific);
    bfs(atlanticQueue, atlantic);

    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            if (pacific[r][c] && atlantic[r][c]) {
                result.push([r, c]);
            }
        }
    }

    return result;
};
```

### Optimized Iterative BFS Code Explanation

```js
const bfs = (queue, ocean) => {
```
- BFS function takes an initial queue (all border cells for one ocean) and the ocean grid to fill.

---

```js
    while (queue.length > 0) {
        const [r, c] = queue.shift();
```
- Dequeue front cell (FIFO order).

---

```js
        for (const [dr, dc] of directions) {
            const nr = r + dr;
            const nc = c + dc;

            if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
            if (ocean[nr][nc]) continue;
            if (heights[nr][nc] < heights[r][c]) continue;

            ocean[nr][nc] = true;
            queue.push([nr, nc]);
        }
```
- For each neighbor: skip out-of-bounds, already-visited (`ocean[nr][nc]` is true), or **downhill** cells (reverse flow — we only go uphill). If valid, mark as reachable and enqueue.

---

```js
const pacificQueue = [];
const atlanticQueue = [];

for (let c = 0; c < n; c++) {
    pacific[0][c] = true;
    pacificQueue.push([0, c]);
    atlantic[m - 1][c] = true;
    atlanticQueue.push([m - 1, c]);
}

for (let r = 0; r < m; r++) {
    pacific[r][0] = true;
    pacificQueue.push([r, 0]);
    atlantic[r][n - 1] = true;
    atlanticQueue.push([r, n - 1]);
}
```
- **Seed the queues**: Add all Pacific border cells (top row + left col) to `pacificQueue` and mark them true. Add all Atlantic border cells (bottom row + right col) to `atlanticQueue` and mark them true. This is **multi-source BFS** — we start from ALL border cells at once.

---

```js
bfs(pacificQueue, pacific);
bfs(atlanticQueue, atlantic);
```
- Run BFS for each ocean. After this, `pacific[r][c]` and `atlantic[r][c]` tell us which cells can reach each ocean.

---

```js
for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
        if (pacific[r][c] && atlantic[r][c]) {
            result.push([r, c]);
        }
    }
}
```
- Collect cells reachable from both oceans.

---

### Optimized Iterative BFS Dry Run — Example 1

```
heights = [[1,2,2,3,5],
           [3,2,3,4,4],
           [2,4,5,3,1],
           [6,7,1,4,5],
           [5,1,1,2,4]]

m = 5, n = 5
```

#### Seeding the queues

**Pacific queue** (top row + left col, mark as T):
- Top row: (0,0), (0,1), (0,2), (0,3), (0,4)
- Left col: (0,0)dup, (1,0), (2,0), (3,0), (4,0)
- Queue: [(0,0),(0,1),(0,2),(0,3),(0,4),(1,0),(2,0),(3,0),(4,0)]

**Atlantic queue** (bottom row + right col, mark as T):
- Bottom row: (4,0), (4,1), (4,2), (4,3), (4,4)
- Right col: (0,4), (1,4), (2,4), (3,4), (4,4)dup
- Queue: [(4,0),(4,1),(4,2),(4,3),(4,4),(0,4),(1,4),(2,4),(3,4)]

```
pacific (after seeding):          atlantic (after seeding):
[[T, T, T, T, T],                [[F, F, F, F, F],
 [T, F, F, F, F],                 [F, F, F, F, T],
 [T, F, F, F, F],                 [F, F, F, F, T],
 [T, F, F, F, F],                 [F, F, F, F, T],
 [T, F, F, F, F]]                 [T, T, T, T, T]]
```

---

#### Pacific BFS

| Step | Dequeue | Height | Neighbors (height ≥ current, unvisited) | Mark & Enqueue |
|------|---------|--------|----------------------------------------|----------------|
| 1 | (0,0) h=1 | (1,0) already T. (0,1) already T | — |
| 2 | (0,1) h=2 | (1,1)=2: 2≥2 ✅ | (1,1) → T |
| 3 | (0,2) h=2 | (1,2)=3: 3≥2 ✅ | (1,2) → T |
| 4 | (0,3) h=3 | (1,3)=4: 4≥3 ✅ | (1,3) → T |
| 5 | (0,4) h=5 | (1,4)=4: 4≥5? NO | — |
| 6 | (1,0) h=3 | (2,0)=2: already T. (1,1)=2: 2≥3? NO | — |
| 7 | (2,0) h=2 | (3,0)=6: 6≥2 ✅, (2,1)=4: 4≥2 ✅ | (3,0)→T, (2,1)→T |
| 8 | (3,0) h=6 | (4,0) already T. (3,1)=7: 7≥6 ✅ | (3,1) → T |
| 9 | (4,0) h=5 | (3,0) already T. (4,1)=1: 1≥5? NO | — |
| 10 | (1,1) h=2 | (2,1) already T. (1,2) already T. (0,1) already T. (1,0) already T | — |
| 11 | (1,2) h=3 | (2,2)=5: 5≥3 ✅. (1,3) already T. (0,2) already T. (1,1) already T | (2,2) → T |
| 12 | (1,3) h=4 | (1,4)=4: 4≥4 ✅. (2,3)=3: 3≥4? NO. (0,3) already T. (1,2) already T | (1,4) → T |
| 13 | (3,0) already processed | — | — |
| 14 | (2,1) h=4 | (3,1) already T. (2,2) already T. (1,1) already T. (2,0) already T | — |
| 15 | (3,1) h=7 | (4,1)=1: NO. (3,2)=1: NO. (2,1) already T. (3,0) already T | — |
| 16 | (2,2) h=5 | (3,2)=1: NO. (2,3)=3: NO. (1,2) already T. (2,1) already T | — |
| 17 | (1,4) h=4 | (2,4)=1: NO. (0,4) already T. (1,3) already T | — |

Queue empty.

**Pacific grid after BFS:**
```
pacific = [[T, T, T, T, T],
           [T, T, T, T, T],
           [T, T, T, F, F],
           [T, T, F, F, F],
           [T, F, F, F, F]]
```

---

#### Atlantic BFS

| Step | Dequeue | Height | Neighbors (height ≥ current, unvisited) | Mark & Enqueue |
|------|---------|--------|----------------------------------------|----------------|
| 1 | (4,0) h=5 | (3,0)=6: 6≥5 ✅ | (3,0) → T |
| 2 | (4,1) h=1 | (3,1)=7: 7≥1 ✅ | (3,1) → T |
| 3 | (4,2) h=1 | (3,2)=1: 1≥1 ✅ | (3,2) → T |
| 4 | (4,3) h=2 | (3,3)=4: 4≥2 ✅ | (3,3) → T |
| 5 | (4,4) h=4 | (3,4)=5: 5≥4 ✅ | (3,4) → T |
| 6 | (0,4) h=5 | (1,4) already T. (0,3)=3: 3≥5? NO | — |
| 7 | (1,4) h=4 | (0,4) already T. (2,4) already T. (1,3)=4: 4≥4 ✅ | (1,3) → T |
| 8 | (2,4) h=1 | (1,4) already T. (3,4) already T. (2,3)=3: 3≥1 ✅ | (2,3) → T |
| 9 | (3,4) h=5 | (2,4) already T. (4,4) already T. (3,3) already T | — |
| 10 | (3,0) h=6 | (2,0)=2: NO. (4,0) already T. (3,1) already T | — |
| 11 | (3,1) h=7 | (2,1)=4: NO. (4,1) already T. (3,0) already T. (3,2) already T | — |
| 12 | (3,2) h=1 | (2,2)=5: 5≥1 ✅. (4,2) already T. (3,1) already T. (3,3) already T | (2,2) → T |
| 13 | (3,3) h=4 | (2,3) already T. (3,4) already T. (3,2) already T. (4,3) already T | — |
| 14 | (3,4) already processed | — | — |
| 15 | (1,3) h=4 | (0,3)=3: NO. (2,3) already T. (1,4) already T. (1,2)=3: NO | — |
| 16 | (2,3) h=3 | (1,3) already T. (2,2) already T. (2,4) already T. (3,3) already T | — |
| 17 | (2,2) h=5 | (1,2)=3: NO. (2,1)=4: NO. (2,3) already T. (3,2) already T | — |

Queue empty.

**Atlantic grid after BFS:**
```
atlantic = [[F, F, F, F, T],
            [F, F, F, T, T],
            [F, F, T, T, T],
            [T, T, T, T, T],
            [T, T, T, T, T]]
```

---

#### Intersection

```
pacific  = [[T, T, T, T, T],    atlantic = [[F, F, F, F, T],
            [T, T, T, T, T],                [F, F, F, T, T],
            [T, T, T, F, F],                [F, F, T, T, T],
            [T, T, F, F, F],                [T, T, T, T, T],
            [T, F, F, F, F]]                [T, T, T, T, T]]

(r,c) where BOTH are T:
(0,4), (1,3), (1,4), (2,2), (3,0), (3,1), (4,0)
```

**Output:** `[[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]]` ✅

---

### Optimized Iterative BFS Dry Run — Example 2

```
heights = [[1]]
m = 1, n = 1
```

**Pacific queue seed:** (0,0) → pacific[0][0]=T
**Atlantic queue seed:** (0,0) → atlantic[0][0]=T

BFS: No valid neighbors for either ocean (1x1 grid).

**Intersection:** pacific[0][0]=T AND atlantic[0][0]=T → `[[0,0]]` ✅

---

### Optimized Iterative BFS Time and Space Complexity

**Time: O(m × n)** — Same as recursive optimized. Multi-source BFS from border cells, each cell visited at most once per ocean.

**Space: O(m × n)** — Two boolean grids + queue can hold up to m×n entries. No recursion stack (advantage over recursive version).

---

### Summary Table

| Approach | Traversal | Direction | Time | Space |
|----------|-----------|-----------|------|-------|
| Brute Force (Recursive DFS) | DFS | Top-down (downhill from each cell) | O((m×n)²) | O(m×n) |
| Brute Force (Iterative BFS) | BFS | Top-down (downhill from each cell) | O((m×n)²) | O(m×n) |
| Optimized (Recursive DFS) | DFS | Bottom-up (uphill from ocean borders) | O(m×n) | O(m×n) |
| Optimized (Iterative BFS) | BFS | Bottom-up (uphill from ocean borders) | O(m×n) | O(m×n) |