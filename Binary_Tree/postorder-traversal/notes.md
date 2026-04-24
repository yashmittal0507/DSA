### [Leetcode 145. Binary Tree Postorder Traversal](https://leetcode.com/problems/binary-tree-postorder-traversal/description/)

---

### 1. What is Postorder Traversal?

Postorder means: **Left → Right → Root**

- First go to the **left** subtree
- Then go to the **right** subtree
- Visit the current node **last**

> The node is processed **after** (post) both its children — hence the name "post"-order.

---

### 2. Recursive Solution — `solution_recursion.js`

```javascript
var postorderTraversal = function (root) {
    let ans = [];                        // Line 1
    //travere direction left right root
    const traversal = (curr) => {        // Line 2
        if (!curr) return;               // Line 3

        traversal(curr.left);            // Line 4
        traversal(curr.right);           // Line 5
        ans.push(curr.val);              // Line 6
    }

    traversal(root);                     // Line 7
    return ans                           // Line 8
};
```

---

### 3. Line-by-Line Explanation

| Line | Code | What it does | Why? |
|------|------|-------------|------|
| 1 | `let ans = [];` | Create an empty array to collect results | This will hold all node values in postorder |
| 2 | `const traversal = (curr) =>` | Define an arrow function helper that takes a node | This function will be called recursively on every node in the tree |
| 3 | `if (!curr) return;` | If the current node is `null`, stop and return | **Base case** — we've gone past a leaf node, nothing to do. Without this, we'd get an error trying to access `.left` on null |
| 4 | `traversal(curr.left);` | Recursively call `traversal` on the left child | Go deeper into the left subtree **first**. This will visit ALL nodes in the left subtree before we touch anything else |
| 5 | `traversal(curr.right);` | Recursively call `traversal` on the right child | After the entire left subtree finishes, explore the entire right subtree |
| 6 | `ans.push(curr.val);` | Add the current node's value to the result array | **"Post"order** — we process the node **AFTER** visiting both children. This is the defining step of postorder traversal |
| 7 | `traversal(root);` | Start the recursion by calling traversal with the root node | Kicks off the whole process from the top of the tree |
| 8 | `return ans` | Return the final array | All values are now collected in postorder |

#### 💡 Key Insight: Postorder vs Preorder vs Inorder — it's all about WHERE you push!

```
function traversal(node) {
    if (!node) return;

    ans.push(node.val);       // ← HERE = Preorder  (Root, Left, Right)
    traversal(node.left);
    ans.push(node.val);       // ← HERE = Inorder   (Left, Root, Right)
    traversal(node.right);
    ans.push(node.val);       // ← HERE = Postorder (Left, Right, Root) ✅ current code
}
```

> The recursive structure is **identical** in all 3 traversals. The ONLY difference is where `ans.push()` sits!

---

### 4. Time & Space Complexity

| | Complexity | Explanation |
|---|-----------|-------------|
| **Time** | **O(n)** | We visit every node exactly once. For each node we do O(1) work (push to array). So total = O(n). |
| **Space** | **O(h)** | The recursion call stack holds at most `h` frames at any time, where `h` = height of the tree. |

| Tree Shape | Height (h) | Space |
|-----------|-----------|-------|
| Balanced tree | log(n) | O(log n) |
| Skewed tree (worst case) | n | O(n) |
| Perfect tree | log(n) | O(log n) |

> The `ans` array always takes O(n) space to store the result, but we don't count output space in space complexity analysis.

---

### 5. Dry Run — Example 1: Balanced Tree

#### Tree:
```
        1
       / \
      2   3
     / \
    4   5
```

**Expected Output:** `[4, 5, 2, 3, 1]` (Left → Right → Root)

#### Step-by-step recursion trace:

```
traversal(1)                                    ← Start here
│
├── traversal(1.left) → traversal(2)            ← Go LEFT first
│   │
│   ├── traversal(2.left) → traversal(4)        ← Go LEFT first
│   │   │
│   │   ├── traversal(4.left) → traversal(null)
│   │   │   └── return (base case)
│   │   │
│   │   ├── traversal(4.right) → traversal(null)
│   │   │   └── return (base case)
│   │   │
│   │   └── ans.push(4)                         → ans = [4]
│   │       ↑ Both children done, NOW push 4
│   │
│   ├── traversal(2.right) → traversal(5)       ← Go RIGHT
│   │   │
│   │   ├── traversal(5.left) → traversal(null)
│   │   │   └── return (base case)
│   │   │
│   │   ├── traversal(5.right) → traversal(null)
│   │   │   └── return (base case)
│   │   │
│   │   └── ans.push(5)                         → ans = [4, 5]
│   │       ↑ Both children done, NOW push 5
│   │
│   └── ans.push(2)                             → ans = [4, 5, 2]
│       ↑ Both children (4, 5) done, NOW push 2
│
├── traversal(1.right) → traversal(3)           ← Go RIGHT
│   │
│   ├── traversal(3.left) → traversal(null)
│   │   └── return (base case)
│   │
│   ├── traversal(3.right) → traversal(null)
│   │   └── return (base case)
│   │
│   └── ans.push(3)                             → ans = [4, 5, 2, 3]
│       ↑ Both children done, NOW push 3
│
└── ans.push(1)                                 → ans = [4, 5, 2, 3, 1]
    ↑ Both children (2, 3) done, NOW push 1 (root is LAST!)
```

#### Summary Table:

| Call # | Function Call | Action | `ans` after this step |
|--------|-------------|--------|----------------------|
| 1 | `traversal(1)` | Go left first (don't push yet!) | `[]` |
| 2 | `traversal(2)` | Go left first (don't push yet!) | `[]` |
| 3 | `traversal(4)` | Go left first (don't push yet!) | `[]` |
| 4 | `traversal(null)` | return (base case) — 4's left is null | `[]` |
| 5 | `traversal(null)` | return (base case) — 4's right is null | `[]` |
| 6 | — | **Push 4** (both children done) | `[4]` |
| 7 | `traversal(5)` | Go left first (don't push yet!) | `[4]` |
| 8 | `traversal(null)` | return (base case) — 5's left is null | `[4]` |
| 9 | `traversal(null)` | return (base case) — 5's right is null | `[4]` |
| 10 | — | **Push 5** (both children done) | `[4, 5]` |
| 11 | — | **Push 2** (both children 4,5 done) | `[4, 5, 2]` |
| 12 | `traversal(3)` | Go left first (don't push yet!) | `[4, 5, 2]` |
| 13 | `traversal(null)` | return (base case) — 3's left is null | `[4, 5, 2]` |
| 14 | `traversal(null)` | return (base case) — 3's right is null | `[4, 5, 2]` |
| 15 | — | **Push 3** (both children done) | `[4, 5, 2, 3]` |
| 16 | — | **Push 1** (both children 2,3 done — ROOT IS LAST!) | `[4, 5, 2, 3, 1]` |

**Max call stack depth:** 3 (calls: 1 → 2 → 4), which equals the height of the tree.

**✅ Final Result: `[4, 5, 2, 3, 1]`**

> **🔑 Notice:** The root (1) is pushed **last** — it waits for ALL descendants to finish. Leaf nodes (4, 5, 3) are pushed first because they have no children. This is the essence of postorder: **children before parent**.

---

### 6. Comparing all 3 Traversals on the Same Tree

```
        1
       / \
      2   3
     / \
    4   5
```

| Traversal | Order | Result |
|-----------|-------|--------|
| **Preorder** (Root→Left→Right) | Process node, then children | `[1, 2, 4, 5, 3]` |
| **Inorder** (Left→Root→Right) | Left child, then node, then right | `[4, 2, 5, 1, 3]` |
| **Postorder** (Left→Right→Root) | Both children, then node | `[4, 5, 2, 3, 1]` |

---

### 7. Pattern Recognition — When to use Postorder?

| Use When | Why |
|----------|-----|
| You need to **process children before parent** | Postorder gives you child results first |
| **Deleting a tree** | Must delete children before deleting the parent node |
| Calculating **height / depth** of a tree | Need heights of left & right subtrees before computing current height |
| **Bottom-up** problems (e.g., diameter, balanced tree check) | You need information from subtrees to compute the answer at current node |
| Evaluating a **postfix expression** tree | Operands are evaluated before the operator |
| Computing **size of subtrees** | Need sizes of children to compute parent's subtree size |
| **Maximum path sum** (LC #124) | Need to know max path from left & right children before deciding at current node |