### [Binary Tree Paths: LeetCode 257](https://leetcode.com/problems/binary-tree-paths/description/)

---

## Understanding the Problem

We are given the `root` of a binary tree. We need to return **all root-to-leaf paths** in any order.

**What is a leaf node?**

A leaf node is a node with **no children** — both `node.left` and `node.right` are `null`.

**What format should the paths be in?**

Each path should be a string with node values separated by `->`. For example: `"1->2->5"`.

> [!IMPORTANT]
> We only want paths that end at a **leaf node** — not at any intermediate node.

---

## LeetCode Examples Explained

### Example 1: `root = [1,2,3,null,5]` → Output: `["1->2->5","1->3"]`

```
        1
       / \
      2   3
       \
        5
```

There are **2 leaf nodes**: `5` and `3`.

| Leaf | Path from root | Path string |
|------|----------------|-------------|
| 5 | 1 → 2 → 5 | `"1->2->5"` |
| 3 | 1 → 3 | `"1->3"` |

### Example 2: `root = [1]` → Output: `["1"]`

```
    1
```

The root itself is a leaf (no children). Only one path: `"1"`.

---

## Building Intuition Using Example 1

Let's think step by step using `root = [1,2,3,null,5]`:

```
        1
       / \
      2   3
       \
        5
```

**Step 1: What are we looking for?**

All paths from root to each leaf. Let's trace them manually:

```
Starting at root (1):
  Go left to 2:
    Node 2 has no left child, go right to 5:
      Node 5 is a leaf! → Path: 1 -> 2 -> 5 ✅
  Go right to 3:
    Node 3 is a leaf! → Path: 1 -> 3 ✅
```

**Step 2: How do we "remember" the path as we go deeper?**

As we move from root towards leaves, we need to carry the **current path** with us. When we reach a leaf, we save that path.

```
At node 1: currentPath = "1"
  At node 2: currentPath = "1->2"
    At node 5: currentPath = "1->2->5" → LEAF! Save this path.
  At node 3: currentPath = "1->3" → LEAF! Save this path.
```

**Step 3: This is a top-down DFS!**

We pass the path **downward** from parent to child. At each node:
1. Add the current node's value to the path
2. If it's a leaf → save the path to our result
3. If not → recurse on left and/or right children

**This directly gives us the brute force approach!**

---

## Brute Force Approach (Recursive — String Concatenation)

### The Idea

From our intuition:
1. Start DFS from root with an empty path
2. At each node, create a **new string** by appending the node's value to the current path
3. If the node is a leaf, add the path string to results
4. Otherwise, recurse on left and right children, passing the new string

### Why is it "brute force"?

At **every node**, we create a **new string** by concatenating. In JavaScript, strings are **immutable** — concatenation creates a brand new string, copying all previous characters.

```
At depth 0: create string "1"              → copies 1 character
At depth 1: create string "1->2"           → copies 4 characters
At depth 2: create string "1->2->5"        → copies 7 characters
```

For a skewed tree of n nodes, total characters copied = O(1 + 4 + 7 + ...) ≈ O(n²).

### Algorithm (Brute Force)

```
function dfs(node, currentPath, result):
    if node is null → return

    if currentPath is empty:
        currentPath = node.val              // root node: just the value
    else:
        currentPath = currentPath + "->" + node.val   // append with arrow

    if node is a leaf (no left, no right):
        result.push(currentPath)            // save completed path
        return

    dfs(node.left, currentPath, result)     // explore left
    dfs(node.right, currentPath, result)    // explore right

function binaryTreePaths(root):
    result = []
    dfs(root, "", result)
    return result
```

### Code — Brute Force (JavaScript)

