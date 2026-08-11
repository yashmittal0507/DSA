### [Longest Univalue Path: LeetCode 687](https://leetcode.com/problems/longest-univalue-path/)

---

## Note:
--- This Problem solution I did not understand at all. Skipping this problem for now

## Understanding the Problem

We are given the `root` of a binary tree. We need to find the **longest path** in the tree where **every node on the path has the same value**. The path length is measured by the **number of edges** (not nodes).

In simpler words: Find the longest "chain" of connected nodes that all share the same value. The chain can go left-down and right-down from some node (like an inverted V), but it **cannot branch** — it must be a simple path.

> [!IMPORTANT]
> - The path does **not** need to pass through the root.
> - The path length is counted in **edges**, not nodes. A single node = 0 edges.
> - The path goes from one node to another through parent-child connections — it cannot skip nodes.

**Constraints:**
- Number of nodes: `[0, 10,000]`
- `-1000 <= Node.val <= 1000`

---

## LeetCode Examples Explained

### Example 1: `root = [5,4,5,1,1,null,5]` → Output: `2`

```
        5
       / \
      4   5
     / \   \
    1   1   5
```

The longest univalue path is `5 → 5 → 5` on the right side of the tree. That's **2 edges**.

| Path considered | Values | All same? | Edges |
|---|---|---|---|
| 5(root) → 4 | 5, 4 | ❌ | — |
| 5(root) → 5(right) → 5(leaf) | 5, 5, 5 | ✅ | **2** |
| 4 → 1(left) | 4, 1 | ❌ | — |
| 4 → 1(right) | 4, 1 | ❌ | — |

Longest = **2 edges** ✅

### Example 2: `root = [1,4,5,4,4,null,5]` → Output: `2`

```
        1
       / \
      4   5
     / \   \
    4   4   5
```

The longest univalue path is `4 → 4 → 4` in the left subtree. Node `4` (left child of root) connects to its left child `4` and right child `4`. That's **2 edges**.

| Path considered | Values | All same? | Edges |
|---|---|---|---|
| 1(root) → 4 | 1, 4 | ❌ | — |
| 1(root) → 5 | 1, 5 | ❌ | — |
| 4(left-leaf) → 4(mid) → 4(right-leaf) | 4, 4, 4 | ✅ | **2** |
| 5(right) → 5(leaf) | 5, 5 | ✅ | 1 |

Longest = **2 edges** ✅

---

## Building Intuition Using Example 1

Let's think step by step using `root = [5,4,5,1,1,null,5]`:

```
        5
       / \
      4   5
     / \   \
    1   1   5
```

**Step 1: What exactly is a "univalue path"?**

A univalue path is a chain of connected nodes where every node has the **same value**. The path can go through a node's left and right children (forming an inverted V shape), but when we report it upward to a parent, we can only use **one direction** (left OR right).

**Step 2: At each node, what can we compute?**

For each node, imagine extending downward:
- **Left arrow**: How many edges can we extend down-left where all nodes match this node's value?
- **Right arrow**: How many edges can we extend down-right where all nodes match this node's value?

The longest univalue path **through** this node = `leftArrow + rightArrow`.

```
At node 5 (root):
  Left child is 4 → 4 ≠ 5 → leftArrow = 0
  Right child is 5 → 5 = 5 → go deeper...
    Right child's right child is 5 → 5 = 5 → rightArrow of right child = 1
  So rightArrow of root = 1 + 1 = 2
  Path through root = 0 + 2 = 2 edges (5 → 5 → 5)
```

**Step 3: How do we combine results from children?**

At each node, children return the longest univalue extension going downward. If a child's value matches the parent's value, the parent can extend that arrow by 1. If not, the arrow breaks (length = 0).

**Step 4: This is a bottom-up (post-order) DFS!**

We process children **first**, get their arrow lengths, then compute the current node's arrows. At each node:
1. Get `leftLen` = dfs(left child)
2. Get `rightLen` = dfs(right child)
3. If left child's value == node's value → `leftArrow = leftLen + 1`, else `leftArrow = 0`
4. If right child's value == node's value → `rightArrow = rightLen + 1`, else `rightArrow = 0`
5. Update global max with `leftArrow + rightArrow` (path through this node)
6. Return `max(leftArrow, rightArrow)` to parent (parent can only use one direction)

**This is our optimized approach — a single-pass post-order DFS!**

But what if instead of reusing children's results, we **recomputed** the arrow length at every node by running a separate DFS from that node? That would give us the brute force — **same logic, redundant computation!**

---

---

## Optimized Approach (Recursive — Post-Order DFS)

### The Idea

From our intuition: process children first (post-order), then compute how far we can extend the univalue path through the current node. Each node returns its longest one-directional univalue arrow to the parent. We track the global max (which can use both directions).

### Algorithm (Optimized)

