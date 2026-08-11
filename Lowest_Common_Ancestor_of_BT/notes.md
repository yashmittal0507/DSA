### [Lowest Common Ancestor of a Binary Tree: LeetCode 236](https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/)

---

## Understanding the Problem

We are given a **Binary Tree** (NOT a BST) and two nodes `p` and `q` that are guaranteed to exist in the tree. We need to find the **Lowest Common Ancestor (LCA)** of `p` and `q`.

> **Key Difference from BST:** In a BST, we can use the ordering property (left < root < right) to guide our search. In a general binary tree, there is **no ordering** — nodes can be anywhere. We must **search both subtrees** to find p and q.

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
- LCA of `6` and `4` → **5** (node 5 is the closest ancestor that has both 6 and 4 in its subtree)

### Why is LCA in a Binary Tree harder than in a BST?

In a **BST**, every node follows: left < root < right. This gives us a **free compass** to determine direction.

In a **general Binary Tree**, there is **no such ordering**. We have **no shortcut** to know which subtree contains `p` or `q`. We must **actually search** both subtrees.

| | BST | Binary Tree |
|---|---|---|
| **Ordering** | left < root < right | No ordering |
| **Finding a node** | Compare values → go left or right | Must search both subtrees (DFS) |
| **Finding LCA** | Walk down using value comparisons | Must explore entire tree |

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

- `p = 5` is in the **left** subtree of `3`, `q = 1` is in the **right** subtree
- They are on **opposite sides** of `3` → **LCA = 3**

### Example 2: `p = 5`, `q = 4` → Output: `5`

- `q = 4` is inside `p = 5`'s subtree. Node `5` is an ancestor of `4` → **LCA = 5**

### Example 3: `root = [1,2]`, `p = 1`, `q = 2` → Output: `1`

```
    1
   /
  2
```

- `p = 1` is the root, `q = 2` is its left child → **LCA = 1**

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

**Goal: Find LCA of `p = 5` and `q = 1`**

### Approach 1: The "Find Paths" Approach (leads to Brute Force)

**What if we find the path from root to each node, then compare?**

This is a general binary tree, not a BST — we can't compare values to decide direction. We need **DFS with backtracking** (try left, if not found try right, undo if needed).

- Path from root to `p = 5`: `3 → 5`
- Path from root to `q = 1`: `3 → 1`

```
Path to p=5:  3 → 5
Path to q=1:  3 → 1
              ↑
              Last common node = 3
```

The **last node that appears in BOTH paths** = LCA = **3** ✅

Another example — **LCA of `p = 7` and `q = 4`**:

```
Path to p=7:  3 → 5 → 2 → 7
Path to q=4:  3 → 5 → 2 → 4
                       ↑
                       Last common node = 2
```

LCA = **2** ✅ → This gives us the **brute force** approach.

---

### Approach 2: The "Top-Down Recursive" Approach (leads to Optimized Solution)

**The Big Idea: Instead of storing paths, let the recursion carry information upward.**

Imagine **every node is a person** standing in a tree-shaped building. You shout from the top: **"Find person `p=5` and person `q=1`!"**

Each person follows these rules:
1. **"Am I one of the targets?"** → If yes, shout my name upward and stop.
2. **"Ask my left child and right child to search"** → Wait for their reports.
3. **Look at what came back from left and right:**
   - **Both reported a name?** → "The two targets are on opposite sides of me. I'm the meeting point = LCA!"
   - **Only one reported a name?** → "Just pass that name upward — I'm not the meeting point."
   - **Neither reported anything?** → "Nobody's here. Report nothing (null) upward."

---

#### Tracing Example 1 bottom-up: `p = 5`, `q = 1`

```
        3
       / \
      5   1
     / \ / \
    6  2 0  8
      / \
     7   4
```

Let's see what each node reports to its parent:

```
Node 6: "I'm not 5 or 1. No children found anything." → reports NULL ⬆️
Node 7: "I'm not 5 or 1. No children."                → reports NULL ⬆️
Node 4: "I'm not 5 or 1. No children."                → reports NULL ⬆️
Node 2: "I'm not 5 or 1. Left(7)=NULL, Right(4)=NULL" → reports NULL ⬆️
Node 0: "I'm not 5 or 1."                             → reports NULL ⬆️
Node 8: "I'm not 5 or 1."                             → reports NULL ⬆️

Node 5: "Wait — I AM p!" → reports 5 ⬆️
Node 1: "Wait — I AM q!" → reports 1 ⬆️

Node 3: "I'm not 5 or 1. Let me check my children's reports:
         Left child reported:  5 ✅ (found p!)
         Right child reported: 1 ✅ (found q!)
         BOTH sides reported someone!
         → I'm where they MEET → I am the LCA!" → returns 3 🎯
```