```javascript
var binaryTreePaths = function(root) {
    const result = [];                                      // stores all root-to-leaf path strings

    const dfs = (node, currentPath) => {
        if (node === null) return;                          // base case: null node, do nothing

        // build the path string: if path is empty (root node), just use value
        // otherwise append "->value" to existing path
        currentPath = currentPath === ""
            ? `${node.val}`                                 // root node: start fresh
            : `${currentPath}->${node.val}`;                // non-root: append with arrow

        // if this node is a leaf, save the completed path
        if (node.left === null && node.right === null) {
            result.push(currentPath);                       // path is complete, add to result
            return;                                         // no children to explore
        }

        dfs(node.left, currentPath);                        // explore left subtree with updated path
        dfs(node.right, currentPath);                       // explore right subtree with updated path
    };

    dfs(root, "");                                          // start DFS from root with empty path
    return result;                                          // return all collected paths
};
```

**Line-by-line explanation:**

| Line | What it does |
|------|-------------|
| `const result = []` | Array to collect all root-to-leaf path strings |
| `const dfs = (node, currentPath) => { ... }` | DFS helper that carries the current path string downward |
| `if (node === null) return` | If we hit a null node, nothing to do |
| `currentPath = currentPath === "" ? ...` | Build path: for root just use value, for others append `->value`. **This creates a NEW string every time** |
| `if (node.left === null && node.right === null)` | Check if current node is a leaf |
| `result.push(currentPath)` | Leaf found — save the complete path |
| `dfs(node.left, currentPath)` | Recurse left. Note: `currentPath` is a string (immutable), so left and right branches get independent copies |
| `dfs(node.right, currentPath)` | Recurse right with the same `currentPath` — no interference between branches |
| `dfs(root, "")` | Kick off DFS from root with empty initial path |

### Why no backtracking (no `pop`) in brute force?

You might wonder: in the optimized solution we `pop()` to undo our changes, but here we don't. **How does the parent still have the correct path after the child returns?**

The answer: **strings are immutable in JavaScript.** When we do `currentPath = currentPath + "->" + node.val`, it creates a **brand new string** — the parent's `currentPath` is **never modified**.

```
dfs(node=1, currentPath="")
  → creates NEW string: currentPath = "1"

  dfs(node=2, currentPath="1")        ← "1" is PASSED BY VALUE (copy)
    → creates NEW string: currentPath = "1->2"

    dfs(node=5, currentPath="1->2")   ← "1->2" is a copy
      → creates NEW string: currentPath = "1->2->5"
      → LEAF! push "1->2->5"
      → return

    ← back here, currentPath is STILL "1->2" (never changed!)

  ← back here, currentPath is STILL "1" (never changed!)

  dfs(node=3, currentPath="1")        ← uses the ORIGINAL "1", not "1->2"
    → creates NEW string: currentPath = "1->3"
    → LEAF! push "1->3"
```

Each recursive call gets its **own copy** of the string. The parent's string is never modified, so there's nothing to "undo".

| | Brute Force (String) | Optimized (Array) |
|---|---|---|
| Data type | String (**immutable**) | Array (**mutable**) |
| Adding a node | Creates a **new** string | Modifies the **same** array |
| Parent's copy | Unchanged automatically | Gets modified too! |
| Need to undo? | **No** — parent still has old string | **Yes** — must `pop()` to restore |

> [!TIP]
> This is exactly **why** the brute force is slower — creating new strings at every node means copying all previous characters each time. The optimized solution avoids this by using a mutable array, but the trade-off is that we must **manually undo** changes with `pop()`.

---

## Dry Run (Brute Force): Example 1 — `root = [1,2,3,null,5]`

Expected answer: `["1->2->5", "1->3"]`

```
        1
       / \
      2   3
       \
        5
```

**Initial state:** `result = []`

---

### 🟢 CALL 1: `dfs(1, "")`

- Node `1` is NOT null
- `currentPath` is empty → `currentPath = "1"` (new string created: **1 char copied**)
- Node `1` has left child (2) and right child (3) → NOT a leaf
- Recurse: `dfs(2, "1")` and then `dfs(3, "1")`

---

### 🟢 CALL 2: `dfs(2, "1")`

- Node `2` is NOT null
- `currentPath` is `"1"` (not empty) → `currentPath = "1->2"` (new string created: **4 chars copied**)
- Node `2` has no left child, but has right child (5) → NOT a leaf
- Recurse: `dfs(null, "1->2")` and then `dfs(5, "1->2")`

