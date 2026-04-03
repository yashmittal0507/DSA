### Shortest Path Algorithms

    - Based on BFS (Unweighed Graphs)
    - Dijkstra's Algorithm (Weighted Graphs) - Uses Priority queue + greedy approach
    - Bellman-Ford Algorithm (Weighted Graphs with negative edge weights)
    - Floyd-Warshall Algorithm (all pairs shortest path)
    
** Note: The first 3 algorithms are single source shortest path algorithms but Floyd Warshall calculates distance between any pair of nodes **


### 1. BFS based Shortest Path (Unweighted Graphs)

Consider this graph with single source: ![Graph](./BFS_Shortest_Path.png)

Shortest Path in the graph from source 0 to all other nodes:

0 to 0: 0
0 to 1: 1
0 to 2: 1
0 to 3: 2
0 to 4: 2
0 to 5: 3

  #### 1.1 Algorithm
        - we will have to do a level order traversal to find the shortest path in unweighted graphs.

        0 to 1 -- Level 1
        0 to 2 -- Level 1
        0 to 3 -- Level 2
        0 to 4 -- Level 2
        0 to 5 -- Level 3

####    1.2 Code Explanation

```javascript
const shortestDistance = (graph, source) => {
```
- We define a function `shortestDistance` that takes an **adjacency list** (`graph`) and a **source node** (`source`).

```javascript
    const queue = [source]; // initialize queue with the source
```
- We create a **queue** (an array used as a FIFO queue) and push the `source` node into it. This is the starting point for our BFS traversal.

```javascript
    const distance = new Array(graph.length).fill(Infinity);
```
- We create a `distance` array of the same size as the number of nodes in the graph.
- Every entry is initialized to `Infinity`, meaning "we haven't reached this node yet".
- This array serves **two purposes**:
    1. **Tracks the shortest distance** from `source` to each node.
    2. **Acts as a visited check** — if `distance[node] === Infinity`, it means the node hasn't been visited yet.

```javascript
    distance[source] = 0; // distance of the source node to itself is 0
```
- The distance from the source to itself is always **0**.

```javascript
    while (queue.length) {
```
- We run BFS as long as there are nodes in the queue to process.

```javascript
        const currentNode = queue.shift();
```
- **Dequeue** the front node from the queue. This is the node we are currently exploring.

```javascript
        for (let neighbour of graph[currentNode]) {
```
- Loop through **all neighbours** of the `currentNode` using the adjacency list.

```javascript
            if (distance[neighbour] === Infinity) {
                distance[neighbour] = distance[currentNode] + 1;
```
- **Key logic**: If the neighbour has **not been visited yet** (`distance` is still `Infinity`), we set its distance to `distance[currentNode] + 1`.
- Since this is an **unweighted graph**, each edge has a weight of 1. So the distance to a neighbour is always the current node's distance + 1.
- Because BFS explores nodes **level by level**, the **first time** we reach a node is guaranteed to be via the shortest path. That's why we only update if `distance === Infinity`.

```javascript
            }
            queue.push(neighbour);
```
- The neighbour is pushed to the queue for further exploration.

> ⚠️ **Bug Note**: `queue.push(neighbour)` is **outside** the `if` block. This means **every neighbour is pushed to the queue**, even if it has already been visited. Ideally, this line should be **inside** the `if` block to avoid processing nodes multiple times. For this specific example it still produces the correct result (because the distance check prevents wrong updates), but it causes **redundant processing** and in the case of strongly cyclic graphs can cause the **queue to never empty** (infinite loop).

> The corrected version should be:
> ```javascript
> if (distance[neighbour] === Infinity) {
>     distance[neighbour] = distance[currentNode] + 1;
>     queue.push(neighbour); // ✅ only push unvisited neighbours
> }
> ```

```javascript
    return distance;
```
- After BFS completes, we return the `distance` array which holds the shortest distance from `source` to every node.

---

####    1.3 Dry run with example

**Graph (Adjacency List):**
```
Node 0 → [1, 2]
Node 1 → [3]
Node 2 → [4]
Node 3 → [5]
Node 4 → [3]
Node 5 → []
```

**Visual Representation:**
```
        0
       / \
      1    2
      |    |
      3    4
      |   /
      5 ←
```

**Source = 0**

