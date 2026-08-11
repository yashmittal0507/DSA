# Average of Levels in Binary Tree

## Problem Statement
Given the `root` of a binary tree, return the average value of the nodes on each level in the form of an array. Answers within `10⁻⁵` of the actual answer will be accepted.

**Example 1:**
```
Input: root = [3,9,20,null,null,15,7]
Output: [3.00000,14.50000,11.00000]

        3
       / \
      9   20
         /  \
        15   7

Explanation:
- Level 0: average = 3 / 1 = 3
- Level 1: average = (9 + 20) / 2 = 14.5
- Level 2: average = (15 + 7) / 2 = 11
```

**Example 2:**
```
Input: root = [3,9,20,15,7]
Output: [3.00000,14.50000,11.00000]

        3
       / \
      9   20
     / \
    15   7

Explanation:
- Level 0: average = 3 / 1 = 3
- Level 1: average = (9 + 20) / 2 = 14.5
- Level 2: average = (15 + 7) / 2 = 11
```

**Constraints:**
- The number of nodes in the tree is in the range `[1, 10⁴]`
- `-2³¹ <= Node.val <= 2³¹ - 1`

---

## Understanding the Problem

### What are we asked to do?
We have a binary tree and we need to find the **average value of all nodes at each level**. Then return those averages as an array.

Think of each level like a "row" in the tree:
- Row 0 (root) has some nodes → find their average
- Row 1 has some nodes → find their average
- Row 2 has some nodes → find their average
- ...and so on

### Key Observations
1. We need to process the tree **level by level** — this screams BFS (Breadth-First Search)!
2. At each level, we need two things: the **sum** of all node values and the **count** of nodes
3. Average = sum / count
4. We can also solve this with DFS by tracking which level each node belongs to

---

## Building Intuition with Example

Let's use Example 1: root = [3,9,20,null,null,15,7]

```
        3           ← Level 0: only one node (3)
       / \
      9   20        ← Level 1: two nodes (9, 20)
         /  \
        15   7      ← Level 2: two nodes (15, 7)
```

**Step-by-step thinking:**

1. **Level 0:** We see node `3`. There's only 1 node.
   - Sum = 3, Count = 1
   - Average = 3 / 1 = **3.0**

2. **Level 1:** We see nodes `9` and `20`. There are 2 nodes.
   - Sum = 9 + 20 = 29, Count = 2
   - Average = 29 / 2 = **14.5**

3. **Level 2:** We see nodes `15` and `7`. There are 2 nodes.
   - Sum = 15 + 7 = 22, Count = 2
   - Average = 22 / 2 = **11.0**

**Result:** [3.0, 14.5, 11.0] ✓

**Key Insight:** If we can process the tree one level at a time and collect all node values at each level, we just need to average them. BFS with a queue naturally processes level by level!

For the DFS approach, we can pass the "depth" along and accumulate sums and counts per depth.

---

## Approach 1: Brute Force (DFS - Recursive)

### Why is this the "brute force"?
The DFS approach requires **two passes** over the collected data:
1. First pass: traverse the entire tree to collect sums and counts per level
2. Second pass: compute the average for each level from the collected data

It also uses extra storage (two arrays — one for sums, one for counts) and isn't as intuitive for a level-order problem.

### Algorithm
1. Create two arrays: `sums[]` to store the sum of values at each level, and `counts[]` to store the count of nodes at each level
2. Perform a DFS traversal, passing the current `depth` (starting at 0)
3. At each node:
   - If this is the first time visiting this depth, push initial values to `sums` and `counts`
   - Add the node's value to `sums[depth]`
   - Increment `counts[depth]`
   - Recurse on left and right children with `depth + 1`
4. After DFS completes, compute `sums[i] / counts[i]` for each level

### Implementation (JavaScript)