---

### 🟢 CALL 3: `dfs(null, "1->2")` — left child of node 2

- Node is `null` → **return immediately**

---

### 🟢 CALL 4: `dfs(5, "1->2")` — right child of node 2

- Node `5` is NOT null
- `currentPath = "1->2->5"` (new string created: **7 chars copied**)
- Node `5` has no left and no right → **IT'S A LEAF!**
- `result.push("1->2->5")` → `result = ["1->2->5"]` ✅
- **return**

---

### ⬅️ Back to CALL 2: `dfs(2, "1")`

- Left done (null), right done (leaf 5) → **return**

---

### ⬅️ Back to CALL 1: `dfs(1, "")`

- Left subtree done → now recurse right: `dfs(3, "1")`

---

### 🟢 CALL 5: `dfs(3, "1")` — right child of root

- Node `3` is NOT null
- `currentPath = "1->3"` (new string created: **4 chars copied**)
- Node `3` has no left and no right → **IT'S A LEAF!**
- `result.push("1->3")` → `result = ["1->2->5", "1->3"]` ✅
- **return**

---

### ⬅️ Back to CALL 1: All done!

**Final result: `["1->2->5", "1->3"]`** ✅

### Summary of all calls (Example 1)

| Call | Node | currentPath (before) | currentPath (after) | Is Leaf? | Action |
|------|------|---------------------|---------------------|----------|--------|
| 1 | 1 | `""` | `"1"` | No | Recurse left, right |
| 2 | 2 | `"1"` | `"1->2"` | No | Recurse left, right |
| 3 | null | `"1->2"` | — | — | Return (null) |
| 4 | 5 | `"1->2"` | `"1->2->5"` | **Yes** | Push to result ✅ |
| 5 | 3 | `"1"` | `"1->3"` | **Yes** | Push to result ✅ |

**Total new strings created: 4** (at nodes 1, 2, 5, 3). Each copies all previous characters — that's the waste!

---

## Dry Run (Brute Force): Example 2 — `root = [1]`

Expected answer: `["1"]`

```
    1
```

**Initial state:** `result = []`

---

### 🟢 CALL 1: `dfs(1, "")`

- Node `1` is NOT null
- `currentPath` is empty → `currentPath = "1"`
- Node `1` has no left and no right → **IT'S A LEAF!**
- `result.push("1")` → `result = ["1"]` ✅
- **return**

---

**Final result: `["1"]`** ✅

---

## Time and Space Complexity (Brute Force)

### Time Complexity: **O(n²)**

**How did we arrive at this?**

- We visit every node once with DFS → `n` nodes
- At **each node**, we create a new string by concatenation. The new string's length = depth of the node
- String concatenation copies ALL characters → O(depth) work per node
- Total work = sum of depths of all nodes

**Worst case — skewed tree (like a linked list):**

```
1
 \
  2
   \
    3
     \
      4
```

- Node 1: creates string `"1"` → 1 char
- Node 2: creates string `"1->2"` → 4 chars
- Node 3: creates string `"1->2->3"` → 7 chars
- Node 4: creates string `"1->2->3->4"` → 10 chars
- Total chars copied ≈ 1 + 4 + 7 + 10 = O(n²)

### Space Complexity: **O(n²)**

**How did we arrive at this?**

- Recursion stack depth = O(n) in a skewed tree
- Each stack frame holds a `currentPath` string of length up to O(n)
- Total space for strings on the stack = O(n) frames × O(n) chars = **O(n²)**

For a balanced tree: stack depth = O(log n), string length = O(log n) → O(log²n). But worst case is **O(n²)**.

---

---

## Optimized Approach (Recursive — Top-Down with Backtracking)

### Why is the brute force slow?

In brute force, at **every node**, we create a new string. Strings are immutable — each concatenation copies all previous characters. For deep trees, this is a LOT of repeated copying.