**Initial State:**
- `queue = [0]`
- `distance = [0, Inf, Inf, Inf, Inf, Inf]`

---

**Step 1 — Dequeue `0`:**
| Action | Detail |
|---|---|
| `currentNode` | `0` |
| Neighbours | `[1, 2]` |
| Process `1` | `distance[1] === Inf` → ✅ Set `distance[1] = 0 + 1 = 1`, push `1` to queue |
| Process `2` | `distance[2] === Inf` → ✅ Set `distance[2] = 0 + 1 = 1`, push `2` to queue |

- `queue = [1, 2]`
- `distance = [0, 1, 1, Inf, Inf, Inf]`

---

**Step 2 — Dequeue `1`:**
| Action | Detail |
|---|---|
| `currentNode` | `1` |
| Neighbours | `[3]` |
| Process `3` | `distance[3] === Inf` → ✅ Set `distance[3] = 1 + 1 = 2`, push `3` to queue |

- `queue = [2, 3]`
- `distance = [0, 1, 1, 2, Inf, Inf]`

---

**Step 3 — Dequeue `2`:**
| Action | Detail |
|---|---|
| `currentNode` | `2` |
| Neighbours | `[4]` |
| Process `4` | `distance[4] === Inf` → ✅ Set `distance[4] = 1 + 1 = 2`, push `4` to queue |

- `queue = [3, 4]`
- `distance = [0, 1, 1, 2, 2, Inf]`

---

**Step 4 — Dequeue `3`:**
| Action | Detail |
|---|---|
| `currentNode` | `3` |
| Neighbours | `[5]` |
| Process `5` | `distance[5] === Inf` → ✅ Set `distance[5] = 2 + 1 = 3`, push `5` to queue |

- `queue = [4, 5]`
- `distance = [0, 1, 1, 2, 2, 3]`

---

**Step 5 — Dequeue `4`:**
| Action | Detail |
|---|---|
| `currentNode` | `4` |
| Neighbours | `[3]` |
| Process `3` | `distance[3] === 2` (not Inf) → ❌ No update, but `3` is still pushed to queue (bug) |

- `queue = [5, 3]`  ← node `3` is pushed again (redundant)
- `distance = [0, 1, 1, 2, 2, 3]`

---

**Step 6 — Dequeue `5`:**
| Action | Detail |
|---|---|
| `currentNode` | `5` |
| Neighbours | `[]` (empty) |
| | Nothing to process |

- `queue = [3]`
- `distance = [0, 1, 1, 2, 2, 3]`

---

**Step 7 — Dequeue `3` (redundant processing due to bug):**
| Action | Detail |
|---|---|
| `currentNode` | `3` |
| Neighbours | `[5]` |
| Process `5` | `distance[5] === 3` (not Inf) → ❌ No update, but `5` is pushed to queue (bug) |

- `queue = [5]`
- `distance = [0, 1, 1, 2, 2, 3]`

---

**Step 8 — Dequeue `5` (redundant processing due to bug):**
| Action | Detail |
|---|---|
| `currentNode` | `5` |
| Neighbours | `[]` (empty) |
| | Nothing to process |

- `queue = []`  ← queue is now empty, BFS terminates ✅
- `distance = [0, 1, 1, 2, 2, 3]`

---

**Final Output:** `[0, 1, 1, 2, 2, 3]`

| Source → Destination | Shortest Distance |
|---|---|
| 0 → 0 | 0 |
| 0 → 1 | 1 |
| 0 → 2 | 1 |
| 0 → 3 | 2 |
| 0 → 4 | 2 |
| 0 → 5 | 3 |

> 📝 **Note:** Steps 7 and 8 are **redundant** — they happened because of the bug where `queue.push(neighbour)` is outside the `if` block. With the corrected code, BFS would terminate at Step 6 itself.

---

####   Time and Space Complexity

**Time Complexity: `O(V + E)`**
- Where `V` = number of vertices and `E` = number of edges.
- Each vertex is **dequeued and processed once** (in the corrected version).
- Each edge is **traversed once** when we iterate over the adjacency list of each vertex.
- So the total work = visiting all vertices + traversing all edges = `O(V + E)`.

> ⚠️ With the bug (pushing already-visited neighbours), the worst case can degrade beyond `O(V + E)` because nodes can be processed multiple times.

