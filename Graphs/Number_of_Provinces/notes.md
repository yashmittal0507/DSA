# 547. Number of Provinces

**Difficulty:** Medium &nbsp; | &nbsp; **Pattern:** Connected Components (DFS / BFS / Union-Find) &nbsp; | &nbsp; **Companies:** Amazon, Google, Microsoft, Meta

---

## 1. Problem Statement

There are `n` cities. Some of them are connected, while some are not. If city `a` is connected **directly** with city `b`, and city `b` is connected **directly** with city `c`, then city `a` is connected **indirectly** with city `c`.

A **province** is a group of directly or indirectly connected cities and no other cities outside of the group.

You are given an `n × n` matrix `isConnected` where `isConnected[i][j] = 1` if the `iᵗʰ` city and the `jᵗʰ` city are **directly connected**, and `isConnected[i][j] = 0` otherwise.

Return **the total number of provinces**.

### Constraints

- `1 <= n <= 200`
- `n == isConnected.length`
- `n == isConnected[i].length`
- `isConnected[i][j]` is `1` or `0`
- `isConnected[i][i] == 1` (every city is connected to itself)
- `isConnected[i][j] == isConnected[j][i]` (the matrix is symmetric — if A connects to B, then B connects to A)

---

## 2. Understanding the Problem (Plain English)

### The Setup

Imagine you have a bunch of cities. Some cities have **direct roads** between them. If you can travel from city A to city C by going through city B (A → B → C), then A and C are in the **same province**, even though there's no direct road between them.

A **province** = a group of cities where you can travel from **any city to any other city** in the group (directly or by hopping through other cities in the group).

### What's Given?

You're given a **connection matrix** (also called an **adjacency matrix**):

- `isConnected[i][j] = 1` means city `i` and city `j` have a **direct road**
- `isConnected[i][j] = 0` means **no direct road** between city `i` and city `j`

### What's Asked?

Count how many **separate groups (provinces)** of cities exist.

### Simple Analogy

Think of **friend groups** in a classroom:

- If Alice is friends with Bob, and Bob is friends with Charlie, then Alice, Bob, and Charlie are all in the **same friend group** (even though Alice and Charlie may not be direct friends).
- If Dave is not friends with any of them, Dave is in his **own friend group**.
- **"How many friend groups are there?"** = **"How many provinces are there?"**

---

## 3. How Is This Different from "Number of Islands"?

This is a very common confusion. Both problems ask "count the groups", but the **input format is completely different**:

| | Number of Islands (200) | Number of Provinces (547) |
|---|---|---|
| **Input** | 2D grid of `'0'`s and `'1'`s (a map) | Adjacency matrix (connection table) |
| **What are nodes?** | Each **cell** `(row, col)` is a node | Each **city** (row index) is a node |
| **What are edges?** | Two adjacent `'1'` cells are connected | `isConnected[i][j] = 1` means city i and j are connected |
| **How many nodes?** | `m × n` (could be thousands) | `n` (max 200) |
| **Traversal** | Move up/down/left/right on grid | Check which cities connect to current city using the row |

> [!IMPORTANT]
> **Key difference:** In Number of Islands, you traverse a **grid** (4-directional movement). In Number of Provinces, you traverse a **graph** using an **adjacency matrix** — row `i` tells you which cities are connected to city `i`.

### Reading the Adjacency Matrix

The matrix `isConnected` is like a **table**:

```
         city 0  city 1  city 2
city 0  [  1  ,   1  ,   0  ]     ← city 0 is connected to: city 0 (itself), city 1
city 1  [  1  ,   1  ,   0  ]     ← city 1 is connected to: city 0, city 1 (itself)
city 2  [  0  ,   0  ,   1  ]     ← city 2 is connected to: only city 2 (itself)
```

To find all neighbors of **city `i`**, just scan **row `i`** and pick all columns `j` where `isConnected[i][j] == 1` (and `j ≠ i`).

