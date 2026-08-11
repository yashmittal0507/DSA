### LeetCode 785: [Is Graph Bipartite?](https://leetcode.com/problems/is-graph-bipartite/description/)

---

### Problem Statement

There is an undirected graph with `n` nodes, where each node is numbered between `0` and `n - 1`. You are given a 2D array `graph`, where `graph[u]` is an array of nodes that node `u` is adjacent to.

A graph is **bipartite** if the nodes can be partitioned into two independent sets A and B such that **every edge** in the graph connects a node in set A and a node in set B.

Return `true` if and only if it is bipartite.

**Constraints:**

- `graph.length == n`
- `1 <= n <= 100`
- `0 <= graph[u].length < n`
- `0 <= graph[u][i] <= n - 1`
- `graph[u]` does not contain `u` (no self-edges)
- All values of `graph[u]` are unique (no parallel edges)
- If `graph[u]` contains `v`, then `graph[v]` contains `u` (undirected)

---

### Understanding the Problem

Imagine you have a group of people and you want to split them into **two teams**. The rule is: **no two people on the same team can be directly connected** (friends, neighbors, etc.).

A graph is **bipartite** if we can divide all nodes into two groups such that every edge goes **between** the two groups — never **within** the same group.

**Think of it like coloring:** Can you color every node with one of two colors (say GREEN and ORANGE) such that **no two adjacent nodes share the same color**? If yes → bipartite. If no → not bipartite.

**Important:** The graph may be **disconnected** — there could be separate clusters of nodes with no edges between them. We need to check **every component** independently.

---

### Building Intuition Using an Example

#### Example 2: `graph = [[1,3],[0,2],[1,3],[0,2]]` → Expected: `true`

![Example 2 - Bipartite Graph](./graph_images/example2_bipartite.svg)

Let's try to 2-color this graph:

1. Start at node **0** → color it **GREEN** (Set A)
2. Node 0's neighbors are **[1, 3]** → they must be the opposite color → color them **ORANGE** (Set B)
3. Now process node **1** (ORANGE) → its neighbors are **[0, 2]**
   - Node 0 is already GREEN — different from ORANGE ✅
   - Node 2 is uncolored → assign **GREEN** (opposite of ORANGE)
4. Process node **3** (ORANGE) → its neighbors are **[0, 2]**
   - Node 0 is GREEN — different from ORANGE ✅
   - Node 2 is GREEN — different from ORANGE ✅
5. Process node **2** (GREEN) → its neighbors are **[1, 3]**
   - Node 1 is ORANGE — different from GREEN ✅
   - Node 3 is ORANGE — different from GREEN ✅

**Result:** GREEN = {0, 2} (Set A), ORANGE = {1, 3} (Set B). Every edge connects a GREEN node to an ORANGE node → **Bipartite!** ✅

---

#### Example 1: `graph = [[1,2,3],[0,2],[0,1,3],[0,2]]` → Expected: `false`

![Example 1 - Not Bipartite (Coloring Conflict)](./graph_images/example1_coloring_conflict.svg)

Node 0 is connected to 1, 2, and 3. Node 1 is connected to 0 and 2. Node 2 is connected to 0, 1, and 3.

Let's try:

1. Start at node **0** → color it **GREEN** (c=0)
2. Node 0's neighbors **[1, 2, 3]** → color them all **ORANGE** (c=1)
3. Now process node **1** (ORANGE) → its neighbors are **[0, 2]**
   - Node 0 is GREEN — different from ORANGE ✅
   - Node 2 is ORANGE — **SAME as node 1's color!** 💥 **CONFLICT!**

Two adjacent nodes (1 and 2) have the same color → **Not Bipartite!** ❌

---

**Key Insight:** The approach is simple — use **graph coloring with 2 colors**. Traverse the graph (BFS or DFS), alternating colors. If we ever find two adjacent nodes with the same color, the graph is **not bipartite**. This is exactly what both our brute force (BFS) and optimized (DFS) solutions do.

