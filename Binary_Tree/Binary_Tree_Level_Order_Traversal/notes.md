# Binary Tree Level Order Traversal

## Problem Statement
Given the `root` of a binary tree, return the level order traversal of its nodes' values. (i.e., from left to right, level by level).

**Example 1:**
```
Input: root = [3,9,20,null,null,15,7]
Output: [[3],[9,20],[15,7]]

        3
       / \
      9   20
         /  \
        15   7
```

**Example 2:**
```
Input: root = [1]
Output: [[1]]
```

**Example 3:**
```
Input: root = []
Output: []
```

**Constraints:**
- The number of nodes in the tree is in the range `[0, 2000]`
- `-1000 <= Node.val <= 1000`

---

## Understanding the Problem

### What are we asked to do?
We have a binary tree and we need to return **all the node values grouped by their level**. Each level becomes its own sub-array inside the result.

Think of it like reading a book — you read left to right, one row at a time:
- Row 0 (root): collect all values → `[3]`
- Row 1: collect all values left to right → `[9, 20]`
- Row 2: collect all values left to right → `[15, 7]`
- Final answer: `[[3], [9, 20], [15, 7]]`

### Key Observations
1. We need to process the tree **level by level** — this is BFS (Breadth-First Search)!
2. At each level, we collect **all node values** into a sub-array
3. We can also solve this with DFS by tracking the depth of each node and putting its value into the correct sub-array
4. The order within each level must be **left to right**

---

## Building Intuition with Example

Let's use Example 1: root = [3,9,20,null,null,15,7]

```
        3           ← Level 0: just the root
       / \
      9   20        ← Level 1: root's children (left first, then right)
         /  \
        15   7      ← Level 2: all nodes at this depth
```

**Step-by-step thinking:**

1. **Level 0:** We start at the root. There's only node `3`.
   - Collect: `[3]`

2. **Level 1:** Who are the children of level 0 nodes? Node `3` has children `9` (left) and `20` (right).
   - Collect left to right: `[9, 20]`

3. **Level 2:** Who are the children of level 1 nodes?
   - Node `9` has no children
   - Node `20` has children `15` (left) and `7` (right)
   - Collect left to right: `[15, 7]`

4. **No more levels** — no nodes at level 2 have any children.

**Result:** `[[3], [9, 20], [15, 7]]` ✓

**Key Insight:** If we use a queue, we can process all nodes at the current level, and while doing so, enqueue their children for the next level. By snapshotting the queue size before processing, we know exactly how many nodes belong to the current level.

For the DFS approach, we pass a `depth` parameter and use it as the index into the result array to place each value in the correct sub-array.

---

## Approach 1: Brute Force (DFS - Recursive)

### Why is this the "brute force"?
The DFS approach is less natural for a level-order problem because:
1. DFS goes **deep** first — it processes nodes in depth order (top-to-bottom), not level order (left-to-right)
2. We need extra logic to track the `depth` and map nodes to the correct level
3. The result sub-arrays are built **out of order** — we might add to level 2 before finishing level 1

### Algorithm
1. Create a result array `result[]` where `result[i]` holds the values at level `i`
2. Perform a DFS traversal, passing the current `depth` (starting at 0)
3. At each node:
   - If `result[depth]` doesn't exist yet, create an empty sub-array for it
   - Push the node's value into `result[depth]`
   - Recurse on the **left** child with `depth + 1` (left first to maintain order!)
   - Recurse on the **right** child with `depth + 1`
4. Return `result`

### Implementation (JavaScript)

```javascript
function levelOrder(root) {
    // Result array: result[i] = array of values at level i
    const result = [];
    
    // DFS helper function
    function dfs(node, depth) {
        // Base case: if node is null, return
        if (node === null) {
            return;
        }
        
        // If this is the first node at this depth, create a new sub-array
        if (depth === result.length) {
            result.push([]);
        }
        
        // Add current node's value to the correct level
        result[depth].push(node.val);
        
        // Recurse on left child first (to maintain left-to-right order)
        dfs(node.left, depth + 1);
        
        // Recurse on right child
        dfs(node.right, depth + 1);
    }
    
    // Start DFS from root at depth 0
    dfs(root, 0);
    
    return result;
}
```

### Line-by-Line Explanation

```javascript
function levelOrder(root) {
```
- Define the main function that takes the root of the binary tree

```javascript
    const result = [];
```
- Create an empty result array
- Each index `i` will hold a sub-array of all node values at level `i`
- e.g., `result[0] = [3]`, `result[1] = [9, 20]`, `result[2] = [15, 7]`

