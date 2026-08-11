# Surrounded Regions

## Problem Link
https://leetcode.com/problems/surrounded-regions/description/

## Problem Statement
Given an `m x n` matrix `board` containing `'X'` and `'O'`, capture all regions that are 4-directionally surrounded by `'X'`.

A region is captured by flipping all `'O'`s into `'X'`s in that surrounded region.

**Important:** An `'O'` should NOT be flipped if:
- It is on the border of the board, OR
- It is adjacent to an `'O'` that should not be flipped (connected to border)

The surrounded region shouldn't be on the border, which means that any `'O'` on the border cannot be flipped to `'X'`. Any `'O'` that is not on the border and it is not connected to an `'O'` on the border will be flipped to `'X'`.

## Understanding the Problem with Examples

### Example 1:
```
Input:
X X X X
X O O X
X X O X
X O X X

Output:
X X X X
X X X X
X X X X
X O X X
```

**Why?**
- The `O` at position (1,1), (1,2), and (2,2) are completely surrounded by `X`s → They get flipped
- The `O` at position (3,1) is on the border (touching edge) → It stays as `O`

### Example 2:
```
Input:
X

Output:
X
```
Single cell, no change needed.

## Building Intuition (Step by Step)

Let's understand this problem using Example 1:

```
X X X X
X O O X
X X O X
X O X X
```

**Question:** Which `O`s should remain as `O`?
**Answer:** Only those `O`s that are connected to the border (directly or indirectly).

**Step-by-step thinking:**
1. Look at the borders: We have an `O` at position (3,1) on the bottom edge
2. This `O` is on the border, so it cannot be flipped
3. Now, are there any `O`s connected to this border `O`? No.
4. Look at the `O`s at (1,1), (1,2), (2,2) - are they connected to any border? No.
5. Since they're not connected to border, they are "surrounded" → flip them to `X`

**Key Insight:** 
Instead of finding which `O`s to flip, find which `O`s to KEEP (those connected to border), then flip everything else!

## Algorithm/Approach

### Core Idea:
1. Start from all border `O`s
2. Mark all `O`s connected to border `O`s (these should NOT be flipped)
3. Flip all remaining `O`s to `X` (these are surrounded)

### Why this works:
- Any `O` connected to a border `O` cannot be surrounded
- Any `O` NOT connected to a border `O` must be surrounded

---

## Brute Force Solution (DFS - Recursive)

### Approach:
1. Traverse all border cells
2. For each border cell with `O`, perform DFS to mark all connected `O`s as safe (use a temporary marker like `'T'`)
3. After marking all safe `O`s, traverse the entire board:
   - Convert `O` → `X` (these are surrounded)
   - Convert `'T'` → `O` (these are safe, connected to border)

### Time Complexity: O(m × n)
**Explanation:**
- We visit each cell at most twice:
  - Once during DFS from borders: O(m × n)
  - Once during final conversion: O(m × n)
- Total: O(m × n) + O(m × n) = O(m × n)
- m = number of rows, n = number of columns

**Why O(m × n)?**
- In worst case, all cells are `O` and connected
- DFS will visit each cell once
- Final loop visits each cell once

### Space Complexity: O(m × n)
**Explanation:**
- Recursion stack space in worst case: O(m × n)
- This happens when all cells are `O` and form a snake-like pattern
- The recursion depth can go up to m × n in worst case
- No extra data structures used besides recursion stack

**Why O(m × n)?**
- If board is entirely `O`, DFS recursion will go through all cells
- Each recursive call takes space on call stack
- Maximum depth = total number of cells = m × n

### Code (Recursive DFS):

```javascript
function solve(board) {
    // Edge case: empty board
    if (!board || board.length === 0) return;
    
    const rows = board.length;
    const cols = board[0].length;
    
    // Helper function to perform DFS and mark safe 'O's as 'T'
    function dfs(r, c) {
        // Base case: out of bounds
        if (r < 0 || r >= rows || c < 0 || c >= cols) return;
        
        // Base case: not an 'O' (already visited or is 'X')
        if (board[r][c] !== 'O') return;
        
        // Mark current 'O' as 'T' (temporary marker for safe cells)
        board[r][c] = 'T';
        
        // Explore all 4 directions (up, down, left, right)
        dfs(r - 1, c); // up
        dfs(r + 1, c); // down
        dfs(r, c - 1); // left
        dfs(r, c + 1); // right
    }
    
    // Step 1: Mark all 'O's connected to borders as 'T'
    
    // Check first and last column (left and right borders)
    for (let r = 0; r < rows; r++) {
        if (board[r][0] === 'O') dfs(r, 0);           // left border
        if (board[r][cols - 1] === 'O') dfs(r, cols - 1); // right border
    }
    
    // Check first and last row (top and bottom borders)
    for (let c = 0; c < cols; c++) {
        if (board[0][c] === 'O') dfs(0, c);           // top border
        if (board[rows - 1][c] === 'O') dfs(rows - 1, c); // bottom border
    }
    
    // Step 2: Convert remaining 'O's to 'X' and 'T's back to 'O'
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (board[r][c] === 'O') {
                board[r][c] = 'X'; // Surrounded 'O', flip to 'X'
            } else if (board[r][c] === 'T') {
                board[r][c] = 'O'; // Safe 'O', restore from 'T'
            }
        }
    }
}
```