---

## Brute Force Approach — BFS-based 2-Coloring (Iterative)

### Algorithm

1. Create a `color` array of size `n`, initialized to `-1` (meaning "uncolored").
2. Loop through every node `i` from `0` to `n - 1`:
   - If node `i` is already colored → skip it (it was visited in a previous BFS).
   - Otherwise, start a **BFS** from node `i`:
     - Color node `i` with color `0`.
     - Add node `i` to the queue.
     - While the queue is not empty:
       - Dequeue a node.
       - For each of its neighbors:
         - If the neighbor is **uncolored** → assign the **opposite color** (`1 - currentColor`) and enqueue it.
         - If the neighbor has the **same color** as the current node → return `false` (not bipartite).
3. If all nodes are processed without conflict → return `true`.

> The outer `for` loop ensures we handle **disconnected components** — each unvisited node starts a fresh BFS for its component.

### Code

```js
var isBipartite = function (graph) {
    const n = graph.length;
    const color = new Array(n).fill(-1); // -1 means uncolored

    for (let i = 0; i < n; i++) {
        if (color[i] !== -1) continue; // already colored, skip

        // Start BFS from node i
        const queue = [i];
        color[i] = 0; // color the starting node with color 0

        while (queue.length > 0) {
            const node = queue.shift();

            for (const neighbor of graph[node]) {
                if (color[neighbor] === -1) {
                    // Neighbor is uncolored — assign opposite color
                    color[neighbor] = 1 - color[node];
                    queue.push(neighbor);
                } else if (color[neighbor] === color[node]) {
                    // Neighbor has same color — NOT bipartite
                    return false;
                }
            }
        }
    }

    return true;
};
```

### Line-by-Line Code Explanation

```js
var isBipartite = function (graph) {
```

- We define the function `isBipartite` that takes `graph` — a 2D array where `graph[u]` contains all neighbors of node `u`.

---

```js
    const n = graph.length;
```

- `n` is the total number of nodes. Since `graph[u]` gives neighbors of node `u`, the length of `graph` equals the number of nodes.

---

```js
    const color = new Array(n).fill(-1);
```

- We create a `color` array of size `n`, filled with `-1`. Here `-1` means "this node hasn't been colored yet." We'll use `0` and `1` as the two colors.

---

```js
    for (let i = 0; i < n; i++) {
```

- We iterate over **every node**. This is crucial because the graph might be **disconnected** — there could be separate components that aren't connected to each other. We need to BFS from each unvisited component.

---

```js
        if (color[i] !== -1) continue;
```

- If node `i` is already colored (visited in a previous BFS), we skip it. No need to process it again.

---

```js
        const queue = [i];
        color[i] = 0;
```

- Start a new BFS for this connected component. We initialize the queue with node `i` and color it `0` (our "first" color).

---

```js
        while (queue.length > 0) {
```

- The BFS loop — we keep processing nodes as long as the queue is not empty.

---

```js
            const node = queue.shift();
```

- Dequeue the front element (FIFO — First In, First Out). This is the node we're currently processing.

---

```js
            for (const neighbor of graph[node]) {
```

- We iterate over all neighbors of the current `node` using the adjacency list `graph[node]`.

---

```js
                if (color[neighbor] === -1) {
```

- Check if this neighbor hasn't been colored yet.

---

```js
                    color[neighbor] = 1 - color[node];
                    queue.push(neighbor);
```

- **Key logic!** We assign the **opposite color** to the neighbor. If `color[node]` is `0`, then `1 - 0 = 1`. If `color[node]` is `1`, then `1 - 1 = 0`. This ensures adjacent nodes always get different colors. Then we add the neighbor to the queue for further processing.

---

```js
                } else if (color[neighbor] === color[node]) {
                    return false;
```

