### Leetcode: 1971 [Find if Path Exists in Graph](https://leetcode.com/problems/find-if-path-exists-in-graph/description/)


### DFS using recursive approach Algorithm

- Here first we need to create a adjacency list using edges array.
- Then we will use DFS to find if there is a path from source to destination recursively.
- we will keep on comparing if currentNode === destination, if yes then we have reached the destination node.

### DFS recursive code explanation

```js
var validPath = function (nodes, edges, source, destination) {
```
- We define a function `validPath` that takes:
  - `nodes` — total number of nodes in the graph
  - `edges` — array of edges, where each edge is `[node1, node2]`
  - `source` — the starting node
  - `destination` — the node we want to reach

---

```js
    let adjacencyMap = {}, visited = new Set();
```
- `adjacencyMap` — an empty object that will store the **adjacency list** representation of the graph. Each key is a node, and its value is an array of its neighbors.
- `visited` — a **Set** to track which nodes we've already visited during DFS. This prevents infinite loops in cyclic graphs (e.g., Example 1 has a cycle: 0→1→2→0).

---

```js
    for (let [node1, node2] of edges) {
```
- We iterate over each edge in the `edges` array using **destructuring**. Each edge is `[node1, node2]`, meaning there is an undirected connection between `node1` and `node2`.

---

```js
        if (!adjacencyMap[node1]) adjacencyMap[node1] = [];
        if (!adjacencyMap[node2]) adjacencyMap[node2] = [];
```
- Before pushing neighbors, we check if the key already exists in `adjacencyMap`. If not, we **initialize it with an empty array**. This prevents `TypeError: Cannot read property 'push' of undefined`.

---

```js
        adjacencyMap[node1].push(node2);
        adjacencyMap[node2].push(node1);
```
- Since this is an **undirected graph**, we add the edge in **both directions**:
  - `node1`'s neighbor list gets `node2`
  - `node2`'s neighbor list gets `node1`

---

```js
    }
```
- End of the adjacency list construction loop. At this point, `adjacencyMap` is fully built.

---

```js
    const dfs = (currentNode) => {
```
- We define an **inner recursive function** `dfs` that takes a `currentNode` as argument. This function will explore the graph depth-first starting from `currentNode`.
- **Why no explicit stack?** Because recursion uses the **call stack** implicitly — each recursive call pushes a new frame onto the call stack, which acts exactly like a DFS stack.

---

```js
        if (currentNode === destination) return true;
```
- **Base case**: If the `currentNode` is the `destination`, we've found a valid path! Return `true` immediately. This `true` will **bubble up** through all the recursive calls.

---

```js
        visited.add(currentNode);
```
- We mark `currentNode` as **visited** by adding it to the `visited` Set. This ensures we don't revisit this node and get stuck in an infinite loop.

---

```js
        for (let neighbor of adjacencyMap[currentNode]) {
```
- We iterate over all **neighbors** of the `currentNode` using the adjacency list.

---

```js
            if (!visited.has(neighbor)) {
```
- We check: **has this neighbor already been visited?**
  - If **NOT visited** → we explore it recursively.
  - If **already visited** → we skip it to avoid cycles.

---

```js
                if (dfs(neighbor)) return true;
```
- We **recursively call** `dfs` on this unvisited neighbor.
- **Key insight**: If the recursive call returns `true` (meaning it found a path to `destination`), we immediately return `true` — **no need to check other neighbors**. The `true` propagates up through the entire call stack.
- If it returns `false`, the loop continues to the next neighbor.

---

```js
            }
        }
```
- End of the `if` check and the `for` loop.

---

```js
        return false;
```
- If we've exhausted **all neighbors** of `currentNode` without finding a path to `destination`, we return `false`. This means there's no path through this particular branch.

---

```js
    }
```
- End of the `dfs` function definition.

---

```js
    return dfs(source);
```
- We **kick off** the DFS traversal from the `source` node and return whatever it returns (`true` if a path exists, `false` otherwise).

---

### Dry run

---

#### Example 1: `n = 3, edges = [[0,1],[1,2],[2,0]], source = 0, destination = 2`

**Step 1: Build the adjacency list**

Processing edges one by one:

| Edge | adjacencyMap after processing |
|------|-------------------------------|
| [0, 1] | `{ 0: [1], 1: [0] }` |
| [1, 2] | `{ 0: [1], 1: [0, 2], 2: [1] }` |
| [2, 0] | `{ 0: [1, 2], 1: [0, 2], 2: [1, 0] }` |

**Final adjacency list:**
```
0 → [1, 2]
1 → [0, 2]
2 → [1, 0]
```

**The graph looks like this:**
```
    0 --- 1
     \   /
      \ /
       2
```

**Step 2: DFS traversal** — `dfs(0)` is called (source = 0, destination = 2)

---

**Call 1: `dfs(0)`**
```
currentNode = 0
Is 0 === 2 (destination)?  → ❌ No
visited.add(0)             → visited = {0}
Neighbors of 0: [1, 2]
```

- **neighbor = 1**: Is 1 in visited? ❌ No → call `dfs(1)`

---

**Call 2: `dfs(1)`** (called from dfs(0))
```
currentNode = 1
Is 1 === 2 (destination)?  → ❌ No
visited.add(1)             → visited = {0, 1}
Neighbors of 1: [0, 2]
```

