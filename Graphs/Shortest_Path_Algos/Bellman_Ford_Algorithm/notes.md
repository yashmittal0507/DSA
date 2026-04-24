# Bellman-Ford Algorithm

## What is Bellman-Ford?

Bellman-Ford is a **single-source shortest path** algorithm that finds the shortest distance from one source vertex to **all other vertices** in a weighted directed graph.

### How is it different from Dijkstra?

| Feature | Dijkstra | Bellman-Ford |
|---------|----------|--------------|
| Handles negative weights? | ❌ No | ✅ Yes |
| Detects negative cycles? | ❌ No | ✅ Yes |
| Time Complexity | O((V + E) log V) with heap | O(V × E) |
| Greedy or DP? | Greedy | Dynamic Programming |
| When to use? | Non-negative weights only | When graph may have negative weights |

**Key Insight:** Dijkstra is faster, but it **breaks** on negative edge weights. Bellman-Ford is slower but **correct** on negative weights, and it can even **detect negative weight cycles** (a cycle whose total weight is negative — shortest path is undefined because you can keep going around and reducing the distance forever).

---

## 🧠 Building Intuition — Think Like a Ripple Spreading Slowly

Imagine you drop a stone in water. The ripple spreads outward **one layer at a time**. Bellman-Ford works similarly:

- **Round 1:** We find shortest paths that use **at most 1 edge**.
- **Round 2:** We find shortest paths that use **at most 2 edges**.
- **Round (V-1):** We find shortest paths that use **at most V-1 edges**.

Since the shortest path between any two nodes in a graph with `V` vertices can have **at most V-1 edges** (otherwise it would revisit a node, forming a cycle), we only need **V-1 rounds**.

In each round, we go through **every edge** in the graph and try to "relax" it — i.e., check if going through this edge gives a shorter path.

> **Relaxation:** For edge `(u, v, w)`, if `dist[u] + w < dist[v]`, update `dist[v] = dist[u] + w`.

---

## Algorithm (Step-by-Step)

```
1. Initialize:
   - Create a distances[] array of size V, filled with Infinity
   - Set distances[source] = 0

2. Repeat (V - 1) times:
   - For each edge (u, v, weight) in the graph:
     - If distances[u] + weight < distances[v]:
       - Update distances[v] = distances[u] + weight
   (This is called "relaxing" the edge)

3. Negative Cycle Detection (one more pass):
   - For each edge (u, v, weight) in the graph:
     - If distances[u] + weight < distances[v]:
       - A NEGATIVE WEIGHT CYCLE exists! Return error / indication.

4. Return distances[] array
```

### Why V-1 iterations?

In a graph with `V` vertices, the longest possible shortest path (without cycles) has at most `V-1` edges. Each iteration guarantees that shortest paths with one more edge are correctly computed. So after `V-1` iterations, ALL shortest paths are finalized.

### Why does the Vth iteration detect negative cycles?

After `V-1` iterations, all shortest paths are finalized **IF there's no negative cycle**. If the `V`th iteration can STILL relax an edge, it means a path is getting shorter indefinitely — which is only possible if a negative weight cycle exists.

---

## Brute Force Implementation (JavaScript)

This is the standard Bellman-Ford with exactly `V-1` iterations — no early termination.

```js
// Bellman-Ford Algorithm — Brute Force (Standard)
// Time: O(V × E)  |  Space: O(V)
// Works with negative edge weights. Detects negative cycles.

/**
 * @param {number} V - Number of vertices (0-indexed: 0 to V-1)
 * @param {number[][]} edges - List of edges: [[u, v, weight], ...]
 * @param {number} source - Source vertex
 * @returns {number[] | string} - Shortest distances from source, or "Negative cycle detected"
 */
const bellmanFordBruteForce = (V, edges, source) => {

    // Step 1: Initialize all distances as Infinity, source as 0
    const distances = new Array(V).fill(Infinity);
    distances[source] = 0;

    // Step 2: Relax ALL edges exactly (V - 1) times
    // Why V-1? Because the shortest path from source to any vertex
    // can have at most V-1 edges (V vertices, no repeated vertex).
    for (let i = 0; i < V - 1; i++) {

        // Go through every single edge and try to relax it
        for (const [u, v, weight] of edges) {
            // Only relax if u is reachable (not Infinity)
            // and if going through u gives a shorter path to v
            if (distances[u] !== Infinity && distances[u] + weight < distances[v]) {
                distances[v] = distances[u] + weight;
            }
        }
    }

    // Step 3: Negative cycle detection — run one MORE iteration
    // If any edge can still be relaxed, there's a negative cycle
    for (const [u, v, weight] of edges) {
        if (distances[u] !== Infinity && distances[u] + weight < distances[v]) {
            return "Negative cycle detected";
        }
    }

    return distances;
};

// ---------- Example Usage ----------

const edges1 = [
    [0, 1, 4],
    [0, 2, 1],
    [2, 1, 2],
    [1, 3, 1],
    [2, 3, 5],
    [3, 4, 3]
];

console.log(bellmanFordBruteForce(5, edges1, 0));
// Output: [0, 3, 1, 4, 7]

// Example with negative edge
const edges2 = [
    [0, 1, 4],
    [0, 2, 5],
    [2, 1, -3]   // negative weight edge!
];

console.log(bellmanFordBruteForce(3, edges2, 0));
// Output: [0, 2, 5]  (path 0→2→1 costs 5+(-3) = 2, shorter than direct 0→1 = 4)
```

