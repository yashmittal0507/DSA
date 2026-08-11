### [Diameter of Binary Tree: LeetCode 543](https://leetcode.com/problems/diameter-of-binary-tree/description/)

---

## Understanding the Problem

We are given the `root` of a binary tree. We need to return the **diameter** of the tree.

**What is the diameter?**

The diameter is the length of the **longest path** between **any two nodes** in the tree. The length of a path = the **number of edges** between the two nodes.

> [!IMPORTANT]
> The longest path does **NOT** have to pass through the root! It can be entirely within a subtree.

---

## What is "Height" of a node?

We define height as: **the number of nodes on the longest path from that node down to a leaf** (including the node itself).

- `height(null) = 0` (no node → 0)
- `height(leaf) = 1` (just the leaf itself)
- `height(node) = 1 + max(height(left), height(right))`

```
Example:
        1          ← height = 3 (longest path: 1 → 2 → 4, has 3 nodes)
       / \
      2   3        ← height of 2 = 2, height of 3 = 1
     / \
    4   5          ← height = 1 (both are leaves)
```

**Why this definition matters:** If a node has `leftHeight` and `rightHeight` for its children, then:

`height(left_child) + height(right_child)` = **number of edges** on the path that goes from the deepest leaf on the left, up through this node, and down to the deepest leaf on the right.

---

## LeetCode Examples Explained

### Example 1: `root = [1, 2, 3, 4, 5]` → Output: `3`

```
        1
       / \
      2   3
     / \
    4   5
```

The longest path is `4 → 2 → 1 → 3` (or `5 → 2 → 1 → 3`), which has **3 edges**.

Let's check the diameter through each node:

| Node | height(left_child) | height(right_child) | Diameter through node | Path |
|------|-------------------|--------------------|-----------------------|------|
| 4 | 0 (null) | 0 (null) | 0 + 0 = **0** | just node 4 |
| 5 | 0 (null) | 0 (null) | 0 + 0 = **0** | just node 5 |
| 2 | 1 (node 4) | 1 (node 5) | 1 + 1 = **2** | 4 → 2 → 5 |
| 3 | 0 (null) | 0 (null) | 0 + 0 = **0** | just node 3 |
| **1** | **2 (node 2)** | **1 (node 3)** | 2 + 1 = **3** | **4 → 2 → 1 → 3** |

**Maximum diameter = 3** ✅

---

### Example 2: `root = [1, 2]` → Output: `1`

```
    1
   /
  2
```

The longest path is `2 → 1`, which has **1 edge**.

| Node | height(left_child) | height(right_child) | Diameter through node |
|------|-------------------|--------------------|-----------------------|
| 2 | 0 | 0 | **0** |
| **1** | **1 (node 2)** | **0 (null)** | 1 + 0 = **1** |

**Maximum diameter = 1** ✅

---

## Building Intuition Using Example 1

Let's think step by step using the tree `[1, 2, 3, 4, 5]`:

```
        1
       / \
      2   3
     / \
    4   5
```

**Step 1: What does a "path" look like in a tree?**

Any path between two nodes in a tree goes **up** from one node to some ancestor (the "turning point"), then **down** to the other node.

```
Path: 4 → 2 → 1 → 3

    4 goes UP to 2
    2 goes UP to 1    (node 1 is the "turning point")
    1 goes DOWN to 3
```

**Step 2: At every node, what's the longest path that uses this node as the turning point?**

If node `X` is the turning point:
- The path goes **down into X's left subtree** as deep as possible
- Then comes back **up through X**
- Then goes **down into X's right subtree** as deep as possible

So: **longest path through X = (deepest depth going left) + (deepest depth going right)**

**Step 3: "Deepest depth going left" = height of left child!**

For node `1`:
- Going left: 1 → 2 → 4 (or 1 → 2 → 5) → that's `height(2)` = 2 edges going down-left
- Going right: 1 → 3 → that's `height(3)` = 1 edge going down-right
- Longest path through node `1` = 2 + 1 = **3 edges** ✅

For node `2`:
- Going left: 2 → 4 → `height(4)` = 1 edge
- Going right: 2 → 5 → `height(5)` = 1 edge
- Longest path through node `2` = 1 + 1 = **2 edges**

**Step 4: The diameter = maximum "longest path through X" across ALL nodes**

We check every node as a potential turning point, and the maximum gives us the diameter.

