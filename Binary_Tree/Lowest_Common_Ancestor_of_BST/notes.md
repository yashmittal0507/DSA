### [Lowest Common Ancestor of a Binary Search Tree: LeetCode 235](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/)

---

## Understanding the Problem

We are given a **Binary Search Tree (BST)** and two nodes `p` and `q` that are guaranteed to exist in the tree. We need to find the **Lowest Common Ancestor (LCA)** of `p` and `q`.

---

## What is LCA (Lowest Common Ancestor)?

The **Lowest Common Ancestor** of two nodes `p` and `q` is the **deepest (lowest) node** in the tree that has **both `p` and `q` as descendants**.

> [!IMPORTANT]
> A node **can be a descendant of itself**. So if `p` is an ancestor of `q`, then `p` itself is the LCA.

Think of it like a family tree — the LCA is the **closest shared ancestor** of two people.

```
        6
       / \
      2   8
     / \ / \
    0  4 7  9
      / \
     3   5
```

- LCA of `0` and `5` → **2** (node 2 is the closest ancestor that has both 0 and 5 in its subtree)
- LCA of `2` and `8` → **6** (the root — because 2 is in the left subtree, 8 is in the right subtree, and 6 is the first node that contains both)
- LCA of `2` and `4` → **2** (node 2 IS an ancestor of 4, and a node can be its own descendant — so 2 is the LCA)

---

## What makes BST special for LCA?

In a **Binary Search Tree**, every node follows this rule:
- All nodes in the **left subtree** have values **less than** the current node
- All nodes in the **right subtree** have values **greater than** the current node

This ordering gives us a **free compass** — we can determine which direction `p` and `q` lie just by comparing their values with the current node. In a regular binary tree we'd have no such shortcut.

---

## LeetCode Examples Explained

### Example 1: `root = [6,2,8,0,4,7,9,null,null,3,5]`, `p = 2`, `q = 8` → Output: `6`

```
        6
       / \
      2   8
     / \ / \
    0  4 7  9
      / \
     3   5
```

- `p = 2` is in the **left** subtree of `6`
- `q = 8` is in the **right** subtree of `6`
- They are on **opposite sides** of `6`, so `6` is the point where they **split** → **LCA = 6**

### Example 2: `root = [6,2,8,0,4,7,9,null,null,3,5]`, `p = 2`, `q = 4` → Output: `2`

```
        6
       / \
      2   8
     / \ / \
    0  4 7  9
      / \
     3   5
```

- `p = 2` and `q = 4` → node `4` is inside node `2`'s subtree
- Node `2` is an ancestor of `4`, and since a node can be its own descendant → **LCA = 2**

### Example 3: `root = [2,1]`, `p = 2`, `q = 1` → Output: `2`

```
    2
   /
  1
```

- `p = 2` is the root, `q = 1` is its left child
- Node `2` is an ancestor of `1` → **LCA = 2**

---

## Building the Intuition Using an Example

Let's use Example 1 to understand how to find LCA step by step.

```
        6
       / \
      2   8
     / \ / \
    0  4 7  9
      / \
     3   5
```

**Goal: Find LCA of `p = 2` and `q = 8`**

### Approach 1: The "Find Paths" Approach (leads to Brute Force)

**What if we find the path from root to each node, then compare?**

- Path from root to `p = 2`: `6 → 2`
- Path from root to `q = 8`: `6 → 8`

Now compare both paths side by side:

```
Path to p=2:  6 → 2
Path to q=8:  6 → 8
              ↑
              Last common node = 6
```

The **last node that appears in BOTH paths** is the LCA = **6** ✅

Let's try another: **LCA of `p = 3` and `q = 5`**

- Path from root to `p = 3`: `6 → 2 → 4 → 3`
- Path from root to `q = 5`: `6 → 2 → 4 → 5`

```
Path to p=3:  6 → 2 → 4 → 3
Path to q=5:  6 → 2 → 4 → 5
                       ↑
                       Last common node = 4
```

