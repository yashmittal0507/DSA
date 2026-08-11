# 305. Number of Islands II

**Difficulty:** Hard &nbsp; | &nbsp; **Pattern:** Union-Find (Disjoint Set Union) &nbsp; | &nbsp; **Companies:** Google, Amazon, Meta, Microsoft

---

## 1. Problem Statement

You are given an empty 2D binary grid of size `m x n`. The grid represents a map where `0`s represent water and `1`s represent land. Initially, **all** the cells of grid are water cells (i.e., all the cells are `0`s).

We may perform an `addLand` operation which turns the water at position `(row, col)` into a land. You are given an array of positions `positions` where `positions[i] = [ri, ci]` is the position `(ri, ci)` at which we should operate the `i-th` addLand operation.

Return an array of integers `answer` where `answer[i]` is the **number of islands** after turning the cell `(ri, ci)` into a land.

An **island** is surrounded by water and is formed by connecting adjacent lands horizontally or vertically. You may assume all four edges of the grid are surrounded by water.

### Constraints

- `1 <= m, n <= 10⁴`
- `1 <= positions.length <= 10⁴`
- `0 <= ri < m`
- `0 <= ci < n`

### Follow-up

Could you solve it in **O(k log(mn))** time where `k` is the length of `positions`?

---

## 2. Understanding the Problem (Plain English)

### The Setup

Imagine you have a huge ocean (all water, a grid of 0s). One by one, new land cells rise out of the ocean. After each new piece of land appears, you need to count how many **separate islands** exist.

### What's an Island?

An island is a group of land cells (`1`s) connected **horizontally or vertically** (not diagonally). If two land cells touch each other up/down/left/right, they belong to the **same** island.

### What's Asked?

After **each** `addLand` operation, return the total number of islands. You return an array where each element corresponds to the island count after that operation.

### Simple Analogy

Think of a game where you're placing tiles on a blue (water) board. Each time you place a tile:
1. If the tile is **alone** (no neighboring tiles) → you've created a **new island**, count goes **UP by 1**
2. If the tile is **next to exactly one existing island** → it just **extends** that island, count stays the **same**
3. If the tile is **between two or more separate islands** → it **merges** them together, count goes **DOWN**

### Important Notes

- The same position **might be given twice** — if land already exists there, the count doesn't change
- The grid can be very large (10⁴ × 10⁴), so we can't afford to re-scan the entire grid after each operation
- This is essentially a **dynamic connectivity** problem — perfect for Union-Find!

---

## 3. Examples from LeetCode

### Example 1

```
Input: m = 3, n = 3
positions = [[0,0], [0,1], [1,2], [2,1]]
Output: [1, 1, 2, 3]
```

**Explanation:**

```
Initially:  After [0,0]:  After [0,1]:  After [1,2]:  After [2,1]:
 0 0 0       1 0 0         1 1 0         1 1 0         1 1 0
 0 0 0       0 0 0         0 0 0         0 0 1         0 0 1
 0 0 0       0 0 0         0 0 0         0 0 0         0 1 0

Islands: 0   Islands: 1   Islands: 1   Islands: 2   Islands: 3
```

Step-by-step:
1. `[0,0]` → land appears at (0,0). No neighbors → **new island**. Count = **1**
2. `[0,1]` → land appears at (0,1). Neighbor (0,0) is land → **merges** with that island. Count = **1**
3. `[1,2]` → land appears at (1,2). No land neighbors → **new island**. Count = **2**
4. `[2,1]` → land appears at (2,1). No land neighbors → **new island**. Count = **3**

### Example 2

```
Input: m = 1, n = 1
positions = [[0,0]]
Output: [1]
```

**Explanation:** Single cell becomes land → 1 island.

---

## 4. Building Intuition — Why Union-Find?

### First Thought: Re-run BFS/DFS Each Time

After each `addLand`, you could scan the entire grid with BFS/DFS and count islands from scratch. But that's slow:

```
k operations × (m × n) per scan = O(k × m × n)
```

With k up to 10⁴ and m×n up to 10⁸, this is way too slow.