```javascript
function averageOfLevels(root) {
    // Arrays to store sum and count at each level
    const sums = [];
    const counts = [];
    
    // DFS helper function
    function dfs(node, depth) {
        // Base case: if node is null, return
        if (node === null) {
            return;
        }
        
        // If this is a new depth we haven't seen yet, initialize arrays
        if (depth === sums.length) {
            sums.push(0);
            counts.push(0);
        }
        
        // Add current node's value to the sum at this depth
        sums[depth] += node.val;
        
        // Increment the count at this depth
        counts[depth] += 1;
        
        // Recurse on left child (go one level deeper)
        dfs(node.left, depth + 1);
        
        // Recurse on right child (go one level deeper)
        dfs(node.right, depth + 1);
    }
    
    // Start DFS from root at depth 0
    dfs(root, 0);
    
    // Calculate averages from sums and counts
    const result = [];
    for (let i = 0; i < sums.length; i++) {
        result.push(sums[i] / counts[i]);
    }
    
    return result;
}
```

### Line-by-Line Explanation

```javascript
function averageOfLevels(root) {
```
- Define the main function that takes the root of the binary tree

```javascript
    const sums = [];
    const counts = [];
```
- Create two empty arrays:
  - `sums` will store the total sum of node values at each level
  - `counts` will store how many nodes exist at each level
  - For example, `sums[2]` = sum of all values at level 2, `counts[2]` = number of nodes at level 2

```javascript
    function dfs(node, depth) {
```
- Define a helper function for DFS traversal
- `node` is the current node being visited
- `depth` tracks which level this node is at (root = 0, children = 1, etc.)

```javascript
        if (node === null) {
            return;
        }
```
- **Base case:** if we've gone past a leaf node (null), simply return
- Nothing to process for a null node

```javascript
        if (depth === sums.length) {
            sums.push(0);
            counts.push(0);
        }
```
- If `depth` equals the current length of `sums`, it means we're visiting a new level for the first time
- For example, if `sums = [3, 29]` (length 2) and `depth = 2`, we need to add an entry for level 2
- Initialize both sum and count to 0 for this new level

```javascript
        sums[depth] += node.val;
```
- Add the current node's value to the running sum for this level
- For example, at level 1, node 9 adds: `sums[1] = 0 + 9 = 9`, then node 20 adds: `sums[1] = 9 + 20 = 29`

```javascript
        counts[depth] += 1;
```
- Increment the count of nodes at this level by 1
- This tells us how many nodes we've seen at this depth

```javascript
        dfs(node.left, depth + 1);
```
- Recurse into the left child, going one level deeper (depth + 1)

```javascript
        dfs(node.right, depth + 1);
```
- Recurse into the right child, going one level deeper (depth + 1)

```javascript
    dfs(root, 0);
```
- Start the DFS traversal from the root node at depth 0

```javascript
    const result = [];
    for (let i = 0; i < sums.length; i++) {
        result.push(sums[i] / counts[i]);
    }
```
- After DFS finishes, `sums` and `counts` are fully populated
- Loop through each level and compute the average: sum ÷ count
- Push each average into the result array

```javascript
    return result;
```
- Return the array of averages

### Dry Run - Example 1: root = [3,9,20,null,null,15,7]

```
        3           ← Level 0
       / \
      9   20        ← Level 1
         /  \
        15   7      ← Level 2
```

**Initial State:**
- sums = []
- counts = []

---

**Call 1:** dfs(node=3, depth=0)
- node=3 is not null ✓
- depth (0) === sums.length (0) → new level! Push: sums=[0], counts=[0]
- sums[0] += 3 → sums=[3]
- counts[0] += 1 → counts=[1]
- Recurse left: dfs(node=9, depth=1)

**Call 2:** dfs(node=9, depth=1)
- node=9 is not null ✓
- depth (1) === sums.length (1) → new level! Push: sums=[3,0], counts=[1,0]
- sums[1] += 9 → sums=[3,9]
- counts[1] += 1 → counts=[1,1]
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
- depth (1) !== sums.length (2) → level already exists, skip push
- sums[1] += 20 → sums=[3,29]
- counts[1] += 1 → counts=[1,2]
- Recurse left: dfs(node=15, depth=2)

