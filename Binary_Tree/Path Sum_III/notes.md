### [Path Sum III: LeetCode 437](https://leetcode.com/problems/path-sum-iii/description/)

---

### Reading Notes:
--- Read and implement both brute force(recursive) and optimized(recursive) solutions.
--- Read iterative solution only if time permits.



## Understanding the Problem

We are given the `root` of a binary tree and an integer `targetSum`. We need to return the **number of paths** where the sum of values along the path equals `targetSum`.

**Key rules:**
- The path does **NOT** need to start at the root
- The path does **NOT** need to end at a leaf
- The path must go **downwards** only (parent → child)

> [!IMPORTANT]
> A "path" here is any consecutive sequence of nodes going downward. It can start at ANY node and end at ANY node below it. This is NOT restricted to root-to-leaf paths.

---

## Key Definitions

| Term | Definition |
|------|-----------|
| **Path** | A consecutive sequence of nodes going from parent to child |
| **Downward path** | A path that only moves from parent to child (never upward) |
| **Path sum** | The sum of all node values along a path |
| **targetSum** | The target value we want the path sum to equal |

**Constraints:**
- Number of nodes: `[0, 1000]`
- Node values: `[-10^9, 10^9]`
- targetSum: `[-1000, 1000]`

---

## LeetCode Examples Explained

### Example 1: `root = [10,5,-3,3,2,null,11,3,-2,null,1]`, `targetSum = 8` → Output: `3`

```
          10
         /  \
        5    -3
       / \     \
      3   2    11
     / \   \
    3  -2   1
```

Let's find all downward paths that sum to 8:

| Path | Sum | Valid? |
|------|-----|--------|
| 5 → 3 | 5 + 3 = 8 | **Yes ✅** |
| 5 → 2 → 1 | 5 + 2 + 1 = 8 | **Yes ✅** |
| -3 → 11 | -3 + 11 = 8 | **Yes ✅** |

Total valid paths: **3** ✅

---

### Example 2: `root = [5,4,8,11,null,13,4,7,2,null,null,5,1]`, `targetSum = 22` → Output: `3`

```
          5
         / \
        4    8
       /    / \
     11   13    4
    / \        / \
   7   2      5   1
```

Let's find all downward paths that sum to 22:

| Path | Sum | Valid? |
|------|-----|--------|
| 5 → 4 → 11 → 2 | 5 + 4 + 11 + 2 = 22 | **Yes ✅** |
| 4 → 11 → 7 | 4 + 11 + 7 = 22 | **Yes ✅** |
| 5 → 8 → 4 → 5 | 5 + 8 + 4 + 5 = 22 | **Yes ✅** |

Total valid paths: **3** ✅

---

## Building Intuition

The challenge: paths can start and end **anywhere** (as long as they go downward). How do we find ALL such paths?

**Naive thinking**: "For each node, try starting a path from it and go downward, checking if any path sums to targetSum."

This gives us two nested operations:
1. **Outer traversal**: Visit every node (potential start of a path)
2. **Inner traversal**: From each start node, explore all downward paths and count valid ones

```
For a simplified tree:
          10
         /  \
        5    -3
       / \     \
      3   2    11

Start at 10: try paths 10, 10→5, 10→5→3, 10→5→2, 10→-3, 10→-3→11
Start at 5:  try paths 5, 5→3, 5→2
Start at -3: try paths -3, -3→11
Start at 3:  try path 3
Start at 2:  try path 2
Start at 11: try path 11
```

This is exactly our **brute force** approach: for each node, count all downward paths starting from it.

Can we do better? Yes — using **prefix sums**! Instead of restarting from every node, we track cumulative sums from the root and use a hashmap to find valid subpaths in O(1). This is our **optimized** approach.

---

## Brute Force Approach (DFS from Every Node)

### The Idea

Two-level recursion:
1. **`pathSum(node, targetSum)`**: Traverse every node in the tree (outer DFS)
2. **`countPaths(node, remainingSum)`**: From a given start node, count all downward paths that sum to targetSum (inner DFS)

### Algorithm

```
function pathSum(root, targetSum):
    if root is null → return 0

    // Count paths starting from this node
    // + count paths starting from any node in left subtree
    // + count paths starting from any node in right subtree
    return countPaths(root, targetSum)
         + pathSum(root.left, targetSum)
         + pathSum(root.right, targetSum)

function countPaths(node, remainingSum):
    if node is null → return 0

    count = 0
    if node.val == remainingSum → count = 1    // Found a valid path!

    // Continue downward — there might be more valid paths below
    // (because nodes can have negative values!)
    count += countPaths(node.left, remainingSum - node.val)
    count += countPaths(node.right, remainingSum - node.val)

    return count
```

> [!NOTE]
> Why don't we stop when `node.val === remainingSum`? Because nodes can have **negative values**! A path like `5 → 3 → (-3) → 3` sums to 8, so even after finding a match, there may be more valid paths extending further down.

### Code — Brute Force (JavaScript)

```javascript
var pathSum = function(root, targetSum) {
    if (root === null) return 0;

    return countPaths(root, targetSum) + pathSum(root.left, targetSum) + pathSum(root.right, targetSum);
};

var countPaths = function(node, remainingSum) {
    if (node === null) return 0;

    let count = 0;
    if (node.val === remainingSum) count = 1;

    count += countPaths(node.left, remainingSum - node.val);
    count += countPaths(node.right, remainingSum - node.val);

    return count;
};
```

### Line-by-Line Code Explanation

