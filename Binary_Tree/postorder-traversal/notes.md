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

---

### 8. Iterative Solution (Using 2 Stacks) — `solution_iterative.js`

#### 8.1 Why do we even need an iterative approach?

The recursive solution is elegant, but it relies on the **call stack**. In languages or environments with limited stack depth, deeply nested trees can cause a **stack overflow**. The iterative version gives us **explicit control** over the stack, making it production-safe for very deep trees.

#### 8.2 Why 2 Stacks? — The Core Intuition

Postorder is **Left → Right → Root**. If you think about it in reverse, that's **Root → Right → Left** — which is essentially a **modified preorder** (normal preorder is Root → Left → Right, just swap the children!).

So the trick is:

1. **Stack 1** — Run a modified preorder traversal that visits **Root → Right → Left** (by pushing left child first, then right child, so right pops first? No — we push left first, right second, so right pops first from stack1... but we collect into stack2, which reverses everything).
2. **Stack 2** — Collects nodes in **Root → Right → Left** order. When we **reverse** stack2 at the end, we get **Left → Right → Root** = **Postorder!** 🎉

> **🔑 Key Insight:** We can't easily do postorder with a single stack because we need to visit BOTH children before processing the parent. With 2 stacks, we use stack1 as a "work engine" and stack2 as a "collection buffer" that we reverse at the end.

**Think of it this way:**
```
Modified Preorder (Root → Right → Left)  →  reverse it  →  Postorder (Left → Right → Root)
```

#### 8.3 The Code

```javascript
const postOrderIterativeTraversal = (root) => {
    let stack1 = [root];                          // Line 1
    let stack2 = [];                              // Line 2

    while (stack1.length) {                       // Line 3
        const currNode = stack1.pop();            // Line 4
        if (!currNode) continue;                  // Line 5
        stack2.push(currNode.val);                // Line 6
        stack1.push(currNode.left);               // Line 7
        stack1.push(currNode.right);              // Line 8
    }

    return stack2.reverse();                      // Line 9
}
```

---

#### 8.4 Line-by-Line Explanation

| Line | Code | What it does | Why? |
|------|------|-------------|------|
| 1 | `let stack1 = [root];` | Initialize the "work" stack with the root node | Stack1 drives the traversal — it tells us which node to process next. We seed it with the root to start |
| 2 | `let stack2 = [];` | Initialize the "collection" stack as empty | Stack2 accumulates node values in reverse-postorder. We'll reverse it at the end to get true postorder |
| 3 | `while (stack1.length)` | Loop as long as stack1 has nodes to process | We keep going until every node in the tree has been popped from stack1 and processed |
| 4 | `const currNode = stack1.pop();` | Pop the top node from stack1 | LIFO order — the most recently added node comes out first. This is what drives our traversal direction |
| 5 | `if (!currNode) continue;` | Skip null nodes | When a node has no left or right child, we pushed `null` — just skip it instead of crashing |
| 6 | `stack2.push(currNode.val);` | Push the current node's value into stack2 | We're "collecting" nodes. Right now the order is Root→Right→Left (reverse postorder). We'll fix this at the end |
| 7 | `stack1.push(currNode.left);` | Push the **left** child into stack1 | Left is pushed **first** onto stack1, so it will be popped **after** right (LIFO). This means right gets processed before left — giving us Root→Right→Left in stack2 |
| 8 | `stack1.push(currNode.right);` | Push the **right** child into stack1 | Right is pushed **second** (on top), so it gets popped **first** in the next iteration. This ensures we visit right subtree before left subtree |
| 9 | `return stack2.reverse();` | Reverse stack2 and return | **The magic step!** Stack2 has nodes in Root→Right→Left order. Reversing gives us Left→Right→Root = **Postorder** ✅ |

#### 💡 Why push LEFT before RIGHT into stack1?

```
Stack1 is LIFO (Last In, First Out):
   push(left)   → goes in first (bottom)
   push(right)  → goes in second (top)
   
   pop() → right comes out FIRST
   pop() → left comes out SECOND
```

