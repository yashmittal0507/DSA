# Flood Fill

## Problem Statement
You are given an image represented by an `m x n` grid of integers `image`, where `image[i][j]` represents the pixel value of the image. You are also given three integers `sr`, `sc`, and `color`.

Perform a flood fill on the image starting from the pixel `image[sr][sc]`.

To perform a flood fill:
1. Begin with the starting pixel and change its color to `color`.
2. Perform the same process for each pixel that is directly adjacent (pixels that share a side with the original pixel, and have the same color as the original pixel).
3. Keep repeating this process by checking neighboring pixels of the updated pixels and modifying their color if they match the original color.
4. The process stops when there are no more adjacent pixels of the original color to update.

Return the modified image after performing the flood fill.

**Example 1:**
```
Input: image = [[1,1,1],[1,1,0],[1,0,1]], sr = 1, sc = 1, color = 2
Output: [[2,2,2],[2,2,0],[2,0,1]]
```

**Example 2:**
```
Input: image = [[0,0,0],[0,0,0]], sr = 0, sc = 0, color = 0
Output: [[0,0,0],[0,0,0]]
```

---

## Understanding the Problem with Example

Let's understand with Example 1:
```
Initial Image:
[1, 1, 1]
[1, 1, 0]
[1, 0, 1]

Starting position: (1, 1) - which has value 1
New color: 2
```

**Step-by-step visualization:**

1. Start at position (1,1) with value 1. We need to change all connected 1's to 2.
2. From (1,1), we can go in 4 directions: up, down, left, right
3. Check each neighbor:
   - Up: (0,1) has value 1 ✓ (same as original)
   - Down: (2,1) has value 0 ✗ (different)
   - Left: (1,0) has value 1 ✓ (same as original)
   - Right: (1,2) has value 0 ✗ (different)

4. We color (1,1) to 2, then recursively process (0,1) and (1,0)
5. From (0,1), we check neighbors and find (0,0) and (0,2) also have value 1
6. Continue until all connected 1's are changed to 2

**Final Image:**
```
[2, 2, 2]
[2, 2, 0]
[2, 0, 1]
```

Notice: The 1 at position (2,0) and (2,2) are NOT changed because they are not connected to the starting pixel through a path of 1's.

---

## Building Intuition

### Key Observations:
1. **Graph Traversal Problem**: Each pixel is a node, and edges exist between adjacent pixels with the same color.
2. **Connected Component**: We need to find and color all pixels in the same connected component as the starting pixel.
3. **4-directional movement**: We can only move up, down, left, right (not diagonally).
4. **Edge Case**: If the starting pixel already has the target color, no change is needed.

### Why this approach?
- We start from a source pixel and need to visit all reachable pixels with the same color
- This is similar to traversing a graph from a starting node
- We can use either DFS (Depth-First Search) or BFS (Breadth-First Search)

---

## Approach 1: Recursive DFS (Top-Down)

### Algorithm:
1. Store the original color of the starting pixel
2. If original color == new color, return (no work needed)
3. Call DFS from the starting position
4. In DFS:
   - Check if current position is valid and has the original color
   - Change the color to new color
   - Recursively call DFS for all 4 adjacent cells

### Brute Force Solution (Recursive DFS without visited tracking)

**Why is this brute force?**
- We don't track visited cells explicitly
- We rely on color change to prevent revisiting
- This works but can be inefficient if we need to preserve original image