---

## 4. Examples from LeetCode

### Example 1

```
Input: isConnected = [[1,1,0],[1,1,0],[0,0,1]]
Output: 2
```

**Visualisation:**

```
Cities: 0, 1, 2

Connections:
  0 --- 1        2

  (0 and 1 are connected)
  (2 is alone)
```

**Province 1:** {0, 1} — connected by a direct road
**Province 2:** {2} — not connected to anyone

**Answer: 2 provinces**

### Example 2

```
Input: isConnected = [[1,0,0],[0,1,0],[0,0,1]]
Output: 3
```

**Visualisation:**

```
Cities: 0, 1, 2

Connections:
  0        1        2

  (nobody is connected to anyone)
```

**Province 1:** {0}
**Province 2:** {1}
**Province 3:** {2}

**Answer: 3 provinces** (each city is its own province)

### Example 3 (Extra — to understand indirect connections)

```
Input: isConnected = [[1,1,0],[1,1,1],[0,1,1]]
Output: 1
```

**Visualisation:**

```
Cities: 0, 1, 2

Connections:
  0 --- 1 --- 2

  (0 connected to 1, 1 connected to 2)
  (0 and 2 are INDIRECTLY connected through 1)
```

**Province 1:** {0, 1, 2} — all reachable from each other

**Answer: 1 province**

---

## 5. Key Insight — This Is a Connected Components Problem

| Real-world concept | Graph concept |
|---|---|
| Each city | A **node** |
| A direct road between two cities | An **edge** |
| A province (group of connected cities) | A **connected component** |
| Count of provinces | Count of **connected components** |

So the problem is: **How many connected components exist in the graph?**

This is the exact same type of problem as Number of Islands — just with a **different input format** (adjacency matrix instead of grid).

---

## 6. Approach 1: Brute Force Thinking (Why Simple Counting Doesn't Work)

You might think: "Can I just count the `1`s in the matrix?"

**No.** The `1`s represent connections, not cities. A single province of 3 cities can have many `1`s in the matrix.

You might also think: "Each row is a city, so just count the rows?"

**No.** Multiple rows (cities) can belong to the **same province**. You need to figure out **which cities are in the same group**.

There's no shortcut — you must **traverse** the connections to find groups.

---

## 7. Approach 2: DFS — The Go-To Solution

### The Idea

The idea is identical to Number of Islands:

1. Go through each city one by one (0, 1, 2, ..., n-1)
2. If a city **hasn't been visited** yet → it's the start of a **new province**
   - Increment the province counter
   - Run DFS from this city to visit **all cities in this province**
3. If a city **has been visited** → it was already counted as part of a previous province → skip it

### Algorithm (Step by Step)

```
1. Create a visited array of size n, initialized to all false
2. Initialize provinces = 0
3. For each city i from 0 to n-1:
     a. If visited[i] is false:
          i.   provinces += 1  (we found a NEW province!)
          ii.  Run DFS(i) to mark all cities in this province as visited
4. Return provinces
```

### The DFS Helper Function

```
DFS(city):
   1. Mark visited[city] = true
   2. For every other city j from 0 to n-1:
        If isConnected[city][j] == 1 AND visited[j] is false:
            DFS(j)   ← visit that connected city too
```

### How DFS Explores Neighbors (Different from Islands!)

In **Number of Islands**, DFS checks 4 directions (up/down/left/right).

In **Number of Provinces**, DFS checks **the entire row** of the adjacency matrix:

```
To find neighbors of city i:
  → Scan row i of the matrix
  → Every column j where isConnected[i][j] == 1 is a neighbor
```

### Why Do We Need a `visited` Array?

In Number of Islands, we "sank" cells (`'1'` → `'0'`) to mark them visited. Here we **cannot modify the input matrix** because changing `isConnected[i][j]` to `0` would break the symmetry and lose connection info for city `j`. So we use a separate `visited` array.

---

