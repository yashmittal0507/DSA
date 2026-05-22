### [Maximum Depth of Binary Tree: Leetcode 104](https://leetcode.com/problems/maximum-depth-of-binary-tree/description/)

---

## Understanding the Problem

We are given the `root` of a binary tree. We need to find the **maximum depth** of the tree.

**What is "maximum depth"?**
- Depth = the **number of nodes** along the longest path from the **root** down to the **farthest leaf**.
- So if the tree has only the root, depth = 1 (one node).
- If the root has one child, depth = 2 (two nodes on the path).
- And so on…

> [!IMPORTANT]
> LeetCode 104 counts depth in **NODES**, not in edges. A single-node tree has depth `1`, not `0`. (Some textbooks count edges — read carefully.)

---

### LeetCode Examples

**Example 1:** `root = [3, 9, 20, null, null, 15, 7]`

```
            3                  ← Level 1 (depth 1)
           / \
          9  20                ← Level 2 (depth 2)
             / \
           15   7              ← Level 3 (depth 3)  ← deepest leaves
```

- The longest path is `3 → 20 → 15` (or `3 → 20 → 7`), which has **3 nodes**.
- **Expected output: 3** ✅

**Example 2:** `root = [1, null, 2]`

```
            1                  ← Level 1 (depth 1)
             \
              2                ← Level 2 (depth 2)
```

- Only one path: `1 → 2`, which has **2 nodes**.
- **Expected output: 2** ✅

---

### Why is this problem confusing at first?

Many beginners think:
- *"I have to visit every node and somehow keep track of how deep I am."*

That's correct, but the real question is:

> **"How do I bring information from the deep leaves all the way back up to the root?"**

This is exactly the kind of question recursion is built for. Read the next section to see how the problem **breaks itself down naturally**.

---

## How did we arrive at the Brute Force approach?

### Step 1: The Key Recursive Insight

Let's ask a simple question:

> If I'm standing at any node `X`, what is the **maximum depth** of the subtree rooted at `X`?

Two cases:
1. **`X` is `null`** → there's nothing here, depth = `0`.
2. **`X` is a real node** → it contributes `1` to the depth (itself), **plus** whichever of its two subtrees is deeper.

This gives us the formula:

```
maxDepth(X) = 1 + max( maxDepth(X.left), maxDepth(X.right) )
```

> Read it like this: *"The depth of the tree rooted at me is 1 (for me) plus the depth of my deeper child."*

### Step 2: Why this works (the "trust the recursion" idea)

When you write the function `maxDepth(X)`:

- You **don't manually go deep** into the tree.
- You just ask: *"Hey left child, what's your max depth?"* and *"Hey right child, what's your max depth?"*.
- You trust that the recursion will correctly answer those two smaller questions.
- Then you combine: take the max of the two answers and add `1` for yourself.

This is the **"return value travels upward"** pattern. Information flows from leaves → up to root. By the time the root computes its answer, every node below has already done its work.

### Step 3: Why is this called "brute force"?

Honestly, for this problem, the recursive solution **IS** the optimal solution. There is no exponential blow-up like in DP problems — every node is visited exactly once.