```javascript
/**
 * @param {number[][]} image
 * @param {number} sr
 * @param {number} sc
 * @param {number} color
 * @return {number[][]}
 */
var floodFill = function(image, sr, sc, color) {
    // Get the original color at starting position
    const originalColor = image[sr][sc];
    
    // Edge case: if the starting pixel already has the target color, return as is
    // WHY? Two reasons:
    // 1. If originalColor === color, there's nothing to change — all connected
    //    pixels with originalColor already have the target color.
    // 2. Our DFS uses color change as a "visited" marker. After changing a cell,
    //    it no longer matches originalColor, so we won't revisit it.
    //    But if originalColor === color, the "change" is a no-op — the cell
    //    still matches originalColor, so we'd revisit it forever → INFINITE RECURSION.
    if (originalColor === color) {
        return image;
    }
    
    // Helper function to perform DFS
    function dfs(row, col) {
        // Base case 1: Check if row is out of bounds
        if (row < 0 || row >= image.length) {
            return;
        }
        
        // Base case 2: Check if column is out of bounds
        if (col < 0 || col >= image[0].length) {
            return;
        }
        
        // Base case 3: Check if current cell doesn't have the original color
        // This means either it's already colored or it's a different color
        if (image[row][col] !== originalColor) {
            return;
        }
        
        // Change the color of current cell
        image[row][col] = color;
        
        // Recursively call DFS for all 4 adjacent cells
        // Up: row - 1, same column
        dfs(row - 1, col);
        
        // Down: row + 1, same column
        dfs(row + 1, col);
        
        // Left: same row, col - 1
        dfs(row, col - 1);
        
        // Right: same row, col + 1
        dfs(row, col + 1);
    }
    
    // Start DFS from the given starting position
    dfs(sr, sc);
    
    // Return the modified image
    return image;
};
```

### Time Complexity: O(m × n)
**Explanation:**
- m = number of rows, n = number of columns
- In the worst case, we visit every cell in the image once
- For each cell, we do constant work (checking bounds, changing color)
- Even though we make 4 recursive calls, each cell is visited only once because we change its color
- Total cells = m × n, so time complexity = O(m × n)

### Space Complexity: O(m × n)
**Explanation:**
- The space is used by the recursion call stack
- In the worst case (when all pixels have the same color), the recursion depth can be m × n
- This happens when we traverse all cells in the image
- Example: If the entire image is filled with the same color, we'll have m × n recursive calls on the stack
- Therefore, space complexity = O(m × n)

---

### Dry Run - Brute Force (Recursive DFS)

**Input:** `image = [[1,1,1],[1,1,0],[1,0,1]], sr = 1, sc = 1, color = 2`

**Initial State:**
```
Image:
[1, 1, 1]
[1, 1, 0]
[1, 0, 1]

originalColor = 1
newColor = 2
Starting position: (1, 1)
```

**Execution Trace:**

**Call 1: dfs(1, 1)**
- Check bounds: 1 >= 0, 1 < 3, 1 >= 0, 1 < 3 ✓
- Check color: image[1][1] = 1 === originalColor ✓
- Change color: image[1][1] = 2
- Image state: `[[1,1,1],[1,2,0],[1,0,1]]`
- Make 4 recursive calls:
  - dfs(0, 1) - Up
  - dfs(2, 1) - Down
  - dfs(1, 0) - Left
  - dfs(1, 2) - Right

**Call 2: dfs(0, 1)** [from Call 1 - Up]
- Check bounds: 0 >= 0, 0 < 3, 1 >= 0, 1 < 3 ✓
- Check color: image[0][1] = 1 === originalColor ✓
- Change color: image[0][1] = 2
- Image state: `[[1,2,1],[1,2,0],[1,0,1]]`
- Make 4 recursive calls:
  - dfs(-1, 1) - Up
  - dfs(1, 1) - Down
  - dfs(0, 0) - Left
  - dfs(0, 2) - Right

**Call 3: dfs(-1, 1)** [from Call 2 - Up]
- Check bounds: -1 < 0 ✗
- Return (out of bounds)

**Call 4: dfs(1, 1)** [from Call 2 - Down]
- Check bounds: 1 >= 0, 1 < 3, 1 >= 0, 1 < 3 ✓
- Check color: image[1][1] = 2 !== originalColor (1) ✗
- Return (already colored)

**Call 5: dfs(0, 0)** [from Call 2 - Left]
- Check bounds: 0 >= 0, 0 < 3, 0 >= 0, 0 < 3 ✓
- Check color: image[0][0] = 1 === originalColor ✓
- Change color: image[0][0] = 2
- Image state: `[[2,2,1],[1,2,0],[1,0,1]]`
- Make 4 recursive calls:
  - dfs(-1, 0) - Up
  - dfs(1, 0) - Down
  - dfs(0, -1) - Left
  - dfs(0, 1) - Right