**Node 3 is the first (deepest) node that received reports from BOTH sides.** That's exactly what LCA means — the deepest node that has both p and q as descendants.

---

#### Tracing Example 2 — the tricky case: `p = 5`, `q = 4` (one is inside the other's subtree)

```
Node 5: "I AM p=5!" → reports 5 ⬆️   (STOPS here, doesn't search below)
```

**Wait — `q=4` is BELOW node 5! Didn't we miss it?**

**No!** Think about it:
- If `q=4` is **inside** `p=5`'s subtree, then `p=5` is **already the LCA** (a node can be its own descendant)
- So returning `5` without looking deeper is **the correct answer**
- There's no need to find `q=4` — we already know the answer is `5`

```
Node 1: searches everything below          → reports NULL ⬆️
Node 3: "Left reported 5, Right reported NULL.
         Only one side found something → just pass 5 upward"
      → returns 5 🎯
```

**Answer: 5** — because `p=5` is the ancestor of `q=4`, making `5` the LCA.

---

#### Summary of the 3 rules:

1. **Both left and right subtrees found a target** → current node is the LCA (this is where p and q meet!)
2. **Only one subtree found something** → return that result upward (the LCA is deeper in that direction)
3. **Neither subtree found anything** → return null (p and q are not in this subtree)

**Special case:** If the current node **IS** `p` or `q`, return it immediately because:
- If the other target is in your subtree → you are the LCA anyway (like Example 2 above)
- If the other target is elsewhere → your ancestor will combine both results (like Example 1 above)

This gives us the **optimized** approach — no paths needed!


## Optimized Solution: Top-Down Recursive DFS

### Why is this optimized?

Instead of finding two separate paths and comparing them (which needs extra space for arrays), we use a **single recursive DFS** that finds the answer in one pass. No extra data structures needed — just the recursion stack.

### Algorithm

```
function lowestCommonAncestor(root, p, q):
    // Base cases
    if root is null:   return null     // reached end of branch, target not here
    if root is p:      return root     // found p, return it upward
    if root is q:      return root     // found q, return it upward

    // Search both subtrees
    left  = lowestCommonAncestor(root.left, p, q)
    right = lowestCommonAncestor(root.right, p, q)

    // Decision logic
    if left is not null AND right is not null:
        return root          // both sides found a target → this node is LCA
    if left is not null:
        return left          // only left found something → propagate it up
    return right             // only right found something (or both null → null)
```

### Code — Optimized (JavaScript)

```javascript
var lowestCommonAncestor = function(root, p, q) {
    // Base case 1: reached null → target not in this branch
    if (!root) return null;

    // Base case 2: current node IS p or q → return it upward
    if (root === p || root === q) return root;

    // Recursively search the left subtree for p or q
    const left = lowestCommonAncestor(root.left, p, q);

    // Recursively search the right subtree for p or q
    const right = lowestCommonAncestor(root.right, p, q);

    // If both subtrees returned non-null → p is in one side, q in the other → current is LCA
    if (left && right) return root;

    // Otherwise, return whichever side found something (or null if neither did)
    return left || right;
};
```

### Code — Optimized (Python)

```python
def lowestCommonAncestor(root, p, q):
    # Base case 1: reached null → target not in this branch
    if not root:
        return None

    # Base case 2: current node IS p or q → return it upward
    if root == p or root == q:
        return root

    # Recursively search the left subtree for p or q
    left = lowestCommonAncestor(root.left, p, q)

    # Recursively search the right subtree for p or q
    right = lowestCommonAncestor(root.right, p, q)

    # If both subtrees returned non-null → current node is the LCA
    if left and right:
        return root

    # Return whichever side found something (or None if neither did)
    return left or right
```

### Line-by-Line Explanation

