# Binary Tree Zigzag Level Order Traversal

## Problem Statement
Given the `root` of a binary tree, return the zigzag level order traversal of its nodes' values. (i.e., from left to right, then right to left for the next level and alternate between).

**Example 1:**
```
Input: root = [3,9,20,null,null,15,7]
Output: [[3],[20,9],[15,7]]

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
- `-100 <= Node.val <= 100`

---

## Understanding the Problem

### What are we asked to do?
We have a binary tree and we need to return **all the node values grouped by their level**, but with a twist — **the direction alternates at each level**:
- Level 0: left to right → `[3]`
- Level 1: **right to left** → `[20, 9]`
- Level 2: left to right → `[15, 7]`
- Level 3: **right to left** → ...and so on

Think of it like reading a book in a "zigzag" or "snake" pattern — you read the first row left to right, the next row right to left, then left to right again, and keep alternating.

### Key Observations
1. This is essentially **level order traversal (BFS)** with an alternating direction
2. At even levels (0, 2, 4...) we read left to right
3. At odd levels (1, 3, 5...) we read **right to left**
4. The tree structure doesn't change — only the **order we collect values** changes
5. We still need to enqueue children left-to-right to maintain the tree's actual structure

---

## Building Intuition with Example

Let's use Example 1: root = [3,9,20,null,null,15,7]

```
        3           ← Level 0 (even): read LEFT → RIGHT: [3]
       / \
      9   20        ← Level 1 (odd):  read RIGHT → LEFT: [20, 9]
         /  \
        15   7      ← Level 2 (even): read LEFT → RIGHT: [15, 7]