**Call 6:** dfs(node=15, depth=2)
- node=15 is not null ✓
- depth (2) === sums.length (2) → new level! Push: sums=[3,29,0], counts=[1,2,0]
- sums[2] += 15 → sums=[3,29,15]
- counts[2] += 1 → counts=[1,2,1]
- Recurse left: dfs(node=null, depth=3)

**Call 7:** dfs(node=null, depth=3)
- node is null → return
- Back to Call 6

**Call 6 (continued):** Recurse right: dfs(node=null, depth=3)

**Call 8:** dfs(node=null, depth=3)
- node is null → return
- Back to Call 6 → Call 6 finishes → Back to Call 5

**Call 5 (continued):** Recurse right: dfs(node=7, depth=2)

**Call 9:** dfs(node=7, depth=2)
- node=7 is not null ✓
- depth (2) !== sums.length (3) → level already exists, skip push
- sums[2] += 7 → sums=[3,29,22]
- counts[2] += 1 → counts=[1,2,2]
- Recurse left: dfs(node=null, depth=3)

**Call 10:** dfs(node=null, depth=3)
- node is null → return
- Back to Call 9

**Call 9 (continued):** Recurse right: dfs(node=null, depth=3)

**Call 11:** dfs(node=null, depth=3)
- node is null → return
- Back to Call 9 → Call 9 finishes → Back to Call 5 → Back to Call 1 → DFS complete!

---

**After DFS:**
- sums = [3, 29, 22]
- counts = [1, 2, 2]

**Compute averages:**
| Level | Sum | Count | Average |
|-------|-----|-------|---------|
| 0     | 3   | 1     | 3 / 1 = 3.0 |
| 1     | 29  | 2     | 29 / 2 = 14.5 |
| 2     | 22  | 2     | 22 / 2 = 11.0 |

**Final Result: [3.0, 14.5, 11.0]** ✓

### Dry Run - Example 2: root = [3,9,20,15,7]

```
        3           ← Level 0
       / \
      9   20        ← Level 1
     / \
    15   7          ← Level 2
```

**Initial State:**
- sums = []
- counts = []

---

**Call 1:** dfs(node=3, depth=0)
- New level! sums=[0], counts=[0]
- sums[0] += 3 → sums=[3], counts=[1]
- Recurse left: dfs(node=9, depth=1)

**Call 2:** dfs(node=9, depth=1)
- New level! sums=[3,0], counts=[1,0]
- sums[1] += 9 → sums=[3,9], counts=[1,1]
- Recurse left: dfs(node=15, depth=2)

**Call 3:** dfs(node=15, depth=2)
- New level! sums=[3,9,0], counts=[1,1,0]
- sums[2] += 15 → sums=[3,9,15], counts=[1,1,1]
- Recurse left: dfs(null, 3) → return
- Recurse right: dfs(null, 3) → return
- Back to Call 2

**Call 2 (continued):** Recurse right: dfs(node=7, depth=2)

**Call 4:** dfs(node=7, depth=2)
- depth (2) !== sums.length (3) → level exists
- sums[2] += 7 → sums=[3,9,22], counts=[1,1,2]
- Recurse left: dfs(null, 3) → return
- Recurse right: dfs(null, 3) → return
- Back to Call 2 → Back to Call 1

**Call 1 (continued):** Recurse right: dfs(node=20, depth=1)

**Call 5:** dfs(node=20, depth=1)
- depth (1) !== sums.length (3) → level exists
- sums[1] += 20 → sums=[3,29,22], counts=[1,2,2]
- Recurse left: dfs(null, 2) → return
- Recurse right: dfs(null, 2) → return
- Back to Call 1 → DFS complete!

---

**After DFS:**
- sums = [3, 29, 22]
- counts = [1, 2, 2]

**Compute averages:**
| Level | Sum | Count | Average |
|-------|-----|-------|---------|
| 0     | 3   | 1     | 3.0 |
| 1     | 29  | 2     | 14.5 |
| 2     | 22  | 2     | 11.0 |

**Final Result: [3.0, 14.5, 11.0]** ✓

### Time Complexity: O(n)
**Where n = total number of nodes in the tree**

