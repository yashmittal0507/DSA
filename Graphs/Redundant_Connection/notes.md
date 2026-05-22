### [Redundant Connection — LeetCode 684](https://leetcode.com/problems/redundant-connection/description/)

---

## Understanding the Problem

You are given an array `edges` where `edges[i] = [u, v]` represents an undirected edge between nodes `u` and `v`.

The graph was **originally a tree** (a connected graph with `n` nodes and `n-1` edges, and **no cycles**). Then **one extra edge was added** — making the total edge count `n`. This one extra edge creates exactly **one cycle** in the graph.

**Your task:** Find and return that extra edge (the one that created the cycle). If multiple edges could be the answer, return the one that appears **last** in the input array.

---

## What is a Tree vs. a Graph with a Cycle?

> Think of a **tree** like a family tree — every person is connected, but there's only ONE path between any two people.
>
> Now imagine adding a second connection between two cousins — suddenly, there are **two paths** between them. That new edge is the **redundant connection**.

**Tree (valid):**
```
1 — 2
|
3
```
- 3 nodes, 2 edges. Connected. No cycle. ✅

**After adding edge [2, 3] (redundant):**
```
1 — 2
|   |
3 — ←
```
- 3 nodes, 3 edges. Now 1→2→3→1 is a cycle. ❌

---

## Building Intuition with Example 1

**Input:** `edges = [[1,2], [1,3], [2,3]]`
**Output:** `[2,3]`

Let's add edges one by one and watch what happens:

**Step 1:** Add edge `[1, 2]`
```
1 — 2      (just two nodes, no cycle)
```

**Step 2:** Add edge `[1, 3]`
```
1 — 2
|
3            (three nodes, still no cycle)
```

**Step 3:** Add edge `[2, 3]`
```
1 — 2
|   |
3 — ←        (cycle formed! 1→2→3→1)
```

When we tried to add `[2, 3]`, we noticed that **2 and 3 were already connected** (via node 1). Connecting two nodes that are already connected always creates a cycle. So `[2, 3]` is the redundant connection!

**Key Insight:** An edge is redundant if both its endpoints are **already in the same connected component** when we try to add it.

---

## How Did We Arrive at the Brute Force Approach?

### The Naive Idea

For each edge in the list, we ask: "Does adding this edge create a cycle?"
- We can check this by doing a **DFS/BFS** to see if the two nodes are already connected **before** adding the edge.
- If they are already connected → this edge is redundant → return it.
- If they are not connected → add the edge to the graph and move on.

We process edges from left to right, and since we want the **last** redundant edge, we keep updating our answer. Wait — actually, in this problem there is **exactly one cycle**, so the first edge we find that creates a cycle is our answer (and since there's only one such edge, it's automatically the last one too).

### Algorithm (Brute Force)

```
1. Build an empty adjacency list (graph)
2. For each edge [u, v] in edges:
     a. Run DFS/BFS from u to see if v is reachable (without using this edge)
     b. If v is reachable from u → they're already connected → return [u, v]
     c. Otherwise → add edge [u, v] to the graph and continue
```

---

## ⚠️ Why Can't We Build the Full Graph First?

This is the most common mistake people make with this approach. Let's see exactly what breaks.

**Tempting but wrong idea:** "Let me just add ALL edges to the graph first, then loop over each edge and DFS to check if it creates a cycle."

Let's trace what happens with Example 1: `edges = [[1,2], [1,3], [2,3]]`

**Step 0 (wrong approach):** Build the full graph immediately.
```
adj = { 1: [2, 3], 2: [1, 3], 3: [1, 2] }   ← all 3 edges added at once
```

**Now check each edge:**

- Check `[1, 2]`: DFS from 1 — is 2 reachable?
  - Neighbor of 1 is **2** → found immediately! ← But wait, this is the direct edge `[1,2]` itself!
  - Returns YES → we'd incorrectly return `[1, 2]` ❌ (wrong answer, should be `[2, 3]`)