> [!TIP]
> **Formula at each node:** `diameter_through_node = height(node.left) + height(node.right)`
>
> **Final answer:** `max of diameter_through_node across all nodes`

**This directly gives us the brute force approach!**

---

## Brute Force Approach (Top-Down, Recursive)

### The Idea

From our intuition:
1. Visit **every node** in the tree (using a traversal)
2. At each node, compute `height(left_child) + height(right_child)` = diameter through this node
3. Track the maximum diameter seen so far

### Why is it "brute force"?

For **each node**, we call `height()` which traverses its entire subtree. Then we move to the next node and call `height()` again — **re-visiting nodes we already saw!**

```
At node 1: calls height(2) → visits 2, 4, 5     AND height(3) → visits 3
At node 2: calls height(4) → visits 4 (AGAIN!)   AND height(5) → visits 5 (AGAIN!)
```

Heights of deeper nodes get recomputed **over and over** — that's the waste!

### Algorithm (Brute Force)

```
function height(node):
    if node is null → return 0
    return 1 + max(height(node.left), height(node.right))

function traverse(node):
    if node is null → return

    leftHeight  = height(node.left)
    rightHeight = height(node.right)
    maxDiameter = max(maxDiameter, leftHeight + rightHeight)

    traverse(node.left)      // check all nodes in left subtree
    traverse(node.right)     // check all nodes in right subtree

function diameterOfBinaryTree(root):
    maxDiameter = 0
    traverse(root)
    return maxDiameter
```

### Code — Brute Force (JavaScript)

```javascript
var diameterOfBinaryTree = function(root) {
    // height(node): returns number of nodes on longest path from node to leaf
    // height(null) = 0, height(leaf) = 1
    const height = (node) => {
        if (node === null) return 0;                                  // base case: null has height 0
        return 1 + Math.max(height(node.left), height(node.right));  // 1 (self) + taller child
    };

    let maxDiameter = 0;   // tracks the maximum diameter found so far

    // traverse every node and compute diameter through it
    const traverse = (node) => {
        if (node === null) return;                  // base case: nothing to check

        let leftHeight = height(node.left);         // compute height of left subtree
        let rightHeight = height(node.right);       // compute height of right subtree

        // diameter through this node = edges going left + edges going right
        maxDiameter = Math.max(maxDiameter, leftHeight + rightHeight);

        traverse(node.left);    // recurse: check all nodes in left subtree as turning points
        traverse(node.right);   // recurse: check all nodes in right subtree as turning points
    };

    traverse(root);
    return maxDiameter;
};
```

**Line-by-line explanation:**

| Line | What it does |
|------|-------------|
| `const height = (node) => { ... }` | Helper function that computes the height of a subtree (number of nodes on longest root-to-leaf path) |
| `if (node === null) return 0` | A null node has height 0 |
| `return 1 + Math.max(height(node.left), height(node.right))` | Height = 1 (this node) + the height of the taller child |
| `let maxDiameter = 0` | Initialize the answer to 0 |
| `const traverse = (node) => { ... }` | Visits every node to compute diameter through it |
| `if (node === null) return` | If we reach null, there's nothing to check |
| `let leftHeight = height(node.left)` | Get the height of the left subtree by traversing it |
| `let rightHeight = height(node.right)` | Get the height of the right subtree by traversing it |
| `maxDiameter = Math.max(maxDiameter, leftHeight + rightHeight)` | Update max diameter if the path through this node is longer |
| `traverse(node.left)` | Now check all nodes inside the left subtree as potential turning points |
| `traverse(node.right)` | Check all nodes inside the right subtree too |

---

## Dry Run (Brute Force): Example 1 — `root = [1, 2, 3, 4, 5]`

Expected answer: **3**

```
        1
       / \
      2   3
     / \
    4   5
```

**Initial state:** `maxDiameter = 0`

---

### 🟢 CALL 1: `traverse(1)` — starting at root

Node `1` is NOT null, so we compute heights of its children.

---

#### 📏 Computing `height(2)` — left child of root

| Call | Node | height(left) | height(right) | Returns |
|------|------|-------------|---------------|---------|
| `height(4)` | 4 | `height(null)` = 0 | `height(null)` = 0 | 1 + max(0,0) = **1** |
| `height(5)` | 5 | `height(null)` = 0 | `height(null)` = 0 | 1 + max(0,0) = **1** |
| `height(2)` | 2 | 1 (from node 4) | 1 (from node 5) | 1 + max(1,1) = **2** |