## 8. Detailed Dry Run — Example 1

> [!TIP]
> **How to read this dry run:** We check each city one by one. When we find an unvisited city, we start DFS which "spreads" through all connected cities and marks them visited. Think of it like painting — once a city is painted (visited), we never paint it again.
>
> - ⚪ = unvisited city
> - 🟢 = visited city (already part of some province)
> - 🔵 = city being visited RIGHT NOW in this step

### Input

```
isConnected = [
  [1, 1, 0],    ← city 0 connects to: city 0, city 1
  [1, 1, 0],    ← city 1 connects to: city 0, city 1
  [0, 0, 1]     ← city 2 connects to: city 2 only
]
```

```
Graph picture:    0 --- 1        2
```

### Starting State

```
Cities:    city 0    city 1    city 2
Status:      ⚪        ⚪        ⚪
visited:   [false,   false,   false]
provinces = 0
```

---

### Main loop checks city 0: visited[0] = false → 🎉 New province!

**`provinces = 1`**

Launch DFS from city 0 to visit all cities in this province.

---

**DFS Step 1:** Visit **city 0**

```
Cities:    city 0    city 1    city 2
Status:      🔵        ⚪        ⚪
visited:   [true,    false,   false]
```

Now scan row 0 of the matrix to find neighbors of city 0:

```
isConnected[0] = [1, 1, 0]
                  ↑  ↑  ↑
               city0 city1 city2
```

- `isConnected[0][0] = 1` → city 0 (itself, already visited) → skip
- `isConnected[0][1] = 1` → city 1 → **not visited → go there!**
- `isConnected[0][2] = 0` → no connection → skip

---

**DFS Step 2:** Visit **city 1**

```
Cities:    city 0    city 1    city 2
Status:      🟢        🔵        ⚪
visited:   [true,    true,    false]
```

Scan row 1 of the matrix to find neighbors of city 1:

```
isConnected[1] = [1, 1, 0]
                  ↑  ↑  ↑
               city0 city1 city2
```

- `isConnected[1][0] = 1` → city 0 → **already visited** → skip
- `isConnected[1][1] = 1` → city 1 (itself, already visited) → skip
- `isConnected[1][2] = 0` → no connection → skip

**All neighbors visited or no connection → DFS returns back!**

---

### DFS from city 0 is done!

```
DFS path: city 0 → city 1
Province 1 = {city 0, city 1}
```

```
Cities:    city 0    city 1    city 2
Status:      🟢        🟢        ⚪
visited:   [true,    true,    false]
provinces = 1
```

---

### Main loop checks city 1: visited[1] = true → skip ✅

(Already part of province 1)

---

### Main loop checks city 2: visited[2] = false → 🎉 New province!

**`provinces = 2`**

Launch DFS from city 2.

---

**DFS Step 3:** Visit **city 2**

```
Cities:    city 0    city 1    city 2
Status:      🟢        🟢        🔵
visited:   [true,    true,    true]
```

Scan row 2 of the matrix:

```
isConnected[2] = [0, 0, 1]
                  ↑  ↑  ↑
               city0 city1 city2
```

- `isConnected[2][0] = 0` → no connection → skip
- `isConnected[2][1] = 0` → no connection → skip
- `isConnected[2][2] = 1` → city 2 (itself, already visited) → skip

**No unvisited neighbors → DFS done immediately!**

---

### DFS from city 2 is done!

```
DFS path: city 2 (alone)
Province 2 = {city 2}
```

---

### Main loop finished! All cities checked.

```
Cities:    city 0    city 1    city 2
Status:      🟢        🟢        🟢
visited:   [true,    true,    true]
provinces = 2
```

### **Final Answer: `provinces = 2`** ✅

### Summary of what happened:

| Province # | Discovered at | Cities in province | Size |
|---|---|---|---|
| 1 | city 0 | {city 0, city 1} | 2 cities |
| 2 | city 2 | {city 2} | 1 city |

---