- If the neighbor is **already colored** and has the **same color** as the current node, we've found a conflict — two adjacent nodes with the same color. This means the graph is **NOT bipartite**, so we return `false` immediately.

---

```js
    return true;
```

- If we've processed all nodes across all components without any conflict, the graph is bipartite → return `true`.

---

### Dry Run

#### Example 1: `graph = [[1,2,3],[0,2],[0,1,3],[0,2]]` → Expected: `false`

![Example 1 - Coloring Conflict](./graph_images/example1_coloring_conflict.svg)

Adjacency list:
- Node 0 → [1, 2, 3]
- Node 1 → [0, 2]
- Node 2 → [0, 1, 3]
- Node 3 → [0, 2]

**Initial State:**

```
n = 4
color = [-1, -1, -1, -1]
```

---

**Outer loop: i = 0** → `color[0] === -1` → start BFS

```
color[0] = 0
queue = [0]
color = [0, -1, -1, -1]
```

---

**BFS Iteration 1:** `node = queue.shift()` → **node = 0**, queue after shift: `[]`

Processing neighbors of node 0: **[1, 2, 3]**

| Step | neighbor | color[neighbor] | color[node] | Action | queue | color |
|------|----------|----------------|-------------|--------|-------|-------|
| 1 | 1 | -1 (uncolored) | 0 | color[1] = 1 - 0 = **1**, enqueue 1 | [1] | [0, **1**, -1, -1] |
| 2 | 2 | -1 (uncolored) | 0 | color[2] = 1 - 0 = **1**, enqueue 2 | [1, 2] | [0, 1, **1**, -1] |
| 3 | 3 | -1 (uncolored) | 0 | color[3] = 1 - 0 = **1**, enqueue 3 | [1, 2, 3] | [0, 1, 1, **1**] |

**After Iteration 1:**
```
queue = [1, 2, 3]
color = [0, 1, 1, 1]
```

---

**BFS Iteration 2:** `node = queue.shift()` → **node = 1**, queue after shift: `[2, 3]`

Processing neighbors of node 1: **[0, 2]**

| Step | neighbor | color[neighbor] | color[node] | Action |
|------|----------|----------------|-------------|--------|
| 1 | 0 | 0 | 1 | Different colors ✅ → skip |
| 2 | 2 | **1** | **1** | ⚠️ **SAME color!** → `return false` |

**Node 1 (color 1) and Node 2 (color 1) are adjacent but have the SAME color!**

**Output:** `false` ✅ Matches expected output!

---

#### Example 2: `graph = [[1,3],[0,2],[1,3],[0,2]]` → Expected: `true`

![Example 2 - Bipartite Graph](./graph_images/example2_bipartite.svg)

Adjacency list:
- Node 0 → [1, 3]
- Node 1 → [0, 2]
- Node 2 → [1, 3]
- Node 3 → [0, 2]

**Initial State:**

```
n = 4
color = [-1, -1, -1, -1]
```

---

**Outer loop: i = 0** → `color[0] === -1` → start BFS

```
color[0] = 0
queue = [0]
color = [0, -1, -1, -1]
```

---

**BFS Iteration 1:** `node = queue.shift()` → **node = 0**, queue after shift: `[]`

Processing neighbors of node 0: **[1, 3]**

| Step | neighbor | color[neighbor] | color[node] | Action | queue | color |
|------|----------|----------------|-------------|--------|-------|-------|
| 1 | 1 | -1 (uncolored) | 0 | color[1] = 1, enqueue 1 | [1] | [0, **1**, -1, -1] |
| 2 | 3 | -1 (uncolored) | 0 | color[3] = 1, enqueue 3 | [1, 3] | [0, 1, -1, **1**] |

**After Iteration 1:**
```
queue = [1, 3]
color = [0, 1, -1, 1]
```

---

**BFS Iteration 2:** `node = queue.shift()` → **node = 1**, queue after shift: `[3]`