**`leftHeight = 2`**

---

#### 📏 Computing `height(3)` — right child of root

| Call | Node | height(left) | height(right) | Returns |
|------|------|-------------|---------------|---------|
| `height(3)` | 3 | `height(null)` = 0 | `height(null)` = 0 | 1 + max(0,0) = **1** |

**`rightHeight = 1`**

---

#### ⬅️ Back to `traverse(1)`

- `leftHeight = 2`, `rightHeight = 1`
- Diameter through node 1 = 2 + 1 = **3**
- `maxDiameter = max(0, 3)` = **3** 🔄
- Now recurse: `traverse(2)` and `traverse(3)`

---

### 🟢 CALL 2: `traverse(2)` — left child of root

#### 📏 Computing `height(4)` — left child of node 2 ⚠️ **(computed AGAIN!)**

| Call | Node | Returns |
|------|------|---------|
| `height(4)` | 4 | **1** (same as before — wasted work!) |

**`leftHeight = 1`**

#### 📏 Computing `height(5)` — right child of node 2 ⚠️ **(computed AGAIN!)**

| Call | Node | Returns |
|------|------|---------|
| `height(5)` | 5 | **1** (same as before — wasted work!) |

**`rightHeight = 1`**

#### ⬅️ Back to `traverse(2)`

- Diameter through node 2 = 1 + 1 = **2**
- `maxDiameter = max(3, 2)` = **3** (no change)
- Recurse: `traverse(4)` and `traverse(5)`

---

### 🟢 CALL 3: `traverse(4)` — leaf node

- `leftHeight = height(null) = 0`
- `rightHeight = height(null) = 0`
- Diameter through node 4 = 0 + 0 = **0**
- `maxDiameter = max(3, 0)` = **3** (no change)
- `traverse(null)` → return, `traverse(null)` → return

---

### 🟢 CALL 4: `traverse(5)` — leaf node

- `leftHeight = height(null) = 0`
- `rightHeight = height(null) = 0`
- Diameter through node 5 = 0 + 0 = **0**
- `maxDiameter = max(3, 0)` = **3** (no change)
- `traverse(null)` → return, `traverse(null)` → return

---

### 🟢 CALL 5: `traverse(3)` — right child of root

- `leftHeight = height(null) = 0`
- `rightHeight = height(null) = 0`
- Diameter through node 3 = 0 + 0 = **0**
- `maxDiameter = max(3, 0)` = **3** (no change)
- `traverse(null)` → return, `traverse(null)` → return

---

### ⬅️ All calls complete

**Final answer: `maxDiameter = 3`** ✅

---

### 🔴 The wasted work in brute force

| traverse() call | height() visits these nodes |
|---|---|
| `traverse(1)` | `height(2)` visits 2, 4, 5 + `height(3)` visits 3 → **4 nodes** |
| `traverse(2)` | `height(4)` visits 4 + `height(5)` visits 5 → **2 nodes** (already visited!) |
| `traverse(4)` | `height(null)` × 2 → **0 nodes** |
| `traverse(5)` | `height(null)` × 2 → **0 nodes** |
| `traverse(3)` | `height(null)` × 2 → **0 nodes** |

**Total height() node visits: 6** for a tree with 5 nodes. Nodes 4, 5 were visited twice.

---

## Dry Run (Brute Force): Example 2 — `root = [1, 2]`

Expected answer: **1**

```
    1
   /
  2
```

**Initial state:** `maxDiameter = 0`

---

### 🟢 CALL 1: `traverse(1)`

- `leftHeight = height(2)`:
  - `height(2)`: left = `height(null)` = 0, right = `height(null)` = 0 → returns `1 + max(0,0)` = **1**
- `rightHeight = height(null)` = **0**
- Diameter through node 1 = 1 + 0 = **1**
- `maxDiameter = max(0, 1)` = **1** 🔄
- Recurse: `traverse(2)` and `traverse(null)`

---

### 🟢 CALL 2: `traverse(2)`

- `leftHeight = height(null)` = **0**
- `rightHeight = height(null)` = **0**
- Diameter through node 2 = 0 + 0 = **0**
- `maxDiameter = max(1, 0)` = **1** (no change)
- `traverse(null)` → return, `traverse(null)` → return

