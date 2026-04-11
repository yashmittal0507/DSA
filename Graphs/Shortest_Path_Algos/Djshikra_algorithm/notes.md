### 2. Dijkstra's Algorithm (Weighted Graphs — Non-Negative Weights)

#### 2.1 Why can't BFS work for weighted graphs?

In BFS, every edge has **equal weight (1)**. So level-by-level traversal guarantees shortest paths. But in **weighted graphs**, edges have different weights:

```
     0 ----(10)---- 1
     |               |
    (1)             (1)
     |               |
     2 ----(1)------ 3
```

- BFS would say: `0 → 1` costs **1 edge** → distance = 1 ❌
- But the real cost of `0 → 1` is **10** (the weight on that edge)!
- Meanwhile `0 → 2 → 3 → 1` costs only `1 + 1 + 1 = 3` ✅

> 💡 **Key Problem**: BFS counts **number of edges**, not **total weight**. For weighted graphs, fewer edges ≠ shorter path.

---

#### 2.2 The Core Idea (Greedy Approach)

Dijkstra's algorithm is like a **"cheapest-first" exploration**. Think of it like this:

> 🧠 **Analogy**: Imagine you're at a city (source) and you want to find the cheapest bus fare to every other city. You always board the **cheapest available bus** first, because if you've found the cheapest way to reach a city, you can use it as a stepping stone to reach even further cities cheaply.

**The algorithm:**
1. Start at the source. Distance to source = 0, everything else = ∞.
2. **Pick the unvisited node with the smallest known distance** (greedy choice).
3. For each neighbour of this node, check: **"Can I reach this neighbour cheaper through this node?"** — If yes, **update** (relax) the distance.
4. Mark the node as **visited** (its shortest distance is now final).
5. Repeat until all nodes are visited.

> 💡 **Why greedy works here**: When we pick the node with the **smallest distance** among all unvisited nodes, no future path can possibly reach it cheaper (because all edge weights are non-negative). So its distance is **finalized forever**.

> ⚠️ **This is why Dijkstra fails with negative edges**: If edges can be negative, a longer path might become cheaper later — breaking the greedy guarantee.

---

#### 2.3 Algorithm Steps (Simple Version)

```
1.  Create distance[] array, fill with Infinity
2.  Set distance[source] = 0
3.  Create visited[] array, fill with false
4.  Repeat V times:
      a. Pick unvisited node 'u' with minimum distance[u]
      b. Mark u as visited
      c. For each neighbour 'v' of u with edge weight 'w':
           If NOT visited[v] AND distance[u] + w < distance[v]:
               distance[v] = distance[u] + w     ← "Relaxation"
5.  Return distance[]
```

> 📝 **What is "Relaxation"?**
> Relaxation means: **"I found a shorter way to reach node v — through node u!"**
> It's like relaxing a rubber band to a shorter length.
> 
> `distance[v] = distance[u] + w`
> means: "The best way to reach v is to go to u first (cost = distance[u]) and then take the edge u→v (cost = w)."

---

#### 2.4 Code Explanation

##### Graph Representation

The graph is stored as an **adjacency list** where each entry is `[neighbour, weight]`:

```javascript
// graph[node] = [[neighbour1, weight1], [neighbour2, weight2], ...]
const graph = [
    [[1, 4], [2, 1]],        // Node 0 → Node 1 (weight 4), Node 2 (weight 1)
    [[3, 1]],                 // Node 1 → Node 3 (weight 1)
    [[1, 2], [3, 5]],        // Node 2 → Node 1 (weight 2), Node 3 (weight 5)
    [[4, 3]],                 // Node 3 → Node 4 (weight 3)
    []                        // Node 4 → (no outgoing edges)
];
```

**Visual Representation:**
```text
          0
       /     \
   (4)/       \(1)
     /         \
    v           v
    1 <-------- 2
    |    (2)    |
 (1)|           |(5)
    |           |
    v           v
    3 <---------+
    |
 (3)|
    v
    4
```

---

##### Line-by-Line Code Explanation

```javascript
const dijkstra = (graph, source) => {
```
- We define a function that takes an **adjacency list** (`graph`) and a **source node** (`source`).

```javascript
    const n = graph.length;
```
- `n` = total number of nodes in the graph.

