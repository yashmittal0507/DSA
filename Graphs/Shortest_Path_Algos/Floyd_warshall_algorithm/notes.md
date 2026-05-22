# Floyd-Warshall Algorithm

## What does it do?

It finds the **shortest distance between every pair of vertices** in a graph.

- Input: A weighted graph (can have **negative weights**, but **no negative cycles**)
- Output: A 2D matrix where `dist[i][j]` = shortest distance from vertex `i` to vertex `j`

## When to use it?

| Use Floyd-Warshall when... | Don't use when... |
|---|---|
| You need shortest path between **all pairs** of vertices | You only need shortest path from **one source** (use Dijkstra/Bellman-Ford instead) |
| Graph has **negative edge weights** | Graph has a **negative weight cycle** |
| Graph is small (V ≤ 400-500) | Graph is very large (O(V³) will be too slow) |

---

## The Core Idea

The algorithm asks one simple question for every pair of vertices `(i, j)`:

> **"Is it shorter to go from `i` to `j` directly, or to go from `i` to some intermediate vertex `k` and then from `k` to `j`?"**

```
dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])
```

It tries **every vertex** as an intermediate vertex `k`, one by one.

---

## Algorithm (Step by Step)

**Step 1:** Create a 2D distance matrix `dist[][]` of size `V × V`.

**Step 2:** Initialize the matrix:
- `dist[i][j] = weight of edge (i, j)` if edge exists
- `dist[i][i] = 0` (distance from a vertex to itself is 0)
- `dist[i][j] = Infinity` if no direct edge from `i` to `j`

**Step 3:** Run three nested loops:
```
for each intermediate vertex k (0 to V-1):
    for each source vertex i (0 to V-1):
        for each destination vertex j (0 to V-1):
            if dist[i][k] + dist[k][j] < dist[i][j]:
                dist[i][j] = dist[i][k] + dist[k][j]
```

**Step 4:** The `dist[][]` matrix now contains shortest distances between all pairs.

### Why is `k` the outermost loop?

This is the most important thing to understand.

When `k = 0`, we check: "Can going through vertex 0 shorten any path?"  
When `k = 1`, we check: "Can going through vertex 1 shorten any path?"  
...and so on.

After all `k` values are done, we've considered **every possible intermediate vertex**, so the distances are final.

If `k` were an inner loop, we wouldn't build upon previous improvements correctly.

---

## Dry Run — Example 1 (Simple Graph)

### Graph:

```
    3
0 ------→ 2
|         ↑
| 8       | 1
↓         |
1 ------→ 2
    (wait, let me redraw)
```

```
Vertices: 0, 1, 2, 3

Edges:
0 → 1 : weight 3
0 → 3 : weight 7
1 → 0 : weight 8
1 → 2 : weight 2
2 → 0 : weight 5
2 → 3 : weight 1
3 → 0 : weight 2
```

### Step 1: Initial Distance Matrix

Fill in edge weights. Use `∞` where no direct edge exists.

|       | **0** | **1** | **2** | **3** |
|-------|-------|-------|-------|-------|
| **0** |   0   |   3   |   ∞   |   7   |
| **1** |   8   |   0   |   2   |   ∞   |
| **2** |   5   |   ∞   |   0   |   1   |
| **3** |   2   |   ∞   |   ∞   |   0   |

### Step 2: k = 0 (Try vertex 0 as intermediate)

For every pair `(i, j)`, check: is `dist[i][0] + dist[0][j] < dist[i][j]`?

- `(1,2)`: dist[1][0] + dist[0][2] = 8 + ∞ = ∞. Current = 2. **No change.**
- `(1,3)`: dist[1][0] + dist[0][3] = 8 + 7 = 15. Current = ∞. **Update to 15.** ✅
- `(2,1)`: dist[2][0] + dist[0][1] = 5 + 3 = 8. Current = ∞. **Update to 8.** ✅
- `(2,3)`: dist[2][0] + dist[0][3] = 5 + 7 = 12. Current = 1. **No change.**
- `(3,1)`: dist[3][0] + dist[0][1] = 2 + 3 = 5. Current = ∞. **Update to 5.** ✅
- `(3,2)`: dist[3][0] + dist[0][2] = 2 + ∞ = ∞. Current = ∞. **No change.**

Matrix after k = 0:

|       | **0** | **1** | **2** | **3** |
|-------|-------|-------|-------|-------|
| **0** |   0   |   3   |   ∞   |   7   |
| **1** |   8   |   0   |   2   |  **15**|
| **2** |   5   |  **8**|   0   |   1   |
| **3** |   2   |  **5**|   ∞   |   0   |

### Step 3: k = 1 (Try vertex 1 as intermediate)

Check: is `dist[i][1] + dist[1][j] < dist[i][j]`?