**The problem:** The edge `[1, 2]` is already IN the graph when we check it. So DFS finds the direct connection `1 → 2` through the very edge we're questioning. Every single edge will look redundant because every edge connects directly to its own endpoint. We'd always return the **first** edge, which is almost never the correct answer.

**The fix — incremental build:** We check **before** adding. At the time we check edge `[u, v]`, that edge doesn't exist in the graph yet. So DFS can only find a path through other, already-added edges. If it finds one, those two nodes were already connected → adding `[u, v]` now would create a redundant connection.

```
                ┌──────────────────────────────────────────────────┐
                │  For each edge [u, v]:                           │
                │    1. DFS: Is v reachable from u? (graph so far) │
                │       YES → return [u, v]  ← redundant edge      │
                │       NO  → add [u, v] to graph, continue        │
                └──────────────────────────────────────────────────┘
                          ↑ The edge being checked is NOT yet in the graph
```

---

## Dry Run: Brute Force on Example 1

**Input:** `edges = [[1,2], [1,3], [2,3]]`

**Starting state:** Graph is empty. `adj = {}`

> Remember: For each edge [u, v], we first run DFS to check if u and v are already connected. Only if they are NOT connected do we add the edge to the graph.

---

### 🔵 Iteration 1: Process edge `[1, 2]`

**Question:** Is node `2` already reachable from node `1` in the current graph?

- **Current graph:** empty — no edges at all
- **visited = new Set()** ← fresh start
- **DFS(src=1, target=2):**
  - `src (1) === target (2)`? No
  - Mark `1` as visited → `visited = {1}`
  - `adj[1]` = `[]` (empty, no neighbors yet)
  - No neighbors to explore → return `false`
- **Result: NOT reachable** → edge `[1,2]` is safe to add

**Add edge `[1, 2]` to graph:**
```
adj = { 1: [2], 2: [1] }
```

---

### 🔵 Iteration 2: Process edge `[1, 3]`

**Question:** Is node `3` already reachable from node `1` in the current graph?

- **Current graph:** `adj = { 1: [2], 2: [1] }`
- **visited = new Set()** ← fresh start (ignoring anything from iteration 1)
- **DFS(src=1, target=3):**
  - `src (1) === target (3)`? No
  - Mark `1` as visited → `visited = {1}`
  - Neighbors of `1`: `[2]` → try neighbor `2`
    - **DFS(src=2, target=3):**
      - `src (2) === target (3)`? No
      - Mark `2` as visited → `visited = {1, 2}`
      - Neighbors of `2`: `[1]` → try neighbor `1`
        - `1` is already in `visited` → SKIP
      - No more neighbors → return `false`
  - No more neighbors of `1` to try → return `false`
- **Result: NOT reachable** → edge `[1,3]` is safe to add

**Add edge `[1, 3]` to graph:**
```
adj = { 1: [2, 3], 2: [1], 3: [1] }
```

---

### 🔴 Iteration 3: Process edge `[2, 3]`

**Question:** Is node `3` already reachable from node `2` in the current graph?

- **Current graph:** `adj = { 1: [2, 3], 2: [1], 3: [1] }`
- **visited = new Set()** ← fresh start
- **DFS(src=2, target=3):**
  - `src (2) === target (3)`? No
  - Mark `2` as visited → `visited = {2}`
  - Neighbors of `2`: `[1]` → try neighbor `1`
    - **DFS(src=1, target=3):**
      - `src (1) === target (3)`? No
      - Mark `1` as visited → `visited = {2, 1}`
      - Neighbors of `1`: `[2, 3]` → try neighbor `2`
        - `2` is already in `visited` → SKIP
      - Try neighbor `3`:
        - **DFS(src=3, target=3):**
          - `src (3) === target (3)`? ✅ YES → return `true`
      - Got `true` → return `true`
  - Got `true` → return `true`
- **Result: REACHABLE via path `2 → 1 → 3`**
- **Edge `[2, 3]` is REDUNDANT → return `[2, 3]`** ✅