**Call 6: dfs(-1, 0)** [from Call 5 - Up]
- Check bounds: -1 < 0 ✗
- Return (out of bounds)

**Call 7: dfs(1, 0)** [from Call 5 - Down]
- Check bounds: 1 >= 0, 1 < 3, 0 >= 0, 0 < 3 ✓
- Check color: image[1][0] = 1 === originalColor ✓
- Change color: image[1][0] = 2
- Image state: `[[2,2,1],[2,2,0],[1,0,1]]`
- Make 4 recursive calls:
  - dfs(0, 0) - Up
  - dfs(2, 0) - Down
  - dfs(1, -1) - Left
  - dfs(1, 1) - Right

**Call 8: dfs(0, 0)** [from Call 7 - Up]
- Check bounds: 0 >= 0, 0 < 3, 0 >= 0, 0 < 3 ✓
- Check color: image[0][0] = 2 !== originalColor (1) ✗
- Return (already colored)

**Call 9: dfs(2, 0)** [from Call 7 - Down]
- Check bounds: 2 >= 0, 2 < 3, 0 >= 0, 0 < 3 ✓
- Check color: image[2][0] = 1 === originalColor ✓
- But wait! This cell is NOT connected through the starting pixel
- However, it gets colored because we're checking from (1,0)
- Actually, let me reconsider...
- From (1,0), we go down to (2,0)
- But (2,0) is NOT connected to (1,1) through same-colored pixels
- Let me trace again more carefully...

**Actually, let me retrace from Call 7:**

**Call 7: dfs(1, 0)** [from Call 5 - Down]
- Position (1,0) is adjacent to (0,0) which we came from
- (1,0) has value 1, which equals originalColor
- Change color: image[1][0] = 2
- Image state: `[[2,2,1],[2,2,0],[1,0,1]]`
- Make 4 recursive calls:
  - dfs(0, 0) - Up → already colored (2)
  - dfs(2, 0) - Down → has value 1, but NOT connected to starting point through (1,0)
  
Wait, I need to reconsider. Let me check the connectivity:
- (1,1) connects to (1,0) - both have value 1 ✓
- (1,0) connects to (0,0) - both have value 1 ✓
- (1,0) connects to (2,0)? - (1,0) has 1, (2,0) has 1 ✓

Actually (2,0) IS connected! Let me visualize:
```
[1, 1, 1]    Starting at (1,1)
[1, 1, 0]    (1,1) → (1,0) → (2,0) is a valid path
[1, 0, 1]
```

So (2,0) SHOULD be colored. Let me continue:

**Call 9: dfs(2, 0)** [from Call 7 - Down]
- Check bounds: 2 >= 0, 2 < 3, 0 >= 0, 0 < 3 ✓
- Check color: image[2][0] = 1 === originalColor ✓
- Change color: image[2][0] = 2
- Image state: `[[2,2,1],[2,2,0],[2,0,1]]`
- Make 4 recursive calls:
  - dfs(1, 0) - Up → already colored (2)
  - dfs(3, 0) - Down → out of bounds
  - dfs(2, -1) - Left → out of bounds
  - dfs(2, 1) - Right → has value 0, not equal to originalColor

All these calls return without doing anything.

**Call 10: dfs(1, -1)** [from Call 7 - Left]
- Check bounds: 1 < 0 ✗
- Return (out of bounds)

**Call 11: dfs(1, 1)** [from Call 7 - Right]
- Check bounds: 1 >= 0, 1 < 3, 1 >= 0, 1 < 3 ✓
- Check color: image[1][1] = 2 !== originalColor (1) ✗
- Return (already colored)

Back to **Call 5**, continue with:

**Call 12: dfs(0, -1)** [from Call 5 - Left]
- Check bounds: -1 < 0 ✗
- Return (out of bounds)

**Call 13: dfs(0, 1)** [from Call 5 - Right]
- Check bounds: 0 >= 0, 0 < 3, 1 >= 0, 1 < 3 ✓
- Check color: image[0][1] = 2 !== originalColor (1) ✗
- Return (already colored)

Back to **Call 2**, continue with:

**Call 14: dfs(0, 2)** [from Call 2 - Right]
- Check bounds: 0 >= 0, 0 < 3, 2 >= 0, 2 < 3 ✓
- Check color: image[0][2] = 1 === originalColor ✓
- Change color: image[0][2] = 2
- Image state: `[[2,2,2],[2,2,0],[2,0,1]]`
- Make 4 recursive calls:
  - dfs(-1, 2) - Up → out of bounds
  - dfs(1, 2) - Down → has value 0, not equal to originalColor
  - dfs(0, 1) - Left → already colored (2)
  - dfs(0, 3) - Right → out of bounds

All return without changes.

Back to **Call 1**, continue with:

**Call 15: dfs(2, 1)** [from Call 1 - Down]
- Check bounds: 2 >= 0, 2 < 3, 1 >= 0, 1 < 3 ✓
- Check color: image[2][1] = 0 !== originalColor (1) ✗
- Return (different color)

**Call 16: dfs(1, 0)** [from Call 1 - Left]
- Check bounds: 1 >= 0, 1 < 3, 0 >= 0, 0 < 3 ✓
- Check color: image[1][0] = 2 !== originalColor (1) ✗
- Return (already colored)

**Call 17: dfs(1, 2)** [from Call 1 - Right]
- Check bounds: 1 >= 0, 1 < 3, 2 >= 0, 2 < 3 ✓
- Check color: image[1][2] = 0 !== originalColor (1) ✗
- Return (different color)

**Final Image:**
```
[2, 2, 2]
[2, 2, 0]
[2, 0, 1]
```

**Output:** `[[2,2,2],[2,2,0],[2,0,1]]` ✓

---

## Optimized Solution (Recursive DFS - Same as Brute Force)

**Note:** For this problem, the brute force recursive DFS IS the optimized solution. The key optimization is already present:
- We change the color immediately, which prevents revisiting
- We check if originalColor === newColor to avoid infinite recursion
- Time complexity is already optimal O(m × n)

The code is exactly the same as the brute force solution above.

---

## Approach 2: Iterative BFS (Breadth-First Search)

### Algorithm:
1. Store the original color of the starting pixel
2. If original color == new color, return (no work needed)
3. Create a queue and add the starting position
4. While queue is not empty:
   - Dequeue a position
   - If it's valid and has original color, change it to new color
   - Add all 4 adjacent positions to the queue

### Iterative BFS Solution

```javascript
/**
 * @param {number[][]} image
 * @param {number} sr
 * @param {number} sc
 * @param {number} color
 * @return {number[][]}
 */
var floodFillBFS = function(image, sr, sc, color) {
    // Get the original color at starting position
    const originalColor = image[sr][sc];
    
    // Edge case: if the starting pixel already has the target color, return as is
    if (originalColor === color) {
        return image;
    }
    
    // Get dimensions of the image
    const rows = image.length;
    const cols = image[0].length;
    
    // Create a queue for BFS and add starting position
    // Queue stores [row, col] pairs
    const queue = [[sr, sc]];
    
    // Change the starting pixel's color
    image[sr][sc] = color;
    
    // Direction vectors for 4 adjacent cells: up, down, left, right
    const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    
    // Process queue until empty
    while (queue.length > 0) {
        // Dequeue the front element
        const [row, col] = queue.shift();
        
        // Check all 4 adjacent cells
        for (const [dr, dc] of directions) {
            // Calculate new position
            const newRow = row + dr;
            const newCol = col + dc;
            
            // Check if new position is within bounds
            if (newRow >= 0 && newRow < rows && newCol >= 0 && newCol < cols) {
                // Check if the cell has the original color
                if (image[newRow][newCol] === originalColor) {
                    // Change the color
                    image[newRow][newCol] = color;
                    
                    // Add this position to queue for further processing
                    queue.push([newRow, newCol]);
                }
            }
        }
    }
    
    // Return the modified image
    return image;
};
```

### Time Complexity: O(m × n)
**Explanation:**
- m = number of rows, n = number of columns
- Each cell is added to the queue at most once
- For each cell, we check 4 directions (constant time)
- Total cells = m × n, so time complexity = O(m × n)

### Space Complexity: O(m × n)
**Explanation:**
- The queue can hold at most m × n elements in the worst case
- This happens when all pixels have the same color
- We don't use any other data structure that grows with input
- Therefore, space complexity = O(m × n)