So right is **processed before** left → stack2 collects in **Root → Right → Left** order → reversing gives **Left → Right → Root** = postorder.

---

#### 8.5 Dry Run — Using 2 Stacks

#### Tree:
```
        1
       / \
      2   3
     / \
    4   5
```

**Expected Output:** `[4, 5, 2, 3, 1]` (Left → Right → Root)

#### Step-by-step trace:

| Step | Action | stack1 (top→bottom) | stack2 | Notes |
|------|--------|-------------------|--------|-------|
| Init | Start with root | `[1]` | `[]` | Seed stack1 with root node |
| 1 | Pop **1** from stack1 | `[]` | `[1]` | Push 1's val to stack2 |
|  | Push 1.left (2), then 1.right (3) | `[2, 3]` | `[1]` | Right (3) is on top, will be popped first |
| 2 | Pop **3** from stack1 | `[2]` | `[1, 3]` | Push 3's val to stack2 |
|  | Push 3.left (null), then 3.right (null) | `[2, null, null]` | `[1, 3]` | 3 is a leaf — both children are null |
| 3 | Pop **null** from stack1 | `[2, null]` | `[1, 3]` | Skip! (`continue`) |
| 4 | Pop **null** from stack1 | `[2]` | `[1, 3]` | Skip! (`continue`) |
| 5 | Pop **2** from stack1 | `[]` | `[1, 3, 2]` | Push 2's val to stack2 |
|  | Push 2.left (4), then 2.right (5) | `[4, 5]` | `[1, 3, 2]` | Right (5) is on top |
| 6 | Pop **5** from stack1 | `[4]` | `[1, 3, 2, 5]` | Push 5's val to stack2 |
|  | Push 5.left (null), then 5.right (null) | `[4, null, null]` | `[1, 3, 2, 5]` | 5 is a leaf |
| 7 | Pop **null** from stack1 | `[4, null]` | `[1, 3, 2, 5]` | Skip! |
| 8 | Pop **null** from stack1 | `[4]` | `[1, 3, 2, 5]` | Skip! |
| 9 | Pop **4** from stack1 | `[]` | `[1, 3, 2, 5, 4]` | Push 4's val to stack2 |
|  | Push 4.left (null), then 4.right (null) | `[null, null]` | `[1, 3, 2, 5, 4]` | 4 is a leaf |
| 10 | Pop **null** from stack1 | `[null]` | `[1, 3, 2, 5, 4]` | Skip! |
| 11 | Pop **null** from stack1 | `[]` | `[1, 3, 2, 5, 4]` | Skip! Stack1 is now empty → loop ends |

#### Final step — Reverse stack2:

```
stack2 before reverse: [1, 3, 2, 5, 4]
stack2 after  reverse: [4, 5, 2, 3, 1]  ← This is POSTORDER! ✅
```

#### Visual flow of what happened:

```
stack2 collection order:     1 → 3 → 2 → 5 → 4   (Root → Right → Left)
                             ↓ REVERSE ↓
Final postorder result:      4 → 5 → 2 → 3 → 1   (Left → Right → Root) ✅
```

> **🔑 Notice:** Stack2 naturally collected nodes in a "modified preorder" (Root→Right→Left) because of how stack1's LIFO ordering works. The reverse at the end is what transforms this into true postorder.

---

#### 8.6 Time & Space Complexity

| | Complexity | Explanation |
|---|-----------|-------------|
| **Time** | **O(n)** | Every node is pushed and popped from stack1 exactly once, and pushed into stack2 exactly once. The final `reverse()` is also O(n). Total = O(n) + O(n) = **O(n)**. |
| **Space** | **O(n)** | Both stack1 and stack2 can hold up to `n` nodes in the worst case. Unlike the recursive approach where space depends on tree height O(h), here stack2 **always** stores all `n` values regardless of tree shape. |

**Comparison with Recursive approach:**

| | Recursive | Iterative (2 Stacks) |
|---|-----------|---------------------|
| **Time** | O(n) | O(n) |
| **Space** | O(h) — depends on height | O(n) — always linear |
| **Best space case** (balanced tree) | O(log n) | O(n) |
| **Worst space case** (skewed tree) | O(n) | O(n) |
| **Stack overflow risk** | Yes (deep trees) | No (uses heap memory) |
| **Code simplicity** | Simpler | Slightly more complex |