### The Key Insight: We Need Incremental Updates

Instead of recounting everything, we should **update** the count:

1. **Adding a land cell:** Count goes up by 1 (new potential island)
2. **Check 4 neighbors:** For each neighbor that's already land:
   - If they belong to **different** islands → **merge** them → count goes **down by 1**
   - If they belong to the **same** island → do nothing

### What Data Structure Supports "Merge" and "Find Same Group"?

**Union-Find (Disjoint Set Union)!**

- `find(x)` — tells us which island a cell belongs to → O(α(n)) ≈ O(1)
- `union(x, y)` — merges two islands into one → O(α(n)) ≈ O(1)

### Walking Through the Intuition with Example 1

```
Grid: 3×3, positions = [[0,0], [0,1], [1,2], [2,1]]

Step 1: Add (0,0)
  ┌───┬───┬───┐
  │ 1 │   │   │   No land neighbors.
  ├───┼───┼───┤   New island! count = 1
  │   │   │   │
  ├───┼───┼───┤
  │   │   │   │
  └───┴───┴───┘

Step 2: Add (0,1)
  ┌───┬───┬───┐
  │ 1 │ 1 │   │   Neighbor (0,0) is land!
  ├───┼───┼───┤   count++ → 2, then merge with (0,0) → count-- → 1
  │   │   │   │   Net: count = 1
  ├───┼───┼───┤
  │   │   │   │
  └───┴───┴───┘

Step 3: Add (1,2)
  ┌───┬───┬───┐
  │ 1 │ 1 │   │   No land neighbors.
  ├───┼───┼───┤   New island! count = 2
  │   │   │ 1 │
  ├───┼───┼───┤
  │   │   │   │
  └───┴───┴───┘

Step 4: Add (2,1)
  ┌───┬───┬───┐
  │ 1 │ 1 │   │   No land neighbors.
  ├───┼───┼───┤   New island! count = 3
  │   │   │ 1 │
  ├───┼───┼───┤
  │   │ 1 │   │
  └───┴───┴───┘
```

Notice how in Step 2, adding land **between** two potential islands could merge them. The Union-Find tracks which cells are connected.

---

## 5. Approach 1: Brute Force — BFS Recount After Each Operation

### The Idea

1. Maintain the grid
2. After each `addLand` operation, mark the cell as land
3. Run a full BFS/DFS to count all islands from scratch
4. Record the count

This is the most straightforward approach — just reuse the "Number of Islands" solution repeatedly.

### Algorithm (Step by Step)

```
1. Create an m×n grid initialized with all 0s
2. For each position [r, c] in positions:
     a. Set grid[r][c] = 1
     b. Run BFS/DFS on the ENTIRE grid to count islands:
        - Initialize count = 0
        - Create a visited set
        - For every cell (i, j) in the grid:
            If grid[i][j] === 1 AND not visited:
              count++
              BFS/DFS from (i, j) to mark all connected land as visited
     c. Add count to the result array
3. Return result array
```

### Code — Brute Force (JavaScript)

```javascript
/**
 * @param {number} m
 * @param {number} n
 * @param {number[][]} positions
 * @return {number[]}
 */
var numIslands2 = function(m, n, positions) {
    const grid = Array.from({ length: m }, () => new Array(n).fill(0));
    const result = [];
    const directions = [[0, 1], [0, -1], [1, 0], [-1, 0]];

    for (const [r, c] of positions) {
        grid[r][c] = 1;

        // Count islands from scratch using BFS
        let count = 0;
        const visited = Array.from({ length: m }, () => new Array(n).fill(false));

        for (let i = 0; i < m; i++) {
            for (let j = 0; j < n; j++) {
                if (grid[i][j] === 1 && !visited[i][j]) {
                    count++;
                    // BFS from (i, j)
                    const queue = [[i, j]];
                    visited[i][j] = true;

                    while (queue.length > 0) {
                        const [x, y] = queue.shift();

                        for (const [dx, dy] of directions) {
                            const nx = x + dx;
                            const ny = y + dy;

                            if (
                                nx >= 0 && nx < m &&
                                ny >= 0 && ny < n &&
                                grid[nx][ny] === 1 &&
                                !visited[nx][ny]
                            ) {
                                visited[nx][ny] = true;
                                queue.push([nx, ny]);
                            }
                        }
                    }
                }
            }
        }

        result.push(count);
    }

    return result;
};
```