---

### ⬅️ All calls complete

**Final answer: `maxDiameter = 1`** ✅

---

## Time and Space Complexity (Brute Force)

### Time Complexity: **O(n²)**

**How did we arrive at this?**

- `traverse()` visits **every node** → that's `n` calls
- At each node, `height()` traverses the entire subtree below → up to `O(n)` work per call
- Total: `n × O(n)` = **O(n²)**

**Worst case — skewed tree (like a linked list):**

```
1
 \
  2
   \
    3
     \
      4
```

- `traverse(1)` → `height()` visits all 4 nodes → 4 visits
- `traverse(2)` → `height()` visits 3 nodes → 3 visits
- `traverse(3)` → `height()` visits 2 nodes → 2 visits
- `traverse(4)` → `height()` visits 1 node → 1 visit
- Total = 4 + 3 + 2 + 1 = **10** = n(n+1)/2 = **O(n²)**

### Space Complexity: **O(n)**

**How did we arrive at this?**

- The recursion uses the **call stack**
- In a balanced tree, the stack depth is O(log n)
- In a skewed tree (worst case), the stack depth is O(n) — every node is on the stack
- No extra data structures used → space = **O(n)** for the call stack

---

---

## Optimized Approach (Bottom-Up, Recursive)

### Why is the brute force slow?

In brute force, we have **two separate functions**:
1. `traverse()` → visits every node
2. `height()` → also visits every node (called FROM traverse)

This means deeper nodes get visited many times.

### The Key Insight

**We can compute height AND update diameter in the SAME function!**

Look at the brute force logic at each node:
```
leftHeight  = height(node.left)
rightHeight = height(node.right)
maxDiameter = max(maxDiameter, leftHeight + rightHeight)   // ← this is the diameter update
return 1 + max(leftHeight, rightHeight)                     // ← this is the height return
```

Both operations need the **same two values** (`leftHeight` and `rightHeight`). So why compute them separately?

**Optimized idea:** Merge `traverse()` and `height()` into a **single function** that:
1. Recursively computes `leftHeight` and `rightHeight`
2. Updates `maxDiameter` with `leftHeight + rightHeight`
3. Returns the height of the current node

Now each node is visited **exactly once**.

| Approach | Functions | Node visits |
|---|---|---|
| **Brute Force** | `traverse()` calls `height()` separately | Each node visited multiple times → O(n²) |
| **Optimized** | Single `height()` that also updates diameter | Each node visited exactly once → O(n) |

### Algorithm (Optimized — Single Pass)

```
maxDiameter = 0

function height(node):
    if node is null → return 0

    leftHeight  = height(node.left)
    rightHeight = height(node.right)

    maxDiameter = max(maxDiameter, leftHeight + rightHeight)  // update diameter

    return 1 + max(leftHeight, rightHeight)                    // return height

function diameterOfBinaryTree(root):
    height(root)
    return maxDiameter
```

### Code — Optimized (JavaScript)

```javascript
var diameterOfBinaryTree = function(root) {
    let maxDiameter = 0;   // tracks the maximum diameter found so far

    // height(node): computes height AND updates maxDiameter at the same time
    const height = (node) => {
        if (node === null) return 0;                    // base case: null has height 0

        let leftHeight = height(node.left);             // get height of left subtree
        let rightHeight = height(node.right);           // get height of right subtree

        // diameter through this node = leftHeight + rightHeight (number of edges)
        maxDiameter = Math.max(maxDiameter, leftHeight + rightHeight);

        return 1 + Math.max(leftHeight, rightHeight);   // return height of this node
    };

    height(root);          // single DFS traversal does everything
    return maxDiameter;    // return the maximum diameter found
};
```

**Line-by-line explanation:**

| Line | What it does |
|------|-------------|
| `let maxDiameter = 0` | Initialize the answer — will be updated during traversal |
| `const height = (node) => { ... }` | Single function that computes height AND tracks diameter |
| `if (node === null) return 0` | Null has height 0 |
| `let leftHeight = height(node.left)` | Recursively get left subtree's height (left subtree is fully processed, diameter updated for all nodes below) |
| `let rightHeight = height(node.right)` | Same for right subtree |
| `maxDiameter = Math.max(maxDiameter, leftHeight + rightHeight)` | **The key line!** The path through this node has `leftHeight + rightHeight` edges. Update max if this is the longest path seen. |
| `return 1 + Math.max(leftHeight, rightHeight)` | Return this node's height to the parent so the parent can use it |
| `height(root)` | Kick off the single DFS traversal |
| `return maxDiameter` | The answer was accumulated during the traversal |