---

### Dry Run - Iterative BFS

**Input:** `image = [[1,1,1],[1,1,0],[1,0,1]], sr = 1, sc = 1, color = 2`

**Initial State:**
```
Image:
[1, 1, 1]
[1, 1, 0]
[1, 0, 1]

originalColor = 1
newColor = 2
Starting position: (1, 1)
Queue: []
```

**Step 1: Initialize**
- Change image[1][1] = 2
- Add (1, 1) to queue
- Image: `[[1,1,1],[1,2,0],[1,0,1]]`
- Queue: `[(1, 1)]`

**Step 2: Process (1, 1)**
- Dequeue (1, 1)
- Queue: `[]`
- Check 4 directions:
  
  **Direction 1: Up (-1, 0)**
  - New position: (0, 1)
  - In bounds: ✓
  - image[0][1] = 1 === originalColor ✓
  - Change image[0][1] = 2
  - Add (0, 1) to queue
  - Image: `[[1,2,1],[1,2,0],[1,0,1]]`
  - Queue: `[(0, 1)]`
  
  **Direction 2: Down (1, 0)**
  - New position: (2, 1)
  - In bounds: ✓
  - image[2][1] = 0 !== originalColor ✗
  - Skip
  
  **Direction 3: Left (0, -1)**
  - New position: (1, 0)
  - In bounds: ✓
  - image[1][0] = 1 === originalColor ✓
  - Change image[1][0] = 2
  - Add (1, 0) to queue
  - Image: `[[1,2,1],[2,2,0],[1,0,1]]`
  - Queue: `[(0, 1), (1, 0)]`
  
  **Direction 4: Right (0, 1)**
  - New position: (1, 2)
  - In bounds: ✓
  - image[1][2] = 0 !== originalColor ✗
  - Skip

**Step 3: Process (0, 1)**
- Dequeue (0, 1)
- Queue: `[(1, 0)]`
- Check 4 directions:
  
  **Direction 1: Up (-1, 0)**
  - New position: (-1, 1)
  - Out of bounds ✗
  - Skip
  
  **Direction 2: Down (1, 0)**
  - New position: (1, 1)
  - In bounds: ✓
  - image[1][1] = 2 !== originalColor ✗
  - Skip (already colored)
  
  **Direction 3: Left (0, -1)**
  - New position: (0, 0)
  - In bounds: ✓
  - image[0][0] = 1 === originalColor ✓
  - Change image[0][0] = 2
  - Add (0, 0) to queue
  - Image: `[[2,2,1],[2,2,0],[1,0,1]]`
  - Queue: `[(1, 0), (0, 0)]`
  
  **Direction 4: Right (0, 1)**
  - New position: (0, 2)
  - In bounds: ✓
  - image[0][2] = 1 === originalColor ✓
  - Change image[0][2] = 2
  - Add (0, 2) to queue
  - Image: `[[2,2,2],[2,2,0],[1,0,1]]`
  - Queue: `[(1, 0), (0, 0), (0, 2)]`

**Step 4: Process (1, 0)**
- Dequeue (1, 0)
- Queue: `[(0, 0), (0, 2)]`
- Check 4 directions:
  
  **Direction 1: Up (-1, 0)**
  - New position: (0, 0)
  - In bounds: ✓
  - image[0][0] = 2 !== originalColor ✗
  - Skip (already colored)
  
  **Direction 2: Down (1, 0)**
  - New position: (2, 0)
  - In bounds: ✓
  - image[2][0] = 1 === originalColor ✓
  - Change image[2][0] = 2
  - Add (2, 0) to queue
  - Image: `[[2,2,2],[2,2,0],[2,0,1]]`
  - Queue: `[(0, 0), (0, 2), (2, 0)]`
  
  **Direction 3: Left (0, -1)**
  - New position: (1, -1)
  - Out of bounds ✗
  - Skip
  
  **Direction 4: Right (0, 1)**
  - New position: (1, 1)
  - In bounds: ✓
  - image[1][1] = 2 !== originalColor ✗
  - Skip (already colored)