```javascript
    function dfs(node, depth) {
```
- Define a helper function for DFS traversal
- `node` is the current node being visited
- `depth` tracks which level this node belongs to (root = 0)

```javascript
        if (node === null) {
            return;
        }
```
- **Base case:** if we've reached a null node (past a leaf), simply return
- Nothing to process

```javascript
        if (depth === result.length) {
            result.push([]);
        }
```
- If `depth` equals the current length of `result`, this is the **first time** we're visiting this level
- For example, if `result = [[3]]` (length 1) and `depth = 1`, we need to create `result[1]`
- Push an empty array to hold the values for this new level

```javascript
        result[depth].push(node.val);
```
- Add the current node's value to the sub-array for its level
- e.g., at depth 1, node 9: `result[1].push(9)` → `result[1] = [9]`
- Later, node 20: `result[1].push(20)` → `result[1] = [9, 20]`

```javascript
        dfs(node.left, depth + 1);
```
- Recurse into the left child, going one level deeper
- **Important:** We go left first to ensure left-to-right ordering within each level

```javascript
        dfs(node.right, depth + 1);
```
- Then recurse into the right child at the same deeper level

```javascript
    dfs(root, 0);
```
- Start the DFS traversal from the root at depth 0

```javascript
    return result;
```
- Return the fully populated result array

### Dry Run - Example 1: root = [3,9,20,null,null,15,7]

```
        3           ← Level 0
       / \
      9   20        ← Level 1
         /  \
        15   7      ← Level 2
```

**Initial State:**
- result = []

---

**Call 1:** dfs(node=3, depth=0)
- node=3 is not null ✓
- depth (0) === result.length (0) → new level! result.push([]) → result = [[]]
- result[0].push(3) → result = [[3]]
- Recurse left: dfs(node=9, depth=1)

**Call 2:** dfs(node=9, depth=1)
- node=9 is not null ✓
- depth (1) === result.length (1) → new level! result.push([]) → result = [[3], []]
- result[1].push(9) → result = [[3], [9]]
- Recurse left: dfs(node=null, depth=2)

**Call 3:** dfs(node=null, depth=2)
- node is null → return
- Back to Call 2

**Call 2 (continued):** Recurse right: dfs(node=null, depth=2)

**Call 4:** dfs(node=null, depth=2)
- node is null → return
- Back to Call 2 → Call 2 finishes → Back to Call 1

**Call 1 (continued):** Recurse right: dfs(node=20, depth=1)

**Call 5:** dfs(node=20, depth=1)
- node=20 is not null ✓
- depth (1) !== result.length (2) → level already exists, skip
- result[1].push(20) → result = [[3], [9, 20]]
- Recurse left: dfs(node=15, depth=2)

**Call 6:** dfs(node=15, depth=2)
- node=15 is not null ✓
- depth (2) === result.length (2) → new level! result.push([]) → result = [[3], [9, 20], []]
- result[2].push(15) → result = [[3], [9, 20], [15]]
- Recurse left: dfs(null, 3) → return
- Recurse right: dfs(null, 3) → return
- Back to Call 5

**Call 5 (continued):** Recurse right: dfs(node=7, depth=2)

**Call 7:** dfs(node=7, depth=2)
- node=7 is not null ✓
- depth (2) !== result.length (3) → level exists, skip
- result[2].push(7) → result = [[3], [9, 20], [15, 7]]
- Recurse left: dfs(null, 3) → return
- Recurse right: dfs(null, 3) → return
- Back to Call 5 → Back to Call 1 → DFS complete!

---

**Final Result: [[3], [9, 20], [15, 7]]** ✓

### Dry Run - Example 2: root = [1]

```
    1       ← Level 0
```

**Initial State:**
- result = []

---

**Call 1:** dfs(node=1, depth=0)
- node=1 is not null ✓
- depth (0) === result.length (0) → new level! result = [[]]
- result[0].push(1) → result = [[1]]
- Recurse left: dfs(null, 1) → return
- Recurse right: dfs(null, 1) → return
- DFS complete!

---

**Final Result: [[1]]** ✓

### Dry Run - Example 3: root = []

**Call:** dfs(node=null, depth=0)
- node is null → return immediately
- result stays as []

**Final Result: []** ✓

### Time Complexity: O(n)
**Where n = total number of nodes in the tree**

**How did we arrive at this?**
1. The DFS visits every node in the tree exactly once
2. At each node, we do O(1) work: one push to the result sub-array
3. Creating new sub-arrays happens at most `h` times (once per level) — still O(1) per level
4. Total work = n × O(1) = **O(n)**

### Space Complexity: O(n)
**Where n = total number of nodes in the tree**