LCA = **4** ✅

**How do we find the path in a BST?** Using the BST property:
- If `target < current node` → go left
- If `target > current node` → go right
- If `target == current node` → found it!

This gives us the **brute force** approach.

---

### Approach 2: The "Split Point" Approach (leads to Optimized Solution)

Look at the paths above again. Notice something:

```
Path to p=2:  6 → 2
Path to q=8:  6 → 8
```

At node `6`: `p = 2 < 6` (goes left) and `q = 8 > 6` (goes right). They **split** here!

```
Path to p=3:  6 → 2 → 4 → 3
Path to q=5:  6 → 2 → 4 → 5
```

At node `6`: both `3 < 6` and `5 < 6` → both go left → continue
At node `2`: both `3 > 2` and `5 > 2` → both go right → continue
At node `4`: `3 < 4` (goes left) and `5 > 4` (goes right) → they **split** here!

**The key observation:** The LCA is the **first node where `p` and `q` split into different subtrees** (or one of them equals the current node).

Three cases at any node:
1. **Both `p` and `q` are smaller** than current node → LCA must be in the **left** subtree
2. **Both `p` and `q` are greater** than current node → LCA must be in the **right** subtree
3. **Otherwise** (they split, or one equals the current node) → current node IS the LCA

This gives us the **optimized** approach — no need to store paths at all!

---

## Optimized Solution: Top-Down (Using BST Split Point)

### Why is this optimized?

Instead of finding two separate paths and comparing them, we just walk down the tree **once** looking for the split point. The moment `p` and `q` go in different directions (or one of them equals the current node), we've found the LCA.

### Algorithm

```
function lowestCommonAncestor(root, p, q):
    current = root

    while current is not null:
        if p.val < current.val AND q.val < current.val:
            current = current.left          // both are smaller → go left
        else if p.val > current.val AND q.val > current.val:
            current = current.right         // both are greater → go right
        else:
            return current                  // split point found → this is the LCA
```

### Code — Optimized (JavaScript)

```javascript
var lowestCommonAncestor = function(root, p, q) {
    // Start from the root and walk down the tree
    let current = root;

    while (current) {
        // Case 1: Both p and q are in the LEFT subtree (both values < current)
        if (p.val < current.val && q.val < current.val) {
            current = current.left;
        }
        // Case 2: Both p and q are in the RIGHT subtree (both values > current)
        else if (p.val > current.val && q.val > current.val) {
            current = current.right;
        }
        // Case 3: p and q are on different sides, OR one of them IS current
        // → current node is the LCA (the split point)
        else {
            return current;
        }
    }
};
```

### Code — Optimized (Python)

```python
def lowestCommonAncestor(root, p, q):
    # Start from the root and walk down
    current = root

    while current:
        # Case 1: Both p and q are smaller → LCA is in the left subtree
        if p.val < current.val and q.val < current.val:
            current = current.left
        # Case 2: Both p and q are greater → LCA is in the right subtree
        elif p.val > current.val and q.val > current.val:
            current = current.right
        # Case 3: Split point — one is left, one is right (or one equals current)
        else:
            return current
```

### Line-by-Line Explanation

| Line | What it does |
|------|-------------|
| `let current = root` | Start traversal from the root of the BST |
| `while (current)` | Keep walking until we find the LCA (guaranteed since p and q exist) |
| `if (p.val < current.val && q.val < current.val)` | Both p and q have smaller values → they must both be in the left subtree |
| `current = current.left` | Move to the left child to continue searching |
| `else if (p.val > current.val && q.val > current.val)` | Both p and q have larger values → they must both be in the right subtree |
| `current = current.right` | Move to the right child to continue searching |
| `else return current` | p and q are on different sides (or one equals current) → this is the split point = LCA |

> [!IMPORTANT]
> The `else` case covers **three** situations:
> 1. `p` is in the left subtree and `q` is in the right subtree
> 2. `q` is in the left subtree and `p` is in the right subtree
> 3. `current` equals `p` or `q` (and the other is in one of its subtrees)
>
> In ALL three cases, the current node is the LCA!