## 9. Detailed Dry Run — Example 2

### Input

```
isConnected = [
  [1, 0, 0],    ← city 0 connects to: only itself
  [0, 1, 0],    ← city 1 connects to: only itself
  [0, 0, 1]     ← city 2 connects to: only itself
]
```

```
Graph picture:    0        1        2      (no connections!)
```

### Starting State

```
Cities:    city 0    city 1    city 2
Status:      ⚪        ⚪        ⚪
visited:   [false,   false,   false]
provinces = 0
```

---

### Main loop checks city 0: visited[0] = false → 🎉 New province!

**`provinces = 1`**

**DFS Visit city 0:** Mark visited. Scan row 0 = `[1, 0, 0]`:
- city 0: itself, visited → skip
- city 1: `0` → no connection → skip
- city 2: `0` → no connection → skip

**No neighbors → DFS done immediately.** Province 1 = {city 0}

```
Cities:    city 0    city 1    city 2
Status:      🟢        ⚪        ⚪
```

---

### Main loop checks city 1: visited[1] = false → 🎉 New province!

**`provinces = 2`**

**DFS Visit city 1:** Mark visited. Scan row 1 = `[0, 1, 0]`:
- city 0: `0` → no connection → skip
- city 1: itself, visited → skip
- city 2: `0` → no connection → skip

**No neighbors → DFS done immediately.** Province 2 = {city 1}

```
Cities:    city 0    city 1    city 2
Status:      🟢        🟢        ⚪
```

---

### Main loop checks city 2: visited[2] = false → 🎉 New province!

**`provinces = 3`**

**DFS Visit city 2:** Mark visited. Scan row 2 = `[0, 0, 1]`:
- All `0` or self → skip everything

**DFS done.** Province 3 = {city 2}

```
Cities:    city 0    city 1    city 2
Status:      🟢        🟢        🟢
```

---

### **Final Answer: `provinces = 3`** ✅

| Province # | Cities |
|---|---|
| 1 | {city 0} |
| 2 | {city 1} |
| 3 | {city 2} |

Every city is isolated → each is its own province.

---

## 10. Dry Run — Example 3 (Indirect Connection)

### Input

```
isConnected = [
  [1, 1, 0],    ← city 0 connects to: city 1
  [1, 1, 1],    ← city 1 connects to: city 0 AND city 2
  [0, 1, 1]     ← city 2 connects to: city 1
]
```

```
Graph picture:    0 --- 1 --- 2     (chain!)
```

> [!NOTE]
> City 0 and city 2 are **NOT directly connected** (`isConnected[0][2] = 0`), but they are **indirectly connected** through city 1. So they're in the same province!

### Starting State

```
Cities:    city 0    city 1    city 2
Status:      ⚪        ⚪        ⚪
provinces = 0
```

---

### Main loop checks city 0 → 🎉 New province! `provinces = 1`

**DFS Step 1:** Visit **city 0**. Scan row 0 = `[1, 1, 0]`:
- city 1: connected + not visited → **go there!**

**DFS Step 2:** Visit **city 1**. Scan row 1 = `[1, 1, 1]`:
- city 0: connected but **already visited** → skip
- city 2: connected + not visited → **go there!**

**DFS Step 3:** Visit **city 2**. Scan row 2 = `[0, 1, 1]`:
- city 1: connected but **already visited** → skip

**DFS done!**

```
DFS path: city 0 → city 1 → city 2
Province 1 = {city 0, city 1, city 2}   ← ALL cities in one province!
```

---

### Main loop checks city 1 → already visited → skip

### Main loop checks city 2 → already visited → skip

### **Final Answer: `provinces = 1`** ✅

**Key takeaway:** Even though 0 and 2 have no direct road, DFS reached city 2 from city 0 by going through city 1. That's the power of DFS — it finds **indirect connections** automatically!

---

## 11. Code — DFS Solution (JavaScript)