- `(0,2)`: dist[0][1] + dist[1][2] = 3 + 2 = 5. Current = ∞. **Update to 5.** ✅
- `(0,3)`: dist[0][1] + dist[1][3] = 3 + 15 = 18. Current = 7. **No change.**
- `(2,0)`: dist[2][1] + dist[1][0] = 8 + 8 = 16. Current = 5. **No change.**
- `(3,0)`: dist[3][1] + dist[1][0] = 5 + 8 = 13. Current = 2. **No change.**
- `(3,2)`: dist[3][1] + dist[1][2] = 5 + 2 = 7. Current = ∞. **Update to 7.** ✅

Matrix after k = 1:

|       | **0** | **1** | **2** | **3** |
|-------|-------|-------|-------|-------|
| **0** |   0   |   3   |  **5**|   7   |
| **1** |   8   |   0   |   2   |   15  |
| **2** |   5   |   8   |   0   |   1   |
| **3** |   2   |   5   |  **7**|   0   |

### Step 4: k = 2 (Try vertex 2 as intermediate)

Check: is `dist[i][2] + dist[2][j] < dist[i][j]`?

- `(0,0)`: dist[0][2] + dist[2][0] = 5 + 5 = 10. Current = 0. **No change.**
- `(0,3)`: dist[0][2] + dist[2][3] = 5 + 1 = 6. Current = 7. **Update to 6.** ✅
- `(1,0)`: dist[1][2] + dist[2][0] = 2 + 5 = 7. Current = 8. **Update to 7.** ✅
- `(1,3)`: dist[1][2] + dist[2][3] = 2 + 1 = 3. Current = 15. **Update to 3.** ✅
- `(3,0)`: dist[3][2] + dist[2][0] = 7 + 5 = 12. Current = 2. **No change.**
- `(3,1)`: dist[3][2] + dist[2][1] = 7 + 8 = 15. Current = 5. **No change.**

Matrix after k = 2:

|       | **0** | **1** | **2** | **3** |
|-------|-------|-------|-------|-------|
| **0** |   0   |   3   |   5   |  **6**|
| **1** |  **7**|   0   |   2   |  **3**|
| **2** |   5   |   8   |   0   |   1   |
| **3** |   2   |   5   |   7   |   0   |

### Step 5: k = 3 (Try vertex 3 as intermediate)

Check: is `dist[i][3] + dist[3][j] < dist[i][j]`?

- `(0,0)`: dist[0][3] + dist[3][0] = 6 + 2 = 8. Current = 0. **No change.**
- `(0,1)`: dist[0][3] + dist[3][1] = 6 + 5 = 11. Current = 3. **No change.**
- `(0,2)`: dist[0][3] + dist[3][2] = 6 + 7 = 13. Current = 5. **No change.**
- `(1,0)`: dist[1][3] + dist[3][0] = 3 + 2 = 5. Current = 7. **Update to 5.** ✅
- `(1,2)`: dist[1][3] + dist[3][2] = 3 + 7 = 10. Current = 2. **No change.**
- `(2,0)`: dist[2][3] + dist[3][0] = 1 + 2 = 3. Current = 5. **Update to 3.** ✅
- `(2,1)`: dist[2][3] + dist[3][1] = 1 + 5 = 6. Current = 8. **Update to 6.** ✅

**Final Distance Matrix:**

|       | **0** | **1** | **2** | **3** |
|-------|-------|-------|-------|-------|
| **0** |   0   |   3   |   5   |   6   |
| **1** |  **5**|   0   |   2   |   3   |
| **2** |  **3**|  **6**|   0   |   1   |
| **3** |   2   |   5   |   7   |   0   |

### Reading the result:
- Shortest path from 0 → 2 = **5**
- Shortest path from 1 → 3 = **3** (path: 1 → 2 → 3)
- Shortest path from 2 → 0 = **3** (path: 2 → 3 → 0)

---

## Dry Run — Example 2 (Graph with Negative Weights)

```
Vertices: 0, 1, 2

Edges:
0 → 1 : weight 4
0 → 2 : weight 11
1 → 2 : weight -6 (negative weight!)
2 → 0 : weight 3
```

### Initial Matrix:

|       | **0** | **1** | **2** |
|-------|-------|-------|-------|
| **0** |   0   |   4   |   11  |
| **1** |   ∞   |   0   |  -6   |
| **2** |   3   |   ∞   |   0   |

### k = 0:
- `(1,2)`: dist[1][0] + dist[0][2] = ∞ + 11 = ∞. Current = -6. **No change.**
- `(2,1)`: dist[2][0] + dist[0][1] = 3 + 4 = 7. Current = ∞. **Update to 7.** ✅

|       | **0** | **1** | **2** |
|-------|-------|-------|-------|
| **0** |   0   |   4   |   11  |
| **1** |   ∞   |   0   |  -6   |
| **2** |   3   |  **7**|   0   |

### k = 1:
- `(0,2)`: dist[0][1] + dist[1][2] = 4 + (-6) = -2. Current = 11. **Update to -2.** ✅
- `(2,0)`: dist[2][1] + dist[1][0] = 7 + ∞ = ∞. Current = 3. **No change.**

