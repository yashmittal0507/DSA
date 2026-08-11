### [Invert Binary Tree: LeetCode 226](https://leetcode.com/problems/invert-binary-tree/description/)

---

## Understanding the Problem

We are given the `root` of a binary tree. We need to **invert** (mirror) the tree and return its root.

**What does "invert" mean?**
Inverting a binary tree means creating its **mirror image**. For **every single node** in the tree, we swap its left child with its right child.

> [!IMPORTANT]
> Think of it like holding a **mirror** to the right side of the tree — what you see in the mirror is the inverted tree. Every left becomes right, every right becomes left, at **every** node.

---

## LeetCode Examples Explained

### Example 1: `root = [4,2,7,1,3,6,9]` → Output: `[4,7,2,9,6,3,1]`

```
Input:            4                    Output:        4
                /   \                               /   \
               2     7                             7     2
              / \   / \                           / \   / \
             1   3 6   9                         9   6 3   1
```

- Node `4`: children `2, 7` → swapped to `7, 2`
- Node `7` (now left child of 4): children `6, 9` → swapped to `9, 6`
- Node `2` (now right child of 4): children `1, 3` → swapped to `3, 1`

**Every node got its children swapped.**

### Example 2: `root = [2,1,3]` → Output: `[2,3,1]`

```
Input:     2          Output:    2
          / \                   / \
         1   3                 3   1
```

- Node `2`: children `1, 3` → swapped to `3, 1`
- Nodes `1` and `3` are leaves (no children to swap)

### Example 3: `root = []` → Output: `[]`

- Empty tree → nothing to invert → return `null`

---

## Building the Intuition Using an Example

Let's use **Example 1** to figure out what we need to do:

```
Input:            4
                /   \
               2     7
              / \   / \
             1   3 6   9
```

### Step 1: What exactly changes between input and output?

Let's compare them side by side:

```
Input:            4                    Output:        4
                /   \                               /   \
               2     7                             7     2
              / \   / \                           / \   / \
             1   3 6   9                         9   6 3   1
```

| Node | Left child (before) | Right child (before) | Left child (after) | Right child (after) |
|------|---------------------|----------------------|--------------------|---------------------|
| 4    | 2                   | 7                    | **7**              | **2**               |
| 7    | 6                   | 9                    | **9**              | **6**               |
| 2    | 1                   | 3                    | **3**              | **1**               |

**Pattern:** At **every** node, the left and right children are **swapped**. That's it!

### Step 2: How do we swap children at every node?

We need to **visit every node** and swap its two children. Two natural approaches come to mind:

### Approach 1: Top-Down Recursive (leads to Optimized Solution)

Start at the root. Swap its children. Then go to the left subtree and do the same. Then go to the right subtree and do the same.

```
Step 1: At node 4 → swap children (2 ↔ 7)
            4
          /   \
         7     2          ← swapped at level of node 4
        / \   / \
       6   9 1   3        ← children of 7 and 2 are NOT yet swapped

Step 2: At node 7 → swap children (6 ↔ 9)
            4
          /   \
         7     2
        / \   / \
       9   6 1   3        ← 7's children now swapped

Step 3: At node 2 → swap children (1 ↔ 3)
            4
          /   \
         7     2
        / \   / \
       9   6 3   1        ← 2's children now swapped ✅ DONE!
```

**This is a pre-order traversal:** process current node (swap), then recurse left, then recurse right.

### Approach 2: Level-by-Level BFS (leads to Brute Force Solution)

Process nodes level by level using a queue. At each node, swap its children.

```
Level 1: Process node 4 → swap children (2 ↔ 7)
Level 2: Process node 7 → swap (6 ↔ 9), Process node 2 → swap (1 ↔ 3)
Level 3: Nodes 9, 6, 3, 1 are leaves → nothing to swap
```

Both approaches visit every node exactly once and swap its children. The recursive approach is cleaner; the BFS is more explicit.

---

## Optimized Solution: Top-Down Recursive DFS

### Why is this the "optimized" approach?