Processing neighbors of node 1: **[0, 2]**

| Step | neighbor | color[neighbor] | color[node] | Action | queue | color |
|------|----------|----------------|-------------|--------|-------|-------|
| 1 | 0 | 0 | 1 | Different colors ✅ → skip | [3] | unchanged |
| 2 | 2 | -1 (uncolored) | 1 | color[2] = 0, enqueue 2 | [3, 2] | [0, 1, **0**, 1] |

**After Iteration 2:**
```
queue = [3, 2]
color = [0, 1, 0, 1]
```

---

**BFS Iteration 3:** `node = queue.shift()` → **node = 3**, queue after shift: `[2]`

Processing neighbors of node 3: **[0, 2]**

| Step | neighbor | color[neighbor] | color[node] | Action | queue | color |
|------|----------|----------------|-------------|--------|-------|-------|
| 1 | 0 | 0 | 1 | Different colors ✅ → skip | [2] | unchanged |
| 2 | 2 | 0 | 1 | Different colors ✅ → skip | [2] | unchanged |

**After Iteration 3:**
```
queue = [2]
color = [0, 1, 0, 1]
```

---

**BFS Iteration 4:** `node = queue.shift()` → **node = 2**, queue after shift: `[]`

Processing neighbors of node 2: **[1, 3]**

| Step | neighbor | color[neighbor] | color[node] | Action | queue | color |
|------|----------|----------------|-------------|--------|-------|-------|
| 1 | 1 | 1 | 0 | Different colors ✅ → skip | [] | unchanged |
| 2 | 3 | 1 | 0 | Different colors ✅ → skip | [] | unchanged |

**After Iteration 4:**
```
queue = []  → BFS loop ends
color = [0, 1, 0, 1]
```

---

**Outer loop: i = 1, 2, 3** → all already colored (`color[i] !== -1`) → `continue`

**All nodes colored without conflict → return `true`**

**Final coloring:** Set A = {0, 2} (color 0), Set B = {1, 3} (color 1)

**Output:** `true` ✅ Matches expected output!

---

### Time and Space Complexity

**Time Complexity: O(V + E)**

- **V** = number of nodes (vertices), **E** = number of edges.
- The outer `for` loop runs `n` times, but each node is only processed **once** in BFS (we skip already-colored nodes).
- For each node, we iterate over its neighbors — across all nodes, this totals to visiting all edges.
- So overall: we visit every node once (O(V)) and every edge once (O(E)) → **O(V + E)**.

**Space Complexity: O(V)**

- The `color` array takes **O(V)** space.
- The BFS queue can hold at most **O(V)** nodes in the worst case (e.g., a star graph where the center connects to all others).
- Total: **O(V)**.

---

## Optimized Approach — DFS-based 2-Coloring (Recursive)

### Algorithm

1. Create a `color` array of size `n`, initialized to `-1` (uncolored).
2. Define a recursive `dfs(node, c)` function:
   - Color the current `node` with color `c`.
   - For each neighbor of `node`:
     - If uncolored → recursively call `dfs(neighbor, 1 - c)`. If it returns `false`, propagate `false` up.
     - If the neighbor has the **same color** as `node` → return `false`.
   - If all neighbors are fine → return `true`.
3. Loop through every node `i` from `0` to `n - 1`:
   - If node `i` is uncolored → call `dfs(i, 0)`. If it returns `false`, return `false`.
4. If all components are processed without conflict → return `true`.

> **Why is this "optimized"?** The logic is identical to BFS but the recursive DFS approach is more **concise** and **elegant**. It avoids the explicit queue management. Both have the same asymptotic complexity, but DFS recursive code is shorter and often considered cleaner.

### Code