### Line-by-Line Explanation

| Line | What it does |
|---|---|
| `const grid = Array.from(...)` | Create an m×n grid filled with 0s (all water initially) |
| `const result = [];` | Array to store island count after each operation |
| `const directions = [...]` | The 4 directions: right, left, down, up |
| `for (const [r, c] of positions)` | Process each addLand operation one by one |
| `grid[r][c] = 1;` | Turn this water cell into land |
| `let count = 0;` | Reset island counter for this full scan |
| `const visited = Array.from(...)` | Fresh visited grid for each full scan |
| `for (let i = 0; ...) for (let j = 0; ...)` | Check every cell in the grid |
| `if (grid[i][j] === 1 && !visited[i][j])` | Found an unvisited land cell → new island found |
| `count++;` | Increment island counter |
| `const queue = [[i, j]];` | Start BFS from this cell |
| `visited[i][j] = true;` | Mark starting cell as visited |
| `while (queue.length > 0)` | BFS loop — process all cells in this island |
| `const [x, y] = queue.shift();` | Dequeue the front cell |
| `for (const [dx, dy] of directions)` | Check all 4 neighbors |
| `if (nx >= 0 && ... && !visited[nx][ny])` | Bounds check + land check + not visited |
| `visited[nx][ny] = true; queue.push(...)` | Mark neighbor visited and add to BFS queue |
| `result.push(count);` | Record island count after this operation |

---

## 6. Detailed Dry Run — Brute Force — Example 1

> [!TIP]
> **How to read this dry run:** After each addLand, we scan the entire grid with BFS to count islands from scratch. This is simple but slow.

### Input

```
m = 3, n = 3
positions = [[0,0], [0,1], [1,2], [2,1]]
```

### Initial Grid

```
0 0 0
0 0 0
0 0 0
```

---

### Operation 1: addLand(0, 0)

**Grid after:**
```
1 0 0
0 0 0
0 0 0
```

**Full BFS scan:**

| Cell | grid value | visited? | Action |
|---|---|---|---|
| (0,0) | 1 | No | New island! count = 1. BFS: neighbors (0,1)=0, (1,0)=0 → nothing to explore |
| (0,1) | 0 | — | Skip (water) |
| (0,2) | 0 | — | Skip |
| (1,0) | 0 | — | Skip |
| ... | 0 | — | Skip (all remaining cells are water) |

**Result: count = 1** → `result = [1]`

---

### Operation 2: addLand(0, 1)

**Grid after:**
```
1 1 0
0 0 0
0 0 0
```

**Full BFS scan:**

| Cell | grid value | visited? | Action |
|---|---|---|---|
| (0,0) | 1 | No | New island! count = 1. BFS from (0,0): |
| | | | → check (0,1): land + unvisited → visit, add to queue |
| | | | → check (1,0): water → skip |
| | | | Process (0,1): check (0,2)=water, (1,1)=water, (0,0)=visited → done |
| (0,1) | 1 | Yes | Already visited → skip |
| (0,2)-(2,2) | 0 | — | All water → skip |

**Result: count = 1** → `result = [1, 1]`

---

### Operation 3: addLand(1, 2)

**Grid after:**
```
1 1 0
0 0 1
0 0 0
```

**Full BFS scan:**

- Start BFS at (0,0) → visits (0,0), (0,1). **count = 1**
- Cell (1,2) = 1, unvisited → BFS from (1,2). Neighbors: (0,2)=0, (2,2)=0, (1,1)=0. **count = 2**

**Result: count = 2** → `result = [1, 1, 2]`

---

### Operation 4: addLand(2, 1)

