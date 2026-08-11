### [Merge Two Binary Trees: LeetCode 617](https://leetcode.com/problems/merge-two-binary-trees/description/)

---

## Understanding the Problem

You are given the roots of **two** binary trees, `root1` and `root2`. Imagine you **place one tree exactly on top of the other** (lay tree2 over tree1, root on root). Some nodes will **overlap** (both trees have a node at that exact position), and some will not.

The rule for merging is simple:

- **If two nodes overlap** (both trees have a node in the same spot) → the new node's value is the **sum** of the two values.
- **If only one tree has a node** in that spot → use that node **as-is** (the other tree contributes nothing there).

Return the root of the new merged tree.

> [!IMPORTANT]
> Think of it like **stacking two transparent sheets** with trees drawn on them. Where both sheets have a circle, you add the two numbers. Where only one sheet has a circle, that circle just shows through unchanged.

---

## LeetCode Examples Explained

### Example 1

```
root1 = [1,3,2,5]            root2 = [2,1,3,null,4,null,7]
```

```
   Tree 1:              Tree 2:
       1                    2
      / \                  / \
     3   2                1   3
    /                      \   \
   5                        4   7
```

Now **stack tree2 on top of tree1** and merge position by position:

```
Position        Tree1   Tree2   Result
--------        -----   -----   ------
root             1       2       1+2 = 3   (overlap → add)
root.left        3       1       3+1 = 4   (overlap → add)
root.right       2       3       2+3 = 5   (overlap → add)
root.left.left   5       -       5         (only tree1)
root.left.right  -       4       4         (only tree2)
root.right.right -       7       7         (only tree2)
```

**Merged tree → `[3,4,5,5,4,null,7]`**

```
     3
    / \
   4   5
  / \   \
 5   4   7
```

### Example 2

```
root1 = [1]          root2 = [1,2]
```

```
Tree 1:      Tree 2:
   1            1
               /
              2
```

```
Position     Tree1   Tree2   Result
--------     -----   -----   ------
root          1       1       1+1 = 2   (overlap → add)
root.left     -       2       2         (only tree2)
```

**Merged tree → `[2,2]`**

```
   2
  /
 2
```

---

## Building the Intuition Using an Example

Let's slowly figure out the algorithm by walking through **Example 1**, just looking at the **two root nodes** first:

```
Tree1 root = 1          Tree2 root = 2
```

**Question: what should the merged root be?**
Both trees have a node here → they overlap → the value is `1 + 2 = 3`. Easy.

**Question: now what about the children?**
The merged root's left child must come from merging *tree1's left child* with *tree2's left child*. And the merged root's right child must come from merging *tree1's right child* with *tree2's right child*.

That is the key realization:

> Merging two trees = merge the two roots, **then** merge the two left subtrees together, **then** merge the two right subtrees together.

This is the same problem, just on smaller trees! That's a perfect signal for **recursion**.

### What happens when one side runs out?

Look at `root.left.left`:

```
Tree1 has node 5 here.    Tree2 has NOTHING here (null).
```

If one tree has a node and the other has `null`, there is no addition to do — the answer is **just the node that exists**. So:

- `merge(node, null)` → return `node`
- `merge(null, node)` → return `node`
- `merge(null, null)` → return `null` (nothing here at all)
- `merge(a, b)` → make/keep a node with value `a.val + b.val`, then recurse on children

### Two ways to "build" the merged tree

This single idea gives us our two solutions, and they differ **only** in *where* we store the result:

| | What it does with the result |
|---|---|
| **Brute Force** | Allocates a **brand new** node at every position → builds a completely separate output tree. Inputs are never touched. |
| **Optimized** | **Reuses tree1's nodes** — just adds tree2's values onto them in place. No new tree is built. |

The **merging logic is identical**. The optimized version simply avoids creating new nodes, which saves space. Let's start with the optimized one.

---

## Optimized Solution: Top-Down Recursive (In-Place)

### Why is this the "optimized" approach?