---

## Optimized Implementation (JavaScript) — Early Termination

The brute force always runs `V-1` iterations even if all shortest paths are found early. The optimization is simple:

> **If no edge was relaxed in an iteration, STOP early.** No further changes are possible.

This doesn't change the worst-case time complexity (still `O(V × E)`), but in practice it can be **much faster** — especially on sparse graphs or graphs where shortest paths are short.

```js
// Bellman-Ford Algorithm — Optimized with Early Termination
// Time: O(V × E) worst case, but often much faster in practice
// Space: O(V)

/**
 * @param {number} V - Number of vertices (0-indexed: 0 to V-1)
 * @param {number[][]} edges - List of edges: [[u, v, weight], ...]
 * @param {number} source - Source vertex
 * @returns {number[] | string} - Shortest distances from source, or "Negative cycle detected"
 */
const bellmanFordOptimized = (V, edges, source) => {

    // Step 1: Initialize all distances as Infinity, source as 0
    const distances = new Array(V).fill(Infinity);
    distances[source] = 0;

    // Step 2: Relax ALL edges up to (V - 1) times, but STOP EARLY if nothing changes
    for (let i = 0; i < V - 1; i++) {

        let relaxed = false; // Track if any edge was relaxed in this iteration

        for (const [u, v, weight] of edges) {
            if (distances[u] !== Infinity && distances[u] + weight < distances[v]) {
                distances[v] = distances[u] + weight;
                relaxed = true; // At least one edge was relaxed
            }
        }

        // OPTIMIZATION: If no edge was relaxed, all shortest paths are finalized.
        // No point running more iterations — nothing will change.
        if (!relaxed) break;
    }

    // Step 3: Negative cycle detection — same as brute force
    for (const [u, v, weight] of edges) {
        if (distances[u] !== Infinity && distances[u] + weight < distances[v]) {
            return "Negative cycle detected";
        }
    }

    return distances;
};

// ---------- Example Usage ----------

const edges1 = [
    [0, 1, 4],
    [0, 2, 1],
    [2, 1, 2],
    [1, 3, 1],
    [2, 3, 5],
    [3, 4, 3]
];

console.log(bellmanFordOptimized(5, edges1, 0));
// Output: [0, 3, 1, 4, 7]

// Example with negative cycle
const edgesNegCycle = [
    [0, 1, 1],
    [1, 2, -1],
    [2, 0, -1]   // Cycle: 0→1→2→0 with total weight = 1 + (-1) + (-1) = -1 (NEGATIVE!)
];

console.log(bellmanFordOptimized(3, edgesNegCycle, 0));
// Output: "Negative cycle detected"
```

---

## Dry Run — Example 1 (Standard Graph, No Negative Edges)

**Input:**
```
V = 5, source = 0
edges = [[0,1,4], [0,2,1], [2,1,2], [1,3,1], [2,3,5], [3,4,3]]
```

**Graph Visualization:**
```
    0 ——(4)——→ 1 ——(1)——→ 3 ——(3)——→ 4
    |          ↑           ↑
    (1)       (2)         (5)
    ↓          |           |
    2 —————————+———————————+
```

### Step 1: Initialize

```
distances = [0, inf, inf, inf, inf]
```

### Step 2: Relax edges (V - 1 = 4 iterations)

---

**Iteration 1:** Go through all 6 edges:

