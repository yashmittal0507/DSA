### [Leetcode 94. Binary Tree Inorder Traversal](https://leetcode.com/problems/binary-tree-inorder-traversal/description/)

---

### 1. What is Inorder Traversal?

Inorder means: **Left → Root → Right**

- First go to the **left** subtree
- Then visit the current node
- Then go to the **right** subtree


---

### 2. Recursive Solution — `solution_recursion.js`

```javascript
var inorderTraversal = function (root) {
    let ans = [];                        // Line 1
    //traverse direction left root right
    const traversal = (curr) => {        // Line 2
        if (!curr) return;               // Line 3

        traversal(curr.left);            // Line 4
        ans.push(curr.val);              // Line 5
        traversal(curr.right);           // Line 6
    }

    traversal(root);                     // Line 7
    return ans                           // Line 8
};
```

---

### 3. Line-by-Line Explanation

| Line | Code | What it does | Why? |
|------|------|-------------|------|
| 1 | `let ans = [];` | Create an empty array to collect results | This will hold all node values in inorder |
| 2 | `const traversal = (curr) =>` | Define an arrow function helper that takes a node | This function will be called recursively on every node in the tree |
| 3 | `if (!curr) return;` | If the current node is `null`, stop and return | **Base case** — we've gone past a leaf node, nothing to do. Without this, we'd get an error trying to access `.left` on null |
| 4 | `traversal(curr.left);` | Recursively call `traversal` on the left child | Go deeper into the left subtree **first**. This will visit ALL nodes in the left subtree before we touch the current node |
| 5 | `ans.push(curr.val);` | Add the current node's value to the result array | **"In"order** — we process the node **AFTER** the entire left subtree is done, but **BEFORE** the right subtree. This is the defining step of inorder traversal |
| 6 | `traversal(curr.right);` | Recursively call `traversal` on the right child | After the current node has been processed, explore the right subtree |
| 7 | `traversal(root);` | Start the recursion by calling traversal with the root node | Kicks off the whole process from the top of the tree |
| 8 | `return ans` | Return the final array | All values are now collected in inorder |

#### 💡 Key Insight: Postorder vs Preorder vs Inorder — it's all about WHERE you push!

```
function traversal(node) {
    if (!node) return;

    ans.push(node.val);       // ← HERE = Preorder  (Root, Left, Right)
    traversal(node.left);
    ans.push(node.val);       // ← HERE = Inorder   (Left, Root, Right) ✅ current code
    traversal(node.right);
    ans.push(node.val);       // ← HERE = Postorder (Left, Right, Root)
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

**Expected Output:** `[4, 2, 5, 1, 3]` (Left → Root → Right)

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
│   │   ├── ans.push(4)                         → ans = [4]
│   │   │   ↑ Left subtree done, NOW push 4
│   │   │
│   │   └── traversal(4.right) → traversal(null)
│   │       └── return (base case)
│   │
│   ├── ans.push(2)                             → ans = [4, 2]
│   │   ↑ Left subtree of 2 done (4 already pushed), NOW push 2
│   │
│   └── traversal(2.right) → traversal(5)       ← Go RIGHT
│       │
│       ├── traversal(5.left) → traversal(null)
│       │   └── return (base case)
│       │
│       ├── ans.push(5)                         → ans = [4, 2, 5]
│       │   ↑ Left subtree done, NOW push 5
│       │
│       └── traversal(5.right) → traversal(null)
│           └── return (base case)
│
├── ans.push(1)                                 → ans = [4, 2, 5, 1]
│   ↑ Entire LEFT subtree of 1 done, NOW push 1
│
└── traversal(1.right) → traversal(3)           ← Go RIGHT
    │
    ├── traversal(3.left) → traversal(null)
    │   └── return (base case)
    │
    ├── ans.push(3)                             → ans = [4, 2, 5, 1, 3]
    │   ↑ Left subtree done, NOW push 3
    │
    └── traversal(3.right) → traversal(null)
        └── return (base case)
```

#### Summary Table:

| Call # | Function Call | Action | `ans` after this step |
|--------|-------------|--------|----------------------|
| 1 | `traversal(1)` | Go left first (don't push yet!) | `[]` |
| 2 | `traversal(2)` | Go left first (don't push yet!) | `[]` |
| 3 | `traversal(4)` | Go left first (don't push yet!) | `[]` |
| 4 | `traversal(null)` | return (base case) — 4's left is null | `[]` |
| 5 | — | **Push 4** (left done, push BEFORE going right) | `[4]` |
| 6 | `traversal(null)` | return (base case) — 4's right is null | `[4]` |
| 7 | — | **Push 2** (left subtree of 2 done) | `[4, 2]` |
| 8 | `traversal(5)` | Go left first (don't push yet!) | `[4, 2]` |
| 9 | `traversal(null)` | return (base case) — 5's left is null | `[4, 2]` |
| 10 | — | **Push 5** (left done) | `[4, 2, 5]` |
| 11 | `traversal(null)` | return (base case) — 5's right is null | `[4, 2, 5]` |
| 12 | — | **Push 1** (entire LEFT subtree of 1 done — root in MIDDLE!) | `[4, 2, 5, 1]` |
| 13 | `traversal(3)` | Go left first (don't push yet!) | `[4, 2, 5, 1]` |
| 14 | `traversal(null)` | return (base case) — 3's left is null | `[4, 2, 5, 1]` |
| 15 | — | **Push 3** (left done) | `[4, 2, 5, 1, 3]` |
| 16 | `traversal(null)` | return (base case) — 3's right is null | `[4, 2, 5, 1, 3]` |

**Max call stack depth:** 3 (calls: 1 → 2 → 4), which equals the height of the tree.

**✅ Final Result: `[4, 2, 5, 1, 3]`**

> **🔑 Notice:** The root (1) is pushed **in the middle** — it waits for the entire LEFT subtree to finish, but is processed BEFORE the right subtree. The leftmost leaf (4) is pushed first. This is the essence of inorder: **left subtree → node → right subtree**.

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

### 7. Pattern Recognition — When to use Inorder?

| Use When | Why |
|----------|-----|
| Traversing a **Binary Search Tree (BST)** | Inorder of a BST yields nodes in **sorted ascending order** — this is the most important property of inorder |
| **Validating a BST** (LC #98) | Inorder traversal must produce a strictly increasing sequence — easy to check during traversal |
| Finding the **kth smallest** element in a BST (LC #230) | Stop the inorder traversal once `k` nodes have been visited |
| Finding the **kth largest** in a BST | Use a "reverse inorder" (Right → Root → Left) and stop at k |
| Finding the **inorder successor / predecessor** of a node | Successor = next node visited in inorder traversal |
| Converting a BST to a **sorted doubly-linked list** (LC #426) | The order of nodes in the resulting list is exactly the inorder sequence |
| Range queries on a BST (e.g., **range sum**) | Inorder visits values in sorted order, so you can prune once outside the range |
| **Recovering a swapped BST** (LC #99) | The two swapped nodes show up as inversions in the inorder sequence |

---

### 8. Iterative Approach — `solution_iterative.js`

#### 💡 Core Idea: Use a stack + a `currNode` pointer to simulate the recursion

Unlike preorder (where we simply pop → process → push children), **inorder is trickier** because we can't process the node immediately when we first see it — we must go **all the way left first**, then come back up.

So we need **two tools**:
1. **`currNode` pointer** — to drill down the left side of the tree
2. **`stack`** — to remember the nodes we passed through so we can come back to them

#### Why is inorder iterative harder than preorder iterative?

| Preorder Iterative | Inorder Iterative |
|-------------------|-------------------|
| Pop → **process immediately** → push children | Must go left first → **can't process on first visit** |
| Only needs a stack | Needs a stack **+ a pointer** (`currNode`) |
| Simple 1-phase loop | 2-phase loop: drill left, then process & go right |

> **🔑 Key Insight:** In preorder, the first thing you do is process the root. In inorder, the root must **wait** until the entire left subtree is done. So we need `currNode` to keep going left, and the stack to remember the path back up.

---

### 9. The Code

```javascript
const inOrderTraversal = (root) => {
    if (!root) return [];                              // Line 1

    const stack = [];                                  // Line 2
    let currNode = root;                               // Line 3
    let ans = [];                                      // Line 4

    while (stack.length || currNode) {                 // Line 5
        // Phase 1: Go all the way left
        while (currNode) {                             // Line 6
            stack.push(currNode);                      // Line 7
            currNode = currNode.left;                  // Line 8
        }
        // Phase 2: Process node and go right
        currNode = stack.pop();                        // Line 9
        ans.push(currNode.val);                        // Line 10
        currNode = currNode.right;                     // Line 11
    }
    return ans;                                        // Line 12
};
```

---

### 10. Line-by-Line Explanation

| Line | Code | What it does | Why? |
|------|------|-------------|------|
| 1 | `if (!root) return [];` | If tree is empty, return empty array | **Edge case** — nothing to traverse |
| 2 | `const stack = [];` | Create an empty stack | This will remember the nodes we passed through while going left, so we can come back to them |
| 3 | `let currNode = root;` | Create a pointer starting at the root | This pointer **drives left** — it keeps going `left, left, left` until it hits `null` |
| 4 | `let ans = [];` | Create empty result array | Will hold node values in inorder |
| 5 | `while (stack.length \|\| currNode)` | Keep going while there's work left to do | We stop only when **both** the stack is empty AND currNode is null. Why `||`? Because sometimes the stack is empty but currNode points to a right subtree we haven't explored yet |
| 6 | `while (currNode)` | **Phase 1:** Inner loop — keep going left | Simulates the recursive `traversal(curr.left)` call — we drill down the left spine of the current subtree |
| 7 | `stack.push(currNode);` | Push current node onto the stack before going left | We're saying: *"I'll come back to you later"* — the stack remembers every node we pass through |
| 8 | `currNode = currNode.left;` | Move the pointer to the left child | Keep going left. When this becomes `null`, we've reached the leftmost node |
| 9 | `currNode = stack.pop();` | **Phase 2:** Pop the most recently saved node | This is the leftmost unprocessed node — the one we need to visit next in inorder |
| 10 | `ans.push(currNode.val);` | Process the node — add its value to result | **"In"order** — we process the node AFTER its left subtree is done, but BEFORE its right subtree |
| 11 | `currNode = currNode.right;` | Move pointer to the right child | Now explore the right subtree. If it's `null`, the inner while (Line 6) won't execute, and we'll pop the next node from the stack instead |
| 12 | `return ans;` | Return final result | All nodes processed in inorder |

---

### 11. 🧠 The Two-Phase Mental Model

Every iteration of the outer `while` loop does one of two things:

```
┌─────────────────────────────────────────────────────┐
│  OUTER WHILE LOOP                                   │
│                                                     │
│  Phase 1: DRILL LEFT (inner while)                  │
│  ┌─────────────────────────────────────────┐        │
│  │  While currNode is not null:            │        │
│  │    push currNode onto stack             │        │
│  │    move currNode = currNode.left        │        │
│  │  (keeps going left until null)          │        │
│  └─────────────────────────────────────────┘        │
│                                                     │
│  Phase 2: PROCESS + GO RIGHT                        │
│  ┌─────────────────────────────────────────┐        │
│  │  Pop node from stack                    │        │
│  │  Push its value to ans (PROCESS)        │        │
│  │  Set currNode = node.right              │        │
│  │  (next iteration will drill left        │        │
│  │   into this right subtree)              │        │
│  └─────────────────────────────────────────┘        │
└─────────────────────────────────────────────────────┘
```

Think of it as: **"Go left as far as you can, process the node, then step right and repeat."**

---

### 12. Why `while (stack.length || currNode)`?

This condition catches **two different scenarios**:

| Scenario | `stack.length` | `currNode` | What's happening |
|----------|---------------|-----------|-----------------|
| Drilling into a right subtree | `0` (empty) | `not null` | Stack might be empty, but `currNode` points to a right child we haven't explored yet |
| Backtracking up the tree | `> 0` | `null` | We've hit the bottom (currNode is null), but there are saved nodes on the stack to come back to |
| Both active | `> 0` | `not null` | Actively traversing — normal case |
| **Done** | `0` | `null` | Both exhausted — traversal complete, exit loop |

> If we only checked `stack.length`, we'd miss right subtrees. If we only checked `currNode`, we'd miss backtracking. We need **both**!

---

### 13. Time & Space Complexity (Iterative)

| | Complexity | Explanation |
|---|-----------|-------------|
| **Time** | **O(n)** | Every node is pushed once and popped once → O(n) total. The inner while loop across ALL outer iterations pushes exactly n nodes total. |
| **Space** | **O(h)** | The stack holds at most `h` nodes at any time (the leftmost path from root to leaf), where `h` = height of the tree. |

| Tree Shape | Height (h) | Max Stack Size | Space |
|-----------|-----------|---------------|-------|
| Balanced tree | log(n) | log(n) | O(log n) |
| Left-skewed tree (worst case) | n | n | O(n) |
| Right-skewed tree | n | 1 | O(1) |

> **⚠️ Key Observation:** The stack holds the **left spine** — the path of left-child-only links. A left-skewed tree makes the stack hold ALL n nodes (worst case). A right-skewed tree only ever has 1 node on the stack at a time.

---

### 14. Dry Run — Example 1: Balanced Tree (Iterative)

#### Tree:
```
        1
       / \
      2   3
     / \
    4   5
```

**Expected Output:** `[4, 2, 5, 1, 3]` (Left → Root → Right)

#### Step-by-step iteration trace:

**Initial state:** `stack = []`, `currNode = 1`, `ans = []`

```
━━━ Outer Loop Iteration 1 ━━━
│
│  Phase 1: DRILL LEFT
│  │  currNode = 1 → stack.push(1)  → stack = [1],    currNode = 1.left = 2
│  │  currNode = 2 → stack.push(2)  → stack = [1,2],  currNode = 2.left = 4
│  │  currNode = 4 → stack.push(4)  → stack = [1,2,4], currNode = 4.left = null
│  │  currNode = null → exit inner while
│
│  Phase 2: PROCESS + GO RIGHT
│  │  currNode = stack.pop() = 4
│  │  ans.push(4)                   → ans = [4]
│  │  currNode = 4.right = null
│
━━━ Outer Loop Iteration 2 ━━━
│
│  Phase 1: DRILL LEFT
│  │  currNode = null → skip inner while (nothing to drill into)
│
│  Phase 2: PROCESS + GO RIGHT
│  │  currNode = stack.pop() = 2
│  │  ans.push(2)                   → ans = [4, 2]
│  │  currNode = 2.right = 5
│
━━━ Outer Loop Iteration 3 ━━━
│
│  Phase 1: DRILL LEFT
│  │  currNode = 5 → stack.push(5)  → stack = [1,5],  currNode = 5.left = null
│  │  currNode = null → exit inner while
│
│  Phase 2: PROCESS + GO RIGHT
│  │  currNode = stack.pop() = 5
│  │  ans.push(5)                   → ans = [4, 2, 5]
│  │  currNode = 5.right = null
│
━━━ Outer Loop Iteration 4 ━━━
│
│  Phase 1: DRILL LEFT
│  │  currNode = null → skip inner while
│
│  Phase 2: PROCESS + GO RIGHT
│  │  currNode = stack.pop() = 1
│  │  ans.push(1)                   → ans = [4, 2, 5, 1]
│  │  currNode = 1.right = 3
│
━━━ Outer Loop Iteration 5 ━━━
│
│  Phase 1: DRILL LEFT
│  │  currNode = 3 → stack.push(3)  → stack = [3],    currNode = 3.left = null
│  │  currNode = null → exit inner while
│
│  Phase 2: PROCESS + GO RIGHT
│  │  currNode = stack.pop() = 3
│  │  ans.push(3)                   → ans = [4, 2, 5, 1, 3]
│  │  currNode = 3.right = null
│
━━━ Check: stack = [], currNode = null → BOTH empty → EXIT ━━━
```

#### Summary Table:

| Iteration | Phase 1 (Drill Left) | Phase 2 (Process) | `ans` after | Stack after | `currNode` after |
|-----------|---------------------|-------------------|------------|-------------|-----------------|
| 1 | Push 1→2→4, stop at null | Pop 4, push val, go right(null) | `[4]` | `[1, 2]` | `null` |
| 2 | Skip (currNode is null) | Pop 2, push val, go right(5) | `[4, 2]` | `[1]` | `5` |
| 3 | Push 5, stop at null | Pop 5, push val, go right(null) | `[4, 2, 5]` | `[1]` | `null` |
| 4 | Skip (currNode is null) | Pop 1, push val, go right(3) | `[4, 2, 5, 1]` | `[]` | `3` |
| 5 | Push 3, stop at null | Pop 3, push val, go right(null) | `[4, 2, 5, 1, 3]` | `[]` | `null` |

**Max stack size:** 3 (after pushing `[1, 2, 4]` — the left spine), which equals the height of the tree.

**✅ Final Result: `[4, 2, 5, 1, 3]`**

---

### 15. Dry Run — Example 2: Right-Skewed Tree (Iterative)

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

**Initial state:** `stack = []`, `currNode = 1`, `ans = []`

```
━━━ Outer Loop Iteration 1 ━━━
│
│  Phase 1: DRILL LEFT
│  │  currNode = 1 → stack.push(1)  → stack = [1],  currNode = 1.left = null
│  │  currNode = null → exit inner while
│
│  Phase 2: PROCESS + GO RIGHT
│  │  currNode = stack.pop() = 1
│  │  ans.push(1)                   → ans = [1]
│  │  currNode = 1.right = 2
│
━━━ Outer Loop Iteration 2 ━━━
│  Check: stack = [] BUT currNode = 2 → continue! (this is why we need ||)
│
│  Phase 1: DRILL LEFT
│  │  currNode = 2 → stack.push(2)  → stack = [2],  currNode = 2.left = null
│  │  currNode = null → exit inner while
│
│  Phase 2: PROCESS + GO RIGHT
│  │  currNode = stack.pop() = 2
│  │  ans.push(2)                   → ans = [1, 2]
│  │  currNode = 2.right = 3
│
━━━ Outer Loop Iteration 3 ━━━
│  Check: stack = [] BUT currNode = 3 → continue!
│
│  Phase 1: DRILL LEFT
│  │  currNode = 3 → stack.push(3)  → stack = [3],  currNode = 3.left = null
│  │  currNode = null → exit inner while
│
│  Phase 2: PROCESS + GO RIGHT
│  │  currNode = stack.pop() = 3
│  │  ans.push(3)                   → ans = [1, 2, 3]
│  │  currNode = 3.right = 4
│
━━━ Outer Loop Iteration 4 ━━━
│  Check: stack = [] BUT currNode = 4 → continue!
│
│  Phase 1: DRILL LEFT
│  │  currNode = 4 → stack.push(4)  → stack = [4],  currNode = 4.left = null
│  │  currNode = null → exit inner while
│
│  Phase 2: PROCESS + GO RIGHT
│  │  currNode = stack.pop() = 4
│  │  ans.push(4)                   → ans = [1, 2, 3, 4]
│  │  currNode = 4.right = null
│
━━━ Check: stack = [], currNode = null → BOTH empty → EXIT ━━━
```

#### Summary Table:

| Iteration | Phase 1 (Drill Left) | Phase 2 (Process) | `ans` after | Stack after | `currNode` after |
|-----------|---------------------|-------------------|------------|-------------|-----------------|
| 1 | Push 1, stop at null | Pop 1, push val, go right(2) | `[1]` | `[]` | `2` |
| 2 | Push 2, stop at null | Pop 2, push val, go right(3) | `[1, 2]` | `[]` | `3` |
| 3 | Push 3, stop at null | Pop 3, push val, go right(4) | `[1, 2, 3]` | `[]` | `4` |
| 4 | Push 4, stop at null | Pop 4, push val, go right(null) | `[1, 2, 3, 4]` | `[]` | `null` |

**Max stack size:** 1 — each node is pushed and immediately popped!

> **⚠️ Key Observation:** In a right-skewed tree, every node has no left child, so Phase 1 (drill left) only pushes 1 node each time. The stack never accumulates. Notice how at iterations 2–4, the stack is empty but `currNode` is not null — this is exactly why we need `stack.length || currNode` in the while condition!

**✅ Final Result: `[1, 2, 3, 4]`**

---

### 16. Recursion vs Iteration — Inorder Comparison

| Aspect | Recursive | Iterative |
|--------|-----------|-----------|
| Code simplicity | Very simple — 3 lines inside the helper | More complex — 2-phase loop with pointer |
| Stack | System call stack (implicit) | Our own array (explicit) |
| Stack overflow risk | Yes, on deep trees | No — heap memory is much larger |
| Extra pointer needed? | No | Yes — `currNode` drives the left traversal |
| Time | O(n) | O(n) |
| Space | O(h) | O(h) |

> **💡 Interview Tip:** Inorder iterative is a **very common** follow-up question. The two-phase pattern (drill left → process → go right) is the standard approach. Practice until it feels natural!