- **No new tree is built** — we pour tree2's values into tree1 and return tree1.
- The only extra space is the **recursion call stack** → O(h).
- "Top-down" = we handle the **current pair first** (add the values), **then** recurse into the children.

### Algorithm

```
function mergeTrees(node1, node2):
    if node1 is null: return node2     // nothing in tree1 here → use tree2's subtree
    if node2 is null: return node1     // nothing in tree2 here → keep tree1's subtree

    node1.val += node2.val             // both exist (overlap) → add values onto node1

    node1.left  = mergeTrees(node1.left,  node2.left)    // merge left subtrees
    node1.right = mergeTrees(node1.right, node2.right)   // merge right subtrees

    return node1                       // node1 is now the merged subtree
```

### Code — Optimized Recursive (JavaScript)

```javascript
var mergeTrees = function (root1, root2) {
    // If tree1 is missing here, the merged result is just tree2's subtree.
    if (root1 === null) return root2;

    // If tree2 is missing here, the merged result is just tree1's subtree.
    if (root2 === null) return root1;

    // Both nodes exist → add tree2's value onto tree1's node (overlap rule).
    root1.val += root2.val;

    // Merge the two left children; attach the result back onto root1's left.
    root1.left = mergeTrees(root1.left, root2.left);

    // Merge the two right children; attach the result back onto root1's right.
    root1.right = mergeTrees(root1.right, root2.right);

    // root1 is now the merged subtree → return it.
    return root1;
};
```

### Code — Optimized Recursive (Python)

```python
def mergeTrees(root1, root2):
    if root1 is None:
        return root2
    if root2 is None:
        return root1

    # Both exist (overlap) → add values onto root1
    root1.val += root2.val

    # Merge children
    root1.left = mergeTrees(root1.left, root2.left)
    root1.right = mergeTrees(root1.right, root2.right)

    return root1
```

### Line-by-Line Explanation

| Line | What it does |
|------|-------------|
| `if (root1 === null) return root2` | Tree1 has nothing at this spot. The whole merged subtree here is just tree2's subtree — return it directly (handles "only tree2 has a node"). |
| `if (root2 === null) return root1` | Tree2 has nothing at this spot. Keep tree1's subtree exactly as-is (handles "only tree1 has a node"). Also covers `null + null` because if `root1` was null we already returned. |
| `root1.val += root2.val` | Both nodes exist → they **overlap** → add tree2's value onto tree1's node. We reuse `root1` instead of making a new node (this is what saves space). |
| `root1.left = mergeTrees(root1.left, root2.left)` | Recursively merge the two **left** subtrees and attach the merged result onto `root1.left`. If tree1 had no left child, the recursion returns tree2's left subtree and we hang it here. |
| `root1.right = mergeTrees(root1.right, root2.right)` | Same thing for the **right** subtrees. |
| `return root1` | `root1` has now absorbed everything from `root2` at this position and below → it is the merged subtree. Return it to the parent call. |

> [!IMPORTANT]
> **Why return `root2` when `root1` is null?**
> If tree1 has nothing at a position but tree2 has a whole subtree there, that entire subtree belongs in the result unchanged. Returning `root2` "grafts" it on in one step — we don't need to walk through it.

---

## Dry Run (Optimized Recursive): Example 1

### `root1 = [1,3,2,5]`, `root2 = [2,1,3,null,4,null,7]` → Expected `[3,4,5,5,4,null,7]`

```
   Tree 1:              Tree 2:
       1                    2
      / \                  / \
     3   2                1   3
    /                      \   \
   5                        4   7
```

I'll write each call as `merge(t1_node, t2_node)`. Remember: we **add into tree1's node** and recurse.