| Line | What it does |
|------|-------------|
| `if (!root) return null` | If we've gone past a leaf node (null), there's nothing here — return null |
| `if (root === p \|\| root === q) return root` | If current node is one of our targets, return it. No need to search deeper — if the other target is below, current node is the LCA anyway |
| `const left = lowestCommonAncestor(root.left, p, q)` | Search the entire left subtree. Returns: the node found (p or q), or null if neither is in the left subtree |
| `const right = lowestCommonAncestor(root.right, p, q)` | Search the entire right subtree. Same return logic as above |
| `if (left && right) return root` | Both subtrees found a target — means p is on one side, q on the other. Current node is where they "meet" = LCA |
| `return left \|\| right` | Only one side found something (or neither). Propagate the result upward. If both are null, null is returned |

> [!IMPORTANT]
> **Why do we return immediately when we find `p` or `q`?**
>
> When we find `p`, we return it without searching deeper into its subtree. This is correct because:
> 1. If `q` is **below** `p` → `p` is the LCA (a node is its own descendant), so returning `p` is correct
> 2. If `q` is **elsewhere** in the tree → `p` will be returned up, and `q` will be found by another branch. The ancestor that receives both will be the LCA
>
> Either way, returning early is safe!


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

Tracing the recursion (indentation = depth):

```
lca(3, p=5, q=1)
│  3 is not null, not p(5), not q(1) → search both subtrees
│
├── left = lca(5, p=5, q=1)
│   │  5 is not null, 5 === p(5) → return 5 ✅
│   └── returns 5
│
├── right = lca(1, p=5, q=1)
│   │  1 is not null, 1 === q(1) → return 1 ✅
│   └── returns 1
│
│  left = 5 (not null), right = 1 (not null)
│  BOTH sides found something → return 3 (current node is LCA)
└── returns 3
```

**Final answer: `3`** ✅

> Node 3's left subtree found `p=5` and right subtree found `q=1`. Since both sides returned non-null, node 3 is where they meet = LCA.

---

## Dry Run (Optimized): Example 2

### `root = [3,5,1,6,2,0,8,null,null,7,4]`, `p = 5`, `q = 4` → Expected: `5`

```
        3
       / \
      5   1
     / \ / \
    6  2 0  8
      / \
     7   4
```

```
lca(3, p=5, q=4)
│  3 is not null, not p(5), not q(4) → search both subtrees
│
├── left = lca(5, p=5, q=4)
│   │  5 is not null, 5 === p(5) → return 5 ✅
│   └── returns 5
│
├── right = lca(1, p=5, q=4)
│   │  1 is not null, not p(5), not q(4) → search both subtrees
│   │
│   ├── left = lca(0, p=5, q=4)
│   │   │  0 is not null, not p, not q → search both subtrees
│   │   ├── left = lca(null) → return null
│   │   ├── right = lca(null) → return null
│   │   │  left = null, right = null → return null
│   │   └── returns null
│   │
│   ├── right = lca(8, p=5, q=4)
│   │   │  8 is not null, not p, not q → search both subtrees
│   │   ├── left = lca(null) → return null
│   │   ├── right = lca(null) → return null
│   │   │  left = null, right = null → return null
│   │   └── returns null
│   │
│   │  left = null, right = null → return null
│   └── returns null
│
│  left = 5 (not null), right = null
│  Only LEFT side found something → return left = 5
└── returns 5
```

**Final answer: `5`** ✅

> Node 5 IS `p`, so it returns immediately. `q=4` is in node 5's subtree, but we don't need to search there — returning `p=5` early is correct because `5` is the LCA when the other target is below it.

---

## Dry Run (Optimized): Example 3

### `root = [1,2]`, `p = 1`, `q = 2` → Expected: `1`

```
    1
   /
  2
```

```
lca(1, p=1, q=2)
│  1 is not null, 1 === p(1) → return 1 ✅
└── returns 1
```

**Final answer: `1`** ✅

> The root itself is `p=1`, so we return immediately. `q=2` is in its subtree, making `1` the LCA.

---

## Dry Run (Optimized): Extra Example — `p = 6`, `q = 8` → Expected: `3`

This example is interesting because `p` and `q` are **deep leaf nodes on completely opposite sides** of the tree.

```
        3
       / \
      5   1
     / \ / \
    6  2 0  8
      / \
     7   4
```

