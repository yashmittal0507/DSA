### [Count Complete Tree Nodes: LeetCode 222](https://leetcode.com/problems/count-complete-tree-nodes/description/)

---

## Understanding the Problem

We are given the `root` of a **complete binary tree**. We need to return the **number of nodes** in the tree.

**What is a "complete binary tree"?**

A complete binary tree is a binary tree where:
- **Every level** is completely filled **except possibly the last level**
- The last level has all its nodes **as far left as possible**

```
Complete ✅          Complete ✅          NOT Complete ❌
      1                   1                    1
     / \                 / \                  / \
    2   3               2   3                2   3
   / \ /               / \                      / \
  4  5 6              4   5                    4   5
```

> [!IMPORTANT]
> A complete binary tree is NOT the same as a "full" binary tree (every node has 0 or 2 children) or a "perfect" binary tree (all levels completely filled). A complete binary tree is specifically filled level by level from left to right.

### Key Constraints:
- Number of nodes: `[0, 5 × 10⁴]`
- Node values: `[0, 5 × 10⁴]`

### Follow-up:
The problem asks: can you solve it in **less than O(n)** time complexity? This is the key challenge — a simple traversal counts all nodes in O(n), but we can exploit the **complete binary tree property** to do better.

---

## LeetCode Examples Explained

### Example 1: `root = [1, 2, 3, 4, 5, 6]` → Output: `6`

```
        1
       / \
      2   3
     / \ /
    4  5 6
```

This is a complete binary tree with 3 levels. The last level (level 2) is not fully filled — it has nodes `4, 5, 6` but the right child of node `3` is missing. All nodes on the last level are packed to the **left**.

Total nodes: **6**

---

### Example 2: `root = []` → Output: `0`

An empty tree has **0** nodes.

---

### Example 3: `root = [1]` → Output: `1`

```
    1
```

A single-node tree has **1** node.

---

## Building Intuition Using an Example

Let's think about how to count nodes efficiently using Example 1:

```
        1
       / \
      2   3
     / \ /
    4  5 6
```

### Approach 1: Just count everything (Brute Force)

The simplest approach is to visit every node and count them one by one. We can use any tree traversal (DFS or BFS):

```
Visit 1 → count = 1
Visit 2 → count = 2
Visit 3 → count = 3
Visit 4 → count = 4
Visit 5 → count = 5
Visit 6 → count = 6
```

This works for **any** binary tree (not just complete ones). But it's O(n) — we visit every single node. Can we do better?

### Approach 2: Exploit the "complete" property (Optimized)

Here's the key insight: In a **complete binary tree**, some subtrees are guaranteed to be **perfect** (all levels fully filled).

**How to check if a subtree is perfect?**

In a complete binary tree, if we go all the way **left** and all the way **right** from a node, and both paths have the **same height**, then that subtree is a **perfect binary tree**!

```
        1              Left height: 1 → 2 → 4  = 3 levels
       / \             Right height: 1 → 3 → 6  = 3 levels
      2   3            Heights are EQUAL! But wait... this tree isn't perfect (node 3 is missing right child)
     / \ /
    4  5 6
```

Wait — let me clarify. When I say "left height," I mean going down the **leftmost** path, and "right height" means going down the **rightmost** path.

```
        1
       / \
      2   3
     / \ /
    4  5 6

Left height (1 → 2 → 4):  3
Right height (1 → 3 → ???): Node 3 has no right child!
                             So right height: 1 → 3 = 2
```

Left height = 3, Right height = 2 → **NOT equal** → this is NOT a perfect tree.

So what do we do? We **recurse** on the left and right subtrees!

**Check left subtree (rooted at 2):**
```
      2
     / \
    4   5

Left height (2 → 4):  2
Right height (2 → 5): 2
Heights are EQUAL → This IS a perfect binary tree!
Nodes = 2^2 - 1 = 3
```

**Check right subtree (rooted at 3):**
```
    3
   /
  6

Left height (3 → 6):  2
Right height (3):      1
Heights NOT equal → Recurse again!
```

**Check left subtree of 3 (node 6):**
```
  6

Left height: 1
Right height: 1
Heights EQUAL → Perfect tree with 2^1 - 1 = 1 node
```

**Check right subtree of 3 (null):**
```
null → 0 nodes
```