| Edge | distances[u] + w | distances[v] | Relax? | New distances |
|------|-------------------|--------------|--------|---------------|
| (0,1,4) | 0 + 4 = 4 | inf | ✅ Yes | distances[1] = 4 |
| (0,2,1) | 0 + 1 = 1 | inf | ✅ Yes | distances[2] = 1 |
| (2,1,2) | 1 + 2 = 3 | 4 | ✅ Yes | distances[1] = 3 |
| (1,3,1) | 3 + 1 = 4 | inf | ✅ Yes | distances[3] = 4 |
| (2,3,5) | 1 + 5 = 6 | 4 | ❌ No | — |
| (3,4,3) | 4 + 3 = 7 | inf | ✅ Yes | distances[4] = 7 |

```
distances = [0, 3, 1, 4, 7]
relaxed = true ✅
```

---

**Iteration 2:** Go through all 6 edges again:

| Edge | distances[u] + w | distances[v] | Relax? |
|------|-------------------|--------------|--------|
| (0,1,4) | 0 + 4 = 4 | 3 | ❌ No |
| (0,2,1) | 0 + 1 = 1 | 1 | ❌ No |
| (2,1,2) | 1 + 2 = 3 | 3 | ❌ No |
| (1,3,1) | 3 + 1 = 4 | 4 | ❌ No |
| (2,3,5) | 1 + 5 = 6 | 4 | ❌ No |
| (3,4,3) | 4 + 3 = 7 | 7 | ❌ No |

```
distances = [0, 3, 1, 4, 7]
relaxed = false ❌ → EARLY TERMINATION (optimized version stops here!)
```

**Brute force** would still do iterations 3 and 4, but nothing would change.

### Step 3: Negative Cycle Check

No edge can be further relaxed → ✅ No negative cycle.

### Final Answer

```
distances = [0, 3, 1, 4, 7]

Shortest paths from node 0:
  0 → 0 : 0 (source)
  0 → 1 : 3 (path: 0 → 2 → 1, cost = 1 + 2 = 3)
  0 → 2 : 1 (path: 0 → 2, cost = 1)
  0 → 3 : 4 (path: 0 → 2 → 1 → 3, cost = 1 + 2 + 1 = 4)
  0 → 4 : 7 (path: 0 → 2 → 1 → 3 → 4, cost = 1 + 2 + 1 + 3 = 7)
```

---

## Dry Run — Example 2 (Graph with Negative Edge Weights)

**Input:**
```
V = 4, source = 0
edges = [[0,1,1], [0,2,4], [1,2,-3], [2,3,2]]
```

**Graph Visualization:**
```
    0 ——(1)——→ 1
    |          |
   (4)      (-3)
    ↓          ↓
    2 ←————————+
    |
   (2)
    ↓
    3
```

Note: Edge `1→2` has weight **-3** (negative!). Dijkstra would FAIL here, but Bellman-Ford handles it.

### Step 1: Initialize

```
distances = [0, inf, inf, inf]
```

### Step 2: Relax edges (V - 1 = 3 iterations)

---

**Iteration 1:**

| Edge | distances[u] + w | distances[v] | Relax? | New distances |
|------|-------------------|--------------|--------|---------------|
| (0,1,1) | 0 + 1 = 1 | inf | ✅ Yes | distances[1] = 1 |
| (0,2,4) | 0 + 4 = 4 | inf | ✅ Yes | distances[2] = 4 |
| (1,2,-3) | 1 + (-3) = -2 | 4 | ✅ Yes | distances[2] = -2 |
| (2,3,2) | -2 + 2 = 0 | inf | ✅ Yes | distances[3] = 0 |

```
distances = [0, 1, -2, 0]
relaxed = true ✅
```

---

**Iteration 2:**

| Edge | distances[u] + w | distances[v] | Relax? |
|------|-------------------|--------------|--------|
| (0,1,1) | 0 + 1 = 1 | 1 | ❌ No |
| (0,2,4) | 0 + 4 = 4 | -2 | ❌ No |
| (1,2,-3) | 1 + (-3) = -2 | -2 | ❌ No |
| (2,3,2) | -2 + 2 = 0 | 0 | ❌ No |

```
distances = [0, 1, -2, 0]
relaxed = false ❌ → EARLY TERMINATION
```

### Step 3: Negative Cycle Check

No edge can be further relaxed → ✅ No negative cycle.

### Final Answer

