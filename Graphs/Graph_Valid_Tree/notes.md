# Graph Valid Tree — [LeetCode 261](https://leetcode.com/problems/graph-valid-tree/description/)

## Problem Statement

Given `n` nodes labeled from `0` to `n - 1` and a list of **undirected** edges (where each edge is a pair `[ai, bi]`), determine if these edges form a **valid tree**.

**Example 1:**

```
Input: n = 5, edges = [[0,1],[0,2],[0,3],[1,4]]
Output: true
```

**Example 2:**

```
Input: n = 5, edges = [[0,1],[1,2],[2,3],[1,3],[1,4]]
Output: false
```

**Constraints:**

- `1 <= n <= 2000`
- `0 <= edges.length <= 5000`
- `edges[i].length == 2`
- `0 <= ai, bi < n`
- `ai != bi`
- There are no self-loops or repeated edges

---

## Understanding the Problem

In simple terms, we're given a bunch of nodes and connections between them. We need to check: **can this be drawn as a tree?**

A **tree** is a special kind of graph with these properties:

1. **Connected** — every node can reach every other node
2. **No cycles** — there's no way to start at a node, follow edges, and end up back at the same node (without retracing your steps)
3. **Exactly n-1 edges** — for n nodes, a tree always has exactly n-1 edges

**Key insight:** Any **two** of these three properties automatically guarantee the third:

- Connected + No cycles → exactly n-1 edges
- Connected + n-1 edges → no cycles
- No cycles + n-1 edges → connected

This gives us multiple strategies to solve the problem.

---

## Building Intuition with Examples

### Example 1: n = 5, edges = [[0,1],[0,2],[0,3],[1,4]]

Let's draw this graph:

![Example 1 - Valid Tree](./graph_images/example1_tree.svg)

Let's check each property:

- **Connected?** ✅ Starting from node 0, we can reach all nodes: 0→1, 0→2, 0→3, 1→4
- **Cycles?** ❌ No cycles. There's only ONE path between any two nodes
- **Edge count?** 4 edges = n-1 = 5-1 = 4 ✅

All three conditions satisfied → **valid tree** → return `true`

### Example 2: n = 5, edges = [[0,1],[1,2],[2,3],[1,3],[1,4]]

Let's draw this graph:

![Example 2 - Has Cycle](./graph_images/example2_cycle.svg)

Let's check:

- **Connected?** ✅ All nodes reachable
- **Cycles?** 🔴 YES! There's a cycle: 1 → 2 → 3 → 1
- **Edge count?** 5 edges ≠ n-1 = 4 ❌

Has a cycle + too many edges → **NOT a valid tree** → return `false`

### What About Disconnected Graphs?

Consider: n = 5, edges = [[0,1],[2,3]]

![Disconnected Graph](./graph_images/disconnected_graph.svg)

- Only 2 edges (need 4 for a tree)
- Not connected (three separate components)
- NOT a valid tree

### How Will We Solve This?

**Brute force:** Directly check two conditions — run DFS to detect cycles (using parent tracking) AND verify all nodes are connected.

**Optimized:** Use the Union-Find (DSU) data structure to process edges directly. Check edge count = n-1 (O(1) shortcut), then verify no cycle using union-find.

---

## Brute Force Approach — DFS with Cycle Detection + Connectivity Check

### Intuition

The most straightforward approach: directly check both conditions that define a tree.

1. **No cycles** — Use DFS with parent tracking (same technique as "detect cycle in undirected graph")
2. **Connected** — After DFS from node 0, check if all n nodes were visited

If both conditions pass → valid tree.

### Algorithm

1. Build an adjacency list from the edges
2. Create a `visited` set to track visited nodes
3. Run DFS from node 0, passing parent as -1 (no parent)
   - At each node, mark it visited
   - For each neighbor:
     - If unvisited → recurse with current node as parent
     - If visited AND not parent → **cycle found** → return `true` (has cycle)
   - If no cycle found among all neighbors → return `false`
4. If DFS found a cycle → return `false` (not a tree)
5. If `visited.size !== n` → return `false` (not connected)
6. Otherwise → return `true` (valid tree)

### Code (Recursive DFS)