> **💡 When to pick iterative?** When the tree could be very deep and you want to avoid stack overflow. In interviews, know both — start with recursive (easier to write), then offer iterative as a follow-up.

---

### 9. Iterative Solution (Using 1 Stack) — `solution_iterative.js`

#### 9.1 Why a Single Stack? — Motivation

The 2-stack approach works, but it uses **O(n) extra space** for stack2 (it stores ALL node values before reversing). Can we do postorder with just **one stack**?

Yes! But it's **trickier** because postorder requires us to process a node **only after both its children are done**. The challenge is: when we pop a node from the stack, how do we know if its right child has already been visited?

> **🔑 The key idea:** We use a `lastVisitedNode` pointer to track the most recently processed node. When we peek at the stack top, we check: "Does this node have a right child, and have I already visited it?" This tells us whether to go right or process the current node.

#### 9.2 The Algorithm — 3 Phases

The single-stack approach mimics how the recursive call stack works, with 3 distinct phases in each iteration:

```
Phase 1: DRILL LEFT     — Keep going left and pushing nodes onto the stack
Phase 2: PEEK & CHECK   — Look at stack top. Does it have an unvisited right child?
Phase 3: PROCESS or GO RIGHT
         → If right exists & unvisited → go to right child (back to Phase 1)
         → If right is null or already visited → pop & add to answer
```

**Think of it like walking a tree physically:**
1. Walk all the way **left** until you can't go further
2. Look at where you are — is there a **right** path you haven't taken?
   - **Yes** → take the right path, then walk left again
   - **No** → you're done here, record this node and backtrack

#### 9.3 The Code

```javascript
const postOrderIterativeTraversalUsingSingleStack = (root) => {
    let currNode = root;                                    // Line 1
    let stack = [];                                         // Line 2
    let lastVisitedNode = null;                             // Line 3
    let ans = [];                                           // Line 4

    while (stack.length || currNode) {                      // Line 5
        while (currNode) {                                  // Line 6
            stack.push(currNode);                           // Line 7
            currNode = currNode.left;                       // Line 8
        }
        let peekNode = stack[stack.length - 1];             // Line 9
        if (peekNode?.right && peekNode.right !== lastVisitedNode) {  // Line 10
            currNode = peekNode.right;                      // Line 11
        }
        else {                                              // Line 12
            ans.push(peekNode?.val);                        // Line 13
            lastVisitedNode = stack.pop();                   // Line 14
        }
    }
    return ans;                                             // Line 15
}
```

---

#### 9.4 Line-by-Line Explanation