```js
var isBipartite = function (graph) {
    const n = graph.length;
    const color = new Array(n).fill(-1); // -1 means uncolored

    function dfs(node, c) {
        color[node] = c; // color the current node

        for (const neighbor of graph[node]) {
            if (color[neighbor] === -1) {
                // Neighbor is uncolored — recurse with opposite color
                if (!dfs(neighbor, 1 - c)) return false;
            } else if (color[neighbor] === c) {
                // Neighbor has same color — NOT bipartite
                return false;
            }
        }

        return true; // all neighbors colored successfully
    }

    for (let i = 0; i < n; i++) {
        if (color[i] === -1) {
            if (!dfs(i, 0)) return false;
        }
    }

    return true;
};
```

### Line-by-Line Code Explanation

```js
var isBipartite = function (graph) {
```

- We define the function `isBipartite` that takes `graph` — a 2D adjacency list.

---

```js
    const n = graph.length;
```

- `n` is the total number of nodes in the graph.

---

```js
    const color = new Array(n).fill(-1);
```

- Create a `color` array initialized to `-1` (uncolored). We'll use `0` and `1` as the two colors.

---

```js
    function dfs(node, c) {
```

- Define a helper function `dfs` that takes a `node` and a color `c` to assign to it. This function recursively colors the graph and checks for conflicts.

---

```js
        color[node] = c;
```

- **Color the current node** with color `c`. This also marks it as "visited" since it's no longer `-1`.

---

```js
        for (const neighbor of graph[node]) {
```

- Iterate over all neighbors of the current `node`.

---

```js
            if (color[neighbor] === -1) {
                if (!dfs(neighbor, 1 - c)) return false;
```

- If the neighbor is **uncolored**, we recursively call `dfs` with the **opposite color** (`1 - c`). If the recursive call returns `false` (meaning a conflict was found deeper in the graph), we immediately propagate `false` back up the call stack.

---

```js
            } else if (color[neighbor] === c) {
                return false;
```

- If the neighbor is **already colored** and has the **same color** (`c`) as the current node, we've found a conflict → return `false`.

---

```js
        return true;
```

- If we've processed all neighbors without any conflict, this subtree is valid → return `true`.

---

```js
    for (let i = 0; i < n; i++) {
        if (color[i] === -1) {
            if (!dfs(i, 0)) return false;
        }
    }
```

- The outer loop handles **disconnected components**. For each uncolored node, we start a new DFS with color `0`. If any component fails, we return `false`.

---

```js
    return true;
```

- All components processed without conflict → the graph is bipartite → return `true`.

---

### Common Mistake — Why `if (dfs(...)) return true` is Wrong

A very common mistake is writing the return logic like this:

```js
// ❌ WRONG
if (dfs(neighbour, 1 - c)) {
    return true;
}
```

instead of:

```js
// ✅ CORRECT
if (!dfs(neighbour, 1 - c)) {
    return false;
}
```

**Why?** The wrong version **listens to `true` and ignores `false`**. When a deeper recursive call finds a conflict and returns `false`, the `if (false)` doesn't trigger — so the failure signal is **silently lost**.

#### Proof with a triangle: `graph = [[1,2], [0,2], [0,1]]` (NOT bipartite)

```
    0
   / \
  1 — 2
```

Trace with the **wrong** code:

```
dfs(0, 0):
  color[0] = 0
  neighbour = 1 → uncolored → call dfs(1, 1)
  │
  └─ dfs(1, 1):
       color[1] = 1
       neighbour = 0 → color[0]=0 ≠ color[1]=1 → skip ✅
       neighbour = 2 → uncolored → call dfs(2, 0)
       │
       └─ dfs(2, 0):
            color[2] = 0
            neighbour = 0 → color[0]=0 === color[2]=0 → return false  🔴 CONFLICT!
            neighbour = 1 → never reached
       
       dfs(2, 0) returned false
       if (false) → condition is FALSE → skip ← 🔴 CONFLICT SWALLOWED!
       no more neighbours
       return true              ← wrongly says "all good!"
  
  dfs(1, 1) returned true
  if (true) → return true       ← propagates wrong answer, skips neighbour 2
```