```

**Step-by-step thinking:**

1. **Level 0 (even → left to right):** We start at the root. There's only node `3`.
   - Collect left to right: `[3]`

2. **Level 1 (odd → right to left):** Who are the children of level 0 nodes? Node `3` has children `9` (left) and `20` (right).
   - Normally we'd collect `[9, 20]`, but since this is an odd level, we **reverse** it: `[20, 9]`

3. **Level 2 (even → left to right):** Who are the children of level 1 nodes?
   - Node `9` has no children
   - Node `20` has children `15` (left) and `7` (right)
   - Collect left to right: `[15, 7]`

4. **No more levels** — no nodes have children.

**Result:** `[[3], [20, 9], [15, 7]]` ✓

**Key Insight:** We can do a normal level order traversal (BFS), and simply **reverse** the sub-array for odd levels. Alternatively, with DFS, we can **insert values at the front** of the sub-array for odd levels instead of pushing to the end.

---

## Approach 1: Brute Force (DFS - Recursive)

### Why is this the "brute force"?
The DFS approach is less natural for a level-order problem because:
1. DFS goes **deep** first — it processes nodes in depth order, not level order
2. We need extra logic to track the `depth` and map nodes to the correct level
3. For the zigzag twist, we need to decide whether to `push` or `unshift` based on the level parity
4. `unshift` is O(k) where k is the array length, making this approach slightly less efficient

### Algorithm
1. Create a result array `result[]` where `result[i]` holds the values at level `i`
2. Perform a DFS traversal, passing the current `depth` (starting at 0)
3. At each node:
   - If `result[depth]` doesn't exist yet, create an empty sub-array for it
   - If `depth` is **even** → `push` the value to the end (left to right)
   - If `depth` is **odd** → `unshift` the value to the front (right to left)
   - Recurse on the **left** child with `depth + 1`
   - Recurse on the **right** child with `depth + 1`
4. Return `result`

### Implementation (JavaScript)

```javascript
function zigzagLevelOrder(root) {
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

        // Zigzag logic: even levels push to end, odd levels insert at front
        if (depth % 2 === 0) {
            // Even level: left to right → push to end
            result[depth].push(node.val);
        } else {
            // Odd level: right to left → insert at front
            result[depth].unshift(node.val);
        }

        // Recurse on left child first (to maintain tree structure order)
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
function zigzagLevelOrder(root) {
```
- Define the main function that takes the root of the binary tree

```javascript
    const result = [];
```
- Create an empty result array
- Each index `i` will hold a sub-array of all node values at level `i` (in zigzag order)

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
- Push an empty array to hold the values for this new level

```javascript
        if (depth % 2 === 0) {
            result[depth].push(node.val);
        } else {
            result[depth].unshift(node.val);
        }
```
- **This is the zigzag magic!**
- Even levels (0, 2, 4...): `push` adds the value to the **end** → left-to-right order
- Odd levels (1, 3, 5...): `unshift` adds the value to the **front** → right-to-left order
- Since DFS visits left child before right child, `unshift` reverses the order by always placing the latest value at the beginning

```javascript
        dfs(node.left, depth + 1);
```
- Recurse into the left child, going one level deeper
- We always go left first to maintain the tree's structural order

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
- Return the fully populated zigzag result array

### Dry Run - Example 1: root = [3,9,20,null,null,15,7]

```
        3           ← Level 0 (even)
       / \
      9   20        ← Level 1 (odd)
         /  \
        15   7      ← Level 2 (even)
```

**Initial State:**
- result = []

---

**Call 1:** dfs(node=3, depth=0)
- node=3 is not null ✓
- depth (0) === result.length (0) → new level! result.push([]) → result = [[]]
- depth 0 is even → result[0].push(3) → result = [[3]]
- Recurse left: dfs(node=9, depth=1)

**Call 2:** dfs(node=9, depth=1)
- node=9 is not null ✓
- depth (1) === result.length (1) → new level! result.push([]) → result = [[3], []]
- depth 1 is odd → result[1].unshift(9) → result = [[3], [9]]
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
- depth 1 is odd → result[1].unshift(20) → result = [[3], [20, 9]]
  - `unshift` places 20 **before** 9, achieving right-to-left order!
- Recurse left: dfs(node=15, depth=2)

**Call 6:** dfs(node=15, depth=2)
- node=15 is not null ✓
- depth (2) === result.length (2) → new level! result.push([]) → result = [[3], [20, 9], []]
- depth 2 is even → result[2].push(15) → result = [[3], [20, 9], [15]]
- Recurse left: dfs(null, 3) → return
- Recurse right: dfs(null, 3) → return
- Back to Call 5

**Call 5 (continued):** Recurse right: dfs(node=7, depth=2)

**Call 7:** dfs(node=7, depth=2)
- node=7 is not null ✓
- depth (2) !== result.length (3) → level exists, skip
- depth 2 is even → result[2].push(7) → result = [[3], [20, 9], [15, 7]]
- Recurse left: dfs(null, 3) → return
- Recurse right: dfs(null, 3) → return
- Back to Call 5 → Back to Call 1 → DFS complete!

---

**Final Result: [[3], [20, 9], [15, 7]]** ✓

### Dry Run - Example 2: root = [1]

```
    1       ← Level 0 (even)
```

**Initial State:**
- result = []

---

**Call 1:** dfs(node=1, depth=0)
- node=1 is not null ✓
- depth (0) === result.length (0) → new level! result = [[]]
- depth 0 is even → result[0].push(1) → result = [[1]]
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
2. At each node, we do either a `push` (O(1)) or an `unshift` (O(k) where k = current level size)
3. In the worst case, `unshift` on odd levels means for each node on an odd level, we shift all existing elements
4. However, for each level, the total `unshift` work is O(level_size²) — but across all levels, total work is still **O(n)** for balanced trees
5. **Worst case (skewed tree):** Each level has 1 node, so `unshift` is O(1) per node → O(n) total

**Note:** Strictly speaking, `unshift` makes this O(n × w) where w is the max width. For a complete binary tree, this can be O(n log n). But for practical LeetCode purposes, this is accepted as O(n).

### Space Complexity: O(n)
**Where n = total number of nodes in the tree**

**How did we arrive at this?**
1. **Recursion stack:** In the worst case (skewed tree), the recursion goes n levels deep → O(n)
   - For a balanced tree, height = log(n), so stack space = O(log n)
2. **Result array:** Stores all n node values across all levels → O(n)
3. Total: O(n) for the result + O(h) for the recursion stack = **O(n)**

---

## Approach 2: Optimized Solution (BFS - Level Order Traversal with Reverse)

### Why is this optimized?
BFS is the **natural and ideal** approach for level-order traversal:
1. It processes nodes **exactly in level order** — perfect for zigzag
2. It uses an **iterative approach** (no recursion) → no risk of stack overflow
3. Instead of `unshift` (O(k) per call), we collect values normally and **reverse** the entire sub-array once for odd levels — which is O(k) once per level instead of O(k) per node
4. The code directly mirrors the problem: "traverse level by level, alternate direction"

### Algorithm
1. If root is null, return an empty array
2. Initialize a queue with the root node, an empty result array, and a `leftToRight` flag (starts `true`)
3. While the queue is not empty:
   - Snapshot the queue size → number of nodes at the current level
   - Create an empty sub-array for this level's values
   - Process exactly that many nodes:
     - Dequeue a node, add its value to the current level's sub-array
     - Enqueue its left child (if exists)
     - Enqueue its right child (if exists)
   - If `leftToRight` is false, **reverse** the current level sub-array
   - Push the sub-array to the result
   - Toggle `leftToRight` for the next level
4. Return the result

### Implementation (JavaScript)

```javascript
function zigzagLevelOrder(root) {
    // Edge case: empty tree
    if (root === null) return [];

    // Result array to store each level's values
    const result = [];

    // Initialize queue with root node
    const queue = [root];

    // Direction flag: true = left-to-right, false = right-to-left
    let leftToRight = true;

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

        // Zigzag: reverse the level if direction is right-to-left
        if (!leftToRight) {
            currentLevel.reverse();
        }

        // Add this level's values to result
        result.push(currentLevel);

        // Toggle direction for the next level
        leftToRight = !leftToRight;
    }

    return result;
}
```

### Line-by-Line Explanation

```javascript
function zigzagLevelOrder(root) {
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
- Each element will be a sub-array of values for one level (in zigzag order)

```javascript
    const queue = [root];
```
- Initialize a queue with just the root node
- The queue always holds nodes that are **waiting to be processed**

```javascript
    let leftToRight = true;
```
- Direction flag that alternates each level
- `true` = collect values left to right (even levels)
- `false` = collect values right to left (odd levels)
- Starts as `true` because level 0 is left-to-right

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

```javascript
        const currentLevel = [];
```
- Create an empty array to collect all node values at this level

```javascript
        for (let i = 0; i < levelSize; i++) {
```
- Loop exactly `levelSize` times — once for each node at the current level

```javascript
            const node = queue.shift();
```
- Dequeue the first element (remove from front of queue)

```javascript
            currentLevel.push(node.val);
```
- Add this node's value to the current level's collection (always left to right for now)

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
        if (!leftToRight) {
            currentLevel.reverse();
        }
```
- **This is the zigzag magic!**
- If direction is right-to-left (odd level), reverse the collected values
- `reverse()` is O(k) where k is the level size — but it's called once per level, not per node
- This is more efficient than calling `unshift` for each node individually

```javascript
        result.push(currentLevel);
```
- After processing (and possibly reversing), add the sub-array to the result

```javascript
        leftToRight = !leftToRight;
```
- Toggle the direction for the next level
- If it was left-to-right, it becomes right-to-left, and vice versa

```javascript
    return result;
```
- Return the result array containing all levels in zigzag order

### Dry Run - Example 1: root = [3,9,20,null,null,15,7]

```
        3           ← Level 0 (even → left to right)
       / \
      9   20        ← Level 1 (odd → right to left)
         /  \
        15   7      ← Level 2 (even → left to right)
```

**Initial State:**
- queue = [3]
- result = []
- leftToRight = true

---

**Level 0 (while iteration 1):**
- levelSize = queue.length = 1
- currentLevel = []

  **i = 0:**
  - node = queue.shift() → node = 3, queue = []
  - currentLevel.push(3) → currentLevel = [3]
  - node.left = 9 (not null) → queue.push(9) → queue = [9]
  - node.right = 20 (not null) → queue.push(20) → queue = [9, 20]

- leftToRight is true → no reverse needed
- result.push([3]) → result = [[3]]
- leftToRight = !true = false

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

- leftToRight is false → **reverse!** currentLevel = [20, 9]
- result.push([20, 9]) → result = [[3], [20, 9]]
- leftToRight = !false = true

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

- leftToRight is true → no reverse needed
- result.push([15, 7]) → result = [[3], [20, 9], [15, 7]]
- leftToRight = !true = false

---

**While loop check:** queue.length = 0 → exit loop

**Final Result: [[3], [20, 9], [15, 7]]** ✓

### Dry Run - Example 2: root = [1]

```
    1       ← Level 0 (even → left to right)
```

**Initial State:**
- queue = [1]
- result = []
- leftToRight = true

---

**Level 0 (while iteration 1):**
- levelSize = 1
- currentLevel = []

  **i = 0:**
  - node = 1, queue = []
  - currentLevel.push(1) → currentLevel = [1]
  - node.left = null → skip
  - node.right = null → skip

- leftToRight is true → no reverse
- result.push([1]) → result = [[1]]
- leftToRight = false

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
4. The `reverse()` at each level processes each node's value exactly once across all levels → O(n) total
5. Total work = n × O(1) + O(n) for all reverses = **O(n)**

**Note:** `queue.shift()` is technically O(k) where k = queue length. For a truly O(n) solution, use index tracking or a proper deque. For LeetCode, this is accepted.

### Space Complexity: O(n)
**Where n = total number of nodes in the tree**

**How did we arrive at this?**
1. **Queue:** At most holds all nodes at the widest level. For a complete binary tree, the last level has ~n/2 nodes → O(n)
2. **Result array:** Stores all n node values across all sub-arrays → O(n)
3. **currentLevel array:** At most holds the widest level's values → O(n/2) = O(n)
4. **leftToRight flag:** O(1) extra space
5. Total: **O(n)**

**Note:** If we consider only "extra" space (excluding the required output), the queue uses O(w) where w = maximum width of the tree.

---

## Comparison Table

| Aspect | Brute Force (DFS) | Optimized (BFS) |
|--------|-------------------|-----------------|
| **Strategy** | Depth-first traversal | Breadth-first (level-order) traversal |
| **Approach** | Recursive | Iterative (using queue) |
| **How zigzag is achieved** | `push` for even, `unshift` for odd levels | Collect normally, `reverse()` odd levels |
| **Order of building** | Out of order (dives deep first) | In order (level 0, then 1, then 2...) |
| **Time Complexity** | O(n) — but `unshift` adds hidden cost | O(n) — `reverse` once per level is cleaner |
| **Space Complexity** | O(n) — result + recursion stack | O(n) — result + queue |
| **Stack Overflow Risk** | Yes, for very deep trees | No (iterative) |
| **Intuitiveness** | Less natural for level-order | Perfect fit — processes level by level |
| **Zigzag clarity** | `unshift` is less intuitive | `reverse` clearly shows "flip the order" |
| **When to Use** | When you're more comfortable with recursion | Preferred — matches the problem perfectly |

---

## Summary

- **Core Concept:** Same as level order traversal, but **alternate the direction** at each level
- **BFS is the ideal approach** — it naturally processes nodes level by level, and we just reverse odd levels
- **DFS works too** by using `unshift` for odd levels instead of `push`
- **Key BFS trick:** After collecting values at a level, `reverse()` if it's an odd level
- **Time:** O(n) for both — every node is visited once
- **Space:** O(n) for both — result stores all values, DFS uses recursion stack, BFS uses queue
- **Recommended approach:** BFS — cleaner zigzag logic and no recursion overhead
