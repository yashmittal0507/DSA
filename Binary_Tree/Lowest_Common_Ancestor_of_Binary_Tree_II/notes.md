### [Lowest Common Ancestor of a Binary Tree II: LeetCode 1644](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree-ii/)

---

## Understanding the Problem

We are given a **Binary Tree** (NOT a BST) and two nodes `p` and `q`. We need to find the **Lowest Common Ancestor (LCA)** of `p` and `q`.

> [!IMPORTANT]
> **KEY DIFFERENCE from LeetCode 236 (LCA I):**
> - In LCA I: `p` and `q` are **guaranteed to exist** in the tree.
> - In LCA II: `p` and `q` may **NOT exist** in the tree. If either one doesn't exist, return **null**.

This single difference changes our entire approach because we can **no longer take shortcuts** — we must verify both nodes actually exist.

---

## What is LCA (Lowest Common Ancestor)?

The **Lowest Common Ancestor** of two nodes `p` and `q` is the **deepest (lowest) node** in the tree that has **both `p` and `q` as descendants**.

> [!IMPORTANT]
> A node **can be a descendant of itself**. So if `p` is an ancestor of `q`, then `p` itself is the LCA.

Think of it like a family tree — the LCA is the **closest shared ancestor** of two people.

```
        3
       / \
      5   1
     / \ / \
    6  2 0  8
      / \
     7   4
```

- LCA of `5` and `1` → **3** (node 3 is the closest ancestor that has both 5 and 1 in its subtree)
- LCA of `5` and `4` → **5** (node 5 IS an ancestor of 4, and a node can be its own descendant — so 5 is the LCA)
- LCA of `5` and `10` → **null** (node 10 does NOT exist in the tree!)

### Why is LCA II harder than LCA I?

In **LCA I**, we know both nodes exist. So when our DFS finds `p`, we can **return immediately** — we're guaranteed `q` is somewhere else, and the recursion will find it.

In **LCA II**, we **cannot return early**. Imagine we find `p = 5`:
- Maybe `q = 4` is below node 5 — then `5` is the LCA ✅
- Maybe `q = 10` doesn't exist at all — then we must return **null** ❌

If we return early at node 5 (like LCA I), we **never search below it** and never discover whether `q` actually exists. We'd wrongly report `5` as the LCA when `q` isn't even in the tree!

| | LCA I (LeetCode 236) | LCA II (LeetCode 1644) |
|---|---|---|
| **p, q guaranteed?** | YES — both always exist | NO — either may be missing |
| **Can return early?** | YES — safe to stop at p or q | NO — must search full tree |
| **Return when not found** | N/A (never happens) | Return **null** |

---

## LeetCode Examples Explained

### Example 1: `root = [3,5,1,6,2,0,8,null,null,7,4]`, `p = 5`, `q = 1` → Output: `3`

```
        3
       / \
      5   1
     / \ / \
    6  2 0  8
      / \
     7   4
```

- Both `p = 5` and `q = 1` **exist** in the tree ✅
- `p = 5` is in the **left** subtree of `3`, `q = 1` is in the **right** subtree
- They are on **opposite sides** of `3` → **LCA = 3**

### Example 2: `p = 5`, `q = 4` → Output: `5`

- Both exist ✅. `q = 4` is inside `p = 5`'s subtree
- Node `5` is an ancestor of `4` → **LCA = 5**

### Example 3: `p = 5`, `q = 10` → Output: `null`

- `p = 5` exists ✅, but `q = 10` does **NOT exist** in the tree ❌
- Since one node is missing → **return null**

---

## Simple Explanation: What Makes LCA II Different?

Think of it this way:

**LCA I (Easy version):**
- You're told: "Find the meeting point of two people in a family tree"
- **Guarantee:** Both people definitely exist in the family tree
- **Strategy:** As soon as you find one person, you can mark that spot and keep looking for the other

**LCA II (Harder version):**
- You're told: "Find the meeting point of two people in a family tree"
- **Problem:** One or both people might NOT be in the family tree at all!
- **Strategy:** You CANNOT mark a spot when you find the first person, because you need to check if the second person exists BELOW that spot. If you stop early, you'll never know if the second person was supposed to be a descendant!

### Real-World Analogy

Imagine you're looking for two friends (Alice and Bob) in a building:

**LCA I:** You know both are definitely in the building
- You find Alice on floor 3 → Great! Mark floor 3
- Keep searching for Bob
- Find their common floor