---

---

## Dry Run: Brute Force on Example 2

**Input:** `edges = [[1,2], [2,3], [3,4], [1,4], [1,5]]`

**Starting state:** Graph is empty. `adj = {}`

---

### 🔵 Iteration 1: Process edge `[1, 2]`

**Question:** Is node `2` already reachable from node `1`?

- **Current graph:** empty
- **visited = new Set()** ← fresh
- **DFS(src=1, target=2):**
  - Mark `1` → `visited = {1}`
  - `adj[1]` = `[]` → no neighbors → return `false`
- **Result: NOT reachable**

**Add edge `[1, 2]`:**
```
adj = { 1: [2], 2: [1] }
```

---

### 🔵 Iteration 2: Process edge `[2, 3]`

**Question:** Is node `3` already reachable from node `2`?

- **Current graph:** `adj = { 1: [2], 2: [1] }`
- **visited = new Set()** ← fresh
- **DFS(src=2, target=3):**
  - Mark `2` → `visited = {2}`
  - Neighbors of `2`: `[1]` → try `1`
    - **DFS(src=1, target=3):**
      - Mark `1` → `visited = {2, 1}`
      - Neighbors of `1`: `[2]` → `2` is already visited → SKIP
      - No more neighbors → return `false`
  - No more neighbors → return `false`
- **Result: NOT reachable**

**Add edge `[2, 3]`:**
```
adj = { 1: [2], 2: [1, 3], 3: [2] }
```

---

### 🔵 Iteration 3: Process edge `[3, 4]`

**Question:** Is node `4` already reachable from node `3`?

- **Current graph:** `adj = { 1:[2], 2:[1,3], 3:[2] }`
- **visited = new Set()** ← fresh
- **DFS(src=3, target=4):**
  - Mark `3` → `visited = {3}`
  - Neighbors of `3`: `[2]` → try `2`
    - **DFS(src=2, target=4):**
      - Mark `2` → `visited = {3, 2}`
      - Neighbors of `2`: `[1, 3]`
        - Try `1`:
          - **DFS(src=1, target=4):**
            - Mark `1` → `visited = {3, 2, 1}`
            - Neighbors of `1`: `[2]` → `2` already visited → SKIP
            - return `false`
        - Try `3`: already visited → SKIP
      - return `false`
  - No more neighbors → return `false`
- **Result: NOT reachable**

**Add edge `[3, 4]`:**
```
adj = { 1:[2], 2:[1,3], 3:[2,4], 4:[3] }
```

---

### 🔴 Iteration 4: Process edge `[1, 4]`

**Question:** Is node `4` already reachable from node `1`?

- **Current graph:** `adj = { 1:[2], 2:[1,3], 3:[2,4], 4:[3] }`
- **visited = new Set()** ← fresh
- **DFS(src=1, target=4):**
  - Mark `1` → `visited = {1}`
  - Neighbors of `1`: `[2]` → try `2`
    - **DFS(src=2, target=4):**
      - Mark `2` → `visited = {1, 2}`
      - Neighbors of `2`: `[1, 3]`
        - `1` already visited → SKIP
        - Try `3`:
          - **DFS(src=3, target=4):**
            - Mark `3` → `visited = {1, 2, 3}`
            - Neighbors of `3`: `[2, 4]`
              - `2` already visited → SKIP
              - Try `4`:
                - **DFS(src=4, target=4):**
                  - `src (4) === target (4)`? ✅ YES → return `true`
              - Got `true` → return `true`
          - Got `true` → return `true`
      - Got `true` → return `true`
  - Got `true` → return `true`
- **Result: REACHABLE via path `1 → 2 → 3 → 4`**
- **Edge `[1, 4]` is REDUNDANT → return `[1, 4]`** ✅

---

### ⏹️ Iteration 5: Never reached

We already returned at iteration 4. Edge `[1, 5]` is never processed.