```
function dfs(node):
    if node is null → return 0

    leftLen = dfs(node.left)                          // arrow length from left child downward
    rightLen = dfs(node.right)                        // arrow length from right child downward

    leftArrow = 0
    rightArrow = 0

    if node.left exists AND node.left.val == node.val:
        leftArrow = leftLen + 1                       // extend left child's arrow by 1 edge

    if node.right exists AND node.right.val == node.val:
        rightArrow = rightLen + 1                     // extend right child's arrow by 1 edge

    maxLen = max(maxLen, leftArrow + rightArrow)       // path through this node (both directions)

    return max(leftArrow, rightArrow)                  // return best single direction to parent

function longestUnivaluePath(root):
    maxLen = 0
    dfs(root)
    return maxLen
```

### Code — Optimized (JavaScript)

```javascript
var longestUnivaluePath = function(root) {
    let maxLen = 0;                                          // global max — longest univalue path found

    const dfs = (node) => {                                  // post-order DFS returning arrow length
        if (node === null) return 0;                         // base case: null has 0 arrow length

        let leftLen = dfs(node.left);                        // get left child's best downward arrow length
        let rightLen = dfs(node.right);                      // get right child's best downward arrow length

        let leftArrow = 0;                                   // edges extending left from current node
        let rightArrow = 0;                                  // edges extending right from current node

        if (node.left !== null && node.left.val === node.val) {
            leftArrow = leftLen + 1;                         // left child matches — extend its arrow by 1
        }
        if (node.right !== null && node.right.val === node.val) {
            rightArrow = rightLen + 1;                       // right child matches — extend its arrow by 1
        }

        maxLen = Math.max(maxLen, leftArrow + rightArrow);   // update global max (path through this node)

        return Math.max(leftArrow, rightArrow);              // return best single-direction arrow to parent
    };

    dfs(root);                                               // kick off DFS
    return maxLen;                                           // return the longest univalue path
};
```

**Line-by-line explanation:**

| Line | What it does |
|------|-------------|
| `let maxLen = 0` | Global variable to track the longest univalue path found so far (in edges) |
| `const dfs = (node) => {` | Post-order DFS helper. Returns the longest univalue arrow going **downward** from `node` |
| `if (node === null) return 0` | Base case: null node has no arrow (0 edges) |
| `let leftLen = dfs(node.left)` | Recursively get the longest downward univalue arrow from left child |
| `let rightLen = dfs(node.right)` | Recursively get the longest downward univalue arrow from right child |
| `let leftArrow = 0` | Initialize left extension from current node as 0 |
| `let rightArrow = 0` | Initialize right extension from current node as 0 |
| `if (node.left !== null && node.left.val === node.val)` | Does left child exist AND have the same value as current node? |
| `leftArrow = leftLen + 1` | Yes — the arrow extends: left child's arrow + 1 edge (current→left) |
| `if (node.right !== null && node.right.val === node.val)` | Does right child exist AND have the same value? |
| `rightArrow = rightLen + 1` | Yes — extend right arrow similarly |
| `maxLen = Math.max(maxLen, leftArrow + rightArrow)` | The path through this node uses both directions. Update global max |
| `return Math.max(leftArrow, rightArrow)` | Return the best **single** direction to the parent (parent can only continue in one direction) |
| `dfs(root)` | Start the DFS from root |
| `return maxLen` | Return the global maximum |

### Why return `max(leftArrow, rightArrow)` and NOT `leftArrow + rightArrow`?

A path through a node can use **both** left and right arrows (inverted V shape). But when reporting upward to the **parent**, the parent needs a straight line going down — it can only use **one** direction from this node. So we return the better of the two.

```
        1                     The path 4→4→4 uses BOTH arrows at node 4.
       / \                    But node 4 returns max(1,1) = 1 to node 1.
      4   5                   Node 1 can only extend downward in ONE direction.
     / \   \
    4   4   5
```

---

## Dry Run (Optimized): Example 1 — `root = [5,4,5,1,1,null,5]`

Expected answer: `2`

```
        5
       / \
      4   5
     / \   \
    1   1   5
```

**Initial state:** `maxLen = 0`

---

### 🟢 CALL 1: `dfs(5_root)`

- Node `5` is NOT null
- Recurse left: `dfs(4)` → CALL 2
- Recurse right: `dfs(5_right)` → CALL 5

---

### 🟢 CALL 2: `dfs(4)` — left child of root

- Node `4` is NOT null
- Recurse left: `dfs(1_left)` → CALL 3
- Recurse right: `dfs(1_right)` → CALL 4

---

### 🟢 CALL 3: `dfs(1_left)` — left child of node 4

- Node `1` is NOT null
- `dfs(null)` → returns `0` (left)
- `dfs(null)` → returns `0` (right)
- `leftLen = 0`, `rightLen = 0`
- No left child → `leftArrow = 0`
- No right child → `rightArrow = 0`
- `maxLen = max(0, 0 + 0) = 0`
- **return max(0, 0) = 0**