- **Minimal code** — just 4 lines of logic
- **In-place** — no extra data structures needed (no queue, no array)
- **Space: O(h)** — only the recursion call stack, where `h` = height of tree
- Pre-order traversal: **swap first, then recurse**

### Algorithm

```
function invertTree(node):
    if node is null:
        return null              // nothing to invert

    swap node.left and node.right   // swap children at this node

    invertTree(node.left)           // recurse on left subtree (which was originally right)
    invertTree(node.right)          // recurse on right subtree (which was originally left)

    return node                     // return the root of this (now inverted) subtree
```

### Code — Optimized (JavaScript)

```javascript
var invertTree = function(root) {
    // Base case: empty tree or leaf's null child → nothing to invert
    if (root === null) return null;

    // Swap the left and right children of the current node
    const temp = root.left;
    root.left = root.right;
    root.right = temp;

    // Recursively invert the left subtree (which was originally the right subtree)
    invertTree(root.left);

    // Recursively invert the right subtree (which was originally the left subtree)
    invertTree(root.right);

    // Return the root of this inverted subtree
    return root;
};
```

### Code — Optimized (Python)

```python
def invertTree(root):
    if root is None:
        return None

    # Swap the left and right children
    root.left, root.right = root.right, root.left

    # Recursively invert both subtrees
    invertTree(root.left)
    invertTree(root.right)

    return root
```

### Line-by-Line Explanation

| Line | What it does |
|------|-------------|
| `if (root === null) return null` | Base case: if we've gone past a leaf (null node), there's nothing to invert. Return null |
| `const temp = root.left` | Store the left child in a temporary variable before we overwrite it |
| `root.left = root.right` | Make the right child become the new left child |
| `root.right = temp` | Make the old left child (stored in temp) become the new right child. **The swap is now complete** |
| `invertTree(root.left)` | Recursively invert the left subtree. Note: `root.left` is now what **used to be** `root.right` before the swap |
| `invertTree(root.right)` | Recursively invert the right subtree. Note: `root.right` is now what **used to be** `root.left` before the swap |
| `return root` | Return the current node back to its parent. The entire subtree rooted here is now fully inverted |

> [!IMPORTANT]
> **Why swap BEFORE recursing (top-down)?**
>
> We swap children first, then recurse into them. This means when we call `invertTree(root.left)`, we're actually going into the **originally right** subtree. It doesn't matter — we just need to visit every node and swap its children. The order of visiting doesn't affect correctness because swapping at node X is **independent** of swapping at node Y.

---

## Dry Run (Optimized): Example 1

### `root = [4,2,7,1,3,6,9]` → Expected: `[4,7,2,9,6,3,1]`

```
Input:            4
                /   \
               2     7
              / \   / \
             1   3 6   9
```

```
invertTree(4)
│  4 is not null
│  SWAP: left was 2, right was 7 → now left=7, right=2
│
│  Tree after swap at node 4:
│            4
│          /   \
│         7     2       ← 7 and 2 swapped
│        / \   / \
│       6   9 1   3     ← children of 7 and 2 NOT yet swapped
│
├── invertTree(7)   ← recurse on left (was originally right child)
│   │  7 is not null
│   │  SWAP: left was 6, right was 9 → now left=9, right=6
│   │
│   │  Subtree after swap at node 7:
│   │         7
│   │        / \
│   │       9   6       ← 9 and 6 swapped
│   │
│   ├── invertTree(9)
│   │   │  9 is not null
│   │   │  SWAP: left was null, right was null → swap null/null (no change)
│   │   ├── invertTree(null) → return null
│   │   ├── invertTree(null) → return null
│   │   └── returns 9
│   │
│   ├── invertTree(6)
│   │   │  6 is not null
│   │   │  SWAP: left was null, right was null → swap null/null (no change)
│   │   ├── invertTree(null) → return null
│   │   ├── invertTree(null) → return null
│   │   └── returns 6
│   │
│   └── returns 7 ✅ (subtree rooted at 7 is fully inverted)
│
├── invertTree(2)   ← recurse on right (was originally left child)
│   │  2 is not null
│   │  SWAP: left was 1, right was 3 → now left=3, right=1
│   │
│   │  Subtree after swap at node 2:
│   │         2
│   │        / \
│   │       3   1       ← 3 and 1 swapped
│   │
│   ├── invertTree(3)
│   │   │  3 is not null
│   │   │  SWAP: left=null, right=null → no change
│   │   ├── invertTree(null) → return null
│   │   ├── invertTree(null) → return null
│   │   └── returns 3
│   │
│   ├── invertTree(1)
│   │   │  1 is not null
│   │   │  SWAP: left=null, right=null → no change
│   │   ├── invertTree(null) → return null
│   │   ├── invertTree(null) → return null
│   │   └── returns 1
│   │
│   └── returns 2 ✅ (subtree rooted at 2 is fully inverted)
│
└── returns 4 ✅

Final tree:       4
                /   \
               7     2
              / \   / \
             9   6 3   1
```