**Grid after:**
```
1 1 0
0 0 1
0 1 0
```

**Full BFS scan:**

- BFS from (0,0) → visits (0,0), (0,1). **count = 1**
- BFS from (1,2) → visits (1,2). **count = 2**
- BFS from (2,1) → visits (2,1). **count = 3**

**Result: count = 3** → `result = [1, 1, 2, 3]`

---

### **Final Answer: `[1, 1, 2, 3]`** ✅

---

## 7. Brute Force — Time and Space Complexity

### Time Complexity: O(k × m × n)

**How did we arrive at this?**

```
For each of the k positions:
  - Mark the cell as land         → O(1)
  - Full BFS scan of entire grid  → O(m × n)

Total: k × O(m × n) = O(k × m × n)
```

With k = 10⁴ and m × n = 10⁸, this is 10¹² operations — way too slow!

### Space Complexity: O(m × n)

```
Grid:    O(m × n)
Visited: O(m × n) — recreated each scan
BFS queue: O(m × n) worst case

Total: O(m × n)
```

> [!IMPORTANT]
> This brute force approach is far too slow for the given constraints. We need Union-Find to do incremental updates in near-constant time per operation.

---

## 8. Approach 2: Optimized — Union-Find (Disjoint Set Union)

### The Idea

Instead of recounting all islands after each operation, **incrementally update** the count:

1. When we add a land cell → count goes **up by 1** (new potential island)
2. Check all 4 neighbors:
   - If a neighbor is **land** AND belongs to a **different** island → **union** them → count goes **down by 1**
   - If a neighbor is **land** AND belongs to the **same** island → do nothing (already connected)
3. Record the current count

### Why Union-Find Is Perfect Here

| Operation | What we need | Union-Find provides |
|---|---|---|
| "Which island does cell X belong to?" | Group membership | `find(x)` → O(α(n)) ≈ O(1) |
| "Merge island A and island B" | Group merging | `union(x, y)` → O(α(n)) ≈ O(1) |

### How We Map 2D Cells to Union-Find

Each cell `(r, c)` gets a unique ID: `id = r * n + c`

```
For a 3×3 grid:
  (0,0)=0  (0,1)=1  (0,2)=2
  (1,0)=3  (1,1)=4  (1,2)=5
  (2,0)=6  (2,1)=7  (2,2)=8
```

### Algorithm (Step by Step)

```
1. Initialize:
   - parent[] array of size m×n, all set to -1 (means "water")
   - rank[] array of size m×n, all set to 0
   - count = 0 (current number of islands)
   - result = []

2. For each position [r, c] in positions:
   a. Compute id = r * n + c
   b. If parent[id] !== -1:
        → Already land (duplicate position), push current count and skip
   c. Set parent[id] = id (make it its own parent = new island)
      Set rank[id] = 0
      count++ (one new island)
   d. For each direction (up, down, left, right):
        Compute neighbor id (nid)
        If neighbor is within bounds AND parent[nid] !== -1 (neighbor is land):
          If find(id) !== find(nid):
            → They belong to different islands
            → union(id, nid)
            → count-- (merged two islands into one)
   e. Push count to result

3. Return result
```

### Code — Optimized (JavaScript)