---

### 🟢 CALL 4: `dfs(1_right)` — right child of node 4

- Node `1` is NOT null
- `dfs(null)` → returns `0` (left)
- `dfs(null)` → returns `0` (right)
- `leftLen = 0`, `rightLen = 0`
- No children → `leftArrow = 0`, `rightArrow = 0`
- `maxLen = max(0, 0) = 0`
- **return 0**

---

### ⬅️ Back to CALL 2: `dfs(4)`

- `leftLen = 0` (from CALL 3), `rightLen = 0` (from CALL 4)
- `node.left(1).val = 1 ≠ 4` → `leftArrow = 0`
- `node.right(1).val = 1 ≠ 4` → `rightArrow = 0`
- `maxLen = max(0, 0 + 0) = 0`
- **return max(0, 0) = 0**

---

### 🟢 CALL 5: `dfs(5_right)` — right child of root

- Node `5` is NOT null
- Recurse left: `dfs(null)` → returns `0`
- Recurse right: `dfs(5_leaf)` → CALL 6

---

### 🟢 CALL 6: `dfs(5_leaf)` — right child of node 5_right

- Node `5` is NOT null
- `dfs(null)` → returns `0` (left)
- `dfs(null)` → returns `0` (right)
- No children → `leftArrow = 0`, `rightArrow = 0`
- `maxLen = max(0, 0) = 0`
- **return 0**

---

### ⬅️ Back to CALL 5: `dfs(5_right)`

- `leftLen = 0`, `rightLen = 0` (from CALL 6)
- `node.left` is null → `leftArrow = 0`
- `node.right(5).val = 5 === 5` → `rightArrow = 0 + 1 = 1`
- `maxLen = max(0, 0 + 1) = 1`
- **return max(0, 1) = 1**

---

### ⬅️ Back to CALL 1: `dfs(5_root)`

- `leftLen = 0` (from CALL 2), `rightLen = 1` (from CALL 5)
- `node.left(4).val = 4 ≠ 5` → `leftArrow = 0`
- `node.right(5).val = 5 === 5` → `rightArrow = 1 + 1 = 2`
- `maxLen = max(1, 0 + 2) = 2`
- **return max(0, 2) = 2**

---

**Final result: `2`** ✅

### Summary of all calls (Example 1)

| Call | Node | leftLen | rightLen | Left match? | leftArrow | Right match? | rightArrow | maxLen | Returns |
|------|------|---------|----------|-------------|-----------|--------------|------------|--------|---------|
| 3 | 1(L) | 0 | 0 | — | 0 | — | 0 | 0 | **0** |
| 4 | 1(R) | 0 | 0 | — | 0 | — | 0 | 0 | **0** |
| 2 | 4 | 0 | 0 | 1≠4 ❌ | 0 | 1≠4 ❌ | 0 | 0 | **0** |
| 6 | 5(leaf) | 0 | 0 | — | 0 | — | 0 | 0 | **0** |
| 5 | 5(R) | 0 | 0 | — | 0 | 5=5 ✅ | 1 | 1 | **1** |
| 1 | 5(root) | 0 | 1 | 4≠5 ❌ | 0 | 5=5 ✅ | 2 | **2** | **2** |

---

## Dry Run (Optimized): Example 2 — `root = [1,4,5,4,4,null,5]`

Expected answer: `2`

```
        1
       / \
      4   5
     / \   \
    4   4   5
```

**Initial state:** `maxLen = 0`

---

### 🟢 CALL 1: `dfs(1_root)` → recurse left `dfs(4)`, right `dfs(5)`

### 🟢 CALL 2: `dfs(4)` → recurse left `dfs(4_left)`, right `dfs(4_right)`

### 🟢 CALL 3: `dfs(4_left)` — left child of node 4

- Both children null → `leftLen = 0`, `rightLen = 0`
- No children → `leftArrow = 0`, `rightArrow = 0`
- `maxLen = max(0, 0) = 0`
- **return 0**

### 🟢 CALL 4: `dfs(4_right)` — right child of node 4

- Both children null → `leftLen = 0`, `rightLen = 0`
- No children → `leftArrow = 0`, `rightArrow = 0`
- `maxLen = max(0, 0) = 0`
- **return 0**

### ⬅️ Back to CALL 2: `dfs(4)`

- `leftLen = 0`, `rightLen = 0`
- `node.left(4).val = 4 === 4` → `leftArrow = 0 + 1 = 1`
- `node.right(4).val = 4 === 4` → `rightArrow = 0 + 1 = 1`
- `maxLen = max(0, 1 + 1) = 2` ← **this is the answer!**
- **return max(1, 1) = 1**

---

### 🟢 CALL 5: `dfs(5)` — right child of root → recurse left `dfs(null)`, right `dfs(5_leaf)`

