### LeetCode: 323 [Number of Connected Components in an Undirected Graph](https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/)

## Notes:

For the OPtimized approach ,resolve the problem using union disjoint set once phase 3 is started.

### Problem Statement

You have `n` nodes labeled from `0` to `n - 1`. You are given the integer `n` and a list of `edges` where `edges[i] = [ai, bi]` indicates there is an undirected edge between nodes `ai` and `bi`.

Return **the number of connected components** in the graph.

**Example 1:**
```
Input: n = 5, edges = [[0,1],[1,2],[3,4]]
Output: 2
```

**Example 2:**
```
Input: n = 5, edges = [[0,1],[1,2],[2,3],[3,4]]
Output: 1
```

**Constraints:**
- `1 <= n <= 2000`
- `1 <= edges.length <= 5000`
- `edges[i].length == 2`
- `0 <= ai, bi < n`
- `ai != bi`
- No duplicate edges

---

### Understanding the Problem

A **connected component** is a group of nodes where you can travel from any node to any other node in that group through some path of edges. Two nodes in **different** components have no path between them.

Think of it like **friend groups** — if A knows B, and B knows C, then A, B, C are all in one group even if A doesn't directly know C. We need to count how many separate groups exist.

---

### Building Intuition with an Example

Let's use **Example 1**: `n = 5, edges = [[0,1],[1,2],[3,4]]`

**Step 1: Draw the graph**
```
0 --- 1 --- 2       3 --- 4
```

**Step 2: Identify groups visually**
- Start at node **0** → follow edge to **1** → follow edge to **2** → no more edges → **Group 1: {0, 1, 2}**
- Node **3** → follow edge to **4** → no more edges → **Group 2: {3, 4}**
- All 5 nodes accounted for → **Answer: 2**

**Step 3: How did we count?**
1. Pick any unvisited node
2. Explore ALL nodes reachable from it (mark them visited) → that's one component
3. Repeat until all nodes are visited
4. Number of times we started a new exploration = number of components

This is exactly **DFS/BFS** → our **brute force approach**.

**Can we skip building the adjacency list?** Yes! Instead of "explore from each node," we can process edges directly: start with `n` separate components, and each edge **merges** two components into one. This is **Union-Find** → our **optimized approach**.

---

## Brute Force — DFS Approach

### Algorithm

1. **Build adjacency list** from the edge list (using an object/hashmap)
2. Create a `visited` Set (empty)
3. Set `count = 0`
4. For each node `i` from `0` to `n-1`:
   - If `i` is NOT in the `visited` Set:
     - Run DFS/BFS from `i` (adds all reachable nodes to `visited`)
     - Increment `count` (found a new component)
5. Return `count`

---

### Recursive DFS Solution (Top-Down)

```js
var countComponents = function (n, edges) {
    let adjList = {};
    let visited = new Set();
    let count = 0;

    for (const [u, v] of edges) {
        if (!adjList[u]) {
            adjList[u] = [];
        }
        if (!adjList[v]) {
            adjList[v] = [];
        }
        adjList[u].push(v);
        adjList[v].push(u);
    }

    const dfs = (node) => {
        visited.add(node);
        if (adjList[node]) {
            for (const neighbor of adjList[node]) {
                if (!visited.has(neighbor)) {
                    dfs(neighbor);
                }
            }
        }
    };

    for (let i = 0; i < n; i++) {
        if (!visited.has(i)) {
            dfs(i);
            count++;
        }
    }

    return count;
};
```

### Code Explanation — Recursive DFS

```js
let adjList = {};
```
- Create an empty object to store the adjacency list. Keys are node numbers, values are arrays of neighbors. Unlike an array-based adjacency list, this only creates entries for nodes that appear in edges.

---

```js
let visited = new Set();
```
- A `Set` to track which nodes we've explored. Using a Set gives us O(1) `.add()` and `.has()` operations.

---

```js
let count = 0;
```
- Counter for connected components. Starts at 0.