```
lca(3, p=6, q=8)
│  3 is not null, not p(6), not q(8) → search both subtrees
│
├── left = lca(5, p=6, q=8)
│   │  5 is not null, not p(6), not q(8) → search both subtrees
│   │
│   ├── left = lca(6, p=6, q=8)
│   │   │  6 is not null, 6 === p(6) → "I AM p!" → return 6 ⬆️
│   │   └── returns 6
│   │
│   ├── right = lca(2, p=6, q=8)
│   │   │  2 is not null, not p, not q → search both subtrees
│   │   ├── left = lca(7, p=6, q=8)
│   │   │   │  7 is not null, not p, not q
│   │   │   ├── left = lca(null) → return null
│   │   │   ├── right = lca(null) → return null
│   │   │   └── returns null
│   │   ├── right = lca(4, p=6, q=8)
│   │   │   │  4 is not null, not p, not q
│   │   │   ├── left = lca(null) → return null
│   │   │   ├── right = lca(null) → return null
│   │   │   └── returns null
│   │   │  left=null, right=null → "Nobody here"
│   │   └── returns null
│   │
│   │  left = 6 (found p!), right = null
│   │  Only left found something → pass 6 upward
│   └── returns 6
│
├── right = lca(1, p=6, q=8)
│   │  1 is not null, not p(6), not q(8) → search both subtrees
│   │
│   ├── left = lca(0, p=6, q=8)
│   │   │  0 is not null, not p, not q
│   │   ├── left = lca(null) → return null
│   │   ├── right = lca(null) → return null
│   │   └── returns null
│   │
│   ├── right = lca(8, p=6, q=8)
│   │   │  8 is not null, 8 === q(8) → "I AM q!" → return 8 ⬆️
│   │   └── returns 8
│   │
│   │  left=null, right=8 (found q!) → pass 8 upward
│   └── returns 8
│
│  left = 6 ✅ (found p!), right = 8 ✅ (found q!)
│  BOTH sides reported someone → I'm where they MEET → I am the LCA!
└── returns 3 🎯
```

**Final answer: `3`** ✅

> `p=6` is deep in the left subtree, `q=8` is deep in the right subtree. The reports bubble up: `6` travels up through `5` to `3`, and `8` travels up through `1` to `3`. Node `3` is the first node that receives reports from **both** sides — making it the LCA.

---

## Time and Space Complexity: Optimized Solution

### Time Complexity: **O(n)** where `n` = number of nodes in the tree

**How did we arrive at this?**
- In the **worst case**, we visit **every node** in the tree exactly once.
- At each node, we do O(1) work (comparisons, returning values).
- When does worst case happen? When `p` and `q` are deep leaf nodes on opposite sides — we must search the entire tree before both are found.
- Total: n nodes × O(1) work = **O(n)**

**Why not O(h) like the BST version?**
- In a BST, we could use value comparisons to pick a direction (left or right) — visiting at most `h` nodes.
- In a general binary tree, we have **no such shortcut**. We might need to search the **entire tree** to find p and q.

### Space Complexity: **O(h)** where `h` = height of the tree

**How did we arrive at this?**
- The space is used by the **recursion call stack**.
- The maximum depth of recursion = height of the tree = `h`.
- Each recursive call uses O(1) space (just local variables).
- Total: h levels × O(1) = **O(h)**

**What is `h`?**
- **Balanced tree**: h = log(n) → Space = **O(log n)** 🎉
- **Skewed tree** (like a linked list): h = n → Space = **O(n)** 😕

---


## Brute Force: Find Paths and Compare

### Why is this the "brute force"?

Instead of cleverly combining results during recursion, we:
1. Find the **full path** from root to `p` using DFS with backtracking
2. Find the **full path** from root to `q` using DFS with backtracking
3. Compare both paths to find the **last common node**

This requires **extra space** for storing paths and **two separate DFS traversals** plus one comparison loop.

| | Optimized (Recursive DFS) | Brute Force (Find Paths) |
|---|---|---|
| **Traversals** | 1 single DFS | 2 DFS traversals + 1 comparison |
| **Extra space** | O(h) — recursion stack only | O(h) — two path arrays + recursion stack |
| **Core idea** | Combine results bottom-up during recursion | Store paths, then compare |