```
Brute Force at each node:
  currentPath = currentPath + "->" + node.val   ← creates NEW string, copies everything!
```

### The Key Insight

Instead of building strings at every node, use a **mutable array** to track the current path. Only convert to a string **at leaf nodes**.

| Brute Force | Optimized |
|---|---|
| Pass a **string** (immutable) at every node | Maintain a single **array** (mutable), push/pop |
| String concat = O(depth) copy at each node | Array push = O(1), pop = O(1) |
| Convert to string at every node | Convert to string **only at leaves** |
| O(n²) time (skewed tree) | O(n) traversal + O(leaves × depth) for joins |

### How backtracking works

```
path = []

At node 1: push(1) → path = [1]
  At node 2: push(2) → path = [1, 2]
    At node 5: push(5) → path = [1, 2, 5] → LEAF! join → "1->2->5"
              pop(5)  → path = [1, 2]       ← BACKTRACK!
  pop(2)  → path = [1]                      ← BACKTRACK!
  At node 3: push(3) → path = [1, 3] → LEAF! join → "1->3"
            pop(3)  → path = [1]             ← BACKTRACK!
pop(1) → path = []
```

**We use ONE array for the entire traversal.** Push when entering a node, pop when leaving — this is backtracking!

### Algorithm (Optimized — Backtracking)

```
function dfs(node, path, result):
    if node is null → return

    path.push(node.val)                     // add current node to path

    if node is a leaf:
        result.push(path.join("->"))        // convert array to string ONLY at leaf
    else:
        dfs(node.left, path, result)        // explore left
        dfs(node.right, path, result)       // explore right

    path.pop()                              // BACKTRACK: remove current node

function binaryTreePaths(root):
    result = []
    dfs(root, [], result)
    return result
```

### Code — Optimized (JavaScript)

```javascript
var binaryTreePaths = function(root) {
    const result = [];                          // stores all root-to-leaf path strings

    const dfs = (node, path) => {
        if (node === null) return;              // base case: null node, do nothing

        path.push(node.val);                    // add current node to the path array (O(1) operation)

        if (node.left === null && node.right === null) {
            result.push(path.join("->"));       // leaf: join array into string and save
        } else {
            dfs(node.left, path);               // explore left subtree
            dfs(node.right, path);              // explore right subtree
        }

        path.pop();                             // BACKTRACK: remove current node before returning to parent
    };

    dfs(root, []);                              // start DFS with empty path array
    return result;                              // return all collected paths
};
```

**Line-by-line explanation:**

| Line | What it does |
|------|-------------|
| `const result = []` | Array to collect all root-to-leaf path strings |
| `const dfs = (node, path) => { ... }` | DFS helper that uses a **mutable array** for the current path |
| `if (node === null) return` | Null node — nothing to do |
| `path.push(node.val)` | **Add** current node's value to path array. This is O(1) — no string copying! |
| `if (node.left === null && node.right === null)` | Check if current node is a leaf |
| `result.push(path.join("->"))` | Leaf found — join array elements with `->` to form path string. Join only happens at leaves! |
| `dfs(node.left, path)` | Recurse left — path array is shared (mutable), so left subtree uses the same array |
| `dfs(node.right, path)` | Recurse right — after left returns, `path.pop()` inside left's recursion has already cleaned up |
| `path.pop()` | **BACKTRACK** — remove this node's value so the parent can explore other branches with a clean path |
| `dfs(root, [])` | Start DFS with empty path array |

**Why this is the same logic as brute force:**

| Brute Force | Optimized |
|---|---|
| Build path at each node ✅ | Build path at each node (push) ✅ |
| Check if leaf ✅ | Check if leaf ✅ |
| Save path at leaf ✅ | Save path at leaf ✅ |
| Recurse left and right ✅ | Recurse left and right ✅ |
| Path carried as **string** (new copy each time) | Path carried as **array** (single array, push/pop) |
| No cleanup needed (immutable strings) | Must **pop** after recursion (backtracking) |

---