**Space Complexity: `O(V)`**
- `distance` array → `O(V)` — one entry per vertex.
- `queue` → `O(V)` in the worst case (all vertices could be in the queue at once, e.g., star graph).
- The adjacency list `graph` is given as input so it is not counted as extra space.
- **Total extra space = `O(V)`**.

---

####    1.4 Shortest Path (not just distance) — Code Explanation

The `shortestDistance` function above tells us **how far** each node is from the source, but not **which nodes to go through**. The `shortestPath` function below finds the **actual path** from source to target.

##### Why does BFS guarantee the shortest path?

BFS explores the graph **level by level**:

```
        0           ← Level 0 (distance 0)
       / \
      1    2        ← Level 1 (distance 1)
      |    |
      3    4        ← Level 2 (distance 2)
      |   /
      5 ←           ← Level 3 (distance 3)
```

- It visits **ALL** nodes at distance 1 before any node at distance 2.
- It visits **ALL** nodes at distance 2 before any node at distance 3.
- So the **first time** BFS reaches any node, it is guaranteed to be via the shortest route.
- If there was a shorter route, BFS would have already found it in an earlier level!

**Example:** Node `5` can be reached two ways:
```
Path A:  0 → 1 → 3 → 5    (3 edges)  ← BFS finds this FIRST
Path B:  0 → 2 → 4 → 3 → 5  (4 edges)  ← BFS finds this LATER, but ignores it
```

When BFS reaches node `3` via Path A (at Level 2), it records `path[3] = 1`. Later when node `4` tries to visit `3` again, the `if (distance[3] === Infinity)` check **blocks** it — because `3` is already visited. So `path[3]` is **never overwritten** with the longer route.

> 💡 **Key Insight**: BFS + the `if (distance === Infinity)` check ensures that for every node, only the **first (shortest) arrival** is recorded. All later arrivals are ignored.

---

##### Code Explanation

```javascript
const shortestPath = (graph, source, target) => {
```
- Takes `graph` (adjacency list), `source` (start node), and `target` (destination node).

```javascript
    const queue = [source];
    const distance = new Array(graph.length).fill(Infinity);
```
- Same as `shortestDistance` — queue for BFS and distance array initialized to `Infinity`.

```javascript
    let path = new Array(graph.length).fill(-1);
```
- **New addition!** The `path` array stores **"who brought me here?"** for each node.
- `path[i] = j` means **"I reached node `i` from node `j`"**.
- Initialized to `-1` meaning "nobody brought me here yet" (unvisited).
- `path[source]` stays `-1` because the source has no parent — it's where we started.

```javascript
    distance[source] = 0;
```
- Distance from source to itself is 0.

```javascript
    while (queue.length) {
        const currentNode = queue.shift();

        for (let neighbour of graph[currentNode]) {
            if (distance[neighbour] === Infinity) {
                distance[neighbour] = distance[currentNode] + 1;
```
- Standard BFS — dequeue a node, explore its neighbours, update distance if unvisited.

```javascript
                path[neighbour] = currentNode;
```
- **Key line!** When we visit a neighbour for the first time, we record: **"I reached this neighbour from currentNode"**.
- Since BFS guarantees first visit = shortest path, this parent is the correct one for the shortest route.

```javascript
                queue.push(neighbour);
```
- Push the neighbour to the queue (only if unvisited — correctly inside the `if` block).

```javascript
    // ✅ Reconstruct path from target back to source
    let result = [];
    let current = target;
```
- After BFS completes, we start **backtracking** from the `target` node.

```javascript
    while (current !== -1) {
        result.push(current);
        current = path[current];
    }
```
- We keep asking: **"Who brought me to this node?"** and follow the chain backwards.
- We stop when `current === -1`, which means we've reached the source (whose parent is `-1`).

```javascript
    return result.reverse();
```
- The `result` array is built backwards (target → source), so we **reverse** it to get source → target.

---

##### Dry Run: `shortestPath(graph, 0, 5)`

**Initial State:**
- `queue = [0]`
- `distance = [0, Inf, Inf, Inf, Inf, Inf]`
- `path = [-1, -1, -1, -1, -1, -1]`

---