```js
var validTree = function (n, edges) {
    let graph = {};
    for (let i = 0; i < n; i++) {
        graph[i] = [];
    }
    for (let [u, v] of edges) {
        graph[u].push(v);
        graph[v].push(u);
    }

    let visited = new Set();

    const dfs = (node, parent) => {
        visited.add(node);
        for (let neighbor of graph[node]) {
            if (!visited.has(neighbor)) {
                if (dfs(neighbor, node)) return true;
            } else if (neighbor !== parent) {
                return true;
            }
        }
        return false;
    };

    if (dfs(0, -1)) return false;

    return visited.size === n;
};
```

### Line-by-Line Code Explanation

```js
var validTree = function (n, edges) {
```

- Define the function that takes `n` (number of nodes) and `edges` (list of edge pairs).

---

```js
    let graph = {};
```

- Create an empty object to serve as our **adjacency list**. Keys will be node numbers, values will be arrays of neighboring nodes.

---

```js
    for (let i = 0; i < n; i++) {
        graph[i] = [];
    }
```

- Initialize an empty array for **every** node from 0 to n-1. This is important because some nodes might have no edges (isolated nodes), and we still need them in the graph.

---

```js
    for (let [u, v] of edges) {
        graph[u].push(v);
        graph[v].push(u);
    }
```

- Build the adjacency list. For each edge `[u, v]`, add `v` to `u`'s list and `u` to `v`'s list (since the graph is **undirected**, every edge goes both ways).

---

```js
    let visited = new Set();
```

- Create a Set to track which nodes we've visited during DFS. This prevents infinite loops and helps us check connectivity later.

---

```js
    const dfs = (node, parent) => {
```