## Dry Run (Optimized): Example 1 — `root = [1,2,3,null,5]`

Expected answer: `["1->2->5", "1->3"]`

```
        1
       / \
      2   3
       \
        5
```

**Initial state:** `result = []`, `path = []`

> [!TIP]
> **How to read this dry run:** We use ONE shared `path` array throughout. Watch how `push` adds to it going down, and `pop` removes going back up (backtracking). Strings are only created at leaf nodes.

---

### 🟢 CALL 1: `dfs(1, path=[])`

- Node `1` is NOT null
- `path.push(1)` → `path = [1]`
- Node `1` has left (2) and right (3) → NOT a leaf
- Recurse: `dfs(2, path)` first

---

### 🟢 CALL 2: `dfs(2, path=[1])`

- Node `2` is NOT null
- `path.push(2)` → `path = [1, 2]`
- Node `2` has no left, has right (5) → NOT a leaf
- Recurse: `dfs(null, path)` then `dfs(5, path)`

---

### 🟢 CALL 3: `dfs(null, path=[1, 2])`

- Node is `null` → **return immediately**
- `path` unchanged: `[1, 2]`

---

### 🟢 CALL 4: `dfs(5, path=[1, 2])`

- Node `5` is NOT null
- `path.push(5)` → `path = [1, 2, 5]`
- Node `5` has no left and no right → **IT'S A LEAF!**
- `result.push(path.join("->"))` → `result.push("1->2->5")` → `result = ["1->2->5"]` ✅
- `path.pop()` → **BACKTRACK** → `path = [1, 2]`
- **return**

---

### ⬅️ Back to CALL 2: `dfs(2, path=[1, 2])`

- Left done, right done
- `path.pop()` → **BACKTRACK** → `path = [1]`
- **return**

---

### ⬅️ Back to CALL 1: `dfs(1, path=[1])`

- Left subtree done → now recurse right: `dfs(3, path=[1])`

---

### 🟢 CALL 5: `dfs(3, path=[1])`

- Node `3` is NOT null
- `path.push(3)` → `path = [1, 3]`
- Node `3` has no left and no right → **IT'S A LEAF!**
- `result.push(path.join("->"))` → `result.push("1->3")` → `result = ["1->2->5", "1->3"]` ✅
- `path.pop()` → **BACKTRACK** → `path = [1]`
- **return**

---

### ⬅️ Back to CALL 1: `dfs(1, path=[1])`

- Both children done
- `path.pop()` → **BACKTRACK** → `path = []`
- **return**

---

### All calls complete!

**Final result: `["1->2->5", "1->3"]`** ✅

### Summary of all calls (Example 1)

| Call | Node | path (after push) | Is Leaf? | Action | path (after pop) |
|------|------|-------------------|----------|--------|-----------------|
| 1 | 1 | `[1]` | No | Recurse | `[]` |
| 2 | 2 | `[1, 2]` | No | Recurse | `[1]` |
| 3 | null | — | — | Return | — |
| 4 | 5 | `[1, 2, 5]` | **Yes** | Join → `"1->2->5"` ✅ | `[1, 2]` |
| 5 | 3 | `[1, 3]` | **Yes** | Join → `"1->3"` ✅ | `[1]` |

**String creation: only 2 times (at leaves only!)** vs 4 times in brute force (at every node).

---

## Dry Run (Optimized): Example 2 — `root = [1]`

Expected answer: `["1"]`

```
    1
```

**Initial state:** `result = []`, `path = []`

---

### 🟢 CALL 1: `dfs(1, path=[])`

- Node `1` is NOT null
- `path.push(1)` → `path = [1]`
- Node `1` has no left and no right → **IT'S A LEAF!**
- `result.push(path.join("->"))` → `result.push("1")` → `result = ["1"]` ✅
- `path.pop()` → `path = []`
- **return**

---

**Final result: `["1"]`** ✅

---

## Time and Space Complexity (Optimized)

### Time Complexity: **O(n)**

**How did we arrive at this?**