---

## Brute Force Code (JavaScript)

```javascript
var findRedundantConnection = function(edges) {
    const n = edges.length;
    const adj = Array.from({ length: n + 1 }, () => []);

    // visited is declared in the outer loop scope, DFS accesses it via closure
    let visited;

    const dfs = (src, target) => {
        if (src === target) return true;
        visited.add(src);
        for (const neighbor of adj[src]) {
            if (!visited.has(neighbor)) {
                if (dfs(neighbor, target)) return true;
            }
        }
        return false;
    };

    for (const [u, v] of edges) {
        visited = new Set(); // fresh visited set for each edge check
        // Check if u and v are already connected before adding this edge
        if (dfs(u, v)) return [u, v];
        // Not connected → safe to add
        adj[u].push(v);
        adj[v].push(u);
    }
};
```

---

## ⚠️ Why Must `visited` Be Reset for Every Edge?

You might think: "Can't I just create `visited = new Set()` once, outside the loop, and reuse it?"

**No — and here's exactly what breaks if you do.**

Consider Example 1: `edges = [[1,2], [1,3], [2,3]]`

**Iteration 1 — checking edge `[1, 2]`:**
- DFS starts at node `1`
- Marks `1` as visited → `visited = { 1 }`
- Checks neighbors of 1 → none yet (graph empty) → returns `false`
- Edge `[1,2]` is safe, add it to graph

**Iteration 2 — checking edge `[1, 3]`** ← Here's the bug:
- DFS starts at node `1`
- But `1` is **already in `visited`** from iteration 1!
- DFS immediately sees `1` is visited, skips it, does nothing
- Returns `false` → edge appears safe (correct outcome, but for the wrong reason — it got lucky)

**Iteration 3 — checking edge `[2, 3]`:**
- DFS starts at node `2`
- `2` is not in visited yet, so it marks `2`, visits neighbor `1`
- `1` is **already in visited** → skips it!
- Never reaches `3` → returns `false` ← **WRONG! Should have found the path 2→1→3**
- Edge `[2, 3]` is treated as safe, added to graph
- **Function returns nothing (undefined)** — the redundant edge is missed entirely ❌

**The root cause:** `visited` from iteration 1 is still "polluted" with node `1`. When iteration 3 tries to traverse through node `1` (the path `2→1→3`), it gets blocked by the leftover mark from a completely unrelated earlier check.

**Rule:** Every DFS is asking a fresh, independent question: *"In the current graph (edges added so far), are u and v already connected?"* Each question needs a clean slate — no memory of previous questions.

```
Iteration 1 check: visited = new Set()  ← start clean
Iteration 2 check: visited = new Set()  ← start clean (ignore iter 1's marks)
Iteration 3 check: visited = new Set()  ← start clean (ignore iter 1 & 2's marks)
```

## ❓ Then What is `visited` Even For?

If we reset it every iteration, you might wonder: *"Why have `visited` at all? Can we just remove it?"*

**No — it's essential, but for a different reason: preventing infinite loops within a single DFS.**

Remember, this is an **undirected graph**. Every edge goes both ways:
- Edge `[1, 2]` means: 1's neighbors include 2, AND 2's neighbors include 1

So when DFS is at node `1` and looks at neighbor `2`, then moves to `2` and looks at its neighbors — it sees `1` again. Without `visited`, it would bounce back and forth forever:

```
DFS: 1 → 2 → 1 → 2 → 1 → 2 → ...  ← infinite loop! 💥
```

`visited` blocks this by remembering which nodes have already been explored **in the current DFS traversal**:

```
DFS: 1 → visited.add(1)
       → neighbor 2 → visited.add(2)
           → neighbor 1 → already in visited, SKIP ✅
           → no more neighbors → backtrack
```

So `visited` has two different scopes of concern:

| Scope | Purpose |
|-------|---------|
| **Between iterations** (outer loop) | Reset each time — so one edge check doesn't contaminate the next |
| **Within a single DFS** (recursive calls) | Track visited nodes — prevent infinite back-and-forth in undirected graph |