---

## Dry Run (Optimized): Example 1

### `root = [6,2,8,0,4,7,9,null,null,3,5]`, `p = 2`, `q = 8` → Expected: `6`

```
        6
       / \
      2   8
     / \ / \
    0  4 7  9
      / \
     3   5
```

Initial state: `current = 6`

---

### 🔄 Iteration 1: `current = 6`

| Step | Detail |
|------|--------|
| Check | `p.val(2) < current.val(6)` → true, `q.val(8) < current.val(6)` → false |
| Case 1? | `2 < 6 AND 8 < 6` → `true AND false` → **NO** |
| Check | `p.val(2) > current.val(6)` → false, `q.val(8) > current.val(6)` → true |
| Case 2? | `2 > 6 AND 8 > 6` → `false AND true` → **NO** |
| Case 3 (else) | p=2 is on the LEFT of 6, q=8 is on the RIGHT of 6 → **SPLIT!** |
| **Action** | **return current (node 6)** |

**Final answer: `6`** ✅

> Only **1 iteration** — the split happened at the root itself!

---

## Dry Run (Optimized): Example 2

### `root = [6,2,8,0,4,7,9,null,null,3,5]`, `p = 2`, `q = 4` → Expected: `2`

```
        6
       / \
      2   8
     / \ / \
    0  4 7  9
      / \
     3   5
```

Initial state: `current = 6`

---

### 🔄 Iteration 1: `current = 6`

| Step | Detail |
|------|--------|
| Case 1? | `p.val(2) < 6 AND q.val(4) < 6` → `true AND true` → **YES** |
| **Action** | Both are smaller → move left: `current = node 2` |

---

### 🔄 Iteration 2: `current = 2`

| Step | Detail |
|------|--------|
| Case 1? | `p.val(2) < 2 AND q.val(4) < 2` → `false AND false` → **NO** |
| Case 2? | `p.val(2) > 2 AND q.val(4) > 2` → `false AND true` → **NO** |
| Case 3 (else) | `p.val(2) == current.val(2)` → p IS the current node! |
| **Action** | **return current (node 2)** |

**Final answer: `2`** ✅

> `p` itself is the LCA because `q = 4` is in `p`'s subtree.

---

## Dry Run (Optimized): Example 3

### `root = [2,1]`, `p = 2`, `q = 1` → Expected: `2`

```
    2
   /
  1
```

Initial state: `current = 2`

---

### 🔄 Iteration 1: `current = 2`

| Step | Detail |
|------|--------|
| Case 1? | `p.val(2) < 2 AND q.val(1) < 2` → `false AND true` → **NO** |
| Case 2? | `p.val(2) > 2 AND q.val(1) > 2` → `false AND false` → **NO** |
| Case 3 (else) | `p.val(2) == current.val(2)` → p IS the current node |
| **Action** | **return current (node 2)** |

**Final answer: `2`** ✅

---

## Time and Space Complexity: Optimized Solution

### Time Complexity: **O(h)** where `h` = height of the BST

**How did we arrive at this?**
- In each iteration of the while loop, we move **one level down** the tree (either left or right).
- The maximum number of levels we can move down = **height of the tree**.
- Each iteration does O(1) work (just comparisons).
- Total iterations ≤ h → **O(h)**

**What is `h`?**
- **Balanced BST**: h = log(n) → Time = **O(log n)** 🎉
- **Skewed BST** (like a linked list): h = n → Time = **O(n)** 😕

### Space Complexity: **O(1)**

**How did we arrive at this?**
- We only use a single variable `current` — no extra arrays, no recursion stack.
- No matter how big the tree is, we use the **same constant amount of memory**.
- → **O(1)** ✅

---

---

## Brute Force: Find Paths and Compare

### Why is this the "brute force"?

Instead of cleverly using the BST split point, we:
1. Find the **full path** from root to `p` (storing all nodes along the way)
2. Find the **full path** from root to `q` (storing all nodes along the way)
3. Compare both paths to find the **last common node**

