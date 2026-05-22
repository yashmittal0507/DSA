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

---

### 8. Iterative Approach — `solution_iterative.js`

#### 💡 Core Idea: Replace the recursion call stack with your own explicit stack

In the recursive approach, the **system call stack** automatically remembers which nodes to come back to. In the iterative approach, **we manage a stack ourselves** to simulate the exact same behaviour — no recursion needed.

#### Why learn this?
- Interviewers often ask: *"Can you do it without recursion?"*
- Avoids **stack overflow** risk on very deep trees (e.g., a skewed tree with 100k nodes).
- Helps you deeply understand **how recursion actually works** under the hood.

---

### 9. The Code

```javascript
const preorderTraversal = (root) => {
    if (root === null || root === undefined) return [];   // Line 1
    const stack = [root];                                 // Line 2
    const ans = [];                                       // Line 3
    while (stack.length > 0) {                            // Line 4
        const curr = stack.pop();                         // Line 5
        ans.push(curr.val);                               // Line 6
        if (curr.right) stack.push(curr.right);           // Line 7
        if (curr.left) stack.push(curr.left);             // Line 8
    }
    return ans;                                           // Line 9
};
```

---

### 10. Line-by-Line Explanation

| Line | Code | What it does | Why? |
|------|------|-------------|------|
| 1 | `if (root === null \|\| root === undefined) return [];` | If tree is empty, return an empty array immediately | **Edge case** — nothing to traverse, avoids pushing `null` onto the stack |
| 2 | `const stack = [root];` | Create a stack and seed it with the root node | The stack is our "to-do list" — we start with the root because preorder visits the root first |
| 3 | `const ans = [];` | Create an empty result array | Will hold node values in preorder |
| 4 | `while (stack.length > 0)` | Keep looping as long as there are nodes to process | When the stack is empty, every node has been visited |
| 5 | `const curr = stack.pop();` | Pop the top node from the stack | This is the node we're "visiting" right now — equivalent to entering a recursive call |
| 6 | `ans.push(curr.val);` | Add the current node's value to the result | **"Pre"order** — process the node BEFORE its children, just like the recursive version |
| 7 | `if (curr.right) stack.push(curr.right);` | Push the right child onto the stack (if it exists) | We push right **first** so it sits deeper in the stack |
| 8 | `if (curr.left) stack.push(curr.left);` | Push the left child onto the stack (if it exists) | We push left **second** so it's on top and gets popped **next** — this ensures left is visited before right! |
| 9 | `return ans;` | Return the final result | All nodes have been processed in preorder |

---

### 11. 🧠 The Key Trick — Why Push Right Before Left?

This is the most important thing to understand:

```
Stack = LIFO (Last In, First Out)
```

We want to visit **left before right** (Root → Left → Right).
But a stack pops the **last** item pushed. So:

| Push Order | Top of Stack (popped first) | Result |
|-----------|---------------------------|--------|
| Push left, then right | **Right** popped first ❌ | Wrong order |
| Push **right**, then **left** | **Left** popped first ✅ | Correct order! |

> **🔑 Rule:** Push in **reverse** order of how you want to visit. Want Left then Right? Push Right then Left.

Think of it like loading a Pez dispenser — the last candy you put in comes out first. If you want "left" to come out first, you load it **last**.

---

### 12. Recursion vs Iteration — Side by Side

| Aspect | Recursive | Iterative |
|--------|-----------|-----------|
| Stack used | System call stack (implicit) | Our own array-based stack (explicit) |
| Risk of stack overflow | Yes, on very deep trees | No — heap memory is much larger |
| Code length | Shorter, more elegant | Slightly longer, but more control |
| Order of operations | `push → left → right` naturally | Must push right before left (reverse) |
| Time complexity | O(n) | O(n) |
| Space complexity | O(h) — call stack frames | O(h) — stack size |

> Both approaches visit every node exactly once and use O(h) extra space. The difference is **where** the stack lives.

---

### 13. Time & Space Complexity (Iterative)

| | Complexity | Explanation |
|---|-----------|-------------|
| **Time** | **O(n)** | Every node is pushed once and popped once → 2 operations per node → O(n) total |
| **Space** | **O(h)** | The stack holds at most `h` nodes at any time, where `h` = height of the tree. In the worst case (skewed tree), this is O(n). In the best case (balanced tree), this is O(log n). |

| Tree Shape | Height (h) | Max Stack Size | Space |
|-----------|-----------|---------------|-------|
| Balanced tree | log(n) | log(n) + 1 | O(log n) |
| Skewed tree (worst case) | n | 1 (only one node at a time) | O(1)* |
| Perfect tree | log(n) | n/2 (entire last level) | O(n) |