| Line | Code | What it does | Why? |
|------|------|-------------|------|
| 1 | `let currNode = root;` | Initialize a pointer to traverse the tree | Unlike 2-stack, we don't just pop from a stack. `currNode` actively walks through the tree — first left, then right |
| 2 | `let stack = [];` | Create a single stack | This stack simulates the recursion call stack. It holds nodes we've visited but haven't processed yet |
| 3 | `let lastVisitedNode = null;` | Track the most recently processed node | **This is the secret sauce!** It tells us whether we've already visited the right child of the current stack top. Without this, we'd enter an infinite loop going right → back to parent → right → ... |
| 4 | `let ans = [];` | Create the result array | Collects node values directly in postorder — no reversing needed! |
| 5 | `while (stack.length \|\| currNode)` | Continue while there's work to do | Two reasons to keep going: (1) stack has unprocessed nodes, OR (2) currNode points to an unvisited node |
| 6 | `while (currNode)` | **Phase 1: Drill left** — inner loop | Keep going left until we hit null. This mirrors the recursive `traversal(curr.left)` call |
| 7 | `stack.push(currNode);` | Push each node onto the stack as we go left | We'll come back to these nodes later — the stack remembers our path |
| 8 | `currNode = currNode.left;` | Move to the left child | Keep drilling left. When `currNode` becomes null, the inner loop stops |
| 9 | `let peekNode = stack[stack.length - 1];` | **Phase 2: Peek** at the stack top (don't pop!) | We need to CHECK this node before deciding what to do. Popping would lose it if we still need to visit its right child |
| 10 | `if (peekNode?.right && peekNode.right !== lastVisitedNode)` | Check: does right child exist AND is it unvisited? | Two conditions: (1) right child exists (`peekNode.right`), AND (2) we haven't already processed it (`!== lastVisitedNode`). If both true, we need to explore right first |
| 11 | `currNode = peekNode.right;` | **Go right** — set currNode to the right child | On the next outer loop iteration, the inner `while(currNode)` loop will drill left from here. The parent stays on the stack! |
| 12 | `else {` | Right child is null OR already visited | **Phase 3: Process** — both children are done, safe to process this node |
| 13 | `ans.push(peekNode?.val);` | Add the node's value to the result | This node's left subtree is done (we drilled left already) and right subtree is done (either null or lastVisited). Postorder! |
| 14 | `lastVisitedNode = stack.pop();` | Pop the node and mark it as last visited | Two things happen: (1) remove from stack (we're done with it), (2) save reference so its parent knows the right child is visited |
| 15 | `return ans;` | Return the result | Values are already in correct postorder — no reversing needed! |

#### 💡 Why do we PEEK instead of POP?

```
Consider node 2 with children 4 (left) and 5 (right):

If we POP node 2:
  → Check right child (5) → need to go right
  → But node 2 is already removed from stack!
  → We'd lose it and never process it ❌

If we PEEK node 2:
  → Check right child (5) → need to go right
  → Node 2 stays on stack, waiting for us
  → After processing 5, we come back and process 2 ✅
```

#### 💡 Why do we need `lastVisitedNode`?

Without it, we'd get stuck in an **infinite loop**:

```
1. Peek at node 2 → has right child (5) → go right
2. Process 5 → pop 5
3. Peek at node 2 → has right child (5) → go right AGAIN ← INFINITE LOOP!

With lastVisitedNode:
1. Peek at node 2 → has right child (5) → go right
2. Process 5 → pop 5, set lastVisitedNode = node5
3. Peek at node 2 → right child (5) === lastVisitedNode → SKIP right, process 2 ✅
```

---

#### 9.5 Dry Run — Using Single Stack

#### Tree:
```
        1
       / \
      2   3
     / \
    4   5
```

**Expected Output:** `[4, 5, 2, 3, 1]` (Left → Right → Root)

#### Step-by-step trace:

| Step | Phase | Action | `currNode` | `stack` (top→right) | `lastVisitedNode` | `ans` |
|------|-------|--------|-----------|-------------------|-------------------|-------|
| Init | — | Start | `1` | `[]` | `null` | `[]` |
| 1 | Drill Left | Push 1, go left | `2` | `[1]` | `null` | `[]` |
| 2 | Drill Left | Push 2, go left | `4` | `[1, 2]` | `null` | `[]` |
| 3 | Drill Left | Push 4, go left | `null` | `[1, 2, 4]` | `null` | `[]` |
| — | — | Inner while stops (currNode is null) | `null` | `[1, 2, 4]` | `null` | `[]` |
| 4 | Peek | Peek → **4**. Right child? `null` → no right | — | `[1, 2, 4]` | `null` | `[]` |
| 5 | Process | Pop 4, push val, set lastVisited = 4 | `null` | `[1, 2]` | `node4` | `[4]` |
| 6 | Peek | Peek → **2**. Right child = 5. `5 !== node4`? **Yes** → go right | `5` | `[1, 2]` | `node4` | `[4]` |
| 7 | Drill Left | Push 5, go left | `null` | `[1, 2, 5]` | `node4` | `[4]` |
| — | — | Inner while stops (currNode is null) | `null` | `[1, 2, 5]` | `node4` | `[4]` |
| 8 | Peek | Peek → **5**. Right child? `null` → no right | — | `[1, 2, 5]` | `node4` | `[4]` |
| 9 | Process | Pop 5, push val, set lastVisited = 5 | `null` | `[1, 2]` | `node5` | `[4, 5]` |
| 10 | Peek | Peek → **2**. Right child = 5. `5 !== node5`? **No** → right already visited! | — | `[1, 2]` | `node5` | `[4, 5]` |
| 11 | Process | Pop 2, push val, set lastVisited = 2 | `null` | `[1]` | `node2` | `[4, 5, 2]` |
| 12 | Peek | Peek → **1**. Right child = 3. `3 !== node2`? **Yes** → go right | `3` | `[1]` | `node2` | `[4, 5, 2]` |
| 13 | Drill Left | Push 3, go left | `null` | `[1, 3]` | `node2` | `[4, 5, 2]` |
| — | — | Inner while stops (currNode is null) | `null` | `[1, 3]` | `node2` | `[4, 5, 2]` |
| 14 | Peek | Peek → **3**. Right child? `null` → no right | — | `[1, 3]` | `node2` | `[4, 5, 2]` |
| 15 | Process | Pop 3, push val, set lastVisited = 3 | `null` | `[1]` | `node3` | `[4, 5, 2, 3]` |
| 16 | Peek | Peek → **1**. Right child = 3. `3 !== node3`? **No** → right already visited! | — | `[1]` | `node3` | `[4, 5, 2, 3]` |
| 17 | Process | Pop 1, push val, set lastVisited = 1 | `null` | `[]` | `node1` | `[4, 5, 2, 3, 1]` |
| — | — | Outer while stops (stack empty AND currNode is null) | — | — | — | — |

**✅ Final Result: `[4, 5, 2, 3, 1]`**

#### Visual flow — How the algorithm walks the tree:

```
Step 1-3:  Drill LEFT from 1 → 2 → 4 → null         (stack: [1, 2, 4])
Step 4-5:  Process 4 (leaf, no right child)            ans: [4]
Step 6:    Back to 2 — has unvisited right (5)!
Step 7:    Go RIGHT to 5, drill left → null            (stack: [1, 2, 5])
Step 8-9:  Process 5 (leaf, no right child)            ans: [4, 5]
Step 10-11: Back to 2 — right (5) already visited → Process 2   ans: [4, 5, 2]
Step 12:   Back to 1 — has unvisited right (3)!
Step 13:   Go RIGHT to 3, drill left → null            (stack: [1, 3])
Step 14-15: Process 3 (leaf, no right child)           ans: [4, 5, 2, 3]
Step 16-17: Back to 1 — right (3) already visited → Process 1   ans: [4, 5, 2, 3, 1]
```

> **🔑 Notice:** Each node is pushed once and popped once. The `lastVisitedNode` check at steps 10 and 16 is what prevents us from going right again — it's the critical piece that makes the whole algorithm work.

---

#### 9.6 Time & Space Complexity

| | Complexity | Explanation |
|---|-----------|-------------|
| **Time** | **O(n)** | Each node is pushed onto the stack exactly once and popped exactly once. The inner while loop (drill left) across ALL iterations visits each node at most once. Total work = O(n). |
| **Space** | **O(h)** | The stack holds at most `h` nodes at any time (the current path from root to the deepest node being explored). This is the same as the recursive call stack! |

**Comparison of all 3 approaches:**

| | Recursive | Iterative (2 Stacks) | Iterative (1 Stack) |
|---|-----------|---------------------|---------------------|
| **Time** | O(n) | O(n) | O(n) |
| **Space** | O(h) | O(n) | O(h) |
| **Best space** (balanced) | O(log n) | O(n) | O(log n) |
| **Worst space** (skewed) | O(n) | O(n) | O(n) |
| **Stack overflow risk** | Yes | No | No |
| **Needs reverse?** | No | Yes | No |
| **Code complexity** | Simple | Medium | Hardest |
| **Interview recommendation** | Start here | Good follow-up | Best follow-up (shows mastery) |

> **💡 The single-stack approach is the most space-efficient iterative solution.** It matches the recursive approach's O(h) space while avoiding stack overflow. In interviews, mentioning all 3 approaches (recursive → 2-stack → 1-stack) shows deep understanding of the problem.