This requires **extra space** for storing paths and **two traversals** instead of one.

| | Optimized (Split Point) | Brute Force (Find Paths) |
|---|---|---|
| **Traversals** | 1 single walk down | 2 walks (root→p, root→q) + 1 comparison |
| **Extra space** | O(1) — just a pointer | O(h) — two arrays for paths |
| **Core idea** | Find where paths diverge on-the-fly | Store paths, then compare |

### Algorithm (Brute Force)

```
function findPath(root, target):
    path = []
    current = root
    while current is not null:
        path.append(current)
        if target.val < current.val:
            current = current.left
        else if target.val > current.val:
            current = current.right
        else:
            break                      // found the target
    return path

function lowestCommonAncestor(root, p, q):
    pathP = findPath(root, p)          // e.g. [6, 2]
    pathQ = findPath(root, q)          // e.g. [6, 8]

    lca = null
    for i from 0 to min(len(pathP), len(pathQ)) - 1:
        if pathP[i] == pathQ[i]:
            lca = pathP[i]             // update LCA to the last matching node
        else:
            break                      // paths diverged, stop
    return lca
```

> [!IMPORTANT]
> **Why `min(len(pathP), len(pathQ))`?**
>
> The two paths can have **different lengths** because `p` and `q` may be at different depths in the tree.
>
> ```
> Example 2: p=2, q=4
>
> pathP: [6, 2]         ← length 2 (p is at depth 1)
> pathQ: [6, 2, 4]      ← length 3 (q is at depth 2)
> ```
>
> If we looped up to `len(pathQ)` (3), at `i = 2` we'd access `pathP[2]` — which **doesn't exist** (index out of bounds!).
>
> We only need to compare up to where the **shorter path ends** — beyond that, there's nothing to compare. The LCA is always the **last common node** before the paths diverge, which must be within the length of the shorter path.

### Code — Brute Force (JavaScript)

```javascript
var lowestCommonAncestor = function(root, p, q) {
    // Helper: find the path from root to a target node in the BST
    const findPath = (root, target) => {
        // This array will store every node we visit on the way to target
        const path = [];
        let current = root;

        // Walk down the BST toward the target
        while (current) {
            // Add the current node to the path
            path.push(current);

            // Use BST property to decide direction
            if (target.val < current.val) {
                // Target is smaller → it must be in the left subtree
                current = current.left;
            } else if (target.val > current.val) {
                // Target is larger → it must be in the right subtree
                current = current.right;
            } else {
                // target.val === current.val → we found the target, stop
                break;
            }
        }
        return path;
    };

    // Step 1: Find path from root to p
    const pathP = findPath(root, p);
    // Step 2: Find path from root to q
    const pathQ = findPath(root, q);

    // Step 3: Compare both paths to find the last common node
    let lca = null;
    for (let i = 0; i < Math.min(pathP.length, pathQ.length); i++) {
        // As long as both paths visit the SAME node, update LCA
        if (pathP[i] === pathQ[i]) {
            lca = pathP[i];
        } else {
            // Paths diverged — the previous node was the LCA
            break;
        }
    }
    return lca;
};
```

### Code — Brute Force (Python)

```python
def lowestCommonAncestor(root, p, q):
    def find_path(root, target):
        # Store every node visited on the path from root to target
        path = []
        current = root

        while current:
            # Add current node to path
            path.append(current)

            if target.val < current.val:
                # Target is smaller → go left
                current = current.left
            elif target.val > current.val:
                # Target is larger → go right
                current = current.right
            else:
                # Found the target node → stop
                break

        return path

    # Step 1: Find path from root to p
    path_p = find_path(root, p)
    # Step 2: Find path from root to q
    path_q = find_path(root, q)

    # Step 3: Compare paths and find last common node
    lca = None
    for i in range(min(len(path_p), len(path_q))):
        if path_p[i] == path_q[i]:
            lca = path_p[i]    # update LCA to last matching node
        else:
            break              # paths diverged
    return lca
```