**Final answer: `[4,7,2,9,6,3,1]`** ✅

---

## Dry Run (Optimized): Example 2

### `root = [2,1,3]` → Expected: `[2,3,1]`

```
Input:     2
          / \
         1   3
```

```
invertTree(2)
│  2 is not null
│  SWAP: left was 1, right was 3 → now left=3, right=1
│
│  Tree after swap:   2
│                    / \
│                   3   1
│
├── invertTree(3)
│   │  3 is not null
│   │  SWAP: left=null, right=null → no change
│   ├── invertTree(null) → return null
│   ├── invertTree(null) → return null
│   └── returns 3
│
├── invertTree(1)
│   │  1 is not null
│   │  SWAP: left=null, right=null → no change
│   ├── invertTree(null) → return null
│   ├── invertTree(null) → return null
│   └── returns 1
│
└── returns 2 ✅

Final tree:    2
              / \
             3   1
```

**Final answer: `[2,3,1]`** ✅

---

## Time and Space Complexity: Optimized Solution

### Time Complexity: **O(n)** where `n` = number of nodes

**How did we arrive at this?**
- We visit **every node** in the tree exactly once.
- At each node, we do **O(1)** work: one swap (3 assignments) + two recursive calls.
- Total work = n nodes × O(1) per node = **O(n)**.

**Why can't we do better than O(n)?**
- We **must** visit every node to swap its children. If we skip even one node, that node's children won't be swapped and the result will be wrong. So O(n) is the **lower bound**.

### Space Complexity: **O(h)** where `h` = height of the tree

**How did we arrive at this?**
- The only extra space used is the **recursion call stack**.
- The deepest the recursion goes = height of the tree = `h`.
- Each call uses O(1) space (just the `temp` variable and the call frame).
- Total: h levels × O(1) = **O(h)**.

**What is `h` in practice?**
- **Balanced tree** (best case): h = log(n) → Space = **O(log n)**
- **Skewed tree** (worst case, like a linked list): h = n → Space = **O(n)**

> No extra arrays or data structures are used — just the implicit recursion stack. That's why this is the "optimized" approach.

---

---

## Brute Force: Iterative BFS (Level-Order Traversal)

### Why is this the "brute force"?

Instead of the clean recursive approach, we use an **explicit queue** to process nodes level by level. At each node, we swap its children.

| | Optimized (Top-Down Recursive) | Brute Force (Iterative BFS) |
|---|---|---|
| **Style** | Recursive (implicit stack) | Iterative (explicit queue) |
| **Code length** | ~6 lines | ~12 lines |
| **Extra data structure** | None (uses call stack) | Queue |
| **Space** | O(h) — recursion stack | O(w) — where w = max width of tree |
| **Core idea** | Swap at current node, let recursion handle the rest | Use a queue to visit every node and swap |

### Algorithm (Brute Force)

```
function invertTree(root):
    if root is null:
        return null

    queue = [root]                      // start with root in the queue

    while queue is not empty:
        node = queue.removeFromFront()  // take the next node

        swap node.left and node.right   // swap its children

        if node.left is not null:
            queue.addToBack(node.left)  // process left child later
        if node.right is not null:
            queue.addToBack(node.right) // process right child later

    return root
```

