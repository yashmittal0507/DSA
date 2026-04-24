### [Leetcode 743: Network Delay Time](https://leetcode.com/problems/network-delay-time/description/)

**Problem Statement:**
You are given a network of `n` nodes, labeled from `1` to `n`. You are also given `times`, a list of travel times as directed edges `times[i] = (u, v, w)`, where `u` is the source node, `v` is the target node, and `w` is the time it takes for a signal to travel from `u` to `v`.

We will send a signal from a given node `k`. Return the **minimum time** it takes for all `n` nodes to receive the signal. If it is impossible for all `n` nodes to receive the signal, return `-1`.

**Examples:**
```
Input: times = [[2,1,1],[2,3,1],[3,4,1]], n = 4, k = 2
Output: 2

Input: times = [[1,2,1]], n = 2, k = 1
Output: 1

Input: times = [[1,2,1]], n = 2, k = 2
Output: -1
```

**Constraints:**
- `1 <= k <= n <= 100`
- `1 <= times.length <= 6000`
- `times[i].length == 3`
- `1 <= u, v <= n`
- `0 <= w <= 100`
- All pairs `(u, v)` are unique (no duplicate edges)

---

### Algorithm

#### 🧠 Building Intuition — Think Like a Signal Propagating Through a Network

Imagine you're standing at node `k` in a network of routers and you send a message. The message travels along wires, each wire has a different delay (weight). You want to know: **how long until EVERY router has received the message?**

The signal doesn't just take one path — it spreads out in **all directions simultaneously** (like ripples in water). Each node receives the signal via the **fastest route** to it.

So the real question is:

> "What is the **shortest time** to reach **each** node from `k`? And which node takes the **longest** to reach?"

Because **all nodes must receive the signal**, the answer is the **maximum** of all shortest distances. The last node to be reached determines the total delay.

---

#### Connecting to Dijkstra's Algorithm

This is a **direct application** of Dijkstra's algorithm (already covered in the parent folder):