### 🟢 CALL 6: `dfs(5_leaf)`

- Both children null → `leftArrow = 0`, `rightArrow = 0`
- `maxLen = max(2, 0) = 2`
- **return 0**

### ⬅️ Back to CALL 5: `dfs(5)`

- `leftLen = 0`, `rightLen = 0`
- `node.left` is null → `leftArrow = 0`
- `node.right(5).val = 5 === 5` → `rightArrow = 0 + 1 = 1`
- `maxLen = max(2, 0 + 1) = 2` (unchanged)
- **return max(0, 1) = 1**

---

### ⬅️ Back to CALL 1: `dfs(1_root)`

- `leftLen = 1`, `rightLen = 1`
- `node.left(4).val = 4 ≠ 1` → `leftArrow = 0`
- `node.right(5).val = 5 ≠ 1` → `rightArrow = 0`
- `maxLen = max(2, 0 + 0) = 2` (unchanged)
- **return max(0, 0) = 0**

---

**Final result: `2`** ✅

### Summary of all calls (Example 2)

| Call | Node | leftLen | rightLen | leftArrow | rightArrow | maxLen | Returns |
|------|------|---------|----------|-----------|------------|--------|---------|
| 3 | 4(L) | 0 | 0 | 0 | 0 | 0 | **0** |
| 4 | 4(R) | 0 | 0 | 0 | 0 | 0 | **0** |
| 2 | 4 | 0 | 0 | 1 (4=4✅) | 1 (4=4✅) | **2** | **1** |
| 6 | 5(leaf) | 0 | 0 | 0 | 0 | 2 | **0** |
| 5 | 5 | 0 | 0 | 0 | 1 (5=5✅) | 2 | **1** |
| 1 | 1(root) | 1 | 1 | 0 (4≠1) | 0 (5≠1) | 2 | **0** |

---

## Time and Space Complexity (Optimized)

### Time Complexity: **O(n)**

**How did we arrive at this?**

- We visit each of the `n` nodes **exactly once** with post-order DFS → O(n) visits
- At each node, we do **O(1) work**: two comparisons, two additions, one max update
- No re-traversal of subtrees — each node is processed once
- Total: n nodes × O(1) work each = **O(n)**

### Space Complexity: **O(h)** where h = height of tree

**How did we arrive at this?**

- The only space used is the **recursion call stack**
- Maximum depth of recursion = height of the tree (h)
- Each stack frame stores `node`, `leftLen`, `rightLen`, `leftArrow`, `rightArrow` → O(1) per frame
- Total: O(h) frames × O(1) per frame = **O(h)**
- **Worst case** (skewed tree): h = n → **O(n)**
- **Best case** (balanced tree): h = log n → **O(log n)**

---

---

## Brute Force Approach (Recursive — Recomputing Arrow Lengths)

### Why is this "brute force"?

The optimized approach computes each node's arrow length **once** using post-order DFS (bottom-up). But what if for **every node**, we ran a **separate DFS** to compute how far the univalue arrow extends downward? That's redundant computation — the same subtrees get traversed again and again.

Same core logic, but:
- **More time:** For each of n nodes, we run a DFS that can visit up to O(n) nodes → O(n²)
- **Same space:** O(h) recursion depth

### Algorithm (Brute Force)

```
function arrowLength(node):
    // Compute longest univalue arrow going DOWN from node
    if node is null → return 0
    leftArrow = 0
    rightArrow = 0
    if node.left exists AND node.left.val == node.val:
        leftArrow = 1 + arrowLength(node.left)
    if node.right exists AND node.right.val == node.val:
        rightArrow = 1 + arrowLength(node.right)
    return max(leftArrow, rightArrow)

function traverse(node):
    if node is null → return
    // Compute path through this node
    leftArrow = 0
    rightArrow = 0
    if node.left exists AND node.left.val == node.val:
        leftArrow = 1 + arrowLength(node.left)
    if node.right exists AND node.right.val == node.val:
        rightArrow = 1 + arrowLength(node.right)
    maxLen = max(maxLen, leftArrow + rightArrow)
    traverse(node.left)                              // check ALL nodes
    traverse(node.right)

function longestUnivaluePath(root):
    maxLen = 0
    traverse(root)
    return maxLen
```

### Code — Brute Force (JavaScript)