**Step 5: Process (0, 0)**
- Dequeue (0, 0)
- Queue: `[(0, 2), (2, 0)]`
- Check 4 directions:
  
  **Direction 1: Up (-1, 0)**
  - New position: (-1, 0)
  - Out of bounds ✗
  - Skip
  
  **Direction 2: Down (1, 0)**
  - New position: (1, 0)
  - In bounds: ✓
  - image[1][0] = 2 !== originalColor ✗
  - Skip (already colored)
  
  **Direction 3: Left (0, -1)**
  - New position: (0, -1)
  - Out of bounds ✗
  - Skip
  
  **Direction 4: Right (0, 1)**
  - New position: (0, 1)
  - In bounds: ✓
  - image[0][1] = 2 !== originalColor ✗
  - Skip (already colored)

**Step 6: Process (0, 2)**
- Dequeue (0, 2)
- Queue: `[(2, 0)]`
- Check 4 directions:
  
  **Direction 1: Up (-1, 0)**
  - New position: (-1, 2)
  - Out of bounds ✗
  - Skip
  
  **Direction 2: Down (1, 0)**
  - New position: (1, 2)
  - In bounds: ✓
  - image[1][2] = 0 !== originalColor ✗
  - Skip
  
  **Direction 3: Left (0, -1)**
  - New position: (0, 1)
  - In bounds: ✓
  - image[0][1] = 2 !== originalColor ✗
  - Skip (already colored)
  
  **Direction 4: Right (0, 1)**
  - New position: (0, 3)
  - Out of bounds ✗
  - Skip

**Step 7: Process (2, 0)**
- Dequeue (2, 0)
- Queue: `[]`
- Check 4 directions:
  
  **Direction 1: Up (-1, 0)**
  - New position: (1, 0)
  - In bounds: ✓
  - image[1][0] = 2 !== originalColor ✗
  - Skip (already colored)
  
  **Direction 2: Down (1, 0)**
  - New position: (3, 0)
  - Out of bounds ✗
  - Skip
  
  **Direction 3: Left (0, -1)**
  - New position: (2, -1)
  - Out of bounds ✗
  - Skip
  
  **Direction 4: Right (0, 1)**
  - New position: (2, 1)
  - In bounds: ✓
  - image[2][1] = 0 !== originalColor ✗
  - Skip

**Step 8: Queue is empty**
- Exit while loop

**Final Image:**
```
[2, 2, 2]
[2, 2, 0]
[2, 0, 1]
```

**Output:** `[[2,2,2],[2,2,0],[2,0,1]]` ✓

---

## Approach 3: Iterative DFS (Using Stack)

### Algorithm:
Similar to BFS but uses a stack (LIFO) instead of queue (FIFO)

### Iterative DFS Solution

```javascript
/**
 * @param {number[][]} image
 * @param {number} sr
 * @param {number} sc
 * @param {number} color
 * @return {number[][]}
 */
var floodFillIterativeDFS = function(image, sr, sc, color) {
    // Get the original color at starting position
    const originalColor = image[sr][sc];
    
    // Edge case: if the starting pixel already has the target color, return as is
    if (originalColor === color) {
        return image;
    }
    
    // Get dimensions of the image
    const rows = image.length;
    const cols = image[0].length;
    
    // Create a stack for DFS and add starting position
    // Stack stores [row, col] pairs
    const stack = [[sr, sc]];
    
    // Change the starting pixel's color
    image[sr][sc] = color;
    
    // Direction vectors for 4 adjacent cells: up, down, left, right
    const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    
    // Process stack until empty
    while (stack.length > 0) {
        // Pop the top element (LIFO - Last In First Out)
        const [row, col] = stack.pop();
        
        // Check all 4 adjacent cells
        for (const [dr, dc] of directions) {
            // Calculate new position
            const newRow = row + dr;
            const newCol = col + dc;
            
            // Check if new position is within bounds
            if (newRow >= 0 && newRow < rows && newCol >= 0 && newCol < cols) {
                // Check if the cell has the original color
                if (image[newRow][newCol] === originalColor) {
                    // Change the color
                    image[newRow][newCol] = color;
                    
                    // Add this position to stack for further processing
                    stack.push([newRow, newCol]);
                }
            }
        }
    }
    
    // Return the modified image
    return image;
};
```

