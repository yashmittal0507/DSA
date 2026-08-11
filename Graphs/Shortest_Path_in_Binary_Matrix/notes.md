# Shortest Path in Binary Matrix

## [Problem](https://leetcode.com/problems/shortest-path-in-binary-matrix/)

### Problem Statement
Given an `n x n` binary matrix `grid`, return the length of the shortest **clear path** in the matrix. If there is no clear path, return `-1`.

A **clear path** in a binary matrix is a path from the **top-left** cell (i.e., `(0, 0)`) to the **bottom-right** cell (i.e., `(n - 1, n - 1)`) such that:
- All the visited cells of the path are `0`.
- All the adjacent cells of the path are **8-directionally** connected (i.e., they are different and they share an edge or a corner).

The **length of a clear path** is the number of visited cells of this path.

### Understanding the Problem with Examples

**Example 1:**
```
Input: grid = [[0,1],[1,0]]
Output: 2

Visual:
[0, 1]
[1, 0]

Path: (0,0) → (1,1)
Length: 2 cells
```

**Example 2:**
```
Input: grid = [[0,0,0],[1,1,0],[1,1,0]]
Output: 4

Visual:
[0, 0, 0]
[1, 1, 0]
[1, 1, 0]

Path: (0,0) → (0,1) → (0,2) → (1,2) → (2,2)
Length: 4 cells
```

**Example 3:**
```
Input: grid = [[1,0,0],[1,1,0],[1,1,0]]
Output: -1

Visual:
[1, 0, 0]  <- Starting cell is blocked (1)
[1, 1, 0]
[1, 1, 0]

Cannot start from (0,0) because it's 1
```

### Key Observations

1. **8-directional movement**: Unlike typical grid problems with 4 directions (up, down, left, right), we can move in 8 directions (including diagonals).
2. **Shortest path**: We need the minimum number of cells to reach from top-left to bottom-right.
3. **Only 0s are valid**: We can only traverse cells with value 0.
4. **Start and end must be 0**: If either `grid[0][0]` or `grid[n-1][n-1]` is 1, return -1.

---

## Building Intuition with Example

Let's understand how to approach this problem using Example 2:

```
Grid:
[0, 0, 0]
[1, 1, 0]
[1, 1, 0]
```

**Step-by-step thinking:**

1. **Start at (0,0)**: We're at the top-left corner. Path length = 1.

2. **What are our options?** From (0,0), we can move in 8 directions:
   - Right: (0,1) ✓ (value is 0)
   - Down: (1,0) ✗ (value is 1)
   - Diagonal down-right: (1,1) ✗ (value is 1)
   
3. **Level-by-level exploration**: 
   - Level 1: Start at (0,0)
   - Level 2: Can reach (0,1) from (0,0)
   - Level 3: From (0,1), can reach (0,2) and maybe others
   - Continue until we reach (2,2)

4. **Why BFS?** 
   - BFS explores nodes level by level
   - The first time we reach the destination, we've found the shortest path
   - This is because BFS guarantees we explore all paths of length k before exploring paths of length k+1

5. **The algorithm emerges:**
   - Use a queue to track cells to visit
   - Track visited cells to avoid cycles
   - For each cell, explore all 8 neighbors
   - When we reach the destination, return the path length

---

## Brute Force vs Optimized: Key Differences

| Aspect | Brute Force (DFS) | Optimized (BFS) |
|--------|-------------------|-----------------|
| **Approach** | Depth-First Search with backtracking | Breadth-First Search |
| **Exploration** | Explores ALL possible paths | Explores level by level |
| **Stopping** | Must check all paths to find minimum | Stops at first reach (guaranteed shortest) |
| **Revisiting** | Same cell visited in multiple paths | Each cell visited at most once |
| **Time Complexity** | O(4^(n²)) - Exponential | O(n²) - Polynomial |
| **When to use** | Never for shortest path! | Always for shortest path in unweighted graphs |

**Bottom Line:** DFS is a true brute force (explores everything), while BFS is the optimal solution for this problem.