**How did we arrive at this?**
1. **Recursion stack:** In the worst case (skewed tree like a linked list), the recursion goes n levels deep → O(n)
   - For a balanced tree, height = log(n), so stack space = O(log n)
2. **Result array:** Stores all n node values across all levels → O(n)
3. Total: O(n) for the result + O(h) for the recursion stack = **O(n)**

**Note:** The result array is required by the problem, so the O(n) for storing all values is unavoidable. The "extra" space beyond the result is just the recursion stack: O(h).

---

## Approach 2: Optimized Solution (BFS - Level Order Traversal)

### Why is this optimized?
BFS is the **natural and ideal** approach for level-order traversal:
1. It processes nodes **exactly in level order** — no need to track depth or map to sub-arrays
2. It uses an **iterative approach** (no recursion) → no risk of stack overflow
3. The result is built **in order** — level 0, then level 1, then level 2...
4. The code directly mirrors the problem's description: "traverse level by level"

### Algorithm
1. If root is null, return an empty array
2. Initialize a queue with the root node, and an empty result array
3. While the queue is not empty:
   - Snapshot the queue size → this is the number of nodes at the current level
   - Create an empty sub-array for this level's values
   - Process exactly that many nodes:
     - Dequeue a node, add its value to the current level's sub-array
     - Enqueue its left child (if exists)
     - Enqueue its right child (if exists)
   - Push the completed level sub-array to the result
4. Return the result

### Implementation (JavaScript)

```javascript
function levelOrder(root) {
    // Edge case: empty tree
    if (root === null) return [];
    
    // Result array to store each level's values
    const result = [];
    
    // Initialize queue with root node
    const queue = [root];
    
    // Process level by level
    while (queue.length > 0) {
        // Snapshot: how many nodes are at this level
        const levelSize = queue.length;
        
        // Array to collect values at this level
        const currentLevel = [];
        
        // Process all nodes at current level
        for (let i = 0; i < levelSize; i++) {
            // Dequeue the front node
            const node = queue.shift();
            
            // Add its value to current level's array
            currentLevel.push(node.val);
            
            // Enqueue left child if it exists
            if (node.left !== null) {
                queue.push(node.left);
            }
            
            // Enqueue right child if it exists
            if (node.right !== null) {
                queue.push(node.right);
            }
        }
        
        // Add this level's values to result
        result.push(currentLevel);
    }
    
    return result;
}
```

### Line-by-Line Explanation

```javascript
function levelOrder(root) {
```
- Define the main function that takes the root of the binary tree

```javascript
    if (root === null) return [];
```
- Edge case: if the tree is empty, return an empty array (no levels to traverse)

```javascript
    const result = [];
```
- Create an empty array to store the final result
- Each element will be a sub-array of values for one level

```javascript
    const queue = [root];
```
- Initialize a queue with just the root node
- The queue always holds nodes that are **waiting to be processed**

```javascript
    while (queue.length > 0) {
```
- Keep processing as long as there are nodes in the queue
- Each iteration of this while loop processes **one entire level**

```javascript
        const levelSize = queue.length;
```
- **Crucial step:** snapshot the queue length before we start processing
- This tells us exactly how many nodes belong to the current level
- As we process and add children, the queue grows — but `levelSize` stays fixed

```javascript
        const currentLevel = [];
```
- Create an empty array to collect all node values at this level

```javascript
        for (let i = 0; i < levelSize; i++) {
```
- Loop exactly `levelSize` times — once for each node at the current level
- This ensures we only process current-level nodes, not the children we're adding

```javascript
            const node = queue.shift();
```
- Dequeue the first element (remove from front of queue)
- This is the next node at the current level

```javascript
            currentLevel.push(node.val);
```
- Add this node's value to the current level's collection

```javascript
            if (node.left !== null) {
                queue.push(node.left);
            }
```
- If this node has a left child, enqueue it for the **next** level

```javascript
            if (node.right !== null) {
                queue.push(node.right);
            }
```
- If this node has a right child, enqueue it for the **next** level

```javascript
        result.push(currentLevel);
```
- After processing all nodes at this level, add the completed sub-array to the result

```javascript
    return result;
```
- Return the result array containing all levels

### Dry Run - Example 1: root = [3,9,20,null,null,15,7]

```
        3           ← Level 0
       / \
      9   20        ← Level 1
         /  \
        15   7      ← Level 2
```

**Initial State:**
- queue = [3]
- result = []

---

**Level 0 (while iteration 1):**
- levelSize = queue.length = 1
- currentLevel = []

  **i = 0:**
  - node = queue.shift() → node = 3, queue = []
  - currentLevel.push(3) → currentLevel = [3]
  - node.left = 9 (not null) → queue.push(9) → queue = [9]
  - node.right = 20 (not null) → queue.push(20) → queue = [9, 20]