```javascript
var longestUnivaluePath = function(root) {
    let maxLen = 0;                                              // global max path length

    const arrowLength = (node) => {                              // compute longest univalue arrow from node downward
        if (node === null) return 0;                             // base case: null has 0 length

        let leftArrow = 0;                                      // extension going left
        let rightArrow = 0;                                     // extension going right

        if (node.left !== null && node.left.val === node.val) { // left child matches?
            leftArrow = 1 + arrowLength(node.left);             // extend: 1 edge + recurse deeper
        }
        if (node.right !== null && node.right.val === node.val) { // right child matches?
            rightArrow = 1 + arrowLength(node.right);           // extend: 1 edge + recurse deeper
        }

        return Math.max(leftArrow, rightArrow);                 // return the longer direction
    };

    const traverse = (node) => {                                 // visit EVERY node in tree
        if (node === null) return;                               // base case

        let leftArrow = 0;                                      // univalue extension going left from this node
        let rightArrow = 0;                                     // univalue extension going right from this node

        if (node.left !== null && node.left.val === node.val) { // left child matches?
            leftArrow = 1 + arrowLength(node.left);             // compute arrow by SEPARATE DFS (redundant!)
        }
        if (node.right !== null && node.right.val === node.val) { // right child matches?
            rightArrow = 1 + arrowLength(node.right);           // compute arrow by SEPARATE DFS (redundant!)
        }

        maxLen = Math.max(maxLen, leftArrow + rightArrow);       // update global max

        traverse(node.left);                                     // move to left child
        traverse(node.right);                                    // move to right child
    };

    traverse(root);                                              // start traversal
    return maxLen;                                               // return answer
};
```

**Line-by-line explanation:**

| Line | What it does |
|------|-------------|
| `let maxLen = 0` | Global variable tracking the longest univalue path |
| `const arrowLength = (node) => {` | Helper: computes the longest downward univalue arrow starting from `node`. Called **repeatedly** for the same nodes (redundant!) |
| `if (node === null) return 0` | Base case: no arrow from null |
| `if (node.left !== null && node.left.val === node.val)` | Check if left child has the same value |
| `leftArrow = 1 + arrowLength(node.left)` | If yes, 1 edge to left child + whatever arrow the left child has going down |
| Same for right child | Mirror logic |
| `return Math.max(leftArrow, rightArrow)` | Return the longer direction (single direction arrow) |
| `const traverse = (node) => {` | Visits every node in the tree to check if the path through it is the longest |
| `leftArrow = 1 + arrowLength(node.left)` | For each node, call `arrowLength` which launches a **new DFS** — this is the expensive part! |
| `maxLen = Math.max(maxLen, leftArrow + rightArrow)` | The path through this node = left extension + right extension |
| `traverse(node.left)` and `traverse(node.right)` | Move on to check all other nodes |

### Why same logic as optimized?