**Why this is the same logic as brute force:**

| Brute Force | Optimized |
|---|---|
| `leftHeight = height(node.left)` ✅ | `leftHeight = height(node.left)` ✅ |
| `rightHeight = height(node.right)` ✅ | `rightHeight = height(node.right)` ✅ |
| `maxDiameter = max(maxDiameter, leftHeight + rightHeight)` ✅ | `maxDiameter = max(maxDiameter, leftHeight + rightHeight)` ✅ |
| Height is computed in a **separate** function | Height computation **includes** the diameter update |
| Visits each node **multiple times** | Visits each node **exactly once** |

---

## Dry Run (Optimized): Example 1 — `root = [1, 2, 3, 4, 5]`

Expected answer: **3**

```
        1
       / \
      2   3
     / \
    4   5
```

**Initial state:** `maxDiameter = 0`

> [!TIP]
> **How to read this dry run:** We do a single DFS. At each node, we go left first, then right, then compute diameter and height — all in one pass. Each node is visited **only once**.

---

### 🟢 CALL 1: `height(1)` — start at root

- Node `1` is NOT null
- Go left → need `height(2)`

---

### 🟢 CALL 2: `height(2)` — left child of root

- Node `2` is NOT null
- Go left → need `height(4)`

---

### 🟢 CALL 3: `height(4)` — left child of node 2

- Node `4` is NOT null
- Go left → `height(null)` → returns **0**
- `leftHeight = 0`
- Go right → `height(null)` → returns **0**
- `rightHeight = 0`
- Diameter through node 4 = 0 + 0 = **0**
- `maxDiameter = max(0, 0)` = **0** (no change)
- Height = `1 + max(0, 0)` = **1**
- → return **1**

---

### ⬅️ Back to CALL 2: `height(2)`

- `leftHeight = 1` (from node 4) ✅
- Go right → need `height(5)`

---

### 🟢 CALL 4: `height(5)` — right child of node 2

- Node `5` is NOT null
- Go left → `height(null)` → returns **0**
- `leftHeight = 0`
- Go right → `height(null)` → returns **0**
- `rightHeight = 0`
- Diameter through node 5 = 0 + 0 = **0**
- `maxDiameter = max(0, 0)` = **0** (no change)
- Height = `1 + max(0, 0)` = **1**
- → return **1**

---

### ⬅️ Back to CALL 2: `height(2)`

- `leftHeight = 1` (from node 4), `rightHeight = 1` (from node 5)
- Diameter through node 2 = 1 + 1 = **2**
- `maxDiameter = max(0, 2)` = **2** 🔄
- Height = `1 + max(1, 1)` = **2**
- → return **2**

---

### ⬅️ Back to CALL 1: `height(1)`

- `leftHeight = 2` (from node 2) ✅
- Go right → need `height(3)`

---

### 🟢 CALL 5: `height(3)` — right child of root

- Node `3` is NOT null
- Go left → `height(null)` → returns **0**
- `leftHeight = 0`
- Go right → `height(null)` → returns **0**
- `rightHeight = 0`
- Diameter through node 3 = 0 + 0 = **0**
- `maxDiameter = max(2, 0)` = **2** (no change)
- Height = `1 + max(0, 0)` = **1**
- → return **1**

---

### ⬅️ Back to CALL 1: `height(1)`

- `leftHeight = 2` (from node 2), `rightHeight = 1` (from node 3)
- Diameter through node 1 = 2 + 1 = **3**
- `maxDiameter = max(2, 3)` = **3** 🔄
- Height = `1 + max(2, 1)` = **3**
- → return **3**

---

### Summary of all calls (Example 1)

| Call | Node | leftHeight | rightHeight | Diameter | maxDiameter | Height returned |
|------|------|-----------|------------|----------|-------------|-----------------|
| 3 | 4 | 0 | 0 | 0 | 0 | 1 |
| 4 | 5 | 0 | 0 | 0 | 0 | 1 |
| 2 | 2 | 1 | 1 | 2 | **2** 🔄 | 2 |
| 5 | 3 | 0 | 0 | 0 | 2 | 1 |
| 1 | 1 | 2 | 1 | 3 | **3** 🔄 | 3 |