---

## Brute Force Approach (DFS - Explore All Paths)

### Algorithm

The brute force approach uses **DFS (Depth-First Search)** to explore ALL possible paths from start to destination and track the minimum:

**Why is this brute force?**
- Explores every possible path, not just the shortest
- Doesn't stop when first path is found
- Uses backtracking to try all combinations
- Much slower than BFS for shortest path problems

**Steps:**
1. Check if start (0,0) or end (n-1, n-1) is blocked. If yes, return -1.
2. Use DFS with backtracking to explore all paths:
   - Start from (0,0) with path length 1
   - For each cell, try all 8 directions
   - Mark cell as visited before exploring
   - If we reach destination, update minimum path length
   - Backtrack (unmark cell) to explore other paths
3. Return the minimum path length found (or -1 if no path exists).

### Time Complexity: O(4^(n²))
**Explanation:**
- In the worst case, we explore ALL possible paths in the grid
- At each cell, we have up to 8 directions to explore
- With backtracking, we revisit cells in different paths
- The number of possible paths can be exponential
- **Rough estimate: O(4^(n²))** - exponential time complexity

**Why exponential?** Unlike BFS which visits each cell once, DFS with backtracking explores the same cell multiple times as part of different paths. This creates an exponential explosion of possibilities.

### Space Complexity: O(n²)
**Explanation:**
- **Recursion stack**: Maximum depth is n² (if we visit all cells in one path)
- **Visited array**: O(n²) to track current path
- **Total: O(n²)** for the recursion depth

---

## Brute Force Solution (DFS with Backtracking)

```javascript
function shortestPathBinaryMatrix(grid) {
    const n = grid.length;
    
    // If start or end is blocked, no path exists
    if (grid[0][0] === 1 || grid[n-1][n-1] === 1) {
        return -1;
    }
    
    // If grid is 1x1 and start is 0, path length is 1
    if (n === 1) {
        return 1;
    }
    
    // 8 directions: right, left, down, up, and 4 diagonals
    const directions = [
        [0, 1],   // right
        [0, -1],  // left
        [1, 0],   // down
        [-1, 0],  // up
        [1, 1],   // down-right
        [1, -1],  // down-left
        [-1, 1],  // up-right
        [-1, -1]  // up-left
    ];
    
    let minPath = Infinity; // Track minimum path length
    const visited = Array(n).fill(0).map(() => Array(n).fill(false));
    
    // DFS function to explore all paths
    function dfs(row, col, pathLength) {
        // Base case: reached destination
        if (row === n - 1 && col === n - 1) {
            minPath = Math.min(minPath, pathLength);
            return;
        }
        
        // Pruning: if current path is already longer than found minimum, stop
        if (pathLength >= minPath) {
            return;
        }
        
        // Try all 8 directions
        for (const [dr, dc] of directions) {
            const newRow = row + dr;
            const newCol = col + dc;
            
            // Check if new position is valid and not visited
            if (newRow >= 0 && newRow < n && 
                newCol >= 0 && newCol < n && 
                grid[newRow][newCol] === 0 && 
                !visited[newRow][newCol]) {
                
                // Mark as visited
                visited[newRow][newCol] = true;
                
                // Explore this path
                dfs(newRow, newCol, pathLength + 1);
                
                // Backtrack: unmark to explore other paths
                visited[newRow][newCol] = false;
            }
        }
    }
    
    // Start DFS from (0, 0)
    visited[0][0] = true;
    dfs(0, 0, 1);
    
    // Return result
    return minPath === Infinity ? -1 : minPath;
}
```

### Code Explanation (Line by Line)

```javascript
const n = grid.length;
```
- Store the grid size (n × n matrix)

```javascript
if (grid[0][0] === 1 || grid[n-1][n-1] === 1) {
    return -1;
}
```
- Check if starting cell (0,0) or ending cell (n-1, n-1) is blocked
- If either is 1, we cannot have a valid path