| Line | Code | Explanation |
|------|------|-------------|
| 1 | `var pathSum = function(root, targetSum)` | Main function — traverses every node as a potential path start |
| 2 | `if (root === null) return 0;` | Base case: empty tree has no paths |
| 3 | `return countPaths(root, targetSum) + ...` | Count paths starting HERE + paths starting from any node in left subtree + right subtree |
| 4 | `pathSum(root.left, targetSum)` | Recursively try every node in left subtree as a start point |
| 5 | `pathSum(root.right, targetSum)` | Recursively try every node in right subtree as a start point |
| 6 | `var countPaths = function(node, remainingSum)` | Helper: counts all downward paths from `node` where values sum to the original targetSum |
| 7 | `if (node === null) return 0;` | Base case: null node means no more path to extend |
| 8 | `let count = 0;` | Initialize count for paths from this starting point |
| 9 | `if (node.val === remainingSum) count = 1;` | If current node value equals remaining sum, this single node completes a valid path |
| 10 | `count += countPaths(node.left, remainingSum - node.val);` | Continue searching left — subtract current value from remaining |
| 11 | `count += countPaths(node.right, remainingSum - node.val);` | Continue searching right — subtract current value from remaining |
| 12 | `return count;` | Return total valid paths found from this starting node downward |

### Brute Force — Iterative Version (Using Two Stacks)

```javascript
var pathSum = function(root, targetSum) {
    if (root === null) return 0;

    let totalCount = 0;
    let outerStack = [root];

    while (outerStack.length > 0) {
        let startNode = outerStack.pop();

        // Count paths starting from this node (inner DFS)
        let innerStack = [[startNode, targetSum]];
        while (innerStack.length > 0) {
            let [node, remaining] = innerStack.pop();
            if (node.val === remaining) totalCount++;
            if (node.left) innerStack.push([node.left, remaining - node.val]);
            if (node.right) innerStack.push([node.right, remaining - node.val]);
        }

        // Push children for outer traversal
        if (startNode.left) outerStack.push(startNode.left);
        if (startNode.right) outerStack.push(startNode.right);
    }

    return totalCount;
};
```

### Line-by-Line Code Explanation (Iterative)

| Line | Code | Explanation |
|------|------|-------------|
| 1 | `if (root === null) return 0;` | Edge case: empty tree |
| 2 | `let totalCount = 0;` | Accumulator for total valid paths |
| 3 | `let outerStack = [root];` | Outer stack: visits every node as a potential path start |
| 4 | `while (outerStack.length > 0)` | Outer loop: iterate over all nodes |
| 5 | `let startNode = outerStack.pop();` | Pick a node to be the starting point of paths |
| 6 | `let innerStack = [[startNode, targetSum]];` | Inner stack: explores all downward paths from startNode. Stores `[node, remainingSum]` |
| 7 | `while (innerStack.length > 0)` | Inner loop: explore all downward paths from startNode |
| 8 | `let [node, remaining] = innerStack.pop();` | Pop a node and the remaining sum still needed |
| 9 | `if (node.val === remaining) totalCount++;` | If this node's value exactly matches remaining, found a valid path! |
| 10 | `if (node.left) innerStack.push([node.left, remaining - node.val]);` | Continue path leftward with updated remaining sum |
| 11 | `if (node.right) innerStack.push([node.right, remaining - node.val]);` | Continue path rightward with updated remaining sum |
| 12 | `if (startNode.left) outerStack.push(startNode.left);` | Push left child for outer traversal (it becomes a start point later) |
| 13 | `if (startNode.right) outerStack.push(startNode.right);` | Push right child for outer traversal |
| 14 | `return totalCount;` | Return total count of all valid paths |

---

## Dry Run (Brute Force): Example 1 — `root = [10,5,-3,3,2,null,11,3,-2,null,1]`, `targetSum = 8`

Expected answer: **3**

```
          10
         /  \
        5    -3
       / \     \
      3   2    11
     / \   \
    3  -2   1
```

The outer `pathSum` visits every node. For each node, `countPaths` explores all downward paths from it.

---

### 🟢 Starting from node 10: `countPaths(10, 8)`

| Path explored | Running sum | Remaining needed | Match? |
|--------------|-------------|------------------|--------|
| 10 | 10 | 8 - 10 = -2 | No |
| 10 → 5 | 15 | -2 - 5 = -7 | No |
| 10 → 5 → 3 | 18 | -7 - 3 = -10 | No |
| 10 → 5 → 3 → 3 | 21 | -10 - 3 = -13 | No |
| 10 → 5 → 3 → -2 | 16 | -10 - (-2) = -8 | No |
| 10 → 5 → 2 | 17 | -7 - 2 = -9 | No |
| 10 → 5 → 2 → 1 | 18 | -9 - 1 = -10 | No |
| 10 → -3 | 7 | -2 - (-3) = 1 | No |
| 10 → -3 → 11 | 18 | 1 - 11 = -10 | No |

**Paths found from node 10: 0**

---

### 🟢 Starting from node 5: `countPaths(5, 8)`

| Path explored | Running sum | Remaining needed | Match? |
|--------------|-------------|------------------|--------|
| 5 | 5 | 8 - 5 = 3 | No |
| 5 → 3 | 8 | 3 - 3 = 0 | **remaining was 3 and node.val is 3 → YES ✅** |
| 5 → 3 → 3 | 11 | 0 - 3 = -3 | No |
| 5 → 3 → -2 | 6 | 0 - (-2) = 2 | No |
| 5 → 2 | 7 | 3 - 2 = 1 | No |
| 5 → 2 → 1 | 8 | 1 - 1 = 0 | **remaining was 1 and node.val is 1 → YES ✅** |

**Paths found from node 5: 2** 🎯 (paths: `5→3` and `5→2→1`)

---

### 🟢 Starting from node -3: `countPaths(-3, 8)`

| Path explored | Running sum | Remaining needed | Match? |
|--------------|-------------|------------------|--------|
| -3 | -3 | 8 - (-3) = 11 | No |
| -3 → 11 | 8 | 11 - 11 = 0 | **remaining was 11 and node.val is 11 → YES ✅** |

**Paths found from node -3: 1** 🎯 (path: `-3→11`)

---

### 🟢 Starting from remaining nodes

| Start node | Paths explored | Any match? | Count |
|-----------|---------------|------------|-------|
| 3 (child of 5) | 3, 3→3, 3→-2 | No (sums: 3, 6, 1) | 0 |
| 2 | 2, 2→1 | No (sums: 2, 3) | 0 |
| 11 | 11 | No (sum: 11 ≠ 8) | 0 |
| 3 (leaf) | 3 | No (sum: 3 ≠ 8) | 0 |
| -2 (leaf) | -2 | No (sum: -2 ≠ 8) | 0 |
| 1 (leaf) | 1 | No (sum: 1 ≠ 8) | 0 |