- result.push([3]) → result = [[3]]

---

**Level 1 (while iteration 2):**
- levelSize = queue.length = 2
- currentLevel = []

  **i = 0:**
  - node = queue.shift() → node = 9, queue = [20]
  - currentLevel.push(9) → currentLevel = [9]
  - node.left = null → skip
  - node.right = null → skip

  **i = 1:**
  - node = queue.shift() → node = 20, queue = []
  - currentLevel.push(20) → currentLevel = [9, 20]
  - node.left = 15 (not null) → queue.push(15) → queue = [15]
  - node.right = 7 (not null) → queue.push(7) → queue = [15, 7]

- result.push([9, 20]) → result = [[3], [9, 20]]

---

**Level 2 (while iteration 3):**
- levelSize = queue.length = 2
- currentLevel = []

  **i = 0:**
  - node = queue.shift() → node = 15, queue = [7]
  - currentLevel.push(15) → currentLevel = [15]
  - node.left = null → skip
  - node.right = null → skip

  **i = 1:**
  - node = queue.shift() → node = 7, queue = []
  - currentLevel.push(7) → currentLevel = [15, 7]
  - node.left = null → skip
  - node.right = null → skip

- result.push([15, 7]) → result = [[3], [9, 20], [15, 7]]

---

**While loop check:** queue.length = 0 → exit loop

**Final Result: [[3], [9, 20], [15, 7]]** ✓

### Dry Run - Example 2: root = [1]

```
    1       ← Level 0
```

**Initial State:**
- queue = [1]
- result = []

---

**Level 0 (while iteration 1):**
- levelSize = 1
- currentLevel = []

  **i = 0:**
  - node = 1, queue = []
  - currentLevel.push(1) → currentLevel = [1]
  - node.left = null → skip
  - node.right = null → skip

- result.push([1]) → result = [[1]]

---

**While loop check:** queue.length = 0 → exit loop

**Final Result: [[1]]** ✓

### Dry Run - Example 3: root = []

- root is null → return [] immediately

**Final Result: []** ✓

### Time Complexity: O(n)
**Where n = total number of nodes in the tree**

**How did we arrive at this?**
1. Every node is enqueued exactly once → n `push()` operations
2. Every node is dequeued exactly once → n `shift()` operations
3. For each node, we do O(1) work: push value, check children
4. Total work = n × O(1) = **O(n)**

**Note:** `queue.shift()` is technically O(k) where k = queue length. For a truly O(n) overall solution, use index tracking or a proper deque. For LeetCode, this is accepted.

### Space Complexity: O(n)
**Where n = total number of nodes in the tree**

**How did we arrive at this?**
1. **Queue:** At most holds all nodes at the widest level. For a complete binary tree, the last level has ~n/2 nodes → O(n)
2. **Result array:** Stores all n node values across all sub-arrays → O(n)
3. **currentLevel array:** At most holds the widest level's values → O(n/2) = O(n)
4. Total: **O(n)**

**Note:** If we consider only "extra" space (excluding the required output), the queue uses O(w) where w = maximum width of the tree.

---

## Comparison Table

| Aspect | Brute Force (DFS) | Optimized (BFS) |
|--------|-------------------|-----------------|
| **Strategy** | Depth-first traversal | Breadth-first (level-order) traversal |
| **Approach** | Recursive | Iterative (using queue) |
| **How levels are built** | Depth parameter indexes into result array | Queue snapshot groups nodes by level |
| **Order of building** | Out of order (dives deep first) | In order (level 0, then 1, then 2...) |
| **Time Complexity** | O(n) | O(n) |
| **Space Complexity** | O(n) — result + recursion stack | O(n) — result + queue |
| **Stack Overflow Risk** | Yes, for very deep trees | No (iterative) |
| **Intuitiveness** | Less natural for level-order | Perfect fit — processes level by level |
| **Left-to-right order** | Maintained by going left child first | Naturally maintained by queue FIFO |
| **When to Use** | When you're more comfortable with recursion | Preferred — matches the problem perfectly |

---

## Summary

- **Core Concept:** Group binary tree node values by their level, left to right
- **BFS is the ideal approach** — it naturally processes nodes level by level
- **DFS works too** by passing a depth parameter and using it as an index
- **Key BFS trick:** Snapshot `queue.length` before the inner loop to separate levels
- **Time:** O(n) for both — every node is visited once
- **Space:** O(n) for both — result stores all values, DFS uses recursion stack, BFS uses queue
- **Recommended approach:** BFS — it directly mirrors what "level order traversal" means