**Total nodes visited: 5 (each exactly once!)** vs 6+ height visits in brute force.

**Final answer: `maxDiameter = 3`** ✅

---

## Dry Run (Optimized): Example 2 — `root = [1, 2]`

Expected answer: **1**

```
    1
   /
  2
```

**Initial state:** `maxDiameter = 0`

---

### 🟢 CALL 1: `height(1)` — start at root

- Go left → need `height(2)`

---

### 🟢 CALL 2: `height(2)` — left child of root

- Go left → `height(null)` → returns **0**
- `leftHeight = 0`
- Go right → `height(null)` → returns **0**
- `rightHeight = 0`
- Diameter through node 2 = 0 + 0 = **0**
- `maxDiameter = max(0, 0)` = **0** (no change)
- Height = `1 + max(0, 0)` = **1**
- → return **1**

---

### ⬅️ Back to CALL 1: `height(1)`

- `leftHeight = 1` (from node 2)
- Go right → `height(null)` → returns **0**
- `rightHeight = 0`
- Diameter through node 1 = 1 + 0 = **1**
- `maxDiameter = max(0, 1)` = **1** 🔄
- Height = `1 + max(1, 0)` = **2**
- → return **2**

---

### Summary of all calls (Example 2)

| Call | Node | leftHeight | rightHeight | Diameter | maxDiameter | Height returned |
|------|------|-----------|------------|----------|-------------|-----------------|
| 2 | 2 | 0 | 0 | 0 | 0 | 1 |
| 1 | 1 | 1 | 0 | 1 | **1** 🔄 | 2 |

**Final answer: `maxDiameter = 1`** ✅

---

## Time and Space Complexity (Optimized)

### Time Complexity: **O(n)**

**How did we arrive at this?**

- Single DFS traversal visits each node **exactly once**
- At each node, we do **O(1) work**: one comparison, one max, one addition
- Total: `n nodes × O(1) per node` = **O(n)**

**Compare with brute force:**
- Brute force: `traverse()` visits all n nodes, and each calls `height()` which visits up to n nodes → **O(n²)**
- Optimized: single `height()` visits all n nodes, doing diameter update **inside** the same call → **O(n)**

### Space Complexity: **O(n)**

**How did we arrive at this?**

- The space comes from the **recursion call stack**
- In a balanced tree: stack depth = O(log n) (tree height is log n)
- In a skewed tree (worst case): stack depth = O(n) (tree is like a linked list)
- No extra data structures → space = **O(n)** worst case

---

---

## Iterative Approach (Post-Order Traversal)

### Why Iterative?

The recursive solutions use the **call stack** implicitly. The iterative approach uses an **explicit stack** to simulate the same bottom-up (post-order) traversal. This can be useful when:
- You want to avoid stack overflow on very deep trees
- Interviewers ask for an iterative solution

### The Idea

Post-order traversal visits nodes in the order: **left child → right child → parent**. This is exactly what we need — compute children's heights before the parent's height.