**Step 1 — Dequeue `0`:**
| Action | Detail |
|---|---|
| `currentNode` | `0` |
| Neighbours | `[1, 2]` |
| Process `1` | `distance[1] === Inf` → ✅ `distance[1] = 1`, **`path[1] = 0`** ("reached 1 from 0"), push `1` |
| Process `2` | `distance[2] === Inf` → ✅ `distance[2] = 1`, **`path[2] = 0`** ("reached 2 from 0"), push `2` |

- `queue = [1, 2]`
- `distance = [0, 1, 1, Inf, Inf, Inf]`
- `path = [-1, 0, 0, -1, -1, -1]`

---

**Step 2 — Dequeue `1`:**
| Action | Detail |
|---|---|
| `currentNode` | `1` |
| Neighbours | `[3]` |
| Process `3` | `distance[3] === Inf` → ✅ `distance[3] = 2`, **`path[3] = 1`** ("reached 3 from 1"), push `3` |

- `queue = [2, 3]`
- `distance = [0, 1, 1, 2, Inf, Inf]`
- `path = [-1, 0, 0, 1, -1, -1]`

---

**Step 3 — Dequeue `2`:**
| Action | Detail |
|---|---|
| `currentNode` | `2` |
| Neighbours | `[4]` |
| Process `4` | `distance[4] === Inf` → ✅ `distance[4] = 2`, **`path[4] = 2`** ("reached 4 from 2"), push `4` |

- `queue = [3, 4]`
- `distance = [0, 1, 1, 2, 2, Inf]`
- `path = [-1, 0, 0, 1, 2, -1]`

---

**Step 4 — Dequeue `3`:**
| Action | Detail |
|---|---|
| `currentNode` | `3` |
| Neighbours | `[5]` |
| Process `5` | `distance[5] === Inf` → ✅ `distance[5] = 3`, **`path[5] = 3`** ("reached 5 from 3"), push `5` |

- `queue = [4, 5]`
- `distance = [0, 1, 1, 2, 2, 3]`
- `path = [-1, 0, 0, 1, 2, 3]`

---

**Step 5 — Dequeue `4`:**
| Action | Detail |
|---|---|
| `currentNode` | `4` |
| Neighbours | `[3]` |
| Process `3` | `distance[3] === 2` (not Inf) → ❌ **SKIP** — node 3 already visited via shorter route |

- `queue = [5]`
- `distance = [0, 1, 1, 2, 2, 3]`
- `path = [-1, 0, 0, 1, 2, 3]` ← `path[3]` stays as `1`, NOT overwritten to `4` ✅

> 💡 This is where BFS protects the shortest path! Node `4` tried to claim node `3`, but node `1` already reached it first (via fewer edges). The `if` check blocks the longer path.

---

**Step 6 — Dequeue `5`:**
| Action | Detail |
|---|---|
| `currentNode` | `5` |
| Neighbours | `[]` (empty) |
| | Nothing to process |

- `queue = []` ← BFS terminates ✅
- `distance = [0, 1, 1, 2, 2, 3]`
- `path = [-1, 0, 0, 1, 2, 3]`

---

##### Backtracking: Reconstructing the path from `0` to `5`

Final `path` array:
```
Index:    0    1    2    3    4    5
path:   [-1,   0,   0,   1,   2,   3]
          ↑
       source
       (no parent)
```

Reading it: `path[5]=3`, `path[3]=1`, `path[1]=0`, `path[0]=-1` → **STOP**

| Step | `current` | "Who brought me here?" → `path[current]` | `result` so far |
|---|---|---|---|
| 1 | `5` | `path[5] = 3` | `[5]` |
| 2 | `3` | `path[3] = 1` | `[5, 3]` |
| 3 | `1` | `path[1] = 0` | `[5, 3, 1]` |
| 4 | `0` | `path[0] = -1` → STOP | `[5, 3, 1, 0]` |

**After `result.reverse()`:** **`[0, 1, 3, 5]`** ✅

This is the shortest path from node `0` to node `5`!

---

##### Time and Space Complexity

**Time Complexity: `O(V + E)`**
- BFS traversal: `O(V + E)` — same as the distance-only version.
- Path reconstruction: `O(V)` in the worst case (path could go through all vertices).
- **Total: `O(V + E)`**.

**Space Complexity: `O(V)`**
- `distance` array → `O(V)`
- `path` array → `O(V)`
- `queue` → `O(V)`
- `result` → `O(V)`
- **Total extra space = `O(V)`**.

