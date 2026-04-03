# Detect Cycle in an Undirected Graph — Detailed Notes

## Core Idea

In an **undirected graph**, a cycle exists when, during a DFS traversal, we encounter a node that has **already been visited** and it is **not our immediate parent**. We track the parent to avoid a false positive — since edges are bidirectional, we can always "see" the node we just came from, and that alone doesn't mean there's a cycle.

---

## Why Do We Need `parentNode`? — The Key Insight

### The Problem: Undirected Edges Create a Trap

In a **directed** graph, if you visit a node that's already visited, it's always a real cycle. But in an **undirected** graph, every edge goes **both ways**. So when you travel from `A` to `B`, node `B`'s adjacency list **always contains `A`** (the node you just came from). If you naively check "is this neighbour already visited?", you'll get a **false positive** every time — because the parent is always visited!

### Scenario: What Happens WITHOUT Parent Tracking

Take a simple graph with **no cycle** — just two nodes connected by one edge:

```
   Edge: [0, 1]

   Adjacency List:
   0 → [1]
   1 → [0]

   Graph:
   ┌───┐         ┌───┐
   │ 0 │ ─────── │ 1 │
   └───┘         └───┘
```

**DFS without parent tracking:**

```
Step 1:  Visit node 0, mark visited.    visited = {0}
         Neighbours of 0: [1]

Step 2:  Neighbour 1 → NOT visited → recurse into dfs(1)
         Visit node 1, mark visited.    visited = {0, 1}
         Neighbours of 1: [0]

Step 3:  Neighbour 0 → VISITED!
         ❌ FALSE ALARM: "Cycle detected!" → returns true
```

```
   ┌───┐         ┌───┐
   │ 0 │ ──────▶ │ 1 │
   │vis│ ◀────── │vis│
   └───┘         └───┘
     ▲               │
     │   "0 is       │
     └── visited!    ◄┘
         Cycle??"

   ⛔ WRONG — There is NO cycle here!
   Node 1 sees node 0 only because 0 is its parent
   (the node that brought us here). The edge 1→0
   is the SAME edge 0→1, just traversed backwards.
```

> **The fundamental issue:** In an undirected graph, the edge `0—1` appears as BOTH `0→1` and `1→0` in the adjacency list. When DFS goes from 0 to 1, node 1 will always "see" node 0 as a visited neighbour — but that's just the road we came from, NOT a cycle.

---

### Scenario: What Happens WITH Parent Tracking ✅

Now we add `parentNode` to the DFS call. When we recurse from node `0` into node `1`, we pass `parentNode = 0`.

**DFS with parent tracking — Graph with NO cycle:**

```
   Edge: [0, 1]

   ┌───┐  parent=null   ┌───┐  parent=0
   │ 0 │ ─────────────▶ │ 1 │
   └───┘                └───┘
                           │
                           ▼
                     Neighbour 0:
                     visited? YES
                     Is 0 === parent(0)? YES
                     → SKIP ✅ (just the parent edge)

   Result: false (no cycle) ✅ CORRECT!
```

| Step | Call          | Neighbour | Visited? | Is Parent? | Action         |
|------|---------------|-----------|----------|------------|----------------|
| 1    | `dfs(0,null)` | `1`       | No       | —          | Recurse into 1 |
| 2    | `dfs(1, 0)`   | `0`       | Yes      | **Yes** (`0 === 0`) | **Skip** ✅ |
| 3    |               |           |          |            | return `false`  |

---

**DFS with parent tracking — Graph WITH a cycle:**

```
   Edges: [0,1], [1,2], [2,0]

   ┌───┐         ┌───┐         ┌───┐
   │ 0 │ ─────── │ 1 │ ─────── │ 2 │
   └───┘         └───┘         └───┘
     │                           │
     └───────────────────────────┘

   Adjacency List:
   0 → [1, 2]
   1 → [0, 2]
   2 → [1, 0]
```

```
   DFS path: 0 ──▶ 1 ──▶ 2
                          │
                          ▼
                    Neighbour 1: visited, 1 === parent(1) → Skip ✅
                    Neighbour 0: visited, 0 !== parent(1) → 🔴 CYCLE!

   Why is this a real cycle?
   Node 2's parent is 1 (we came from 1).
   But node 2 can ALSO reach node 0, which is visited
   and is NOT its parent. This means there's ANOTHER
   path back to 0 — that's a CYCLE.
```