### Time Complexity: O(m × n)
**Explanation:**
- Same as BFS
- Each cell is processed at most once
- For each cell, we check 4 directions (constant time)
- Total time = O(m × n)

### Space Complexity: O(m × n)
**Explanation:**
- The stack can hold at most m × n elements in the worst case
- This happens when all pixels have the same color
- Therefore, space complexity = O(m × n)

---

### Dry Run - Iterative DFS

**Input:** `image = [[1,1,1],[1,1,0],[1,0,1]], sr = 1, sc = 1, color = 2`

**Initial State:**
```
Image:
[1, 1, 1]
[1, 1, 0]
[1, 0, 1]

originalColor = 1
newColor = 2
Starting position: (1, 1)
Stack: []
```

**Step 1: Initialize**
- Change image[1][1] = 2
- Push (1, 1) to stack
- Image: `[[1,1,1],[1,2,0],[1,0,1]]`
- Stack: `[(1, 1)]`

**Step 2: Process (1, 1)**
- Pop (1, 1)
- Stack: `[]`
- Check 4 directions (in order: up, down, left, right):
  
  **Direction 1: Up (-1, 0)**
  - New position: (0, 1)
  - In bounds: ✓
  - image[0][1] = 1 === originalColor ✓
  - Change image[0][1] = 2
  - Push (0, 1) to stack
  - Image: `[[1,2,1],[1,2,0],[1,0,1]]`
  - Stack: `[(0, 1)]`
  
  **Direction 2: Down (1, 0)**
  - New position: (2, 1)
  - In bounds: ✓
  - image[2][1] = 0 !== originalColor ✗
  - Skip
  
  **Direction 3: Left (0, -1)**
  - New position: (1, 0)
  - In bounds: ✓
  - image[1][0] = 1 === originalColor ✓
  - Change image[1][0] = 2
  - Push (1, 0) to stack
  - Image: `[[1,2,1],[2,2,0],[1,0,1]]`
  - Stack: `[(0, 1), (1, 0)]`
  
  **Direction 4: Right (0, 1)**
  - New position: (1, 2)
  - In bounds: ✓
  - image[1][2] = 0 !== originalColor ✗
  - Skip

**Step 3: Process (1, 0)** [Note: Stack is LIFO, so we pop (1,0) not (0,1)]
- Pop (1, 0)
- Stack: `[(0, 1)]`
- Check 4 directions:
  
  **Direction 1: Up (-1, 0)**
  - New position: (0, 0)
  - In bounds: ✓
  - image[0][0] = 1 === originalColor ✓
  - Change image[0][0] = 2
  - Push (0, 0) to stack
  - Image: `[[2,2,1],[2,2,0],[1,0,1]]`
  - Stack: `[(0, 1), (0, 0)]`
  
  **Direction 2: Down (1, 0)**
  - New position: (2, 0)
  - In bounds: ✓
  - image[2][0] = 1 === originalColor ✓
  - Change image[2][0] = 2
  - Push (2, 0) to stack
  - Image: `[[2,2,1],[2,2,0],[2,0,1]]`
  - Stack: `[(0, 1), (0, 0), (2, 0)]`
  
  **Direction 3: Left (0, -1)**
  - New position: (1, -1)
  - Out of bounds ✗
  - Skip
  
  **Direction 4: Right (0, 1)**
  - New position: (1, 1)
  - In bounds: ✓
  - image[1][1] = 2 !== originalColor ✗
  - Skip (already colored)

**Step 4: Process (2, 0)**
- Pop (2, 0)
- Stack: `[(0, 1), (0, 0)]`
- Check 4 directions:
  
  **Direction 1: Up (-1, 0)**
  - New position: (1, 0)
  - In bounds: ✓
  - image[1][0] = 2 !== originalColor ✗
  - Skip (already colored)
  
  **Direction 2: Down (1, 0)**
  - New position: (3, 0)
  - Out of bounds ✗
  - Skip
  
  **Direction 3: Left (0, -1)**
  - New position: (2, -1)
  - Out of bounds ✗
  - Skip
  
  **Direction 4: Right (0, 1)**
  - New position: (2, 1)
  - In bounds: ✓
  - image[2][1] = 0 !== originalColor ✗
  - Skip