- **neighbor = 0**: Is 0 in visited? ✅ Yes → **Skip** (already visited)
- **neighbor = 2**: Is 2 in visited? ❌ No → call `dfs(2)`

---

**Call 3: `dfs(2)`** (called from dfs(1))
```
currentNode = 2
Is 2 === 2 (destination)?  → ✅ YES! return true 🎉
```

---

**Unwinding the call stack:**

```
dfs(2) returns true
  → dfs(1): if (dfs(2)) return true  →  returns true
    → dfs(0): if (dfs(1)) return true  →  returns true
```

**Final Answer:** `true` ✅ — Path found: **0 → 1 → 2**

**Call Stack Visualization:**

```
dfs(0)  ← returns true
  └── dfs(1)  ← returns true
        └── dfs(2)  ← returns true (base case: currentNode === destination)
```

---

#### Example 2: `n = 6, edges = [[0,1],[0,2],[3,5],[5,4],[4,3]], source = 0, destination = 5`

**Step 1: Build the adjacency list**

Processing edges one by one:

| Edge | adjacencyMap after processing |
|------|-------------------------------|
| [0, 1] | `{ 0: [1], 1: [0] }` |
| [0, 2] | `{ 0: [1, 2], 1: [0], 2: [0] }` |
| [3, 5] | `{ 0: [1, 2], 1: [0], 2: [0], 3: [5], 5: [3] }` |
| [5, 4] | `{ ..., 5: [3, 4], 4: [5] }` |
| [4, 3] | `{ ..., 4: [5, 3], 3: [5, 4] }` |

**Final adjacency list:**
```
0 → [1, 2]
1 → [0]
2 → [0]
3 → [5, 4]
4 → [5, 3]
5 → [3, 4]
```

**The graph has TWO disconnected components:**
```
Component 1:       Component 2:

    0 --- 1          3 --- 5
    |                |   /
    2                4 -/
```

Node 0 (source) is in Component 1, Node 5 (destination) is in Component 2. **They are NOT connected!**

**Step 2: DFS traversal** — `dfs(0)` is called (source = 0, destination = 5)

---

**Call 1: `dfs(0)`**
```
currentNode = 0
Is 0 === 5 (destination)?  → ❌ No
visited.add(0)             → visited = {0}
Neighbors of 0: [1, 2]
```

- **neighbor = 1**: Is 1 in visited? ❌ No → call `dfs(1)`

---

**Call 2: `dfs(1)`** (called from dfs(0))
```
currentNode = 1
Is 1 === 5 (destination)?  → ❌ No
visited.add(1)             → visited = {0, 1}
Neighbors of 1: [0]
```

- **neighbor = 0**: Is 0 in visited? ✅ Yes → **Skip**
- No more neighbors → **return false**

---

**Back in Call 1: `dfs(0)`** — `dfs(1)` returned `false`, so continue the loop

- **neighbor = 2**: Is 2 in visited? ❌ No → call `dfs(2)`

---

**Call 3: `dfs(2)`** (called from dfs(0))
```
currentNode = 2
Is 2 === 5 (destination)?  → ❌ No
visited.add(2)             → visited = {0, 1, 2}
Neighbors of 2: [0]
```

- **neighbor = 0**: Is 0 in visited? ✅ Yes → **Skip**
- No more neighbors → **return false**

---

**Back in Call 1: `dfs(0)`** — `dfs(2)` returned `false`, no more neighbors → **return false**

---

**Unwinding the call stack:**

```
dfs(2) returns false
  → dfs(0): dfs(2) returned false, no more neighbors → returns false
```

**Final Answer:** `false` ✅ — No path exists from 0 to 5

**Call Stack Visualization:**

```
dfs(0)  ← returns false
  ├── dfs(1)  ← returns false (only neighbor 0 is already visited)
  └── dfs(2)  ← returns false (only neighbor 0 is already visited)
```

> **Key takeaway**: DFS explored the entire connected component of source node 0 (visited nodes: {0, 1, 2}) but **never reached node 5** because it's in a completely **separate disconnected component** {3, 4, 5}.

---

### Time Complexity

**O(V + E)** where V = number of vertices (nodes) and E = number of edges.

- **Building the adjacency list**: We iterate through all edges once → **O(E)**
- **DFS traversal**: In the worst case, we visit every vertex once and look at every edge once:
  - Each node is added to `visited` **at most once** → we process at most **V** nodes
  - For each node, we iterate over its neighbors. Across all nodes, the total number of neighbor iterations equals **2E** (each undirected edge is stored twice in the adjacency list)
  - So DFS takes **O(V + 2E) = O(V + E)**
- **Total**: O(E) + O(V + E) = **O(V + E)**

### Space Complexity

**O(V + E)**

- **Adjacency list (`adjacencyMap`)**: Stores all V nodes as keys and all edges. Each edge appears twice (once for each direction) → **O(V + 2E) = O(V + E)**
- **Visited set**: Stores at most V nodes → **O(V)**
- **Recursion call stack**: In the worst case (a linear chain of nodes like 0→1→2→...→n-1), the recursion depth can be **V** levels deep → **O(V)**
- **Total**: O(V + E) + O(V) + O(V) = **O(V + E)**