```javascript
/**
 * @param {number} m
 * @param {number} n
 * @param {number[][]} positions
 * @return {number[]}
 */
var numIslands2 = function(m, n, positions) {
    const parent = new Array(m * n).fill(-1);
    const rank = new Array(m * n).fill(0);
    const result = [];
    let count = 0;
    const directions = [[0, 1], [0, -1], [1, 0], [-1, 0]];

    function find(x) {
        if (parent[x] !== x) {
            parent[x] = find(parent[x]); // Path compression
        }
        return parent[x];
    }

    function union(x, y) {
        const rootX = find(x);
        const rootY = find(y);
        if (rootX === rootY) return false; // Already in same set

        // Union by rank
        if (rank[rootX] < rank[rootY]) {
            parent[rootX] = rootY;
        } else if (rank[rootX] > rank[rootY]) {
            parent[rootY] = rootX;
        } else {
            parent[rootY] = rootX;
            rank[rootX]++;
        }
        return true; // Merged two different sets
    }

    for (const [r, c] of positions) {
        const id = r * n + c;

        // If this cell is already land, skip (duplicate position)
        if (parent[id] !== -1) {
            result.push(count);
            continue;
        }

        // Make this cell its own island
        parent[id] = id;
        rank[id] = 0;
        count++;

        // Check all 4 neighbors
        for (const [dr, dc] of directions) {
            const nr = r + dr;
            const nc = c + dc;
            const nid = nr * n + nc;

            // If neighbor is in bounds AND is land
            if (nr >= 0 && nr < m && nc >= 0 && nc < n && parent[nid] !== -1) {
                // If they belong to different islands, merge them
                if (find(id) !== find(nid)) {
                    union(id, nid);
                    count--; // Two islands merged into one
                }
            }
        }

        result.push(count);
    }

    return result;
};
```

### Line-by-Line Explanation

| Line | What it does |
|---|---|
| `const parent = new Array(m * n).fill(-1);` | Initialize all cells as water (-1 means "not land yet"). Each cell can potentially become land. |
| `const rank = new Array(m * n).fill(0);` | Rank array for union by rank optimization. Keeps trees balanced. |
| `const result = [];` | Array to store the island count after each operation |
| `let count = 0;` | Running count of islands — updated incrementally |
| `const directions = [...]` | The 4 directions to check neighbors |
| `function find(x)` | Finds the root/representative of the set containing x |
| `if (parent[x] !== x)` | If x is not the root of its set... |
| `parent[x] = find(parent[x]);` | **Path compression**: point x directly to the root. This flattens the tree so future finds are O(1). |
| `return parent[x];` | Return the root of the set |
| `function union(x, y)` | Merges the sets containing x and y |
| `const rootX = find(x); const rootY = find(y);` | Find both roots |
| `if (rootX === rootY) return false;` | Already in the same set — no merge needed |
| `if (rank[rootX] < rank[rootY]) ...` | **Union by rank**: attach the shorter tree under the taller tree. Keeps the tree balanced. |
| `rank[rootX]++;` | If same rank, one becomes the root and its rank increases |
| `return true;` | Indicates we successfully merged two different sets |
| `const id = r * n + c;` | Convert 2D coordinate to 1D index |
| `if (parent[id] !== -1)` | This position was already turned to land → duplicate, skip |
| `parent[id] = id;` | Initialize as its own parent (new single-cell island) |
| `count++;` | One new island created |
| `for (const [dr, dc] of directions)` | Check all 4 neighbors |
| `const nid = nr * n + nc;` | Convert neighbor's 2D coordinate to 1D |
| `if (... && parent[nid] !== -1)` | Neighbor is within bounds AND is land |
| `if (find(id) !== find(nid))` | They belong to different islands |
| `union(id, nid); count--;` | Merge them → one fewer island |
| `result.push(count);` | Record current island count |

---

## 9. Detailed Dry Run — Optimized — Example 1

> [!TIP]
> **How to read this dry run:** For each addLand, we add a new island (count++), then check neighbors and merge if needed (count-- per merge). The Union-Find tracks which cells are connected.

### Input

```
m = 3, n = 3
positions = [[0,0], [0,1], [1,2], [2,1]]
```

### Initial State

```
parent = [-1, -1, -1, -1, -1, -1, -1, -1, -1]   (all water)
rank   = [ 0,  0,  0,  0,  0,  0,  0,  0,  0]
count  = 0

Cell-to-ID mapping:
  (0,0)=0  (0,1)=1  (0,2)=2
  (1,0)=3  (1,1)=4  (1,2)=5
  (2,0)=6  (2,1)=7  (2,2)=8
```

---

### Operation 1: addLand(0, 0)