**Step 5: Process (0, 0)**
- Pop (0, 0)
- Stack: `[(0, 1)]`
- Check 4 directions:
  
  **Direction 1: Up (-1, 0)**
  - New position: (-1, 0)
  - Out of bounds ✗
  - Skip
  
  **Direction 2: Down (1, 0)**
  - New position: (1, 0)
  - In bounds: ✓
  - image[1][0] = 2 !== originalColor ✗
  - Skip (already colored)
  
  **Direction 3: Left (0, -1)**
  - New position: (0, -1)
  - Out of bounds ✗
  - Skip
  
  **Direction 4: Right (0, 1)**
  - New position: (0, 1)
  - In bounds: ✓
  - image[0][1] = 2 !== originalColor ✗
  - Skip (already colored)

**Step 6: Process (0, 1)**
- Pop (0, 1)
- Stack: `[]`
- Check 4 directions:
  
  **Direction 1: Up (-1, 0)**
  - New position: (-1, 1)
  - Out of bounds ✗
  - Skip
  
  **Direction 2: Down (1, 0)**
  - New position: (1, 1)
  - In bounds: ✓
  - image[1][1] = 2 !== originalColor ✗
  - Skip (already colored)
  
  **Direction 3: Left (0, -1)**
  - New position: (0, 0)
  - In bounds: ✓
  - image[0][0] = 2 !== originalColor ✗
  - Skip (already colored)
  
  **Direction 4: Right (0, 1)**
  - New position: (0, 2)
  - In bounds: ✓
  - image[0][2] = 1 === originalColor ✓
  - Change image[0][2] = 2
  - Push (0, 2) to stack
  - Image: `[[2,2,2],[2,2,0],[2,0,1]]`
  - Stack: `[(0, 2)]`

**Step 7: Process (0, 2)**
- Pop (0, 2)
- Stack: `[]`
- Check 4 directions:
  
  **Direction 1: Up (-1, 0)**
  - New position: (-1, 2)
  - Out of bounds ✗
  - Skip
  
  **Direction 2: Down (1, 0)**
  - New position: (1, 2)
  - In bounds: ✓
  - image[1][2] = 0 !== originalColor ✗
  - Skip
  
  **Direction 3: Left (0, -1)**
  - New position: (0, 1)
  - In bounds: ✓
  - image[0][1] = 2 !== originalColor ✗
  - Skip (already colored)
  
  **Direction 4: Right (0, 1)**
  - New position: (0, 3)
  - Out of bounds ✗
  - Skip

**Step 8: Stack is empty**
- Exit while loop

**Final Image:**
```
[2, 2, 2]
[2, 2, 0]
[2, 0, 1]
```

**Output:** `[[2,2,2],[2,2,0],[2,0,1]]` ✓

---

## Summary

### All three approaches have the SAME complexity:
- **Time Complexity**: O(m × n)
- **Space Complexity**: O(m × n)

### Then what's the difference?

The difference is **practical, not algorithmic**.

| Approach | Data Structure | Where Memory Lives | Risk |
|---|---|---|---|
| Recursive DFS | System call stack (implicit) | Stack memory (limited, ~10K frames) | Stack overflow on large inputs |
| Iterative BFS | Queue (explicit) | Heap memory (much larger) | No stack overflow |
| Iterative DFS | Stack (explicit) | Heap memory (much larger) | No stack overflow |

**Example:** For a 1000×1000 image where all pixels have the same color:
- Recursive DFS: Up to 1,000,000 nested function calls → **stack overflow crash**
- Iterative BFS/DFS: Queue/stack with 1,000,000 entries in heap memory → **works fine**

### Which one to use?
- **Recursive DFS**: Best for interviews (clean, simple, easy to write)
- **Iterative BFS/DFS**: Better for production (avoids stack overflow on large inputs)
- For this problem on LeetCode, all three approaches are accepted since input size is small

The problem is essentially a graph traversal where we need to visit all connected nodes (pixels) with the same color and update them.