- Define our recursive DFS function. It takes:
  - `node` — the current node we're visiting
  - `parent` — the node we came from (so we don't mistake the parent edge for a cycle)

---

```js
        visited.add(node);
```

- Mark the current node as visited.

---

```js
        for (let neighbor of graph[node]) {
```

- Loop through all neighbors of the current node.

---

```js
            if (!visited.has(neighbor)) {
                if (dfs(neighbor, node)) return true;
```

- If the neighbor hasn't been visited yet, recurse into it (with current node as its parent). If that recursive call finds a cycle anywhere deeper in the graph, propagate `true` upward immediately.
- **Why `if (dfs(...)) return true` instead of just `return dfs(...)`?** Because we need to check ALL neighbors, not just the first one. If the first neighbor's subtree has no cycle, we still need to check the remaining neighbors.

---

```js
            } else if (neighbor !== parent) {
                return true;
```

- If the neighbor IS visited AND it's NOT our parent → we found a **back edge** → **cycle exists** → return `true`.
- **Why check `neighbor !== parent`?** In an undirected graph, if we came from node A to node B, B's neighbor list always contains A. That's not a cycle — it's just the edge we used to get here. We only have a real cycle if we reach an already-visited node through a DIFFERENT path.

---

```js
        }
        return false;
```

- After checking all neighbors, if no cycle was found from this node, return `false`.

---

```js
    if (dfs(0, -1)) return false;
```

- Start DFS from node 0 with parent -1 (no parent, since 0 is the root). If a cycle is detected (`dfs` returns `true`), the graph is NOT a valid tree → return `false`.

---

```js
    return visited.size === n;
```

- After DFS completes without finding a cycle, check if all n nodes were visited. If `visited.size === n` → graph is connected → return `true`. If not → graph is disconnected → return `false`.

---

### Dry Run — Example 1: n = 5, edges = [[0,1],[0,2],[0,3],[1,4]]

#### Adjacency List

| Node | Neighbors |
|------|-----------|
| 0    | [1, 2, 3] |
| 1    | [0, 4]    |
| 2    | [0]       |
| 3    | [0]       |
| 4    | [1]       |

![Example 1 - Valid Tree](./graph_images/example1_tree.svg)

#### DFS Trace

| Step | Call | Action |
|------|------|--------|
| 1 | `dfs(0, -1)` | Mark 0 visited. `visited = {0}`. Neighbors: [1, 2, 3]. |
| 2 | | Neighbor 1: not visited → recurse `dfs(1, 0)`. |
| 3 | `dfs(1, 0)` | Mark 1 visited. `visited = {0, 1}`. Neighbors: [0, 4]. |
| 4 | | Neighbor 0: visited, `0 === parent (0)` → skip (parent edge). |
| 5 | | Neighbor 4: not visited → recurse `dfs(4, 1)`. |
| 6 | `dfs(4, 1)` | Mark 4 visited. `visited = {0, 1, 4}`. Neighbors: [1]. |
| 7 | | Neighbor 1: visited, `1 === parent (1)` → skip (parent edge). |
| 8 | | No more neighbors → return `false` (no cycle from node 4). |
| 9 | Back to `dfs(1, 0)` | `dfs(4, 1)` returned `false`. No more neighbors → return `false`. |
| 10 | Back to `dfs(0, -1)` | `dfs(1, 0)` returned `false`. Continue with next neighbor. |
| 11 | | Neighbor 2: not visited → recurse `dfs(2, 0)`. |
| 12 | `dfs(2, 0)` | Mark 2 visited. `visited = {0, 1, 4, 2}`. Neighbors: [0]. |
| 13 | | Neighbor 0: visited, `0 === parent (0)` → skip (parent edge). |
| 14 | | No more neighbors → return `false`. |
| 15 | Back to `dfs(0, -1)` | `dfs(2, 0)` returned `false`. Continue with next neighbor. |
| 16 | | Neighbor 3: not visited → recurse `dfs(3, 0)`. |
| 17 | `dfs(3, 0)` | Mark 3 visited. `visited = {0, 1, 4, 2, 3}`. Neighbors: [0]. |
| 18 | | Neighbor 0: visited, `0 === parent (0)` → skip (parent edge). |
| 19 | | No more neighbors → return `false`. |
| 20 | Back to `dfs(0, -1)` | `dfs(3, 0)` returned `false`. No more neighbors → return `false`. |

**DFS returned `false`** → no cycle found ✅

**Check connectivity:** `visited.size = 5 === n = 5` ✅

**Result: `true`** ✅ — Valid tree!

---

### Dry Run — Example 2: n = 5, edges = [[0,1],[1,2],[2,3],[1,3],[1,4]]

#### Adjacency List

| Node | Neighbors     |
|------|---------------|
| 0    | [1]           |
| 1    | [0, 2, 3, 4]  |
| 2    | [1, 3]        |
| 3    | [2, 1]        |
| 4    | [1]           |

![Example 2 - Has Cycle](./graph_images/example2_cycle.svg)

#### DFS Trace

| Step | Call | Action |
|------|------|--------|
| 1 | `dfs(0, -1)` | Mark 0 visited. `visited = {0}`. Neighbors: [1]. |
| 2 | | Neighbor 1: not visited → recurse `dfs(1, 0)`. |
| 3 | `dfs(1, 0)` | Mark 1 visited. `visited = {0, 1}`. Neighbors: [0, 2, 3, 4]. |
| 4 | | Neighbor 0: visited, `0 === parent (0)` → skip (parent edge). |
| 5 | | Neighbor 2: not visited → recurse `dfs(2, 1)`. |
| 6 | `dfs(2, 1)` | Mark 2 visited. `visited = {0, 1, 2}`. Neighbors: [1, 3]. |
| 7 | | Neighbor 1: visited, `1 === parent (1)` → skip (parent edge). |
| 8 | | Neighbor 3: not visited → recurse `dfs(3, 2)`. |
| 9 | `dfs(3, 2)` | Mark 3 visited. `visited = {0, 1, 2, 3}`. Neighbors: [2, 1]. |
| 10 | | Neighbor 2: visited, `2 === parent (2)` → skip (parent edge). |
| 11 | | Neighbor 1: visited **AND** `1 !== parent (2)` → 🔴 **CYCLE DETECTED** → return `true`. |
| 12 | Propagates | `true` bubbles up: `dfs(3,2)` → `dfs(2,1)` → `dfs(1,0)` → `dfs(0,-1)`. |

**DFS returned `true`** → cycle found! → `if (dfs(0, -1)) return false;` → **return `false`**

**Result: `false`** ✅ — Not a valid tree! (cycle: 1 → 2 → 3 → 1)

---

### Time and Space Complexity

**Time Complexity: O(V + E)**

- Building the adjacency list: we iterate over all edges once → O(E)
- DFS visits each node exactly once → O(V)
- DFS processes each edge twice (once from each end of the edge) → O(2E) = O(E)
- Total: **O(V + E)**

Where V = n (number of nodes), E = edges.length (number of edges).

**Space Complexity: O(V + E)**

- Adjacency list stores 2 entries per edge (both directions) → O(2E) = O(E)
- Visited set stores at most V nodes → O(V)
- DFS recursion stack in worst case (linear chain graph like 0→1→2→3→4) → O(V)
- Total: **O(V + E)**

---

## Brute Force — Iterative BFS Version

### Algorithm

Same logic as the recursive DFS, but using a **queue (BFS)** and a **parent map** instead of recursion:

1. Build adjacency list (same as above)
2. BFS from node 0 — for each node, track its parent in a `parent` map
3. If we encounter a visited neighbor that isn't our parent → cycle found → return `false`
4. After BFS, check if all nodes were visited (connected)

### Code (Iterative BFS)

```js
var validTree = function (n, edges) {
    let graph = {};
    for (let i = 0; i < n; i++) {
        graph[i] = [];
    }
    for (let [u, v] of edges) {
        graph[u].push(v);
        graph[v].push(u);
    }

    let visited = new Set();
    let queue = [0];
    let parent = { 0: -1 };
    visited.add(0);

    while (queue.length > 0) {
        let node = queue.shift();
        for (let neighbor of graph[node]) {
            if (!visited.has(neighbor)) {
                visited.add(neighbor);
                parent[neighbor] = node;
                queue.push(neighbor);
            } else if (neighbor !== parent[node]) {
                return false;
            }
        }
    }

    return visited.size === n;
};
```

### Line-by-Line Code Explanation

(Adjacency list building is the same as the DFS version — see above.)

```js
    let visited = new Set();
    let queue = [0];
    let parent = { 0: -1 };
    visited.add(0);
```

- Initialize BFS: mark node 0 as visited, put it in the queue, and set its parent to -1 (no parent). The `parent` map tracks which node we came from for each visited node.

---

```js
    while (queue.length > 0) {
        let node = queue.shift();
```

- Standard BFS loop: dequeue the front node from the queue (FIFO order).

---

```js
        for (let neighbor of graph[node]) {
```

- Iterate over all neighbors of the current node.

---

```js
            if (!visited.has(neighbor)) {
                visited.add(neighbor);
                parent[neighbor] = node;
                queue.push(neighbor);
```

- If the neighbor is unvisited: mark it visited, record that its parent is the current `node`, and add it to the queue for future processing.

---

```js
            } else if (neighbor !== parent[node]) {
                return false;
```

- If the neighbor IS visited and is NOT the current node's parent → **cycle detected** → return `false` immediately.
- We use `parent[node]` (not `parent[neighbor]`) because we need to know: "who brought ME (the current node) here?" If the visited neighbor is that same node, it's just the parent edge — safe to skip.

---

```js
    return visited.size === n;
```

- After BFS completes without finding a cycle, check if all nodes were visited (graph is connected). If yes → valid tree.

---

### Dry Run — Example 1: n = 5, edges = [[0,1],[0,2],[0,3],[1,4]]

| Step | node (dequeued) | Neighbor | Visited? | Is Parent? | Action | queue | visited |
|------|----------------|----------|----------|------------|--------|-------|---------|
| Init | — | — | — | — | — | [0] | {0} |
| 1 | 0 | 1 | ❌ | — | Visit, parent[1]=0, enqueue | [1] | {0,1} |
| 2 | 0 | 2 | ❌ | — | Visit, parent[2]=0, enqueue | [1,2] | {0,1,2} |
| 3 | 0 | 3 | ❌ | — | Visit, parent[3]=0, enqueue | [1,2,3] | {0,1,2,3} |
| 4 | 1 | 0 | ✅ | ✅ parent[1]=0 | Skip (parent edge) | [2,3] | {0,1,2,3} |
| 5 | 1 | 4 | ❌ | — | Visit, parent[4]=1, enqueue | [2,3,4] | {0,1,2,3,4} |
| 6 | 2 | 0 | ✅ | ✅ parent[2]=0 | Skip (parent edge) | [3,4] | {0,1,2,3,4} |
| 7 | 3 | 0 | ✅ | ✅ parent[3]=0 | Skip (parent edge) | [4] | {0,1,2,3,4} |
| 8 | 4 | 1 | ✅ | ✅ parent[4]=1 | Skip (parent edge) | [] | {0,1,2,3,4} |

Queue empty. No cycle found.

`visited.size = 5 === n = 5` → **return `true`** ✅

---

### Dry Run — Example 2: n = 5, edges = [[0,1],[1,2],[2,3],[1,3],[1,4]]

| Step | node (dequeued) | Neighbor | Visited? | Is Parent? | Action | queue | visited |
|------|----------------|----------|----------|------------|--------|-------|---------|
| Init | — | — | — | — | — | [0] | {0} |
| 1 | 0 | 1 | ❌ | — | Visit, parent[1]=0, enqueue | [1] | {0,1} |
| 2 | 1 | 0 | ✅ | ✅ parent[1]=0 | Skip (parent edge) | [] | {0,1} |
| 3 | 1 | 2 | ❌ | — | Visit, parent[2]=1, enqueue | [2] | {0,1,2} |
| 4 | 1 | 3 | ❌ | — | Visit, parent[3]=1, enqueue | [2,3] | {0,1,2,3} |
| 5 | 1 | 4 | ❌ | — | Visit, parent[4]=1, enqueue | [2,3,4] | {0,1,2,3,4} |
| 6 | 2 | 1 | ✅ | ✅ parent[2]=1 | Skip (parent edge) | [3,4] | {0,1,2,3,4} |
| 7 | 2 | 3 | ✅ | ❌ parent[2]=1 ≠ 3 | 🔴 **CYCLE** → return `false` | — | — |

**Result: `false`** ✅ — Cycle detected! Node 2 can reach visited node 3 through a non-parent path.

---

### Time and Space Complexity

Same as the recursive DFS approach:

- **Time: O(V + E)** — each node and edge visited once
- **Space: O(V + E)** — adjacency list O(V+E), visited set O(V), parent map O(V), queue O(V)

---

## Optimized Approach — Union-Find (Disjoint Set Union)

### Intuition

Instead of building an adjacency list and doing DFS/BFS, we can use **Union-Find (DSU)** to process edges directly.

The key insight combines **two checks**:

1. **Edge count check:** A tree with n nodes MUST have exactly n-1 edges. If `edges.length !== n-1`, immediately return `false`. This handles both:
   - Too many edges → must contain a cycle
   - Too few edges → must be disconnected
2. **Cycle check with Union-Find:** Process each edge — if the two nodes are already in the same connected component, adding this edge creates a cycle → not a tree.

**Why is this optimized?**

- **No adjacency list needed** → saves O(E) space
- With **path compression** and **union by rank**, each find/union operation is nearly O(1)
- **Early termination:** the edge count check eliminates invalid cases in O(1) before we process anything

### Algorithm

1. **Quick check:** If `edges.length !== n - 1`, return `false`
2. Initialize `parent` array: `parent[i] = i` (each node is its own parent/root)
3. Initialize `rank` array: `rank[i] = 0` (all trees start with height 0)
4. For each edge `[u, v]`:
   - Find the root of `u` and the root of `v`
   - If they have the **same root** → they're already connected → adding this edge creates a **cycle** → return `false`
   - Otherwise, **union** them (merge the smaller tree under the larger one)
5. If all edges processed without finding a cycle → return `true`

> Since we already checked `edges.length === n-1` in step 1, if no cycle is detected, the graph MUST be connected (n-1 edges + no cycle = tree = connected).

### Code (Union-Find with Path Compression + Union by Rank)

```js
var validTree = function (n, edges) {
    if (edges.length !== n - 1) return false;

    let parent = Array.from({ length: n }, (_, i) => i);
    let rank = new Array(n).fill(0);

    const find = (x) => {
        if (parent[x] !== x) {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    };

    const union = (x, y) => {
        let rootX = find(x);
        let rootY = find(y);
        if (rootX === rootY) return false;
        if (rank[rootX] < rank[rootY]) {
            parent[rootX] = rootY;
        } else if (rank[rootX] > rank[rootY]) {
            parent[rootY] = rootX;
        } else {
            parent[rootY] = rootX;
            rank[rootX]++;
        }
        return true;
    };

    for (let [u, v] of edges) {
        if (!union(u, v)) return false;
    }

    return true;
};
```

```python
def ValidTree(n, edges):
    if len(edges) != n - 1:
        return False
    parent = n * [0]
    for i in range(0, n):
        parent[i] = i
    rank = n * [0]

    def findParent(node):
        if parent[node] != node:
            parent[node] = findParent(parent[node])
        return parent[node]

    def union(u, v):
        rootX = findParent(u)
        rootY = findParent(v)
        if rootX == rootY:
            return False
        if rank[rootX] > rank[rootY]:
            parent[rootY] = rootX
        elif rank[rootX] < rank[rootY]:
            parent[rootX] = rootY
        else:
            rank[rootX] += 1
            parent[rootY] = rootX
        return True

    for [u, v] in edges:
        if not union(u, v):
            return False
    return True
```

### Line-by-Line Code Explanation

```js
var validTree = function (n, edges) {
```

- Define the function taking `n` (number of nodes) and `edges` (list of edge pairs).

---

```js
    if (edges.length !== n - 1) return false;
```

- **Quick elimination:** A tree with n nodes must have exactly n-1 edges. If the count doesn't match, it's immediately NOT a tree. This single line handles many cases in O(1):
  - Too many edges (e.g., 5 nodes, 5 edges) → must contain a cycle
  - Too few edges (e.g., 5 nodes, 2 edges) → must be disconnected

---

```js
    let parent = Array.from({ length: n }, (_, i) => i);
```

- Create the **parent array** where each node starts as its own parent. `parent[i] = i` means node `i` is the root of its own set. This effectively creates n individual sets: `{0}, {1}, {2}, ..., {n-1}`.

---

```js
    let rank = new Array(n).fill(0);
```

- Create the **rank array** initialized to 0 for all nodes. Rank is an upper bound on the height of the tree rooted at that node. Used for **union by rank** optimization to keep trees balanced.

---

```js
    const find = (x) => {
        if (parent[x] !== x) {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    };
```

- **Find with path compression:** Recursively finds the root of node `x` by following parent pointers up.
- The line `parent[x] = find(parent[x])` is **path compression** — it makes every node on the path point directly to the root. This flattens the tree so future lookups are faster (nearly O(1)).

---

```js
    const union = (x, y) => {
        let rootX = find(x);
        let rootY = find(y);
```

- Find the roots of both nodes `x` and `y`. Two nodes are in the same component if and only if they have the same root.

---

```js
        if (rootX === rootY) return false;
```

- If both nodes already have the **same root**, they're already in the same connected component. Adding an edge between them would create a **cycle** → return `false` (union failed).

---

```js
        if (rank[rootX] < rank[rootY]) {
            parent[rootX] = rootY;
        } else if (rank[rootX] > rank[rootY]) {
            parent[rootY] = rootX;
        } else {
            parent[rootY] = rootX;
            rank[rootX]++;
        }
        return true;
    };
```

- **Union by rank:** Attach the shorter tree under the root of the taller tree to keep the combined tree as flat as possible.
  - If rootX's tree is shorter → attach rootX under rootY
  - If rootY's tree is shorter → attach rootY under rootX
  - If equal height → pick one as root (rootX) and increment its rank
- Return `true` to indicate successful union (no cycle).

---

```js
    for (let [u, v] of edges) {
        if (!union(u, v)) return false;
    }
```

- Process each edge. Attempt to union the two endpoints. If any union fails (returns `false` = both endpoints are already in the same component = cycle detected), immediately return `false`.

---

```js
    return true;
```

- All edges processed without detecting a cycle, and we already verified `edges.length === n-1` at the start → the graph MUST be a valid tree → return `true`.

---

### Dry Run — Example 1: n = 5, edges = [[0,1],[0,2],[0,3],[1,4]]

**Step 0 — Edge count check:**

`edges.length = 4 === n-1 = 4` ✅ Continue.

**Initial state:**

```
parent = [0, 1, 2, 3, 4]   (each node is its own root)
rank   = [0, 0, 0, 0, 0]

Components: {0}, {1}, {2}, {3}, {4}
```

**Processing each edge:**

| Edge | find(u) | find(v) | Same root? | Action | parent after | rank after |
|------|---------|---------|------------|--------|-------------|------------|
| [0,1] | 0 | 1 | ❌ No | Union: ranks equal → parent[1]=0, rank[0]++ | [0,**0**,2,3,4] | [**1**,0,0,0,0] |
| [0,2] | 0 | 2 | ❌ No | Union: rank[0]=1 > rank[2]=0 → parent[2]=0 | [0,0,**0**,3,4] | [1,0,0,0,0] |
| [0,3] | 0 | 3 | ❌ No | Union: rank[0]=1 > rank[3]=0 → parent[3]=0 | [0,0,0,**0**,4] | [1,0,0,0,0] |
| [1,4] | find(1)→parent[1]=0→**0** | 4 | ❌ No | Union: rank[0]=1 > rank[4]=0 → parent[4]=0 | [0,0,0,0,**0**] | [1,0,0,0,0] |

All edges processed. No cycle detected.

**Final state:**

```
parent = [0, 0, 0, 0, 0]   (all nodes point to root 0)
```

![Union-Find Final State](./graph_images/union_find_final.svg)

**Result: `true`** ✅ — Valid tree!

---

### Dry Run — Example 2: n = 5, edges = [[0,1],[1,2],[2,3],[1,3],[1,4]]

**Step 0 — Edge count check:**

`edges.length = 5 !== n-1 = 4` ❌

**Result: `false`** ✅ — Immediately returns false without processing any edges!

> The edge count check eliminates this case in O(1) time. Since a tree with 5 nodes must have exactly 4 edges, having 5 edges guarantees there MUST be a cycle somewhere.

---

**Bonus:** Let's trace what would happen **without** the edge count shortcut, to see how Union-Find detects the cycle:

**Initial state:**

```
parent = [0, 1, 2, 3, 4]
rank   = [0, 0, 0, 0, 0]
```

| Edge | find(u) | find(v) | Same root? | Action | parent after | rank after |
|------|---------|---------|------------|--------|-------------|------------|
| [0,1] | 0 | 1 | ❌ No | Union: parent[1]=0, rank[0]++ | [0,**0**,2,3,4] | [**1**,0,0,0,0] |
| [1,2] | find(1)→**0** | 2 | ❌ No | Union: rank[0]=1 > rank[2]=0 → parent[2]=0 | [0,0,**0**,3,4] | [1,0,0,0,0] |
| [2,3] | find(2)→**0** | 3 | ❌ No | Union: rank[0]=1 > rank[3]=0 → parent[3]=0 | [0,0,0,**0**,4] | [1,0,0,0,0] |
| [1,3] | find(1)→**0** | find(3)→**0** | ✅ **Yes!** | 🔴 Same root! Cycle → return `false` | — | — |

Edge `[1,3]` tries to connect nodes 1 and 3, but `find(1) = 0` and `find(3) = 0` — they're already in the same component. Adding this edge would create the cycle `1 → 2 → 3 → 1`.

![Union-Find Cycle Detection - Example 2](./graph_images/example2_union_find_cycle.svg)

---

### Time and Space Complexity

**Time Complexity: O(E × α(n)) ≈ O(E)**

- Edge count check: O(1)
- Processing each edge requires one `find` and one `union` operation
- With path compression + union by rank, each operation takes O(α(n)) amortized time
- α(n) is the **inverse Ackermann function** — it grows so incredibly slowly that it's ≤ 4 for any practically possible value of n (even n = 10^80). So it's effectively constant.
- Total: O(E × α(n)) which is practically O(E)

**How did we arrive at this?** Without optimizations, `find` can take O(V) in the worst case (a tall chain), making total time O(E × V). Path compression flattens the tree (makes nodes point directly to root), and union by rank keeps trees balanced. Together, they bring each operation down to nearly O(1).

**Space Complexity: O(V)**

- Parent array: O(V)
- Rank array: O(V)
- **No adjacency list needed!** We process edges directly from the input.
- Total: O(V)

**How did we arrive at this?** The DFS approach needs O(V + E) space for the adjacency list (storing 2 entries per edge). Union-Find skips the adjacency list entirely — it works directly with edges → saves O(E) space. We only need the parent and rank arrays, which are O(V).

---

## Comparison Table

| Aspect | Brute Force (DFS/BFS) | Optimized (Union-Find) |
|--------|----------------------|----------------------|
| **Strategy** | Cycle detection + Connectivity check | Edge count check + Union-Find cycle detection |
| **Data Structure** | Adjacency list + Visited set | Parent array + Rank array |
| **Time Complexity** | O(V + E) | O(E × α(n)) ≈ O(E) |
| **Space Complexity** | O(V + E) | O(V) |
| **Needs Adjacency List?** | Yes | No |
| **Early Termination** | On cycle detection | On edge count mismatch (O(1)) OR cycle |
| **Approach Type** | Graph traversal | Disjoint set operations |
| **Key Optimization** | Parent tracking to avoid false cycles | Path compression + Union by rank |
| **Best For** | Understanding tree properties | Optimal solution, graph connectivity problems |