```
merge(1, 2)
│  both non-null → root1.val = 1 + 2 = 3
│
├── LEFT: merge(3, 1)
│   │  both non-null → node.val = 3 + 1 = 4
│   │
│   ├── LEFT: merge(5, null)
│   │   │  root2 is null → return node 5 unchanged
│   │   └── returns 5   → becomes left child of node 4
│   │
│   ├── RIGHT: merge(null, 4)
│   │   │  root1 is null → return node 4 (tree2's node) unchanged
│   │   └── returns 4   → becomes right child of node 4
│   │
│   └── returns node 4 (now has children 5 and 4)
│       → becomes LEFT child of root
│
├── RIGHT: merge(2, 3)
│   │  both non-null → node.val = 2 + 3 = 5
│   │
│   ├── LEFT: merge(null, null)
│   │   │  root1 is null → return null
│   │   └── returns null
│   │
│   ├── RIGHT: merge(null, 7)
│   │   │  root1 is null → return node 7 unchanged
│   │   └── returns 7   → becomes right child of node 5
│   │
│   └── returns node 5 (left=null, right=7)
│       → becomes RIGHT child of root
│
└── returns node 3 (left=node4, right=node5)

Final merged tree:
     3
    / \
   4   5
  / \   \
 5   4   7
```

**Final answer: `[3,4,5,5,4,null,7]`** ✅

---

## Dry Run (Optimized Recursive): Example 2

### `root1 = [1]`, `root2 = [1,2]` → Expected `[2,2]`

```
Tree 1:      Tree 2:
   1            1
               /
              2
```

```
merge(1, 1)
│  both non-null → root1.val = 1 + 1 = 2
│
├── LEFT: merge(null, 2)
│   │  root1 is null → return node 2 (tree2's node) unchanged
│   └── returns 2   → becomes left child of root
│
├── RIGHT: merge(null, null)
│   │  root1 is null → return null
│   └── returns null
│
└── returns node 2 (left=node2, right=null)

Final merged tree:
   2
  /
 2
```

**Final answer: `[2,2]`** ✅

---

## Time and Space Complexity: Optimized Recursive

Let `n1` = nodes in tree1, `n2` = nodes in tree2. Let `m` = number of **overlapping** positions (nodes present in **both** trees).

### Time Complexity: **O(m)**

**How did we arrive at this?**
- We only recurse deeper when **both** nodes exist. The moment one side is `null`, we return immediately without walking into the remaining subtree (we just graft it on).
- So the number of "real" recursive steps equals the number of overlapping nodes `m`.
- At each overlap we do O(1) work (one addition + two calls).
- Total = **O(m)**, and since `m ≤ min(n1, n2)`, we often just write this as **O(min(n1, n2))** or simply **O(n)** where n is the smaller tree's size.

**Beginner explanation:** We touch every spot where the trees overlap exactly once. Where they don't overlap, we attach the leftover subtree in a single step without exploring it — so those nodes are free.

### Space Complexity: **O(h)** where `h` = height of the overlapping region

**How did we arrive at this?**
- We build **no new tree** — values are added into tree1 directly.
- The only extra memory is the **recursion call stack**, which goes as deep as the tree we are recursing through.
- Each call frame is O(1).

**What is `h` in practice?**
- **Balanced trees** (best case): h = log(n) → Space = **O(log n)**
- **Skewed trees** (worst case, like a linked list): h = n → Space = **O(n)**

---

---

## Brute Force: Recursive (Builds a Brand-New Tree)

### Why is this the "brute force"?

The merging logic is **exactly the same** as the optimized solution. The only difference: instead of reusing tree1's nodes, we **allocate a brand-new node** at every position and build a completely separate output tree. The inputs are left untouched.

| | Optimized (In-Place) | Brute Force (New Tree) |
|---|---|---|
| **Merging logic** | Add values, recurse on children | Add values, recurse on children — **same** |
| **Where result goes** | Reuses tree1's nodes | Allocates a new node every time |
| **Walks non-overlap subtrees?** | No — grafts them in O(1) | **Yes** — must copy every node into the new tree |
| **Inputs modified?** | Yes (tree1 changes) | No (both inputs untouched) |
| **Time** | O(m) overlaps | O(n1 + n2) — copies everything |
| **Space** | O(h) call stack | O(n1 + n2) new nodes + O(h) stack |