We use:
- A **stack** to simulate DFS
- A **HashMap** to store computed heights (since we can't return values like in recursion)
- A `lastVisited` pointer to know when we're done with the right child

### Algorithm (Iterative)

```
heightMap = {null: 0}      // height of null = 0
stack = []
current = root
lastVisited = null
maxDiameter = 0

while current is not null OR stack is not empty:
    // Step 1: Push all left nodes onto stack
    while current is not null:
        stack.push(current)
        current = current.left

    peekNode = top of stack

    // Step 2: If right child exists and hasn't been visited, go right
    if peekNode.right exists AND peekNode.right ≠ lastVisited:
        current = peekNode.right

    // Step 3: Otherwise, process this node (both children are done)
    else:
        pop from stack
        leftHeight  = heightMap[peekNode.left]
        rightHeight = heightMap[peekNode.right]
        maxDiameter = max(maxDiameter, leftHeight + rightHeight)
        heightMap[peekNode] = 1 + max(leftHeight, rightHeight)
        lastVisited = peekNode

return maxDiameter
```

### Code — Iterative (JavaScript)

```javascript
var diameterOfBinaryTree = function(root) {
    if (root === null) return 0;                 // edge case: empty tree

    let maxDiameter = 0;                         // tracks the maximum diameter
    const heightMap = new Map();                  // stores computed heights
    heightMap.set(null, 0);                       // height of null = 0

    const stack = [];
    let current = root;                           // pointer to current node
    let lastVisited = null;                       // tracks the last processed node

    while (current !== null || stack.length > 0) {
        // Step 1: Go as far left as possible, pushing nodes onto stack
        while (current !== null) {
            stack.push(current);
            current = current.left;
        }

        // Peek at the top of the stack (don't pop yet)
        let peekNode = stack[stack.length - 1];

        // Step 2: If right child exists and hasn't been visited yet, go right
        if (peekNode.right !== null && peekNode.right !== lastVisited) {
            current = peekNode.right;
        } else {
            // Step 3: Both children processed — now process this node
            stack.pop();

            let leftHeight = heightMap.get(peekNode.left) ?? 0;    // get left child's height
            let rightHeight = heightMap.get(peekNode.right) ?? 0;  // get right child's height

            // Update diameter: path through this node = leftHeight + rightHeight
            maxDiameter = Math.max(maxDiameter, leftHeight + rightHeight);

            // Store this node's height for its parent to use later
            heightMap.set(peekNode, 1 + Math.max(leftHeight, rightHeight));

            lastVisited = peekNode;   // mark this node as processed
        }
    }

    return maxDiameter;
};
```

**Line-by-line explanation:**

| Line | What it does |
|------|-------------|
| `if (root === null) return 0` | Empty tree has diameter 0 |
| `const heightMap = new Map()` | Stores height of each processed node (replaces the recursive return value) |
| `heightMap.set(null, 0)` | Null children have height 0 |
| `let current = root` | Pointer that moves through the tree |
| `let lastVisited = null` | Tracks the last node we fully processed — needed to distinguish "going right" from "coming back from right" |
| `while (current !== null)` inner loop | Push all left descendants onto the stack (going as deep-left as possible) |
| `let peekNode = stack[stack.length - 1]` | Look at the top node without removing it |
| `if (peekNode.right !== null && peekNode.right !== lastVisited)` | If we haven't visited the right child yet, go right next |
| `current = peekNode.right` | Move to the right child (it will be pushed in the next outer iteration) |
| `stack.pop()` | We're done with both children — pop and process this node |
| `heightMap.get(peekNode.left) ?? 0` | Get the left child's height from the map (returns 0 if null) |
| `maxDiameter = Math.max(...)` | Same diameter formula: leftHeight + rightHeight |
| `heightMap.set(peekNode, ...)` | Store this node's height so its parent can look it up later |
| `lastVisited = peekNode` | Mark as processed so we don't re-enter its right subtree |

### Time and Space Complexity (Iterative)

**Time: O(n)** — Each node is pushed and popped from the stack exactly once. At each node, we do O(1) work.

**Space: O(n)** — The stack holds at most O(n) nodes (skewed tree). The HashMap stores a height for each of the n nodes → O(n). Total: **O(n)**.

> [!TIP]
> The iterative solution has the **same time and space complexity** as the optimized recursive solution. The main advantage is avoiding potential stack overflow from deep recursion.

---

---

## Complexity Comparison — All Approaches

| Approach | Time Complexity | Space Complexity | Key characteristic |
|---|---|---|---|
| **Brute Force (Recursive)** | O(n²) | O(n) call stack | Two separate functions; heights recomputed |
| **Optimized (Recursive)** | O(n) | O(n) call stack | Single function; height + diameter merged |
| **Iterative (Post-Order)** | O(n) | O(n) stack + hashmap | Explicit stack; no recursion; avoids stack overflow |

---

## Summary

| Concept | Explanation |
|---|---|
| **Problem** | Find the longest path (in edges) between any two nodes in a binary tree |
| **Key insight** | At each node, the longest path through it = height(left_child) + height(right_child) |
| **Diameter** | Maximum of `height(left) + height(right)` across ALL nodes |
| **Brute Force** | For each node: compute heights separately → O(n²) due to repeated work |
| **Optimized** | Single DFS: compute height AND update diameter in the same function → O(n) |
| **Iterative** | Post-order traversal with explicit stack + hashmap → O(n), avoids recursion |
| **Core difference** | Brute force has 2 functions (traverse + height); Optimized merges them into 1 |