---

```js
for (const [u, v] of edges) {
    if (!adjList[u]) {
        adjList[u] = [];
    }
    if (!adjList[v]) {
        adjList[v] = [];
    }
    adjList[u].push(v);
    adjList[v].push(u);
}
```
- Build the adjacency list from edges. For each edge `[u, v]`:
  - If `u` doesn't have an entry yet, create an empty array for it
  - If `v` doesn't have an entry yet, create an empty array for it
  - Add `v` to `u`'s list and `u` to `v`'s list. Since the graph is **undirected**, each edge goes both ways.

---

```js
const dfs = (node) => {
    visited.add(node);
```
- DFS helper. First action: add current node to the `visited` Set so we never revisit it.

---

```js
    if (adjList[node]) {
        for (const neighbor of adjList[node]) {
            if (!visited.has(neighbor)) {
                dfs(neighbor);
            }
        }
    }
};
```
- Check if `adjList[node]` exists (a node with no edges won't have an entry in the object). If it does, loop through all neighbors. If a neighbor is not in the `visited` Set, recursively DFS into it. This explores the **entire connected component** from the starting node.

---

```js
for (let i = 0; i < n; i++) {
    if (!visited.has(i)) {
        dfs(i);
        count++;
    }
}
```
- Main loop: check every node. If node `i` is not in the `visited` Set, it belongs to a **new component** we haven't seen. Run DFS from it (adds all connected nodes to `visited`), then increment `count`.

---

```js
return count;
```
- Return total number of components found.

---

### Iterative DFS Solution

```js
var countComponentsIterative = function (n, edges) {
    let adjList = {};
    let visited = new Set();
    let count = 0;

    for (const [u, v] of edges) {
        if (!adjList[u]) {
            adjList[u] = [];
        }
        if (!adjList[v]) {
            adjList[v] = [];
        }
        adjList[u].push(v);
        adjList[v].push(u);
    }

    for (let i = 0; i < n; i++) {
        if (!visited.has(i)) {
            const stack = [i];
            visited.add(i);
            while (stack.length > 0) {
                const node = stack.pop();
                if (adjList[node]) {
                    for (const neighbor of adjList[node]) {
                        if (!visited.has(neighbor)) {
                            visited.add(neighbor);
                            stack.push(neighbor);
                        }
                    }
                }
            }
            count++;
        }
    }

    return count;
};
```

### Code Explanation — Iterative DFS

```js
let adjList = {};
let visited = new Set();
let count = 0;
```
- Same as recursive: empty object for adjacency list, `Set` for visited tracking, and component counter.

---

```js
for (const [u, v] of edges) { ... }
```
- Same as recursive: build adjacency list from edges (create entries if they don't exist, add both directions).

---

```js
for (let i = 0; i < n; i++) {
    if (!visited.has(i)) {
```
- Same: iterate all nodes, start exploration when we find a node not in the `visited` Set.

---

```js
        const stack = [i];
        visited.add(i);
```
- Instead of recursion, use an explicit **stack**. Push starting node and add it to `visited` **immediately** (before the while loop — this prevents duplicates in the stack).

---

```js
        while (stack.length > 0) {
            const node = stack.pop();
```
- Process while stack is non-empty. Pop the top node (**LIFO** — same depth-first behavior as recursion).

---

```js
            if (adjList[node]) {
                for (const neighbor of adjList[node]) {
                    if (!visited.has(neighbor)) {
                        visited.add(neighbor);
                        stack.push(neighbor);
                    }
                }
            }
```
- Check if `adjList[node]` exists (isolated nodes won't have an entry). For each unvisited neighbor: add to `visited` Set and push to stack. This replaces the recursive `dfs(neighbor)` call.

---

```js
        }
        count++;
```
- Stack empty = entire component explored. Increment count.

---

### Dry Run — Recursive DFS

#### Example 1: `n = 5, edges = [[0,1],[1,2],[3,4]]`

**Building Adjacency List:**
```
Edge [0,1]: adjList[0] = [1], adjList[1] = [0]
Edge [1,2]: adjList[1] = [0, 2], adjList[2] = [1]
Edge [3,4]: adjList[3] = [4], adjList[4] = [3]
```

**Final adjList:**
```
adjList = { 0: [1], 1: [0, 2], 2: [1], 3: [4], 4: [3] }
```

**Initial:** `visited = {}` (empty Set), `count = 0`

---

**Main loop i = 0:** `visited.has(0)` is false → start DFS

- **dfs(0):** visited.add(0) → visited = `{0}`
  - adjList[0] exists → neighbors: [1]
    - visited.has(1) = false → **dfs(1)**
      - visited.add(1) → visited = `{0, 1}`
      - adjList[1] exists → neighbors: [0, 2]
        - visited.has(0) = true → skip
        - visited.has(2) = false → **dfs(2)**
          - visited.add(2) → visited = `{0, 1, 2}`
          - adjList[2] exists → neighbors: [1]
            - visited.has(1) = true → skip
          - dfs(2) returns
      - dfs(1) returns
  - dfs(0) returns

`count++` → **count = 1** (Component: {0, 1, 2})

---

**Main loop i = 1:** visited.has(1) = true → skip
**Main loop i = 2:** visited.has(2) = true → skip

---

**Main loop i = 3:** `visited.has(3)` is false → start DFS

- **dfs(3):** visited.add(3) → visited = `{0, 1, 2, 3}`
  - adjList[3] exists → neighbors: [4]
    - visited.has(4) = false → **dfs(4)**
      - visited.add(4) → visited = `{0, 1, 2, 3, 4}`
      - adjList[4] exists → neighbors: [3]
        - visited.has(3) = true → skip
      - dfs(4) returns
  - dfs(3) returns

`count++` → **count = 2** (Component: {3, 4})

---

**Main loop i = 4:** visited.has(4) = true → skip

**Return: count = 2** ✅

---

#### Example 2: `n = 5, edges = [[0,1],[1,2],[2,3],[3,4]]`

**Final adjList:**
```
adjList = { 0: [1], 1: [0, 2], 2: [1, 3], 3: [2, 4], 4: [3] }
```

**Initial:** `visited = {}` (empty Set), `count = 0`

---

**Main loop i = 0:** `visited.has(0)` is false → start DFS

- **dfs(0):** visited.add(0) → visited = `{0}`
  - Neighbor 1: not in visited → **dfs(1)**
    - visited.add(1) → visited = `{0, 1}`
    - Neighbor 0: in visited → skip
    - Neighbor 2: not in visited → **dfs(2)**
      - visited.add(2) → visited = `{0, 1, 2}`
      - Neighbor 1: in visited → skip
      - Neighbor 3: not in visited → **dfs(3)**
        - visited.add(3) → visited = `{0, 1, 2, 3}`
        - Neighbor 2: in visited → skip
        - Neighbor 4: not in visited → **dfs(4)**
          - visited.add(4) → visited = `{0, 1, 2, 3, 4}`
          - Neighbor 3: in visited → skip
          - dfs(4) returns
        - dfs(3) returns
      - dfs(2) returns
    - dfs(1) returns
  - dfs(0) returns

`count++` → **count = 1** (Component: {0, 1, 2, 3, 4})

---

**Main loop i = 1, 2, 3, 4:** All in visited → skip

**Return: count = 1** ✅

---

### Dry Run — Iterative DFS

#### Example 1: `n = 5, edges = [[0,1],[1,2],[3,4]]`

Same adjacency list as above: `adjList = { 0: [1], 1: [0, 2], 2: [1], 3: [4], 4: [3] }`

**Initial:** `visited = {}` (empty Set), `count = 0`

---

**Main loop i = 0:** not in visited → `stack = [0]`, `visited.add(0)` → visited = `{0}`

| Step | Pop | node | Process neighbors | Stack after | Visited |
|------|-----|------|-------------------|-------------|---------|
| 1 | 0 | 0 | 1: not in visited → add, push | [1] | {0, 1} |
| 2 | 1 | 1 | 0: in visited → skip. 2: not in visited → add, push | [2] | {0, 1, 2} |
| 3 | 2 | 2 | 1: in visited → skip | [] | {0, 1, 2} |

Stack empty → `count++` → **count = 1**

---

**Main loop i = 1, 2:** in visited → skip

**Main loop i = 3:** not in visited → `stack = [3]`, `visited.add(3)` → visited = `{0, 1, 2, 3}`

| Step | Pop | node | Process neighbors | Stack after | Visited |
|------|-----|------|-------------------|-------------|---------|
| 1 | 3 | 3 | 4: not in visited → add, push | [4] | {0, 1, 2, 3, 4} |
| 2 | 4 | 4 | 3: in visited → skip | [] | {0, 1, 2, 3, 4} |

Stack empty → `count++` → **count = 2**

---

**Main loop i = 4:** in visited → skip

**Return: count = 2** ✅

---

#### Example 2: `n = 5, edges = [[0,1],[1,2],[2,3],[3,4]]`

`adjList = { 0: [1], 1: [0, 2], 2: [1, 3], 3: [2, 4], 4: [3] }`

**Main loop i = 0:** not in visited → `stack = [0]`, `visited.add(0)` → visited = `{0}`

| Step | Pop | node | Process neighbors | Stack after | Visited |
|------|-----|------|-------------------|-------------|---------|
| 1 | 0 | 0 | 1: not in visited → add, push | [1] | {0, 1} |
| 2 | 1 | 1 | 0: in visited. 2: not in visited → add, push | [2] | {0, 1, 2} |
| 3 | 2 | 2 | 1: in visited. 3: not in visited → add, push | [3] | {0, 1, 2, 3} |
| 4 | 3 | 3 | 2: in visited. 4: not in visited → add, push | [4] | {0, 1, 2, 3, 4} |
| 5 | 4 | 4 | 3: in visited | [] | {0, 1, 2, 3, 4} |

Stack empty → `count++` → **count = 1**

**Main loop i = 1, 2, 3, 4:** All in visited → skip

**Return: count = 1** ✅

---

### Time and Space Complexity — Brute Force (DFS)

**Time Complexity: O(V + E)**

How did we arrive at this?
- **Building adjacency list:** We iterate through all `E` edges once → O(E)
- **Main loop:** We check each of the `V` nodes once → O(V)
- **DFS traversal:** Each node is visited **exactly once** (thanks to the visited array). Each edge is examined **twice** (once from each endpoint). Total work across all DFS calls = O(V + 2E) = O(V + E)
- **Total:** O(E) + O(V) + O(V + E) = **O(V + E)**

In simple terms: we visit every node once and look at every edge twice. That's it.

**Space Complexity: O(V + E)**

- **Adjacency list:** O(V + 2E) = O(V + E) — V arrays + 2E total entries
- **Visited array:** O(V)
- **Recursion stack** (recursive version): O(V) worst case — if all nodes form a line (e.g., 0→1→2→...→n-1, the recursion goes n levels deep)
- **Explicit stack** (iterative version): O(V) worst case — same reason
- **Total:** O(V + E)

The dominant cost is the adjacency list. This is where the optimized approach improves.

---

## Optimized — Union-Find (Disjoint Set Union)

### Key Idea

Instead of building an adjacency list and running DFS:
1. Start with `n` components (each node is its own group)
2. Process each edge `[u, v]` → **merge** the groups of `u` and `v`
3. Every successful merge reduces component count by 1
4. After all edges → remaining count = answer

**Why better?**
- No adjacency list → saves **O(E)** space
- No recursion stack → no stack overflow risk
- Just two arrays of size `n` → **O(V)** space

### Union-Find Solution

```js
var countComponents = function (n, edges) {
    const parent = Array.from({ length: n }, (_, i) => i);
    const rank = new Array(n).fill(0);
    let components = n;

    const find = (x) => {
        if (parent[x] !== x) {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    };

    const union = (x, y) => {
        const rootX = find(x);
        const rootY = find(y);
        if (rootX === rootY) return;
        if (rank[rootX] < rank[rootY]) {
            parent[rootX] = rootY;
        } else if (rank[rootX] > rank[rootY]) {
            parent[rootY] = rootX;
        } else {
            parent[rootY] = rootX;
            rank[rootX]++;
        }
        components--;
    };

    for (const [u, v] of edges) {
        union(u, v);
    }

    return components;
};
```

### Code Explanation — Union-Find

```js
const parent = Array.from({ length: n }, (_, i) => i);
```
- Create `parent` array where `parent[i] = i`. Each node starts as its **own root** — meaning each node is in its own component. Think of it as: "Who is my group leader?" Initially, everyone is their own leader.

---

```js
const rank = new Array(n).fill(0);
```
- `rank` array for the **union by rank** optimization. All start at 0. Rank is an upper bound on the tree height. It helps keep the trees balanced when merging.

---

```js
let components = n;
```
- Start with `n` components (each node = 1 component). Every time we merge two **different** groups, we decrement this.

---

```js
const find = (x) => {
    if (parent[x] !== x) {
        parent[x] = find(parent[x]);
    }
    return parent[x];
};
```
- **Find with path compression** (top-down recursive approach). 
- If `x` is not its own parent, recursively find the root ancestor.
- **Path compression**: `parent[x] = find(parent[x])` — after finding the root, we update `parent[x]` to point **directly** to the root. This flattens the tree so future `find()` calls are nearly O(1).

---

```js
const union = (x, y) => {
    const rootX = find(x);
    const rootY = find(y);
```
- Find the root (group leader) of both nodes `x` and `y`.

---

```js
    if (rootX === rootY) return;
```
- If both nodes already have the **same root**, they're already in the same component. Nothing to merge — return early.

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
```
- **Union by rank**: Attach the **shorter** tree under the **taller** tree to keep the overall tree balanced.
  - If rootX's tree is shorter → make rootY the parent of rootX
  - If rootY's tree is shorter → make rootX the parent of rootY
  - If equal height → pick either (we pick rootX), and increment its rank

---

```js
    components--;
```
- A successful merge means two separate components became one → decrement component count.

---

```js
for (const [u, v] of edges) {
    union(u, v);
}
```
- Process every edge. Each edge potentially merges two components.

---

```js
return components;
```
- Return the final number of components remaining.

---

### Dry Run — Union-Find

#### Example 1: `n = 5, edges = [[0,1],[1,2],[3,4]]`

**Initial State:**
```
parent     = [0, 1, 2, 3, 4]   (each node is its own root)
rank       = [0, 0, 0, 0, 0]
components = 5
```

---

**Edge [0, 1]:**
- `find(0)`: parent[0] = 0 → root = **0**
- `find(1)`: parent[1] = 1 → root = **1**
- rootX(0) ≠ rootY(1) → merge needed
- rank[0] == rank[1] == 0 (equal) → `parent[1] = 0`, `rank[0]++`
- `components--` → **4**

```
parent     = [0, 0, 2, 3, 4]
rank       = [1, 0, 0, 0, 0]
components = 4
```

Visually: node 1 now points to node 0 → {0, 1} are one group

---

**Edge [1, 2]:**
- `find(1)`: parent[1] = 0 → parent[0] = 0 → root = **0** (path compression: parent[1] stays 0)
- `find(2)`: parent[2] = 2 → root = **2**
- rootX(0) ≠ rootY(2) → merge needed
- rank[0](1) > rank[2](0) → `parent[2] = 0`
- `components--` → **3**

```
parent     = [0, 0, 0, 3, 4]
rank       = [1, 0, 0, 0, 0]
components = 3
```

Visually: node 2 now also points to node 0 → {0, 1, 2} are one group

---

**Edge [3, 4]:**
- `find(3)`: parent[3] = 3 → root = **3**
- `find(4)`: parent[4] = 4 → root = **4**
- rootX(3) ≠ rootY(4) → merge needed
- rank[3] == rank[4] == 0 (equal) → `parent[4] = 3`, `rank[3]++`
- `components--` → **2**

```
parent     = [0, 0, 0, 3, 3]
rank       = [1, 0, 0, 1, 0]
components = 2
```

Visually: node 4 points to node 3 → {3, 4} are one group

---

**All edges processed. Return: components = 2** ✅

Final groups: {0, 1, 2} and {3, 4}

---

#### Example 2: `n = 5, edges = [[0,1],[1,2],[2,3],[3,4]]`

**Initial State:**
```
parent     = [0, 1, 2, 3, 4]
rank       = [0, 0, 0, 0, 0]
components = 5
```

---

**Edge [0, 1]:**
- find(0) = 0, find(1) = 1 → different
- rank equal → `parent[1] = 0`, `rank[0]++`
- components = **4**

```
parent = [0, 0, 2, 3, 4], rank = [1, 0, 0, 0, 0]
```

---

**Edge [1, 2]:**
- find(1): parent[1] = 0 → root = **0**
- find(2) = **2** → different
- rank[0](1) > rank[2](0) → `parent[2] = 0`
- components = **3**

```
parent = [0, 0, 0, 3, 4], rank = [1, 0, 0, 0, 0]
```

---

**Edge [2, 3]:**
- find(2): parent[2] = 0 → root = **0**
- find(3) = **3** → different
- rank[0](1) > rank[3](0) → `parent[3] = 0`
- components = **2**

```
parent = [0, 0, 0, 0, 4], rank = [1, 0, 0, 0, 0]
```

---

**Edge [3, 4]:**
- find(3): parent[3] = 0 → root = **0**
- find(4) = **4** → different
- rank[0](1) > rank[4](0) → `parent[4] = 0`
- components = **1**

```
parent = [0, 0, 0, 0, 0], rank = [1, 0, 0, 0, 0]
```

---

**All edges processed. Return: components = 1** ✅

All nodes point to node 0 → one single group {0, 1, 2, 3, 4}

---

### Time and Space Complexity — Optimized (Union-Find)

**Time Complexity: O(E × α(V))** ≈ **O(E)**

How did we arrive at this?
- We iterate through all `E` edges → one `union()` call per edge
- Each `union()` calls `find()` **twice** (once for each endpoint)
- With **path compression + union by rank**, each `find()` takes **O(α(V))** amortized time
- **α(V)** is the inverse Ackermann function — it grows so incredibly slowly that for all practical input sizes (even V = 10^80), α(V) ≤ 4
- So total: O(E × α(V)) ≈ **O(E)** for all practical purposes

In simple terms: we process each edge once, and finding the root of any node is nearly instant thanks to path compression.

**Space Complexity: O(V)**

- `parent` array: O(V)
- `rank` array: O(V)
- **No adjacency list needed!** (saves O(E) compared to DFS)
- **No recursion stack** (the `find()` recursion depth is almost O(1) due to path compression)
- Total: **O(V)**

---

### Comparison: Brute Force vs Optimized

| | Brute Force (DFS) | Optimized (Union-Find) |
|---|---|---|
| **Time** | O(V + E) | O(E × α(V)) ≈ O(E) |
| **Space** | O(V + E) | O(V) |
| **Needs adjacency list?** | Yes (O(V + E) space) | No |
| **Recursion stack risk?** | Yes (O(V) deep) | No |
| **Main advantage** | Intuitive, easy to understand | Space efficient, no preprocessing |

> Both approaches are very efficient. The key advantage of Union-Find is **O(V) space** instead of O(V + E), and it processes edges **directly** without needing to build an adjacency list first.