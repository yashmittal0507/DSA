### [Binary Tree Right Side View: LeetCode 199](https://leetcode.com/problems/binary-tree-right-side-view/description/)

---

## Understanding the Problem

Given the `root` of a binary tree, imagine you are standing on the **right side** of it. You can only see the **rightmost node at each level**. Return those node values ordered from **top to bottom**.

**What does "right side view" mean?**

Think of it like shining a light from the right side — at each level of the tree, only the **last (rightmost) node** is visible to you.

```
        1          ← You see: 1 (only node at this level)
       / \
      2   3        ← You see: 3 (rightmost at this level)
       \   \
        5   4      ← You see: 4 (rightmost at this level)
```

Right side view: `[1, 3, 4]`

> [!IMPORTANT]
> The rightmost visible node at a level is NOT necessarily the right child. If the right subtree is shorter than the left subtree, you might see a node from the left side at deeper levels.

### Key Constraints:
- Number of nodes: `[0, 100]`
- Node values: `-100 ≤ Node.val ≤ 100`

---

## LeetCode Examples Explained

### Example 1: `root = [1, 2, 3, null, 5, null, 4]` → Output: `[1, 3, 4]`

```
        1
       / \
      2   3
       \   \
        5   4
```

- Level 0: only node `1` → you see **1**
- Level 1: nodes `2` and `3` → rightmost is **3**
- Level 2: nodes `5` (right child of 2) and `4` (right child of 3) → rightmost is **4**

Result: `[1, 3, 4]`

---

### Example 2: `root = [1, null, 3]` → Output: `[1, 3]`

```
    1
     \
      3
```

- Level 0: node `1` → you see **1**
- Level 1: node `3` (no left sibling) → you see **3**

Result: `[1, 3]`

---

### Example 3: `root = []` → Output: `[]`

An empty tree has no levels and no visible nodes.

Result: `[]`

---

## Building Intuition Using an Example

Let's use Example 1 to think about the problem:

```
        1
       / \
      2   3
       \   \
        5   4
```

### Key Insight: Process level by level

The right side view means: **for each level (row) of the tree, pick the last node**.

This naturally maps to **BFS (Breadth-First Search)** — process the tree level by level, and whenever you finish a level, record the last node you saw.

```
Level 0: process [1]       → last node = 1 ✅ add to result
Level 1: process [2, 3]    → last node = 3 ✅ add to result
Level 2: process [5, 4]    → last node = 4 ✅ add to result
```

Result: `[1, 3, 4]` ✅

### Approach 2: DFS (right-first)

Here's a clever alternative: do a **DFS but always visit the right child first**.

The key observation: if we visit nodes in order `root → right → left` (DFS), then for each **depth level**, the **first node we visit** is the rightmost node at that depth.

```
Visit 1 (depth=0): result is empty at depth 0 → add 1  → result=[1]
Visit 3 (depth=1): result is empty at depth 1 → add 3  → result=[1,3]
Visit 4 (depth=2): result is empty at depth 2 → add 4  → result=[1,3,4]
Visit 2 (depth=1): depth 1 already has a value → skip
Visit 5 (depth=2): depth 2 already has a value → skip
```

Result: `[1, 3, 4]` ✅

We use the condition: `if (depth === result.length)` — this means we haven't recorded anything for this depth yet. Since we always visit right before left, the first time we reach any depth is via the rightmost path.

---

## How did we arrive at the Brute Force approach?

### Step 1: What do we need?

For each level of the tree, find the rightmost node. The most direct way to process levels is **BFS**.

### Step 2: BFS structure

```
queue = [root]
while queue is not empty:
    levelSize = queue.length     ← how many nodes are in this level
    for i from 0 to levelSize-1:
        node = dequeue
        if i === levelSize - 1:  ← last node of this level
            add to result
        enqueue node's children
```

### Why is this "brute force"?

BFS visits **every node** in the tree. It's the most straightforward translation of "look at each level and pick the last." It's intuitive but uses O(n) space for the queue.

---

## Brute Force Approach (BFS)

### Algorithm (Brute Force — BFS, Iterative)

```
function rightSideView(root):
    if root is null → return []

    result = []
    queue = [root]

    while queue is not empty:
        levelSize = queue.length

        for i from 0 to levelSize - 1:
            node = dequeue from front of queue

            if i === levelSize - 1:
                result.push(node.val)   ← last node of this level

            if node.left  → enqueue node.left
            if node.right → enqueue node.right

    return result
```

### Code — Brute Force (JavaScript)