> Think of it like exploring a maze. Within one exploration attempt, you mark rooms you've entered so you don't enter them again (within-DFS). But if you fail and start a new attempt, you erase all your marks and start fresh (reset per iteration).

## Brute Force Complexity

| | Complexity | Reason |
|--|--|--|
| **Time** | O(n²) | For each of n edges, we run a DFS that can visit n nodes |
| **Space** | O(n) | Adjacency list + visited set |

**Why is it slow?** For each edge, we build and traverse the entire graph from scratch. As the graph grows, the DFS gets more expensive. Can we do better?

---

---

## Optimized Approach: Union-Find (Disjoint Set Union)

### Building the Intuition First

Before jumping to the algorithm, let's think about what we're really checking.

At every step, we want to know: **"Are these two nodes already in the same connected group?"**

Imagine groups of friends:
- Initially, everyone is their own group: `{1}, {2}, {3}, {4}, {5}`
- When we add edge `[1, 2]`, we merge groups → `{1, 2}, {3}, {4}, {5}`
- When we add edge `[2, 3]`, we merge → `{1, 2, 3}, {4}, {5}`
- When we add edge `[3, 4]`, we merge → `{1, 2, 3, 4}, {5}`
- When we add edge `[1, 4]`: both 1 and 4 are in group `{1, 2, 3, 4}` → **SAME GROUP → CYCLE!**

We need a data structure that can:
1. **Find:** Quickly tell which group a node belongs to
2. **Union:** Quickly merge two groups into one

That's exactly **Union-Find (Disjoint Set Union)**!

---

### How Union-Find Works

**Core Idea:** Each group is represented by a **representative node** (called the root or parent). To check if two nodes are in the same group, we just check if they have the **same root**.

**`parent[]` array:** `parent[i]` = the parent of node `i`. If `parent[i] == i`, then `i` is the root of its own group.

**Initially** (before adding any edges):
```
parent = [_, 1, 2, 3, 4, 5]   (index 0 is unused, nodes are 1-indexed)
             ↑  ↑  ↑  ↑  ↑
         each node is its own parent (its own group)
```

**Operation 1: `find(x)`** — Returns the root of node x's group
```
find(x):
    if parent[x] == x:       ← x is its own parent, so x IS the root
        return x
    parent[x] = find(parent[x])   ← PATH COMPRESSION: shortcut directly to root
    return parent[x]
```

**Operation 2: `union(x, y)`** — Merges the groups of x and y
```
union(x, y):
    rootX = find(x)
    rootY = find(y)
    
    if rootX == rootY:        ← same root = same group = CYCLE DETECTED!
        return false          ← cannot union, this edge is redundant
    
    parent[rootX] = rootY    ← attach one root under the other
    return true               ← union successful
```

---

### What is Path Compression? (And Why Does It Matter?)

Without path compression, `find()` might have to climb a long chain:
```
1 → 2 → 3 → 4 → 5   (parent chain, takes O(n) to find root)
```

With path compression, after calling `find(1)`:
```
1 → 5          (all nodes point directly to root, future finds are O(1))
2 → 5
3 → 5
4 → 5
```

This makes Union-Find nearly **O(1) per operation** (amortized, technically O(α(n)) where α is the inverse Ackermann function — essentially constant).

---

### Algorithm (Optimized — Union-Find)

```
1. Initialize parent array: parent[i] = i for all i from 1 to n

2. Define find(x):
     if parent[x] != x:
         parent[x] = find(parent[x])   ← path compression
     return parent[x]

3. Define union(x, y):
     rootX = find(x)
     rootY = find(y)
     if rootX == rootY: return false   ← cycle detected
     parent[rootX] = rootY
     return true

4. For each edge [u, v] in edges:
     if union(u, v) == false:
         return [u, v]                 ← this edge is the redundant one
```

---