### Code — Brute Force (JavaScript)

```javascript
var invertTree = function(root) {
    // Edge case: empty tree
    if (root === null) return null;

    // Initialize queue with the root node
    const queue = [root];

    // Process nodes level by level
    while (queue.length > 0) {
        // Take the next node from the front of the queue
        const node = queue.shift();

        // Swap its left and right children
        const temp = node.left;
        node.left = node.right;
        node.right = temp;

        // If the (new) left child exists, add it to the queue for later processing
        if (node.left) queue.push(node.left);

        // If the (new) right child exists, add it to the queue for later processing
        if (node.right) queue.push(node.right);
    }

    // Return the root of the now-inverted tree
    return root;
};
```

### Code — Brute Force (Python)

```python
from collections import deque

def invertTree(root):
    if root is None:
        return None

    queue = deque([root])

    while queue:
        node = queue.popleft()

        # Swap children
        node.left, node.right = node.right, node.left

        # Add children to queue for processing
        if node.left:
            queue.append(node.left)
        if node.right:
            queue.append(node.right)

    return root
```

### Line-by-Line Explanation

| Line | What it does |
|------|-------------|
| `if (root === null) return null` | Edge case: empty tree → nothing to invert |
| `const queue = [root]` | Start the queue with the root. The queue holds nodes whose children still need to be swapped |
| `while (queue.length > 0)` | Keep going until we've processed every node |
| `const node = queue.shift()` | Remove the node at the **front** of the queue (FIFO order). This is the next node to process |
| `const temp = node.left` | Store left child before overwriting |
| `node.left = node.right` | Left child becomes the old right child |
| `node.right = temp` | Right child becomes the old left child. **Swap complete** |
| `if (node.left) queue.push(node.left)` | If the new left child exists, add it to the back of the queue. Its children will be swapped when it's popped later |
| `if (node.right) queue.push(node.right)` | Same for the new right child |
| `return root` | The root pointer didn't change (we only swapped children), so return it |

---

## Dry Run (Brute Force): Example 1

### `root = [4,2,7,1,3,6,9]` → Expected: `[4,7,2,9,6,3,1]`

```
Input:            4
                /   \
               2     7
              / \   / \
             1   3 6   9
```

Initial state: `queue = [4]`

---

### Iteration 1: Pop node `4`

```
queue before: [4]
Pop: node = 4
Swap children: left was 2, right was 7 → now left=7, right=2
Push children: 7 (new left), 2 (new right)
queue after: [7, 2]

Tree state:       4
                /   \
               7     2       ← swapped
              / \   / \
             6   9 1   3     ← NOT yet swapped
```

---

### Iteration 2: Pop node `7`

```
queue before: [7, 2]
Pop: node = 7
Swap children: left was 6, right was 9 → now left=9, right=6
Push children: 9 (new left), 6 (new right)
queue after: [2, 9, 6]

Tree state:       4
                /   \
               7     2
              / \   / \
             9   6 1   3     ← 7's children swapped, 2's NOT yet
```

---

### Iteration 3: Pop node `2`

```
queue before: [2, 9, 6]
Pop: node = 2
Swap children: left was 1, right was 3 → now left=3, right=1
Push children: 3 (new left), 1 (new right)
queue after: [9, 6, 3, 1]

Tree state:       4
                /   \
               7     2
              / \   / \
             9   6 3   1     ← all nodes at level 2 now swapped ✅
```

---

### Iteration 4: Pop node `9`

```
queue before: [9, 6, 3, 1]
Pop: node = 9
Swap children: left=null, right=null → swap null/null (no change)
No children to push
queue after: [6, 3, 1]
```

---

### Iteration 5: Pop node `6`

```
queue before: [6, 3, 1]
Pop: node = 6
Swap children: left=null, right=null → no change
No children to push
queue after: [3, 1]
```

---

### Iteration 6: Pop node `3`

```
queue before: [3, 1]
Pop: node = 3
Swap children: left=null, right=null → no change
No children to push
queue after: [1]
```