|       | **0** | **1** | **2** |
|-------|-------|-------|-------|
| **0** |   0   |   4   | **-2**|
| **1** |   ∞   |   0   |  -6   |
| **2** |   3   |   7   |   0   |

### k = 2:
- `(0,1)`: dist[0][2] + dist[2][1] = -2 + 7 = 5. Current = 4. **No change.**
- `(1,0)`: dist[1][2] + dist[2][0] = -6 + 3 = -3. Current = ∞. **Update to -3.** ✅
- `(1,1)`: dist[1][2] + dist[2][1] = -6 + 7 = 1. Current = 0. **No change.**

**Final Matrix:**

|       | **0** | **1** | **2** |
|-------|-------|-------|-------|
| **0** |   0   |   4   |  -2   |
| **1** | **-3**|   0   |  -6   |
| **2** |   3   |   7   |   0   |

- Shortest path from 0 → 2 = **-2** (path: 0 → 1 → 2, using the negative edge)
- Shortest path from 1 → 0 = **-3** (path: 1 → 2 → 0)

---

## Detecting Negative Cycles

After running the algorithm, check the diagonal of the matrix.

If `dist[i][i] < 0` for any vertex `i`, then a **negative cycle** exists.

Why? `dist[i][i]` means the shortest distance from `i` back to `i`. If it's negative, there's a cycle that reduces the total weight — a negative cycle.

---

## Code (Python)

```python
def floyd_warshall(graph, V):
    """
    graph: list of edges, each edge is [source, destination, weight]
    V: number of vertices (0 to V-1)
    """
    
    INF = float('inf')
    
    # Step 1: Initialize distance matrix
    dist = [[INF] * V for _ in range(V)]
    
    # Distance from a vertex to itself = 0
    for i in range(V):
        dist[i][i] = 0
    
    # Fill in the direct edge weights
    for src, dest, weight in graph:
        dist[src][dest] = weight
    
    # Step 2: Try every vertex as intermediate
    for k in range(V):               # intermediate vertex
        for i in range(V):           # source vertex
            for j in range(V):       # destination vertex
                if dist[i][k] + dist[k][j] < dist[i][j]:
                    dist[i][j] = dist[i][k] + dist[k][j]
    
    # Step 3: Check for negative cycles
    for i in range(V):
        if dist[i][i] < 0:
            print("Graph contains a negative cycle!")
            return None
    
    return dist


# --- Example Usage ---
edges = [
    [0, 1, 3],
    [0, 3, 7],
    [1, 0, 8],
    [1, 2, 2],
    [2, 0, 5],
    [2, 3, 1],
    [3, 0, 2],
]
V = 4

result = floyd_warshall(edges, V)

# Print the result matrix
print("Shortest distances between all pairs:")
for row in result:
    print(row)

# Output:
# [0, 3, 5, 6]
# [5, 0, 2, 3]
# [3, 6, 0, 1]
# [2, 5, 7, 0]
```

## Code (JavaScript)

```javascript
function floydWarshall(graph, V) {
    const INF = Infinity;
    
    // Step 1: Initialize distance matrix
    const dist = Array.from({ length: V }, () => Array(V).fill(INF));
    
    // Distance from a vertex to itself = 0
    for (let i = 0; i < V; i++) {
        dist[i][i] = 0;
    }
    
    // Fill in the direct edge weights
    for (const [src, dest, weight] of graph) {
        dist[src][dest] = weight;
    }
    
    // Step 2: Try every vertex as intermediate
    for (let k = 0; k < V; k++) {           // intermediate vertex
        for (let i = 0; i < V; i++) {       // source vertex
            for (let j = 0; j < V; j++) {   // destination vertex
                if (dist[i][k] + dist[k][j] < dist[i][j]) {
                    dist[i][j] = dist[i][k] + dist[k][j];
                }
            }
        }
    }
    
    // Step 3: Check for negative cycles
    for (let i = 0; i < V; i++) {
        if (dist[i][i] < 0) {
            console.log("Graph contains a negative cycle!");
            return null;
        }
    }
    
    return dist;
}

// --- Example Usage ---
const edges = [
    [0, 1, 3],
    [0, 3, 7],
    [1, 0, 8],
    [1, 2, 2],
    [2, 0, 5],
    [2, 3, 1],
    [3, 0, 2],
];
const V = 4;

const result = floydWarshall(edges, V);

console.log("Shortest distances between all pairs:");
result.forEach(row => console.log(row));

// Output:
// [0, 3, 5, 6]
// [5, 0, 2, 3]
// [3, 6, 0, 1]
// [2, 5, 7, 0]
```

---

## Time & Space Complexity

| | Complexity |
|---|---|
| **Time** | O(V³) — three nested loops, each runs V times |
| **Space** | O(V²) — for the distance matrix |

---

## Quick Summary

1. **Build** a V × V distance matrix from the edge list
2. **For each vertex k** (outermost loop), check if using `k` as an intermediate makes any path shorter
3. The update formula: `dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])`
4. After all iterations, the matrix has the shortest distance between every pair of vertices
5. If any diagonal element becomes negative → negative cycle exists