```javascript
if (n === 1) {
    return 1;
}
```
- Special case: if grid is 1×1 and we reached here, start is 0
- Path length is 1 (just the starting cell)

```javascript
const directions = [
    [0, 1],   // right
    [0, -1],  // left
    [1, 0],   // down
    [-1, 0],  // up
    [1, 1],   // down-right
    [1, -1],  // down-left
    [-1, 1],  // up-right
    [-1, -1]  // up-left
];
```
- Define all 8 possible directions as [row_change, col_change]
- This makes it easy to explore all neighbors in a loop

```javascript
let minPath = Infinity;
```
- Initialize minimum path length to Infinity
- Will be updated whenever we find a complete path to destination

```javascript
const visited = Array(n).fill(0).map(() => Array(n).fill(false));
```
- Create a 2D visited array to track cells in current path
- Unlike BFS, we need separate visited array for backtracking
- Each path exploration needs its own visited state

```javascript
function dfs(row, col, pathLength) {
```
- Recursive DFS function
- Parameters: current position (row, col) and current path length

```javascript
if (row === n - 1 && col === n - 1) {
    minPath = Math.min(minPath, pathLength);
    return;
}
```
- Base case: if we reached destination (bottom-right)
- Update minPath if current path is shorter
- Return to explore other paths (don't stop at first path found)

```javascript
if (pathLength >= minPath) {
    return;
}
```
- Pruning optimization: if current path is already longer than best found
- No point continuing this path, so return early
- This prevents exploring unnecessarily long paths

```javascript
for (const [dr, dc] of directions) {
    const newRow = row + dr;
    const newCol = col + dc;
```
- Loop through all 8 directions
- Calculate new position by adding direction offsets

```javascript
if (newRow >= 0 && newRow < n && 
    newCol >= 0 && newCol < n && 
    grid[newRow][newCol] === 0 && 
    !visited[newRow][newCol]) {
```
- Validate the new position:
  - In bounds (0 <= newRow < n and 0 <= newCol < n)
  - Cell value is 0 (not blocked)
  - Not visited in current path (!visited[newRow][newCol])

```javascript
visited[newRow][newCol] = true;
```
- Mark cell as visited before exploring
- Prevents cycles in current path

```javascript
dfs(newRow, newCol, pathLength + 1);
```
- Recursively explore from new position
- Increment path length by 1

```javascript
visited[newRow][newCol] = false;
```
- **BACKTRACK**: Unmark the cell after exploring
- This allows the cell to be used in other paths
- Key difference from BFS: we explore multiple paths through same cells

```javascript
visited[0][0] = true;
dfs(0, 0, 1);
```
- Mark starting cell as visited
- Start DFS from (0, 0) with initial path length of 1

```javascript
return minPath === Infinity ? -1 : minPath;
```
- If minPath is still Infinity, no path was found, return -1
- Otherwise, return the minimum path length found

---

## Dry Run: Brute Force DFS (Example 1 - Simpler)

Let's use Example 1 for clarity: `grid = [[0,1],[1,0]]`

**Initial State:**
```
Grid:
[0, 1]
[1, 0]

n = 2
minPath = Infinity
visited = [[false, false], [false, false]]
```

**Start DFS from (0, 0) with pathLength = 1**

---

### DFS Call 1: dfs(0, 0, 1)
**Current:** row=0, col=0, pathLength=1  
**Visited:** [[true, false], [false, false]]

**Check if destination:** 0 === 1 && 0 === 1? **No**

**Try all 8 directions from (0,0):**

| Direction | newRow, newCol | Valid? | Action |
|-----------|----------------|--------|--------|
| [0,1] | 0, 1 | ✗ (grid[0][1]=1) | Skip |
| [0,-1] | 0, -1 | ✗ (out of bounds) | Skip |
| [1,0] | 1, 0 | ✗ (grid[1][0]=1) | Skip |
| [-1,0] | -1, 0 | ✗ (out of bounds) | Skip |
| [1,1] | 1, 1 | ✓ (valid, not visited) | **Explore!** |
| [1,-1] | 1, -1 | ✗ (out of bounds) | Skip |
| [-1,1] | -1, 1 | ✗ (out of bounds) | Skip |
| [-1,-1] | -1, -1 | ✗ (out of bounds) | Skip |

**Found valid neighbor: (1, 1)**
- Mark visited[1][1] = true
- Call dfs(1, 1, 2)

---

### DFS Call 2: dfs(1, 1, 2)
**Current:** row=1, col=1, pathLength=2  
**Visited:** [[true, false], [false, true]]

**Check if destination:** 1 === 1 && 1 === 1? **YES!**
- Update minPath = min(Infinity, 2) = **2**
- Return

---

**Back to DFS Call 1:**
- After exploring (1,1), backtrack: visited[1][1] = false
- Visited becomes: [[true, false], [false, false]]
- No more valid directions to explore
- Return

---

**Final Result:**
```
minPath = 2
Return: 2
```

**Path found:** (0,0) → (1,1) = 2 cells

---

## Dry Run: Brute Force DFS (Example 2 - More Complex)

**Input:** `grid = [[0,0,0],[1,1,0],[1,1,0]]`

**Initial State:**
```
Grid:
[0, 0, 0]
[1, 1, 0]
[1, 1, 0]

n = 3
minPath = Infinity
visited = [[false, false, false], [false, false, false], [false, false, false]]
```

**Note:** DFS will explore MULTIPLE paths. I'll show the key paths:

---

### Path 1: (0,0) → (0,1) → (0,2) → (1,2) → (2,2)

**DFS(0,0,1):** Mark (0,0) visited, explore right to (0,1)  
**DFS(0,1,2):** Mark (0,1) visited, explore right to (0,2)  
**DFS(0,2,3):** Mark (0,2) visited, explore down-left to (1,2)  
**DFS(1,2,4):** Mark (1,2) visited, explore down to (2,2)  
**DFS(2,2,5):** Reached destination! minPath = 5

**Backtrack:** Unmark (2,2), (1,2), (0,2), (0,1), (0,0)

---

### Path 2: (0,0) → (0,1) → (1,2) → (0,2) → (2,2)

**DFS(0,0,1):** Mark (0,0) visited, explore right to (0,1)  
**DFS(0,1,2):** Mark (0,1) visited, explore down-right to (1,2)  
**DFS(1,2,3):** Mark (1,2) visited, explore up to (0,2)  
**DFS(0,2,4):** Mark (0,2) visited, explore down-left to (1,2) - already visited!  
**No more moves, backtrack**

**Continue exploring from (1,2):** Try down to (2,2)  
**DFS(2,2,4):** Reached destination! minPath = min(5, 4) = **4**

**Backtrack and continue...**

---

### Path 3: (0,0) → (0,1) → (1,2) → (2,2)

**DFS(0,0,1):** Mark (0,0) visited  
**DFS(0,1,2):** Mark (0,1) visited  
**DFS(1,2,3):** Mark (1,2) visited, explore down to (2,2)  
**DFS(2,2,4):** Reached destination! minPath = min(4, 4) = **4**

---

**Final Result:**
```
minPath = 4
Return: 4
```

**Shortest path found:** (0,0) → (0,1) → (1,2) → (2,2) = 4 cells

**Key Observation:** DFS explored multiple paths (5, 4, 4, etc.) and kept track of the minimum. This is why it's slower than BFS, which would find the shortest path (4) immediately without exploring longer paths.

---

## Optimized Solution (BFS - Breadth-First Search)

### Algorithm

The optimized solution uses **BFS (Breadth-First Search)** which is fundamentally better for shortest path problems:

**Why is BFS optimal?**
- Explores cells level by level (distance 1, then distance 2, etc.)
- First time we reach destination = shortest path guaranteed
- Visits each cell at most once (no backtracking needed)
- Much faster than DFS for shortest path problems

**Steps:**
1. Check if start (0,0) or end (n-1, n-1) is blocked. If yes, return -1.
2. Initialize a queue with starting position (0,0) and distance 1.
3. Mark (0,0) as visited (set to 1 in grid).
4. While queue is not empty:
   - Dequeue a cell (row, col, distance)
   - For all 8 neighbors:
     - If neighbor is destination, return distance + 1 immediately
     - If neighbor is valid (in bounds, value 0, not visited):
       - Mark as visited
       - Add to queue with distance + 1
5. If queue becomes empty, return -1.

### Time Complexity: O(n²)
**Explanation:**
- We have an n × n grid, so total cells = n²
- BFS visits each cell **at most once** (marked as visited)
- For each cell, we check 8 neighbors (constant time O(8) = O(1))
- Queue operations (enqueue/dequeue) are O(1)
- **Total: O(n²) × O(1) = O(n²)**

**Comparison with DFS:** While DFS is O(4^(n²)) because it explores multiple paths through same cells, BFS is O(n²) because each cell is visited exactly once.

### Space Complexity: O(n²)
**Explanation:**
- **Queue space**: In worst case, queue contains all cells of one level, which can be O(n²)
- **Visited marking**: We modify input grid, so no extra space needed
- **Total: O(n²)**

**Comparison with DFS:** Both have O(n²) space, but BFS uses a queue while DFS uses recursion stack.

---

## Optimized Solution Code

```javascript
function shortestPathBinaryMatrix(grid) {
    const n = grid.length;
    
    // Early exit conditions
    if (grid[0][0] === 1 || grid[n-1][n-1] === 1) {
        return -1;
    }
    
    if (n === 1) {
        return 1;
    }
    
    // 8 directions array
    const dirs = [[0,1],[0,-1],[1,0],[-1,0],[1,1],[1,-1],[-1,1],[-1,-1]];
    
    // BFS initialization
    const queue = [[0, 0, 1]];
    grid[0][0] = 1;
    
    while (queue.length > 0) {
        const [r, c, dist] = queue.shift();
        
        // Check all 8 directions
        for (const [dr, dc] of dirs) {
            const nr = r + dr;
            const nc = c + dc;
            
            // Check if reached destination
            if (nr === n - 1 && nc === n - 1) {
                return dist + 1;
            }
            
            // Check bounds and if cell is valid
            if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] === 0) {
                queue.push([nr, nc, dist + 1]);
                grid[nr][nc] = 1; // Mark visited
            }
        }
    }
    
    return -1;
}
```

### Code Explanation (Line by Line)

The optimized solution is structurally identical to the brute force. The "optimization" is in code readability:

```javascript
const dirs = [[0,1],[0,-1],[1,0],[-1,0],[1,1],[1,-1],[-1,1],[-1,-1]];
```
- Shorter variable name for directions array
- More compact representation

```javascript
const [r, c, dist] = queue.shift();
```
- Shorter variable names (r instead of row, c instead of col)

```javascript
const nr = r + dr;
const nc = c + dc;
```
- Use 'nr' and 'nc' for "new row" and "new column"
- Slightly more concise

The logic and complexity remain exactly the same as the brute force approach.

---

## Dry Run: Optimized Solution (Example 1)

**Input:** `grid = [[0,1],[1,0]]`

**Initial State:**
```
Grid:
[0, 1]
[1, 0]

n = 2
Start: (0,0) = 0 ✓
End: (1,1) = 0 ✓
Queue: [[0, 0, 1]]
```

### Iteration 1
**Dequeue:** [0, 0, 1] (r=0, c=0, dist=1)

**Current Grid (mark (0,0) as visited):**
```
[1, 1]
[1, 0]
```

**Explore 8 neighbors from (0,0):**

| Direction | dr, dc | nr, nc | Is Destination? | Valid? | Action |
|-----------|--------|--------|-----------------|--------|--------|
| [0,1] | 0, 1 | 0, 1 | No (need 1,1) | ✗ (grid[0][1]=1) | Skip |
| [0,-1] | 0, -1 | 0, -1 | No | ✗ (out of bounds) | Skip |
| [1,0] | 1, 0 | 1, 0 | No | ✗ (grid[1][0]=1) | Skip |
| [-1,0] | -1, 0 | -1, 0 | No | ✗ (out of bounds) | Skip |
| [1,1] | 1, 1 | 1, 1 | **YES!** | ✓ | **Return 2** |

**When checking direction [1,1]:**
- nr = 0 + 1 = 1
- nc = 0 + 1 = 1
- Check: nr === n-1 && nc === n-1 → 1 === 1 && 1 === 1 → **TRUE**
- **Return dist + 1 = 1 + 1 = 2**

**Final Answer: 2**

**Path:** (0,0) → (1,1) = 2 cells

---

## Dry Run: Optimized Solution (Example 3)

**Input:** `grid = [[1,0,0],[1,1,0],[1,1,0]]`

**Initial Check:**
```
Grid:
[1, 0, 0]
[1, 1, 0]
[1, 1, 0]

Start: grid[0][0] = 1 ✗
```

**Execution:**
```javascript
if (grid[0][0] === 1 || grid[n-1][n-1] === 1) {
    return -1;  // This condition is TRUE
}
```

**Final Answer: -1**

**Reason:** Starting cell is blocked, so no path is possible.

---

## Summary

### Key Takeaways

1. **BFS is the right choice** for shortest path in unweighted graphs
2. **8-directional movement** requires checking all 8 neighbors
3. **In-place visited marking** saves space by modifying the grid
4. **Early termination** when destination is found ensures optimal performance
5. **Edge cases matter**: Check if start/end is blocked, handle 1×1 grid

### When to use this approach?

- Finding shortest path in a grid/matrix
- Unweighted graph (all edges have equal weight)
- Need to explore level by level
- Want to guarantee finding the shortest path first

### Complexity Comparison

| Approach | Time | Space | Notes |
|----------|------|-------|-------|
| Brute Force (DFS) | O(4^(n²)) | O(n²) | Explores all paths with backtracking - VERY SLOW |
| Optimized (BFS) | O(n²) | O(n²) | Visits each cell once - MUCH FASTER |

**Key Difference:** BFS is exponentially faster than DFS for shortest path problems because it guarantees finding the shortest path on first reach, while DFS must explore all possible paths.

---

## Additional Notes: Lowest Common Ancestor in Binary Tree II

### Problem Understanding

LCA in Binary Tree II is different from the standard LCA problem because:
1. **Nodes might not exist** in the tree
2. We need to verify that both nodes are actually present
3. If either node is missing, return `null`

### Key Differences from LCA I

**LCA I assumptions:**
- Both nodes p and q exist in the tree
- Both nodes are guaranteed to be different

**LCA II requirements:**
- Must verify both nodes exist
- Return null if either node is missing
- Handle case where one node is ancestor of the other

### Algorithm Approach

1. **First Pass - Find LCA candidate:**
   - Use standard LCA algorithm
   - Find potential LCA without verification

2. **Second Pass - Verify both nodes exist:**
   - Search for node p starting from LCA candidate
   - Search for node q starting from LCA candidate
   - If both found, LCA is valid; otherwise return null

### Why Two Passes?

- **Standard LCA** assumes nodes exist, so one pass suffices
- **LCA II** needs verification, requiring a second pass to confirm both nodes are in the subtree

### Example

```
Tree:
      3
     / \
    5   1
   / \
  6   2

p = 5, q = 10 (doesn't exist)
```

**First pass:** Might find node 5 as potential LCA
**Second pass:** Searching for node 10 fails
**Result:** Return null (node 10 doesn't exist)

### Time Complexity: O(n)
- First pass: O(n) to find LCA candidate
- Second pass: O(n) to verify both nodes exist
- Total: O(n) + O(n) = O(n)

### Space Complexity: O(h)
- Recursion stack depth = height of tree
- Best case (balanced): O(log n)
- Worst case (skewed): O(n)