---

### Final Tally (Example 1)

| Start node | Paths found |
|-----------|-------------|
| 10 | 0 |
| 5 | **2** (5→3, 5→2→1) |
| -3 | **1** (-3→11) |
| 3 (child of 5) | 0 |
| 2 | 0 |
| 11 | 0 |
| 3 (leaf) | 0 |
| -2 | 0 |
| 1 | 0 |
| **Total** | **3 ✅** |

---

## Dry Run (Brute Force): Example 2 — `root = [5,4,8,11,null,13,4,7,2,null,null,5,1]`, `targetSum = 22`

Expected answer: **3**

```
          5
         / \
        4    8
       /    / \
     11   13    4
    / \        / \
   7   2      5   1
```

---

### 🟢 Starting from node 5 (root): `countPaths(5, 22)`

| Path explored | Running sum | Match? |
|--------------|-------------|--------|
| 5 | 5 | No (remaining: 17) |
| 5 → 4 → 11 → 7 | 27 | No |
| 5 → 4 → 11 → 2 | 22 | **remaining was 6, node.val is 2... let me trace properly** |

Let me trace `countPaths` properly:
- `countPaths(5, 22)`: 5 ≠ 22 → go left `countPaths(4, 17)`, go right `countPaths(8, 17)`
  - `countPaths(4, 17)`: 4 ≠ 17 → go left `countPaths(11, 13)`
    - `countPaths(11, 13)`: 11 ≠ 13 → go left `countPaths(7, 2)`, go right `countPaths(2, 2)`
      - `countPaths(7, 2)`: 7 ≠ 2 → leaves, return **0**
      - `countPaths(2, 2)`: 2 === 2 → **count = 1** 🎯 Path: `5→4→11→2`
        - leaves, return **1**
    - returns 0 + 1 = **1**
  - returns **1**
  - `countPaths(8, 17)`: 8 ≠ 17 → go left `countPaths(13, 9)`, go right `countPaths(4, 9)`
    - `countPaths(13, 9)`: 13 ≠ 9 → leaves, return **0**
    - `countPaths(4, 9)`: 4 ≠ 9 → go left `countPaths(5, 5)`, go right `countPaths(1, 5)`
      - `countPaths(5, 5)`: 5 === 5 → **count = 1** 🎯 Path: `5→8→4→5`
        - leaves, return **1**
      - `countPaths(1, 5)`: 1 ≠ 5 → leaves, return **0**
    - returns 1 + 0 = **1**
  - returns 0 + 1 = **1**
- Total from root: 1 + 1 = **2**

**Paths found from root 5: 2** (paths: `5→4→11→2` and `5→8→4→5`)

---

### 🟢 Starting from node 4: `countPaths(4, 22)`

- `countPaths(4, 22)`: 4 ≠ 22 → go left `countPaths(11, 18)`
  - `countPaths(11, 18)`: 11 ≠ 18 → go left `countPaths(7, 7)`, go right `countPaths(2, 7)`
    - `countPaths(7, 7)`: 7 === 7 → **count = 1** 🎯 Path: `4→11→7`
      - leaves, return **1**
    - `countPaths(2, 7)`: 2 ≠ 7 → leaves, return **0**
  - returns 1 + 0 = **1**
- returns **1**

**Paths found from node 4: 1** 🎯 (path: `4→11→7`)

---

### 🟢 Starting from remaining nodes

| Start node | Best path sum attempts | Any match? | Count |
|-----------|----------------------|------------|-------|
| 8 | 8→13=21, 8→4→5=17, 8→4→1=13 | No | 0 |
| 11 | 11→7=18, 11→2=13 | No | 0 |
| 13 | 13 | No | 0 |
| 4 (right child of 8) | 4→5=9, 4→1=5 | No | 0 |
| 7 | 7 | No | 0 |
| 2 | 2 | No | 0 |
| 5 (leaf) | 5 | No | 0 |
| 1 | 1 | No | 0 |

---

### Final Tally (Example 2)

| Start node | Paths found |
|-----------|-------------|
| 5 (root) | **2** (5→4→11→2, 5→8→4→5) |
| 4 | **1** (4→11→7) |
| All others | 0 |
| **Total** | **3 ✅** |

---

### Time and Space Complexity (Brute Force)

**Time Complexity: O(n²) worst case, O(n·log n) best case**

How did we arrive at this?
- The outer `pathSum` visits every node → O(n)
- For each node, `countPaths` explores all nodes below it
- In the **worst case** (skewed tree / linked list): each node has up to n nodes below it → O(n) per call → Total: O(n × n) = **O(n²)**
- In the **best case** (balanced tree): each node has at most O(log n) nodes below it → O(n × log n) = **O(n·log n)**

**Space Complexity: O(h)** where h = height of tree
- The recursion stack depth is at most the height of the tree
  - Balanced tree: O(log n)
  - Skewed tree: O(n)
- Note: `pathSum` and `countPaths` share the same call stack. At any point, we're going at most h levels deep for `pathSum`, and from there, at most h levels deep for `countPaths`. So the total depth is O(h).

---

## How did we arrive at the Optimized approach?

The brute force is O(n²) because for **every** node, we re-explore all nodes below it. We're doing redundant work!

**Key Insight — Prefix Sums:**

Think about it differently. Instead of asking "does any path starting here sum to targetSum?", we can ask:

> "On the current root-to-node path, is there a subpath ending at the current node that sums to targetSum?"

This is exactly the **prefix sum** trick used in arrays!

```
Array analogy:
  Array:      [10, 5, 3, -2, 1]
  Prefix sum: [10, 15, 18, 16, 17]

  To find a subarray summing to 8:
  Check if (currentPrefixSum - 8) exists in previous prefix sums.
  At index 2: prefixSum = 18, 18 - 8 = 10 ✓ (exists at index 0)
  → Subarray from index 1 to 2: [5, 3] sums to 8!

Tree analogy:
  Path from root: 10 → 5 → 3
  Prefix sums:    10,  15,  18

  At node 3: prefixSum = 18, 18 - 8 = 10 → exists!
  → Subpath from node 5 to node 3: [5, 3] sums to 8!
```