```
id = 0 * 3 + 0 = 0

Step 1: parent[0] === -1? YES → new land
        parent[0] = 0 (self-parent)
        count = 0 + 1 = 1

Step 2: Check 4 neighbors of (0, 0):
  UP:    (-1, 0) → out of bounds ✗
  DOWN:  (1, 0)  → id=3, parent[3]=-1 → water ✗
  LEFT:  (0, -1) → out of bounds ✗
  RIGHT: (0, 1)  → id=1, parent[1]=-1 → water ✗

No merges needed.

count = 1 → result = [1]
```

```
parent = [0, -1, -1, -1, -1, -1, -1, -1, -1]
Grid:
  1 0 0
  0 0 0
  0 0 0
```

---

### Operation 2: addLand(0, 1)

```
id = 0 * 3 + 1 = 1

Step 1: parent[1] === -1? YES → new land
        parent[1] = 1
        count = 1 + 1 = 2

Step 2: Check 4 neighbors of (0, 1):
  UP:    (-1, 1) → out of bounds ✗
  DOWN:  (1, 1)  → id=4, parent[4]=-1 → water ✗
  LEFT:  (0, 0)  → id=0, parent[0]=0 → LAND! ✓
    find(1) = 1, find(0) = 0
    1 ≠ 0 → different islands! → union(1, 0)
      rank[1]=0, rank[0]=0 → same rank → parent[0] = 1, rank[1] = 1
    count = 2 - 1 = 1
  RIGHT: (0, 2)  → id=2, parent[2]=-1 → water ✗

count = 1 → result = [1, 1]
```

```
parent = [1, 1, -1, -1, -1, -1, -1, -1, -1]
         ↑  ↑
         └──┘  (0,0) and (0,1) are in the same set, root = 1

Grid:
  1 1 0
  0 0 0
  0 0 0
```

---

### Operation 3: addLand(1, 2)

```
id = 1 * 3 + 2 = 5

Step 1: parent[5] === -1? YES → new land
        parent[5] = 5
        count = 1 + 1 = 2

Step 2: Check 4 neighbors of (1, 2):
  UP:    (0, 2)  → id=2, parent[2]=-1 → water ✗
  DOWN:  (2, 2)  → id=8, parent[8]=-1 → water ✗
  LEFT:  (1, 1)  → id=4, parent[4]=-1 → water ✗
  RIGHT: (1, 3)  → out of bounds (3 ≥ n=3) ✗

No merges needed.

count = 2 → result = [1, 1, 2]
```

```
parent = [1, 1, -1, -1, -1, 5, -1, -1, -1]

Grid:
  1 1 0
  0 0 1
  0 0 0
```

---

### Operation 4: addLand(2, 1)

```
id = 2 * 3 + 1 = 7

Step 1: parent[7] === -1? YES → new land
        parent[7] = 7
        count = 2 + 1 = 3

Step 2: Check 4 neighbors of (2, 1):
  UP:    (1, 1)  → id=4, parent[4]=-1 → water ✗
  DOWN:  (3, 1)  → out of bounds (3 ≥ m=3) ✗
  LEFT:  (2, 0)  → id=6, parent[6]=-1 → water ✗
  RIGHT: (2, 2)  → id=8, parent[8]=-1 → water ✗

No merges needed.

count = 3 → result = [1, 1, 2, 3]
```

```
parent = [1, 1, -1, -1, -1, 5, -1, 7, -1]

Grid:
  1 1 0
  0 0 1
  0 1 0
```

---

### **Final Answer: `[1, 1, 2, 3]`** ✅

---

## 10. Detailed Dry Run — Optimized — Merging Example

> [!NOTE]
> Example 1 didn't fully showcase merging. Let's trace a case where merging happens more dramatically.

### Input

```
m = 3, n = 3
positions = [[0,0], [0,2], [1,1], [0,1]]
```

### Initial State

```
parent = [-1, -1, -1, -1, -1, -1, -1, -1, -1]
count = 0
```

---

**Operation 1: addLand(0, 0)** → id = 0

```
parent[0] = 0, count = 1
No land neighbors.
count = 1 → result = [1]

Grid:
  1 0 0
  0 0 0
  0 0 0
```

---

**Operation 2: addLand(0, 2)** → id = 2