**How did we arrive at this?**
1. The DFS visits every single node in the tree exactly once
2. At each node, we do O(1) work: one addition to `sums`, one increment to `counts`
3. After DFS, we loop through the levels to compute averages — there are at most n levels (in a skewed tree), but typically much fewer
4. Total work = n × O(1) + number_of_levels × O(1) = **O(n)**

### Space Complexity: O(n)
**Where n = total number of nodes in the tree**

**How did we arrive at this?**
1. **Recursion stack:** In the worst case (skewed tree), the recursion goes n levels deep → O(n)
   - For a balanced tree, height = log(n), so stack space = O(log n)
2. **sums[] and counts[] arrays:** Store one entry per level → O(h) where h = height
3. **result[] array:** One entry per level → O(h)
4. Worst case total: O(n) for the recursion stack dominates

---

## 💡 Common Doubt: Won't pushing to the queue inside the for loop cause issues?

In the BFS approach below, we run a `for` loop over each level but also push children into the queue **inside** the same loop. Won't that mess things up?

**No!** Here's why — the trick is that `levelSize` is captured **before** the loop starts:

```javascript
const levelSize = queue.length;  // ← snapshot taken HERE, ONCE

for (let i = 0; i < levelSize; i++) {   // ← uses the FROZEN number
    const node = queue.shift();
    queue.push(node.left);   // queue grows, but levelSize doesn't change!
    queue.push(node.right);
}
```

### Visual Example (Processing Level 1):

```
BEFORE the for loop:
  queue = [9, 20]       ← levelSize = 2 (frozen!)

i=0: shift → node=9     queue = [20]
     push 9's children   queue = [20]           (9 has no children here)

i=1: shift → node=20    queue = []
     push 20's children  queue = [15, 7]        (20 has left=15, right=7)

i=2? NO! i < levelSize(2) is false → LOOP ENDS
```

The `[15, 7]` that got pushed are **not** processed in this iteration — they stay in the queue for the **next** while-loop iteration (Level 2).

### Key takeaway
- `levelSize` is a **number** (e.g., 2), NOT a reference to `queue.length`
- If we had written `i < queue.length` instead, it **would** break — the loop would keep growing and process children as if they're on the same level
- This "snapshot the size first" pattern is **standard** in every BFS level-order problem

---

## Approach 2: Optimized Solution (BFS - Level Order Traversal)

### Why is this optimized?
BFS is the **natural fit** for level-by-level processing:
1. It processes all nodes at each level together in one go — no need for separate sums/counts arrays
2. It uses an **iterative approach** (no recursion), so there's no risk of stack overflow
3. It computes each level's average immediately, without needing a second pass
4. Space usage is more predictable: proportional to the widest level, not the tree height

### Algorithm
1. Initialize a queue with the root node
2. While the queue is not empty:
   - Record the current queue size — this is the number of nodes at this level
   - Initialize a running sum for this level
   - Process exactly that many nodes from the queue:
     - Dequeue a node, add its value to the sum
     - Enqueue its left child (if exists)
     - Enqueue its right child (if exists)
   - Compute the average (sum / count) and add it to the result
3. Return the result array

### Implementation (JavaScript)

```javascript
function averageOfLevels(root) {
    // Edge case: if root is null, return empty array
    if (root === null) return [];
    
    // Result array to store averages
    const result = [];
    
    // Initialize queue with root node
    const queue = [root];
    
    // Process level by level
    while (queue.length > 0) {
        // Number of nodes at current level
        const levelSize = queue.length;
        
        // Sum of values at current level
        let levelSum = 0;
        
        // Process all nodes at current level
        for (let i = 0; i < levelSize; i++) {
            // Dequeue the front node
            const node = queue.shift();
            
            // Add its value to the level sum
            levelSum += node.val;
            
            // Enqueue left child if it exists
            if (node.left !== null) {
                queue.push(node.left);
            }
            
            // Enqueue right child if it exists
            if (node.right !== null) {
                queue.push(node.right);
            }
        }
        
        // Compute and store the average for this level
        result.push(levelSum / levelSize);
    }
    
    return result;
}
```

### Line-by-Line Explanation

```javascript
function averageOfLevels(root) {
```
- Define the main function that takes the root of the binary tree