## Dry Run: Union-Find on Example 1

**Input:** `edges = [[1,2], [1,3], [2,3]]`

**Initial State:**
```
parent = [_, 1, 2, 3]
              ↑  ↑  ↑
          node 1  2  3 — each is its own parent (own group)

Groups: {1}, {2}, {3}
```

> Reminder: `find(x)` returns the ROOT of x's group. `union(x,y)` merges their groups. If both roots are the same → cycle detected.

---

### 🟢 Iteration 1: Process edge `[1, 2]` — call `union(1, 2, parent)`

**Step A — find(1, parent):**
- `parent[1]` = 1 → `parent[node] === node` → node IS the root
- return **1**

**Step B — find(2, parent):**
- `parent[2]` = 2 → `parent[node] === node` → node IS the root
- return **2**

**Step C — Compare roots:**
- rootX = 1, rootY = 2 → 1 ≠ 2 → **No cycle**
- `union`: `parent[rootY] = rootX` → `parent[2] = 1`

```
parent before: [_, 1, 2, 3]
parent after:  [_, 1, 1, 3]
                      ↑
                  2's parent is now 1 → Groups: {1, 2}, {3}
```

---

### 🟢 Iteration 2: Process edge `[1, 3]` — call `union(1, 3, parent)`

**Step A — find(1, parent):**
- `parent[1]` = 1 → node IS the root
- return **1**

**Step B — find(3, parent):**
- `parent[3]` = 3 → node IS the root
- return **3**

**Step C — Compare roots:**
- rootX = 1, rootY = 3 → 1 ≠ 3 → **No cycle**
- `union`: `parent[rootY] = rootX` → `parent[3] = 1`

```
parent before: [_, 1, 1, 3]
parent after:  [_, 1, 1, 1]
                         ↑
                 3's parent is now 1 → Groups: {1, 2, 3} — root is 1
```

---

### 🔴 Iteration 3: Process edge `[2, 3]` — call `union(2, 3, parent)`

**Step A — find(2, parent):**
- `parent[2]` = 1 → not the root, recurse
  - **find(1, parent):**
    - `parent[1]` = 1 → IS the root → return **1**
  - Path compression: `parent[2] = 1` (already 1, no change)
- return **1**

**Step B — find(3, parent):**
- `parent[3]` = 1 → not the root, recurse
  - **find(1, parent):**
    - `parent[1]` = 1 → IS the root → return **1**
  - Path compression: `parent[3] = 1` (already 1, no change)
- return **1**

**Step C — Compare roots:**
- rootX = 1, rootY = 1 → **1 == 1 → SAME ROOT → CYCLE DETECTED!**
- return `false` → outer loop returns **`[2, 3]`** ✅

```
Final parent: [_, 1, 1, 1]
               Nodes 1, 2, 3 all belong to the same group (root = 1)
               Adding [2,3] would be redundant — they're already connected
```

---

---

## Dry Run: Union-Find on Example 2

**Input:** `edges = [[1,2], [2,3], [3,4], [1,4], [1,5]]`

**Initial State:**
```
parent = [_, 1, 2, 3, 4, 5]
              ↑  ↑  ↑  ↑  ↑
          each node is its own parent

Groups: {1}, {2}, {3}, {4}, {5}
```

---

### 🟢 Iteration 1: Process edge `[1, 2]` — call `union(1, 2, parent)`

**find(1):** `parent[1]` = 1 → IS root → return **1**

**find(2):** `parent[2]` = 2 → IS root → return **2**

**Compare:** 1 ≠ 2 → No cycle → `parent[2] = 1`

```
parent: [_, 1, 1, 3, 4, 5]    Groups: {1,2}, {3}, {4}, {5}
```

---

### 🟢 Iteration 2: Process edge `[2, 3]` — call `union(2, 3, parent)`

**find(2):**
- `parent[2]` = 1 → not root, recurse
  - **find(1):** `parent[1]` = 1 → IS root → return **1**
  - Path compression: `parent[2] = 1` (no change)