**Result: `true`** — says triangle IS bipartite. **WRONG!**

With the **correct** code (`if (!dfs(...)) return false`):

```
dfs(0, 0):
  neighbour = 1 → dfs(1, 1):
    neighbour = 2 → dfs(2, 0):
      neighbour = 0 → CONFLICT → return false 🔴
    if (!false) = if (true) → return false     ← conflict propagated! ✅
  if (!false) = if (true) → return false       ← conflict propagated! ✅
```

**Result: `false`** — correctly identifies triangle as NOT bipartite. ✅

**The rule:** In DFS validation problems, always **short-circuit on failure** (`if (!dfs(...)) return false`), and let the loop finish naturally for success. Only `return true` at the **end** after all neighbours have been checked.

---

### Dry Run

#### Example 1: `graph = [[1,2,3],[0,2],[0,1,3],[0,2]]` → Expected: `false`

![Example 1 - Coloring Conflict](./graph_images/example1_coloring_conflict.svg)

Adjacency list:
- Node 0 → [1, 2, 3]
- Node 1 → [0, 2]
- Node 2 → [0, 1, 3]
- Node 3 → [0, 2]

**Initial State:**

```
color = [-1, -1, -1, -1]
```

---

**Outer loop: i = 0** → `color[0] === -1` → call `dfs(0, 0)`

---

**Call 1: `dfs(0, 0)`**
- `color[0] = 0` → color = `[0, -1, -1, -1]`
- Process neighbors of 0: **[1, 2, 3]**

| neighbor | color[neighbor] | Action |
|----------|----------------|--------|
| 1 | -1 (uncolored) | Call `dfs(1, 1)` ↓ |

---

**Call 2: `dfs(1, 1)`** (called from dfs(0, 0))
- `color[1] = 1` → color = `[0, 1, -1, -1]`
- Process neighbors of 1: **[0, 2]**

| neighbor | color[neighbor] | c (current) | Action |
|----------|----------------|-------------|--------|
| 0 | 0 | 1 | Different colors ✅ → skip |
| 2 | -1 (uncolored) | 1 | Call `dfs(2, 0)` ↓ |

---

**Call 3: `dfs(2, 0)`** (called from dfs(1, 1))
- `color[2] = 0` → color = `[0, 1, 0, -1]`
- Process neighbors of 2: **[0, 1, 3]**

| neighbor | color[neighbor] | c (current) | Action |
|----------|----------------|-------------|--------|
| 0 | **0** | **0** | ⚠️ **SAME color!** → `return false` |

---

**Unwinding the call stack:**
- `dfs(2, 0)` returns `false`
- Back in `dfs(1, 1)`: `!dfs(2, 0)` is `!false` = `true` → **return `false`**
- Back in `dfs(0, 0)`: `!dfs(1, 1)` is `!false` = `true` → **return `false`**
- Back in outer loop: `!dfs(0, 0)` is `!false` = `true` → **return `false`**

**Output:** `false` ✅ Matches expected output!

---

#### Example 2: `graph = [[1,3],[0,2],[1,3],[0,2]]` → Expected: `true`

![Example 2 - Bipartite Graph](./graph_images/example2_bipartite.svg)

Adjacency list:
- Node 0 → [1, 3]
- Node 1 → [0, 2]
- Node 2 → [1, 3]
- Node 3 → [0, 2]

**Initial State:**

```
color = [-1, -1, -1, -1]
```

---

**Outer loop: i = 0** → `color[0] === -1` → call `dfs(0, 0)`

---

**Call 1: `dfs(0, 0)`**
- `color[0] = 0` → color = `[0, -1, -1, -1]`
- Process neighbors of 0: **[1, 3]**

| neighbor | color[neighbor] | Action |
|----------|----------------|--------|
| 1 | -1 (uncolored) | Call `dfs(1, 1)` ↓ |