**Back to node 3:** 1 (itself) + 1 (left) + 0 (right) = **2 nodes**

**Back to root:** 1 (itself) + 3 (left subtree) + 2 (right subtree) = **6 nodes** ✅

### Why is this faster?

When we find a **perfect subtree**, we skip counting all its nodes individually — we just use the formula `2^h - 1`. In a complete binary tree, at **every level of recursion**, at least one of the two subtrees will be perfect! This means we only recurse on one side at each level, giving us **O(log²n)** time instead of O(n).

---

## How did we arrive at the Brute Force approach?

### Step 1: What do we need?

We just need the total count of nodes. The simplest way is to visit every node.

### Step 2: Recursive counting

```
function countNodes(node):
    if node is null → return 0
    return 1 + countNodes(node.left) + countNodes(node.right)
```

This is just: "Count me (1) + count my left subtree + count my right subtree."

### Why is this "brute force"?

It doesn't use the **complete binary tree** property at all. It works for ANY binary tree. For a complete binary tree, we can do better by skipping perfect subtrees using the height trick.

---

## Brute Force Approach

### Algorithm (Brute Force — Recursive)

```
function countNodes(root):
    if root is null → return 0
    leftCount  = countNodes(root.left)
    rightCount = countNodes(root.right)
    return 1 + leftCount + rightCount
```

Simple DFS: for each node, count left subtree + right subtree + 1 (the node itself).

### Code — Brute Force (JavaScript)

```javascript
var countNodes = function(root) {
    if (root === null) return 0;
    let leftCount = countNodes(root.left);
    let rightCount = countNodes(root.right);
    return 1 + leftCount + rightCount;
};
```

### Line-by-Line Code Explanation (Brute Force)

| Line | What it does |
|------|-------------|
| `var countNodes = function(root) {` | Define the main function that takes the root of the tree |
| `if (root === null) return 0` | Base case: an empty tree (null node) has 0 nodes |
| `let leftCount = countNodes(root.left)` | Recursively count all nodes in the left subtree |
| `let rightCount = countNodes(root.right)` | Recursively count all nodes in the right subtree |
| `return 1 + leftCount + rightCount` | Return the total: 1 for the current node + left subtree count + right subtree count |

---

## Dry Run (Brute Force): Example 1 — `root = [1, 2, 3, 4, 5, 6]`

Expected answer: **6**

```
        1
       / \
      2   3
     / \ /
    4  5 6
```

---

### 🟢 CALL: `countNodes(1)` — start at root

- Node `1` is NOT null
- Go left → need `countNodes(2)`

---

### 🟢 CALL: `countNodes(2)` — left child of root

- Node `2` is NOT null
- Go left → need `countNodes(4)`

---

### 🟢 CALL: `countNodes(4)` — left child of 2

- Node `4` is NOT null
- Go left → `countNodes(null)` → returns **0**
- `leftCount = 0`
- Go right → `countNodes(null)` → returns **0**
- `rightCount = 0`
- return `1 + 0 + 0` = **1**

---

### ⬅️ Back to `countNodes(2)`

- `leftCount = 1` (from node 4)
- Go right → need `countNodes(5)`

---

### 🟢 CALL: `countNodes(5)` — right child of 2

- Node `5` is NOT null
- Go left → `countNodes(null)` → returns **0**
- `leftCount = 0`
- Go right → `countNodes(null)` → returns **0**
- `rightCount = 0`
- return `1 + 0 + 0` = **1**

---

### ⬅️ Back to `countNodes(2)`

- `leftCount = 1` (from node 4)
- `rightCount = 1` (from node 5)
- return `1 + 1 + 1` = **3**

---

### ⬅️ Back to `countNodes(1)`