```javascript
/**
 * @param {number[][]} isConnected
 * @return {number}
 */
var findCircleNum = function(isConnected) {
    const n = isConnected.length;
    const visited = new Array(n).fill(false);
    let provinces = 0;

    function dfs(city) {
        visited[city] = true;

        // Scan the row to find all neighbors of this city
        for (let neighbor = 0; neighbor < n; neighbor++) {
            if (isConnected[city][neighbor] === 1 && !visited[neighbor]) {
                dfs(neighbor);
            }
        }
    }

    // Check each city
    for (let i = 0; i < n; i++) {
        if (!visited[i]) {
            provinces++;   // Found a new province!
            dfs(i);        // Visit all cities in this province
        }
    }

    return provinces;
};
```

## 12. Code — DFS Solution (Python)

```python
class Solution:
    def findCircleNum(self, isConnected: list[list[int]]) -> int:
        n = len(isConnected)
        visited = [False] * n
        provinces = 0

        def dfs(city):
            visited[city] = True

            # Scan the row to find all neighbors of this city
            for neighbor in range(n):
                if isConnected[city][neighbor] == 1 and not visited[neighbor]:
                    dfs(neighbor)

        # Check each city
        for i in range(n):
            if not visited[i]:
                provinces += 1   # Found a new province!
                dfs(i)           # Visit all cities in this province

        return provinces
```

---

## 13. Approach 3: BFS — Alternative

Same logic, but using a **queue** instead of recursion.

### Code — BFS (JavaScript)

```javascript
var findCircleNum = function(isConnected) {
    const n = isConnected.length;
    const visited = new Array(n).fill(false);
    let provinces = 0;

    for (let i = 0; i < n; i++) {
        if (!visited[i]) {
            provinces++;
            
            // BFS: visit all cities in this province
            const queue = [i];
            visited[i] = true;

            while (queue.length > 0) {
                const city = queue.shift();

                for (let neighbor = 0; neighbor < n; neighbor++) {
                    if (isConnected[city][neighbor] === 1 && !visited[neighbor]) {
                        visited[neighbor] = true;
                        queue.push(neighbor);
                    }
                }
            }
        }
    }

    return provinces;
};
```

---

## 14. Approach 4: Union-Find (Optimized for Dynamic Connectivity)

Union-Find is another way to count connected components. It's especially powerful when connections are added **dynamically** (not the case here, but good to know for interviews).

### How It Works

1. **Initially:** Every city is its own "parent" (its own province). So we start with `n` provinces.
2. **For each connection:** If `isConnected[i][j] == 1`, **union** city `i` and city `j` (merge them into the same group). Each union **reduces** the province count by 1.
3. **At the end:** Return the remaining province count.

### Code — Union-Find (JavaScript)

```javascript
var findCircleNum = function(isConnected) {
    const n = isConnected.length;
    const parent = Array.from({length: n}, (_, i) => i);  // parent[i] = i
    const rank = new Array(n).fill(0);
    let provinces = n;  // Start with n provinces

    function find(x) {
        if (parent[x] !== x) {
            parent[x] = find(parent[x]);  // Path compression
        }
        return parent[x];
    }

    function union(x, y) {
        const rootX = find(x);
        const rootY = find(y);
        if (rootX === rootY) return;  // Already in the same group

        // Union by rank
        if (rank[rootX] < rank[rootY]) {
            parent[rootX] = rootY;
        } else if (rank[rootX] > rank[rootY]) {
            parent[rootY] = rootX;
        } else {
            parent[rootY] = rootX;
            rank[rootX]++;
        }
        provinces--;  // Merged two groups into one
    }

    // Only check upper triangle (since matrix is symmetric)
    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            if (isConnected[i][j] === 1) {
                union(i, j);
            }
        }
    }

    return provinces;
};
```

---

## 15. Comparison of All Approaches