### Algorithm (Brute Force)

```
function mergeTrees(node1, node2):
    if node1 is null AND node2 is null:
        return null                       // nothing here at all

    v1 = node1.val if node1 else 0        // missing node contributes 0
    v2 = node2.val if node2 else 0

    merged = new Node(v1 + v2)            // ALWAYS allocate a brand-new node

    merged.left  = mergeTrees(node1.left  if node1 else null,
                              node2.left  if node2 else null)
    merged.right = mergeTrees(node1.right if node1 else null,
                              node2.right if node2 else null)

    return merged
```

### Code — Brute Force Recursive (JavaScript)

```javascript
var mergeTrees = function (root1, root2) {
    // If both nodes are missing, there is nothing to build here → null.
    if (root1 === null && root2 === null) return null;

    // Grab each node's value, treating a missing node as 0 (so it adds nothing).
    const v1 = root1 ? root1.val : 0;
    const v2 = root2 ? root2.val : 0;

    // Create a BRAND NEW node holding the summed value (this is the extra space).
    const merged = new TreeNode(v1 + v2);

    // Recursively build the left child from the two left children.
    merged.left = mergeTrees(root1 ? root1.left : null, root2 ? root2.left : null);

    // Recursively build the right child from the two right children.
    merged.right = mergeTrees(root1 ? root1.right : null, root2 ? root2.right : null);

    // Return the newly built subtree.
    return merged;
};
```

### Code — Brute Force Recursive (Python)

```python
def mergeTrees(root1, root2):
    if root1 is None and root2 is None:
        return None

    v1 = root1.val if root1 else 0
    v2 = root2.val if root2 else 0

    merged = TreeNode(v1 + v2)

    merged.left = mergeTrees(root1.left if root1 else None,
                             root2.left if root2 else None)
    merged.right = mergeTrees(root1.right if root1 else None,
                              root2.right if root2 else None)

    return merged
```

### Line-by-Line Explanation

| Line | What it does |
|------|-------------|
| `if (root1 === null && root2 === null) return null` | Both trees have nothing at this spot → there is no node to create → return null. |
| `const v1 = root1 ? root1.val : 0` | Read tree1's value here. If tree1 has no node, treat it as `0` so it adds nothing to the sum. |
| `const v2 = root2 ? root2.val : 0` | Same for tree2. |
| `const merged = new TreeNode(v1 + v2)` | **Always allocate a brand-new node** with the summed value. This is the extra O(n) space the brute force pays for. Even if one side was 0, we still create a fresh node. |
| `merged.left = mergeTrees(root1 ? root1.left : null, ...)` | Recurse to build the left child. The `root1 ? root1.left : null` guards against reading `.left` off a null node. |
| `merged.right = mergeTrees(...)` | Same for the right child. |
| `return merged` | Return the freshly built subtree to the parent call. |

> [!IMPORTANT]
> **Why does brute force visit MORE nodes than optimized?**
> When one side is null, the optimized version returns the other subtree immediately (one step). The brute force can't do that — it must **recurse all the way down** to copy every node of that leftover subtree into the new tree. That's why its time is O(n1 + n2) instead of O(m).

---

## Dry Run (Brute Force): Example 1

### `root1 = [1,3,2,5]`, `root2 = [2,1,3,null,4,null,7]` → Expected `[3,4,5,5,4,null,7]`

```
   Tree 1:              Tree 2:
       1                    2
      / \                  / \
     3   2                1   3
    /                      \   \
   5                        4   7
```

Each call is `merge(t1, t2)`. The key difference from the optimized run: notice how `merge(5, null)` keeps **recursing into 5's null children** to *copy* node 5, instead of returning instantly.