```javascript
var rightSideView = function(root) {
    if (root === null) return [];

    let result = [];
    let queue = [root];

    while (queue.length > 0) {
        let levelSize = queue.length;

        for (let i = 0; i < levelSize; i++) {
            let node = queue.shift();

            if (i === levelSize - 1) {
                result.push(node.val);
            }

            if (node.left)  queue.push(node.left);
            if (node.right) queue.push(node.right);
        }
    }

    return result;
};
```

### Line-by-Line Code Explanation (Brute Force)

| Line | What it does |
|------|-------------|
| `if (root === null) return []` | Base case: empty tree has no visible nodes |
| `let result = []` | Array to store the right side view values |
| `let queue = [root]` | Start BFS with the root in the queue |
| `while (queue.length > 0)` | Keep processing until all levels are done |
| `let levelSize = queue.length` | Snapshot of how many nodes are in the **current level** — this is crucial because we'll be adding children during the loop |
| `for (let i = 0; i < levelSize; i++)` | Process exactly `levelSize` nodes — all nodes at this level |
| `let node = queue.shift()` | Dequeue the front node — `shift()` removes from the beginning (FIFO queue) |
| `if (i === levelSize - 1)` | Check if this is the **last** node in this level |
| `result.push(node.val)` | If it's the last node at this level, it's the rightmost visible node — add it |
| `if (node.left) queue.push(node.left)` | Add left child to queue for the next level |
| `if (node.right) queue.push(node.right)` | Add right child to queue for the next level |
| `return result` | Return the collected right-side visible nodes |

---

## Dry Run (Brute Force — BFS): Example 1 — `root = [1, 2, 3, null, 5, null, 4]`

Expected answer: **[1, 3, 4]**

```
        1
       / \
      2   3
       \   \
        5   4
```

**Initial state:** `queue = [1]`, `result = []`

---

### Level 0

`levelSize = 1`

**i = 0:** `node = 1`
- `i === levelSize - 1` (0 === 0)? **YES** → `result.push(1)` → `result = [1]`
- `node.left = 2` → push → `queue = [2]`
- `node.right = 3` → push → `queue = [2, 3]`

After Level 0: `queue = [2, 3]`, `result = [1]`

---

### Level 1

`levelSize = 2`

**i = 0:** `node = 2`
- `i === levelSize - 1` (0 === 1)? **NO**
- `node.left = null` → skip
- `node.right = 5` → push → `queue = [3, 5]`

**i = 1:** `node = 3`
- `i === levelSize - 1` (1 === 1)? **YES** → `result.push(3)` → `result = [1, 3]`
- `node.left = null` → skip
- `node.right = 4` → push → `queue = [5, 4]`

After Level 1: `queue = [5, 4]`, `result = [1, 3]`

---

### Level 2

`levelSize = 2`

**i = 0:** `node = 5`
- `i === levelSize - 1` (0 === 1)? **NO**
- `node.left = null` → skip
- `node.right = null` → skip
- `queue = [4]`

**i = 1:** `node = 4`
- `i === levelSize - 1` (1 === 1)? **YES** → `result.push(4)` → `result = [1, 3, 4]`
- `node.left = null` → skip
- `node.right = null` → skip
- `queue = []`

After Level 2: `queue = []`, loop ends.

---

**Final answer: `[1, 3, 4]`** ✅

### Summary of all levels (Example 1 — BFS)

| Level | Nodes processed | Last node (visible) | result after |
|-------|----------------|---------------------|-------------|
| 0 | [1] | 1 | [1] |
| 1 | [2, 3] | 3 | [1, 3] |
| 2 | [5, 4] | 4 | [1, 3, 4] |

---

## Dry Run (Brute Force — BFS): Example 2 — `root = [1, null, 3]`

Expected answer: **[1, 3]**

```
    1
     \
      3
```

**Initial state:** `queue = [1]`, `result = []`

### Level 0

`levelSize = 1`

**i = 0:** `node = 1`
- Last node of level → `result = [1]`
- `node.left = null` → skip
- `node.right = 3` → push → `queue = [3]`

### Level 1

`levelSize = 1`

**i = 0:** `node = 3`
- Last node of level → `result = [1, 3]`
- No children → `queue = []`

**Final answer: `[1, 3]`** ✅

---

## Dry Run (Brute Force — BFS): Example 3 — `root = []`

Expected answer: **[]**

- `root === null` → return `[]` immediately

**Final answer: `[]`** ✅

---

## Dry Run (Brute Force — BFS): Example 4 — `root = [1, 2, 3, 4, null, null, null, 5]`

Expected answer: **[1, 3, 4, 5]**

> [!NOTE]
> This is an important example — the right subtree is shorter than the left subtree. At deeper levels, the visible nodes from the right side actually come from the **left subtree**.