| Approach | Time | Space | When to prefer |
|---|---|---|---|
| **DFS** | O(n²) | O(n) | Default choice — clean, simple |
| **BFS** | O(n²) | O(n) | If worried about stack overflow for large n |
| **Union-Find** | O(n² · α(n)) ≈ O(n²) | O(n) | When connections are added dynamically |

> Where `n` = number of cities, and `α(n)` is the inverse Ackermann function (effectively constant).

### Why O(n²) Time?

For each city, DFS scans the **entire row** of the matrix (length `n`) to find neighbors. With `n` cities, that's `n × n = n²` total work.

### Why O(n) Space?

- The `visited` array takes O(n)
- The DFS call stack can go at most `n` deep (if all cities are in one province)

---

## 16. Common Mistakes & Edge Cases

### Common Mistakes

| Mistake | Why it's wrong |
|---|---|
| Treating this like a grid problem (moving up/down/left/right) | This is NOT a grid! Row `i` represents **city `i`'s connections**, not a spatial position |
| Iterating `j` from `0` to `n` (out of bounds) | Should be `j` from `0` to `n-1` |
| Not using a visited array (and trying to "sink" the matrix) | Modifying `isConnected[i][j]` breaks symmetry — city `j` loses its connection info |
| Confusing `isConnected[i][j]` with `isConnected[city][j]` in DFS | Inside DFS, always use the **current city parameter**, not the loop variable `i` |

### Edge Cases

| Case | Expected Output |
|---|---|
| Single city `[[1]]` | `1` |
| All cities connected (complete graph) | `1` |
| No connections (diagonal matrix) | `n` (each city is its own province) |
| Chain: 0→1→2→3 (no shortcuts) | `1` (all in same province) |

---

## 17. Number of Islands vs Number of Provinces — Side by Side

Since you just solved Number of Islands, here's exactly how the two compare:

```
NUMBER OF ISLANDS                          NUMBER OF PROVINCES
─────────────────                          ──────────────────
Input: 2D grid of '0' and '1'             Input: n×n adjacency matrix
                                          
Nodes: each cell (row, col)               Nodes: each city (index 0 to n-1)
                                          
Neighbors: 4 directions                   Neighbors: scan entire row
  dfs(r-1, c)                               for j in range(n):
  dfs(r+1, c)                                 if isConnected[city][j] == 1
  dfs(r, c-1)                                    and not visited[j]:
  dfs(r, c+1)                                   dfs(j)
                                          
Visited: sink '1' → '0'                   Visited: boolean array
(modify the grid itself)                  (cannot modify input)
                                          
Main loop: for r, for c                   Main loop: for i in range(n)
  if grid[r][c] == '1'                      if not visited[i]
    count++, dfs(r,c)                         count++, dfs(i)
```

**The core logic is identical:** scan for unvisited nodes → count as new component → DFS to mark all reachable nodes as visited.

---

## 18. Related Problems

| Problem | LeetCode | What's different |
|---|---|---|
| Number of Islands | [200](https://leetcode.com/problems/number-of-islands/) | Same concept, but on a 2D grid instead of adjacency matrix |
| Number of Connected Components | [323](https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/) | Same concept, but input is an edge list |
| Friend Circles | Renamed to this problem | Exact same problem, older name |
| Accounts Merge | [721](https://leetcode.com/problems/accounts-merge/) | Harder — merge accounts using Union-Find |

---

## 19. Summary

```
┌──────────────────────────────────────────────────────┐
│         Number of Provinces — Mental Model           │
│                                                      │
│  1. Create a visited[] array (all false)             │
│  2. For each city i from 0 to n-1:                   │
│       If not visited:                                │
│         → That's a NEW province. Count it.           │
│         → DFS to visit ALL cities in this province   │
│  3. DFS: mark city visited, then scan its ROW        │
│     in the matrix to find unvisited neighbors        │
│  4. Return the count                                 │
│                                                      │
│  Time: O(n²)      Space: O(n)                        │
└──────────────────────────────────────────────────────┘
```