- `leftCount = 3` (from node 2's subtree)
- Go right → need `countNodes(3)`

---

### 🟢 CALL: `countNodes(3)` — right child of root

- Node `3` is NOT null
- Go left → need `countNodes(6)`

---

### 🟢 CALL: `countNodes(6)` — left child of 3

- Node `6` is NOT null
- Go left → `countNodes(null)` → returns **0**
- `leftCount = 0`
- Go right → `countNodes(null)` → returns **0**
- `rightCount = 0`
- return `1 + 0 + 0` = **1**

---

### ⬅️ Back to `countNodes(3)`

- `leftCount = 1` (from node 6)
- Go right → `countNodes(null)` → returns **0**
- `rightCount = 0`
- return `1 + 1 + 0` = **2**

---

### ⬅️ Back to `countNodes(1)`

- `leftCount = 3` (from node 2's subtree)
- `rightCount = 2` (from node 3's subtree)
- return `1 + 3 + 2` = **6**

---

**Final answer: `6`** ✅

### Summary of all calls (Example 1)

| Call | Node | leftCount | rightCount | Returns |
|------|------|-----------|------------|---------|
| `countNodes(4)` | 4 | 0 | 0 | 1 |
| `countNodes(5)` | 5 | 0 | 0 | 1 |
| `countNodes(2)` | 2 | 1 | 1 | 3 |
| `countNodes(6)` | 6 | 0 | 0 | 1 |
| `countNodes(3)` | 3 | 1 | 0 | 2 |
| `countNodes(1)` | 1 | 3 | 2 | **6** |

**Total nodes visited: 6** — every single node was visited.

---

## Dry Run (Brute Force): Example 2 — `root = []`

Expected answer: **0**

- `countNodes(null)` → returns **0** immediately

**Final answer: `0`** ✅

---

## Dry Run (Brute Force): Example 3 — `root = [1]`

Expected answer: **1**

- `countNodes(1)`:
  - `countNodes(null)` → 0
  - `countNodes(null)` → 0
  - return `1 + 0 + 0` = **1**

**Final answer: `1`** ✅

---

## Time and Space Complexity (Brute Force)

### Time Complexity: O(n)

**Why O(n)?**
- We visit **every node** in the tree exactly once
- At each node, we do O(1) work (one addition)
- Total: n nodes × O(1) = **O(n)**

This doesn't use the complete binary tree property at all — it's the same for ANY binary tree.

### Space Complexity: O(h) where h = height

- **Recursion stack:** O(h) where h = height of tree
  - Complete binary tree: h = log n → **O(log n)**
  - In the worst case for a general binary tree (skewed): h = n → O(n)
- **No extra data structures**
- For a complete binary tree: **O(log n)**

---

---

## Optimized Approach: Binary Search + Height Comparison

### Why is the brute force slow?

The brute force visits **every single node** to count them. But in a complete binary tree, large portions of the tree are guaranteed to be **perfect** (all levels fully filled). If we can detect a perfect subtree, we can compute its node count using a formula instead of visiting each node.

### The Key Insight

In a **complete binary tree**, if we measure:
- **Left height** = depth going down the leftmost path
- **Right height** = depth going down the rightmost path

If `leftHeight === rightHeight`, the tree is **perfect**, and has exactly `2^h - 1` nodes.

```
Perfect tree (leftHeight = rightHeight = 3):
        1
       / \
      2   3         leftHeight: 1→2→4 = 3
     / \ / \        rightHeight: 1→3→7 = 3
    4  5 6  7       Nodes = 2³ - 1 = 7
```

If they're NOT equal, we recurse on the left and right subtrees.

### Why does this work efficiently?

In a complete binary tree, at **each level of recursion**, one of the two subtrees is guaranteed to be **perfect**:

```
        1               Not perfect (leftH=3, rightH=2)
       / \              Recurse on both sides
      2   3
     / \ /
    4  5 6

Left subtree:          Right subtree:
      2                     3
     / \                   /
    4   5                 6
leftH=2, rightH=2       leftH=2, rightH=1
PERFECT! 2²-1 = 3      Not perfect → recurse again

                        Left:    Right:
                          6       null
                        leftH=1  → 0 nodes
                        rightH=1
                        PERFECT! 2¹-1 = 1
```

At each recursion level, at least one side is perfect (computed in O(log n) for height) and we only recurse on the other side. Since the tree has O(log n) levels, and computing height takes O(log n), total time = **O(log²n)**.

### Algorithm (Optimized)

```
function countNodes(root):
    if root is null → return 0

    leftHeight  = height going down leftmost path
    rightHeight = height going down rightmost path

    if leftHeight === rightHeight:
        // Perfect binary tree! Use formula
        return 2^leftHeight - 1

    // Not perfect — recurse on both subtrees
    return 1 + countNodes(root.left) + countNodes(root.right)
```

### Code — Optimized (JavaScript)

```javascript
var countNodes = function(root) {
    if (root === null) return 0;

    let leftHeight = 0;
    let rightHeight = 0;
    let left = root;
    let right = root;

    while (left !== null) {
        leftHeight++;
        left = left.left;
    }

    while (right !== null) {
        rightHeight++;
        right = right.right;
    }

    if (leftHeight === rightHeight) {
        return Math.pow(2, leftHeight) - 1;
    }

    return 1 + countNodes(root.left) + countNodes(root.right);
};
```

### Line-by-Line Code Explanation (Optimized)

| Line | What it does |
|------|-------------|
| `if (root === null) return 0` | Base case: null node has 0 nodes |
| `let leftHeight = 0` | Initialize left height counter |
| `let rightHeight = 0` | Initialize right height counter |
| `let left = root` | Pointer to traverse the leftmost path |
| `let right = root` | Pointer to traverse the rightmost path |
| `while (left !== null) { leftHeight++; left = left.left; }` | Go down the leftmost path, counting levels. After this loop, `leftHeight` = number of levels on the left side |
| `while (right !== null) { rightHeight++; right = right.right; }` | Go down the rightmost path, counting levels. After this loop, `rightHeight` = number of levels on the right side |
| `if (leftHeight === rightHeight)` | If both heights are equal, the tree is a **perfect binary tree** |
| `return Math.pow(2, leftHeight) - 1` | A perfect binary tree with height h has exactly `2^h - 1` nodes. We skip counting individual nodes! |
| `return 1 + countNodes(root.left) + countNodes(root.right)` | If NOT perfect, count: 1 (this node) + recursively count left subtree + recursively count right subtree. At least one of these recursive calls will immediately find a perfect subtree! |

### Why `2^h - 1`?

A perfect binary tree with h levels has:
- Level 1: 1 node
- Level 2: 2 nodes
- Level 3: 4 nodes
- ...
- Level h: 2^(h-1) nodes

Total = 1 + 2 + 4 + ... + 2^(h-1) = **2^h - 1**

```
h=1: 1 node       (2¹ - 1 = 1) ✅
h=2: 3 nodes      (2² - 1 = 3) ✅
h=3: 7 nodes      (2³ - 1 = 7) ✅
```

---

### Code — Optimized Iterative DFS (JavaScript)

Instead of using recursion, we can use an **explicit stack** to do the same DFS. At each node popped from the stack, we check if it's a perfect subtree. If yes, add `2^h - 1` to the count. If not, add 1 (for the current node) and push its children onto the stack.

```javascript
var countNodes = function(root) {
    if (root === null) return 0;

    let count = 0;
    let stack = [root];

    while (stack.length > 0) {
        let node = stack.pop();

        let leftHeight = 0;
        let rightHeight = 0;
        let left = node;
        let right = node;

        while (left !== null) {
            leftHeight++;
            left = left.left;
        }

        while (right !== null) {
            rightHeight++;
            right = right.right;
        }

        if (leftHeight === rightHeight) {
            count += Math.pow(2, leftHeight) - 1;
        } else {
            count += 1;
            if (node.right) stack.push(node.right);
            if (node.left) stack.push(node.left);
        }
    }

    return count;
};
```

### Line-by-Line Code Explanation (Iterative DFS)

| Line | What it does |
|------|-------------|
| `if (root === null) return 0` | Base case: empty tree has 0 nodes |
| `let count = 0` | Running total of nodes found so far |
| `let stack = [root]` | Initialize DFS stack with the root node |
| `while (stack.length > 0)` | Keep processing until the stack is empty |
| `let node = stack.pop()` | Pop the top node from the stack — this is standard DFS |
| `let leftHeight = 0` / `let left = node` | Set up to measure the leftmost path height from this node |
| `while (left !== null) { leftHeight++; left = left.left; }` | Walk all the way down the leftmost path, counting levels |
| `let rightHeight = 0` / `let right = node` | Set up to measure the rightmost path height from this node |
| `while (right !== null) { rightHeight++; right = right.right; }` | Walk all the way down the rightmost path, counting levels |
| `if (leftHeight === rightHeight)` | If heights match, this subtree is a **perfect binary tree** |
| `count += Math.pow(2, leftHeight) - 1` | Add all nodes in this perfect subtree using the formula — **no need to visit them individually!** |
| `else { count += 1; ... }` | If NOT perfect, count this node (1) and push children for further processing |
| `if (node.right) stack.push(node.right)` | Push right child first so left child gets processed first (DFS left-to-right order) |
| `if (node.left) stack.push(node.left)` | Push left child — it will be popped first (LIFO) |
| `return count` | Return the total count after all nodes/subtrees are processed |

> [!NOTE]
> We push `right` before `left` onto the stack because a stack is LIFO (Last In, First Out). Pushing left last means it gets popped first, so we process the left subtree before the right — matching the order of the recursive version.

---

## Dry Run (Iterative DFS): Example 1 — `root = [1, 2, 3, 4, 5, 6]`

Expected answer: **6**

```
        1
       / \
      2   3
     / \ /
    4  5 6
```

`count = 0`, `stack = [1]`

---

### Iteration 1: Pop node `1`

**Compute left height:**
- `left = 1` → `leftHeight = 1`, `left = 2`
- `left = 2` → `leftHeight = 2`, `left = 4`
- `left = 4` → `leftHeight = 3`, `left = null`
- `leftHeight = 3`

**Compute right height:**
- `right = 1` → `rightHeight = 1`, `right = 3`
- `right = 3` → `rightHeight = 2`, `right = null`
- `rightHeight = 2`

**Check:** `3 !== 2` → NOT perfect
- `count += 1` → `count = 1`
- Push right child `3`, then left child `2`
- `stack = [3, 2]`

---

### Iteration 2: Pop node `2`

```
      2
     / \
    4   5
```

**Compute left height:**
- `left = 2` → `leftHeight = 1`, `left = 4`
- `left = 4` → `leftHeight = 2`, `left = null`
- `leftHeight = 2`

**Compute right height:**
- `right = 2` → `rightHeight = 1`, `right = 5`
- `right = 5` → `rightHeight = 2`, `right = null`
- `rightHeight = 2`

**Check:** `2 === 2` → **PERFECT TREE!** 🎉
- `count += 2² - 1 = 3` → `count = 1 + 3 = 4`
- No children pushed — entire subtree counted with formula!
- `stack = [3]`

---

### Iteration 3: Pop node `3`

```
    3
   /
  6
```

**Compute left height:**
- `left = 3` → `leftHeight = 1`, `left = 6`
- `left = 6` → `leftHeight = 2`, `left = null`
- `leftHeight = 2`

**Compute right height:**
- `right = 3` → `rightHeight = 1`, `right = null`
- `rightHeight = 1`

**Check:** `2 !== 1` → NOT perfect
- `count += 1` → `count = 4 + 1 = 5`
- Push left child `6` (no right child)
- `stack = [6]`

---

### Iteration 4: Pop node `6`

```
  6
```

**Compute left height:**
- `left = 6` → `leftHeight = 1`, `left = null`
- `leftHeight = 1`

**Compute right height:**
- `right = 6` → `rightHeight = 1`, `right = null`
- `rightHeight = 1`

**Check:** `1 === 1` → **PERFECT TREE!** 🎉
- `count += 2¹ - 1 = 1` → `count = 5 + 1 = 6`
- `stack = []` → empty, loop ends

---

**Final answer: `count = 6`** ✅

### Summary of all iterations (Iterative DFS — Example 1)

| Iteration | Node Popped | leftH | rightH | Perfect? | Action | count after | Stack after |
|-----------|-------------|-------|--------|----------|--------|-------------|-------------|
| 1 | 1 | 3 | 2 | ❌ | +1, push 3, 2 | 1 | [3, 2] |
| 2 | 2 | 2 | 2 | ✅ | +3 (formula) | 4 | [3] |
| 3 | 3 | 2 | 1 | ❌ | +1, push 6 | 5 | [6] |
| 4 | 6 | 1 | 1 | ✅ | +1 (formula) | **6** | [] |

Only **4 iterations** — nodes 4 and 5 were never visited individually!

---

## Dry Run (Iterative DFS): Example 2 — `root = []`

Expected answer: **0**

- `root === null` → return **0** immediately

**Final answer: `0`** ✅

---

## Dry Run (Iterative DFS): Example 3 — `root = [1]`

Expected answer: **1**

`count = 0`, `stack = [1]`

### Iteration 1: Pop node `1`

- `leftHeight = 1`, `rightHeight = 1`
- `1 === 1` → **PERFECT!**
- `count += 2¹ - 1 = 1` → `count = 1`
- `stack = []` → empty, loop ends

**Final answer: `count = 1`** ✅

---

## Dry Run (Recursive Optimized): Example 1 — `root = [1, 2, 3, 4, 5, 6]`

Expected answer: **6**

```
        1
       / \
      2   3
     / \ /
    4  5 6
```

---

### 🟢 CALL 1: `countNodes(1)` — start at root

**Compute left height:**
- `left = 1` → `leftHeight = 1`, `left = 2`
- `left = 2` → `leftHeight = 2`, `left = 4`
- `left = 4` → `leftHeight = 3`, `left = null`
- Loop ends → `leftHeight = 3`

**Compute right height:**
- `right = 1` → `rightHeight = 1`, `right = 3`
- `right = 3` → `rightHeight = 2`, `right = null` (node 3 has no right child!)
- Loop ends → `rightHeight = 2`

**Check:** `leftHeight (3) !== rightHeight (2)` → NOT a perfect tree

**Recurse:** `return 1 + countNodes(root.left) + countNodes(root.right)`

→ Need `countNodes(2)` and `countNodes(3)`

---

### 🟢 CALL 2: `countNodes(2)` — left subtree

```
      2
     / \
    4   5
```

**Compute left height:**
- `left = 2` → `leftHeight = 1`, `left = 4`
- `left = 4` → `leftHeight = 2`, `left = null`
- `leftHeight = 2`

**Compute right height:**
- `right = 2` → `rightHeight = 1`, `right = 5`
- `right = 5` → `rightHeight = 2`, `right = null`
- `rightHeight = 2`

**Check:** `leftHeight (2) === rightHeight (2)` → **PERFECT TREE!** 🎉

**Return:** `2^2 - 1 = 4 - 1 =` **3**

We just counted 3 nodes WITHOUT visiting nodes 4 and 5 individually!

---

### 🟢 CALL 3: `countNodes(3)` — right subtree

```
    3
   /
  6
```

**Compute left height:**
- `left = 3` → `leftHeight = 1`, `left = 6`
- `left = 6` → `leftHeight = 2`, `left = null`
- `leftHeight = 2`

**Compute right height:**
- `right = 3` → `rightHeight = 1`, `right = null` (node 3 has no right child)
- `rightHeight = 1`

**Check:** `leftHeight (2) !== rightHeight (1)` → NOT perfect

**Recurse:** `return 1 + countNodes(3.left) + countNodes(3.right)`

→ Need `countNodes(6)` and `countNodes(null)`

---

### 🟢 CALL 4: `countNodes(6)` — left child of 3

```
  6
```

**Compute left height:**
- `left = 6` → `leftHeight = 1`, `left = null`
- `leftHeight = 1`

**Compute right height:**
- `right = 6` → `rightHeight = 1`, `right = null`
- `rightHeight = 1`

**Check:** `leftHeight (1) === rightHeight (1)` → **PERFECT TREE!** 🎉

**Return:** `2^1 - 1 = 2 - 1 =` **1**

---

### 🟢 CALL 5: `countNodes(null)` — right child of 3

- `root === null` → return **0**

---

### ⬅️ Back to CALL 3: `countNodes(3)`

- `return 1 + 1 + 0 =` **2**

---

### ⬅️ Back to CALL 1: `countNodes(1)`

- `return 1 + 3 + 2 =` **6**

---

**Final answer: `6`** ✅

### Summary of all calls (Example 1)

| Call | Node | leftH | rightH | Perfect? | Returns | How |
|------|------|-------|--------|----------|---------|-----|
| 2 | 2 | 2 | 2 | ✅ Yes | **3** | `2² - 1 = 3` (skipped nodes 4, 5!) |
| 4 | 6 | 1 | 1 | ✅ Yes | **1** | `2¹ - 1 = 1` |
| 5 | null | — | — | — | **0** | Base case |
| 3 | 3 | 2 | 1 | ❌ No | **2** | `1 + 1 + 0` |
| 1 | 1 | 3 | 2 | ❌ No | **6** | `1 + 3 + 2` |

**Nodes where we computed height:** 1, 2, 3, 6 → only **4 nodes** involved (vs 6 in brute force). And for node 2's subtree, we used the formula to skip individual counting!

---

## Dry Run (Optimized): Example 2 — `root = []`

Expected answer: **0**

- `countNodes(null)` → `root === null` → return **0**

**Final answer: `0`** ✅

---

## Dry Run (Optimized): Example 3 — `root = [1]`

Expected answer: **1**

### 🟢 CALL: `countNodes(1)`

**Compute left height:**
- `left = 1` → `leftHeight = 1`, `left = null`
- `leftHeight = 1`

**Compute right height:**
- `right = 1` → `rightHeight = 1`, `right = null`
- `rightHeight = 1`

**Check:** `leftHeight (1) === rightHeight (1)` → **PERFECT TREE!** 🎉

**Return:** `2^1 - 1 = 2 - 1 =` **1**

**Final answer: `1`** ✅

---

## Time and Space Complexity (Optimized)

### Time Complexity: O(log²n)

**Why O(log²n)?**

Let's break it down:

1. **Height computation:** At each node we visit, we compute left and right heights by traversing down the leftmost/rightmost paths. Each path has at most `log n` nodes (since a complete binary tree has height `log n`). So height computation takes **O(log n)** per node.

2. **How many nodes do we visit?** At each recursive call, at least one of the two subtrees will be a perfect tree (because the tree is complete). The perfect subtree returns immediately with the formula. We only recurse into the **non-perfect** subtree. This means at each level of recursion, we only go deeper on ONE side. Since the tree has `log n` levels, we make at most **O(log n)** recursive calls.

3. **Total:** O(log n) recursive calls × O(log n) height computation per call = **O(log²n)**

**Why is at least one subtree always perfect?**

In a complete binary tree, the "boundary" between filled and unfilled is only on ONE side:

```
        1              The left subtree of 1 is PERFECT (all levels filled)
       / \             The right subtree is where the "gap" is
      2   3
     / \ /
    4  5 6

OR:
        1              The right subtree of 1 is PERFECT
       / \             The left subtree has the "gap"
      2   3
     / \ / \
    4  5 6  7
   /
  8
```

At every level of recursion, one side is complete and perfect, one side might not be.

### Space Complexity: O(log n)

- **Recursion stack:** O(log n) — we recurse at most `log n` levels deep
- A complete binary tree always has height `log n`, so the recursion depth is bounded
- **No extra data structures** — just a few variables for height computation
- **Total: O(log n)**

---

## Complexity Comparison — All Approaches

| Approach | Time Complexity | Space Complexity |
|---|---|---|
| Brute Force (count every node via DFS) | O(n) | O(log n) |
| **Optimized (Height comparison + formula)** | **O(log²n)** | **O(log n)** |

> Where `n` = total number of nodes in the tree, and the height of a complete binary tree is always `log n`.

**Why brute force is O(n):**
- Visits every single node once — doesn't use the complete binary tree property at all

**Why optimized is O(log²n):**
- Only recurses on one side at each level → O(log n) recursive calls
- Each call computes height in O(log n) → O(log n) × O(log n) = O(log²n)

**How much faster is O(log²n) vs O(n)?**

| n (nodes) | O(n) | O(log²n) | Speedup |
|-----------|------|----------|---------|
| 1,000 | 1,000 | ~100 | 10× |
| 10,000 | 10,000 | ~169 | 59× |
| 50,000 | 50,000 | ~240 | 208× |
| 1,000,000 | 1,000,000 | ~400 | 2,500× |

---

### Summary: The Core Idea

| Concept | Explanation |
|---|---|
| **Problem** | Count nodes in a complete binary tree |
| **Key insight** | In a complete binary tree, if leftmost height = rightmost height, it's a perfect tree → use formula `2^h - 1` |
| **Brute force** | Simple DFS counting every node → O(n) |
| **Optimized** | Check if subtree is perfect (O(log n)), if yes use formula, else recurse → O(log²n) |
| **Why it works** | At each recursion level, at least one subtree is perfect → we only recurse on one side |
| **Key difference** | Brute force visits all n nodes; optimized skips entire perfect subtrees using math |