```
         1
        / \
       2   3
      /
     4
    /
   5
```

**Initial state:** `queue = [1]`, `result = []`

---

### Level 0

`levelSize = 1`

**i = 0:** `node = 1`
- `i === levelSize - 1` (0 === 0)? **YES** → `result.push(1)` → `result = [1]`
- `node.left = 2` → push → `queue = [2]`
- `node.right = 3` → push → `queue = [2, 3]`

After Level 0: `queue = [2, 3]`, `result = [1]`

---

### Level 1

`levelSize = 2`

**i = 0:** `node = 2`
- `i === levelSize - 1` (0 === 1)? **NO**
- `node.left = 4` → push → `queue = [3, 4]`
- `node.right = null` → skip

**i = 1:** `node = 3`
- `i === levelSize - 1` (1 === 1)? **YES** → `result.push(3)` → `result = [1, 3]`
- `node.left = null` → skip
- `node.right = null` → skip

After Level 1: `queue = [4]`, `result = [1, 3]`

---

### Level 2

`levelSize = 1`

**i = 0:** `node = 4`
- `i === levelSize - 1` (0 === 0)? **YES** → `result.push(4)` → `result = [1, 3, 4]`
- `node.left = 5` → push → `queue = [5]`
- `node.right = null` → skip

After Level 2: `queue = [5]`, `result = [1, 3, 4]`

---

### Level 3

`levelSize = 1`

**i = 0:** `node = 5`
- `i === levelSize - 1` (0 === 0)? **YES** → `result.push(5)` → `result = [1, 3, 4, 5]`
- `node.left = null` → skip
- `node.right = null` → skip

After Level 3: `queue = []`, loop ends.

---

**Final answer: `[1, 3, 4, 5]`** ✅

> [!IMPORTANT]
> Notice how nodes **4** and **5** are both from the **left subtree**, yet they are visible from the right side because the right subtree (node 3) has no children at those deeper levels. This is exactly the case the problem warns about — the rightmost visible node is NOT always a right child.

### Summary of all levels (Example 4 — BFS)

| Level | Nodes processed | Last node (visible) | result after |
|-------|----------------|---------------------|-------------|
| 0 | [1] | 1 | [1] |
| 1 | [2, 3] | 3 | [1, 3] |
| 2 | [4] | 4 | [1, 3, 4] |
| 3 | [5] | 5 | [1, 3, 4, 5] |

---

## Time and Space Complexity (Brute Force — BFS)

### Time Complexity: O(n)

**Why O(n)?**
- We visit **every node** exactly once — each node is enqueued and dequeued exactly once
- At each node, we do O(1) work (comparison + array push/shift)
- Total: n nodes × O(1) = **O(n)**

### Space Complexity: O(n)

**Why O(n)?**
- The **queue** can hold at most one full level of nodes at a time
- In a balanced binary tree, the last level can have up to `n/2` nodes
- So the queue holds at most `n/2` nodes → **O(n)**
- The result array holds at most O(h) values where h = height, which is O(log n) for balanced trees

**Worst case:** a tree that is essentially a linked list (skewed) — queue holds at most 1 node at a time → O(1) queue space, but the recursive depth would be O(n).

---

---

## Optimized Approach: DFS (Right-First)

### Why can BFS be improved?

The BFS approach uses a **queue** that can hold O(n) nodes. For a wide tree, the queue can be very large. In contrast, a DFS approach only needs a **call stack** proportional to the height of the tree, which is O(h).

But beyond space, there's a clever way to think about this problem using DFS.

---

### Building Intuition — Step by Step

#### Step 1: What are we actually looking for?

At each depth level of the tree, we need the **rightmost node**. BFS does this by processing each level left-to-right and picking the last one. But what if instead of processing entire levels, we could just **land on the rightmost node first** at every depth?

#### Step 2: Imagine walking through the tree

Think of DFS like physically walking through a tree. At each node, you choose which child to visit first. In a normal DFS, you'd go left first. But what if you **always go right first?**

```
        1
       / \
      2   3
       \   \
        5   4
```

Your walking order would be:

```
1 → go right → 3 → go right → 4 → (dead end, backtrack)
                                    → (backtrack to 3, no left child, backtrack to 1)
    → go left  → 2 → go right → 5 → (dead end, backtrack)
                                      → (backtrack to 2, no left child, done)
```

So the **visit order** is: **1 → 3 → 4 → 2 → 5**

#### Step 3: Notice the pattern

Look at which node you visit **first** at each depth:

| Depth | All nodes at this depth | Which one did you visit FIRST? | Is it the rightmost? |
|-------|------------------------|-------------------------------|---------------------|
| 0 | 1 | **1** | ✅ YES |
| 1 | 2, 3 | **3** (visited before 2) | ✅ YES |
| 2 | 5, 4 | **4** (visited before 5) | ✅ YES |

**Because you always go right first, the first time you reach any depth, you're guaranteed to be at the rightmost node of that depth!**

> [!IMPORTANT]
> This is the core insight: **Right-first DFS + "first arrival at each depth" = rightmost node at each depth.**

#### Step 4: So how do we know if it's our "first arrival" at a depth?

We need a way to check: *"Have I already recorded a node for this depth?"*

One option: use a `Map` or `Set` to track visited depths. But there's a simpler trick.

We use a `result` array where:
- `result[0]` = rightmost node at depth 0
- `result[1]` = rightmost node at depth 1
- `result[2]` = rightmost node at depth 2
- ... and so on

Since we always discover depths **in order** (you can't reach depth 2 without passing through depth 0 and 1 first), `result` fills up sequentially: first index 0, then 1, then 2...

This means **`result.length` always equals the next depth we haven't recorded yet.**

| result state | result.length | Meaning |
|-------------|--------------|---------|
| `[]` | 0 | Depth 0 not yet recorded |
| `[1]` | 1 | Depth 0 done. Depth 1 not yet recorded |
| `[1, 3]` | 2 | Depths 0-1 done. Depth 2 not yet recorded |
| `[1, 3, 4]` | 3 | Depths 0-2 done. All depths recorded |

So the check becomes:

> **`depth === result.length`** → *"Am I the first node to arrive at this depth?"*
> - **YES** → this depth is new → I'm the rightmost → **add me**
> - **NO** → this depth was already claimed by a node to my right → **skip me**

#### Step 5: Tracing it all together

```
Visit 1, depth=0:  depth(0) === result.length(0)?  YES → add 1 → result = [1]
Visit 3, depth=1:  depth(1) === result.length(1)?  YES → add 3 → result = [1, 3]
Visit 4, depth=2:  depth(2) === result.length(2)?  YES → add 4 → result = [1, 3, 4]
Visit 2, depth=1:  depth(1) === result.length(3)?  NO  → skip (3 already claimed depth 1)
Visit 5, depth=2:  depth(2) === result.length(3)?  NO  → skip (4 already claimed depth 2)
```

Result: `[1, 3, 4]` ✅

> [!NOTE]
> **Why not just use a `Map` or `Set` to track visited depths?** You could! Using `if (!map.has(depth))` would work perfectly fine. But `depth === result.length` is a clever shortcut — since depths are always filled in order (0, then 1, then 2...), `result.length` naturally acts as a counter of "how many depths are done." No extra data structure needed.

#### Step 6: But wait — why do we visit the left subtree at all?

You might think: *"If we only need rightmost nodes, why not just go right and ignore the left subtree entirely?"*

Because **"right side view" ≠ "only right children."** The rightmost visible node at a depth can come from the **left subtree** if the right subtree doesn't extend that deep.

Consider this tree: `[1, 2, 3, 4, null, null, null, 5]`

```
         1
        / \
       2   3        ← right subtree ENDS here (node 3 has no children)
      /
     4              ← from the LEFT subtree, but it's the ONLY node at depth 2
    /
   5                ← also from the LEFT subtree, ONLY node at depth 3
```

Right side view: **[1, 3, 4, 5]**

If we **only went right** and skipped the left subtree:

```
1 → 3 → (no children) → done.    Result = [1, 3]   ❌ WRONG — missed 4 and 5!
```

Think of it like looking at a building from the right side:

```
Floor 0:  [  1  ]           ← you see 1
Floor 1:  [ 2 ][ 3 ]        ← you see 3 (rightmost)
Floor 2:  [ 4 ]              ← you see 4 (ONLY room on this floor — happens to be on the left)
Floor 3:  [ 5 ]              ← you see 5 (ONLY room on this floor — also on the left)
```

Standing on the right side, you see whatever is **rightmost on each floor** — even if it's from the left side of the building. You can't skip floors just because the right wing ran out of rooms!

> [!IMPORTANT]
> We go right **first** so the rightmost node is always discovered first at each depth. But we **still must go left** because the left subtree might extend deeper than the right subtree, and those deeper nodes are the only (and therefore rightmost) nodes at their levels.

This is also exactly what makes the `depth === result.length` trick so powerful — when the DFS backtracks from the right subtree (which ended at depth 1) and enters the left subtree, it discovers depths 2 and 3 for the **first time**. Since they're new depths, they pass the check and get added:

```
Visit 1, depth=0:  depth(0) === result.length(0)?  YES → add 1 → result = [1]
Visit 3, depth=1:  depth(1) === result.length(1)?  YES → add 3 → result = [1, 3]
  (right subtree of 3 is empty — backtrack)
  (left subtree of 3 is empty — backtrack to 1)
Visit 2, depth=1:  depth(1) === result.length(2)?  NO  → skip
Visit 4, depth=2:  depth(2) === result.length(2)?  YES → add 4 → result = [1, 3, 4]  ← from LEFT subtree!
Visit 5, depth=3:  depth(3) === result.length(3)?  YES → add 5 → result = [1, 3, 4, 5]  ← from LEFT subtree!
```

Result: `[1, 3, 4, 5]` ✅

---

### Summary of the Optimized Idea (One-liner)

> **Go right first → first arrival at each depth is always the rightmost node → `depth === result.length` checks if you're the first arrival.**

---

### Algorithm (Optimized — Recursive DFS, right-first)

```
function rightSideView(root):
    result = []

    function dfs(node, depth):
        if node is null → return

        if depth === result.length:
            result.push(node.val)  ← first time at this depth = rightmost node

        dfs(node.right, depth + 1)   ← visit right child FIRST
        dfs(node.left,  depth + 1)   ← then visit left child

    dfs(root, 0)
    return result
```

### Code — Optimized (JavaScript, Recursive DFS)

```javascript
var rightSideView = function(root) {
    let result = [];

    function dfs(node, depth) {
        if (node === null) return;

        if (depth === result.length) {
            result.push(node.val);
        }

        dfs(node.right, depth + 1);
        dfs(node.left,  depth + 1);
    }

    dfs(root, 0);
    return result;
};
```

### Line-by-Line Code Explanation (Optimized Recursive DFS)

| Line | What it does |
|------|-------------|
| `let result = []` | Stores the right side view values. Index `i` will hold the rightmost node at depth `i` |
| `function dfs(node, depth)` | Inner recursive function — takes the current node and its depth in the tree |
| `if (node === null) return` | Base case: hit a dead end, nothing to process |
| `if (depth === result.length)` | **The key check:** Is this depth new? If `result.length` equals `depth`, no node has claimed this depth yet. Since we go right-first, the first arrival is always the rightmost node |
| `result.push(node.val)` | This is the rightmost-visible node at this depth — record it |
| `dfs(node.right, depth + 1)` | **Visit right child FIRST** — this is what guarantees the rightmost node is always discovered first at each depth |
| `dfs(node.left, depth + 1)` | Visit left child SECOND — by the time we get here, any depth the right subtree already covered will be skipped |
| `dfs(root, 0)` | Kick off the DFS from the root at depth 0 |
| `return result` | Return the collected right-side visible nodes |

---

### Code — Optimized (JavaScript, Iterative DFS with Stack)

```javascript
var rightSideView = function(root) {
    if (root === null) return [];

    let result = [];
    let stack = [[root, 0]];

    while (stack.length > 0) {
        let [node, depth] = stack.pop();

        if (depth === result.length) {
            result.push(node.val);
        }

        if (node.left)  stack.push([node.left,  depth + 1]);
        if (node.right) stack.push([node.right, depth + 1]);
    }

    return result;
};
```

### Line-by-Line Code Explanation (Iterative DFS with Stack)

| Line | What it does |
|------|-------------|
| `if (root === null) return []` | Early return for empty tree |
| `let result = []` | Stores the right side view values |
| `let stack = [[root, 0]]` | Stack stores `[node, depth]` pairs. Initialize with root at depth 0 |
| `while (stack.length > 0)` | Process until all nodes are visited |
| `let [node, depth] = stack.pop()` | Pop and destructure — gets the current node and its depth |
| `if (depth === result.length)` | First time at this depth (since we push right last = pop right first) |
| `result.push(node.val)` | Record this rightmost node |
| `if (node.left) stack.push([node.left, depth + 1])` | Push left child first so it is POPPED LAST (right child should be popped first) |
| `if (node.right) stack.push([node.right, depth + 1])` | Push right child LAST so it is POPPED FIRST — ensuring right is visited before left |
| `return result` | Return the right side view |

> [!NOTE]
> In a stack (LIFO), the **last pushed item is the first to be popped**. So we push `left` first and `right` second — right gets popped first. This mirrors the recursive version where we call `dfs(right)` before `dfs(left)`.

---

## Dry Run (Optimized — Recursive DFS): Example 1 — `root = [1, 2, 3, null, 5, null, 4]`

Expected answer: **[1, 3, 4]**

```
        1
       / \
      2   3
       \   \
        5   4
```

`result = []`

---

### 🟢 CALL: `dfs(1, depth=0)`

- `node = 1`, not null
- `depth(0) === result.length(0)`? **YES** → `result.push(1)` → `result = [1]`
- Call `dfs(node.right=3, depth=1)` first

---

### 🟢 CALL: `dfs(3, depth=1)`

- `node = 3`, not null
- `depth(1) === result.length(1)`? **YES** → `result.push(3)` → `result = [1, 3]`
- Call `dfs(node.right=4, depth=2)` first

---

### 🟢 CALL: `dfs(4, depth=2)`

- `node = 4`, not null
- `depth(2) === result.length(2)`? **YES** → `result.push(4)` → `result = [1, 3, 4]`
- Call `dfs(node.right=null, depth=3)` → returns immediately
- Call `dfs(node.left=null, depth=3)` → returns immediately

---

### ⬅️ Back to `dfs(3, depth=1)`

- Call `dfs(node.left=null, depth=2)` → returns immediately (no left child on node 3)

---

### ⬅️ Back to `dfs(1, depth=0)`

- Call `dfs(node.left=2, depth=1)` next

---

### 🟢 CALL: `dfs(2, depth=1)`

- `node = 2`, not null
- `depth(1) === result.length(3)`? **NO** (1 ≠ 3) → **skip** — depth 1 was already recorded with node 3
- Call `dfs(node.right=5, depth=2)` first

---

### 🟢 CALL: `dfs(5, depth=2)`

- `node = 5`, not null
- `depth(2) === result.length(3)`? **NO** (2 ≠ 3) → **skip** — depth 2 was already recorded with node 4
- Call `dfs(node.right=null, depth=3)` → returns immediately
- Call `dfs(node.left=null, depth=3)` → returns immediately

---

### ⬅️ Back to `dfs(2, depth=1)`

- Call `dfs(node.left=null, depth=2)` → returns immediately (no left child on node 2)

---

**Final answer: `[1, 3, 4]`** ✅

### Summary of all calls (Example 1 — Recursive DFS)

| Call | Node | Depth | result.length | depth === result.length? | Action |
|------|------|-------|--------------|--------------------------|--------|
| `dfs(1, 0)` | 1 | 0 | 0 | ✅ YES | push 1 → `[1]` |
| `dfs(3, 1)` | 3 | 1 | 1 | ✅ YES | push 3 → `[1,3]` |
| `dfs(4, 2)` | 4 | 2 | 2 | ✅ YES | push 4 → `[1,3,4]` |
| `dfs(2, 1)` | 2 | 1 | 3 | ❌ NO | skip (depth 1 already done) |
| `dfs(5, 2)` | 5 | 2 | 3 | ❌ NO | skip (depth 2 already done) |

All null calls return immediately and are not shown.

---

## Dry Run (Optimized — Recursive DFS): Example 2 — `root = [1, null, 3]`

Expected answer: **[1, 3]**

```
    1
     \
      3
```

`result = []`

### 🟢 CALL: `dfs(1, depth=0)`

- `depth(0) === result.length(0)`? **YES** → `result = [1]`
- Call `dfs(node.right=3, depth=1)` first

### 🟢 CALL: `dfs(3, depth=1)`

- `depth(1) === result.length(1)`? **YES** → `result = [1, 3]`
- `node.right = null` → returns immediately
- `node.left = null` → returns immediately

### ⬅️ Back to `dfs(1, depth=0)`

- `node.left = null` → returns immediately

**Final answer: `[1, 3]`** ✅

---

## Dry Run (Optimized — Recursive DFS): Example 3 — `root = []`

Expected answer: **[]**

- `dfs(null, 0)` → `node === null` → returns immediately

**Final answer: `[]`** ✅

---

## Dry Run (Optimized — Recursive DFS): Example 4 — `root = [1, 2, 3, 4, null, null, null, 5]`

Expected answer: **[1, 3, 4, 5]**

> [!NOTE]
> This is the critical example — the left subtree is deeper than the right. Nodes `4` and `5` are from the left subtree but are visible from the right side because the right subtree ends at depth 1.

```
         1
        / \
       2   3
      /
     4
    /
   5
```

`result = []`

---

### 🟢 CALL: `dfs(1, depth=0)`

- `node = 1`, not null
- `depth(0) === result.length(0)`? **YES** → `result.push(1)` → `result = [1]`
- Call `dfs(node.right=3, depth=1)` first

---

### 🟢 CALL: `dfs(3, depth=1)`

- `node = 3`, not null
- `depth(1) === result.length(1)`? **YES** → `result.push(3)` → `result = [1, 3]`
- Call `dfs(node.right=null, depth=2)` → returns immediately
- Call `dfs(node.left=null, depth=2)` → returns immediately

**Node 3 has no children — right subtree is fully explored!**

---

### ⬅️ Back to `dfs(1, depth=0)`

- Right subtree done. Now call `dfs(node.left=2, depth=1)`

---

### 🟢 CALL: `dfs(2, depth=1)`

- `node = 2`, not null
- `depth(1) === result.length(2)`? **NO** (1 ≠ 2) → **skip** — depth 1 was already claimed by node 3
- Call `dfs(node.right=null, depth=2)` → returns immediately
- Call `dfs(node.left=4, depth=2)` next

---

### 🟢 CALL: `dfs(4, depth=2)` ← **This is from the LEFT subtree!**

- `node = 4`, not null
- `depth(2) === result.length(2)`? **YES** → `result.push(4)` → `result = [1, 3, 4]`
- ⭐ **Depth 2 is NEW** — the right subtree never reached this deep, so node 4 (from the left subtree) is the first and only node at depth 2
- Call `dfs(node.right=null, depth=3)` → returns immediately
- Call `dfs(node.left=5, depth=3)` next

---

### 🟢 CALL: `dfs(5, depth=3)` ← **Also from the LEFT subtree!**

- `node = 5`, not null
- `depth(3) === result.length(3)`? **YES** → `result.push(5)` → `result = [1, 3, 4, 5]`
- ⭐ **Depth 3 is NEW** — again, only the left subtree reaches this deep
- Call `dfs(node.right=null, depth=4)` → returns immediately
- Call `dfs(node.left=null, depth=4)` → returns immediately

---

### ⬅️ Backtrack all the way up — all nodes visited.

---

**Final answer: `[1, 3, 4, 5]`** ✅

### Summary of all calls (Example 4 — Recursive DFS)

| Call | Node | Depth | result.length | depth === result.length? | Action | Which subtree? |
|------|------|-------|--------------|--------------------------|--------|----------------|
| `dfs(1, 0)` | 1 | 0 | 0 | ✅ YES | push 1 → `[1]` | root |
| `dfs(3, 1)` | 3 | 1 | 1 | ✅ YES | push 3 → `[1,3]` | **right** |
| `dfs(2, 1)` | 2 | 1 | 2 | ❌ NO | skip (depth 1 done) | left |
| `dfs(4, 2)` | 4 | 2 | 2 | ✅ YES | push 4 → `[1,3,4]` | **left** ⭐ |
| `dfs(5, 3)` | 5 | 3 | 3 | ✅ YES | push 5 → `[1,3,4,5]` | **left** ⭐ |

> [!IMPORTANT]
> Notice the ⭐ rows — nodes 4 and 5 are added from the **left subtree**. This proves why we can't skip the left subtree. If we had only gone right, we'd have gotten `[1, 3]` and missed two entire levels.

All null calls return immediately and are not shown.

---

## Time and Space Complexity (Optimized — DFS)

### Time Complexity: O(n)

**Why O(n)?**
- We visit **every node** exactly once in the DFS traversal
- At each node, we do O(1) work (depth comparison + optional array push)
- Total: n nodes × O(1) = **O(n)**

Both BFS and DFS are O(n) in time — we can't do better because in the worst case, the rightmost visible node could be on the far left (e.g., a very deep left subtree), requiring us to explore the entire tree.

### Space Complexity: O(h)

**Why O(h)?**
- **Recursive call stack:** The maximum depth of the recursion equals the **height** of the tree `h`
- For a balanced tree: h = log n → **O(log n)**
- For a skewed tree (worst case): h = n → **O(n)**
- **No extra data structures** — just the result array which holds at most `h` values

**This is better than BFS's O(n)** for balanced trees because the call stack only holds `h` frames vs the BFS queue holding up to `n/2` nodes.

---

## Complexity Comparison — All Approaches

| Approach | Time Complexity | Space Complexity | Notes |
|---|---|---|---|
| Brute Force (BFS level-by-level) | O(n) | O(n) | Queue can hold n/2 nodes at a time |
| **Optimized (DFS, right-first)** | **O(n)** | **O(h)** | Call stack is only h frames deep |

> Where `n` = total nodes, `h` = height of tree (O(log n) balanced, O(n) skewed)

### But wait — DFS also visits all n nodes. Why is its space O(h) and not O(n)?

This is a common confusion. The key is: **space complexity measures how much memory is in use at any ONE moment, not the total number of nodes visited.**

- **Time** = total nodes visited = O(n) ← yes, we visit all n nodes
- **Space** = maximum memory in use at any single instant = O(h) ← we only *hold* one root-to-leaf path at a time

In recursive DFS, each call adds a frame to the **call stack**, and when it returns, that frame is **removed (popped)**. The stack only ever holds the nodes along the **current path from root to wherever you are right now** — not every node you've ever visited.

#### Call stack trace — `[1, 2, 3, 4, null, null, null, 5]`

```
         1
        / \
       2   3
      /
     4
    /
   5
```

Watch the stack **grow and shrink** as DFS runs:

```
call dfs(1)             Stack: [1]                 ← 1 frame
  call dfs(3)           Stack: [1, 3]              ← 2 frames
    call dfs(null)      Stack: [1, 3, ·]           ← 3 frames
    return              Stack: [1, 3]              ← back to 2 ✂️ popped!
    call dfs(null)      Stack: [1, 3, ·]           ← 3 frames
    return              Stack: [1, 3]              ← back to 2 ✂️
  return from dfs(3)    Stack: [1]                 ← back to 1 ✂️

  call dfs(2)           Stack: [1, 2]              ← 2 frames
    call dfs(null)      Stack: [1, 2, ·]           ← 3 frames
    return              Stack: [1, 2]              ← back to 2 ✂️
    call dfs(4)         Stack: [1, 2, 4]           ← 3 frames
      call dfs(null)    Stack: [1, 2, 4, ·]        ← 4 frames
      return            Stack: [1, 2, 4]           ← back to 3 ✂️
      call dfs(5)       Stack: [1, 2, 4, 5]        ← 4 frames ⭐ MAXIMUM!
        call dfs(null)  Stack: [1, 2, 4, 5, ·]     ← 5 frames
        return          Stack: [1, 2, 4, 5]        ← ✂️
        call dfs(null)  Stack: [1, 2, 4, 5, ·]     ← 5 frames
        return          Stack: [1, 2, 4, 5]        ← ✂️
      return dfs(5)     Stack: [1, 2, 4]           ← ✂️
    return dfs(4)       Stack: [1, 2]              ← ✂️
  return dfs(2)         Stack: [1]                 ← ✂️
return dfs(1)           Stack: []                  ← done
```

The **maximum stack depth was 4** (at `[1, 2, 4, 5]`). That's the **height** of the tree. Even though we visited all 5 nodes, we never held more than 4 frames at once.

> [!NOTE]
> When `dfs(3)` finishes and returns, its stack frame is **gone**. By the time we enter `dfs(2)`, node 3 is no longer in memory. The stack constantly recycles space as it backtracks.

#### Compare with BFS

In BFS, the **queue** holds all nodes at the **current level simultaneously**. Nothing gets removed until the whole level is processed:

```
Level 0: queue = [1]           ← 1 node in memory
Level 1: queue = [2, 3]        ← 2 nodes in memory at once
Level 2: queue = [4]           ← 1 node in memory
Level 3: queue = [5]           ← 1 node in memory
```

This tree is narrow, so BFS is fine here. But for a **wide balanced tree** with 1,000 nodes, the last level could have ~500 nodes sitting in the queue **all at the same time** → O(n).

Meanwhile DFS's call stack would only be ~10 frames deep (log₂1000 ≈ 10).

#### The Analogy

Think of it like exploring a maze:

- **DFS** = You walk in with a **rope** tied to the entrance. You go deep, and when you hit a dead end, you **retrace your steps** (pull back the rope). The longest your rope ever gets = the **deepest path** = height `h`. You don't leave rope behind in every room you've ever visited.

- **BFS** = You hire **scouts** to explore an entire floor at once. The number of scouts you need = **all rooms on the widest floor** = up to `n/2`.

#### One-liner

> **We visit all n nodes (time = O(n)), but we only *hold* one root-to-leaf path in memory at a time (space = O(h)).**

**When does it not matter?**
- For a skewed tree (like a linked list), both BFS and DFS use O(n) space

---

## Summary: The Core Idea

| Concept | Explanation |
|---|---|
| **Problem** | Return the rightmost visible node at each level of a binary tree |
| **BFS insight** | Process level-by-level; the last node of each level is what's visible from the right |
| **DFS insight** | Visit right child before left; the first time you reach any depth is always via the rightmost path |
| **Brute force** | BFS with queue — O(n) time, O(n) space |
| **Optimized** | DFS right-first — O(n) time, O(h) space |
| **Key trick** | `depth === result.length` tells us if we're at a new (unrecorded) depth level |
| **Key difference** | BFS uses more memory (queue holds entire level); DFS only needs the call stack (height deep) |