### Dry Run (Recursive DFS) - Example 1:

**Initial Board:**
```
[0][1][2][3]
X  X  X  X  [0]
X  O  O  X  [1]
X  X  O  X  [2]
X  O  X  X  [3]
```

**Step 1: Check borders and perform DFS**

*Checking left border (column 0):*
- (0,0) = 'X' → skip
- (1,0) = 'X' → skip
- (2,0) = 'X' → skip
- (3,0) = 'X' → skip

*Checking right border (column 3):*
- (0,3) = 'X' → skip
- (1,3) = 'X' → skip
- (2,3) = 'X' → skip
- (3,3) = 'X' → skip

*Checking top border (row 0):*
- (0,0) = 'X' → skip
- (0,1) = 'X' → skip
- (0,2) = 'X' → skip
- (0,3) = 'X' → skip

*Checking bottom border (row 3):*
- (3,0) = 'X' → skip
- (3,1) = 'O' → **Start DFS from (3,1)**
  
  **DFS Execution for (3,1):**
  - Check: (3,1) is valid and board[3][1] = 'O' ✓
  - Mark board[3][1] = 'T'
  - Board now:
    ```
    X  X  X  X
    X  O  O  X
    X  X  O  X
    X  T  X  X
    ```
  - Recursively explore 4 directions:
    - **Up (2,1):** board[2][1] = 'X' → return (not 'O')
    - **Down (4,1):** out of bounds → return
    - **Left (3,0):** board[3][0] = 'X' → return (not 'O')
    - **Right (3,2):** board[3][2] = 'X' → return (not 'O')
  - All recursive calls complete, DFS done

- (3,2) = 'X' → skip
- (3,3) = 'X' → skip

**After Step 1, Board is:**
```
X  X  X  X
X  O  O  X
X  X  O  X
X  T  X  X
```

**Step 2: Final conversion**

Traverse entire board:
- (0,0) = 'X' → no change
- (0,1) = 'X' → no change
- (0,2) = 'X' → no change
- (0,3) = 'X' → no change
- (1,0) = 'X' → no change
- (1,1) = 'O' → **convert to 'X'** (surrounded)
- (1,2) = 'O' → **convert to 'X'** (surrounded)
- (1,3) = 'X' → no change
- (2,0) = 'X' → no change
- (2,1) = 'X' → no change
- (2,2) = 'O' → **convert to 'X'** (surrounded)
- (2,3) = 'X' → no change
- (3,0) = 'X' → no change
- (3,1) = 'T' → **convert to 'O'** (safe, connected to border)
- (3,2) = 'X' → no change
- (3,3) = 'X' → no change

**Final Board:**
```
X  X  X  X
X  X  X  X
X  X  X  X
X  O  X  X
```

---

## Optimized Solution (BFS - Iterative)

### Approach:
Same logic as DFS but using BFS (iterative with queue) to avoid recursion stack overflow.

1. Use a queue to perform BFS from all border `O`s
2. Mark all connected `O`s as `'T'`
3. Convert remaining `O` → `X` and `'T'` → `O`

### Time Complexity: O(m × n)
**Explanation:**
- Same as DFS approach
- Each cell visited at most twice:
  - Once during BFS: O(m × n)
  - Once during final conversion: O(m × n)
- Total: O(m × n)

**Why O(m × n)?**
- BFS processes each cell at most once
- Queue operations (enqueue/dequeue) are O(1)
- Final loop is O(m × n)

### Space Complexity: O(m × n)
**Explanation:**
- Queue space in worst case: O(m × n)
- This happens when all cells are `O`
- All cells might be in queue at same time
- Better than DFS in practice (no recursion stack overflow)

**Why O(m × n)?**
- If entire board is `O`, all cells go into queue
- Queue can hold up to m × n elements
- No recursion stack, so more stable for large inputs

### Code (Iterative BFS):

```javascript
function solve(board) {
    // Edge case: empty board
    if (!board || board.length === 0) return;
    
    const rows = board.length;
    const cols = board[0].length;
    const queue = []; // Queue for BFS
    
    // Helper function to perform BFS
    function bfs(r, c) {
        // Add starting cell to queue
        queue.push([r, c]);
        // Mark as visited
        board[r][c] = 'T';
        
        // Direction vectors: up, down, left, right
        const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];
        
        // Process queue until empty
        while (queue.length > 0) {
            // Dequeue front element
            const [currentRow, currentCol] = queue.shift();
            
            // Explore all 4 neighbors
            for (const [dr, dc] of directions) {
                const newRow = currentRow + dr;
                const newCol = currentCol + dc;
                
                // Check if new position is valid
                if (newRow >= 0 && newRow < rows && 
                    newCol >= 0 && newCol < cols && 
                    board[newRow][newCol] === 'O') {
                    
                    // Mark as safe and add to queue
                    board[newRow][newCol] = 'T';
                    queue.push([newRow, newCol]);
                }
            }
        }
    }
    
    // Step 1: Start BFS from all border 'O's
    
    // Check first and last column (left and right borders)
    for (let r = 0; r < rows; r++) {
        if (board[r][0] === 'O') bfs(r, 0);           // left border
        if (board[r][cols - 1] === 'O') bfs(r, cols - 1); // right border
    }
    
    // Check first and last row (top and bottom borders)
    for (let c = 0; c < cols; c++) {
        if (board[0][c] === 'O') bfs(0, c);           // top border
        if (board[rows - 1][c] === 'O') bfs(rows - 1, c); // bottom border
    }
    
    // Step 2: Convert remaining 'O's to 'X' and 'T's back to 'O'
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (board[r][c] === 'O') {
                board[r][c] = 'X'; // Surrounded 'O', flip to 'X'
            } else if (board[r][c] === 'T') {
                board[r][c] = 'O'; // Safe 'O', restore from 'T'
            }
        }
    }
}
```