| Step | Call          | Neighbour | Visited? | Is Parent? | Action                   |
|------|---------------|-----------|----------|------------|--------------------------|
| 1    | `dfs(0,null)` | `1`       | No       | —          | Recurse into 1           |
| 2    | `dfs(1, 0)`   | `0`       | Yes      | **Yes**    | Skip (parent)            |
|      |               | `2`       | No       | —          | Recurse into 2           |
| 3    | `dfs(2, 1)`   | `1`       | Yes      | **Yes**    | Skip (parent)            |
|      |               | `0`       | Yes      | **No** ❗  | `0 ≠ parent(1)` → 🔴 **CYCLE** |

---

### The Decision Tree at Each Neighbour

```
                  For each neighbour of currentNode:
                  ┌──────────────────────────────────┐
                  │     Is neighbour visited?         │
                  └──────────┬───────────┬────────────┘
                             │           │
                            NO          YES
                             │           │
                             ▼           ▼
                      ┌──────────┐  ┌─────────────────────┐
                      │ Recurse  │  │ Is neighbour === parent? │
                      │ dfs(     │  └────────┬────────┬───┘
                      │ neighbour│           │        │
                      │ current) │          YES       NO
                      └──────────┘           │        │
                                             ▼        ▼
                                        ┌────────┐ ┌──────────┐
                                        │ SKIP   │ │ 🔴 CYCLE │
                                        │ (safe) │ │ DETECTED │
                                        └────────┘ └──────────┘
```

### Summary

| Situation                         | Without Parent Tracking        | With Parent Tracking            |
|-----------------------------------|--------------------------------|---------------------------------|
| Neighbour is parent (no cycle)    | ❌ False positive — says cycle | ✅ Correctly skips              |
| Neighbour is NOT parent (cycle)   | ✅ Correctly detects cycle     | ✅ Correctly detects cycle      |
| Simple `A—B` edge                 | ❌ Always reports a fake cycle | ✅ Recognises it as parent edge |

> **In short:** `parentNode` is the mechanism that tells DFS "I already know about THIS edge — it's the one I used to arrive here. Only report a cycle if you find a DIFFERENT path back to an already-visited node."

---

## Line-by-Line Explanation

```js
var detectCycleInUndirectedGraph = function (edges) {
```
- **Line 11**: Declares the function. `edges` is an array of pairs like `[[0,1],[1,2]]`, where each pair represents an undirected edge between two nodes.

---

### Step 1 — Build the Adjacency List (Lines 13–23)

```js
    let graph = {};
```
- **Line 13**: Creates an empty object `graph` that will act as our **adjacency list**. Keys are node IDs, values are arrays of neighbors.

```js
    for (let [u, v] of edges) {
```
- **Line 14**: Iterates over each edge. Destructures the pair into `u` (source) and `v` (destination).

```js
        if (!graph[u]) { graph[u] = []; }
        if (!graph[v]) { graph[v] = []; }
```
- **Lines 15–19**: If the node doesn't have an entry yet, initialise it with an empty array. This prevents a "cannot push to undefined" error.

```js
        graph[u].push(v);
        graph[v].push(u);
```
- **Lines 21–22**: Since the graph is **undirected**, every edge `u—v` is added in **both** directions: `u → v` and `v → u`.

---

### Step 2 — Setup DFS (Lines 24–26)

```js
    let visited = new Set();
```
- **Line 24**: A `Set` to track which nodes have been visited so we don't revisit them.

```js
    const rootNode = 0;
    const rootNodeParent = null;
```
- **Lines 25–26**: The DFS starts at node `0` with no parent (`null`).

---

### Step 3 — The DFS Function (Lines 27–37)