```
merge(1, 2)
│  v1=1, v2=2 → NEW node(3)
│
├── LEFT: merge(3, 1)
│   │  v1=3, v2=1 → NEW node(4)
│   │
│   ├── LEFT: merge(5, null)
│   │   │  v1=5, v2=0 → NEW node(5)        ← copies node 5
│   │   ├── merge(null, null) → null       ← still recurses into its children!
│   │   ├── merge(null, null) → null
│   │   └── returns new node(5)
│   │
│   ├── RIGHT: merge(null, 4)
│   │   │  v1=0, v2=4 → NEW node(4)        ← copies node 4
│   │   ├── merge(null, null) → null
│   │   ├── merge(null, null) → null
│   │   └── returns new node(4)
│   │
│   └── returns new node(4) with children new(5), new(4)
│
├── RIGHT: merge(2, 3)
│   │  v1=2, v2=3 → NEW node(5)
│   │
│   ├── LEFT: merge(null, null) → null
│   │
│   ├── RIGHT: merge(null, 7)
│   │   │  v1=0, v2=7 → NEW node(7)        ← copies node 7
│   │   ├── merge(null, null) → null
│   │   ├── merge(null, null) → null
│   │   └── returns new node(7)
│   │
│   └── returns new node(5) with right=new(7)
│
└── returns new node(3) with children new(4), new(5)

Final NEW tree (inputs untouched):
     3
    / \
   4   5
  / \   \
 5   4   7
```

**Final answer: `[3,4,5,5,4,null,7]`** ✅

---

## Dry Run (Brute Force): Example 2

### `root1 = [1]`, `root2 = [1,2]` → Expected `[2,2]`

```
Tree 1:      Tree 2:
   1            1
               /
              2
```

```
merge(1, 1)
│  v1=1, v2=1 → NEW node(2)
│
├── LEFT: merge(null, 2)
│   │  v1=0, v2=2 → NEW node(2)            ← copies node 2
│   ├── merge(null, null) → null
│   ├── merge(null, null) → null
│   └── returns new node(2)
│
├── RIGHT: merge(null, null) → null
│
└── returns new node(2) with left=new(2)

Final NEW tree:
   2
  /
 2
```

**Final answer: `[2,2]`** ✅

---

## Time and Space Complexity: Brute Force

### Time Complexity: **O(n1 + n2)**

**How did we arrive at this?**
- Unlike the optimized version, we **never** graft a subtree in one step. When one side is null, we still recurse into the existing side's children to copy every node.
- So we end up visiting **every node of both trees** at least once.
- Each visit does O(1) work (allocate a node + read values).
- Total = **O(n1 + n2)**.

**Beginner explanation:** We are essentially photocopying both trees into one new tree, and a photocopy must touch every node.

### Space Complexity: **O(n1 + n2)**

**How did we arrive at this?**
- We allocate a **brand-new node** for every position that ends up in the merged tree. In the worst case the merged tree has as many nodes as both inputs combined → **O(n1 + n2)** for the output.
- On top of that, the recursion call stack uses **O(h)**.
- The output dominates, so the total extra space is **O(n1 + n2)**.

**Beginner explanation:** A whole second tree has to be stored in memory, so the space grows with the total number of nodes — much more than the optimized version, which stores nothing extra beyond the call stack.

---

## Optimized — Iterative Version (Explicit Stack)

Same in-place merging logic, but instead of letting recursion remember "which pairs still need merging," we keep our **own stack**. This avoids deep recursion (no risk of a stack overflow on very tall trees).

> [!IMPORTANT]
> **Key idea:** We only push a pair `[n1, n2]` onto the stack when **both nodes exist** (they overlap and their values still need to be added). If tree1 is missing a child but tree2 has one, we simply **borrow** tree2's whole subtree — no further work needed, so we don't push it.

### Code — Iterative (JavaScript)