> **⚠️ Interesting Twist:** For a **right-skewed** tree, the iterative stack only holds **1 node** at a time (since there's no left child to push). So iterative can actually be **better** on space than recursive for skewed trees! The **worst stack size** for iterative is actually a **wide** tree (like a perfect tree), where the bottom level has ~n/2 nodes.

---

### 14. Dry Run — Example 1: Balanced Tree

#### Tree:
```
        1
       / \
      2   3
     / \
    4   5
```

**Expected Output:** `[1, 2, 4, 5, 3]` (Root → Left → Right)

#### Step-by-step iteration trace:

**Initial state:** `stack = [1]`, `ans = []`

```
Iteration 1:
│  stack.pop() → curr = 1
│  ans.push(1)                           → ans = [1]
│  1.right exists → stack.push(3)        → stack = [3]
│  1.left exists  → stack.push(2)        → stack = [3, 2]
│
Iteration 2:
│  stack.pop() → curr = 2               ← left child popped first ✅
│  ans.push(2)                           → ans = [1, 2]
│  2.right exists → stack.push(5)        → stack = [3, 5]
│  2.left exists  → stack.push(4)        → stack = [3, 5, 4]
│
Iteration 3:
│  stack.pop() → curr = 4
│  ans.push(4)                           → ans = [1, 2, 4]
│  4.right = null → skip
│  4.left = null  → skip                 → stack = [3, 5]
│
Iteration 4:
│  stack.pop() → curr = 5
│  ans.push(5)                           → ans = [1, 2, 4, 5]
│  5.right = null → skip
│  5.left = null  → skip                 → stack = [3]
│
Iteration 5:
│  stack.pop() → curr = 3
│  ans.push(3)                           → ans = [1, 2, 4, 5, 3]
│  3.right = null → skip
│  3.left = null  → skip                 → stack = []
│
stack is empty → exit while loop
```

#### Summary Table:

| Iteration | `stack.pop()` → curr | Action | `ans` after | Stack after |
|-----------|---------------------|--------|------------|-------------|
| 1 | **1** | Push 1, then push right(3), left(2) | `[1]` | `[3, 2]` |
| 2 | **2** | Push 2, then push right(5), left(4) | `[1, 2]` | `[3, 5, 4]` |
| 3 | **4** | Push 4, no children to push | `[1, 2, 4]` | `[3, 5]` |
| 4 | **5** | Push 5, no children to push | `[1, 2, 4, 5]` | `[3]` |
| 5 | **3** | Push 3, no children to push | `[1, 2, 4, 5, 3]` | `[]` |

**Max stack size:** 3 (at iteration 2, after pushing: `[3, 5, 4]`), which is `height + 1`.

**✅ Final Result: `[1, 2, 4, 5, 3]`**

---

### 15. Dry Run — Example 2: Right-Skewed Tree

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

#### Step-by-step iteration trace:

**Initial state:** `stack = [1]`, `ans = []`

```
Iteration 1:
│  stack.pop() → curr = 1
│  ans.push(1)                           → ans = [1]
│  1.right exists → stack.push(2)        → stack = [2]
│  1.left = null  → skip
│
Iteration 2:
│  stack.pop() → curr = 2
│  ans.push(2)                           → ans = [1, 2]
│  2.right exists → stack.push(3)        → stack = [3]
│  2.left = null  → skip
│
Iteration 3:
│  stack.pop() → curr = 3
│  ans.push(3)                           → ans = [1, 2, 3]
│  3.right exists → stack.push(4)        → stack = [4]
│  3.left = null  → skip
│
Iteration 4:
│  stack.pop() → curr = 4
│  ans.push(4)                           → ans = [1, 2, 3, 4]
│  4.right = null → skip
│  4.left = null  → skip                 → stack = []
│
stack is empty → exit while loop
```

#### Summary Table:

| Iteration | `stack.pop()` → curr | Action | `ans` after | Stack after |
|-----------|---------------------|--------|------------|-------------|
| 1 | **1** | Push 1, push right(2) | `[1]` | `[2]` |
| 2 | **2** | Push 2, push right(3) | `[1, 2]` | `[3]` |
| 3 | **3** | Push 3, push right(4) | `[1, 2, 3]` | `[4]` |
| 4 | **4** | Push 4, no children | `[1, 2, 3, 4]` | `[]` |

**Max stack size:** 1 — only ever holds one node at a time!

> **⚠️ Key Observation:** Compare this to the recursive version, which had a call stack depth of 4 (= n). The iterative version only uses **1 stack slot** for a right-skewed tree. This is a real advantage of the iterative approach — it doesn't "waste" stack space following one-directional chains.

**✅ Final Result: `[1, 2, 3, 4]`**