```javascript
    const distance = new Array(n).fill(Infinity);
    distance[source] = 0;
```
- Create a `distance` array, initialized to `Infinity` for all nodes (meaning "not yet reached").
- The source's distance is `0` (distance from source to itself).
- Think of it like a scoreboard: everyone starts with a score of ∞ (we don't know how to reach them yet), except the source which costs 0 to reach.

```javascript
    const visited = new Array(n).fill(false);
```
- Create a `visited` array to track which nodes have been **finalized** (their shortest distance is confirmed and will NEVER change again).

> 💡 **Why do we need a separate `visited` array? Why not just use `distance === Infinity` like BFS?**
> In BFS (unweighted graph), the **first time** you reach a node is guaranteed to be the shortest path. So distance changes from `Infinity → someValue` exactly **once**.
> But in Dijkstra (weighted graph), a node's distance might get updated **multiple times**! Example:
> - First we find: `0→1` costs 4, so `distance[1] = 4`
> - Later we find: `0→2→1` costs 3, so `distance[1] = 3` (updated again!)
> 
> So `distance[1]` is no longer `Infinity` after the first update, but it's NOT finalized yet — it changed again! We need `visited` to mark when a node is **truly done** (no more updates possible).

---

Now comes the **main for loop**. This is the heart of Dijkstra. It has **2 jobs** in each iteration:

> 🧠 **Think of it like this:** You're exploring cities. In each round you:
> 1. **Pick the cheapest city** you haven't fully explored yet (Part A)
> 2. **Check all roads from that city** — if any give a cheaper route to a neighbour, update it (Part B)

---

##### PART A: Find the cheapest unvisited node (the "greedy pick")

```javascript
    for (let i = 0; i < n; i++) {
```
- **Why `n` times?** Because we have `n` nodes, and in each iteration we **finalize exactly 1 node**. So after `n` iterations, every node is finalized.

```javascript
        let minDist = Infinity;
        let u = -1;
```
- `minDist` = the smallest distance we've seen so far while scanning. We start with `Infinity` so that **any** real distance will be smaller.
- `u` = the node that has that smallest distance. We start with `-1` meaning "haven't found anyone yet".

```javascript
        for (let j = 0; j < n; j++) {
            if (!visited[j] && distance[j] < minDist) {
                minDist = distance[j];
                u = j;
            }
        }
```
- We loop through **every node** (0, 1, 2, ..., n-1) and ask two questions:
  1. `!visited[j]` — Is this node **not yet finalized?** (If it's already finalized, skip it — we're done with it.)
  2. `distance[j] < minDist` — Is this node's distance **cheaper** than the best we've seen so far?
- If **both** are true, this node is our new best candidate: save its distance (`minDist = distance[j]`) and save which node it is (`u = j`).

> 🧠 **Real-world analogy:** Imagine you have a list of cities with estimated travel costs:
> ```
> City 0: cost 0  (visited ✅ — skip)
> City 1: cost 4  (not visited — candidate!)
> City 2: cost 1  (not visited — cheaper! pick this one!)
> City 3: cost ∞  (not visited — but ∞ is not cheaper)
> City 4: cost ∞  (not visited — but ∞ is not cheaper)
> ```
> After scanning, `u = 2` and `minDist = 1`. City 2 is the cheapest unvisited city.

> 💡 **Why pick the cheapest?** Because if all edge weights are non-negative (≥ 0), then no future path through other nodes can **ever** make node `u` cheaper. The cheapest unvisited node's distance is **already final**. This is the greedy guarantee!

```javascript
        if (u === -1) break;
```
- **Why this check?** If `u` is still `-1` after scanning all nodes, it means **every remaining unvisited node has `distance = Infinity`**. In other words, they are **unreachable** from the source (the graph is disconnected). No point continuing — just stop.

```javascript
        visited[u] = true;
```
- **Finalize** node `u`. We're saying: *"I am 100% sure that `distance[u]` is the shortest possible distance to node `u`. No future iteration will find anything cheaper."*
- From now on, we'll skip this node in Part A (because `!visited[j]` will be `false`).

---

##### PART B: Relax all neighbours of the picked node (the "can I do better?" check)

```javascript
        for (let [neighbour, weight] of graph[u]) {
```
- Now we look at **every road going out from node `u`**. Each entry in `graph[u]` is `[neighbour, weight]`:
  - `neighbour` = which node the road leads to
  - `weight` = how much it costs to travel that road

> Example: If `u = 2` and `graph[2] = [[1, 2], [3, 5]]`, then:
> - Road 1: from node 2 to node **1**, costs **2**
> - Road 2: from node 2 to node **3**, costs **5**

```javascript
            if (!visited[neighbour] && distance[u] + weight < distance[neighbour]) {
```
- For each neighbour, we ask **two questions**:

  1. `!visited[neighbour]` — **Is the neighbour NOT finalized?**
     - If it's already finalized, its distance is already the shortest possible. No point trying to update it.
  
  2. `distance[u] + weight < distance[neighbour]` — **Is going through `u` cheaper than what we currently know?**
     - `distance[u]` = cheapest cost to reach `u` from source (we just confirmed this!)
     - `weight` = cost of the road from `u` to this neighbour
     - `distance[u] + weight` = total cost if we go: `source → ... → u → neighbour`
     - `distance[neighbour]` = the cheapest cost we've found so far for this neighbour
     - If the new route is cheaper, we should update!

> 🧠 **Real-world example:** 
> - Currently, the cheapest way we know to reach City 1 costs **4** (direct road from City 0).
> - We're now at City 2 (which costs **1** to reach from source).
> - There's a road from City 2 → City 1 that costs **2**.
> - Total via City 2: `1 + 2 = 3`. Is `3 < 4`? **YES!** → Update!

```javascript
                distance[neighbour] = distance[u] + weight;
```
- **This is the relaxation!** We found a cheaper route to this neighbour, so update its distance.
- We're saying: *"Forget the old route. Going through node `u` is cheaper!"*

> 📝 **Why is it called "relaxation"?**
> Imagine the distance as a stretched rubber band. When we find a shorter path, we "relax" (loosen) the rubber band to a shorter length. The distance can only ever **decrease** (or stay the same), never increase.

```javascript
    return distance;
```
- After all `n` iterations, every reachable node has been finalized. Return the `distance` array — it contains the **shortest distance from source to every node**.

---

##### Putting it all together — What the for loop does in each iteration:

```
Iteration i:
  ┌─────────────────────────────────────────────────┐
  │  PART A: "Who is the cheapest unvisited node?"  │
  │  → Scan all nodes                               │
  │  → Pick the one with smallest distance          │
  │  → Call it 'u', mark it as visited (finalized)  │
  └─────────────────────────────────────────────────┘
                         │
                         ▼
  ┌─────────────────────────────────────────────────┐
  │  PART B: "Can I improve my neighbours?"         │
  │  → For each neighbour of u                      │
  │  → If going through u is cheaper → UPDATE       │
  │  → This is "relaxation"                         │
  └─────────────────────────────────────────────────┘
```

> 💡 **Summary in one sentence:** Each iteration **finalizes the cheapest node** and **tries to improve its neighbours' distances** by going through it.

---

#### 2.5 Dry Run with Example

**Graph (Adjacency List):**
```
Node 0 → [(1, 4), (2, 1)]     — edge to 1 with weight 4, edge to 2 with weight 1
Node 1 → [(3, 1)]             — edge to 3 with weight 1
Node 2 → [(1, 2), (3, 5)]     — edge to 1 with weight 2, edge to 3 with weight 5
Node 3 → [(4, 3)]             — edge to 4 with weight 3
Node 4 → []                   — no outgoing edges
```

**Visual:**
```text
          0
       /     \
   (4)/       \(1)
     /         \
    v           v
    1 <-------- 2
    |    (2)    |
 (1)|           |(5)
    |           |
    v           v
    3 <---------+
    |
 (3)|
    v
    4
```

**Source = 0**

---

**Initial State:**
- `distance = [0, Inf, Inf, Inf, Inf]`
- `visited  = [F, F, F, F, F]`

---

**Iteration 1 — Pick node with min distance among unvisited:**

| Node | Visited? | Distance |
|------|----------|----------|
| 0    | F        | **0** ← MIN |
| 1    | F        | Inf      |
| 2    | F        | Inf      |
| 3    | F        | Inf      |
| 4    | F        | Inf      |

**→ Pick `u = 0`** (distance = 0). Mark `visited[0] = true`.

**Relax neighbours of 0:**

| Neighbour | Weight | `dist[0] + weight` | Current `dist[neighbour]` | Update? |
|-----------|--------|---------------------|---------------------------|---------|
| 1         | 4      | 0 + 4 = **4**      | Inf                       | ✅ Yes → `dist[1] = 4` |
| 2         | 1      | 0 + 1 = **1**      | Inf                       | ✅ Yes → `dist[2] = 1` |

**After Iteration 1:**
- `distance = [0, 4, 1, Inf, Inf]`
- `visited  = [T, F, F, F, F]`

---

**Iteration 2 — Pick min distance among unvisited:**

| Node | Visited? | Distance |
|------|----------|----------|
| 0    | T        | (skip)   |
| 1    | F        | 4        |
| 2    | F        | **1** ← MIN |
| 3    | F        | Inf      |
| 4    | F        | Inf      |

**→ Pick `u = 2`** (distance = 1). Mark `visited[2] = true`.

> 💡 Notice: Even though we found node 1 first (distance=4), we pick node 2 because it has a **smaller distance** (1). This is the greedy choice!

**Relax neighbours of 2:**

| Neighbour | Weight | `dist[2] + weight` | Current `dist[neighbour]` | Update? |
|-----------|--------|---------------------|---------------------------|---------|
| 1         | 2      | 1 + 2 = **3**      | 4                         | ✅ Yes → `dist[1] = 3` (found a shorter path to 1: 0→2→1) |
| 3         | 5      | 1 + 5 = **6**      | Inf                       | ✅ Yes → `dist[3] = 6` |

> 💡 **Relaxation in action!** Node 1's distance changed from 4 to 3. The path `0→1` (cost 4) got replaced by `0→2→1` (cost 1+2=3). This is why Dijkstra can't just take the first path it finds — it needs to check if going through other nodes is cheaper!

**After Iteration 2:**
- `distance = [0, 3, 1, 6, Inf]`
- `visited  = [T, F, T, F, F]`

---

**Iteration 3 — Pick min distance among unvisited:**

| Node | Visited? | Distance |
|------|----------|----------|
| 0    | T        | (skip)   |
| 1    | F        | **3** ← MIN |
| 2    | T        | (skip)   |
| 3    | F        | 6        |
| 4    | F        | Inf      |

**→ Pick `u = 1`** (distance = 3). Mark `visited[1] = true`.

**Relax neighbours of 1:**

| Neighbour | Weight | `dist[1] + weight` | Current `dist[neighbour]` | Update? |
|-----------|--------|---------------------|---------------------------|---------|
| 3         | 1      | 3 + 1 = **4**      | 6                         | ✅ Yes → `dist[3] = 4` (shorter path: 0→2→1→3) |

> 💡 Node 3's distance dropped from 6 to 4! Path `0→2→3` (cost 6) got replaced by `0→2→1→3` (cost 1+2+1=4).

**After Iteration 3:**
- `distance = [0, 3, 1, 4, Inf]`
- `visited  = [T, T, T, F, F]`

---

**Iteration 4 — Pick min distance among unvisited:**

| Node | Visited? | Distance |
|------|----------|----------|
| 0    | T        | (skip)   |
| 1    | T        | (skip)   |
| 2    | T        | (skip)   |
| 3    | F        | **4** ← MIN |
| 4    | F        | Inf      |

**→ Pick `u = 3`** (distance = 4). Mark `visited[3] = true`.

**Relax neighbours of 3:**

| Neighbour | Weight | `dist[3] + weight` | Current `dist[neighbour]` | Update? |
|-----------|--------|---------------------|---------------------------|---------|
| 4         | 3      | 4 + 3 = **7**      | Inf                       | ✅ Yes → `dist[4] = 7` |

**After Iteration 4:**
- `distance = [0, 3, 1, 4, 7]`
- `visited  = [T, T, T, T, F]`

---

**Iteration 5 — Pick min distance among unvisited:**

| Node | Visited? | Distance |
|------|----------|----------|
| 0    | T        | (skip)   |
| 1    | T        | (skip)   |
| 2    | T        | (skip)   |
| 3    | T        | (skip)   |
| 4    | F        | **7** ← MIN |

**→ Pick `u = 4`** (distance = 7). Mark `visited[4] = true`.

**Relax neighbours of 4:** No neighbours (empty list). Nothing to do.

**After Iteration 5:**
- `distance = [0, 3, 1, 4, 7]`
- `visited  = [T, T, T, T, T]`

---

**✅ All nodes visited. BFS complete!**

**Final Output:** `distance = [0, 3, 1, 4, 7]`

| Source → Destination | Shortest Distance | Shortest Path |
|---|---|---|
| 0 → 0 | 0 | `0` |
| 0 → 1 | 3 | `0 → 2 → 1` |
| 0 → 2 | 1 | `0 → 2` |
| 0 → 3 | 4 | `0 → 2 → 1 → 3` |
| 0 → 4 | 7 | `0 → 2 → 1 → 3 → 4` |

> 💡 Notice how the **direct edge** `0→1` (cost 4) was NOT the shortest path! Going `0→2→1` (cost 3) was cheaper. Dijkstra found this by relaxing node 1's distance when processing node 2.

---

#### 2.6 How Relaxation Evolves — Summary Table

This table shows how `distance[]` changes after each iteration:

| Iteration | Node Finalized | `dist[0]` | `dist[1]` | `dist[2]` | `dist[3]` | `dist[4]` |
|-----------|----------------|-----------|-----------|-----------|-----------|-----------|
| Start     | —              | 0         | ∞         | ∞         | ∞         | ∞         |
| 1         | 0              | **0**     | 4         | 1         | ∞         | ∞         |
| 2         | 2              | **0**     | 4→**3**   | **1**     | 6         | ∞         |
| 3         | 1              | **0**     | **3**     | **1**     | 6→**4**   | ∞         |
| 4         | 3              | **0**     | **3**     | **1**     | **4**     | 7         |
| 5         | 4              | **0**     | **3**     | **1**     | **4**     | **7**     |

> Bold values = finalized (won't change anymore)

---

#### 2.7 Key Differences: BFS vs Dijkstra

| Feature | BFS | Dijkstra |
|---|---|---|
| **Graph Type** | Unweighted | Weighted (non-negative) |
| **Data Structure** | Queue (FIFO) | Min-Heap / Linear scan |
| **Edge Cost** | All edges = 1 | Each edge has its own weight |
| **When distance is final** | First visit = final | Only when node is **picked** (finalized) |
| **Relaxation** | No (set once) | Yes (can update multiple times) |
| **Can handle negative weights?** | N/A | ❌ No |

---

#### 2.8 Time and Space Complexity

**Simple Version (this code — using linear scan):**

| | Complexity | Explanation |
|---|---|---|
| **Time** | `O(V²)` | Outer loop runs V times. Inner loop (finding min) scans V nodes each time → V × V = V² |
| **Space** | `O(V)` | `distance[]` + `visited[]` = O(V) each |

**Optimized Version (using Min-Heap / Priority Queue):**

| | Complexity | Explanation |
|---|---|---|
| **Time** | `O((V + E) log V)` | Each node extracted from heap once → V × log V. Each edge relaxed once, potentially inserting into heap → E × log V |
| **Space** | `O(V + E)` | Heap stores up to V nodes. Adjacency list stores E edges |

> 📝 **When to use which?**
> - **Dense graphs** (E ≈ V²): Simple `O(V²)` version is fine (heap version would be `O(V² log V)` which is worse!)
> - **Sparse graphs** (E ≈ V): Heap version `O(V log V)` is much better than `O(V²)`

---

#### 2.9 When to Use / Not Use Dijkstra

✅ **Use when:**
- Graph has **non-negative** edge weights
- You need **single source** shortest path
- Graph can be directed or undirected

❌ **Don't use when:**
- Graph has **negative edge weights** → Use **Bellman-Ford**
- You need **all pairs** shortest paths → Use **Floyd-Warshall**
- Graph is **unweighted** → Use **BFS** (simpler and faster)

---

#### 2.10 Quick Recap

```
Dijkstra = BFS + Weights + Greedy

BFS:       Pick ANY node from queue (FIFO order)
Dijkstra:  Pick the CHEAPEST node (greedy)

BFS:       dist[v] = dist[u] + 1          (every edge costs 1)
Dijkstra:  dist[v] = dist[u] + weight     (each edge has its own cost)

BFS:       Visit once = done
Dijkstra:  May relax multiple times, finalize once
```

---

#### 2.11 🔍 Pattern Recognition — "How do I know this is a Dijkstra problem?"

When you see a problem, ask yourself these questions in order:

##### Checklist (if most answers are YES → use Dijkstra)

| # | Question | If YES |
|---|---|---|
| 1 | Is there a **graph** (explicit or hidden — like a grid, matrix, or cities/roads)? | Could be a graph problem |
| 2 | Does the problem ask for **shortest / minimum / cheapest / fastest** path or cost? | Likely a shortest path problem |
| 3 | Do edges have **different weights/costs** (not all equal)? | BFS won't work → need Dijkstra |
| 4 | Are all edge weights **non-negative** (≥ 0)? | ✅ Dijkstra will work |
| 5 | Is it **single source** (find shortest from ONE starting point)? | ✅ Dijkstra is perfect |

> 💡 **Quick Rule of Thumb:**
> - "Shortest path" + "weighted graph" + "non-negative weights" = **Dijkstra**
> - "Shortest path" + "unweighted graph" = **BFS**
> - "Shortest path" + "negative weights" = **Bellman-Ford**
> - "Shortest path" + "all pairs" = **Floyd-Warshall**

##### 🚨 Hidden Dijkstra Patterns (problems that DON'T look like Dijkstra at first)

These are the tricky ones. The problem doesn't say "graph" or "shortest path" directly, but it IS Dijkstra underneath:

| Pattern | What it looks like | Why it's Dijkstra | Example |
|---|---|---|---|
| **Grid as Graph** | 2D matrix, move up/down/left/right | Each cell = node, movement = edge with weight | "Minimum effort to travel from top-left to bottom-right" |
| **Minimize the Maximum** | "Find path where the max edge weight is minimized" | Instead of summing weights, track the max. Dijkstra still works because we greedily pick the smallest max-so-far | Swim in Rising Water (LC 778) |
| **Maximize the Minimum** | "Find path where the min edge weight is maximized" | Flip to max-heap. Greedily pick the largest minimum-so-far | Path with Maximum Probability (LC 1514) |
| **State Expansion** | Extra constraints like "at most K stops" or "with fuel limit" | Node becomes `(node, remaining_constraint)`. Run Dijkstra on this expanded state space | Cheapest Flights Within K Stops (LC 787) |
| **Multi-source** | "Find the minimum time for ALL nodes to receive a signal" | Run Dijkstra from the source, answer = max(all distances) | Network Delay Time (LC 743) |
| **Modified Cost Function** | Cost isn't simple addition (e.g., multiply probabilities) | Change the relaxation: instead of `dist[u] + w`, use `dist[u] * w` with a max-heap | Path with Maximum Probability (LC 1514) |

##### ❌ When it LOOKS like Dijkstra but ISN'T

| Trap | Why Dijkstra fails | Use instead |
|---|---|---|
| **Negative edge weights** | Greedy assumption breaks — a longer path could become cheaper later | Bellman-Ford |
| **"Exactly K edges" constraint** | Dijkstra might finalize a node before exploring the K-edge path | BFS with layers / DP |
| **Unweighted graph** | Dijkstra works but is overkill (`O(E log V)` vs BFS `O(V+E)`) | BFS |
| **Need ALL shortest paths** (not just distance) | Dijkstra gives distance, not count of paths | Modified Dijkstra + counting |

---

#### 2.12 📋 Most Frequently Asked Dijkstra Problems (LeetCode)

##### Tier 1 — Must Solve (High Frequency across FAANG)

| # | Problem | Difficulty | Key Idea | Companies | Frequency |
|---|---|---|---|---|---|
| **743** | [Network Delay Time](https://leetcode.com/problems/network-delay-time/) | Medium | Classic Dijkstra — find shortest dist from source to all nodes, return the max | Google, Amazon, Microsoft, Meta | 🔥🔥🔥 Very High |
| **787** | [Cheapest Flights Within K Stops](https://leetcode.com/problems/cheapest-flights-within-k-stops/) | Medium | Dijkstra with state expansion `(cost, node, stops)` OR Bellman-Ford with K iterations | Amazon, Google, Meta, Microsoft, Uber | 🔥🔥🔥 Very High |
| **1631** | [Path With Minimum Effort](https://leetcode.com/problems/path-with-minimum-effort/) | Medium | Dijkstra on grid — cost = max(absolute height difference along path) | Google, Amazon, Meta | 🔥🔥🔥 Very High |
| **1514** | [Path with Maximum Probability](https://leetcode.com/problems/path-with-maximum-probability/) | Medium | Modified Dijkstra with max-heap, multiply probabilities instead of adding distances | Google, Amazon | 🔥🔥 High |

##### Tier 2 — Frequently Asked (Medium-High Frequency)

| # | Problem | Difficulty | Key Idea | Companies | Frequency |
|---|---|---|---|---|---|
| **778** | [Swim in Rising Water](https://leetcode.com/problems/swim-in-rising-water/) | Hard | Dijkstra on grid — minimize the max cell value along path | Google, Meta, Amazon | 🔥🔥 High |
| **1334** | [Find the City With the Smallest Number of Neighbors at a Threshold Distance](https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/) | Medium | Run Dijkstra from every node, count reachable cities within threshold | Google, Amazon | 🔥🔥 High |
| **505** | [The Maze II](https://leetcode.com/problems/the-maze-ii/) | Medium | Dijkstra with rolling ball — ball keeps rolling until it hits a wall | Google, Meta, Microsoft | 🔥🔥 High |
| **882** | [Reachable Nodes In Subdivided Graph](https://leetcode.com/problems/reachable-nodes-in-subdivided-graph/) | Hard | Dijkstra + counting reachable intermediate nodes on edges | Google | 🔥🔥 High |

##### Tier 3 — Good Practice (Medium Frequency)

| # | Problem | Difficulty | Key Idea | Companies | Frequency |
|---|---|---|---|---|---|
| **1368** | [Minimum Cost to Make at Least One Valid Path in a Grid](https://leetcode.com/problems/minimum-cost-to-make-at-least-one-valid-path-in-a-grid/) | Hard | 0-1 BFS / Dijkstra — cost 0 to follow arrow, cost 1 to change | Google, Amazon | 🔥 Medium |
| **1786** | [Number of Restricted Paths From First to Last Node](https://leetcode.com/problems/number-of-restricted-paths-from-first-to-last-node/) | Medium | Dijkstra + DP — find shortest distances then count restricted paths | Google | 🔥 Medium |
| **1976** | [Number of Ways to Arrive at Destination](https://leetcode.com/problems/number-of-ways-to-arrive-at-destination/) | Medium | Dijkstra + counting — count number of shortest paths | Google, Amazon, Meta | 🔥 Medium |
| **2577** | [Minimum Time to Visit a Cell In a Grid](https://leetcode.com/problems/minimum-time-to-visit-a-cell-in-a-grid/) | Hard | Dijkstra on grid with time constraints (parity trick) | Google, Amazon | 🔥 Medium |
| **3341** | [Find Minimum Time to Reach Last Room I](https://leetcode.com/problems/find-minimum-time-to-reach-last-room-i/) | Medium | Dijkstra on grid with cell-dependent wait times | Amazon, Google | 🔥 Medium |
| **3342** | [Find Minimum Time to Reach Last Room II](https://leetcode.com/problems/find-minimum-time-to-reach-last-room-ii/) | Medium | Dijkstra with alternating movement costs (parity-based) | Amazon, Google | 🔥 Medium |

##### 📊 Company-wise Summary

| Company | Top Dijkstra Problems | Focus Area |
|---|---|---|
| **Google** | 743, 787, 1631, 778, 505, 882, 1514 | Grid-based Dijkstra, modified cost functions |
| **Amazon** | 743, 787, 1631, 1514, 1976, 778 | Classic Dijkstra, state expansion |
| **Meta** | 743, 787, 1631, 778, 505 | Grid problems, minimize-the-max pattern |
| **Microsoft** | 743, 787, 505 | Classic Dijkstra, maze problems |
| **Uber** | 787 | Cost optimization with constraints |

##### 🎯 Recommended Solving Order

```
Start here (learn the basics):
  1. LC 743 — Network Delay Time (pure Dijkstra)

Then grid-based:
  2. LC 1631 — Path With Minimum Effort (Dijkstra on grid)
  3. LC 778 — Swim in Rising Water (minimize-the-max on grid)

Then modified Dijkstra:
  4. LC 1514 — Path with Maximum Probability (max-heap, multiply)
  5. LC 787 — Cheapest Flights Within K Stops (state expansion)

Then advanced:
  6. LC 1976 — Number of Ways to Arrive at Destination (Dijkstra + counting)
  7. LC 1334 — Find the City (multi-source Dijkstra)
  8. LC 1368 — Minimum Cost Valid Path (0-1 BFS / Dijkstra)
```


### 2.12 📋 Optimized Solution using Minimum heap.

#### 2.12.1 Algorithm

- We use a min-heap(priority queue) to store the nodes to be processed. 
- The reason we have chosen the priority queue is because it helps us to efficiently retrieve the node with the minimum distance when we do pop on priority queue.
- The heap stores pairs of [distance, node].
- We initialize the distance of the source node to 0 and all other nodes to Infinity.
- We push the source node into the priority queue.
- While the priority queue is not empty:
    - Extract the node with the minimum distance from the priority queue.
    - now we check if the extracted node is a stale node or not, it means that the node has already been visited and its distance has been updated to a distance lesser than the stale node distance.
    - after that we continue exploring the neighbours of the extracted node and now we will check the distance of the neighbour from the current node 
    as distance[neighbour]= distance[u]+weight and if the distance[neighbour] is greater than the distance of the current node plus the weight of the edge connecting the current node to the neighbour then we update the distance of the neighbour and push it into the priority queue.
    - if the distance[neighbour] is not greater than the distance of the current node plus the weight of the edge connecting the current node to the neighbour then we do not update the distance of the neighbour and do not push it into the priority queue.
    - we continue this process until the priority queue is empty.

---

#### 2.12.2 Line-by-Line Code Explanation

##### MinHeap (Priority Queue) — The Key Data Structure

> 🧠 **Why do we need a MinHeap?**
> In the brute-force version (section 2.4), we used a `for` loop to scan ALL nodes to find the one with the smallest distance — that took **O(V)** per iteration, giving us **O(V²)** total.
> A MinHeap lets us **extract the minimum in O(log V)** instead of O(V). That's the entire optimization!

```javascript
class MinHeap {
    constructor() {
        this.heap = [];
    }
```
- We create a class that stores an array internally. Each element in the array is a `[distance, node]` pair.
- The heap property guarantees: **the element with the smallest distance is always at index 0** (the root).

```javascript
    push(val) {
        this.heap.push(val);
        this._bubbleUp(this.heap.length - 1);
    }
```
- **Push**: Add a new `[distance, node]` pair to the end of the array, then **bubble it up** to maintain the heap property.
- Think of it like adding a new student to a priority line — they start at the back and move forward until they find their correct spot.

```javascript
    pop() {
        const top = this.heap[0];
        const last = this.heap.pop();
        if (this.heap.length > 0) {
            this.heap[0] = last;
            this._sinkDown(0);
        }
        return top;
    }
```
- **Pop**: Remove and return the root (smallest element).
- Replace the root with the **last element**, then **sink it down** to its correct position.
- Why not just remove index 0 directly? Because `array.shift()` is O(V) (shifts everything). This swap trick keeps it O(log V).

```javascript
    _bubbleUp(i) {
        while (i > 0) {
            const parent = Math.floor((i - 1) / 2);
            if (this.heap[parent][0] <= this.heap[i][0]) break;
            [this.heap[parent], this.heap[i]] = [this.heap[i], this.heap[parent]];
            i = parent;
        }
    }
```
- **Bubble Up** (also called heapifyUp): Compare with parent. If the child is smaller, swap them and move up. Repeat until the heap property is satisfied.
- `Math.floor((i - 1) / 2)` gives the parent index in a 0-indexed array.
- We compare `[0]` (the distance) because that's what we want to order by.

```javascript
    _sinkDown(i) {
        const n = this.heap.length;
        while (true) {
            let smallest = i;
            const left = 2 * i + 1;
            const right = 2 * i + 2;

            if (left < n && this.heap[left][0] < this.heap[smallest][0]) {
                smallest = left;
            }
            if (right < n && this.heap[right][0] < this.heap[smallest][0]) {
                smallest = right;
            }
            if (smallest === i) break;
            [this.heap[smallest], this.heap[i]] = [this.heap[i], this.heap[smallest]];
            i = smallest;
        }
    }
```
- **Sink Down** (also called heapifyDown): Compare with both children. Swap with the **smaller child** if it's smaller than the current node. Repeat until the heap property is satisfied.
- `2 * i + 1` = left child, `2 * i + 2` = right child (in a 0-indexed array).

---

##### Dijkstra's Algorithm (using the MinHeap)

```javascript
const dijkstraOptimized = (graph, source) => {
    const n = graph.length;
```
- Same as the brute-force: get the number of nodes.

```javascript
    const distance = new Array(n).fill(Infinity);
    distance[source] = 0;
```
- Same as before: distance to source = 0, everything else = ∞.

> 💡 **Key Difference from brute-force:** Notice we do **NOT** create a `visited[]` array here! Instead, we handle "already processed" nodes differently — keep reading.

```javascript
    const pq = new MinHeap();
    pq.push([0, source]);
```
- Create a MinHeap (our priority queue) and push the source node with distance 0.
- The heap entry is `[distance, node]` — distance comes first because that's what we compare/sort by.

> 🧠 **vs Brute-force:** In the brute-force, we used a `for` loop to scan all nodes for the minimum. Here, the **heap automatically gives us the minimum** when we call `pq.pop()`.

```javascript
    while (!pq.isEmpty()) {
```
- Keep processing until the heap is empty (all reachable nodes have been processed).

> 💡 **vs Brute-force:** The brute-force used `for (let i = 0; i < n; i++)` — exactly `n` iterations. The heap version may do MORE iterations (because of stale entries — explained below), but each one is O(log V) instead of O(V), so it's still faster overall.

```javascript
        const [nodeWeight, node] = pq.pop();
```
- Extract the node with the **smallest distance** from the heap.
- `nodeWeight` = the distance value stored when this entry was pushed.
- `node` = the actual node number.

```javascript
        if (nodeWeight > distance[node]) continue;
```
- **Stale node check!** This is the most important line to understand.

> 🧠 **What are stale nodes?**
> When we relax a neighbour, we push a **new** entry `[newDist, neighbour]` into the heap. But the **old** entry `[oldDist, neighbour]` is still sitting in the heap! We can't remove it efficiently (that would require O(V) search).
>
> So the heap might contain **multiple entries for the same node** with different distances. When we pop an entry, we check: is this distance **outdated** (greater than the current best distance we know)? If yes, skip it — it's stale.
>
> **Example:** 
> - We first push `[4, 1]` (distance 4 to node 1)
> - Later we find a shorter path and push `[3, 1]` (distance 3 to node 1)
> - The heap now has BOTH `[3, 1]` and `[4, 1]`
> - We'll pop `[3, 1]` first (it's smaller) and process it → `distance[1] = 3`
> - Later we pop `[4, 1]`, but now `4 > distance[1]` (which is 3), so we **skip** it!

> 💡 **This stale check replaces the `visited[]` array from the brute-force!** Instead of marking nodes as visited, we simply check if the popped distance is outdated. Same effect, no extra array needed.

```javascript
        for (let [neighbor, weight] of graph[node]) {
            let newDistance = distance[node] + weight;
            if (newDistance < distance[neighbor]) {
                distance[neighbor] = newDistance;
                pq.push([newDistance, neighbor]);
            }
        }
```
- **Relaxation** — same logic as the brute-force:
  - For each neighbour, compute the cost of going through the current node.
  - If it's cheaper than what we currently know, **update** the distance.
  - **NEW:** Also **push the updated distance into the heap** so this neighbour will be processed later.

> 💡 **vs Brute-force:** In the brute-force, we just updated `distance[neighbour]` and the next iteration's linear scan would pick it up. Here, we explicitly push to the heap so the heap knows about the new shorter distance.

```javascript
    return distance;
```
- When the heap is empty, all reachable nodes have been processed. Return the distance array.

---

##### How the two approaches compare side-by-side:

```
Brute-Force:                              Optimized (Heap):
┌────────────────────────────────┐        ┌────────────────────────────────┐
│ for i = 0 to n-1:             │        │ while heap is NOT empty:       │
│   SCAN all nodes for minimum  │ O(V)   │   POP minimum from heap       │ O(log V)
│   Mark visited[u] = true      │        │   Check if stale → skip       │
│   Relax neighbours            │        │   Relax neighbours             │
│     (just update distance)    │        │     (update distance + PUSH)   │
└────────────────────────────────┘        └────────────────────────────────┘
Total: O(V²)                              Total: O((V + E) log V)
```

---

#### 2.12.3 Dry Run with Example

**Graph (Adjacency List):**
```
Node 0 → [(1, 4), (2, 1)]     — edge to 1 with weight 4, edge to 2 with weight 1
Node 1 → [(3, 1)]             — edge to 3 with weight 1
Node 2 → [(1, 2), (3, 5)]     — edge to 1 with weight 2, edge to 3 with weight 5
Node 3 → [(4, 3)]             — edge to 4 with weight 3
Node 4 → []                   — no outgoing edges
```

**Visual:**
```text
          0
       /     \
   (4)/       \(1)
     /         \
    v           v
    1 <-------- 2
    |    (2)    |
 (1)|           |(5)
    |           |
    v           v
    3 <---------+
    |
 (3)|
    v
    4
```

**Source = 0**

---

**Initial State:**
- `distance = [0, Inf, Inf, Inf, Inf]`
- `Heap = [[0, 0]]` — pushed source node with distance 0

> 💡 **How to read heap entries:** `[distance, node]`. So `[0, 0]` means "node 0 at distance 0".

---

**Iteration 1 — Pop from heap:**

```
Heap BEFORE pop: [[0, 0]]
Pop → [0, 0] → nodeWeight = 0, node = 0
Heap AFTER pop:  [] (empty)
```

**Stale check:** Is `nodeWeight (0) > distance[0] (0)`? → NO → Process this node.

**Relax neighbours of node 0:** (`graph[0] = [[1, 4], [2, 1]]`)

| Neighbour | Weight | `newDistance = dist[0] + weight` | Current `dist[neighbour]` | `newDist < dist[neighbour]`? | Action |
|-----------|--------|----------------------------------|---------------------------|------------------------------|--------|
| 1         | 4      | 0 + 4 = **4**                   | Inf                       | ✅ Yes                        | `dist[1] = 4`, push `[4, 1]` |
| 2         | 1      | 0 + 1 = **1**                   | Inf                       | ✅ Yes                        | `dist[2] = 1`, push `[1, 2]` |

**After Iteration 1:**
- `distance = [0, 4, 1, Inf, Inf]`
- `Heap = [[1, 2], [4, 1]]`

> 💡 The heap automatically orders itself: `[1, 2]` (distance 1) is at the top, not `[4, 1]` (distance 4). This is the magic of the min-heap — the smallest always bubbles to the top!

**Heap visualization:**
```
        [1, 2]        ← root (smallest)
       /
    [4, 1]
```

---

**Iteration 2 — Pop from heap:**

```
Heap BEFORE pop: [[1, 2], [4, 1]]
Pop → [1, 2] → nodeWeight = 1, node = 2
Heap AFTER pop:  [[4, 1]]
```

**Stale check:** Is `nodeWeight (1) > distance[2] (1)`? → NO → Process this node.

**Relax neighbours of node 2:** (`graph[2] = [[1, 2], [3, 5]]`)

| Neighbour | Weight | `newDistance = dist[2] + weight` | Current `dist[neighbour]` | `newDist < dist[neighbour]`? | Action |
|-----------|--------|----------------------------------|---------------------------|------------------------------|--------|
| 1         | 2      | 1 + 2 = **3**                   | 4                         | ✅ Yes (3 < 4)                | `dist[1] = 3`, push `[3, 1]` |
| 3         | 5      | 1 + 5 = **6**                   | Inf                       | ✅ Yes                        | `dist[3] = 6`, push `[6, 3]` |

> 💡 **Relaxation in action!** Node 1's distance dropped from 4 to 3. The path `0→1` (cost 4) got replaced by `0→2→1` (cost 1+2=3). 
> 
> **Important:** The old entry `[4, 1]` is still in the heap! We now have TWO entries for node 1: `[4, 1]` (stale) and `[3, 1]` (fresh). The heap will pop the smaller one first.

**After Iteration 2:**
- `distance = [0, 3, 1, 6, Inf]`
- `Heap = [[3, 1], [4, 1], [6, 3]]`

**Heap visualization:**
```
        [3, 1]        ← root (smallest)
       /      \
    [4, 1]   [6, 3]
```

> ⚠️ Notice `[4, 1]` and `[3, 1]` — both are entries for node 1! The stale `[4, 1]` will be skipped when we pop it later.

---

**Iteration 3 — Pop from heap:**

```
Heap BEFORE pop: [[3, 1], [4, 1], [6, 3]]
Pop → [3, 1] → nodeWeight = 3, node = 1
Heap AFTER pop:  [[4, 1], [6, 3]]
```

**Stale check:** Is `nodeWeight (3) > distance[1] (3)`? → NO → Process this node.

**Relax neighbours of node 1:** (`graph[1] = [[3, 1]]`)

| Neighbour | Weight | `newDistance = dist[1] + weight` | Current `dist[neighbour]` | `newDist < dist[neighbour]`? | Action |
|-----------|--------|----------------------------------|---------------------------|------------------------------|--------|
| 3         | 1      | 3 + 1 = **4**                   | 6                         | ✅ Yes (4 < 6)                | `dist[3] = 4`, push `[4, 3]` |

> 💡 Node 3's distance dropped from 6 to 4! Path `0→2→3` (cost 6) got replaced by `0→2→1→3` (cost 1+2+1=4).

**After Iteration 3:**
- `distance = [0, 3, 1, 4, Inf]`
- `Heap = [[4, 1], [6, 3], [4, 3]]`

**Heap visualization (after sinkDown rearrangement):**
```
        [4, 1]        ← root
       /      \
    [6, 3]   [4, 3]
```

> Note: `[4, 1]` is a **stale** entry for node 1 (distance[1] is already 3, but this entry says 4). It will be caught by the stale check next iteration.

---

**Iteration 4 — Pop from heap:**

```
Heap BEFORE pop: [[4, 1], [6, 3], [4, 3]]
Pop → [4, 1] → nodeWeight = 4, node = 1
Heap AFTER pop:  [[4, 3], [6, 3]]
```

**Stale check:** Is `nodeWeight (4) > distance[1] (3)`? → **YES!** (4 > 3) → ⏭️ **SKIP** (this is a stale entry!)

> 🧠 **This is the stale node check in action!** We originally pushed `[4, 1]` in Iteration 1, but in Iteration 2 we found a shorter path to node 1 (distance 3) and pushed `[3, 1]`. That `[3, 1]` was already processed in Iteration 3. So this `[4, 1]` is outdated — we skip it entirely.

**After Iteration 4:**
- `distance = [0, 3, 1, 4, Inf]` (unchanged — we skipped)
- `Heap = [[4, 3], [6, 3]]`

---

**Iteration 5 — Pop from heap:**

```
Heap BEFORE pop: [[4, 3], [6, 3]]
Pop → [4, 3] → nodeWeight = 4, node = 3
Heap AFTER pop:  [[6, 3]]
```

**Stale check:** Is `nodeWeight (4) > distance[3] (4)`? → NO → Process this node.

**Relax neighbours of node 3:** (`graph[3] = [[4, 3]]`)

| Neighbour | Weight | `newDistance = dist[3] + weight` | Current `dist[neighbour]` | `newDist < dist[neighbour]`? | Action |
|-----------|--------|----------------------------------|---------------------------|------------------------------|--------|
| 4         | 3      | 4 + 3 = **7**                   | Inf                       | ✅ Yes                        | `dist[4] = 7`, push `[7, 4]` |

**After Iteration 5:**
- `distance = [0, 3, 1, 4, 7]`
- `Heap = [[6, 3], [7, 4]]`

**Heap visualization:**
```
        [6, 3]        ← root
       /
    [7, 4]
```

---

**Iteration 6 — Pop from heap:**

```
Heap BEFORE pop: [[6, 3], [7, 4]]
Pop → [6, 3] → nodeWeight = 6, node = 3
Heap AFTER pop:  [[7, 4]]
```

**Stale check:** Is `nodeWeight (6) > distance[3] (4)`? → **YES!** (6 > 4) → ⏭️ **SKIP** (stale!)

> 🧠 This `[6, 3]` was pushed in Iteration 2 when we found `dist[3] = 6`. But in Iteration 3, we found a shorter path (`dist[3] = 4`) and pushed `[4, 3]`. That one was already processed in Iteration 5. So this entry is outdated.

**After Iteration 6:**
- `distance = [0, 3, 1, 4, 7]` (unchanged)
- `Heap = [[7, 4]]`

---

**Iteration 7 — Pop from heap:**

```
Heap BEFORE pop: [[7, 4]]
Pop → [7, 4] → nodeWeight = 7, node = 4
Heap AFTER pop:  [] (empty)
```

**Stale check:** Is `nodeWeight (7) > distance[4] (7)`? → NO → Process this node.

**Relax neighbours of node 4:** (`graph[4] = []`) — No neighbours. Nothing to do.

**After Iteration 7:**
- `distance = [0, 3, 1, 4, 7]`
- `Heap = []` (empty)

---

**Heap is empty → `while` loop exits.**

**✅ Algorithm complete!**

**Final Output:** `distance = [0, 3, 1, 4, 7]`

---

#### 2.12.4 Complete Iteration Summary

| Iteration | Popped Entry | Stale? | Node Processed | Dist Updated | Pushed to Heap | `distance[]` after |
|-----------|-------------|--------|----------------|--------------|----------------|---------------------|
| 1         | `[0, 0]`   | No     | 0              | dist[1]=4, dist[2]=1 | `[4,1]`, `[1,2]` | `[0, 4, 1, ∞, ∞]` |
| 2         | `[1, 2]`   | No     | 2              | dist[1]=3, dist[3]=6 | `[3,1]`, `[6,3]` | `[0, 3, 1, 6, ∞]` |
| 3         | `[3, 1]`   | No     | 1              | dist[3]=4            | `[4,3]`          | `[0, 3, 1, 4, ∞]` |
| 4         | `[4, 1]`   | ⏭️ Yes | —              | —                    | —               | `[0, 3, 1, 4, ∞]` |
| 5         | `[4, 3]`   | No     | 3              | dist[4]=7            | `[7,4]`          | `[0, 3, 1, 4, 7]` |
| 6         | `[6, 3]`   | ⏭️ Yes | —              | —                    | —               | `[0, 3, 1, 4, 7]` |
| 7         | `[7, 4]`   | No     | 4              | —                    | —               | `[0, 3, 1, 4, 7]` |

> 💡 **Notice:** 7 iterations for 5 nodes! The brute-force always does exactly V=5 iterations. The heap version does **more iterations** because of stale entries (iterations 4 and 6 were wasted). But each iteration is **O(log V)** instead of **O(V)**, so the total is still much faster for sparse graphs.

---

#### 2.12.5 Stale Entries — Deep Dive

This table tracks ALL entries for node 1 and node 3 through the algorithm, showing how stale entries arise:

**Node 1's journey:**
```
Iter 1: Pushed [4, 1] ← "found node 1 via 0→1, cost=4"
Iter 2: Pushed [3, 1] ← "found cheaper path 0→2→1, cost=3"
Iter 3: Popped [3, 1] ← processed! (distance[1] = 3 confirmed)
Iter 4: Popped [4, 1] ← STALE! (4 > 3, skip)
```

**Node 3's journey:**
```
Iter 2: Pushed [6, 3] ← "found node 3 via 0→2→3, cost=6"
Iter 3: Pushed [4, 3] ← "found cheaper path 0→2→1→3, cost=4"
Iter 5: Popped [4, 3] ← processed! (distance[3] = 4 confirmed)
Iter 6: Popped [6, 3] ← STALE! (6 > 4, skip)
```

> 🧠 **Pattern:** Every time we relax a node (find a shorter distance), we push a NEW entry to the heap. The OLD entry stays in the heap and becomes "stale". When the stale entry is eventually popped, the `nodeWeight > distance[node]` check catches it and skips it. This is called the **"lazy deletion"** technique — we don't remove old entries from the heap, we just ignore them when they surface.

---

#### 2.12.6 Brute-Force vs Optimized — Side-by-Side Comparison

| Aspect | Brute-Force (section 2.4) | Optimized (this section) |
|--------|---------------------------|--------------------------|
| **Finding the minimum node** | Linear scan: `for j = 0 to n-1` → O(V) | `pq.pop()` → O(log V) |
| **Tracking processed nodes** | `visited[]` array | Stale node check: `nodeWeight > distance[node]` |
| **Number of iterations** | Exactly V | V + number of stale entries |
| **Total time** | O(V²) | O((V + E) log V) |
| **Better for** | Dense graphs (E ≈ V²) | Sparse graphs (E ≈ V) |
| **Extra space** | `visited[]` array: O(V) | Heap can grow up to O(E) entries |

> 💡 **When does the optimized version actually WIN?**
> - **Sparse graph** (E ≪ V²): Heap version is `O((V+E) log V)` ≈ `O(V log V)` — much better than `O(V²)`.
> - **Dense graph** (E ≈ V²): Heap version is `O(V² log V)` — actually **worse** than `O(V²)`! The brute-force wins here.
> - **In interviews:** The heap version is almost always expected because most interview graphs are sparse.