```javascript
    if (root === null) return [];
```
- Edge case: if the tree is empty, return an empty array (no levels to average)

```javascript
    const result = [];
```
- Create an empty array to store the average of each level

```javascript
    const queue = [root];
```
- Initialize a queue (array) with just the root node
- The queue always holds all nodes at the **current level** that we need to process

```javascript
    while (queue.length > 0) {
```
- Keep processing levels as long as there are nodes in the queue
- Each iteration of this while loop processes **one entire level**

```javascript
        const levelSize = queue.length;
```
- **Crucial step:** snapshot the current queue length
- This tells us exactly how many nodes are at the current level
- As we process nodes and add their children, the queue grows, but `levelSize` stays fixed
- For example, at level 0, queue = [3], so levelSize = 1

```javascript
        let levelSum = 0;
```
- Initialize the sum for this level to 0
- We'll accumulate all node values at this level into this variable

```javascript
        for (let i = 0; i < levelSize; i++) {
```
- Loop exactly `levelSize` times to process all nodes at this level
- This ensures we only process current-level nodes, not the children we're adding

```javascript
            const node = queue.shift();
```
- Remove the first element from the queue (dequeue)
- `shift()` removes and returns the element at index 0
- This is the next node at the current level to process

```javascript
            levelSum += node.val;
```
- Add this node's value to the running sum for the current level

```javascript
            if (node.left !== null) {
                queue.push(node.left);
            }
```
- If this node has a left child, add it to the back of the queue
- These children will be processed in the **next** level iteration

```javascript
            if (node.right !== null) {
                queue.push(node.right);
            }
```
- If this node has a right child, add it to the back of the queue
- Again, right children go to the **next** level's processing

```javascript
        result.push(levelSum / levelSize);
```
- After processing all nodes at this level, compute the average
- Average = total sum of values ÷ number of nodes
- Push this average into the result array

```javascript
    return result;
```
- Return the array of averages, one per level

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
- levelSize = queue.length = 1 (one node at level 0)
- levelSum = 0

  **i = 0:**
  - node = queue.shift() → node = 3, queue = []
  - levelSum += 3 → levelSum = 3
  - node.left = 9 (not null) → queue.push(9) → queue = [9]
  - node.right = 20 (not null) → queue.push(20) → queue = [9, 20]

- Average = 3 / 1 = 3.0
- result.push(3.0) → result = [3.0]

---

**Level 1 (while iteration 2):**
- levelSize = queue.length = 2 (two nodes at level 1)
- levelSum = 0

  **i = 0:**
  - node = queue.shift() → node = 9, queue = [20]
  - levelSum += 9 → levelSum = 9
  - node.left = null → skip
  - node.right = null → skip

  **i = 1:**
  - node = queue.shift() → node = 20, queue = []
  - levelSum += 20 → levelSum = 29
  - node.left = 15 (not null) → queue.push(15) → queue = [15]
  - node.right = 7 (not null) → queue.push(7) → queue = [15, 7]

- Average = 29 / 2 = 14.5
- result.push(14.5) → result = [3.0, 14.5]

---

**Level 2 (while iteration 3):**
- levelSize = queue.length = 2 (two nodes at level 2)
- levelSum = 0

  **i = 0:**
  - node = queue.shift() → node = 15, queue = [7]
  - levelSum += 15 → levelSum = 15
  - node.left = null → skip
  - node.right = null → skip

  **i = 1:**
  - node = queue.shift() → node = 7, queue = []
  - levelSum += 7 → levelSum = 22
  - node.left = null → skip
  - node.right = null → skip

- Average = 22 / 2 = 11.0
- result.push(11.0) → result = [3.0, 14.5, 11.0]

---

**While loop check:** queue.length = 0 → exit loop

**Final Result: [3.0, 14.5, 11.0]** ✓

### Dry Run - Example 2: root = [3,9,20,15,7]

```
        3           ← Level 0
       / \
      9   20        ← Level 1
     / \
    15   7          ← Level 2
```

**Initial State:**
- queue = [3]
- result = []

---