> [!IMPORTANT]
> **Why do we need backtracking here but not in BST?**
>
> In a BST, we know exactly which direction to go (compare values). We never go down a wrong path.
>
> In a general binary tree, we might go left and discover the target isn't there. We need to **undo** that (pop from path) and try right instead. This is **backtracking**.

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
    findPath(root, p, pathP)            // e.g. [3, 5]
    findPath(root, q, pathQ)            // e.g. [3, 1]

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
    findPath(root, p, pathP);

    // Step 2: Find path from root to q
    const pathQ = [];
    findPath(root, q, pathQ);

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
    find_path(root, p, path_p)

    # Step 2: Find path from root to q
    path_q = []
    find_path(root, q, path_q)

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
| `pathP = []; findPath(root, p, pathP)` | Find and store the path from root to p |
| `pathQ = []; findPath(root, q, pathQ)` | Find and store the path from root to q |
| `let lca = null` | Will hold the last node common to both paths |
| `for (let i = 0; ...)` | Walk through both paths simultaneously |
| `if (pathP[i] === pathQ[i])` | Both paths visit the same node at position i |
| `lca = pathP[i]` | Update LCA (we keep updating to get the DEEPEST common ancestor) |
| `else break` | Paths diverged — the last updated `lca` is our answer |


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

**pathP = `[3, 5]`** ✅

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
│   │   │  6 is not null → path.push(6) → path = [3, 5, 6]
│   │   │  6 !== 1 → not target
│   │   ├── findPath(null) → return false
│   │   ├── findPath(null) → return false
│   │   │  Neither subtree → path.pop() → path = [3, 5]
│   │   └── returns false (BACKTRACK)
│   │
│   ├── findPath(2, target=1, path=[3, 5])
│   │   │  2 is not null → path.push(2) → path = [3, 5, 2]
│   │   │  2 !== 1 → not target
│   │   │
│   │   ├── findPath(7, target=1, path=[3, 5, 2])
│   │   │   │  7 is not null → path.push(7) → path = [3, 5, 2, 7]
│   │   │   │  7 !== 1 → not target
│   │   │   ├── findPath(null) → return false
│   │   │   ├── findPath(null) → return false
│   │   │   │  path.pop() → path = [3, 5, 2]
│   │   │   └── returns false (BACKTRACK)
│   │   │
│   │   ├── findPath(4, target=1, path=[3, 5, 2])
│   │   │   │  4 is not null → path.push(4) → path = [3, 5, 2, 4]
│   │   │   │  4 !== 1 → not target
│   │   │   ├── findPath(null) → return false
│   │   │   ├── findPath(null) → return false
│   │   │   │  path.pop() → path = [3, 5, 2]
│   │   │   └── returns false (BACKTRACK)
│   │   │
│   │   │  Neither subtree → path.pop() → path = [3, 5]
│   │   └── returns false (BACKTRACK)
│   │
│   │  Neither subtree → path.pop() → path = [3]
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

**pathQ = `[3, 1]`** ✅

> Notice how backtracking cleaned up all the wrong nodes (5, 6, 2, 7, 4) from the path before finding the correct path through node 1.

---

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

### `root = [3,5,1,6,2,0,8,null,null,7,4]`, `p = 5`, `q = 4` → Expected: `5`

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
│  path.push(3) → path = [3]. 3 !== 5
├── findPath(5, target=5, path=[3])
│   │  path.push(5) → path = [3, 5]. 5 === 5 → FOUND! return true ✅
│   └── returns true
└── returns true
```

**pathP = `[3, 5]`** ✅

---

### Step 2: `findPath(root, target=4, pathQ)`

```
findPath(3, target=4, path=[])
│  path.push(3) → path = [3]. 3 !== 4
│
├── findPath(5, target=4, path=[3])
│   │  path.push(5) → path = [3, 5]. 5 !== 4
│   │
│   ├── findPath(6, target=4, path=[3, 5])
│   │   │  path.push(6) → path = [3, 5, 6]. 6 !== 4
│   │   ├── findPath(null) → false
│   │   ├── findPath(null) → false
│   │   │  path.pop() → path = [3, 5]
│   │   └── returns false (BACKTRACK)
│   │
│   ├── findPath(2, target=4, path=[3, 5])
│   │   │  path.push(2) → path = [3, 5, 2]. 2 !== 4
│   │   │
│   │   ├── findPath(7, target=4, path=[3, 5, 2])
│   │   │   │  path.push(7) → path = [3, 5, 2, 7]. 7 !== 4
│   │   │   ├── findPath(null) → false
│   │   │   ├── findPath(null) → false
│   │   │   │  path.pop() → path = [3, 5, 2]
│   │   │   └── returns false (BACKTRACK)
│   │   │
│   │   ├── findPath(4, target=4, path=[3, 5, 2])
│   │   │   │  path.push(4) → path = [3, 5, 2, 4]. 4 === 4 → FOUND! ✅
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