```js
    const dfs = (currentNode, parentNode) => {
```
- **Line 27**: Defines a recursive DFS. It receives:
  - `currentNode` — where we are now.
  - `parentNode` — the node we came from (so we don't mistake the parent edge for a cycle).

```js
        visited.add(currentNode);
```
- **Line 28**: Mark the current node as visited.

```js
        for (let neighbour of graph[currentNode]) {
```
- **Line 29**: Loop through every neighbour of the current node.

```js
            if (!visited.has(neighbour)) {
                return dfs(neighbour, currentNode);
```
- **Lines 30–31**: If the neighbour has **not** been visited, recurse into it. The current node becomes the new parent. **NOTE:** the `return` here causes the DFS to propagate the result upward immediately — this is important and has implications (see the ⚠️ Bug Note at the end).

```js
            } else if (neighbour !== parentNode) {
                return true;
```
- **Lines 32–33**: If the neighbour **has** been visited **AND** it is **not** the node we just came from, then we have found a **back edge** → a **cycle exists** → return `true`.

```js
        }
        return false;
```
- **Lines 35–36**: If no unvisited neighbours led to a cycle and no back-edges were found, return `false` (no cycle detected from this node).

---

### Step 4 — Kick off DFS (Line 38)

```js
    return dfs(rootNode, rootNodeParent);
};
```
- **Line 38**: Starts the DFS from node `0` with parent `null` and returns the result.

---

## Dry Run — Example 1

### Input: `[[0, 1], [1, 2], [2, 0]]`  →  Expected: **true**

### Adjacency List Built

| Node | Neighbours |
|------|------------|
| 0    | [1, 2]     |
| 1    | [0, 2]     |
| 2    | [1, 0]     |

### DFS Trace

| Step | Call                      | Action                                                                                       |
|------|---------------------------|----------------------------------------------------------------------------------------------|
| 1    | `dfs(0, null)`            | Mark `0` visited. `visited = {0}`. Iterate neighbours `[1, 2]`.                             |
| 2    |                           | Neighbour `1`: not visited → recurse `dfs(1, 0)`.                                           |
| 3    | `dfs(1, 0)`               | Mark `1` visited. `visited = {0, 1}`. Iterate neighbours `[0, 2]`.                          |
| 4    |                           | Neighbour `0`: visited, but `0 === parentNode (0)` → skip (it's just the parent edge).       |
| 5    |                           | Neighbour `2`: not visited → recurse `dfs(2, 1)`.                                           |
| 6    | `dfs(2, 1)`               | Mark `2` visited. `visited = {0, 1, 2}`. Iterate neighbours `[1, 0]`.                       |
| 7    |                           | Neighbour `1`: visited, but `1 === parentNode (1)` → skip (parent edge).                     |
| 8    |                           | Neighbour `0`: visited **AND** `0 !== parentNode (1)` → **🔴 CYCLE DETECTED** → return `true`.|
| 9    | propagates back           | `true` bubbles up through all recursive calls.                                               |

### Result: **`true`** ✅  (The cycle is 0 → 1 → 2 → 0)

---

## Dry Run — Example 2

### Input: `[[0, 1], [1, 2], [2, 3]]`  →  Expected: **false**

### Adjacency List Built

| Node | Neighbours |
|------|------------|
| 0    | [1]        |
| 1    | [0, 2]     |
| 2    | [1, 3]     |
| 3    | [2]        |

Graph shape: `0 — 1 — 2 — 3` (a simple chain, no cycle)

### DFS Trace

| Step | Call                      | Action                                                                                       |
|------|---------------------------|----------------------------------------------------------------------------------------------|
| 1    | `dfs(0, null)`            | Mark `0` visited. `visited = {0}`. Neighbours: `[1]`.                                       |
| 2    |                           | Neighbour `1`: not visited → recurse `dfs(1, 0)`.                                           |
| 3    | `dfs(1, 0)`               | Mark `1` visited. `visited = {0, 1}`. Neighbours: `[0, 2]`.                                 |
| 4    |                           | Neighbour `0`: visited, `0 === parentNode (0)` → skip.                                      |
| 5    |                           | Neighbour `2`: not visited → recurse `dfs(2, 1)`.                                           |
| 6    | `dfs(2, 1)`               | Mark `2` visited. `visited = {0, 1, 2}`. Neighbours: `[1, 3]`.                              |
| 7    |                           | Neighbour `1`: visited, `1 === parentNode (1)` → skip.                                      |
| 8    |                           | Neighbour `3`: not visited → recurse `dfs(3, 2)`.                                           |
| 9    | `dfs(3, 2)`               | Mark `3` visited. `visited = {0, 1, 2, 3}`. Neighbours: `[2]`.                              |
| 10   |                           | Neighbour `2`: visited, `2 === parentNode (2)` → skip.                                      |
| 11   |                           | No more neighbours → return `false`.                                                        |
| 12   | propagates back           | `false` bubbles up through all recursive calls.                                              |

### Result: **`false`** ✅  (No cycle — it's a straight chain)

---

## Dry Run — Example 3

### Input: `[[0, 1], [1, 2], [2, 3], [3, 4], [1, 4]]`  →  Expected: **true**

### Adjacency List Built

| Node | Neighbours |
|------|------------|
| 0    | [1]        |
| 1    | [0, 2, 4]  |
| 2    | [1, 3]     |
| 3    | [2, 4]     |
| 4    | [3, 1]     |

```
Graph shape:

  0 — 1 — 2
      |       \
      4 ——— 3
```
The cycle is `1 — 2 — 3 — 4 — 1`.

### DFS Trace

| Step | Call                      | Action                                                                                         |
|------|---------------------------|------------------------------------------------------------------------------------------------|
| 1    | `dfs(0, null)`            | Mark `0` visited. `visited = {0}`. Neighbours: `[1]`.                                         |
| 2    |                           | Neighbour `1`: not visited → recurse `dfs(1, 0)`.                                             |
| 3    | `dfs(1, 0)`               | Mark `1` visited. `visited = {0, 1}`. Neighbours: `[0, 2, 4]`.                                |
| 4    |                           | Neighbour `0`: visited, `0 === parentNode (0)` → skip.                                        |
| 5    |                           | Neighbour `2`: not visited → recurse `dfs(2, 1)`. ⚡ (uses `return`, skips neighbour `4`)      |
| 6    | `dfs(2, 1)`               | Mark `2` visited. `visited = {0, 1, 2}`. Neighbours: `[1, 3]`.                                |
| 7    |                           | Neighbour `1`: visited, `1 === parentNode (1)` → skip.                                        |
| 8    |                           | Neighbour `3`: not visited → recurse `dfs(3, 2)`.                                             |
| 9    | `dfs(3, 2)`               | Mark `3` visited. `visited = {0, 1, 2, 3}`. Neighbours: `[2, 4]`.                             |
| 10   |                           | Neighbour `2`: visited, `2 === parentNode (2)` → skip.                                        |
| 11   |                           | Neighbour `4`: not visited → recurse `dfs(4, 3)`.                                             |
| 12   | `dfs(4, 3)`               | Mark `4` visited. `visited = {0, 1, 2, 3, 4}`. Neighbours: `[3, 1]`.                          |
| 13   |                           | Neighbour `3`: visited, `3 === parentNode (3)` → skip.                                        |
| 14   |                           | Neighbour `1`: visited **AND** `1 !== parentNode (3)` → **🔴 CYCLE DETECTED** → return `true`. |
| 15   | propagates back           | `true` bubbles up through all recursive calls.                                                 |

### Result: **`true`** ✅  (The cycle is 1 → 2 → 3 → 4 → 1)

---

## ⚠️ Bug / Limitation in This Code

The current code has a subtle issue: inside the `for` loop, the **first** unvisited neighbour immediately causes a `return dfs(...)`. This means **remaining neighbours are never explored**.

```js
if (!visited.has(neighbour)) {
    return dfs(neighbour, currentNode);  // ← returns immediately, skips rest of loop
}
```

This works **by luck** for the three test cases above because the cycle is always reachable via the first DFS path taken. But consider this graph:

```
    0
   / \
  1   2
      |
      3 — 4 — 2   (cycle between 2, 3, 4)
```
Edges: `[[0,1],[0,2],[2,3],[3,4],[4,2]]`

If the DFS from node `0` first recurses into `1` (a dead end), the `return` causes `dfs(0, null)` to return `false` immediately — **without ever exploring node `2`** and the cycle `2-3-4-2`.

### The Fix

Replace the early `return` with a conditional — only return if a cycle was actually found:

```js
const dfs = (currentNode, parentNode) => {
    visited.add(currentNode);
    for (let neighbour of graph[currentNode]) {
        if (!visited.has(neighbour)) {
            if (dfs(neighbour, currentNode)) return true;  // ← only return on true
        } else if (neighbour !== parentNode) {
            return true;
        }
    }
    return false;
}
```

This ensures **all** neighbours are explored before concluding no cycle exists.

---

## Time & Space Complexity

| Metric | Value         | Explanation                                                    |
|--------|---------------|----------------------------------------------------------------|
| Time   | **O(V + E)**  | Every vertex and edge is visited at most once during DFS.      |
| Space  | **O(V + E)**  | Adjacency list stores all edges; visited set and recursion stack use O(V). |

Where **V** = number of vertices, **E** = number of edges.