- DFS visits each node **exactly once** → O(n)
- At each node: `push` is O(1), `pop` is O(1) → O(1) work per node
- `join` only happens at leaf nodes. Total join work = sum of path lengths at all leaves
- In the worst case (skewed tree), there's **1 leaf** with path length n → join is O(n)
- Total: O(n) traversal + O(n) join = **O(n)**

**Compare with brute force:**
- Brute force: string concat at **every** node → O(depth) per node → O(n²) total
- Optimized: push/pop at every node → O(1) per node. Join only at leaves → much less work!

### Space Complexity: **O(n)**

**How did we arrive at this?**

- The `path` array holds at most O(h) elements (h = tree height)
- Recursion stack depth = O(h)
- In a skewed tree: h = n → O(n)
- In a balanced tree: h = log n → O(log n)
- The `result` array stores all paths (output), which is not counted as auxiliary space
- **Auxiliary space: O(n)** (vs O(n²) in brute force!)

---

---

## Iterative Approach (Stack-Based DFS)

### Why Iterative?

The recursive solutions use the call stack implicitly. The iterative approach uses an **explicit stack** to simulate DFS. This can be useful when:
- You want to avoid stack overflow on very deep trees
- Interviewers ask for an iterative solution

### The Idea

Instead of recursion, we use a stack. Each stack entry stores **both** the node **and** the path string built so far. We pop from the stack, and if the node is a leaf, we save the path. Otherwise, we push its children with the extended path.

### Algorithm (Iterative)

```
function binaryTreePaths(root):
    if root is null → return []

    result = []
    stack = [(root, root.val as string)]       // stack of (node, path_so_far)

    while stack is not empty:
        (node, path) = stack.pop()

        if node is a leaf:
            result.push(path)                  // save completed path
        else:
            if node.right exists:
                stack.push((node.right, path + "->" + node.right.val))
            if node.left exists:
                stack.push((node.left, path + "->" + node.left.val))

    return result
```

### Code — Iterative (JavaScript)

```javascript
var binaryTreePaths = function(root) {
    if (root === null) return [];                               // edge case: empty tree

    const result = [];                                          // stores all path strings
    const stack = [[root, `${root.val}`]];                      // stack of [node, pathString]

    while (stack.length > 0) {
        const [node, path] = stack.pop();                       // pop the top entry

        // if this node is a leaf, save the path
        if (node.left === null && node.right === null) {
            result.push(path);                                  // path is complete
        } else {
            // push right child first so left is processed first (LIFO)
            if (node.right !== null) {
                stack.push([node.right, `${path}->${node.right.val}`]);
            }
            if (node.left !== null) {
                stack.push([node.left, `${path}->${node.left.val}`]);
            }
        }
    }

    return result;
};
```

**Line-by-line explanation:**

| Line | What it does |
|------|-------------|
| `if (root === null) return []` | Empty tree has no paths |
| `const stack = [[root, root.val]]` | Initialize stack with root node and its value as the starting path |
| `while (stack.length > 0)` | Keep processing until stack is empty |
| `const [node, path] = stack.pop()` | Pop a node and its accumulated path from the stack |
| `if (node.left === null && node.right === null)` | Check if it's a leaf |
| `result.push(path)` | Leaf → save the completed path string |
| `if (node.right !== null) stack.push(...)` | Push right child with extended path. **Right pushed first** so that left is popped first (stack is LIFO) |
| `if (node.left !== null) stack.push(...)` | Push left child with extended path |

---

## Dry Run (Iterative): Example 1 — `root = [1,2,3,null,5]`

Expected answer: `["1->2->5", "1->3"]`

```
        1
       / \
      2   3
       \
        5
```

**Initial state:** `result = []`, `stack = [[node1, "1"]]`

---

### Iteration 1

- **Pop:** `[node1, "1"]` → `node = 1`, `path = "1"`
- `stack = []`
- Node `1` has left (2) and right (3) → NOT a leaf
- Push right first: `stack.push([node3, "1->3"])` → `stack = [[node3, "1->3"]]`
- Push left: `stack.push([node2, "1->2"])` → `stack = [[node3, "1->3"], [node2, "1->2"]]`