---

**Call 2: `dfs(1, 1)`** (called from dfs(0, 0))
- `color[1] = 1` → color = `[0, 1, -1, -1]`
- Process neighbors of 1: **[0, 2]**

| neighbor | color[neighbor] | c (current) | Action |
|----------|----------------|-------------|--------|
| 0 | 0 | 1 | Different colors ✅ → skip |
| 2 | -1 (uncolored) | 1 | Call `dfs(2, 0)` ↓ |

---

**Call 3: `dfs(2, 0)`** (called from dfs(1, 1))
- `color[2] = 0` → color = `[0, 1, 0, -1]`
- Process neighbors of 2: **[1, 3]**

| neighbor | color[neighbor] | c (current) | Action |
|----------|----------------|-------------|--------|
| 1 | 1 | 0 | Different colors ✅ → skip |
| 3 | -1 (uncolored) | 0 | Call `dfs(3, 1)` ↓ |

---

**Call 4: `dfs(3, 1)`** (called from dfs(2, 0))
- `color[3] = 1` → color = `[0, 1, 0, 1]`
- Process neighbors of 3: **[0, 2]**

| neighbor | color[neighbor] | c (current) | Action |
|----------|----------------|-------------|--------|
| 0 | 0 | 1 | Different colors ✅ → skip |
| 2 | 0 | 1 | Different colors ✅ → skip |

- All neighbors OK → **return `true`**

---

**Unwinding the call stack:**
- `dfs(3, 1)` returns `true`
- Back in `dfs(2, 0)`: `!dfs(3, 1)` is `!true` = `false` → don't return false, continue
  - All neighbors of 2 processed → **return `true`**
- Back in `dfs(1, 1)`: `!dfs(2, 0)` is `!true` = `false` → don't return false, continue
  - All neighbors of 1 processed → **return `true`**
- Back in `dfs(0, 0)`: `!dfs(1, 1)` is `!true` = `false` → don't return false, continue
  - Next neighbor: 3 → `color[3] = 1`, `c = 0` → Different ✅ → skip
  - All neighbors of 0 processed → **return `true`**

---

**Outer loop: i = 1, 2, 3** → all already colored (`color[i] !== -1`) → skip

**All components processed without conflict → return `true`**

**Final coloring:** Set A = {0, 2} (color 0), Set B = {1, 3} (color 1)

**Output:** `true` ✅ Matches expected output!

---

### Time and Space Complexity

**Time Complexity: O(V + E)**

- Same as BFS. We visit every node exactly once and traverse every edge once.
- The DFS recursion visits each node once (coloring it, so it's never revisited) and for each node, iterates over its neighbors.
- Total work: O(V) for nodes + O(E) for edges = **O(V + E)**.

**Space Complexity: O(V)**

- The `color` array takes **O(V)** space.
- The recursion call stack can go as deep as **O(V)** in the worst case (e.g., a long chain graph: 0-1-2-3-...-n).
- Total: **O(V)**.

---

## Comparison Table

| Aspect | Brute Force (BFS) | Optimized (DFS) |
|--------|-------------------|-----------------|
| **Approach** | Iterative BFS with queue | Recursive DFS |
| **Data Structure** | Explicit queue + color array | Call stack + color array |
| **Time Complexity** | O(V + E) | O(V + E) |
| **Space Complexity** | O(V) | O(V) |
| **Code Length** | Longer (explicit queue management) | Shorter (clean recursion) |
| **Stack Overflow Risk** | ❌ No (iterative) | ⚠️ Yes (deep recursion on large graphs) |
| **When to Use** | Safer for very deep/large graphs | Cleaner code, fine for typical constraints |

> **Note:** Both approaches have the **same asymptotic complexity**. The key trade-off is **iterative safety** (BFS) vs **code elegance** (DFS). For this problem's constraints (`n ≤ 100`), both work perfectly.