### Line-by-Line Explanation

**`findPath` function:**

| Line | What it does |
|------|-------------|
| `const path = []` | Create an empty array to record every node on the path from root to target |
| `let current = root` | Start from the root |
| `while (current)` | Keep walking until we reach a null (shouldn't happen since target exists) |
| `path.push(current)` | Record this node — it's part of the path |
| `if (target.val < current.val)` | Target is smaller than current node — by BST property, target is in the left subtree |
| `current = current.left` | Move to the left child |
| `else if (target.val > current.val)` | Target is larger — it's in the right subtree |
| `current = current.right` | Move to the right child |
| `else break` | Target value matches current node — we found it, stop |

**Main function:**

| Line | What it does |
|------|-------------|
| `pathP = findPath(root, p)` | Get the list of all nodes from root down to p |
| `pathQ = findPath(root, q)` | Get the list of all nodes from root down to q |
| `let lca = null` | Will hold the last node common to both paths |
| `for (let i = 0; ...)` | Walk through both paths simultaneously |
| `if (pathP[i] === pathQ[i])` | Both paths visit the same node at position i — this node is a common ancestor |
| `lca = pathP[i]` | Update LCA (we keep updating to get the DEEPEST common ancestor) |
| `else break` | Paths diverged — the last updated `lca` is our answer |

---

## Dry Run (Brute Force): Example 1

### `root = [6,2,8,0,4,7,9,null,null,3,5]`, `p = 2`, `q = 8` → Expected: `6`

```
        6
       / \
      2   8
     / \ / \
    0  4 7  9
      / \
     3   5
```

---

### Step 1: `findPath(root, p=2)`

| Iteration | `current` | Action | `path` after |
|-----------|-----------|--------|-------------|
| 1 | 6 | `path.push(6)`. `2 < 6` → go left | `[6]` |
| 2 | 2 | `path.push(2)`. `2 == 2` → found! break | `[6, 2]` |

**pathP = `[6, 2]`**

---

### Step 2: `findPath(root, q=8)`

| Iteration | `current` | Action | `path` after |
|-----------|-----------|--------|-------------|
| 1 | 6 | `path.push(6)`. `8 > 6` → go right | `[6]` |
| 2 | 8 | `path.push(8)`. `8 == 8` → found! break | `[6, 8]` |

**pathQ = `[6, 8]`**

---

### Step 3: Compare paths

```
pathP: [6, 2]
pathQ: [6, 8]
```

| i | `pathP[i]` | `pathQ[i]` | Same? | `lca` updated to |
|---|-----------|-----------|-------|------------------|
| 0 | 6 | 6 | ✅ YES | **6** |
| 1 | 2 | 8 | ❌ NO → break | — |

**Final answer: `6`** ✅

---

## Dry Run (Brute Force): Example 2

### `root = [6,2,8,0,4,7,9,null,null,3,5]`, `p = 2`, `q = 4` → Expected: `2`

```
        6
       / \
      2   8
     / \ / \
    0  4 7  9
      / \
     3   5
```

---

### Step 1: `findPath(root, p=2)`

| Iteration | `current` | Action | `path` after |
|-----------|-----------|--------|-------------|
| 1 | 6 | `path.push(6)`. `2 < 6` → go left | `[6]` |
| 2 | 2 | `path.push(2)`. `2 == 2` → found! break | `[6, 2]` |

**pathP = `[6, 2]`**

---

### Step 2: `findPath(root, q=4)`

| Iteration | `current` | Action | `path` after |
|-----------|-----------|--------|-------------|
| 1 | 6 | `path.push(6)`. `4 < 6` → go left | `[6]` |
| 2 | 2 | `path.push(2)`. `4 > 2` → go right | `[6, 2]` |
| 3 | 4 | `path.push(4)`. `4 == 4` → found! break | `[6, 2, 4]` |

**pathQ = `[6, 2, 4]`**

---

### Step 3: Compare paths

```
pathP: [6, 2]
pathQ: [6, 2, 4]
```

| i | `pathP[i]` | `pathQ[i]` | Same? | `lca` updated to |
|---|-----------|-----------|-------|------------------|
| 0 | 6 | 6 | ✅ YES | **6** |
| 1 | 2 | 2 | ✅ YES | **2** |
| — | (pathP ends — loop stops since `min(2,3) = 2`) | | | |

**Final answer: `2`** ✅

> The path to `q = 4` goes **through** `p = 2`, so `2` is the last common node.

---

## Dry Run (Brute Force): Example 3

### `root = [2,1]`, `p = 2`, `q = 1` → Expected: `2`

```
    2
   /
  1
```

---

### Step 1: `findPath(root, p=2)`

| Iteration | `current` | Action | `path` after |
|-----------|-----------|--------|-------------|
| 1 | 2 | `path.push(2)`. `2 == 2` → found! break | `[2]` |

**pathP = `[2]`**

---

### Step 2: `findPath(root, q=1)`

| Iteration | `current` | Action | `path` after |
|-----------|-----------|--------|-------------|
| 1 | 2 | `path.push(2)`. `1 < 2` → go left | `[2]` |
| 2 | 1 | `path.push(1)`. `1 == 1` → found! break | `[2, 1]` |

**pathQ = `[2, 1]`**

---

### Step 3: Compare paths

```
pathP: [2]
pathQ: [2, 1]
```

| i | `pathP[i]` | `pathQ[i]` | Same? | `lca` updated to |
|---|-----------|-----------|-------|------------------|
| 0 | 2 | 2 | ✅ YES | **2** |
| — | (pathP ends — loop stops since `min(1,2) = 1`) | | | |

**Final answer: `2`** ✅

---

## Time and Space Complexity: Brute Force

### Time Complexity: **O(h)** where `h` = height of the BST

**How did we arrive at this?**
- `findPath(root, p)` walks from root to `p` → at most `h` steps
- `findPath(root, q)` walks from root to `q` → at most `h` steps
- Path comparison loop → at most `h` iterations
- Total: `h + h + h` = **O(h)**

**What is `h`?**
- **Balanced BST**: h = log(n) → Time = **O(log n)**
- **Skewed BST**: h = n → Time = **O(n)**

### Space Complexity: **O(h)**

**How did we arrive at this?**
- `pathP` stores up to `h` nodes (the entire path from root to p)
- `pathQ` stores up to `h` nodes (the entire path from root to q)
- Total extra space: `h + h` = **O(h)**

> [!IMPORTANT]
> **This is the key difference from the optimized solution.** The optimized solution uses **O(1)** space (just a pointer), while brute force uses **O(h)** space for storing paths.

---

## Complexity Comparison

| Approach | Time Complexity | Space Complexity | Notes |
|---|---|---|---|
| **Optimized (Split Point)** | O(h) | **O(1)** | Single traversal, no extra storage |
| **Brute Force (Find Paths)** | O(h) | **O(h)** | Two path arrays stored |

> Where `h` = height of the BST. For balanced BST: `h = log(n)`. For skewed BST: `h = n`.

**Both have the same time complexity — the difference is space:**
- Optimized finds the answer **on-the-fly** with just a pointer → O(1) space
- Brute force **stores entire paths** then compares → O(h) space

---

### Summary: Core Idea

| Concept | Explanation |
|---|---|
| **LCA** | The deepest node that has both `p` and `q` as descendants (a node can be its own descendant) |
| **BST Property** | Left subtree < node < right subtree — gives us a compass for direction |
| **Optimized** | Walk down from root; when `p` and `q` split (go different directions), that's the LCA |
| **Brute Force** | Store paths root→p and root→q, then find last common node in both paths |
| **Key insight** | The LCA is the **first node where `p` and `q` diverge** into different subtrees |
| **Space advantage** | Optimized: O(1) vs Brute Force: O(h) — no need to store paths |
