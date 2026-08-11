### [Balanced Binary Tree: LeetCode 110](https://leetcode.com/problems/balanced-binary-tree/description/)

---

## Understanding the Problem

We are given the `root` of a binary tree. We need to determine if the tree is **height-balanced**.

**What is a height-balanced binary tree?**

A binary tree where **for EVERY node**, the height difference between its left subtree and right subtree is **at most 1**.

> [!IMPORTANT]
> The key word is **"every node"** — not just the root! Even if the root looks balanced, if ANY node deep inside the tree is unbalanced, the whole tree is **not balanced**.

---

## What is "Height" of a tree/node?

The **height** of a node = the number of **edges** on the longest path from that node down to a leaf.

- A **leaf node** (no children) has height **0**
- A **null/empty node** has height **-1** (or some use 0 — we'll use -1 for cleaner math)
- A node's height = `1 + max(height of left child, height of right child)`

```
Example:
        3          ← height = 2 (longest path: 3 → 20 → 15 or 3 → 20 → 7, both have 2 edges)
       / \
      9   20       ← height of 9 = 0 (leaf), height of 20 = 1
         /  \
        15   7     ← height = 0 (both are leaves)
```

---

## LeetCode Examples Explained

### Example 1: `root = [3, 9, 20, null, null, 15, 7]` → Output: `true`

```
        3
       / \
      9   20
         /  \
        15   7
```

Let's check **every node**:

| Node | Left subtree height | Right subtree height | Difference | Balanced? |
|------|---------------------|----------------------|------------|-----------|
| 15 | -1 (null) | -1 (null) | 0 | ✅ |
| 7 | -1 (null) | -1 (null) | 0 | ✅ |
| 9 | -1 (null) | -1 (null) | 0 | ✅ |
| 20 | 0 (node 15) | 0 (node 7) | 0 | ✅ |
| **3** | **0 (node 9)** | **1 (node 20)** | **1** | **✅** |

Every node has height difference ≤ 1 → **Tree is balanced!** ✅

---

### Example 2: `root = [1, 2, 2, 3, 3, null, null, 4, 4]` → Output: `false`

```
            1
           / \
          2    2
         / \
        3    3
       / \
      4    4
```

Let's check the nodes (bottom-up):

| Node | Left subtree height | Right subtree height | Difference | Balanced? |
|------|---------------------|----------------------|------------|-----------|
| 4 (both) | -1 | -1 | 0 | ✅ |
| 3 (left) | 0 (node 4) | 0 (node 4) | 0 | ✅ |
| 3 (right) | -1 | -1 | 0 | ✅ |
| 2 (left) | 1 (node 3→4) | 0 (node 3) | 1 | ✅ |
| 2 (right) | -1 | -1 | 0 | ✅ |
| **1 (root)** | **3 (left subtree)** | **1 (right subtree)** | **2** | **❌** |

At root node `1`: left subtree height = 3, right subtree height = 1. Difference = **2 > 1** → **Not balanced!** ❌

---

### Example 3: `root = []` → Output: `true`

An empty tree is trivially balanced (there are no nodes to violate the rule).

---

## How did we arrive at the Brute Force approach?

### Step 1: What do we need to check?

For the tree to be balanced, we need to verify **two things at every node**:
1. The **height difference** between left and right subtrees is ≤ 1
2. The left subtree **itself** is balanced
3. The right subtree **itself** is balanced

### Step 2: How to get the height of a subtree?

We can write a simple recursive function:

```
function height(node):
    if node is null → return -1
    return 1 + max(height(node.left), height(node.right))
```

### Step 3: The Brute Force idea

For **every node** in the tree:
1. Calculate the height of its left subtree
2. Calculate the height of its right subtree
3. Check if the difference is ≤ 1
4. Also recursively check if left and right subtrees are themselves balanced

---

## Brute Force Approach

### Why is it "brute force"?

For **each node**, we call `height()` which traverses the entire subtree below it. Then we move to the next node and call `height()` again — **re-traversing nodes we already visited!**

```
        1              ← isBalanced(1): calls height(2) AND height(2-right)
       / \                then calls isBalanced(2-left) which calls height(3) again!
      2    2           ← isBalanced(2): calls height(3) and height(3)
     / \                  but height(3) was ALREADY computed in the parent's call!
    3    3             ← same nodes visited MULTIPLE times
```

The height of deeper nodes gets recalculated **over and over** — that's the waste!

### Algorithm (Brute Force)

```
function height(node):
    if node is null → return -1
    leftHeight = height(node.left)
    rightHeight = height(node.right)
    return 1 + max(leftHeight, rightHeight)

function isBalanced(node):
    if node is null → return true       // empty tree is balanced

    leftHeight = height(node.left)       // calculate left subtree height
    rightHeight = height(node.right)     // calculate right subtree height

    if abs(leftHeight - rightHeight) > 1:
        return false                      // this node is unbalanced

    // Even if THIS node is balanced, check children too!
    return isBalanced(node.left) AND isBalanced(node.right)
```

**Why can't we just return `true` after the height check? Why do we need `isBalanced(root.left) AND isBalanced(root.right)`?**

Because checking the height difference at the **current node** only tells you that **this one node** is balanced. It does NOT guarantee that the nodes **inside** its subtrees are also balanced.

Consider this tricky tree:

```
         1
        / \
       2   3
      /     \
     4       5
    /         \
   6           7
```

At the root node `1`:
- Left subtree height = 3 (path: 1→2→4→6)
- Right subtree height = 3 (path: 1→3→5→7)
- Difference = `|3 - 3| = 0` ≤ 1 ✅ — **root looks perfectly balanced!**

But look at node `2`:
- Left height = 2 (path: 2→4→6)
- Right height = -1 (null — no right child!)
- Difference = `|2 - (-1)| = 3` ❌ — **node 2 is UNBALANCED!**

If we just returned `true` after checking the root, we'd give a **wrong answer**. The root's heights happen to match, but the subtrees are internally broken.

> [!IMPORTANT]
> **The rule says "EVERY node must be balanced"**, not just the root. So after checking the current node, we must also ask:
> - Is the left subtree balanced all the way down? → `isBalanced(root.left)`
> - Is the right subtree balanced all the way down? → `isBalanced(root.right)`
>
> Only if **all three** checks pass (current node + left subtree + right subtree), we return `true`.

### Code — Brute Force (JavaScript)

```javascript
var isBalanced = function(root) {
    if (root === null) return true;

    const height = (node) => {
        if (node === null) return -1;
        return 1 + Math.max(height(node.left), height(node.right));
    };

    let leftHeight = height(root.left);
    let rightHeight = height(root.right);

    if (Math.abs(leftHeight - rightHeight) > 1) return false;

    return isBalanced(root.left) && isBalanced(root.right);
};
```

### Code — Brute Force (Python)

```python
def isBalanced(root):
    if root is None:
        return True

    def height(node):
        if node is None:
            return -1
        return 1 + max(height(node.left), height(node.right))

    left_height = height(root.left)
    right_height = height(root.right)

    if abs(left_height - right_height) > 1:
        return False

    return isBalanced(root.left) and isBalanced(root.right)
```

---

## Dry Run (Brute Force): Example 1 — `root = [3, 9, 20, null, null, 15, 7]`

Expected answer: **true**

```
        3
       / \
      9   20
         /  \
        15   7
```

---

### 🟢 CALL 1: `isBalanced(3)` — checking the root

- Node `3` is NOT null, so we proceed.
- We need the height of its left and right subtrees.

---

#### 📏 Computing `height(9)` — left subtree of root

### 🟢 CALL h1: `height(9)`

- Node `9` is NOT null
- Go left: `height(null)` → returns **-1**
- Go right: `height(null)` → returns **-1**
- Height of node `9` = `1 + max(-1, -1)` = `1 + (-1)` = **0**
- → return **0**

---

#### 📏 Computing `height(20)` — right subtree of root

### 🟢 CALL h2: `height(20)`

- Node `20` is NOT null
- Go left: need `height(15)`

  ### 🟢 CALL h3: `height(15)`
  - `height(null)` → -1, `height(null)` → -1
  - Height = `1 + max(-1, -1)` = **0** → return **0**

- Go right: need `height(7)`

  ### 🟢 CALL h4: `height(7)`
  - `height(null)` → -1, `height(null)` → -1
  - Height = `1 + max(-1, -1)` = **0** → return **0**

- Height of node `20` = `1 + max(0, 0)` = **1**
- → return **1**

---

#### ⬅️ Back to CALL 1: `isBalanced(3)`

- `leftHeight = 0` (from node 9)
- `rightHeight = 1` (from node 20)
- `|0 - 1| = 1` which is **≤ 1** ✅ — root node is fine!
- But we must also check: `isBalanced(9) AND isBalanced(20)`

---

### 🟢 CALL 2: `isBalanced(9)` — checking left child

- Node `9` is NOT null
- `height(null)` = -1, `height(null)` = -1
- `|(-1) - (-1)| = 0` which is **≤ 1** ✅
- `isBalanced(null)` → true, `isBalanced(null)` → true
- → return **true** ✅

---

### 🟢 CALL 3: `isBalanced(20)` — checking right child

- Node `20` is NOT null
- `height(15)` = 0, `height(7)` = 0 ⚠️ **(computed AGAIN! — wasted work!)**
- `|0 - 0| = 0` which is **≤ 1** ✅
- `isBalanced(15)` → true (leaf), `isBalanced(7)` → true (leaf)
- → return **true** ✅

---

#### ⬅️ Back to CALL 1

- Root is balanced: ✅
- Left subtree balanced: ✅
- Right subtree balanced: ✅
- **Final answer: `true`** ✅

---

### 🔴 The wasted work in brute force

Notice how `height(15)` and `height(7)` were computed **twice**:
1. First when computing `height(20)` inside `isBalanced(3)`
2. Again when computing heights inside `isBalanced(20)`

| Function call | Nodes visited |
|---|---|
| `isBalanced(3)` calls `height()` | visits 3, 9, 20, 15, 7 → **all 5 nodes** |
| `isBalanced(9)` calls `height()` | visits 9 → **1 node** |
| `isBalanced(20)` calls `height()` | visits 20, 15, 7 → **3 nodes** (already visited above!) |
| `isBalanced(15)` calls `height()` | visits 15 → **1 node** |
| `isBalanced(7)` calls `height()` | visits 7 → **1 node** |

**Total node visits: 11** for a tree of just 5 nodes! For larger trees, this blows up to **O(n²)**.

---

## Dry Run (Brute Force): Example 2 — `root = [1, 2, 2, 3, 3, null, null, 4, 4]`

Expected answer: **false**

```
            1
           / \
          2    2
         / \
        3    3
       / \
      4    4
```

---

### 🟢 CALL 1: `isBalanced(1)` — checking the root

- Need `height(left subtree)` and `height(right subtree)` of root.

---

#### 📏 Computing `height(2-left)` — left subtree of root

```
height(2) → left child is 3-left
  height(3-left) → left child is 4-left
    height(4-left) → both children null → return 0
    height(4-right) → both children null → return 0
    height(3-left) = 1 + max(0, 0) = 1
  height(3-right) → both children null → return 0
  height(2-left) = 1 + max(1, 0) = 2
```

**Left subtree height = 2**

---

#### 📏 Computing `height(2-right)` — right subtree of root

```
height(2-right) → both children null → return 0
```

**Right subtree height = 0**

---

#### ⬅️ Back to CALL 1: `isBalanced(1)`

- `leftHeight = 2`
- `rightHeight = 0`
- `|2 - 0| = 2` which is **> 1** ❌
- **return `false` immediately!** — no need to check further

**Final answer: `false`** ❌

> 💡 In the brute force approach, we got lucky here — the imbalance was at the root, so we caught it early. But if the imbalance was deep inside the tree, we would have done a LOT of wasted height calculations before finding it.

---

---

## Optimized Approach: Single-Pass DFS (Bottom-Up)

### Why is the brute force slow?

In brute force, for **every node**, we call `height()` which traverses the **entire subtree** below it. This means nodes near the bottom get visited over and over — once for every ancestor's `isBalanced()` call.

| Approach | What happens at each node |
|---|---|
| **Brute Force** | Compute height (traverses subtree) + then recurse on children (traverses subtree AGAIN) |
| **Optimized** | Compute height AND check balance **in a single traversal** — visit each node only ONCE |

### The Key Insight

Instead of checking balance and computing height **separately**, we can do **both at the same time** during a single bottom-up traversal:

1. Recursively get the height of left subtree
2. Recursively get the height of right subtree
3. **While we're at it**, check if the height difference is > 1
4. If any subtree is unbalanced, **propagate `−1` upward** as a signal

**The trick:** If we detect an imbalance at any node, we return **-1** instead of the actual height. This `-1` bubbles up all the way, and we never do unnecessary work again.

### Algorithm (Optimized — Single Pass)

```
function checkHeight(node):
    if node is null → return 0          // null node has height 0 (using 0-based here)

    leftHeight = checkHeight(node.left)
    if leftHeight === -1 → return -1     // left subtree is unbalanced, propagate failure!

    rightHeight = checkHeight(node.right)
    if rightHeight === -1 → return -1    // right subtree is unbalanced, propagate failure!

    if abs(leftHeight - rightHeight) > 1:
        return -1                         // THIS node is unbalanced, signal failure!

    return 1 + max(leftHeight, rightHeight)  // balanced! return actual height


function isBalanced(root):
    return checkHeight(root) !== -1
```

> [!TIP]
> **How to read the `-1` signal:** Think of `-1` as a "poison" value. Once any node returns `-1`, every ancestor also returns `-1` immediately without doing any extra work. The poison bubbles up to the root, and we know the tree is unbalanced.

### Why is this better?

- We visit **each node exactly once** — no repeated height calculations!
- As soon as we find an imbalance, we **short-circuit** — no need to check the rest of the tree.

### Code — Optimized (JavaScript)

```javascript
var isBalanced = function(root) {
    const checkHeight = (node) => {
        if (node === null) return 0;

        let leftHeight = checkHeight(node.left);
        if (leftHeight === -1) return -1;   // left subtree unbalanced

        let rightHeight = checkHeight(node.right);
        if (rightHeight === -1) return -1;  // right subtree unbalanced

        if (Math.abs(leftHeight - rightHeight) > 1) return -1;  // current node unbalanced

        return 1 + Math.max(leftHeight, rightHeight);  // return height
    };

    return checkHeight(root) !== -1;
};
```

### Code — Optimized (Python)

```python
def isBalanced(root):
    def check_height(node):
        if node is None:
            return 0

        left_height = check_height(node.left)
        if left_height == -1:
            return -1   # left subtree unbalanced

        right_height = check_height(node.right)
        if right_height == -1:
            return -1   # right subtree unbalanced

        if abs(left_height - right_height) > 1:
            return -1   # current node unbalanced

        return 1 + max(left_height, right_height)  # return height

    return check_height(root) != -1
```

---

## Dry Run (Optimized): Example 1 — `root = [3, 9, 20, null, null, 15, 7]`

Expected answer: **true**

```
        3
       / \
      9   20
         /  \
        15   7
```

> [!TIP]
> **How to read this dry run:** We do a single DFS traversal. At each node we go left first, then right, then compute the height and check balance — all in one pass. Watch how each node is visited **only once**.

---

### 🟢 CALL 1: `checkHeight(3)` — start at root

- Node `3` is NOT null
- Go left first → need `checkHeight(9)`

---

### 🟢 CALL 2: `checkHeight(9)` — left child of root

- Node `9` is NOT null
- Go left → `checkHeight(null)` → returns **0**
- `leftHeight = 0` (not -1, so left is fine ✅)
- Go right → `checkHeight(null)` → returns **0**
- `rightHeight = 0` (not -1, so right is fine ✅)
- Check: `|0 - 0| = 0 ≤ 1` ✅ balanced!
- Height = `1 + max(0, 0)` = **1**
- → return **1**

---

### ⬅️ Back to CALL 1: `checkHeight(3)`

- `leftHeight = 1` (from node 9) — not -1, so left subtree is fine ✅
- Go right → need `checkHeight(20)`

---

### 🟢 CALL 3: `checkHeight(20)` — right child of root

- Node `20` is NOT null
- Go left → need `checkHeight(15)`

  ### 🟢 CALL 4: `checkHeight(15)`
  - `checkHeight(null)` → 0, `checkHeight(null)` → 0
  - `|0 - 0| = 0 ≤ 1` ✅
  - Height = `1 + max(0, 0)` = **1**
  - → return **1**

- `leftHeight = 1` (not -1) ✅
- Go right → need `checkHeight(7)`

  ### 🟢 CALL 5: `checkHeight(7)`
  - `checkHeight(null)` → 0, `checkHeight(null)` → 0
  - `|0 - 0| = 0 ≤ 1` ✅
  - Height = `1 + max(0, 0)` = **1**
  - → return **1**

- `rightHeight = 1` (not -1) ✅
- Check: `|1 - 1| = 0 ≤ 1` ✅ balanced!
- Height = `1 + max(1, 1)` = **2**
- → return **2**

---

### ⬅️ Back to CALL 1: `checkHeight(3)`

- `leftHeight = 1` (from node 9) ✅
- `rightHeight = 2` (from node 20) ✅
- Check: `|1 - 2| = 1 ≤ 1` ✅ balanced!
- Height = `1 + max(1, 2)` = **3**
- → return **3**

---

### Final check: `checkHeight(3)` returned **3** (not -1)

**→ `isBalanced` returns `true`** ✅

---

### Summary of all calls (Example 1)

| Call | Node | leftHeight | rightHeight | Difference | Balanced? | Returns |
|------|------|-----------|------------|------------|-----------|---------|
| 2 | 9 | 0 | 0 | 0 | ✅ | 1 |
| 4 | 15 | 0 | 0 | 0 | ✅ | 1 |
| 5 | 7 | 0 | 0 | 0 | ✅ | 1 |
| 3 | 20 | 1 | 1 | 0 | ✅ | 2 |
| 1 | 3 | 1 | 2 | 1 | ✅ | 3 |

**Every node returned a valid height (never -1) → Tree is balanced!**

**Total nodes visited: 5** (each node exactly once!) vs 11 in brute force.

---

## Dry Run (Optimized): Example 2 — `root = [1, 2, 2, 3, 3, null, null, 4, 4]`

Expected answer: **false**

```
            1
           / \
          2    2
         / \
        3    3
       / \
      4    4
```

---

### 🟢 CALL 1: `checkHeight(1)` — start at root

- Go left → need `checkHeight(2-left)`

---

### 🟢 CALL 2: `checkHeight(2-left)` — left child of root

- Go left → need `checkHeight(3-left)`

---

### 🟢 CALL 3: `checkHeight(3-left)` — left child of node 2

- Go left → need `checkHeight(4-left)`

---

### 🟢 CALL 4: `checkHeight(4-left)` — leaf node

- `checkHeight(null)` → 0, `checkHeight(null)` → 0
- `|0 - 0| = 0 ≤ 1` ✅
- Height = `1 + max(0, 0)` = **1** → return **1**

---

### ⬅️ Back to CALL 3: `checkHeight(3-left)`

- `leftHeight = 1` (from node 4-left) ✅
- Go right → need `checkHeight(4-right)`

### 🟢 CALL 5: `checkHeight(4-right)` — leaf node

- `checkHeight(null)` → 0, `checkHeight(null)` → 0
- `|0 - 0| = 0 ≤ 1` ✅
- Height = `1 + max(0, 0)` = **1** → return **1**

---

### ⬅️ Back to CALL 3: `checkHeight(3-left)`

- `leftHeight = 1`, `rightHeight = 1`
- `|1 - 1| = 0 ≤ 1` ✅
- Height = `1 + max(1, 1)` = **2** → return **2**

---

### ⬅️ Back to CALL 2: `checkHeight(2-left)`

- `leftHeight = 2` (from node 3-left) ✅
- Go right → need `checkHeight(3-right)`

### 🟢 CALL 6: `checkHeight(3-right)` — leaf node

- `checkHeight(null)` → 0, `checkHeight(null)` → 0
- `|0 - 0| = 0 ≤ 1` ✅
- Height = `1 + max(0, 0)` = **1** → return **1**

---

### ⬅️ Back to CALL 2: `checkHeight(2-left)`

- `leftHeight = 2` (from 3-left), `rightHeight = 1` (from 3-right)
- `|2 - 1| = 1 ≤ 1` ✅ — this node is fine
- Height = `1 + max(2, 1)` = **3** → return **3**

---

### ⬅️ Back to CALL 1: `checkHeight(1)`

- `leftHeight = 3` (from 2-left) ✅
- Go right → need `checkHeight(2-right)`

### 🟢 CALL 7: `checkHeight(2-right)` — right child of root (leaf!)

- `checkHeight(null)` → 0, `checkHeight(null)` → 0
- `|0 - 0| = 0 ≤ 1` ✅
- Height = `1 + max(0, 0)` = **1** → return **1**

---

### ⬅️ Back to CALL 1: `checkHeight(1)`

- `leftHeight = 3` (deep left subtree)
- `rightHeight = 1` (shallow right subtree)
- **Check: `|3 - 1| = 2 > 1` ❌ — UNBALANCED!**
- → return **-1** 🔴 (poison signal!)

---

### Final check: `checkHeight(1)` returned **-1**

**→ `isBalanced` returns `false`** ❌

---

### Summary of all calls (Example 2)

| Call | Node | leftHeight | rightHeight | Difference | Balanced? | Returns |
|------|------|-----------|------------|------------|-----------|---------|
| 4 | 4-left | 0 | 0 | 0 | ✅ | 1 |
| 5 | 4-right | 0 | 0 | 0 | ✅ | 1 |
| 3 | 3-left | 1 | 1 | 0 | ✅ | 2 |
| 6 | 3-right | 0 | 0 | 0 | ✅ | 1 |
| 2 | 2-left | 2 | 1 | 1 | ✅ | 3 |
| 7 | 2-right | 0 | 0 | 0 | ✅ | 1 |
| **1** | **1 (root)** | **3** | **1** | **2** | **❌** | **-1** 🔴 |

**The imbalance was at the root node (difference = 2). The `-1` was returned immediately.**

---

### 🔴 What if the imbalance was deeper? (The power of early exit)

Imagine a tree where the imbalance is at a deep left node. In the optimized approach:

```
checkHeight(deep-unbalanced-node) returns -1
    ↑ its parent sees -1, immediately returns -1 (no right subtree check!)
        ↑ grandparent sees -1, immediately returns -1
            ↑ ... all the way to root
```

The `-1` **short-circuits** the entire traversal. Once we find ONE unbalanced node, we skip all remaining work!

**Dry Run — Early Exit Example:**

```
            1
           / \
          2   3
         /     \
        4       5
       /
      6
     /
    7
```

Node `4` is unbalanced: left height = 2 (4→6→7), right height = -1 (null), difference = 3.
The right subtree rooted at `3` has 2 nodes. Let's see how many we **skip**.

---

#### 🟢 CALL 1: `checkHeight(1)` → go left

#### 🟢 CALL 2: `checkHeight(2)` → go left

#### 🟢 CALL 3: `checkHeight(4)` → go left

#### 🟢 CALL 4: `checkHeight(6)` → go left

#### 🟢 CALL 5: `checkHeight(7)` — leaf
- left = `checkHeight(null)` → 0, right = `checkHeight(null)` → 0
- `|0-0| = 0` ✅, return `1 + max(0,0)` = **1**

#### ⬅️ Back in CALL 4: `checkHeight(6)`
- `leftHeight = 1` (from node 7), not -1 ✅
- right = `checkHeight(null)` → 0
- `|1-0| = 1 ≤ 1` ✅, return `1 + max(1,0)` = **2**

#### ⬅️ Back in CALL 3: `checkHeight(4)`
- `leftHeight = 2` (from node 6), not -1 ✅
- right = `checkHeight(null)` → 0
- **`|2-0| = 2 > 1` ❌ → return -1** 🔴

#### ⬅️ Back in CALL 2: `checkHeight(2)`
- `leftHeight = -1` 🔴 → **immediately return -1!**
- ⚠️ **We NEVER check `checkHeight(2.right)` — skipped!**

#### ⬅️ Back in CALL 1: `checkHeight(1)`
- `leftHeight = -1` 🔴 → **immediately return -1!**
- ⚠️ **We NEVER check `checkHeight(3)` — the entire right subtree (nodes 3, 5) is SKIPPED!**

#### Final: `checkHeight(1)` returned -1 → `isBalanced` returns **false** ❌

**What got skipped:**

```
            1
           / \
          2   3       ← SKIPPED (never visited)
         /     \
        4       5     ← SKIPPED (never visited)
       / 🔴
      6
     /
    7
```

| Nodes visited | Nodes skipped |
|---|---|
| 1, 2, 4, 6, 7 (5 nodes) | 3, 5 (2 nodes) |

The poison `-1` at node `4` bubbled up through `2` → `1`, and we **never touched the right subtree**. In a large tree with thousands of nodes on the right, this saves massive work!

---

## Complexity Comparison — All Approaches

| Approach | Time Complexity | Space Complexity |
|---|---|---|
| Brute Force | O(n²) — height called for every node, each traverses subtree | O(n) call stack (for skewed tree) |
| **Optimized (Single Pass DFS)** | **O(n)** — each node visited exactly once | **O(n)** call stack (for skewed tree) |

> Where `n` = total number of nodes in the tree.

**Why brute force is O(n²):**
- `isBalanced()` is called on every node → O(n) calls
- Each call to `height()` traverses the subtree → up to O(n) per call
- Worst case (skewed tree): n + (n-1) + (n-2) + ... + 1 = **O(n²)**

**Why optimized is O(n):**
- Single DFS traversal visits each node **exactly once**
- At each node, we do O(1) work (compare heights, compute max)
- Total: **O(n)**

---

### Summary: The Core Idea

| Concept | Explanation |
|---|---|
| **Problem** | Check if every node's left/right subtree heights differ by ≤ 1 |
| **Brute Force** | For each node: compute height (separate traversal) + recurse → O(n²) |
| **Optimized** | Single bottom-up DFS: compute height AND check balance simultaneously → O(n) |
| **The `-1` trick** | Return -1 as a "poison" signal when imbalance found — it bubbles up instantly |
| **Key insight** | Instead of two separate tasks (check balance + compute height), merge them into one recursive function |

---

## Why Not BFS for This Problem?

In the Minimum Depth problem, BFS was the optimized approach. So why doesn't BFS work well here?

**The difference comes down to the direction information flows:**

| | Minimum Depth | Balanced Binary Tree |
|---|---|---|
| **What we need** | Find the **first leaf** (nearest to root) | Check **height of subtrees** at every node |
| **Direction of info** | Top-down — answer found as we go **down** | Bottom-up — heights only known **after** visiting all descendants |
| **BFS advantage** | Stop at first leaf — early exit ✅ | No early exit — must visit children before knowing parent's height ❌ |

**The core issue:**

To check if node `X` is balanced, you need the **heights** of its left and right subtrees. But heights are only known **after** fully traversing everything below `X`.

```
BFS visits:   3 → 9 → 20 → 15 → 7     (top-down, level by level)
Heights flow: 15,7 → 20 → then 9 → 3   (bottom-up, leaves answer first)
```

BFS goes in the **wrong direction** — it visits the root first, but the root's height is the last thing we can compute.

**Could you force BFS?** Technically yes, but it's ugly and has no advantage:
1. Do a full BFS to collect all nodes
2. Process them in **reverse level-order** (bottom-up), computing heights in a hash map
3. Check balance at each node using stored heights

This is more code, uses extra space for the hash map, and still visits every node — **no benefit over DFS**.

**Rule of thumb:**
- Need info **top-down** (first leaf, shortest path)? → **BFS shines**
- Need info **bottom-up** (heights, subtree properties)? → **DFS/recursion is natural**