---

### Iteration 2

- **Pop:** `[node2, "1->2"]` → `node = 2`, `path = "1->2"`
- `stack = [[node3, "1->3"]]`
- Node `2` has no left, has right (5) → NOT a leaf
- Push right: `stack.push([node5, "1->2->5"])` → `stack = [[node3, "1->3"], [node5, "1->2->5"]]`
- No left child to push

---

### Iteration 3

- **Pop:** `[node5, "1->2->5"]` → `node = 5`, `path = "1->2->5"`
- `stack = [[node3, "1->3"]]`
- Node `5` has no left and no right → **IT'S A LEAF!**
- `result.push("1->2->5")` → `result = ["1->2->5"]` ✅

---

### Iteration 4

- **Pop:** `[node3, "1->3"]` → `node = 3`, `path = "1->3"`
- `stack = []`
- Node `3` has no left and no right → **IT'S A LEAF!**
- `result.push("1->3")` → `result = ["1->2->5", "1->3"]` ✅

---

### Stack is empty → exit loop

**Final result: `["1->2->5", "1->3"]`** ✅

### Summary of all iterations (Example 1)

| Iteration | Popped Node | Path | Is Leaf? | Action | Stack after |
|-----------|-------------|------|----------|--------|-------------|
| 1 | 1 | `"1"` | No | Push 3, 2 | `[[3,"1->3"], [2,"1->2"]]` |
| 2 | 2 | `"1->2"` | No | Push 5 | `[[3,"1->3"], [5,"1->2->5"]]` |
| 3 | 5 | `"1->2->5"` | **Yes** | Push to result ✅ | `[[3,"1->3"]]` |
| 4 | 3 | `"1->3"` | **Yes** | Push to result ✅ | `[]` |

---

## Dry Run (Iterative): Example 2 — `root = [1]`

Expected answer: `["1"]`

```
    1
```

**Initial state:** `result = []`, `stack = [[node1, "1"]]`

---

### Iteration 1

- **Pop:** `[node1, "1"]` → `node = 1`, `path = "1"`
- `stack = []`
- Node `1` has no left and no right → **IT'S A LEAF!**
- `result.push("1")` → `result = ["1"]` ✅

---

### Stack is empty → exit loop

**Final result: `["1"]`** ✅

---

### Time and Space Complexity (Iterative)

**Time: O(n²)** — Same as brute force recursive. Each node creates a new path string via concatenation, copying O(depth) characters. Total = O(n²) worst case.

**Space: O(n²)** — Stack holds up to O(n) entries, each with a string of up to O(n) length. Total: O(n²).

> [!TIP]
> The iterative solution has the **same time and space complexity** as the brute force recursive solution (both use string concatenation). The main advantage is avoiding potential stack overflow from deep recursion.

---

---

## Complexity Comparison — All Approaches

| Approach | Time Complexity | Space Complexity | Key characteristic |
|---|---|---|---|
| **Brute Force (Recursive)** | O(n²) | O(n²) | String concat at every node; immutable copies |
| **Optimized (Recursive + Backtracking)** | O(n) | O(n) | Mutable array + backtracking; join only at leaves |
| **Iterative (Stack-Based DFS)** | O(n²) | O(n²) | Explicit stack with string concat; no recursion |

---

## Summary

| Concept | Explanation |
|---|---|
| **Problem** | Return all root-to-leaf paths as strings like `"1->2->5"` |
| **Key insight** | DFS from root, carrying the current path. Save path when a leaf is reached |
| **Brute Force** | Pass path as string → new string created at every node → O(n²) |
| **Optimized** | Use mutable array + backtracking → push/pop O(1) per node, join only at leaves → O(n) |
| **Iterative** | Explicit stack storing (node, pathString) pairs → avoids recursion, same complexity as brute force |
| **Core difference** | Brute force copies the entire path string at every node; optimized avoids copying with array push/pop |