1. **Build an adjacency list** from the `times` array (it's a weighted directed graph)
2. **Run Dijkstra from node `k`** to find the shortest distance to every node
3. **Answer = `max(all shortest distances)`** — because we need ALL nodes to receive the signal, and the slowest one determines the answer
4. If any node is still `Infinity` (unreachable), return `-1`

That's it. The problem is basically asking: **"Run Dijkstra and return the max shortest distance."**

---

#### Why Dijkstra? Why Not BFS?

- BFS works for **unweighted** graphs (all edges have the same cost).
- Here, edges have **different weights** (travel times). BFS would NOT give shortest paths.
- Dijkstra handles **non-negative weighted edges** — which is exactly what we have here (`0 <= w <= 100`).

---

#### Step-by-Step Algorithm (Using Min-Heap / Priority Queue)

```
1. Build adjacency list: graph[u] = [(v, w), ...] from the times array
2. Initialize distances array of size n+1 with Infinity (nodes are 1-indexed)
3. Set distances[k] = 0 (source to itself is 0)
4. Push (0, k) into the min-heap
5. While heap is not empty:
   a. Pop (dist, node) with the smallest distance
   b. If dist > distances[node] → skip (stale entry)
   c. For each neighbor (next_node, weight) of node:
      - new_dist = distances[node] + weight
      - If new_dist < distances[next_node]:
        - Update distances[next_node] = new_dist
        - Push (new_dist, next_node) into heap
6. Find the maximum value in distances[1..n]
7. If max == Infinity → return -1 (some node is unreachable)
8. Otherwise → return max
```

---

#### Key Differences from the Generic Dijkstra Implementation

Our generic Dijkstra (in `../optimized_solution_using_priority_queue.py`) uses **0-indexed** nodes and returns the full distances array. For this problem:

| Generic Dijkstra | Network Delay Adaptation |
|---|---|
| Nodes are 0-indexed | Nodes are **1-indexed** (1 to n) |
| Graph given as adjacency list | Need to **build** adjacency list from `times` array |
| Returns `distances[]` array | Return `max(distances[1..n])` or `-1` if any is `inf` |
| `n = len(graph)` | `n` is given as input |

---

### Code Explanation (JavaScript)

> **Note:** This uses the same `MinHeap` class from `../optimized_solution_using_priority_queue.js`. JS doesn't have a built-in min-heap like Python's `heapq`, so we use our custom one.
> **Python solution** with detailed comments is in `./optimized_solution.py`.

#### Full Solution

```js
const networkDelayTime = (times, n, k) => {

    // Step 1: Build adjacency list from the times array.
    // We need n+1 slots because nodes are 1-indexed (1 to n), so index 0 is unused.
    // graph[u] = [[v, w], ...] means there's a directed edge from u to v with weight w.
    const graph = Array.from({ length: n + 1 }, () => []);
    for (const [u, v, w] of times) {
        graph[u].push([v, w]);
    }

    // Step 2: Initialize all distances as Infinity — means "signal hasn't reached yet".
    // distances[i] = shortest time for signal to reach node i from source k.
    // We use n+1 size so that distances[1] through distances[n] map directly to nodes.
    const distances = new Array(n + 1).fill(Infinity);
    distances[k] = 0;    // source to itself always takes 0 time

    // Step 3: Create a min-heap (priority queue) and push the source.
    // Each entry is [distance, node]. The heap always pops the smallest distance first.
    const pq = new MinHeap();
    pq.push([0, k]);

    // Step 4: Dijkstra's core — process nodes in order of shortest distance
    while (!pq.isEmpty()) {

        // Pop the node with the smallest distance from the heap.
        const [dist, node] = pq.pop();

        // STALE ENTRY CHECK: If we already found a shorter path to this node,
        // skip it. This happens because we push new [distance, node] pairs
        // without removing old ones. So the heap may have outdated entries.
        if (dist > distances[node]) continue;

        // Relax all outgoing edges of the current node.
        for (const [neighbor, weight] of graph[node]) {

            // Calculate distance to neighbor via current node
            const newDist = distances[node] + weight;

            // If this path is shorter than what we previously knew, update it
            // and push the neighbor into the heap with its new shorter distance.
            if (newDist < distances[neighbor]) {
                distances[neighbor] = newDist;
                pq.push([newDist, neighbor]);
            }
        }
    }

    // Step 5: The answer is the MAXIMUM shortest distance across all nodes.
    // Why max? Because ALL nodes must receive the signal — the slowest node
    // (the one farthest from source) determines the total delay time.
    // We slice from index 1 because index 0 is unused (nodes are 1-indexed).
    const maxDist = Math.max(...distances.slice(1));

    // If any node is still Infinity, it's unreachable → return -1.
    return maxDist === Infinity ? -1 : maxDist;
};
```

---

#### Line-by-Line Breakdown

```js
const graph = Array.from({ length: n + 1 }, () => []);
```
- Creates an array of `n+1` empty arrays. `Array.from` with the arrow function ensures each index gets its **own** separate array (not shared references). Index 0 is unused since nodes start from 1.

```js
for (const [u, v, w] of times) {
    graph[u].push([v, w]);
}
```
- Loops through every edge in `times`. Destructures each edge into `u` (source), `v` (target), `w` (weight). Pushes `[v, w]` into `graph[u]`'s neighbor list. This builds the directed adjacency list.

```js
const distances = new Array(n + 1).fill(Infinity);
distances[k] = 0;
```
- All nodes start as `Infinity` (unreached). Source node `k` gets distance `0` (signal starts here, no travel time needed).

```js
const pq = new MinHeap();
pq.push([0, k]);
```
- Initialize the min-heap with the source node. `[0, k]` means "node k is reachable with distance 0". The heap will always give us the node with the smallest distance first.

```js
const [dist, node] = pq.pop();
```
- Extract the entry with the smallest distance. This is O(log V) — the key optimization over brute force's O(V) linear scan.

```js
if (dist > distances[node]) continue;
```
- **Stale node check.** Example: node 3 might be pushed as `[5, 3]` first, then later as `[2, 3]` when a shorter path is found. When we pop `[5, 3]`, `distances[3]` is already 2, so `5 > 2` → skip. Without this check, we'd waste time re-relaxing edges from an outdated distance.

```js
const newDist = distances[node] + weight;
if (newDist < distances[neighbor]) {
    distances[neighbor] = newDist;
    pq.push([newDist, neighbor]);
}
```
- **Edge relaxation.** "If going through `node` to reach `neighbor` is faster than what we currently know, update it." Then push the neighbor with its new distance so it gets processed later. We don't remove the old entry from the heap — the stale check above handles that.

```js
const maxDist = Math.max(...distances.slice(1));
```
- `distances.slice(1)` skips index 0 (unused). `Math.max(...arr)` spreads the array to find the maximum. This gives us the time taken by the **last** node to receive the signal.

```js
return maxDist === Infinity ? -1 : maxDist;
```
- If max is `Infinity`, at least one node never received the signal → impossible → return `-1`. Otherwise return the max delay time.

---

#### Line-by-Line Mapping to the Algorithm

| What we need to do | Code |
|---|---|
| Build adjacency list from input | `graph[u].push([v, w])` |
| Init distances as infinity | `new Array(n + 1).fill(Infinity)` |
| Source distance = 0 | `distances[k] = 0` |
| Create min-heap with source | `pq.push([0, k])` |
| Pop node with smallest distance | `const [dist, node] = pq.pop()` |
| Skip stale entries | `if (dist > distances[node]) continue` |
| Relax edges | `if (newDist < distances[neighbor]): update & push` |
| Answer = max of all shortest distances | `Math.max(...distances.slice(1))` |
| If any node unreachable, return -1 | `maxDist === Infinity ? -1 : maxDist` |

---

### Dry Run

**Input:** `times = [[2,1,1],[2,3,1],[3,4,1]]`, `n = 4`, `k = 2`

#### Step 1: Build Adjacency List

```
graph[1] = []
graph[2] = [(1, 1), (3, 1)]
graph[3] = [(4, 1)]
graph[4] = []
```

Visually:
```
    1
    ↑
    | (w=1)
    2 ——→ 3 ——→ 4
     (w=1) (w=1)
```

#### Step 2: Initialize

```
distances = [inf, inf, inf, inf, inf]   (index 0 is unused)
                   ↓
distances = [inf, inf,  0, inf, inf]    (set distances[k=2] = 0)

pq = [(0, 2)]
```

#### Step 3: Process the Heap

---

**Iteration 1:** Pop `(0, 2)` — node 2, distance 0

- `dist=0`, `distances[2]=0` → `0 > 0`? No → process it
- Neighbors of 2: `[(1, 1), (3, 1)]`
  - **Neighbor 1:** `new_dist = 0 + 1 = 1`. Is `1 < distances[1]=inf`? ✅ Yes → `distances[1] = 1`, push `(1, 1)`
  - **Neighbor 3:** `new_dist = 0 + 1 = 1`. Is `1 < distances[3]=inf`? ✅ Yes → `distances[3] = 1`, push `(1, 3)`

```
distances = [inf, 1, 0, 1, inf]
pq = [(1, 1), (1, 3)]
```

---

**Iteration 2:** Pop `(1, 1)` — node 1, distance 1

- `dist=1`, `distances[1]=1` → `1 > 1`? No → process it
- Neighbors of 1: `[]` (no outgoing edges)
- Nothing to relax

```
distances = [inf, 1, 0, 1, inf]
pq = [(1, 3)]
```

---

**Iteration 3:** Pop `(1, 3)` — node 3, distance 1

- `dist=1`, `distances[3]=1` → `1 > 1`? No → process it
- Neighbors of 3: `[(4, 1)]`
  - **Neighbor 4:** `new_dist = 1 + 1 = 2`. Is `2 < distances[4]=inf`? ✅ Yes → `distances[4] = 2`, push `(2, 4)`

```
distances = [inf, 1, 0, 1, 2]
pq = [(2, 4)]
```

---

**Iteration 4:** Pop `(2, 4)` — node 4, distance 2

- `dist=2`, `distances[4]=2` → `2 > 2`? No → process it
- Neighbors of 4: `[]` (no outgoing edges)
- Nothing to relax

```
distances = [inf, 1, 0, 1, 2]
pq = []  ← empty, we're done!
```

---

#### Step 4: Find the Answer

```
distances[1:] = [1, 0, 1, 2]
max(distances[1:]) = 2
2 != inf → return 2
```

✅ **Answer = 2** — Node 4 is the last to receive the signal, taking 2 units of time (path: 2 → 3 → 4).

---

#### Dry Run 2: Impossible Case

**Input:** `times = [[1,2,1]]`, `n = 2`, `k = 2`

```
graph[1] = [(2, 1)]
graph[2] = []          ← node 2 has NO outgoing edges

distances = [inf, inf, 0]   (source = node 2)
```

After Dijkstra runs:
- Pop `(0, 2)`: neighbors of 2 = `[]` → nothing to relax
- Heap is empty

```
distances = [inf, inf, 0]
max(distances[1:]) = max(inf, 0) = inf
inf == inf → return -1
```

✅ **Answer = -1** — Node 1 is unreachable from node 2 (the edge goes 1→2, not 2→1).

---

### Time and Space Complexity

| | Complexity | Explanation |
|--|-----------|-------------|
| **Time** | O((V + E) log V) | Each node is processed once from the heap → O(V log V). Each edge is relaxed once, potentially pushing to heap → O(E log V). Total = O((V + E) log V). Here V = n, E = len(times). |
| **Space** | O(V + E) | Adjacency list takes O(V + E). Distances array takes O(V). Heap can hold at most O(E) entries in worst case. Total = O(V + E). |

Where `V = n` (number of nodes) and `E = len(times)` (number of edges).

> **Note:** The brute force Dijkstra (O(V²)) from `../brute_force_solution.py` would also work here since n ≤ 100, but the heap-based approach is the standard interview solution and scales better.