- return **1**

**find(3):** `parent[3]` = 3 → IS root → return **3**

**Compare:** 1 ≠ 3 → No cycle → `parent[3] = 1`

```
parent: [_, 1, 1, 1, 4, 5]    Groups: {1,2,3}, {4}, {5}
```

---

### 🟢 Iteration 3: Process edge `[3, 4]` — call `union(3, 4, parent)`

**find(3):**
- `parent[3]` = 1 → not root, recurse
  - **find(1):** `parent[1]` = 1 → IS root → return **1**
  - Path compression: `parent[3] = 1` (no change)
- return **1**

**find(4):** `parent[4]` = 4 → IS root → return **4**

**Compare:** 1 ≠ 4 → No cycle → `parent[4] = 1`

```
parent: [_, 1, 1, 1, 1, 5]    Groups: {1,2,3,4}, {5}
```

---

### 🔴 Iteration 4: Process edge `[1, 4]` — call `union(1, 4, parent)`

**find(1):** `parent[1]` = 1 → IS root → return **1**

**find(4):**
- `parent[4]` = 1 → not root, recurse
  - **find(1):** `parent[1]` = 1 → IS root → return **1**
  - Path compression: `parent[4] = 1` (no change)
- return **1**

**Compare:** rootX = 1, rootY = 1 → **1 == 1 → SAME ROOT → CYCLE DETECTED!**
- return `false` → outer loop returns **`[1, 4]`** ✅

```
Nodes 1 and 4 are already in the same group (root = 1).
Path that connects them: 1 — 2 — 3 — 4
Adding [1,4] would be redundant.
```

---

### ⏹️ Iteration 5: Never reached

We already returned at iteration 4. Edge `[1, 5]` is never processed.

---

## Step-by-Step Parent Array Visualization (Example 2)

| Step | Edge | find(u) trace | find(v) trace | Same root? | Action | parent array |
|------|------|--------------|--------------|-----------|--------|-------------|
| Start | — | — | — | — | Initialize | [_, 1, 2, 3, 4, 5] |
| 1 | [1,2] | 1→1 (root) | 2→2 (root) | 1≠2 No | parent[2]=1 | [_, 1, 1, 3, 4, 5] |
| 2 | [2,3] | 2→1→1 (root) | 3→3 (root) | 1≠3 No | parent[3]=1 | [_, 1, 1, 1, 4, 5] |
| 3 | [3,4] | 3→1→1 (root) | 4→4 (root) | 1≠4 No | parent[4]=1 | [_, 1, 1, 1, 1, 5] |
| 4 | [1,4] | 1→1 (root) | 4→1→1 (root) | **1==1 YES** | **Return [1,4]** ✅ | — |

---

## Optimized Code (JavaScript)