```
distances = [0, 1, -2, 0]

Shortest paths from node 0:
  0 → 0 : 0 (source)
  0 → 1 : 1 (path: 0 → 1, cost = 1)
  0 → 2 : -2 (path: 0 → 1 → 2, cost = 1 + (-3) = -2)  ← negative distance!
  0 → 3 : 0 (path: 0 → 1 → 2 → 3, cost = 1 + (-3) + 2 = 0)
```

Notice how going `0 → 2` directly costs 4, but `0 → 1 → 2` costs -2 (cheaper via the negative edge). This is exactly the scenario where Dijkstra fails and Bellman-Ford shines.

---

## Time and Space Complexity

| | Brute Force | Optimized (Early Termination) |
|--|-------------|-------------------------------|
| **Time (Worst)** | O(V × E) | O(V × E) |
| **Time (Best)** | O(V × E) | O(E) — if graph converges in 1 iteration |
| **Space** | O(V) | O(V) |

- `V` = number of vertices, `E` = number of edges
- Each of the `V-1` iterations processes all `E` edges → O(V × E)
- Space is O(V) for the distances array (edges are given as input, not rebuilt)

---

## When to Use Bellman-Ford vs Dijkstra?

| Scenario | Use |
|----------|-----|
| All edge weights ≥ 0 | **Dijkstra** (faster) |
| Graph has negative edge weights | **Bellman-Ford** (Dijkstra breaks) |
| Need to detect negative weight cycles | **Bellman-Ford** (only algorithm that can) |
| Dense graph, no negative weights | **Dijkstra** with O(V²) or O((V+E) log V) |
| Graph given as edge list (not adjacency list) | **Bellman-Ford** (works naturally with edge lists) |

---

## Most Frequently Asked Problems on Bellman-Ford

| # | Problem | Platform | Companies | Frequency | Difficulty |
|---|---------|----------|-----------|-----------|------------|
| 1 | [787. Cheapest Flights Within K Stops](https://leetcode.com/problems/cheapest-flights-within-k-stops/) | LeetCode | **Amazon, Google, Microsoft, Meta, Bloomberg** | 🔥🔥🔥 Very High | Medium |
| 2 | [743. Network Delay Time](https://leetcode.com/problems/network-delay-time/) | LeetCode | **Google, Amazon, Meta, Bloomberg** | 🔥🔥🔥 Very High | Medium |
| 3 | [bellman_ford (SPOJ)](https://www.spoj.com/problems/SHPATH/) | SPOJ | — | 🔥🔥 High | Medium |
| 4 | [Negative weight cycle (GFG)](https://www.geeksforgeeks.org/problems/negative-weight-cycle3504/1) | GeeksforGeeks | **Amazon, Samsung, Microsoft** | 🔥🔥 High | Medium |
| 5 | [1334. Find the City With the Smallest Number of Neighbors at a Threshold Distance](https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/) | LeetCode | **Google, Amazon** | 🔥🔥 High | Medium |
| 6 | [Path with Maximum Probability](https://leetcode.com/problems/path-with-maximum-probability/) | LeetCode | **Google, Amazon** | 🔥🔥 High | Medium |
| 7 | [Number of Ways to Arrive at Destination](https://leetcode.com/problems/number-of-ways-to-arrive-at-destination/) | LeetCode | **Google, Meta** | 🔥 Moderate | Medium |
| 8 | [Shortest Distance After Road Addition Queries](https://leetcode.com/problems/shortest-distance-after-road-addition-queries-i/) | LeetCode | **Amazon** | 🔥 Moderate | Medium |

### 🌟 The #1 Must-Do Problem: Cheapest Flights Within K Stops (LC 787)

This is THE classic Bellman-Ford interview problem. It's asked by **Amazon, Google, Microsoft, Meta** and is the most natural application of Bellman-Ford because:
- It has **at most K stops** constraint → Bellman-Ford's iteration count maps perfectly to this (run only K+1 iterations instead of V-1)
- Dijkstra can't easily handle the "K stops" constraint
- It's a weighted directed graph with no negative edges, but Bellman-Ford's iteration property makes it the best fit

---

## Key Takeaways

1. **Bellman-Ford = Relax all edges, V-1 times.** That's the entire algorithm.
2. **V-th iteration check** = Negative cycle detection.
3. **Early termination** = If no relaxation in an iteration, stop. (Optimized version)
4. **When to use over Dijkstra?** Negative weights, negative cycle detection, or when you need to limit the number of edges (like K stops).
5. **Interview tip:** If the problem mentions "at most K stops/edges" → think Bellman-Ford immediately.