| Step | Brute Force | Optimized |
|------|-------------|-----------|
| Visit each node ✅ | `traverse()` visits all nodes | `dfs()` visits all nodes |
| Compute left/right univalue arrows ✅ | `arrowLength()` — separate DFS each time | Reuse children's return values |
| Update global max ✅ | `maxLen = max(maxLen, leftArrow + rightArrow)` | Same |
| Return to parent ✅ | N/A (traverse doesn't return useful value) | `return max(leftArrow, rightArrow)` |
| **Difference** | Runs `arrowLength()` at every node → **re-traverses subtrees** | Computes arrow length **once** per node (bottom-up) |

> [!TIP]
> The brute force does the exact same thing as optimized — at each node it computes left and right univalue extensions and takes their sum. The only difference is **how** it gets those extensions: separate DFS (slow, redundant) vs reusing child results (fast, single-pass).

---

## Dry Run (Brute Force): Example 1 — `root = [5,4,5,1,1,null,5]`

Expected answer: `2`

```
        5
       / \
      4   5
     / \   \
    1   1   5
```

**Initial state:** `maxLen = 0`

---

### 🟢 traverse(5_root):

- `node.left(4).val = 4 ≠ 5` → `leftArrow = 0`
- `node.right(5).val = 5 === 5` → call `arrowLength(5_right)`:
  - `arrowLength(5_right)`: left is null → 0; right child `5` matches → `1 + arrowLength(5_leaf)`
    - `arrowLength(5_leaf)`: no children → return `0`
  - `rightArrow = 1 + 0 = 1`, `leftArrow = 0` → return `max(0, 1) = 1`
- `rightArrow = 1 + 1 = 2`
- `maxLen = max(0, 0 + 2) = 2`
- Recurse: `traverse(4)`, `traverse(5_right)`

---

### 🟢 traverse(4):

- `node.left(1).val = 1 ≠ 4` → `leftArrow = 0`
- `node.right(1).val = 1 ≠ 4` → `rightArrow = 0`
- `maxLen = max(2, 0 + 0) = 2` (unchanged)
- Recurse: `traverse(1_left)`, `traverse(1_right)`

---

### 🟢 traverse(1_left):

- No children → `leftArrow = 0`, `rightArrow = 0`
- `maxLen = max(2, 0) = 2` (unchanged)

### 🟢 traverse(1_right):

- No children → `leftArrow = 0`, `rightArrow = 0`
- `maxLen = max(2, 0) = 2` (unchanged)

---

### 🟢 traverse(5_right):

- Left child is null → `leftArrow = 0`
- `node.right(5).val = 5 === 5` → call `arrowLength(5_leaf)`:
  - `arrowLength(5_leaf)`: no children → return `0`
- `rightArrow = 1 + 0 = 1`
- `maxLen = max(2, 0 + 1) = 2` (unchanged)
- Recurse: `traverse(null)`, `traverse(5_leaf)`

### 🟢 traverse(5_leaf):

- No children → `maxLen` unchanged

---

**Final result: `2`** ✅

### Summary (Example 1)

| traverse() call | Node | leftArrow | rightArrow | Path length | maxLen |
|---|---|---|---|---|---|
| 5(root) | 5 | 0 | 2 | 2 | **2** |
| 4 | 4 | 0 | 0 | 0 | 2 |
| 1(L) | 1 | 0 | 0 | 0 | 2 |
| 1(R) | 1 | 0 | 0 | 0 | 2 |
| 5(R) | 5 | 0 | 1 | 1 | 2 |
| 5(leaf) | 5 | 0 | 0 | 0 | 2 |

**Note:** `arrowLength()` was called at 5_root (which traversed 5_right → 5_leaf) and again at 5_right (which traversed 5_leaf). Node `5_leaf` was visited by `arrowLength` **twice** — this is the redundancy!

---

## Dry Run (Brute Force): Example 2 — `root = [1,4,5,4,4,null,5]`

Expected answer: `2`

```
        1
       / \
      4   5
     / \   \
    4   4   5
```

**Initial state:** `maxLen = 0`

---

### 🟢 traverse(1_root):

- `node.left(4).val = 4 ≠ 1` → `leftArrow = 0`
- `node.right(5).val = 5 ≠ 1` → `rightArrow = 0`
- `maxLen = max(0, 0) = 0`
- Recurse: `traverse(4)`, `traverse(5)`

---

### 🟢 traverse(4):

- `node.left(4).val = 4 === 4` → call `arrowLength(4_left)`:
  - `arrowLength(4_left)`: no matching children → return `0`
- `leftArrow = 1 + 0 = 1`
- `node.right(4).val = 4 === 4` → call `arrowLength(4_right)`:
  - `arrowLength(4_right)`: no matching children → return `0`
- `rightArrow = 1 + 0 = 1`
- `maxLen = max(0, 1 + 1) = 2` ← **answer found!**
- Recurse: `traverse(4_left)`, `traverse(4_right)`

---

### 🟢 traverse(4_left):

- No children → `maxLen` unchanged (2)

### 🟢 traverse(4_right):

- No children → `maxLen` unchanged (2)

---

### 🟢 traverse(5):

- Left child is null → `leftArrow = 0`
- `node.right(5).val = 5 === 5` → call `arrowLength(5_leaf)`:
  - No children → return `0`
- `rightArrow = 1 + 0 = 1`
- `maxLen = max(2, 0 + 1) = 2` (unchanged)
- Recurse: `traverse(null)`, `traverse(5_leaf)`

### 🟢 traverse(5_leaf):

- No children → `maxLen` unchanged

---

**Final result: `2`** ✅

| traverse() call | Node | leftArrow | rightArrow | Path length | maxLen |
|---|---|---|---|---|---|
| 1(root) | 1 | 0 | 0 | 0 | 0 |
| 4 | 4 | 1 | 1 | 2 | **2** |
| 4(L) | 4 | 0 | 0 | 0 | 2 |
| 4(R) | 4 | 0 | 0 | 0 | 2 |
| 5 | 5 | 0 | 1 | 1 | 2 |
| 5(leaf) | 5 | 0 | 0 | 0 | 2 |

---

## Time and Space Complexity (Brute Force)

### Time Complexity: **O(n × h)** — worst case **O(n²)**

**How did we arrive at this?**

- `traverse()` visits each of the `n` nodes once → O(n) visits
- At **each node**, `arrowLength()` launches a separate DFS that can visit up to `h` nodes (going down the subtree)
- So at each node, we do O(h) work
- Total: n nodes × O(h) work each = **O(n × h)**
- **Worst case** (skewed tree where all values are the same): h = n → **O(n²)**
- **Balanced tree**: h = log n → O(n log n)

**Compare with optimized:** Optimized does O(1) per node (reuses child results) → O(n) total. Brute force does O(h) per node (separate DFS) → O(n × h) total.

### Space Complexity: **O(h)** — worst case **O(n)**

**How did we arrive at this?**

- `traverse()` recursion depth = O(h)
- `arrowLength()` recursion depth = O(h) (nested inside traverse)
- Total stack depth = O(h) (they share the same call stack — when arrowLength is running at a node, traverse is paused at that node)
- **Worst case** (skewed tree): h = n → **O(n)**
- **Balanced tree**: h = log n → **O(log n)**

---

---

## Iterative Approach (Post-Order Stack-Based DFS)

### Why Iterative?

The recursive solution uses the call stack implicitly. The iterative approach uses an **explicit stack** with post-order traversal and a **hash map** to store each node's arrow length.

### The Idea

We need **post-order** traversal (process children before parent). For each node, we look up its children's arrow lengths from a map, compute its own arrows, and store the result.

### Code — Iterative (JavaScript)

```javascript
var longestUnivaluePath = function(root) {
    if (root === null) return 0;                                 // edge case: empty tree

    let maxLen = 0;                                              // global max path length
    const arrowMap = new Map();                                  // node → longest single-direction arrow length
    const stack = [];                                            // explicit stack for DFS
    let current = root;                                          // pointer for traversal
    let lastVisited = null;                                      // track last processed node

    while (current !== null || stack.length > 0) {
        while (current !== null) {                               // go as far left as possible
            stack.push(current);
            current = current.left;
        }

        const peek = stack[stack.length - 1];                    // look at top of stack

        if (peek.right !== null && peek.right !== lastVisited) { // right child exists and not yet processed?
            current = peek.right;                                // go right
        } else {
            stack.pop();                                         // pop — both children are processed

            let leftArrow = 0;                                   // univalue extension going left
            let rightArrow = 0;                                  // univalue extension going right

            if (peek.left !== null && peek.left.val === peek.val) {
                leftArrow = (arrowMap.get(peek.left) || 0) + 1; // extend left child's arrow + 1 edge
            }
            if (peek.right !== null && peek.right.val === peek.val) {
                rightArrow = (arrowMap.get(peek.right) || 0) + 1; // extend right child's arrow + 1 edge
            }

            maxLen = Math.max(maxLen, leftArrow + rightArrow);   // path through this node
            arrowMap.set(peek, Math.max(leftArrow, rightArrow)); // store this node's best single-direction arrow

            lastVisited = peek;                                  // mark as processed
        }
    }

    return maxLen;                                               // return answer
};
```

**Line-by-line explanation:**

| Line | What it does |
|------|-------------|
| `if (root === null) return 0` | Edge case: empty tree has path length 0 |
| `const arrowMap = new Map()` | Stores each node's best single-direction univalue arrow length (equivalent to what `dfs` returns in the recursive approach) |
| `let current = root` | Pointer to traverse the tree |
| `let lastVisited = null` | Tracks the last node we fully processed — needed for post-order |
| `while (current !== null)` inner loop | Push nodes going left until we hit null |
| `peek = stack[stack.length - 1]` | Look at the top node without popping |
| `if (peek.right !== null && peek.right !== lastVisited)` | If right child exists and hasn't been processed yet, go right first |
| `stack.pop()` | Both children processed — now process this node |
| `leftArrow = (arrowMap.get(peek.left) \|\| 0) + 1` | Look up left child's arrow from map, add 1 edge |
| `rightArrow = (arrowMap.get(peek.right) \|\| 0) + 1` | Same for right child |
| `maxLen = Math.max(maxLen, leftArrow + rightArrow)` | Update global max |
| `arrowMap.set(peek, Math.max(leftArrow, rightArrow))` | Store result for parent to use later |
| `lastVisited = peek` | Mark this node as the most recently processed |

---

## Dry Run (Iterative): Example 1 — `root = [5,4,5,1,1,null,5]`

Expected answer: `2`

```
        5
       / \
      4   5
     / \   \
    1   1   5
```

**Initial state:** `maxLen = 0`, `stack = []`, `arrowMap = {}`, `current = 5`, `lastVisited = null`

---

### Phase 1: Go left as far as possible

- Push `5`, go left → Push `4`, go left → Push `1(L)`, go left → `null`, stop
- `stack = [5, 4, 1(L)]`

### Process 1(L):

- `peek = 1(L)`, right child = null, `lastVisited = null`
- Right is null → process 1(L)
- Pop `1(L)`. No matching children → `leftArrow = 0`, `rightArrow = 0`
- `maxLen = max(0, 0) = 0`
- `arrowMap = {1(L): 0}`, `lastVisited = 1(L)`
- `stack = [5, 4]`

### Process 4:

- `peek = 4`, right child = `1(R)`, `lastVisited = 1(L)` → `1(R) ≠ 1(L)` → go right
- `current = 1(R)`, push `1(R)` → go left → null, stop
- `stack = [5, 4, 1(R)]`

### Process 1(R):

- `peek = 1(R)`, right child = null → process it
- Pop `1(R)`. No matching children → `leftArrow = 0`, `rightArrow = 0`
- `maxLen = max(0, 0) = 0`
- `arrowMap = {1(L): 0, 1(R): 0}`, `lastVisited = 1(R)`
- `stack = [5, 4]`

### Process 4 (again):

- `peek = 4`, right child = `1(R)`, `lastVisited = 1(R)` → `1(R) === 1(R)` → process 4
- Pop `4`. left child `1(L).val = 1 ≠ 4` → `leftArrow = 0`. right child `1(R).val = 1 ≠ 4` → `rightArrow = 0`
- `maxLen = max(0, 0) = 0`
- `arrowMap = {..., 4: 0}`, `lastVisited = 4`
- `stack = [5]`

### Process 5(root):

- `peek = 5`, right child = `5(R)`, `lastVisited = 4` → `5(R) ≠ 4` → go right
- `current = 5(R)`, push `5(R)` → go left → null, stop
- `stack = [5, 5(R)]`

### Process 5(R):

- `peek = 5(R)`, right child = `5(leaf)`, `lastVisited = 4` → `5(leaf) ≠ 4` → go right
- `current = 5(leaf)`, push `5(leaf)` → go left → null, stop
- `stack = [5, 5(R), 5(leaf)]`

### Process 5(leaf):

- `peek = 5(leaf)`, right child = null → process it
- Pop `5(leaf)`. No children → `leftArrow = 0`, `rightArrow = 0`
- `maxLen = max(0, 0) = 0`
- `arrowMap = {..., 5(leaf): 0}`, `lastVisited = 5(leaf)`
- `stack = [5, 5(R)]`

### Process 5(R) (again):

- `peek = 5(R)`, right child = `5(leaf)`, `lastVisited = 5(leaf)` → match → process it
- Pop `5(R)`. left = null → `leftArrow = 0`. right child `5(leaf).val = 5 === 5` → `rightArrow = arrowMap.get(5(leaf)) + 1 = 0 + 1 = 1`
- `maxLen = max(0, 0 + 1) = 1`
- `arrowMap = {..., 5(R): 1}`, `lastVisited = 5(R)`
- `stack = [5]`

### Process 5(root) (again):

- `peek = 5`, right child = `5(R)`, `lastVisited = 5(R)` → match → process it
- Pop `5`. left child `4.val = 4 ≠ 5` → `leftArrow = 0`. right child `5(R).val = 5 === 5` → `rightArrow = arrowMap.get(5(R)) + 1 = 1 + 1 = 2`
- `maxLen = max(1, 0 + 2) = 2`
- `arrowMap = {..., 5: 2}`, `lastVisited = 5`
- `stack = []`

---

**Final result: `2`** ✅

---

## Dry Run (Iterative): Example 2 — `root = [1,4,5,4,4,null,5]`

Expected answer: `2`

```
        1
       / \
      4   5
     / \   \
    4   4   5
```

| Processing order | Node | leftArrow | rightArrow | maxLen | arrowMap entry |
|---|---|---|---|---|---|
| 1 | 4(L-leaf) | 0 | 0 | 0 | 4(L-leaf): 0 |
| 2 | 4(R-leaf) | 0 | 0 | 0 | 4(R-leaf): 0 |
| 3 | 4 | 1 (4=4✅) | 1 (4=4✅) | **2** | 4: 1 |
| 4 | 5(leaf) | 0 | 0 | 2 | 5(leaf): 0 |
| 5 | 5 | 0 | 1 (5=5✅) | 2 | 5: 1 |
| 6 | 1(root) | 0 (4≠1) | 0 (5≠1) | 2 | 1: 0 |

**Final result: `2`** ✅

---

### Time and Space Complexity (Iterative)

**Time: O(n)** — Same as optimized recursive. Each node is visited once and processed once with O(1) work per node.

**Space: O(n)** — The `arrowMap` stores an entry for every node → O(n). The stack holds at most O(h) entries. Total: **O(n)**.

---

---

## Complexity Comparison — All Approaches

| Approach | Time Complexity | Space Complexity | How arrows are computed |
|---|---|---|---|
| **Optimized (Recursive)** | O(n) | O(h) ≈ O(n) worst | Reuses children's return values — O(1) per node |
| **Brute Force (Recursive)** | O(n × h) ≈ O(n²) worst | O(h) ≈ O(n) worst | Separate `arrowLength()` DFS at each node — O(h) per node |
| **Iterative (Post-Order)** | O(n) | O(n) | Uses `arrowMap` to store children's results — O(1) per node |

---

## Summary

| Concept | Explanation |
|---|---|
| **Problem** | Find the longest path where all nodes have the same value (measured in edges) |
| **Key insight** | At each node, compute left and right univalue extensions; the path through that node = left + right edges |
| **Why return one direction?** | A parent can only continue a path in one direction, so we return `max(left, right)` to parent |
| **Optimized** | Post-order DFS — compute arrows bottom-up, O(1) per node → O(n) time |
| **Brute Force** | Same logic but runs separate `arrowLength()` DFS per node → O(n × h) time |
| **Iterative** | Explicit post-order stack + hash map for arrow lengths — same O(n) time, O(n) space |
| **Core difference** | Brute force re-traverses subtrees; optimized reuses child results |