---

### Iteration 7: Pop node `1`

```
queue before: [1]
Pop: node = 1
Swap children: left=null, right=null → no change
No children to push
queue after: []
```

---

### Queue empty → done!

```
Final tree:       4
                /   \
               7     2
              / \   / \
             9   6 3   1
```

**Final answer: `[4,7,2,9,6,3,1]`** ✅

---

## Dry Run (Brute Force): Example 2

### `root = [2,1,3]` → Expected: `[2,3,1]`

```
Input:     2
          / \
         1   3
```

Initial state: `queue = [2]`

---

### Iteration 1: Pop node `2`

```
queue before: [2]
Pop: node = 2
Swap children: left was 1, right was 3 → now left=3, right=1
Push children: 3, 1
queue after: [3, 1]

Tree state:    2
              / \
             3   1     ← swapped
```

---

### Iteration 2: Pop node `3`

```
queue before: [3, 1]
Pop: node = 3
Swap: left=null, right=null → no change
No children to push
queue after: [1]
```

---

### Iteration 3: Pop node `1`

```
queue before: [1]
Pop: node = 1
Swap: left=null, right=null → no change
No children to push
queue after: []
```

---

### Queue empty → done!

```
Final tree:    2
              / \
             3   1
```

**Final answer: `[2,3,1]`** ✅

---

## Time and Space Complexity: Brute Force

### Time Complexity: **O(n)** where `n` = number of nodes

**How did we arrive at this?**
- Every node is added to the queue exactly once and popped exactly once.
- At each node, we do O(1) work: one swap + at most two pushes.
- Total: n nodes × O(1) = **O(n)**.

**Same as optimized?** Yes! Both approaches visit every node once. The time complexity is identical.

### Space Complexity: **O(w)** where `w` = maximum width of the tree

**How did we arrive at this?**
- The queue stores nodes waiting to be processed.
- At any point, the queue holds at most **one full level** of nodes (plus some of the next level).
- The widest level determines the maximum queue size.

**What is `w` in practice?**
- **Balanced tree**: The last level has up to `n/2` nodes → w ≈ n/2 → Space = **O(n)**
- **Skewed tree** (like a linked list): Each level has 1 node → w = 1 → Space = **O(1)**

**Comparison with optimized:**

| Tree shape | Optimized (Recursive) space | Brute Force (BFS) space | Winner |
|---|---|---|---|
| Balanced | O(log n) — shallow recursion | O(n) — wide last level | **Optimized** |
| Skewed | O(n) — deep recursion | O(1) — narrow levels | **Brute Force** |

> In most practical cases (balanced or near-balanced trees), the recursive approach uses **less space**.

---

## Complexity Comparison

| Approach | Time | Space | Best for |
|---|---|---|---|
| **Optimized (Top-Down Recursive)** | O(n) | O(h) = O(log n) to O(n) | Clean code, balanced trees |
| **Brute Force (Iterative BFS)** | O(n) | O(w) = O(1) to O(n) | Very deep trees (avoids stack overflow) |

---

## Edge Cases

| Input | Tree shape | Expected output |
|---|---|---|
| `root = null` | empty tree | `null` |
| `root = [1]` | single node | `[1]` (nothing to swap) |
| `root = [1, 2]` | one left child only | `[1, null, 2]` |
| `root = [1, null, 2]` | one right child only | `[1, 2]` |
| Skewed tree (1→2→3→...→n) | linked list | reversed direction of children |

---

## Key Takeaways

| Concept | Explanation |
|---|---|
| **Invert** | Swap left and right children at **every** node in the tree |
| **Top-Down (Pre-order)** | Swap first, then recurse. Clean, minimal code |
| **BFS** | Use a queue to visit every node and swap. More explicit but verbose |
| **Correctness** | Swapping at node X is **independent** of swapping at node Y — order doesn't matter |
| **Both are O(n) time** | Must visit every node. No way to skip any |
| **Space trade-off** | Recursive is better for wide trees; BFS is better for deep trees |