**LCA II:** You're not sure if both are in the building
- You find Alice on floor 3 → **WAIT!** Don't mark yet
- Bob might be on floor 4 (below Alice's office)
- OR Bob might not be in the building at all
- You need to search Alice's entire floor AND below before deciding
- Only after searching everywhere can you say: "Both are here, their meeting point is X" OR "Bob isn't here, return null"

---

## Building the Intuition Using an Example

```
        3
       / \
      5   1
     / \ / \
    6  2 0  8
      / \
     7   4
```

### Why can't we just use LCA I's approach?

Let's first try LCA I's optimized approach (return early when p or q found) on **Example 3: `p = 5`, `q = 10`**:

```
LCA I approach on p=5, q=10:

dfs(3): 3 is not p(5), not q(10) → search children
├── dfs(5): 5 === p(5) → return 5 immediately! ⬆️  (STOPS — never searches below 5)
├── dfs(1): searches entire right subtree, never finds 10 → returns null
│
│  left = 5, right = null → return 5

WRONG ANSWER: returns 5, but q=10 doesn't exist! Should be null.
```

**The problem:** We returned `5` immediately when we found `p`, but we **never verified** that `q = 10` actually exists. LCA I assumes both exist, but LCA II cannot make that assumption.

**The fix:** Don't return early. Always search the **entire** tree first, then check if both were found.

---

### Approach 1: The "Find Paths" Approach (leads to Brute Force)

**What if we find the path from root to each node, then compare?**

Since this is a general binary tree (not BST), we use **DFS with backtracking** to find paths.

**Example 1: `p = 5`, `q = 1`** — both exist:

- Path from root to `p = 5`: `3 → 5` (found ✅)
- Path from root to `q = 1`: `3 → 1` (found ✅)

```
Path to p=5:  3 → 5
Path to q=1:  3 → 1
              ↑
              Last common node = 3
```

LCA = **3** ✅

**Example 3: `p = 5`, `q = 10`** — q doesn't exist:

- Path from root to `p = 5`: `3 → 5` (found ✅)
- Path from root to `q = 10`: DFS searches entire tree, never finds 10 → **empty path** ❌

Since `q` has no path (doesn't exist) → return **null** ✅

**The brute force naturally handles the "not found" case** — if `findPath` returns false / empty path, we know the node doesn't exist and return null.

---

### Approach 2: The "Search-Then-Check" Approach (leads to Optimized Solution)

The optimized solution from LCA I is:
```
if (node === p || node === q) return node;   // check BEFORE recursion (early return)
left = dfs(node.left)
right = dfs(node.right)
```

**The fix for LCA II: move the check AFTER the recursive calls:**
```
left = dfs(node.left)                        // search children FIRST
right = dfs(node.right)
if (node === p || node === q) return node;   // check AFTER recursion
```

Let's trace **Example 3: `p = 5`, `q = 10`** with this fix:

```
dfs(3): search children first
├── dfs(5): search children first (doesn't return early!)
│   ├── dfs(6): leaf, not p, not q → null
│   ├── dfs(2): searches 7, 4 → all null
│   │  Now check: 5 === p(5)? YES → count=1, return 5
│   └── returns 5
├── dfs(1): searches 0, 8 → all null. 1 is not p or q → null
│   └── returns null
│  left=5, right=null → return 5

result = 5, but count = 1 (only p found, q=10 never found)
count !== 2 → return null ✅
```

**Key insights:**
1. By checking `node === p || node === q` **AFTER** recursion, we search below p to verify q exists
2. We use a `count` variable to track how many of p, q were actually found
3. Only return the LCA result if `count === 2` (both found)

This is just **one line moved** + **one counter added** compared to LCA I!

---

## Optimized Solution: Top-Down Recursive DFS

### Why is this optimized?

Instead of finding two separate paths (brute force), we use a **single recursive DFS** that:
1. Searches the **entire** tree (no early returns)
2. Counts how many of `p`, `q` were found
3. Returns the LCA only if both exist

### Algorithm

```
count = 0

function dfs(node):
    if node is null: return null

    // Search children FIRST (no early return!)
    left  = dfs(node.left)
    right = dfs(node.right)

    // Check current node AFTER searching children
    if node is p OR node is q:
        count += 1
        return node

    // Combine results (same as LCA I)
    if left is not null AND right is not null:
        return node          // both sides found → this is LCA
    return left OR right     // propagate whichever side found something

result = dfs(root)
return result if count == 2 else null
```

### Code — Optimized (JavaScript)

```javascript
var lowestCommonAncestor = function(root, p, q) {
    // Count tracks how many of p, q were actually found in the tree
    let count = 0;

    const dfs = (node) => {
        // Base case: null node → nothing found here
        if (!node) return null;

        // KEY DIFFERENCE from LCA I: search children FIRST, check current node AFTER
        // This ensures we always search the FULL tree (never return early)
        const left = dfs(node.left);
        const right = dfs(node.right);

        // Now check if current node is p or q (AFTER searching children)
        if (node === p || node === q) {
            count++;       // mark this target as found
            return node;   // return current node upward
        }

        // If both subtrees returned non-null → p is on one side, q on the other → LCA
        if (left && right) return node;

        // Otherwise return whichever side found something (or null)
        return left || right;
    };

    const result = dfs(root);

    // Only return the result if BOTH p and q were found in the tree
    return count === 2 ? result : null;
};
```

### Code — Optimized (Python)

```python
def lowestCommonAncestor(root, p, q):
    count = [0]  # use list to allow mutation in nested function

    def dfs(node):
        if not node:
            return None

        # Search children FIRST (no early return!)
        left = dfs(node.left)
        right = dfs(node.right)

        # Check current node AFTER searching children
        if node == p or node == q:
            count[0] += 1
            return node

        # Both sides found → this is LCA
        if left and right:
            return node

        # Propagate whichever side found something
        return left or right

    result = dfs(root)
    return result if count[0] == 2 else None
```

### Line-by-Line Explanation

| Line | What it does |
|------|-------------|
| `let count = 0` | Counter to track how many of p, q are actually found in the tree. We need this because p or q might not exist |
| `if (!node) return null` | Reached a null (past a leaf) — nothing here, return null |
| `const left = dfs(node.left)` | Search the **entire** left subtree first. Unlike LCA I, we don't check current node before this — we MUST search below |
| `const right = dfs(node.right)` | Search the **entire** right subtree. Same reason as above |
| `if (node === p \|\| node === q)` | **AFTER** searching all children, NOW check if current node is a target. This ordering guarantees we've searched below this node |
| `count++` | Mark that we found one of the targets. If both are found, count will be 2 |
| `return node` | Return the found target upward (same as LCA I) |
| `if (left && right) return node` | Both subtrees found a target → p is on one side, q on the other → current node is the LCA |
| `return left \|\| right` | Only one side found something → propagate it upward. If both null → returns null |
| `return count === 2 ? result : null` | **Critical final check.** Only return the computed LCA if BOTH nodes were found. If count < 2, at least one node is missing → return null |

> [!IMPORTANT]
> **The ONE critical change from LCA I:**
>
> ```
> LCA I:  if (node === p || node === q) return node;  ← BEFORE recursion (early return)
>         left = dfs(node.left);
>         right = dfs(node.right);
>
> LCA II: left = dfs(node.left);                      ← recursion FIRST
>         right = dfs(node.right);
>         if (node === p || node === q) return node;   ← check AFTER (no early return)
> ```
>
> Moving this check **after** the recursive calls means:
> 1. When we find `p`, we've **already searched p's entire subtree** — so we know if `q` was below `p`
> 2. The `count` variable correctly reflects all found nodes
> 3. If `q` doesn't exist anywhere, `count` will be 1, and we return null

---

## Dry Run (Optimized): Example 1

### `root = [3,5,1,6,2,0,8,null,null,7,4]`, `p = 5`, `q = 1` → Expected: `3`

```
        3
       / \
      5   1
     / \ / \
    6  2 0  8
      / \
     7   4
```

Initial state: `count = 0`

```
dfs(3)
│  3 is not null → search children FIRST
│
├── left = dfs(5)
│   │  5 is not null → search children FIRST
│   │
│   ├── left = dfs(6)
│   │   │  6 is not null → search children FIRST
│   │   ├── left = dfs(null) → return null
│   │   ├── right = dfs(null) → return null
│   │   │  6 !== p(5), 6 !== q(1) → skip
│   │   │  left=null, right=null → return null
│   │   └── returns null
│   │
│   ├── right = dfs(2)
│   │   │  2 is not null → search children FIRST
│   │   │
│   │   ├── left = dfs(7)
│   │   │   ├── left = dfs(null) → null
│   │   │   ├── right = dfs(null) → null
│   │   │   │  7 !== p, 7 !== q → return null
│   │   │   └── returns null
│   │   │
│   │   ├── right = dfs(4)
│   │   │   ├── left = dfs(null) → null
│   │   │   ├── right = dfs(null) → null
│   │   │   │  4 !== p, 4 !== q → return null
│   │   │   └── returns null
│   │   │
│   │   │  2 !== p(5), 2 !== q(1) → skip
│   │   │  left=null, right=null → return null
│   │   └── returns null
│   │
│   │  Now check: 5 === p(5)? YES → count = 1, return 5 ⬆️
│   └── returns 5
│
├── right = dfs(1)
│   │  1 is not null → search children FIRST
│   │
│   ├── left = dfs(0)
│   │   ├── left = dfs(null) → null
│   │   ├── right = dfs(null) → null
│   │   │  0 !== p, 0 !== q → return null
│   │   └── returns null
│   │
│   ├── right = dfs(8)
│   │   ├── left = dfs(null) → null
│   │   ├── right = dfs(null) → null
│   │   │  8 !== p, 8 !== q → return null
│   │   └── returns null
│   │
│   │  Now check: 1 === q(1)? YES → count = 2, return 1 ⬆️
│   └── returns 1
│
│  3 !== p(5), 3 !== q(1) → skip
│  left = 5 (not null), right = 1 (not null) → BOTH sides found something!
│  → return 3 (current node is LCA)
└── returns 3

result = 3, count = 2 → count === 2? YES → return 3 🎯
```

**Final answer: `3`** ✅

---

## Dry Run (Optimized): Example 2

### `p = 5`, `q = 4` → Expected: `5`

```
        3
       / \
      5   1
     / \ / \
    6  2 0  8
      / \
     7   4
```

Initial state: `count = 0`

```
dfs(3)
│  search children FIRST
│
├── left = dfs(5)
│   │  search children FIRST (does NOT return early even though 5 === p!)
│   │
│   ├── left = dfs(6)
│   │   ├── dfs(null) → null, dfs(null) → null
│   │   │  6 !== p, 6 !== q → return null
│   │   └── returns null
│   │
│   ├── right = dfs(2)
│   │   │  search children FIRST
│   │   │
│   │   ├── left = dfs(7)
│   │   │   │  dfs(null) → null, dfs(null) → null
│   │   │   │  7 !== p, 7 !== q → return null
│   │   │   └── returns null
│   │   │
│   │   ├── right = dfs(4)
│   │   │   │  dfs(null) → null, dfs(null) → null
│   │   │   │  4 === q(4)? YES → count = 1, return 4 ⬆️
│   │   │   └── returns 4
│   │   │
│   │   │  2 !== p, 2 !== q → skip
│   │   │  left=null, right=4 → return 4 (propagate upward)
│   │   └── returns 4
│   │
│   │  Now check: 5 === p(5)? YES → count = 2, return 5 ⬆️
│   │  (Note: even though right returned 4, we return 5 because p IS the current node)
│   └── returns 5
│
├── right = dfs(1)
│   │  searches 0, 8 → all null. 1 !== p, 1 !== q → return null
│   └── returns null
│
│  3 !== p, 3 !== q → skip
│  left = 5, right = null → return 5 (propagate upward)
└── returns 5

result = 5, count = 2 → count === 2? YES → return 5 🎯
```

**Final answer: `5`** ✅

> Because we searched below node 5 BEFORE checking if 5 === p, we found `q = 4` at count=1, then found `p = 5` at count=2. Both exist → return the LCA = 5.

---

## Dry Run (Optimized): Example 3 (Node doesn't exist)

### `p = 5`, `q = 10` → Expected: `null`

```
        3
       / \
      5   1
     / \ / \
    6  2 0  8
      / \
     7   4
```

Initial state: `count = 0`

```
dfs(3)
│  search children FIRST
│
├── left = dfs(5)
│   │  search children FIRST
│   │
│   ├── left = dfs(6)
│   │   │  dfs(null) → null, dfs(null) → null
│   │   │  6 !== p(5), 6 !== q(10) → return null
│   │   └── returns null
│   │
│   ├── right = dfs(2)
│   │   │
│   │   ├── left = dfs(7)
│   │   │   │  dfs(null) → null, dfs(null) → null
│   │   │   │  7 !== p, 7 !== q → return null
│   │   │   └── returns null
│   │   │
│   │   ├── right = dfs(4)
│   │   │   │  dfs(null) → null, dfs(null) → null
│   │   │   │  4 !== p, 4 !== q → return null
│   │   │   └── returns null
│   │   │
│   │   │  2 !== p, 2 !== q → return null
│   │   └── returns null
│   │
│   │  Now check: 5 === p(5)? YES → count = 1, return 5 ⬆️
│   └── returns 5
│
├── right = dfs(1)
│   │
│   ├── left = dfs(0)
│   │   │  dfs(null) → null, dfs(null) → null
│   │   │  0 !== p, 0 !== q → return null
│   │   └── returns null
│   │
│   ├── right = dfs(8)
│   │   │  dfs(null) → null, dfs(null) → null
│   │   │  8 !== p, 8 !== q → return null
│   │   └── returns null
│   │
│   │  1 !== p(5), 1 !== q(10) → return null
│   └── returns null
│
│  3 !== p, 3 !== q → skip
│  left = 5, right = null → return 5
└── returns 5

result = 5, count = 1 → count === 2? NO → return null 🎯
```

**Final answer: `null`** ✅

> We searched the **entire** tree. Only `p = 5` was found (count=1). `q = 10` was never found. Since count ≠ 2, we return null. **This is exactly why we couldn't use LCA I's early return — we needed to search everything to confirm q doesn't exist.**

---

## Time and Space Complexity: Optimized Solution

### Time Complexity: **O(n)** where `n` = number of nodes in the tree

**How did we arrive at this?**
- We **always** visit every node in the tree — even after finding both p and q, the recursion continues through the entire tree.
- At each node, we do O(1) work (comparisons, returning values).
- Total: n nodes × O(1) work = **O(n)**

**Why is it always O(n) and not sometimes less?**
- In LCA I, if p and q are found early (e.g., near the root), parts of the tree might not be visited.
- In LCA II, we **cannot stop early** — we must verify both nodes exist. So we always visit all n nodes.

### Space Complexity: **O(h)** where `h` = height of the tree

**How did we arrive at this?**
- The space is used by the **recursion call stack**.
- The deepest the recursion can go = height of the tree = `h`.
- Each recursive call uses O(1) space (just local variables `left`, `right`).
- Total: h levels × O(1) = **O(h)**

**What is `h`?**
- **Balanced tree**: h = log(n) → Space = **O(log n)**
- **Skewed tree** (like a linked list): h = n → Space = **O(n)**

---

---

## Brute Force: Find Paths and Compare

### Why is this the "brute force"?

Instead of cleverly combining results during recursion, we:
1. Find the **full path** from root to `p` using DFS with backtracking
2. Find the **full path** from root to `q` using DFS with backtracking
3. **If either path is empty** (node not found) → return null
4. Compare both paths to find the **last common node**

| | Optimized (Search-Then-Check) | Brute Force (Find Paths) |
|---|---|---|
| **Traversals** | 1 single DFS | 2 DFS traversals + 1 comparison |
| **Extra space** | O(h) — recursion stack only | O(h) — two path arrays + recursion stack |
| **Core idea** | Combine results bottom-up, count found nodes | Store paths, check if found, then compare |

### Algorithm (Brute Force)

```
function findPath(node, target, path):
    if node is null:
        return false                    // dead end
    
    path.append(node)                   // add current node to path
    
    if node is target:
        return true                     // found it!
    
    // Try left subtree, then right subtree
    if findPath(node.left, target, path) OR findPath(node.right, target, path):
        return true                     // target found in a subtree
    
    path.pop()                          // BACKTRACK: target not in this subtree
    return false

function lowestCommonAncestor(root, p, q):
    pathP = []
    pathQ = []
    foundP = findPath(root, p, pathP)
    foundQ = findPath(root, q, pathQ)

    // KEY: if either node doesn't exist, return null
    if NOT foundP OR NOT foundQ:
        return null

    lca = null
    for i from 0 to min(len(pathP), len(pathQ)) - 1:
        if pathP[i] == pathQ[i]:
            lca = pathP[i]              // update LCA to the last matching node
        else:
            break                       // paths diverged, stop
    return lca
```

### Code — Brute Force (JavaScript)

```javascript
var lowestCommonAncestor = function(root, p, q) {
    // Helper: find path from root to target using DFS with backtracking
    const findPath = (node, target, path) => {
        // Base case: null node → target not here
        if (!node) return false;

        // Add current node to the path
        path.push(node);

        // If current node IS the target, we found it!
        if (node === target) return true;

        // Try finding target in left subtree, then right subtree
        if (findPath(node.left, target, path) || findPath(node.right, target, path)) {
            return true;   // target found in one of the subtrees
        }

        // Target not found in either subtree → backtrack (remove current node)
        path.pop();
        return false;
    };

    // Step 1: Find path from root to p
    const pathP = [];
    const foundP = findPath(root, p, pathP);

    // Step 2: Find path from root to q
    const pathQ = [];
    const foundQ = findPath(root, q, pathQ);

    // KEY DIFFERENCE from LCA I: if either node doesn't exist, return null
    if (!foundP || !foundQ) return null;

    // Step 3: Compare both paths to find the last common node
    let lca = null;
    for (let i = 0; i < Math.min(pathP.length, pathQ.length); i++) {
        if (pathP[i] === pathQ[i]) {
            lca = pathP[i];   // update LCA to last matching node
        } else {
            break;            // paths diverged
        }
    }
    return lca;
};
```

### Code — Brute Force (Python)

```python
def lowestCommonAncestor(root, p, q):
    def find_path(node, target, path):
        # Base case: null node → target not here
        if not node:
            return False

        # Add current node to the path
        path.append(node)

        # If current node IS the target, we found it!
        if node == target:
            return True

        # Try finding target in left subtree, then right subtree
        if find_path(node.left, target, path) or find_path(node.right, target, path):
            return True   # target found in one of the subtrees

        # Target not found in either subtree → backtrack
        path.pop()
        return False

    # Step 1: Find path from root to p
    path_p = []
    found_p = find_path(root, p, path_p)

    # Step 2: Find path from root to q
    path_q = []
    found_q = find_path(root, q, path_q)

    # KEY: if either node doesn't exist, return null
    if not found_p or not found_q:
        return None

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
| `if (!node) return false` | Reached a null node — target isn't down this path. Return false |
| `path.push(node)` | Add current node to the path. We're exploring this node |
| `if (node === target) return true` | If this IS the target, we found it! Return true to signal success |
| `if (findPath(node.left, ...) \|\| findPath(node.right, ...))` | Try left subtree first. If target found there, great (short-circuit). If not, try right subtree |
| `return true` | Target was found in one of the subtrees. The path is valid — return true |
| `path.pop()` | **Backtrack!** Target is NOT in this node's left or right subtree. Remove this node from the path since it's a dead end |
| `return false` | Tell the parent: "target is not in my subtree" |

**Main function:**

| Line | What it does |
|------|-------------|
| `foundP = findPath(root, p, pathP)` | Find path from root to p. Returns true/false indicating if p exists |
| `foundQ = findPath(root, q, pathQ)` | Find path from root to q. Returns true/false indicating if q exists |
| `if (!foundP \|\| !foundQ) return null` | **KEY LINE for LCA II:** If either node wasn't found, return null immediately |
| `let lca = null` | Will hold the last node common to both paths |
| `if (pathP[i] === pathQ[i])` | Both paths visit the same node at position i |
| `lca = pathP[i]` | Update LCA (we keep updating to get the DEEPEST common ancestor) |
| `else break` | Paths diverged — the last updated `lca` is our answer |

---

## Dry Run (Brute Force): Example 1

### `root = [3,5,1,6,2,0,8,null,null,7,4]`, `p = 5`, `q = 1` → Expected: `3`

```
        3
       / \
      5   1
     / \ / \
    6  2 0  8
      / \
     7   4
```

---

### Step 1: `findPath(root, target=5, pathP)`

```
findPath(3, target=5, path=[])
│  3 is not null → path.push(3) → path = [3]
│  3 !== 5 → not target
│
├── findPath(5, target=5, path=[3])
│   │  5 is not null → path.push(5) → path = [3, 5]
│   │  5 === 5 → FOUND! return true ✅
│   └── returns true
│
│  left returned true → return true (no need to check right)
└── returns true
```

**pathP = `[3, 5]`**, foundP = true ✅

---

### Step 2: `findPath(root, target=1, pathQ)`

```
findPath(3, target=1, path=[])
│  3 is not null → path.push(3) → path = [3]
│  3 !== 1 → not target
│
├── findPath(5, target=1, path=[3])
│   │  5 is not null → path.push(5) → path = [3, 5]
│   │  5 !== 1 → not target
│   │
│   ├── findPath(6, target=1, path=[3, 5])
│   │   │  path.push(6) → path = [3, 5, 6]. 6 !== 1
│   │   ├── findPath(null) → return false
│   │   ├── findPath(null) → return false
│   │   │  Neither → path.pop() → path = [3, 5]
│   │   └── returns false (BACKTRACK)
│   │
│   ├── findPath(2, target=1, path=[3, 5])
│   │   │  path.push(2) → path = [3, 5, 2]. 2 !== 1
│   │   │
│   │   ├── findPath(7, target=1, path=[3, 5, 2])
│   │   │   │  path.push(7) → path = [3, 5, 2, 7]. 7 !== 1
│   │   │   ├── findPath(null) → false
│   │   │   ├── findPath(null) → false
│   │   │   │  path.pop() → path = [3, 5, 2]
│   │   │   └── returns false (BACKTRACK)
│   │   │
│   │   ├── findPath(4, target=1, path=[3, 5, 2])
│   │   │   │  path.push(4) → path = [3, 5, 2, 4]. 4 !== 1
│   │   │   ├── findPath(null) → false
│   │   │   ├── findPath(null) → false
│   │   │   │  path.pop() → path = [3, 5, 2]
│   │   │   └── returns false (BACKTRACK)
│   │   │
│   │   │  Neither → path.pop() → path = [3, 5]
│   │   └── returns false (BACKTRACK)
│   │
│   │  Neither → path.pop() → path = [3]
│   └── returns false (BACKTRACK)
│
├── findPath(1, target=1, path=[3])
│   │  1 is not null → path.push(1) → path = [3, 1]
│   │  1 === 1 → FOUND! return true ✅
│   └── returns true
│
│  right returned true → return true
└── returns true
```

**pathQ = `[3, 1]`**, foundQ = true ✅

---

### Existence check: `foundP = true, foundQ = true` → both exist, proceed ✅

### Step 3: Compare paths

```
pathP: [3, 5]
pathQ: [3, 1]
```

| i | `pathP[i]` | `pathQ[i]` | Same? | `lca` updated to |
|---|-----------|-----------|-------|------------------|
| 0 | 3 | 3 | ✅ YES | **3** |
| 1 | 5 | 1 | ❌ NO → break | — |

**Final answer: `3`** ✅

---

## Dry Run (Brute Force): Example 2

### `p = 5`, `q = 4` → Expected: `5`

```
        3
       / \
      5   1
     / \ / \
    6  2 0  8
      / \
     7   4
```

---

### Step 1: `findPath(root, target=5, pathP)`

```
findPath(3, target=5, path=[])
│  path.push(3) → [3]. 3 !== 5
├── findPath(5, target=5, path=[3])
│   │  path.push(5) → [3, 5]. 5 === 5 → FOUND! return true ✅
│   └── returns true
└── returns true
```

**pathP = `[3, 5]`**, foundP = true ✅

---

### Step 2: `findPath(root, target=4, pathQ)`

```
findPath(3, target=4, path=[])
│  path.push(3) → [3]. 3 !== 4
│
├── findPath(5, target=4, path=[3])
│   │  path.push(5) → [3, 5]. 5 !== 4
│   │
│   ├── findPath(6, target=4, path=[3, 5])
│   │   │  path.push(6) → [3, 5, 6]. 6 !== 4
│   │   ├── findPath(null) → false
│   │   ├── findPath(null) → false
│   │   │  path.pop() → [3, 5]
│   │   └── returns false (BACKTRACK)
│   │
│   ├── findPath(2, target=4, path=[3, 5])
│   │   │  path.push(2) → [3, 5, 2]. 2 !== 4
│   │   │
│   │   ├── findPath(7, target=4, path=[3, 5, 2])
│   │   │   │  path.push(7) → [3, 5, 2, 7]. 7 !== 4
│   │   │   ├── findPath(null) → false
│   │   │   ├── findPath(null) → false
│   │   │   │  path.pop() → [3, 5, 2]
│   │   │   └── returns false (BACKTRACK)
│   │   │
│   │   ├── findPath(4, target=4, path=[3, 5, 2])
│   │   │   │  path.push(4) → [3, 5, 2, 4]. 4 === 4 → FOUND! ✅
│   │   │   └── returns true
│   │   │
│   │   │  right returned true → return true
│   │   └── returns true
│   │
│   │  right returned true → return true
│   └── returns true
│
│  left returned true → return true
└── returns true
```

**pathQ = `[3, 5, 2, 4]`**, foundQ = true ✅

---

### Existence check: `foundP = true, foundQ = true` → both exist, proceed ✅

### Step 3: Compare paths

```
pathP: [3, 5]
pathQ: [3, 5, 2, 4]
```

| i | `pathP[i]` | `pathQ[i]` | Same? | `lca` updated to |
|---|-----------|-----------|-------|------------------|
| 0 | 3 | 3 | ✅ YES | **3** |
| 1 | 5 | 5 | ✅ YES | **5** |
| — | (pathP ends — loop stops since `min(2,4) = 2`) | | | |

**Final answer: `5`** ✅

---

## Dry Run (Brute Force): Example 3 (Node doesn't exist)

### `p = 5`, `q = 10` → Expected: `null`

```
        3
       / \
      5   1
     / \ / \
    6  2 0  8
      / \
     7   4
```

---

### Step 1: `findPath(root, target=5, pathP)`

```
findPath(3, target=5, path=[])
│  path.push(3) → [3]. 3 !== 5
├── findPath(5, target=5, path=[3])
│   │  path.push(5) → [3, 5]. 5 === 5 → FOUND! return true ✅
│   └── returns true
└── returns true
```

**pathP = `[3, 5]`**, foundP = true ✅

---

### Step 2: `findPath(root, target=10, pathQ)`

```
findPath(3, target=10, path=[])
│  path.push(3) → [3]. 3 !== 10
│
├── findPath(5, target=10, path=[3])
│   │  path.push(5) → [3, 5]. 5 !== 10
│   │
│   ├── findPath(6, target=10, path=[3, 5])
│   │   │  path.push(6) → [3, 5, 6]. 6 !== 10
│   │   ├── findPath(null) → false
│   │   ├── findPath(null) → false
│   │   │  path.pop() → [3, 5]
│   │   └── returns false (BACKTRACK)
│   │
│   ├── findPath(2, target=10, path=[3, 5])
│   │   │  path.push(2) → [3, 5, 2]. 2 !== 10
│   │   │
│   │   ├── findPath(7): 7 !== 10, null children → BACKTRACK → path = [3, 5, 2]
│   │   ├── findPath(4): 4 !== 10, null children → BACKTRACK → path = [3, 5, 2]
│   │   │
│   │   │  path.pop() → [3, 5]
│   │   └── returns false (BACKTRACK)
│   │
│   │  path.pop() → [3]
│   └── returns false (BACKTRACK)
│
├── findPath(1, target=10, path=[3])
│   │  path.push(1) → [3, 1]. 1 !== 10
│   │
│   ├── findPath(0): 0 !== 10, null children → BACKTRACK → path = [3, 1]
│   ├── findPath(8): 8 !== 10, null children → BACKTRACK → path = [3, 1]
│   │
│   │  path.pop() → [3]
│   └── returns false (BACKTRACK)
│
│  path.pop() → []
└── returns false
```

**pathQ = `[]`**, foundQ = false ❌

---

### Existence check: `foundP = true, foundQ = false` → q doesn't exist!

**`!foundQ` is true → return null immediately** 🎯

**Final answer: `null`** ✅

> The DFS searched the **entire** tree looking for node 10. It backtracked from every dead end. Since 10 was never found, `findPath` returned false, and we correctly return null.

---

## Time and Space Complexity: Brute Force

### Time Complexity: **O(n)** where `n` = number of nodes

**How did we arrive at this?**
- `findPath(root, p)` → in the worst case, DFS visits **every node** before finding `p` → O(n)
- `findPath(root, q)` → similarly, worst case → O(n)
- Path comparison → at most O(h) where h ≤ n
- Total: O(n) + O(n) + O(h) = **O(n)**

**When does worst case happen?**
- When `p` or `q` is deep in the tree, or doesn't exist at all (entire tree must be searched)

### Space Complexity: **O(n)** worst case, **O(h)** typically

**How did we arrive at this?**
- `pathP` stores up to `h` nodes (path from root to p)
- `pathQ` stores up to `h` nodes (path from root to q)
- Recursion stack: up to `h` levels deep
- Total: O(h) + O(h) + O(h) = **O(h)**
- **Balanced tree**: h = log(n) → **O(log n)**
- **Skewed tree**: h = n → **O(n)**

---

## Complexity Comparison

| Approach | Time Complexity | Space Complexity | Notes |
|---|---|---|---|
| **Optimized (Search-Then-Check)** | O(n) | O(h) | Single DFS, recursion stack only |
| **Brute Force (Find Paths)** | O(n) | O(h) | Two path arrays + recursion stack |

> Both have the same asymptotic complexity, but the optimized solution is cleaner — one traversal vs two, and no extra arrays.

**Comparison with LCA I (LeetCode 236):**

| | LCA I | LCA II |
|---|---|---|
| **Time** | O(n) | O(n) — always visits all nodes |
| **Space** | O(h) | O(h) |
| **Key difference** | Can return early when p or q found | Must search full tree to verify existence |

---

### Summary: Core Idea

| Concept | Explanation |
|---|---|
| **LCA** | The deepest node that has both `p` and `q` as descendants |
| **LCA II vs LCA I** | p and q may NOT exist — must verify both are in the tree |
| **Optimized** | Move the `node === p \|\| node === q` check AFTER recursive calls + count found nodes |
| **Brute Force** | Store paths root→p and root→q, check if both found, then compare |
| **Key insight** | In LCA I we return early at p/q; in LCA II we CANNOT — we must search below p/q to confirm the other exists |
| **The ONE change** | Check `node === p/q` AFTER `dfs(left)` and `dfs(right)` instead of BEFORE |