> **Understanding this line before reading the code:**
> ```javascript
> const parent = Array.from({ length: n + 1 }, (_, i) => i);
> ```
> `Array.from` creates an array from an array-like object. It takes two arguments:
> 1. `{ length: n + 1 }` — a fake array-like object that just says "make me an array of length n+1". We use `n+1` because nodes are **1-indexed** (1 to n), so index 0 is unused.
> 2. `(_, i) => i` — a **mapper function** called once for each index. It receives two args: the current value `_` (which we don't care about, hence `_`) and the index `i`. We return `i`, so every slot gets filled with its own index.
>
> **Result for n=3:**
> ```
> parent = [0, 1, 2, 3]
>            ↑  ↑  ↑  ↑
>           i=0 i=1 i=2 i=3   ← each slot equals its own index
> ```
> Index 0 is never used. `parent[1]=1`, `parent[2]=2`, `parent[3]=3` — each node is its own parent, meaning each node starts in its own isolated group.
>
> This is exactly the same as writing:
> ```javascript
> const parent = [_, _, _, _];  // length n+1
> for (let i = 0; i <= n; i++) parent[i] = i;
> ```
> `Array.from` just does it in one clean line.

```javascript
var findRedundantConnection = function(edges) {
    const n = edges.length;
    const parent = Array.from({ length: n + 1 }, (_, i) => i); // parent[i] = i

    const find = (x) => {
        if (parent[x] !== x) {
            parent[x] = find(parent[x]); // path compression
        }
        return parent[x];
    };

    const union = (x, y) => {
        const rootX = find(x);
        const rootY = find(y);
        if (rootX === rootY) return false; // cycle detected
        parent[rootX] = rootY;             // merge groups
        return true;
    };

    for (const [u, v] of edges) {
        if (!union(u, v)) return [u, v]; // first edge that creates a cycle
    }
};
```

---

## Optimized Code (Python)

```python
def findRedundantConnection(edges):
    n = len(edges)
    parent = list(range(n + 1))  # parent[i] = i

    def find(x):
        if parent[x] != x:
            parent[x] = find(parent[x])  # path compression
        return parent[x]

    def union(x, y):
        rootX = find(x)
        rootY = find(y)
        if rootX == rootY:
            return False  # cycle detected
        parent[rootX] = rootY  # merge
        return True

    for u, v in edges:
        if not union(u, v):
            return [u, v]
```

---

## Why Does This Work? (Connecting the Dots)

> A tree has **n nodes and n-1 edges**, and every pair of nodes has **exactly one path** between them.
>
> When we add the **nth edge** `[u, v]`, if `u` and `v` are already in the same connected component, then there are now **two paths** between them → that's a cycle.
>
> Union-Find tracks which component each node belongs to. Adding `[u, v]` when `find(u) == find(v)` is exactly the moment a cycle forms. That edge is redundant.

---

## Comparing the Two Approaches

| | Brute Force (DFS per edge) | Optimized (Union-Find) |
|--|--|--|
| **Idea** | Before adding each edge, DFS to check if endpoints are already connected | Use parent array to track groups; detect cycle when both endpoints share a root |
| **Time** | O(n²) — DFS on growing graph for each edge | O(n · α(n)) ≈ **O(n)** — nearly constant per operation |
| **Space** | O(n) — adjacency list + visited set | O(n) — just the parent array |
| **Code Complexity** | Moderate — DFS with visited tracking | Simple — just find + union functions |
| **Handles cycle detection?** | Indirectly via DFS reachability | Directly via same-root check |

---

## Complexity Summary

### Brute Force
- **Time:** O(n²) — Each DFS takes O(n), called n times
- **Space:** O(n) — Adjacency list

### Union-Find (Optimized)
- **Time:** O(n · α(n)) ≈ **O(n)** — α(n) is the inverse Ackermann function (practically constant, ≤ 5 for any realistic input)
- **Space:** O(n) — Parent array

---

## Quick Revision

```
PROBLEM:
- Graph was a tree + 1 extra edge was added → creates exactly 1 cycle
- Find and return that extra edge (if tie, return the last one in input)

BRUTE FORCE:
- For each edge [u,v]: DFS from u, check if v is reachable
- If yes → redundant → return it. If no → add edge to graph.
- Time: O(n²)

UNION-FIND (OPTIMIZED):
- parent[i] = i initially (each node is its own group)
- find(x): returns root of x's group (with path compression)
- union(x, y): merges groups; returns false if same root (cycle!)
- For each edge: if union returns false → return that edge
- Time: O(n)

KEY INSIGHT:
- An edge is redundant if BOTH endpoints are already in the SAME connected component
- Union-Find detects this instantly by checking if find(u) == find(v)
```

---

## When to Use Union-Find

Look for these signals in a problem:
- "Connected components" in a graph
- Detect if adding an edge creates a **cycle**
- "Are these two nodes in the same group?"
- Merging groups dynamically as you process input

> [!TIP]
> Union-Find is the go-to tool whenever you need to **dynamically track connected components** as edges are added one by one. It's much faster than running DFS/BFS repeatedly.