```javascript
var mergeTreesIterative = function (root1, root2) {
    // Whole-tree edge cases: if one side is empty, return the other side.
    if (root1 === null) return root2;
    if (root2 === null) return root1;

    // Stack holds pairs [n1, n2] where BOTH n1 and n2 are guaranteed non-null.
    const stack = [[root1, root2]];

    while (stack.length > 0) {
        // Take the next overlapping pair to merge.
        const [n1, n2] = stack.pop();

        // Both are non-null here → add the values (overlap rule).
        n1.val += n2.val;

        // --- LEFT child ---
        if (n1.left === null) {
            // Tree1 has no left child → just borrow tree2's whole left subtree.
            n1.left = n2.left;
        } else if (n2.left !== null) {
            // Both have a left child → they overlap, so push them to merge later.
            stack.push([n1.left, n2.left]);
        }

        // --- RIGHT child ---
        if (n1.right === null) {
            // Tree1 has no right child → borrow tree2's whole right subtree.
            n1.right = n2.right;
        } else if (n2.right !== null) {
            // Both have a right child → push them to merge later.
            stack.push([n1.right, n2.right]);
        }
    }

    // root1 has absorbed everything from root2 → it is the merged tree.
    return root1;
};
```

### Code — Iterative (Python)

```python
def mergeTreesIterative(root1, root2):
    if root1 is None:
        return root2
    if root2 is None:
        return root1

    stack = [(root1, root2)]

    while stack:
        n1, n2 = stack.pop()
        n1.val += n2.val            # both non-None → add values

        # LEFT
        if n1.left is None:
            n1.left = n2.left       # borrow tree2's subtree
        elif n2.left is not None:
            stack.append((n1.left, n2.left))   # both exist → merge later

        # RIGHT
        if n1.right is None:
            n1.right = n2.right
        elif n2.right is not None:
            stack.append((n1.right, n2.right))

    return root1
```

### Line-by-Line Explanation

| Line | What it does |
|------|-------------|
| `if (root1 === null) return root2` | If tree1 is entirely empty, the merged tree is just tree2. |
| `if (root2 === null) return root1` | If tree2 is entirely empty, the merged tree is just tree1. |
| `const stack = [[root1, root2]]` | Seed the stack with the root pair. The stack only ever holds pairs where **both** nodes exist and still need merging. |
| `while (stack.length > 0)` | Keep going until there are no more overlapping pairs to merge. |
| `const [n1, n2] = stack.pop()` | Take the next overlapping pair. Both are guaranteed non-null. |
| `n1.val += n2.val` | Add tree2's value onto tree1's node (in place). |
| `if (n1.left === null) n1.left = n2.left` | Tree1 has no left child → just hang tree2's entire left subtree there. Done in O(1), no need to explore it. |
| `else if (n2.left !== null) stack.push([n1.left, n2.left])` | Both have a left child → they overlap → push them so they get merged in a later iteration. |
| (implicit else) | Only tree1 has a left child → it already stays as-is → nothing to do. |
| right-child block | Mirror image of the left block. |
| `return root1` | tree1 has absorbed everything → return it. |

---

## Dry Run (Iterative): Example 1

### `root1 = [1,3,2,5]`, `root2 = [2,1,3,null,4,null,7]` → Expected `[3,4,5,5,4,null,7]`

```
   Tree 1:              Tree 2:
       1                    2
      / \                  / \
     3   2                1   3
    /                      \   \
   5                        4   7
```

Initial: `stack = [ (1,2) ]`

---

### Iteration 1: pop `(1, 2)`

```
n1=1, n2=2 → n1.val = 1+2 = 3

LEFT:  n1.left=3 (exists), n2.left=1 (exists) → both exist → push (3,1)
RIGHT: n1.right=2 (exists), n2.right=3 (exists) → both exist → push (2,3)

stack after: [ (3,1), (2,3) ]
```

---

### Iteration 2: pop `(2, 3)`   *(top of stack — LIFO)*

```
n1=2, n2=3 → n1.val = 2+3 = 5

LEFT:  n1.left=null → borrow n2.left, but n2.left is also null → n1.left = null
RIGHT: n1.right=null → borrow n2.right=7 → n1.right = node 7

stack after: [ (3,1) ]
Node "5" now has right child 7.
```

