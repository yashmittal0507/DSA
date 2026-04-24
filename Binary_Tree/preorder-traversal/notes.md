### [Leetcode 144. Binary Tree Preorder Traversal](https://leetcode.com/problems/binary-tree-preorder-traversal/description/)

---

### 1. What is Preorder Traversal?

Preorder means: **Root → Left → Right**

- Visit the current node **first**
- Then go to the **left** subtree
- Then go to the **right** subtree

---

### 2. Recursive Solution — `solution_recursion.js`

```javascript
var preorderTraversal = function (root) {
    let ans = [];                        // Line 1
    // preorder means root,left,right

    function traversal(tree) {           // Line 2
        if (!tree) return;               // Line 3

        ans.push(tree?.val)              // Line 4

        traversal(tree.left);            // Line 5
        traversal(tree.right);           // Line 6
    }

    traversal(root);                     // Line 7
    return ans                           // Line 8
};
```

---

### 3. Line-by-Line Explanation

| Line | Code | What it does | Why? |
|------|------|-------------|------|
| 1 | `let ans = [];` | Create an empty array to collect results | This will hold all node values in preorder |
| 2 | `function traversal(tree)` | Define an inner helper function that takes a node | This function will be called recursively on every node in the tree |
| 3 | `if (!tree) return;` | If the current node is `null`, stop and return | **Base case** — we've gone past a leaf node, nothing to do. Without this, we'd get an error trying to access `.val` on null |
| 4 | `ans.push(tree?.val)` | Add the current node's value to the result array | **"Pre"order** — we process the node **BEFORE** visiting its children. This is the defining step of preorder traversal |
| 5 | `traversal(tree.left);` | Recursively call `traversal` on the left child | Go deeper into the left subtree first. This will visit ALL nodes in the left subtree before we ever touch the right side |
| 6 | `traversal(tree.right);` | Recursively call `traversal` on the right child | Only after the entire left subtree finishes, we move to the right subtree |
| 7 | `traversal(root);` | Start the recursion by calling traversal with the root node | Kicks off the whole process from the top of the tree |
| 8 | `return ans` | Return the final array | All values are now collected in preorder |

#### 💡 Key Insight: Why does the order of lines 4, 5, 6 matter?
- **Preorder** = `push` → `left` → `right` (current code ✅)
- **Inorder** = `left` → `push` → `right` (swap line 4 and 5)
- **Postorder** = `left` → `right` → `push` (move line 4 after line 6)

> Just by changing the position of `ans.push(tree.val)`, you get all 3 DFS traversals!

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

**Expected Output:** `[1, 2, 4, 5, 3]` (Root → Left → Right)

#### Step-by-step recursion trace:

```
traversal(1)                          ← Start here
│
├── ans.push(1)                       → ans = [1]
│
├── traversal(1.left) → traversal(2)
│   │
│   ├── ans.push(2)                   → ans = [1, 2]
│   │
│   ├── traversal(2.left) → traversal(4)
│   │   │
│   │   ├── ans.push(4)               → ans = [1, 2, 4]
│   │   │
│   │   ├── traversal(4.left) → traversal(null)
│   │   │   └── return (base case)    ← !tree is true, stop
│   │   │
│   │   └── traversal(4.right) → traversal(null)
│   │       └── return (base case)    ← !tree is true, stop
│   │
│   └── traversal(2.right) → traversal(5)
│       │
│       ├── ans.push(5)               → ans = [1, 2, 4, 5]
│       │
│       ├── traversal(5.left) → traversal(null)
│       │   └── return (base case)
│       │
│       └── traversal(5.right) → traversal(null)
│           └── return (base case)
│
└── traversal(1.right) → traversal(3)
    │
    ├── ans.push(3)                   → ans = [1, 2, 4, 5, 3]
    │
    ├── traversal(3.left) → traversal(null)
    │   └── return (base case)
    │
    └── traversal(3.right) → traversal(null)
        └── return (base case)
```

#### Summary Table:

| Call # | Function Call | Action | `ans` after this step |
|--------|-------------|--------|----------------------|
| 1 | `traversal(1)` | Push 1 | `[1]` |
| 2 | `traversal(2)` | Push 2 | `[1, 2]` |
| 3 | `traversal(4)` | Push 4 | `[1, 2, 4]` |
| 4 | `traversal(null)` | return (base case) | `[1, 2, 4]` |
| 5 | `traversal(null)` | return (base case) | `[1, 2, 4]` |
| 6 | `traversal(5)` | Push 5 | `[1, 2, 4, 5]` |
| 7 | `traversal(null)` | return (base case) | `[1, 2, 4, 5]` |
| 8 | `traversal(null)` | return (base case) | `[1, 2, 4, 5]` |
| 9 | `traversal(3)` | Push 3 | `[1, 2, 4, 5, 3]` |
| 10 | `traversal(null)` | return (base case) | `[1, 2, 4, 5, 3]` |
| 11 | `traversal(null)` | return (base case) | `[1, 2, 4, 5, 3]` |

**Max call stack depth:** 3 (calls: 1 → 2 → 4), which equals the height of the tree.

**✅ Final Result: `[1, 2, 4, 5, 3]`**

---

### 6. Dry Run — Example 2: Right-Skewed Tree

#### Tree:
```
    1
     \
      2
       \
        3
         \
          4
```

**Expected Output:** `[1, 2, 3, 4]`

#### Step-by-step recursion trace:

```
traversal(1)
│
├── ans.push(1)                       → ans = [1]
│
├── traversal(1.left) → traversal(null)
│   └── return (base case)
│
└── traversal(1.right) → traversal(2)
    │
    ├── ans.push(2)                   → ans = [1, 2]
    │
    ├── traversal(2.left) → traversal(null)
    │   └── return (base case)
    │
    └── traversal(2.right) → traversal(3)
        │
        ├── ans.push(3)               → ans = [1, 2, 3]
        │
        ├── traversal(3.left) → traversal(null)
        │   └── return (base case)
        │
        └── traversal(3.right) → traversal(4)
            │
            ├── ans.push(4)           → ans = [1, 2, 3, 4]
            │
            ├── traversal(4.left) → traversal(null)
            │   └── return (base case)
            │
            └── traversal(4.right) → traversal(null)
                └── return (base case)
```

#### Summary Table:

| Call # | Function Call | Action | `ans` after this step |
|--------|-------------|--------|----------------------|
| 1 | `traversal(1)` | Push 1 | `[1]` |
| 2 | `traversal(null)` | return (base case) | `[1]` |
| 3 | `traversal(2)` | Push 2 | `[1, 2]` |
| 4 | `traversal(null)` | return (base case) | `[1, 2]` |
| 5 | `traversal(3)` | Push 3 | `[1, 2, 3]` |
| 6 | `traversal(null)` | return (base case) | `[1, 2, 3]` |
| 7 | `traversal(4)` | Push 4 | `[1, 2, 3, 4]` |
| 8 | `traversal(null)` | return (base case) | `[1, 2, 3, 4]` |
| 9 | `traversal(null)` | return (base case) | `[1, 2, 3, 4]` |

**Max call stack depth:** 4 (calls: 1 → 2 → 3 → 4), which equals `n` — this is the **worst case** for space!

> **⚠️ Key Observation:** In a skewed tree, each node only has one child, so the recursion goes `n` levels deep. This means the call stack holds `n` frames → **O(n) space**. For very large skewed trees, this could cause a **stack overflow**.

**✅ Final Result: `[1, 2, 3, 4]`**

---

### 7. Pattern Recognition — When to use Preorder?

| Use When | Why |
|----------|-----|
| You need to **process the parent before children** | Preorder visits root first |
| **Cloning / copying** a tree | You need to create the parent node before its children |
| **Serializing** a tree (converting to string/array) | Processing root first makes reconstruction easier |
| Creating a **prefix expression** from an expression tree | Operators come before operands |
| **Top-down** problems where you pass info from parent to child | Parent is processed first, can pass data down |