```
parent[2] = 2, count = 2
No land neighbors (left is (0,1)=water, up/down/right out of bounds or water).
count = 2 → result = [1, 2]

Grid:
  1 0 1
  0 0 0
  0 0 0
```

---

**Operation 3: addLand(1, 1)** → id = 4

```
parent[4] = 4, count = 3
Neighbors: (0,1)=water, (2,1)=water, (1,0)=water, (1,2)=water.
count = 3 → result = [1, 2, 3]

Grid:
  1 0 1
  0 1 0
  0 0 0
```

---

**Operation 4: addLand(0, 1)** → id = 1 ← THE INTERESTING ONE!

```
parent[1] = 1, count = 3 + 1 = 4

Check neighbors:
  LEFT:  (0, 0) → id=0, parent[0]=0 → LAND!
    find(1)=1, find(0)=0 → DIFFERENT → union(1, 0)
    parent[0] = 1, rank[1] = 1
    count = 4 - 1 = 3

  RIGHT: (0, 2) → id=2, parent[2]=2 → LAND!
    find(1)=1, find(2)=2 → DIFFERENT → union(1, 2)
    parent[2] = 1, rank stays 1
    count = 3 - 1 = 2

  DOWN: (1, 1) → id=4, parent[4]=4 → LAND!
    find(1)=1, find(4)=4 → DIFFERENT → union(1, 4)
    parent[4] = 1
    count = 2 - 1 = 1

  UP: (-1, 1) → out of bounds ✗

count = 1 → result = [1, 2, 3, 1]
```

```
After: parent = [1, 1, 1, -1, 1, -1, -1, -1, -1]

All four land cells (0,0), (0,1), (0,2), (1,1) are now in ONE island!

Grid:
  1 1 1
  0 1 0
  0 0 0
```

> [!NOTE]
> Adding a single cell at (0,1) merged **three separate islands** into one! The count went from 3 → 4 (new cell) → 3 → 2 → 1 (three merges). This is the power of Union-Find — each merge is near-constant time.

---

## 11. Optimized — Time and Space Complexity

### Time Complexity: O(k × α(m × n)) ≈ O(k)

**How did we arrive at this?**

```
For each of the k positions:
  - Create a new island               → O(1)
  - Check 4 neighbors                 → O(4) = O(1)
  - For each land neighbor:
    - find() with path compression    → O(α(m×n))
    - union() with rank               → O(α(m×n))

α(m×n) is the inverse Ackermann function — effectively ≤ 5 for any
practical input size. So it's basically O(1).

Total: O(k × α(m×n)) ≈ O(k)
```

**What's α (inverse Ackermann)?**

The Ackermann function grows **absurdly fast** — faster than any exponential tower. Its inverse, α, grows **absurdly slowly**. For any number you'll ever encounter in practice (up to 2^65536), α(n) ≤ 5. So `find` and `union` are essentially O(1).

### Space Complexity: O(m × n)

```
parent array: O(m × n)
rank array:   O(m × n)
result array: O(k)

Total: O(m × n)
```

---

## 12. Handling the Duplicate Position Edge Case

What if the same position appears twice in `positions`?

```javascript
// In our code:
if (parent[id] !== -1) {
    result.push(count);
    continue;
}
```

If `parent[id] !== -1`, the cell is already land. We just push the current count and skip. No new island is created, no unions happen.

**Example:**

```
positions = [[0,0], [0,0], [0,1]]

Operation 1: addLand(0,0) → count = 1, result = [1]
Operation 2: addLand(0,0) → already land! → result = [1, 1]
Operation 3: addLand(0,1) → merges with (0,0) → count = 1, result = [1, 1, 1]
```

---

## 13. Iterative Find (Alternative)

If you prefer to avoid recursion (stack overflow risk for very large inputs):

```javascript
function find(x) {
    // Step 1: Find the root
    let root = x;
    while (parent[root] !== root) {
        root = parent[root];
    }

    // Step 2: Path compression (point all nodes directly to root)
    while (parent[x] !== root) {
        const next = parent[x];
        parent[x] = root;
        x = next;
    }

    return root;
}
```