**The trick**: As we DFS, maintain a **hashmap** of all prefix sums on the current root-to-node path. At each node:
1. Compute `currentSum` (sum from root to this node)
2. Check if `currentSum - targetSum` exists in the map → if yes, there's a valid subpath ending here
3. Add `currentSum` to the map
4. Recurse into children
5. **Backtrack**: Remove `currentSum` from the map (because we're leaving this path)

Why initialize with `{0: 1}`? If `currentSum` itself equals `targetSum`, then `currentSum - targetSum = 0`, and we need `0` in our map to count this path (which starts from the root).

---

## 🧠 Understanding Prefix Sums on Trees — Visual Walkthrough

Before looking at the algorithm, let's build the concept **from scratch** using a simple example.

### Step 1: What is a "prefix sum" on a tree?

On a tree, a **prefix sum** at any node = sum of all values from the **root** down to that node.

```
          10          Prefix sums:
         /  \
        5    -3       prefix(10) = 10
       / \     \      prefix(5)  = 10 + 5 = 15
      3   2    11     prefix(-3) = 10 + (-3) = 7
     / \   \          prefix(3)  = 10 + 5 + 3 = 18
    3  -2   1         prefix(2)  = 10 + 5 + 2 = 17
                      prefix(11) = 10 + (-3) + 11 = 18
                      prefix(3 leaf)  = 10 + 5 + 3 + 3 = 21
                      prefix(-2) = 10 + 5 + 3 + (-2) = 16
                      prefix(1)  = 10 + 5 + 2 + 1 = 18
```

### Step 2: How do prefix sums help find subpath sums?

This is the **key idea**. Let's use a straight path to make it crystal clear.

Imagine walking from root down to node `1`:

```
    10  →  5  →  2  →  1
```

The prefix sums along this path are:

```
    Node:        10    5    2    1
    Prefix sum:  10   15   17   18
```

Now, say `targetSum = 8`. We want to find a **contiguous subpath** that sums to 8.

Any subpath along this path can be described as:

```
    Full path from root to current node:  10 → 5 → 2 → 1  (sum = 18)
    Minus some prefix from the root:      10               (sum = 10)
    ─────────────────────────────────────────────────────────
    Remaining subpath:                         5 → 2 → 1   (sum = 8) ✅
```

In formula terms:

```
    prefix(current) - prefix(some ancestor) = subpath sum

    18 - 10 = 8 ✅
```

So to find if a subpath ending at the current node sums to `targetSum`, we ask:

```
    Does (currentSum - targetSum) exist as a prefix sum of some ancestor?

    currentSum - targetSum = 18 - 8 = 10
    Is 10 a prefix sum we've seen? YES (at node 10)!
    → There's a subpath from node 5 to node 1 that sums to 8!
```

**That's the entire trick.** We DON'T need to try every starting node. We just check one hashmap lookup!

### Step 3: Walking through the full tree (targetSum = 8)

Let's DFS through the tree, maintaining a `prefixMap` that tracks all prefix sums on the **current root-to-node path**.

```
          10
         /  \
        5    -3
       / \     \
      3   2    11
```

**Start**: `prefixMap = {0: 1}`, `currentSum = 0`

> Why `{0: 1}`? This handles the case where a path **starting from the root** sums to targetSum. Example: if currentSum = 8, then currentSum - targetSum = 0. We need 0 in the map!

---

**Visit node 10**: `currentSum = 10`

```
    Current path from root: [10]
    prefixMap BEFORE check: {0: 1}

    Question: Is (10 - 8) = 2 in the map?  → NO ❌
    → No subpath ending at node 10 sums to 8

    Add 10 to map: prefixMap = {0: 1, 10: 1}
    Go left → node 5
```

---

**Visit node 5**: `currentSum = 15`

```
    Current path from root: [10, 5]
    prefixMap BEFORE check: {0: 1, 10: 1}

    Question: Is (15 - 8) = 7 in the map?  → NO ❌
    → No subpath ending at node 5 sums to 8

    Add 15 to map: prefixMap = {0: 1, 10: 1, 15: 1}
    Go left → node 3
```

---

**Visit node 3 (child of 5)**: `currentSum = 18`

```
    Current path from root: [10, 5, 3]
    prefixMap BEFORE check: {0: 1, 10: 1, 15: 1}

    Question: Is (18 - 8) = 10 in the map?  → YES ✅ (count = 1)

    What does this mean visually?
    ┌─────────────────────────────────────────┐
    │ Full path:   10 → 5 → 3  (sum = 18)    │
    │ Remove prefix with sum 10: just [10]    │
    │ Remaining:        5 → 3  (sum = 8) ✅   │
    │                                         │
    │ Found path: 5 → 3 = 8 🎯               │
    └─────────────────────────────────────────┘

    Add 18 to map: prefixMap = {0: 1, 10: 1, 15: 1, 18: 1}
```

---

**Visit node 2 (right child of 5)**: But first, we must **backtrack** from node 3!

```
    BACKTRACK from node 3:
    Remove 18 from map: prefixMap = {0: 1, 10: 1, 15: 1}
    (We're no longer on the path through node 3)
```

Now visit node 2: `currentSum = 15 + 2 = 17`

```
    Current path from root: [10, 5, 2]
    prefixMap BEFORE check: {0: 1, 10: 1, 15: 1}

    Question: Is (17 - 8) = 9 in the map?  → NO ❌
    Add 17 to map: prefixMap = {0: 1, 10: 1, 15: 1, 17: 1}
```

---

**Visit node -3 (right child of 10)**: First backtrack from 2 and 5.

```
    BACKTRACK from node 2: remove 17
    BACKTRACK from node 5: remove 15
    prefixMap = {0: 1, 10: 1}
```

Now visit -3: `currentSum = 10 + (-3) = 7`

```
    Current path from root: [10, -3]
    prefixMap BEFORE check: {0: 1, 10: 1}

    Question: Is (7 - 8) = -1 in the map?  → NO ❌
    Add 7 to map: prefixMap = {0: 1, 10: 1, 7: 1}
```

---

**Visit node 11 (child of -3)**: `currentSum = 7 + 11 = 18`

```
    Current path from root: [10, -3, 11]
    prefixMap BEFORE check: {0: 1, 10: 1, 7: 1}

    Question: Is (18 - 8) = 10 in the map?  → YES ✅ (count = 1)

    What does this mean visually?
    ┌───────────────────────────────────────────────┐
    │ Full path:   10 → -3 → 11  (sum = 18)        │
    │ Remove prefix with sum 10: just [10]          │
    │ Remaining:         -3 → 11  (sum = 8) ✅      │
    │                                               │
    │ Found path: -3 → 11 = 8 🎯                   │
    └───────────────────────────────────────────────┘
```

---

### Step 4: Why backtracking is ESSENTIAL

This is the part that confuses most people. Why do we remove prefix sums when backtracking?

Consider this tree with `targetSum = 5`:

```
        1
       / \
      2    7
```

Let's manually check all possible downward paths:

| Path | Sum | = 5? |
|------|-----|------|
| 1 | 1 | No |
| 1 → 2 | 3 | No |
| 1 → 7 | 8 | No |
| 2 | 2 | No |
| 7 | 7 | No |

**Correct answer: 0** (no path sums to 5)

---

**Without backtracking (WRONG — gives answer 1):**

```
Visit 1:       currentSum = 1, map = {0: 1, 1: 1}
               check 1-5 = -4, not in map → count = 0 ✓

Visit left 2:  currentSum = 3, map = {0: 1, 1: 1, 3: 1}
               check 3-5 = -2, not in map → count = 0 ✓
               ← We DON'T backtrack (don't remove 3)

Visit right 7: currentSum = 8, map still has {0: 1, 1: 1, 3: 1}
               check 8-5 = 3, IS 3 IN THE MAP? YES!! → count = 1 ❌ WRONG!
```

The algorithm thinks: "prefix sum 3 exists, so there's a subpath from after that prefix to node 7 that sums to 5."

But **prefix sum 3 came from the path [1→2]** — that's the LEFT branch! We're currently on path **[1→7]** (RIGHT branch). The prefix sum 3 is NOT on our current path!

```
    Leaked prefix sum 3 is from here:
        1
       /
      2  ← path [1, 2], prefix = 3

    But we're now here:
        1
         \
          7  ← path [1, 7], prefix 3 doesn't exist on this path!
```

---

**With backtracking (CORRECT — gives answer 0):**

```
Visit 1:       currentSum = 1, map = {0: 1, 1: 1}
               check 1-5 = -4, not in map → count = 0 ✓

Visit left 2:  currentSum = 3, map = {0: 1, 1: 1, 3: 1}
               check 3-5 = -2, not in map → count = 0 ✓
               BACKTRACK: remove 3 → map = {0: 1, 1: 1}  ← Clean!

Visit right 7: currentSum = 8, map = {0: 1, 1: 1}
               check 8-5 = 3, is 3 in map? NO → count = 0 ✅ CORRECT!
```

Backtracking removed the leaked prefix sum, so node 7 can't use values from a completely different branch.

**Rule**: The prefixMap should ONLY contain prefix sums on the **current root-to-node path**. When we leave a node (go back up), its prefix sum is no longer on our path, so we must remove it.

---

## Optimized Approach (Prefix Sum + DFS)

### Algorithm

```
function pathSum(root, targetSum):
    prefixMap = {0: 1}    // Initialize: empty prefix (sum 0) exists once

    function dfs(node, currentSum):       // prefixMap & targetSum accessed via closure
        if node is null → return 0

        currentSum += node.val                           // Update running sum
        count = prefixMap[currentSum - targetSum] or 0   // Check for valid subpaths

        prefixMap[currentSum] += 1                       // Add current prefix sum to map

        count += dfs(node.left, currentSum)              // Recurse left
        count += dfs(node.right, currentSum)             // Recurse right

        prefixMap[currentSum] -= 1                       // BACKTRACK: remove current prefix

        return count

    return dfs(root, 0)
```

> [!IMPORTANT]
> The **backtracking step** (removing `currentSum` from the map) is critical! Without it, prefix sums from one branch would "leak" into another branch, giving wrong results.

> [!NOTE]
> **Why `prefixMap[currentSum] += 1` and not `= 1`?**
>
> The same prefix sum can appear **more than once** on a single root-to-node path (when nodes have negative or zero values). We need the **count**, not just whether it exists.
>
> Example with `targetSum = 3`:
> ```
>     1 → 2 → -2 → 3
> ```
> Prefix sums along this path: **1, 3, 1, 4**
>
> Prefix sum `1` appears **twice** — at node `1` (just `1`) and at node `-2` (because `1+2+(-2) = 1`).
>
> At node `3`: `currentSum = 4`, check `4 - 3 = 1`. How many prefix sums equal 1? **Two!**
> - Remove prefix at node `1` → subpath `2 → -2 → 3` = 3 ✅
> - Remove prefix at node `-2` → subpath `3` alone = 3 ✅
>
> If we used `= 1` (overwrite), we'd lose the count and only find **1 path instead of 2**. That's why we use `+= 1` — to track how many ancestors share the same prefix sum.
>
> **In short**: Nodes can have negative values, which means the running prefix sum can **go back to the same value** it had earlier on the path. When that happens, there are **multiple ancestors** where you could "cut" the prefix to get a valid subpath — and we need to count all of them, not just one. That's why `+= 1` (increment the count) instead of `= 1` (overwrite).

### Code — Optimized (JavaScript)

```javascript
var pathSum = function(root, targetSum) {
    let prefixMap = { 0: 1 };

    const dfs = (node, currentSum) => {
        if (node === null) return 0;

        currentSum += node.val;
        let count = prefixMap[currentSum - targetSum] || 0;

        if (!prefixMap[currentSum]) prefixMap[currentSum] = 0;
        prefixMap[currentSum]++;

        count += dfs(node.left, currentSum);
        count += dfs(node.right, currentSum);

        prefixMap[currentSum]--;

        return count;
    };

    return dfs(root, 0);
};
```

> [!NOTE]
> `dfs` is defined **inside** `pathSum`, so it has closure access to `prefixMap` and `targetSum`. No need to pass them as arguments — they're already in scope. Since `prefixMap` is an object (pass by reference), all recursive calls share the same instance.

### Line-by-Line Code Explanation

| Line | Code | Explanation |
|------|------|-------------|
| 1 | `var pathSum = function(root, targetSum)` | Main function — sets up the prefix map and starts DFS |
| 2 | `let prefixMap = { 0: 1 };` | Object to store prefix sums → their frequency on the current path. Initialized with empty prefix (sum 0) once — handles paths starting from root |
| 3 | `const dfs = (node, currentSum) => {` | DFS helper defined as a closure — accesses `prefixMap` and `targetSum` from the outer scope |
| 4 | `if (node === null) return 0;` | Base case: null node contributes no paths |
| 5 | `currentSum += node.val;` | Add current node's value to the running sum from root |
| 6 | `let count = prefixMap[currentSum - targetSum] \|\| 0;` | **Core logic**: if `(currentSum - targetSum)` exists as a prefix sum, then the subpath from after that prefix to here sums to targetSum. We use the **value from the map** (not just 1) because the same prefix sum can appear multiple times on a path (due to negative values), and each occurrence represents a different valid subpath. Example: path `1→2→-2→3` with targetSum=3 — at node 3, `prefixMap[1] = 2` (two ancestors have prefix sum 1), meaning **two** valid subpaths end here, not one |
| 7 | `if (!prefixMap[currentSum]) prefixMap[currentSum] = 0;` | If this prefix sum isn't in the map yet, initialize it to 0 |
| 8 | `prefixMap[currentSum]++;` | Increment: this prefix sum now exists one more time on the current path |
| 9 | `count += dfs(node.left, currentSum);` | Recurse into left subtree |
| 10 | `count += dfs(node.right, currentSum);` | Recurse into right subtree |
| 11 | `prefixMap[currentSum]--;` | **Backtrack**: remove current prefix sum from map so it doesn't affect other branches |
| 12 | `return count;` | Return total valid paths found in this subtree |
| 13 | `return dfs(root, 0);` | Start DFS with currentSum = 0 |

### Optimized — Iterative Version (Postorder DFS with Backtracking)

```javascript
var pathSum = function(root, targetSum) {
    if (root === null) return 0;

    let count = 0;
    let currentSum = 0;
    let prefixMap = { 0: 1 };
    let stack = [];
    let node = root;
    let lastVisited = null;

    while (stack.length > 0 || node !== null) {
        while (node !== null) {
            currentSum += node.val;
            count += prefixMap[currentSum - targetSum] || 0;
            if (!prefixMap[currentSum]) prefixMap[currentSum] = 0;
            prefixMap[currentSum]++;
            stack.push(node);
            node = node.left;
        }

        let peekNode = stack[stack.length - 1];

        if (peekNode.right !== null && lastVisited !== peekNode.right) {
            node = peekNode.right;
        } else {
            lastVisited = stack.pop();
            prefixMap[currentSum]--;
            currentSum -= lastVisited.val;
        }
    }

    return count;
};
```

### Line-by-Line Code Explanation (Iterative)

| Line | Code | Explanation |
|------|------|-------------|
| 1 | `if (root === null) return 0;` | Edge case: empty tree |
| 2 | `let count = 0;` | Total valid paths counter |
| 3 | `let currentSum = 0;` | Running sum from root to current node |
| 4 | `let prefixMap = { 0: 1 };` | Initialize prefix map with empty prefix sum 0 |
| 5 | `let stack = [];` | Stack for iterative DFS |
| 6 | `let node = root; let lastVisited = null;` | `node` tracks where to go next; `lastVisited` prevents revisiting the right child |
| 7 | `while (stack.length > 0 \|\| node !== null)` | Main loop: continue until all nodes processed |
| 8 | `while (node !== null)` | **Go as far left as possible** — process each node on the way down |
| 9 | `currentSum += node.val;` | Add node value to running sum |
| 10 | `count += prefixMap[currentSum - targetSum] \|\| 0;` | Check for valid subpaths ending here |
| 11 | `if (!prefixMap[currentSum]) prefixMap[currentSum] = 0; prefixMap[currentSum]++;` | Initialize if needed, then increment prefix sum count |
| 12 | `stack.push(node); node = node.left;` | Push node to stack and go left |
| 13 | `let peekNode = stack[stack.length - 1];` | Peek at the top of stack without removing |
| 14 | `if (peekNode.right !== null && lastVisited !== peekNode.right)` | If right child exists and hasn't been visited yet |
| 15 | `node = peekNode.right;` | Go right next |
| 16 | `else { lastVisited = stack.pop(); ... }` | Otherwise, **backtrack**: pop the node, decrement its prefix sum count, and subtract its value from currentSum |
| 17 | `return count;` | Return total valid paths |

> [!NOTE]
> The iterative version uses **postorder traversal** (left → right → process/backtrack). This ensures we add a prefix sum when entering a node and remove it when leaving — exactly mimicking the recursive version's call stack behavior.

---

## Dry Run (Optimized): Example 1 — `root = [10,5,-3,3,2,null,11,3,-2,null,1]`, `targetSum = 8`

Expected answer: **3**

```
          10
         /  \
        5    -3
       / \     \
      3   2    11
     / \   \
    3  -2   1
```

We do a DFS (preorder), maintaining `currentSum` and `prefixMap`.

**Initial state**: `prefixMap = {0: 1}`, `currentSum = 0`, `count = 0`

---

### 🟢 Visit node 10

- `currentSum = 0 + 10 = 10`
- Check: `prefixMap[10 - 8]` = `prefixMap[2]` = **not found** → count stays **0**
- Update map: `prefixMap = {0: 1, 10: 1}`
- Go left → visit node 5

---

### 🟢 Visit node 5

- `currentSum = 10 + 5 = 15`
- Check: `prefixMap[15 - 8]` = `prefixMap[7]` = **not found** → count stays **0**
- Update map: `prefixMap = {0: 1, 10: 1, 15: 1}`
- Go left → visit node 3 (child of 5)

---

### 🟢 Visit node 3 (child of 5)

- `currentSum = 15 + 3 = 18`
- Check: `prefixMap[18 - 8]` = `prefixMap[10]` = **1** → count += 1 → **count = 1** 🎯
  - Why? Prefix sum 10 is the sum root→10. Removing this prefix from the path root→10→5→3 gives the subpath **5→3** with sum 18 - 10 = **8** ✅
- Update map: `prefixMap = {0: 1, 10: 1, 15: 1, 18: 1}`
- Go left → visit leaf node 3

---

### 🟢 Visit node 3 (leaf, child of 3)

- `currentSum = 18 + 3 = 21`
- Check: `prefixMap[21 - 8]` = `prefixMap[13]` = **not found** → count stays **1**
- Update map: `prefixMap = {0: 1, 10: 1, 15: 1, 18: 1, 21: 1}`
- Left = null, Right = null → **backtrack**
- Backtrack: `prefixMap[21] -= 1` → `prefixMap = {0: 1, 10: 1, 15: 1, 18: 1, 21: 0}`

---

### 🟢 Visit node -2 (leaf, child of 3)

- `currentSum = 18 + (-2) = 16`
- Check: `prefixMap[16 - 8]` = `prefixMap[8]` = **not found** → count stays **1**
- Update map: `prefixMap = {0: 1, 10: 1, 15: 1, 18: 1, 21: 0, 16: 1}`
- Left = null, Right = null → **backtrack**
- Backtrack: `prefixMap[16] -= 1` → `{..., 16: 0}`

---

### ⬅️ Backtrack from node 3 (child of 5)

- `prefixMap[18] -= 1` → `{0: 1, 10: 1, 15: 1, 18: 0, ...}`

---

### 🟢 Visit node 2 (right child of 5)

- `currentSum = 15 + 2 = 17`
- Check: `prefixMap[17 - 8]` = `prefixMap[9]` = **not found** → count stays **1**
- Update map: `prefixMap = {0: 1, 10: 1, 15: 1, ..., 17: 1}`
- Left = null → skip
- Go right → visit leaf node 1

---

### 🟢 Visit node 1 (leaf, child of 2)

- `currentSum = 17 + 1 = 18`
- Check: `prefixMap[18 - 8]` = `prefixMap[10]` = **1** → count += 1 → **count = 2** 🎯
  - Why? Prefix sum 10 is root→10. Removing this prefix gives subpath **5→2→1** with sum 18 - 10 = **8** ✅
- Update map: `prefixMap = {..., 18: 1}`
- Left = null, Right = null → **backtrack**
- Backtrack: `prefixMap[18] -= 1`

---

### ⬅️ Backtrack from node 2, then from node 5

- `prefixMap[17] -= 1`, `prefixMap[15] -= 1`
- Map state: `{0: 1, 10: 1, ...}` (other values at 0)

---

### 🟢 Visit node -3 (right child of 10)

- `currentSum = 10 + (-3) = 7`
- Check: `prefixMap[7 - 8]` = `prefixMap[-1]` = **not found** → count stays **2**
- Update map: `prefixMap = {0: 1, 10: 1, ..., 7: 1}`
- Left = null → skip
- Go right → visit node 11

---

### 🟢 Visit node 11 (child of -3)

- `currentSum = 7 + 11 = 18`
- Check: `prefixMap[18 - 8]` = `prefixMap[10]` = **1** → count += 1 → **count = 3** 🎯
  - Why? Prefix sum 10 is root→10. Removing this prefix gives subpath **-3→11** with sum 18 - 10 = **8** ✅
- Update map: `prefixMap = {..., 18: 1}`
- Left = null, Right = null → **backtrack**
- Backtrack: `prefixMap[18] -= 1`

---

### ⬅️ Backtrack from node -3, then from node 10

- `prefixMap[7] -= 1`, `prefixMap[10] -= 1`

---

### Summary of all visits (Example 1)

| Node visited | currentSum | Check (currentSum - 8) | In map? | count | Path found |
|-------------|------------|----------------------|---------|-------|------------|
| 10 | 10 | 2 | No | 0 | — |
| 5 | 15 | 7 | No | 0 | — |
| 3 (child of 5) | 18 | 10 | **Yes (1)** | 1 | **5 → 3** |
| 3 (leaf) | 21 | 13 | No | 1 | — |
| -2 (leaf) | 16 | 8 | No | 1 | — |
| 2 | 17 | 9 | No | 1 | — |
| 1 (leaf) | 18 | 10 | **Yes (1)** | 2 | **5 → 2 → 1** |
| -3 | 7 | -1 | No | 2 | — |
| 11 | 18 | 10 | **Yes (1)** | 3 | **-3 → 11** |

**Final count: 3** ✅

---

## Dry Run (Optimized): Example 2 — `root = [5,4,8,11,null,13,4,7,2,null,null,5,1]`, `targetSum = 22`

Expected answer: **3**

```
          5
         / \
        4    8
       /    / \
     11   13    4
    / \        / \
   7   2      5   1
```

**Initial state**: `prefixMap = {0: 1}`, `currentSum = 0`, `count = 0`

---

### 🟢 Visit node 5 (root)

- `currentSum = 0 + 5 = 5`
- Check: `prefixMap[5 - 22]` = `prefixMap[-17]` = **not found** → count stays **0**
- Update map: `prefixMap = {0: 1, 5: 1}`

---

### 🟢 Visit node 4

- `currentSum = 5 + 4 = 9`
- Check: `prefixMap[9 - 22]` = `prefixMap[-13]` = **not found** → count stays **0**
- Update map: `prefixMap = {0: 1, 5: 1, 9: 1}`

---

### 🟢 Visit node 11

- `currentSum = 9 + 11 = 20`
- Check: `prefixMap[20 - 22]` = `prefixMap[-2]` = **not found** → count stays **0**
- Update map: `prefixMap = {0: 1, 5: 1, 9: 1, 20: 1}`

---

### 🟢 Visit node 7 (leaf)

- `currentSum = 20 + 7 = 27`
- Check: `prefixMap[27 - 22]` = `prefixMap[5]` = **1** → count += 1 → **count = 1** 🎯
  - Why? Prefix sum 5 is root→5. Removing this prefix gives subpath **4→11→7** with sum 27 - 5 = **22** ✅
- Backtrack: remove 27 from map

---

### 🟢 Visit node 2 (leaf)

- `currentSum = 20 + 2 = 22`
- Check: `prefixMap[22 - 22]` = `prefixMap[0]` = **1** → count += 1 → **count = 2** 🎯
  - Why? Prefix sum 0 means "no prefix to remove" → the entire path from root sums to 22: **5→4→11→2** ✅
- Backtrack: remove 22 from map

---

### ⬅️ Backtrack from node 11, then node 4

- Remove 20 from map, remove 9 from map
- Map state: `{0: 1, 5: 1}`

---

### 🟢 Visit node 8

- `currentSum = 5 + 8 = 13`
- Check: `prefixMap[13 - 22]` = `prefixMap[-9]` = **not found** → count stays **2**
- Update map: `prefixMap = {0: 1, 5: 1, 13: 1}`

---

### 🟢 Visit node 13 (leaf)

- `currentSum = 13 + 13 = 26`
- Check: `prefixMap[26 - 22]` = `prefixMap[4]` = **not found** → count stays **2**
- Backtrack: remove 26 from map

---

### 🟢 Visit node 4 (right child of 8)

- `currentSum = 13 + 4 = 17`
- Check: `prefixMap[17 - 22]` = `prefixMap[-5]` = **not found** → count stays **2**
- Update map: `prefixMap = {0: 1, 5: 1, 13: 1, 17: 1}`

---

### 🟢 Visit node 5 (leaf, left child of 4)

- `currentSum = 17 + 5 = 22`
- Check: `prefixMap[22 - 22]` = `prefixMap[0]` = **1** → count += 1 → **count = 3** 🎯
  - Why? Prefix sum 0 → entire path from root sums to 22: **5→8→4→5** ✅
- Backtrack: remove 22 from map

---

### 🟢 Visit node 1 (leaf, right child of 4)

- `currentSum = 17 + 1 = 18`
- Check: `prefixMap[18 - 22]` = `prefixMap[-4]` = **not found** → count stays **3**
- Backtrack: remove 18 from map

---

### ⬅️ Backtrack from remaining nodes

- Remove 17, 13, 5 from map

---

### Summary of all visits (Example 2)

| Node visited | currentSum | Check (currentSum - 22) | In map? | count | Path found |
|-------------|------------|------------------------|---------|-------|------------|
| 5 (root) | 5 | -17 | No | 0 | — |
| 4 | 9 | -13 | No | 0 | — |
| 11 | 20 | -2 | No | 0 | — |
| 7 (leaf) | 27 | 5 | **Yes (1)** | 1 | **4 → 11 → 7** |
| 2 (leaf) | 22 | 0 | **Yes (1)** | 2 | **5 → 4 → 11 → 2** |
| 8 | 13 | -9 | No | 2 | — |
| 13 (leaf) | 26 | 4 | No | 2 | — |
| 4 (child of 8) | 17 | -5 | No | 2 | — |
| 5 (leaf) | 22 | 0 | **Yes (1)** | 3 | **5 → 8 → 4 → 5** |
| 1 (leaf) | 18 | -4 | No | 3 | — |

**Final count: 3** ✅

---

### Time and Space Complexity (Optimized)

**Time Complexity: O(n)**

How did we arrive at this?
- We visit every node exactly **once** in a single DFS traversal
- At each node, we do O(1) work: update sum, one hashmap lookup, one hashmap update
- No nested loops or repeated traversals
- Total: **O(n)**

**Space Complexity: O(n)**

How did we arrive at this?
- **HashMap**: In the worst case (skewed tree), the map stores up to n prefix sums → O(n)
- **Recursion stack**: Up to O(h) where h = height of tree
  - Balanced tree: O(log n)
  - Skewed tree: O(n)
- Combined: **O(n)** in the worst case

> [!NOTE]
> The optimized approach trades **space** (hashmap) for **time** (single pass). The brute force uses less space O(h) but more time O(n²). The optimized uses more space O(n) but reduces time to O(n).

---

## Comparison Table

| Aspect | Brute Force (DFS from every node) | Optimized (Prefix Sum) |
|--------|----------------------------------|----------------------|
| **Approach** | For each node, DFS downward to count valid paths | Single DFS with prefix sum hashmap |
| **Key idea** | Try every node as a path start | Track cumulative sums, find valid subpaths via hashmap |
| **Functions** | Two: `pathSum` (outer) + `countPaths` (inner) | Two: `pathSum` (setup) + `dfs` (single pass) |
| **Time Complexity** | O(n²) worst, O(n·log n) balanced | **O(n)** |
| **Space Complexity** | O(h) — only recursion stack | O(n) — recursion stack + hashmap |
| **Redundant work?** | Yes — same subpaths explored multiple times | No — each node visited exactly once |
| **Backtracking needed?** | No | Yes — must remove prefix sums when leaving a path |
| **Code complexity** | Simpler to understand | Requires prefix sum knowledge |
| **Best for** | Understanding the problem | Optimal performance / interviews |

---

### Key Takeaway

> **Prefix sums on trees** work just like prefix sums on arrays:
> - On an array: `prefixSum[j] - prefixSum[i] = sum of subarray [i+1...j]`
> - On a tree: `prefixSum(nodeB) - prefixSum(nodeA) = sum of path from A's child to B`
>
> The critical difference on trees is **backtracking**: when you finish exploring a subtree, you must remove its prefix sums from the map so they don't affect other branches. This is the same concept as "undoing" your state in DFS/backtracking problems.