### Dry Run (Iterative BFS) - Example 1:

**Initial Board:**
```
[0][1][2][3]
X  X  X  X  [0]
X  O  O  X  [1]
X  X  O  X  [2]
X  O  X  X  [3]
```

**Step 1: Check borders and perform BFS**

*Checking left border (column 0):*
- (0,0) = 'X' → skip
- (1,0) = 'X' → skip
- (2,0) = 'X' → skip
- (3,0) = 'X' → skip

*Checking right border (column 3):*
- (0,3) = 'X' → skip
- (1,3) = 'X' → skip
- (2,3) = 'X' → skip
- (3,3) = 'X' → skip

*Checking top border (row 0):*
- (0,0) = 'X' → skip
- (0,1) = 'X' → skip
- (0,2) = 'X' → skip
- (0,3) = 'X' → skip

*Checking bottom border (row 3):*
- (3,0) = 'X' → skip
- (3,1) = 'O' → **Start BFS from (3,1)**
  
  **BFS Execution for (3,1):**
  
  *Initial Setup (before while loop):*
  - Add (3,1) to queue: `queue = [[3,1]]`
  - Mark board[3][1] = 'T'
  - Board now:
    ```
    X  X  X  X
    X  O  O  X
    X  X  O  X
    X  T  X  X
    ```
  
  *While Loop - Iteration 1:*
  - Dequeue (3,1): `queue = []`
  - Explore all 4 neighbors of (3,1):
    - Up (2,1): board[2][1] = 'X' → skip (not 'O')
    - Down (4,1): out of bounds → skip
    - Left (3,0): board[3][0] = 'X' → skip (not 'O')
    - Right (3,2): board[3][2] = 'X' → skip (not 'O')
  - No neighbors added to queue
  - Queue is empty, exit while loop, BFS complete

- (3,2) = 'X' → skip
- (3,3) = 'X' → skip

**After Step 1, Board is:**
```
X  X  X  X
X  O  O  X
X  X  O  X
X  T  X  X
```

**Step 2: Final conversion**

Traverse entire board (row by row):

*Row 0:*
- (0,0) = 'X' → no change
- (0,1) = 'X' → no change
- (0,2) = 'X' → no change
- (0,3) = 'X' → no change

*Row 1:*
- (1,0) = 'X' → no change
- (1,1) = 'O' → **convert to 'X'** (surrounded, not marked as 'T')
- (1,2) = 'O' → **convert to 'X'** (surrounded, not marked as 'T')
- (1,3) = 'X' → no change

*Row 2:*
- (2,0) = 'X' → no change
- (2,1) = 'X' → no change
- (2,2) = 'O' → **convert to 'X'** (surrounded, not marked as 'T')
- (2,3) = 'X' → no change

*Row 3:*
- (3,0) = 'X' → no change
- (3,1) = 'T' → **convert to 'O'** (safe, connected to border)
- (3,2) = 'X' → no change
- (3,3) = 'X' → no change

**Final Board:**
```
X  X  X  X
X  X  X  X
X  X  X  X
X  O  X  X
```

---

## Dry Run - Example 2:

**Initial Board:**
```
[0]
X  [0]
```

**Step 1: Check borders**
- All borders are 'X', no 'O' found
- No BFS/DFS needed

**Step 2: Final conversion**
- (0,0) = 'X' → no change

**Final Board:**
```
X
```

---

## Key Differences Between Approaches:

| Aspect | Recursive DFS | Iterative BFS |
|--------|---------------|---------------|
| **Implementation** | Uses recursion | Uses queue |
| **Space** | Recursion stack | Queue |
| **Stack Overflow Risk** | Yes (for large boards) | No |
| **Traversal Order** | Depth-first | Level-by-level |
| **Practical Use** | Simpler code | More stable for large inputs |

---

## Summary:

1. **Problem:** Flip surrounded 'O's to 'X', keep border-connected 'O's
2. **Key Insight:** Mark safe 'O's first (border-connected), then flip rest
3. **Both approaches:** O(m × n) time, O(m × n) space
4. **Difference:** DFS uses recursion, BFS uses queue
5. **Recommendation:** Use BFS for large boards (avoids stack overflow)