**pathQ = `[3, 5, 2, 4]`** ✅

---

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

> The path to `q = 4` goes **through** `p = 5`, so `5` is the last common node.

---

## Dry Run (Brute Force): Example 3

### `root = [1,2]`, `p = 1`, `q = 2` → Expected: `1`

```
    1
   /
  2
```

---

### Step 1: `findPath(root, target=1, pathP)`

```
findPath(1, target=1, path=[])
│  path.push(1) → path = [1]. 1 === 1 → FOUND! return true ✅
└── returns true
```

**pathP = `[1]`** ✅

---

### Step 2: `findPath(root, target=2, pathQ)`

```
findPath(1, target=2, path=[])
│  path.push(1) → path = [1]. 1 !== 2
├── findPath(2, target=2, path=[1])
│   │  path.push(2) → path = [1, 2]. 2 === 2 → FOUND! return true ✅
│   └── returns true
│  left returned true → return true
└── returns true
```

**pathQ = `[1, 2]`** ✅

---

### Step 3: Compare paths

```
pathP: [1]
pathQ: [1, 2]
```

| i | `pathP[i]` | `pathQ[i]` | Same? | `lca` updated to |
|---|-----------|-----------|-------|------------------|
| 0 | 1 | 1 | ✅ YES | **1** |
| — | (pathP ends — loop stops since `min(1,2) = 1`) | | | |

**Final answer: `1`** ✅

---

## Time and Space Complexity: Brute Force

### Time Complexity: **O(n)** where `n` = number of nodes

**How did we arrive at this?**
- `findPath(root, p)` → in the worst case, DFS visits **every node** before finding `p` → O(n)
- `findPath(root, q)` → similarly, worst case → O(n)
- Path comparison → at most O(h) where h ≤ n
- Total: `n + n + h` = **O(n)**

**Why O(n) and not O(h)?**
- In a BST, we use value comparisons to go directly to the target in O(h) steps.
- In a general binary tree, finding a node requires DFS which may visit **all** nodes.

### Space Complexity: **O(n)**

**How did we arrive at this?**
- `pathP` stores up to `h` nodes (path from root to p)
- `pathQ` stores up to `h` nodes (path from root to q)
- The `findPath` DFS recursion stack uses up to `h` space
- Total: `h + h + h` = O(h)
- In the worst case (skewed tree): h = n → **O(n)**
- In the best case (balanced tree): h = log(n) → O(log n)

> [!IMPORTANT]
> Both brute force and optimized have **O(n) time** in the worst case. The real difference is:
> - Brute force does **two DFS traversals** + a comparison (larger constant factor)
> - Optimized does **one DFS traversal** (smaller constant factor)
> - In practice, the optimized solution is ~2-3x faster

---

## Complexity Comparison

| Approach | Time Complexity | Space Complexity | Notes |
|---|---|---|---|
| **Optimized (Recursive DFS)** | O(n) | O(h) | Single DFS, recursion stack only |
| **Brute Force (Find Paths)** | O(n) | O(h) for paths + O(h) for stack | Two DFS + path arrays |

> Where `h` = height of the tree. For balanced tree: `h = log(n)`. For skewed tree: `h = n`.

**Both have O(n) time — the real differences:**
- Optimized visits each node **at most once** in a **single pass**
- Brute force does **two full DFS passes** + a comparison loop (2-3x more work in practice)
- Optimized uses **no extra arrays** — just the recursion stack

---

### Summary: Core Idea

| Concept | Explanation |
|---|---|
| **LCA** | The deepest node that has both `p` and `q` as descendants (a node can be its own descendant) |
| **BT vs BST** | No ordering in BT → must search both subtrees (can't take shortcuts with value comparisons) |
| **Optimized** | Single recursive DFS: if both subtrees return non-null, current node is LCA |
| **Brute Force** | Find paths root→p and root→q using DFS + backtracking, then compare paths |
| **Key insight** | The LCA is the **deepest node** where `p` and `q` are found in **different subtrees** (or one IS the node) |
| **Early return** | When we find `p` or `q`, return immediately — if the other is below, this node is LCA anyway |