So for this problem we have:
- **Recursive DFS** — clean, intuitive (this is what we'll write first)
- **Iterative BFS** — same time complexity, uses a queue instead of recursion (avoids stack overflow on deep trees)
- **Iterative DFS** — same time complexity, uses an explicit stack

Let's start with the recursion.

---

## Algorithm (Recursive DFS — Post-order)

```
function maxDepth(node):

    BASE CASE:
    1. if node is null  →  return 0   (empty subtree has 0 depth)

    RECURSIVE CASE:
    2. leftDepth  = maxDepth(node.left)    // ask left child for its depth
    3. rightDepth = maxDepth(node.right)   // ask right child for its depth
    4. return 1 + max(leftDepth, rightDepth)   // 1 for myself + deeper child
```

**Why is this called "post-order"?**
- We first compute info for **left**, then for **right**, **then** combine at the current node.
- That is the post-order pattern: `Left → Right → Root`.

---

### Code — Recursive DFS (Python)

```python
class Solution:
    def maxDepth(self, root):
        if root is None:           # base case: empty node
            return 0
        left  = self.maxDepth(root.left)    # depth of left subtree
        right = self.maxDepth(root.right)   # depth of right subtree
        return 1 + max(left, right)         # 1 (myself) + deeper side
```

### Code — Recursive DFS (JavaScript)

```javascript
var maxDepth = function (root) {
    if (root === null) return 0;                // base case
    const left  = maxDepth(root.left);           // depth of left subtree
    const right = maxDepth(root.right);          // depth of right subtree
    return 1 + Math.max(left, right);            // 1 + deeper side
};
```

---

## Dry Run (Recursive DFS): Example 1 — `root = [3, 9, 20, null, null, 15, 7]`

Expected answer: **3**

The tree:

```
            3
           / \
          9  20
             / \
           15   7
```

> [!TIP]
> **How to read this dry run:** Recursion goes "down then up". I'll mark each call with 🟢 going down (call made) and ⬅️ coming up (call returns). Watch how the leaves return first, and how their values bubble up to the root.

---

### 🟢 CALL 1: `maxDepth(node = 3)`

- `node = 3`, not null → go to recursive case.
- First, ask left child `9` for its depth.

---

#### 🟢 CALL 2: `maxDepth(node = 9)`

- `node = 9`, not null → go to recursive case.
- First, ask left child of `9` (which is `null`).

---

##### 🟢 CALL 3: `maxDepth(node = null)`  ← left child of 9

- `node === null` → **base case** → return **0**.

---

#### ⬅️ Back in CALL 2 (`node = 9`)

- `leftDepth = 0`
- Now ask right child of `9` (which is also `null`).

---

##### 🟢 CALL 4: `maxDepth(node = null)`  ← right child of 9

- `node === null` → **base case** → return **0**.

---

#### ⬅️ Back in CALL 2 (`node = 9`)

- `rightDepth = 0`
- Compute: `1 + max(0, 0) = 1`
- Return **1**.

> 💡 Node `9` is a leaf, so its subtree depth is just `1` (itself).

---

### ⬅️ Back in CALL 1 (`node = 3`)

- `leftDepth = 1` (we got this from the `9` subtree)
- Now ask right child `20` for its depth.

---

#### 🟢 CALL 5: `maxDepth(node = 20)`

- `node = 20`, not null → go to recursive case.
- First, ask left child of `20` (which is `15`).

---

##### 🟢 CALL 6: `maxDepth(node = 15)`

- `node = 15`, not null → go to recursive case.
- First, ask left child of `15` (which is `null`).

---

###### 🟢 CALL 7: `maxDepth(node = null)`  ← left child of 15
- Base case → return **0**.

###### 🟢 CALL 8: `maxDepth(node = null)`  ← right child of 15
- Base case → return **0**.

---

##### ⬅️ Back in CALL 6 (`node = 15`)

- `leftDepth = 0`, `rightDepth = 0`
- Compute: `1 + max(0, 0) = 1`
- Return **1**.

---

#### ⬅️ Back in CALL 5 (`node = 20`)

- `leftDepth = 1` (from the `15` subtree)
- Now ask right child of `20` (which is `7`).

---

##### 🟢 CALL 9: `maxDepth(node = 7)`

- `node = 7`, not null → go to recursive case.

###### 🟢 CALL 10: `maxDepth(null)` ← left child of 7  → return **0**
###### 🟢 CALL 11: `maxDepth(null)` ← right child of 7 → return **0**

##### ⬅️ Back in CALL 9 (`node = 7`)

- Compute: `1 + max(0, 0) = 1`
- Return **1**.

---

#### ⬅️ Back in CALL 5 (`node = 20`)

- `leftDepth = 1`, `rightDepth = 1`
- Compute: `1 + max(1, 1) = 2`
- Return **2**.

> 💡 The subtree rooted at `20` has depth `2` because `20` itself + one child level (`15`/`7`).

---

### ⬅️ Back in CALL 1 (`node = 3`)

- `leftDepth = 1` (from the `9` subtree)
- `rightDepth = 2` (from the `20` subtree)
- Compute: `1 + max(1, 2) = 3`
- Return **3** ✅ **Correct answer!**

---

### Summary table — All calls in order (the order they RETURN)

| Step | Call | Node | leftDepth | rightDepth | Returned |
|------|------|------|-----------|------------|----------|
| 1 | 3 | null (left of 9) | — | — | 0 |
| 2 | 4 | null (right of 9) | — | — | 0 |
| 3 | 2 | 9 | 0 | 0 | **1** |
| 4 | 7 | null (left of 15) | — | — | 0 |
| 5 | 8 | null (right of 15) | — | — | 0 |
| 6 | 6 | 15 | 0 | 0 | **1** |
| 7 | 10 | null (left of 7) | — | — | 0 |
| 8 | 11 | null (right of 7) | — | — | 0 |
| 9 | 9 | 7 | 0 | 0 | **1** |
| 10 | 5 | 20 | 1 | 1 | **2** |
| 11 | 1 | 3 | 1 | 2 | **3 ✅** |

### Visualizing the answer flowing up the tree

```
            3 ─────────── returns 1 + max(1, 2) = 3 ✅
           / \
        (1)   \
          9    20 ─────── returns 1 + max(1, 1) = 2
               / \
             15   7
            (1)  (1)       15 returns 1 + max(0, 0) = 1
                            7 returns 1 + max(0, 0) = 1
```

**The numbers in parentheses are the values each subtree returned to its parent.** Notice:
- Leaves (9, 15, 7) return `1`.
- Internal node `20` returns `2` (itself + deepest child).
- Root `3` returns `3` (itself + deepest subtree, which was `20`'s).

---

## Dry Run (Recursive DFS): Example 2 — `root = [1, null, 2]`

Expected answer: **2**

The tree:

```
            1
             \
              2
```

| Step | Call | Node | leftDepth | rightDepth | Returned |
|------|------|------|-----------|------------|----------|
| 1 | `maxDepth(2.left = null)`  | null | — | — | 0 |
| 2 | `maxDepth(2.right = null)` | null | — | — | 0 |
| 3 | `maxDepth(2)`              | 2    | 0 | 0 | **1** |
| 4 | `maxDepth(1.left = null)`  | null | — | — | 0 |
| 5 | `maxDepth(1)`              | 1    | 0 | 1 | **2 ✅** |

```
            1 ──── returns 1 + max(0, 1) = 2 ✅
             \
              2 ── returns 1 + max(0, 0) = 1
```

---

## Iterative BFS Approach (Level-Order Traversal)

> **If the recursive solution made sense but BFS feels confusing — this section is for you. We're going to build the BFS algorithm from scratch, line by line, with diagrams every step of the way. Don't skip ahead!**

---

### Step 1: Why even consider a second approach?

The recursive solution is elegant, but it uses the **call stack** behind the scenes. For a very deep tree (say 10,000 nodes in a single line), the call stack can **overflow** and crash. So we want an **iterative** approach that doesn't rely on recursion.

BFS is a natural fit because of one key observation:

> 🎯 **Every level of the tree contributes exactly 1 to the depth.**
>
> So if we explore the tree **level by level** and count how many levels we visit, that count IS the answer.

---

### Step 2: The intuition — tree as a building

Imagine the tree is a building where each level of the tree is a floor:

```
Floor 1:           3              ← top floor (the root)
                 /   \
Floor 2:        9    20            ← second floor
                     / \
Floor 3:           15   7          ← bottom floor
```

To find *"how tall is this building?"*, we explore **one floor at a time**:

1. Visit Floor 1 → we see node `3`        → counted floors = **1**
2. Visit Floor 2 → we see nodes `9, 20`   → counted floors = **2**
3. Visit Floor 3 → we see nodes `15, 7`   → counted floors = **3**
4. No more floors → done. Height = **3** ✅

That's all BFS is: **explore the tree layer by layer**, instead of "go as deep as possible first" (which is what DFS does).

---

### Step 3: How do we actually visit "one floor at a time"? (Meet the queue)

Here's the catch: when we stand at the root, we can only **directly see** its two children. We can't magically teleport to "all Floor 2 nodes" or "all Floor 3 nodes". We need a way to **remember nodes we still have to visit**.

**The tool we use is a queue.**

A queue is just a "to-do list" with a strict rule:

- You **add** items at the **BACK**.
- You **remove** items from the **FRONT**.
- This is **FIFO** (First In, First Out) — like a line at a coffee shop.

```
Empty queue:    [ ]
Add 9:          [ 9 ]
Add 20:         [ 9, 20 ]            ← 20 added at the back
Remove one:     [ 20 ]               ← 9 removed (it was at the front)
Add 15, 7:      [ 20, 15, 7 ]
Remove one:     [ 15, 7 ]            ← 20 removed (it was at the front now)
```

**Why does FIFO matter?** Because if we always add Floor 2 nodes BEFORE any Floor 3 node, then all Floor 2 nodes will come out BEFORE any Floor 3 node. That's exactly the level-by-level order we want!

---

### Step 4: First attempt — a "vanilla" BFS that visits every node

Let's start small. Forget depth for a moment. Here's a BFS that just visits every node:

```python
queue = deque([root])
while queue:
    node = queue.popleft()                    # take one from the front
    print(node.val)                            # do something with it
    if node.left:  queue.append(node.left)    # add children at the back
    if node.right: queue.append(node.right)
```

**Trace on our tree:**

| Iter | Queue (before pop) | Popped | Children pushed | Queue (after) |
|:----:|--------------------|:------:|-----------------|---------------|
| 1 | `[3]`         | 3  | 9, 20  | `[9, 20]`  |
| 2 | `[9, 20]`     | 9  | (none) | `[20]`     |
| 3 | `[20]`        | 20 | 15, 7  | `[15, 7]`  |
| 4 | `[15, 7]`     | 15 | (none) | `[7]`      |
| 5 | `[7]`         | 7  | (none) | `[]`       |

**Visited order:** `3, 9, 20, 15, 7` — every node, in level-by-level order. 🎉

But there's a problem: **we visited 5 nodes; the depth is 3.** We haven't computed depth — we've just listed nodes. We need a way to count **levels**, not **nodes**.

---

### Step 5: Counting LEVELS instead of NODES — the snapshot trick

We need to detect *"a new level is starting"* so we can do `depth += 1` exactly once per level.

**Crucial observation:** Right at the moment a new level is about to start, the queue contains **exactly the nodes of that level — nothing more, nothing less.**

Look back at the queue states from Step 4:

```
Right before Level 1 begins:   queue = [3]              ← exactly Level 1
Right before Level 2 begins:   queue = [9, 20]          ← exactly Level 2
Right before Level 3 begins:   queue = [15, 7]          ← exactly Level 3
Right before Level 4 begins:   queue = []               ← no Level 4, done!
```

Do you see it? **At the start of each level, the queue size = number of nodes on that level.**

So here's the plan:

1. At the start of each level, **measure the queue size** and remember it (call it `levelSize`).
2. **Pop exactly `levelSize` nodes** — these ARE this level's nodes.
3. As we pop them, we push their children onto the queue (these become the NEXT level's nodes). But because we already snapshotted `levelSize`, we won't accidentally process those new children in this round.
4. Once we've popped `levelSize` nodes, the level is done. Loop back, and the queue now contains **exactly** the next level's nodes.

This way: **one outer iteration = one level**. So we increment `depth` once per outer iteration.

---

### Step 6: The full algorithm (with comments on every line)

```
function maxDepth(root):

    1. if root is null:
           return 0                       // edge case: empty tree → depth 0

    2. queue ← [root]                      // seed the to-do list with the root
    3. depth ← 0                           // we haven't counted any levels yet

    4. while queue is not empty:           // OUTER loop = one iteration per LEVEL
           depth ← depth + 1               //    we're starting a new level → count it
           levelSize ← length(queue)       //    📸 SNAPSHOT how many nodes are on THIS level

           for i from 1 to levelSize:      //    INNER loop = process exactly this level
               node ← queue.popLeft()      //       take a node from the FRONT
               if node.left  is not null:
                   queue.push(node.left)   //       its children go to BACK (next level)
               if node.right is not null:
                   queue.push(node.right)

    5. return depth
```

### Step 7: Reading the algorithm one piece at a time

| Line | What it says | Why it's there |
|------|--------------|----------------|
| 1 | `if root is null: return 0` | Empty tree → depth 0. Without this, line 2 would put `null` in the queue and crash later. |
| 2 | `queue ← [root]` | Seed the to-do list with the only node we know about — the root. |
| 3 | `depth ← 0` | We haven't counted any levels yet. |
| 4 outer | `while queue is not empty` | The outer loop runs **once per level**. As long as there are more nodes to visit, there are more levels. |
| 4a | `depth ← depth + 1` | We're starting a new level. Count it. |
| 4b | `levelSize ← length(queue)` | 📸 **THE crucial line.** Right now, the queue holds exactly the nodes of the current level. Freeze that count. |
| 4c inner | `for i from 1 to levelSize` | Loop exactly `levelSize` times. **Even though we add children inside this loop, the loop still runs exactly `levelSize` times** because we used the snapshot, not the live queue size. |
| 4d | `node ← queue.popLeft()` | Take this level's next node from the front. |
| 4e | `queue.push(node.left / node.right)` | Push this node's children at the back. They'll be processed in the NEXT outer iteration (next level), not this one. |
| 5 | `return depth` | When the queue empties, there are no more levels. Return the count. |

---

### Step 8: Visualizing the algorithm on our tree

Tree:
```
        3
       / \
      9  20
         / \
       15   7
```

Each row in this table is a snapshot of the world. Watch `depth` and `queue` change:

| Stage | depth | queue | What just happened |
|-------|:-----:|-------|--------------------|
| Initial setup                       | 0 | `[3]`     | Seeded queue with the root. |
| **Level 1 begins**                  | 1 | `[3]`     | `depth++`. Snapshot: `levelSize = 1`. |
| Inner: pop 3, push 9, push 20       | 1 | `[9, 20]` | 1 of 1 processed. Inner loop done. |
| **Level 2 begins**                  | 2 | `[9, 20]` | `depth++`. Snapshot: `levelSize = 2`. |
| Inner: pop 9, no children to push   | 2 | `[20]`    | 1 of 2 processed. |
| Inner: pop 20, push 15, push 7      | 2 | `[15, 7]` | 2 of 2 processed. Inner loop done. |
| **Level 3 begins**                  | 3 | `[15, 7]` | `depth++`. Snapshot: `levelSize = 2`. |
| Inner: pop 15, no children to push  | 3 | `[7]`     | 1 of 2 processed. |
| Inner: pop 7, no children to push   | 3 | `[]`      | 2 of 2 processed. Inner loop done. |
| Outer check: `queue` is empty       | 3 | `[]`      | Exit `while`. **Return depth = 3** ✅ |

> 📌 **Notice the pattern:** every "Level N begins" row, the queue holds **exactly Level N's nodes**. That's the invariant the snapshot relies on.

---

### Step 9: WHY do we need the inner loop and snapshot? (The single most common bug)

Let's see what happens if we skip the inner loop and just write:

```python
# ❌ WRONG: no inner loop, increments depth per node instead of per level
queue = deque([root])
depth = 0
while queue:
    depth += 1                              # increments per NODE, not per level
    node = queue.popleft()
    if node.left:  queue.append(node.left)
    if node.right: queue.append(node.right)
return depth
```

Trace on our tree:

| Iteration | queue before | popped | depth after |
|-----------|--------------|:------:|:-----------:|
| 1 | `[3]`        | 3  | 1 |
| 2 | `[9, 20]`    | 9  | 2 |
| 3 | `[20]`       | 20 | 3 |
| 4 | `[15, 7]`    | 15 | 4 |
| 5 | `[7]`        | 7  | 5 |

**Result: depth = 5** ❌ — that's the **node count**, not the depth (3).

**The bug:** every iteration of the outer `while` processed only **one node**, not **one full level**. So `depth` ended up counting nodes.

**The fix:** the inner `for` loop. Its job is to drain ALL of this level's nodes in one outer iteration, so `depth` only increments once per level.

> [!IMPORTANT]
> **The mantra:** *"One outer iteration = one level. The inner loop's job is to drain exactly THIS level's nodes (using the snapshot), so the next outer iteration starts cleanly with the next level already in the queue."*

---

### Step 10: A subtle Python detail — `for _ in range(len(queue))` is the snapshot

In Python, this single line does the snapshotting for us:

```python
for _ in range(len(queue)):
```

Here's why: `len(queue)` is evaluated **once**, at the moment the `for` starts. `range(n)` is then a fixed iterator of length `n`. Even if we `queue.append(...)` inside the loop, the loop **still runs exactly `n` times** — it doesn't re-check `len(queue)` each iteration.

That's why the Python code below doesn't need an explicit `levelSize` variable; `range(len(queue))` IS the snapshot. JavaScript needs a manual snapshot variable because `queue.length` would change as we push.

---

### Code — BFS (Python)

```python
from collections import deque

class Solution:
    def maxDepth(self, root):
        if root is None:                     # edge case: empty tree
            return 0

        queue = deque([root])                # seed with root
        depth = 0

        while queue:                         # OUTER: one iteration per LEVEL
            depth += 1                       #   count this level

            # range(len(queue)) snapshots the size — even if we append, loop runs N times
            for _ in range(len(queue)):      # INNER: process all nodes on this level
                node = queue.popleft()       #   take from FRONT
                if node.left:  queue.append(node.left)    # next level's nodes
                if node.right: queue.append(node.right)   # go to the BACK

        return depth
```

### Code — BFS (JavaScript)

```javascript
var maxDepth = function (root) {
    if (root === null) return 0;            // edge case

    const queue = [root];                   // seed with root
    let depth = 0;

    while (queue.length > 0) {              // OUTER: one iteration per LEVEL
        depth++;                            //   count this level
        const levelSize = queue.length;     //   📸 manual snapshot

        for (let i = 0; i < levelSize; i++) {   // INNER: drain exactly this level
            const node = queue.shift();         //   take from FRONT
            if (node.left)  queue.push(node.left);    // children go to BACK
            if (node.right) queue.push(node.right);   // (they're the next level)
        }
    }
    return depth;
};
```

> 💡 **Note on `queue.shift()`:** in JavaScript, `array.shift()` is technically O(n) because it has to shift all remaining elements. For interviews, this is fine; in production, you'd use a proper deque or a head-index pointer. In Python, `deque.popleft()` is genuinely O(1).

---

## Dry Run (BFS): Example 1 — `root = [3, 9, 20, null, null, 15, 7]`

Expected answer: **3**

```
            3
           / \
          9  20
             / \
           15   7
```

### Starting state

```
queue = [3]
depth = 0
```

---

### 🌀 Outer iteration 1 — process Level 1

- `depth` becomes **1**.
- `levelSize = 1` (snapshot — only `3` is in the queue right now).

| Pop | Node | Push left? | Push right? | Queue after |
|-----|------|-----------|-------------|------------|
| 1 | 3 | yes (9) | yes (20) | `[9, 20]` |

After this iteration: `queue = [9, 20]`, `depth = 1`.

---

### 🌀 Outer iteration 2 — process Level 2

- `depth` becomes **2**.
- `levelSize = 2` (snapshot — `9` and `20` are at this level).

| Pop | Node | Push left? | Push right? | Queue after |
|-----|------|-----------|-------------|------------|
| 1 | 9 | left is null, skip | right is null, skip | `[20]` |
| 2 | 20 | yes (15) | yes (7) | `[15, 7]` |

After this iteration: `queue = [15, 7]`, `depth = 2`.

---

### 🌀 Outer iteration 3 — process Level 3

- `depth` becomes **3**.
- `levelSize = 2` (snapshot — `15` and `7`).

| Pop | Node | Push left? | Push right? | Queue after |
|-----|------|-----------|-------------|------------|
| 1 | 15 | null, skip | null, skip | `[7]` |
| 2 | 7  | null, skip | null, skip | `[]` |

After this iteration: `queue = []`, `depth = 3`.

---

### Outer loop check

- `queue` is empty → **stop**.
- Return `depth` = **3** ✅ **Correct!**

### Quick mental picture

```
Level 1: [3]              → depth = 1
Level 2: [9, 20]          → depth = 2
Level 3: [15, 7]          → depth = 3
Level 4: []  (stop)       → final answer = 3
```

---

## Iterative DFS Approach (Stack-Based)

### Idea

Same DFS as recursion, but we manage the stack ourselves. We push **(node, currentDepth)** pairs and update a running `maxD` whenever we pop a node.

### Code — Iterative DFS (Python)

```python
class Solution:
    def maxDepth(self, root):
        if root is None:
            return 0
        stack = [(root, 1)]      # (node, depth_at_that_node)
        maxD = 0
        while stack:
            node, depth = stack.pop()
            maxD = max(maxD, depth)
            if node.left:  stack.append((node.left,  depth + 1))
            if node.right: stack.append((node.right, depth + 1))
        return maxD
```

### Code — Iterative DFS (JavaScript)

```javascript
var maxDepth = function (root) {
    if (root === null) return 0;
    const stack = [[root, 1]];
    let maxD = 0;
    while (stack.length > 0) {
        const [node, depth] = stack.pop();
        maxD = Math.max(maxD, depth);
        if (node.left)  stack.push([node.left,  depth + 1]);
        if (node.right) stack.push([node.right, depth + 1]);
    }
    return maxD;
};
```

---

## Complexity Comparison — All Approaches

Let `n` = number of nodes in the tree, `h` = height of the tree.

| Approach | Time | Space | Notes |
|---|---|---|---|
| **Recursive DFS** | O(n) | O(h) call stack | Cleanest; risky on very deep / skewed trees (worst case h = n) |
| **Iterative BFS** | O(n) | O(w) where `w` = max width of tree | Safer for deep trees; max width can be up to n/2 in a balanced tree |
| **Iterative DFS** | O(n) | O(h) explicit stack | Avoids recursion overflow; same memory profile as recursion |

> Time is **O(n)** for all three because each node is visited exactly once.
> Space depends on the tree shape:
> - For a **balanced** tree: `h ≈ log(n)`, so DFS uses very little space.
> - For a **skewed** tree (a linked-list-like tree): `h = n`, so DFS is O(n) space and BFS is O(1) space.

---

## Edge Cases to Remember

| Input | Tree shape | Expected output |
|---|---|---|
| `root = null`        | empty tree | **0** |
| `root = [1]`         | single node | **1** |
| `root = [1, 2]`      | one left child | **2** |
| `root = [1, null, 2]`| one right child | **2** |
| Skewed (1→2→3→...→n) | every node has only right child | **n** |
| Perfectly balanced of height h | full binary tree | **h** |

---

## Key Takeaways

1. **Depth = NODES on the longest root-to-leaf path** (not edges). One-node tree → depth `1`.
2. **Recursion contract:** `maxDepth(node)` returns the depth of the subtree rooted at `node`.
3. **Formula:** `maxDepth(node) = 1 + max(maxDepth(left), maxDepth(right))`.
4. **Base case is critical** — `null` node returns `0`. Forget it and you'll crash on `null.left`.
5. **Information flows up** in this problem (post-order pattern). Leaves answer first, root answers last.
6. **BFS counts levels** — every full level processed adds 1 to depth. Snapshot the queue size before the inner loop.
7. The **same recursion contract** unlocks similar problems: #110 Balanced Binary Tree, #111 Min Depth, #543 Diameter, #124 Max Path Sum.