This achieves the same path compression effect without recursion.

---

## 14. Common Mistakes & Edge Cases

### Common Mistakes

| Mistake | Why it's wrong |
|---|---|
| Not handling duplicate positions | Adding the same position twice would incorrectly increment the island count |
| Forgetting to check bounds before accessing neighbor | Array index out of bounds crash |
| Using `id = r + c` instead of `r * n + c` | Two different cells can map to the same id! (0,3) and (1,2) both give 3 |
| Not checking `find(id) !== find(nid)` before union | Without this check, you'd decrement count even when cells are already connected |
| Initializing parent to 0 instead of -1 | Can't distinguish "water" from "land cell at index 0" |

### Edge Cases

| Case | Input | Expected |
|---|---|---|
| Single cell grid | m=1, n=1, positions=[[0,0]] | [1] |
| Duplicate position | m=3, n=3, positions=[[0,0],[0,0]] | [1, 1] |
| All cells filled | m=2, n=2, positions=[[0,0],[0,1],[1,0],[1,1]] | [1, 1, 1, 1] |
| Linear chain | m=1, n=5, positions=[[0,0],[0,4],[0,2],[0,1],[0,3]] | [1, 2, 3, 2, 1] |
| Merging 4 islands at once | Place center cell surrounded by 4 land cells | Count drops by up to 3 |

---

## 15. Comparison of Approaches

| Approach | Time | Space | When to use |
|---|---|---|---|
| **Brute Force (BFS recount)** | O(k × m × n) | O(m × n) | Only for understanding — too slow for constraints |
| **Union-Find (Optimized)** | O(k × α(m×n)) ≈ O(k) | O(m × n) | ✅ Optimal — use this in interviews |

> [!TIP]
> **Interview tip:** Number of Islands II is a textbook Union-Find problem. If asked this in an interview, immediately mention Union-Find. The brute force BFS approach is only useful to show you understand the naive solution before optimizing.

---

## 16. Connection to Number of Islands (LeetCode 200)

| Feature | Number of Islands (200) | Number of Islands II (305) |
|---|---|---|
| Grid | Given as input (static) | Built dynamically (addLand) |
| Query | Count once | Count after each operation |
| Best approach | BFS/DFS | Union-Find |
| Complexity | O(m × n) | O(k × α(m×n)) |

Number of Islands II is the **dynamic/online** version of Number of Islands. When the data changes over time and you need repeated queries, Union-Find shines.

---

## 17. Related Problems

| Problem | LeetCode | Connection |
|---|---|---|
| Number of Islands | [200](https://leetcode.com/problems/number-of-islands/) | Static version — count once with BFS/DFS |
| Accounts Merge | [721](https://leetcode.com/problems/accounts-merge/) | Union-Find to merge overlapping groups |
| Redundant Connection | [684](https://leetcode.com/problems/redundant-connection/) | Union-Find to detect cycles |
| Graph Valid Tree | [261](https://leetcode.com/problems/graph-valid-tree/) | Union-Find for connectivity |
| Number of Connected Components | [323](https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/) | Union-Find to count components |

---

## 18. Summary

```
┌──────────────────────────────────────────────────────────────────────┐
│        Number of Islands II — Mental Model                          │
│                                                                      │
│  For each addLand(r, c):                                            │
│    1. If already land → skip (push current count)                   │
│    2. Mark as land → count++ (new island)                           │
│    3. Check 4 neighbors:                                            │
│       If neighbor is land AND in a DIFFERENT island:                │
│         → union(cell, neighbor)                                     │
│         → count-- (two islands merged)                              │
│    4. Push count to result                                          │
│                                                                      │
│  KEY DATA STRUCTURE: Union-Find with path compression + union       │
│  by rank for near-constant time find/union operations               │
│                                                                      │
│  Time: O(k × α(m×n)) ≈ O(k)     Space: O(m × n)                   │
└──────────────────────────────────────────────────────────────────────┘
```