**Level 0 (while iteration 1):**
- levelSize = 1, levelSum = 0

  **i = 0:**
  - node = 3, queue = []
  - levelSum = 0 + 3 = 3
  - left = 9 → queue = [9]
  - right = 20 → queue = [9, 20]

- Average = 3 / 1 = 3.0 → result = [3.0]

---

**Level 1 (while iteration 2):**
- levelSize = 2, levelSum = 0

  **i = 0:**
  - node = 9, queue = [20]
  - levelSum = 0 + 9 = 9
  - left = 15 → queue = [20, 15]
  - right = 7 → queue = [20, 15, 7]

  **i = 1:**
  - node = 20, queue = [15, 7]
  - levelSum = 9 + 20 = 29
  - left = null → skip
  - right = null → skip

- Average = 29 / 2 = 14.5 → result = [3.0, 14.5]

---

**Level 2 (while iteration 3):**
- levelSize = 2, levelSum = 0

  **i = 0:**
  - node = 15, queue = [7]
  - levelSum = 0 + 15 = 15
  - left = null → skip
  - right = null → skip

  **i = 1:**
  - node = 7, queue = []
  - levelSum = 15 + 7 = 22
  - left = null → skip
  - right = null → skip

- Average = 22 / 2 = 11.0 → result = [3.0, 14.5, 11.0]

---

**While loop check:** queue.length = 0 → exit loop

**Final Result: [3.0, 14.5, 11.0]** ✓

### Time Complexity: O(n)
**Where n = total number of nodes in the tree**

**How did we arrive at this?**
1. Every node is added to the queue exactly once → n `push()` operations
2. Every node is removed from the queue exactly once → n `shift()` operations
3. For each node, we do O(1) work: add value to sum, check children
4. Total work = n × O(1) = **O(n)**

**Note:** `queue.shift()` is technically O(k) where k = queue length (since it shifts all elements). For a truly O(n) solution, use a proper deque or use index tracking instead of shift. However, for LeetCode purposes, this is accepted as O(n).

### Space Complexity: O(w)
**Where w = maximum width (number of nodes at the widest level) of the tree**

**How did we arrive at this?**
1. The queue holds at most all nodes at one level + the next level's nodes
2. At any point, the maximum queue size ≈ the width of the widest level
3. For a **complete binary tree** with n nodes, the last level has ~n/2 nodes, so w = O(n)
4. For a **skewed tree** (like a linked list), each level has 1 node, so w = O(1)
5. The `result` array has one entry per level → O(h) where h = height
6. Dominant term: **O(w)** for the queue

**Why is this better than DFS?**
- DFS space depends on tree height → O(n) for skewed trees
- BFS space depends on tree width → O(1) for skewed trees
- For balanced trees, both are O(n), but BFS is more natural for level-order problems

---

## Comparison Table

| Aspect | Brute Force (DFS) | Optimized (BFS) |
|--------|-------------------|-----------------|
| **Strategy** | Depth-first traversal | Breadth-first (level-order) traversal |
| **Approach** | Recursive | Iterative (using queue) |
| **Data Structures** | Two arrays (sums, counts) + recursion stack | One queue + result array |
| **Processing** | Two passes (collect then average) | One pass (average computed per level immediately) |
| **Time Complexity** | O(n) | O(n) |
| **Space Complexity** | O(n) — recursion stack dominates for skewed trees | O(w) — queue stores widest level |
| **Stack Overflow Risk** | Yes, for very deep trees | No (iterative) |
| **Intuitiveness** | Less natural for level problems | Natural fit for level-by-level processing |
| **When to Use** | When you're more comfortable with recursion | Preferred for level-order problems |

---

## Summary

- **Core Concept:** Process binary tree level by level and compute averages
- **BFS is the natural fit** because it processes nodes level by level
- **DFS works too** by tracking the depth and accumulating sums/counts per le                          el
- **Time:** O(n) for both — every node is visited once
- **Space:** O(n) for DFS (stack), O(w) for BFS (queue width)
- **Recommended approach:** BFS (Approach 2) — cleaner, more intuitive, no stack overflow risk
 