---

### Iteration 3: pop `(3, 1)`

```
n1=3, n2=1 → n1.val = 3+1 = 4

LEFT:  n1.left=5 (exists), n2.left=null → tree1 keeps its node 5 → nothing to do
RIGHT: n1.right=null → borrow n2.right=4 → n1.right = node 4

stack after: [ ]
Node "4" now has left child 5 and right child 4.
```

---

### Stack empty → done!

```
Final tree (tree1, modified in place):
     3
    / \
   4   5
  / \   \
 5   4   7
```

**Final answer: `[3,4,5,5,4,null,7]`** ✅

---

## Dry Run (Iterative): Example 2

### `root1 = [1]`, `root2 = [1,2]` → Expected `[2,2]`

```
Tree 1:      Tree 2:
   1            1
               /
              2
```

Initial: `stack = [ (1,1) ]`

---

### Iteration 1: pop `(1, 1)`

```
n1=1, n2=1 → n1.val = 1+1 = 2

LEFT:  n1.left=null → borrow n2.left=2 → n1.left = node 2
RIGHT: n1.right=null → borrow n2.right=null → n1.right = null

stack after: [ ]   (we never push, because tree1 had no children to overlap)
```

---

### Stack empty → done!

```
Final tree:
   2
  /
 2
```

**Final answer: `[2,2]`** ✅

---

## Recursive vs Iterative — Which to Use?

| | Recursive (Top-Down) | Iterative (Stack) |
|---|---|---|
| **Logic** | Add values, recurse on children | Add values, push overlapping child-pairs |
| **Who remembers pending work?** | The call stack (automatic) | Our own explicit stack (manual) |
| **Code length** | ~6 lines (cleanest) | ~15 lines |
| **Risk on very tall trees** | Can hit recursion/stack-overflow limits | Safe — uses heap memory for the stack |
| **Time** | O(m) | O(m) |
| **Space** | O(h) call stack | O(h) explicit stack |

Both visit only the **overlapping** nodes and run in O(m) time. Pick recursive for clarity; pick iterative if the tree could be extremely deep.

---

## Complexity Comparison (All Approaches)

| Approach | Time | Space | Notes |
|---|---|---|---|
| **Optimized — Recursive (in-place)** | O(m) | O(h) | Cleanest. Modifies tree1. |
| **Optimized — Iterative (stack)** | O(m) | O(h) | No recursion depth risk. Modifies tree1. |
| **Brute Force — Recursive (new tree)** | O(n1 + n2) | O(n1 + n2) | Inputs untouched, but builds & stores a whole new tree. |

> `m` = number of overlapping nodes, `h` = height, `n1`/`n2` = node counts of the two trees.

---

## Edge Cases

| Input | What happens |
|---|---|
| `root1 = null, root2 = null` | Return `null` (empty merged tree). |
| `root1 = null, root2 = T` | Return `T` (just the second tree). |
| `root1 = T, root2 = null` | Return `T` (just the first tree). |
| One tree much deeper than the other | At the point one side ends, the deeper side's remaining subtree is grafted on (optimized) or copied (brute force). |
| Both single nodes `[a]` and `[b]` | Return `[a+b]`. |

---

## Key Takeaways

| Concept | Explanation |
|---|---|
| **Merge rule** | Overlap → add values; only one side → use that node as-is. |
| **Recursive structure** | merge(trees) = merge(roots) + merge(left subtrees) + merge(right subtrees). |
| **Null handling** | `merge(node, null) = node`, `merge(null, node) = node`, `merge(null, null) = null`. |
| **Optimized vs Brute force** | Same logic; optimized reuses tree1 (O(h) space), brute force builds a new tree (O(n) space). |
| **Why optimized is faster** | It grafts non-overlapping subtrees in O(1); brute force copies them node by node. |
| **Iterative trick** | Only push child-pairs when **both** children exist; otherwise borrow the existing subtree. |
