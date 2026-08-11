### [Minimum Depth of Binary Tree: Leetcode 111](https://leetcode.com/problems/minimum-depth-of-binary-tree/description/)

---

## Understanding the Problem

We are given the `root` of a binary tree. We need to find the **minimum depth** of the tree.

**What is "minimum depth"?**
- Depth = the **number of nodes** along the **shortest path** from the **root** down to the **nearest leaf node**.
- A **leaf node** is a node that has **no children** (both left and right are `null`).

> [!IMPORTANT]
> A node with **only one child** is **NOT a leaf**. You must keep going down the existing child's side. This is the single most important rule that makes this problem different from Maximum Depth.

**What does this mean exactly?**

A **leaf = a node with ZERO children** — both left AND right must be `null`. A node with one child still has a path going forward; it's like a corridor with one door. You haven't reached the end yet.

**Visual example — the trap:**

```
    1
   /
  2
```

- Node `1` has only a left child (`2`). Node `1` is **NOT a leaf**.
- Node `2` has no children. Node `2` **IS a leaf**.
- Minimum depth = **2** (path: `1 → 2`).

**Why does this differ from Maximum Depth?**

For **Maximum Depth**, you take `max(left, right)`. Even if one side is `null` (returns 0), `max` correctly picks the existing side:
```
maxDepth(1) = 1 + max(left=1, right=0) = 2  ✅
```

For **Minimum Depth**, if you naively take `min(left, right)`:
```
minDepth(1) = 1 + min(left=1, right=0) = 1  ❌
```
`min` picks `0` — the `null` side — and returns `1`, as if node `1` itself is a leaf. **But it's not — it has a child!**

**The rule in plain English:**

> *"If a child is missing (`null`), that direction doesn't exist. You're forced to go the other way. Only when BOTH children are `null` can you say 'I've reached the end (a leaf)'."*

| Node situation | What to do |
|---|---|
| Both children = `null` | It's a leaf → return `1` |
| Only left child exists | Can't go right (no road) → return `1 + left` |
| Only right child exists | Can't go left (no road) → return `1 + right` |
| Both children exist | Take the shorter path → `1 + min(left, right)` |

---

### LeetCode Examples

**Example 1:** `root = [3, 9, 20, null, null, 15, 7]`

```
            3                   ← Level 1 (depth 1)
           / \
          9  20                 ← Level 2 (depth 2)
             / \
           15   7               ← Level 3 (depth 3)
```

- Paths to leaf nodes: `3 → 9` (length 2) and `3 → 20 → 15` / `3 → 20 → 7` (length 3).
- Shortest path = `3 → 9` = **2 nodes**.
- **Expected output: 2** ✅

**Example 2:** `root = [2, null, 3, null, 4, null, 5, null, 6]`

```
            2                   ← Level 1 (depth 1)
             \
              3                 ← Level 2 (depth 2)
               \
                4               ← Level 3 (depth 3)
                 \
                  5             ← Level 4 (depth 4)
                   \
                    6           ← Level 5 (depth 5)  ← only leaf
```

- Only one path: `2 → 3 → 4 → 5 → 6` = **5 nodes**.
- **Expected output: 5** ✅

---

## The KEY Trap — Why This Problem Is Tricky

Let's take Example 1's tree and ask: *"Can I just take the minimum of left and right subtree depths and add 1?"*

```
minDepth(3) = 1 + min(minDepth(9), minDepth(20))
            = 1 + min(1, ?)         ← minDepth(9) seems to be 1 (it's a leaf ✅)
```

That works fine here because node 9 IS a leaf.

Now look at Example 2. Consider node `2`:
- Left child of `2` = `null`
- Right child of `2` = `3`

If we naively did `1 + min(minDepth(null), minDepth(3))`:
- `minDepth(null) = 0`
- `min(0, minDepth(3))` → min picks `0` (the null side)
- `1 + 0 = 1` ❌ WRONG! The answer is 5.

**Why wrong?** Because `null` is not a leaf. A `null` pointer means "this side doesn't exist", not "there's a leaf here". A leaf must be an actual node with no children.

**The fix:** If a node is missing one child, you **cannot go that direction** — you must go down the existing child's side.

```
if left child is null  → return 1 + right depth   (forced to go right)
if right child is null → return 1 + left depth    (forced to go left)
if both children exist → return 1 + min(left, right)
```

---

## Building the Intuition from Example

Let's use Example 1 to build intuition for BOTH approaches.

```
            3
           / \
          9  20
             / \
           15   7
```

**Question:** What is the shortest root-to-leaf path?

**Think layer by layer:**
- Layer 1: We're at `3`. Is `3` a leaf? No (it has children).
- Layer 2: We see `9` and `20`. Is `9` a leaf? **Yes! No children.** → We found a leaf at depth 2. Stop.

We didn't need to go to Layer 3 at all! This is the BFS intuition — explore level by level and **stop the moment we hit the first leaf**.

**Now think recursively:**
- To find min depth at `3`, I need to know min depth of its children.
- `minDepth(9)` = 1 (leaf). `minDepth(20)` = ? (needs more work).
- Since both children of `3` exist, answer = `1 + min(1, minDepth(20))`.
- We DO have to compute `minDepth(20)` even though we already know the answer is 2. This is the "brute force" — visit the entire tree.

That's why **BFS is the optimized approach** — it can stop early. **Recursive DFS is the brute force** — it visits every node.

---

---

---

## Brute Force Solution — Recursive DFS (Bottom-Up / Post-Order)

### Intuition

The recursive approach asks: *"At any node `X`, what is the minimum depth of the subtree rooted at `X`?"*

Just like Maximum Depth, we'll use recursion that flows upward (leaves answer first, root answers last).

**Building from Example 1:**

```
            3
           / \
          9  20
             / \
           15   7
```

Let's think step by step:

1. "What is min depth at node 15?" → It's a leaf. **Answer: 1.**
2. "What is min depth at node 7?" → It's a leaf. **Answer: 1.**
3. "What is min depth at node 20?" → Both children exist. `1 + min(1, 1) = 2`. **Answer: 2.**
4. "What is min depth at node 9?" → It's a leaf. **Answer: 1.**
5. "What is min depth at node 3?" → Both children exist. `1 + min(1, 2) = 2`. **Answer: 2.** ✅

**The KEY rule we need for the trap:**
- At node `20`: both children exist → `1 + min(left, right)` ✅
- But what if a node has ONLY a right child (like node `2` in Example 2)?
  - `left = minDepth(null) = 0`
  - Naively: `1 + min(0, right)` → picks `0` (null side) → WRONG!
  - Correctly: "left child is null means I can't go left — I must go right" → `1 + right`

**The formula:**
```
if left child is null  →  1 + right   (forced right)
if right child is null →  1 + left    (forced left)
both children exist    →  1 + min(left, right)
```

**Why do we add `1` every time?**

Because **depth counts nodes, not edges**. When we stand at a node and ask its children "what's the min depth below you?", the children return a number that **does NOT include the current node** — it only counts from the child downward.

So we must add `1` to include **the current node itself** in the path.

```
        3           ← we are HERE. The child says "my depth is 1".
       /              But the path from 3 → 9 has 2 nodes.
      9               So the answer at node 3 = 1 (for node 3) + 1 (from child 9) = 2.
```

Without the `+ 1`, we'd forget to count the current node, and the answer would always be 1 less than expected.

> [!IMPORTANT]
> Notice: when BOTH children are null (leaf node), `root.left is None` is True, so we return `1 + right = 1 + 0 = 1`. This correctly returns 1 for a leaf node! The check naturally handles leaves too.

---

### Algorithm — Recursive DFS

```
function minDepth(node):

    BASE CASE:
    1. if node is null → return 0        (no node, no contribution)

    RECURSIVE CASE:
    2. left  = minDepth(node.left)       // ask left child for its min depth
    3. right = minDepth(node.right)      // ask right child for its min depth

    SINGLE-CHILD TRAP:
    4. if node.left is null  → return 1 + right  // can't go left, forced to go right
    5. if node.right is null → return 1 + left   // can't go right, forced to go left

    BOTH CHILDREN:
    6. return 1 + min(left, right)       // both exist → take the shorter path
```

**Why is this called "bottom-up" / "post-order"?**
- We first compute info for **left**, then for **right**, **then** combine at the current node.
- Information flows from leaves → up to root. This is post-order: `Left → Right → Root`.

---

### Code — Recursive DFS (Python)

```python
class Solution:
    def minDepth(self, root):

        # STEP 1 — Base case: if we reach a null node, it doesn't exist → return 0
        # (recursion stops here — we can't go deeper than null)
        if root is None:
            return 0

        # STEP 2 — Ask the LEFT subtree: "what is the minimum depth starting from you?"
        # This call will go all the way down the left side and return a number
        leftDepth = self.minDepth(root.left)

        # STEP 3 — Ask the RIGHT subtree: "what is the minimum depth starting from you?"
        # This call will go all the way down the right side and return a number
        rightDepth = self.minDepth(root.right)

        # STEP 4 — Single-child trap: left child is missing
        # null is NOT a leaf, so we cannot go left — we MUST go right
        # (leftDepth = 0 here, but we ignore it — it's a dead end)
        if root.left is None:
            return 1 + rightDepth      # 1 = count current node itself

        # STEP 5 — Single-child trap: right child is missing
        # null is NOT a leaf, so we cannot go right — we MUST go left
        if root.right is None:
            return 1 + leftDepth       # 1 = count current node itself

        # STEP 6 — Both children exist: take the SHORTER path
        # min picks the side that reaches a leaf sooner
        return 1 + min(leftDepth, rightDepth)
```

**Line-by-line explanation:**

| Step | Line | What it does | Why |
|------|------|-------------|-----|
| 1 | `if root is None: return 0` | Null node → return 0 | Base case — recursion must stop somewhere. A null pointer isn't a real node, it contributes nothing. |
| 2 | `leftDepth = self.minDepth(root.left)` | Ask the left child: "how deep is your subtree?" | We trust recursion to solve the smaller problem. We don't manually go deep — we just ask. |
| 3 | `rightDepth = self.minDepth(root.right)` | Ask the right child: "how deep is your subtree?" | Same idea — recursion gives us the answer for the right side. |
| 4 | `if root.left is None: return 1 + rightDepth` | Left child is missing → can't go left, must go right | `leftDepth = 0` here (null returns 0), but 0 is NOT a leaf. Forced to go right. `1` counts the current node. |
| 5 | `if root.right is None: return 1 + leftDepth` | Right child is missing → can't go right, must go left | Same reason. Forced direction. |
| 6 | `return 1 + min(leftDepth, rightDepth)` | Both children exist → pick the shorter path | `1` = current node counts. `min` picks whichever side reaches a leaf sooner. |

---

### Code — Recursive DFS (JavaScript)

```javascript
var minDepth = function (root) {

    // STEP 1 — Base case: null node doesn't exist → return 0
    if (root === null) return 0;

    // STEP 2 — Ask the left subtree for its minimum depth
    const leftDepth  = minDepth(root.left);

    // STEP 3 — Ask the right subtree for its minimum depth
    const rightDepth = minDepth(root.right);

    // STEP 4 — Left child missing: null is NOT a leaf, must go right
    if (root.left === null) return 1 + rightDepth;

    // STEP 5 — Right child missing: null is NOT a leaf, must go left
    if (root.right === null) return 1 + leftDepth;

    // STEP 6 — Both children exist: take the shorter path
    return 1 + Math.min(leftDepth, rightDepth);
};
```

### Time & Space Complexity — Brute Force (Recursive DFS)

**Time Complexity: O(n)**

- We visit **every single node** in the tree exactly once — no shortcuts.
- Even if a leaf is at depth 2, we still explore the entire right subtree.
- `n` = total number of nodes. Each node does O(1) work (compare, return). So total = O(n).

**Space Complexity: O(h)** where `h` = height of the tree

- Recursion uses the **call stack** — each recursive call adds one frame to the stack.
- The deepest the stack gets = the height of the tree.
  - **Balanced tree:** `h ≈ log(n)` → stack uses O(log n) space. Very efficient.
  - **Skewed tree (like Example 2):** `h = n` → stack uses O(n) space. Worst case.
- No extra data structures used — only the call stack.

---

## Dry Run — Recursive DFS (Example 1): `root = [3, 9, 20, null, null, 15, 7]`

**Expected output: 2**

```
            3
           / \
          9  20
             / \
           15   7
```

> [!TIP]
> **How to read this:** 🟢 = going down (making a call), ⬅️ = coming up (returning a value). Recursion dives to the deepest nodes first, then answers travel back up.

---

### 🟢 CALL 1: `minDepth(node = 3)`

- `node = 3`, not null → recursive case.
- Need `minDepth(9)` and `minDepth(20)`. Ask left child first.

---

#### 🟢 CALL 2: `minDepth(node = 9)`

- `node = 9`, not null → recursive case.
- Ask left child of `9` (which is `null`).

##### 🟢 CALL 3: `minDepth(null)` ← left child of 9
- `null` → **base case** → return **0**

#### ⬅️ Back in CALL 2 (node = 9)
- `left = 0`
- Ask right child of `9` (which is also `null`).

##### 🟢 CALL 4: `minDepth(null)` ← right child of 9
- `null` → **base case** → return **0**

#### ⬅️ Back in CALL 2 (node = 9)
- `left = 0`, `right = 0`
- Check: `root.left is None`? → **Yes** (9.left = null)
- return `1 + right = 1 + 0 = 1`
- **CALL 2 returns 1** (node 9 is a leaf ✅)

---

### ⬅️ Back in CALL 1 (node = 3)
- `left = 1` (from node 9's subtree)
- Now ask right child `20` for its min depth.

---

#### 🟢 CALL 5: `minDepth(node = 20)`

- `node = 20`, not null → recursive case.
- Ask left child `15`.

##### 🟢 CALL 6: `minDepth(node = 15)`
- `node = 15`, not null → recursive case.

###### 🟢 CALL 7: `minDepth(null)` ← left child of 15 → return **0**
###### 🟢 CALL 8: `minDepth(null)` ← right child of 15 → return **0**

##### ⬅️ Back in CALL 6 (node = 15)
- `left = 0`, `right = 0`
- `root.left is None`? Yes → return `1 + 0 = 1`
- **CALL 6 returns 1**

#### ⬅️ Back in CALL 5 (node = 20)
- `left = 1` (from node 15)
- Ask right child `7`.

##### 🟢 CALL 9: `minDepth(node = 7)`
###### 🟢 CALL 10: `minDepth(null)` ← left of 7 → return **0**
###### 🟢 CALL 11: `minDepth(null)` ← right of 7 → return **0**
##### ⬅️ Back in CALL 9 (node = 7)
- `root.left is None`? Yes → return `1 + 0 = 1`
- **CALL 9 returns 1**

#### ⬅️ Back in CALL 5 (node = 20)
- `left = 1`, `right = 1`
- `root.left is None`? No (20.left = 15). `root.right is None`? No (20.right = 7).
- Both exist → return `1 + min(1, 1) = 2`
- **CALL 5 returns 2**

---

### ⬅️ Back in CALL 1 (node = 3)
- `left = 1` (from subtree at 9), `right = 2` (from subtree at 20)
- `root.left is None`? No. `root.right is None`? No.
- Both exist → return `1 + min(1, 2) = 2`
- **CALL 1 returns 2** ✅

### Final Answer: **2** ✅

### Summary Table — All calls (in return order)

| Call # | Node | left returned | right returned | Condition | Returned |
|--------|------|--------------|---------------|-----------|---------|
| 3 | null (left of 9) | — | — | base | **0** |
| 4 | null (right of 9) | — | — | base | **0** |
| 2 | 9 | 0 | 0 | left is null → 1+0 | **1** |
| 7 | null (left of 15) | — | — | base | **0** |
| 8 | null (right of 15) | — | — | base | **0** |
| 6 | 15 | 0 | 0 | left is null → 1+0 | **1** |
| 10 | null (left of 7) | — | — | base | **0** |
| 11 | null (right of 7) | — | — | base | **0** |
| 9 | 7 | 0 | 0 | left is null → 1+0 | **1** |
| 5 | 20 | 1 | 1 | both exist → 1+min(1,1) | **2** |
| 1 | 3 | 1 | 2 | both exist → 1+min(1,2) | **2 ✅** |

### Visualizing the answers flowing up

```
            3 ─────── returns 1 + min(1, 2) = 2 ✅
           / \
         (1)  \
          9    20 ─── returns 1 + min(1, 1) = 2
               / \
             15   7
            (1)  (1)    ← both are leaves, both return 1
```

---

## Dry Run — Recursive DFS (Example 2): `root = [2, null, 3, null, 4, null, 5, null, 6]`

**Expected output: 5**

```
2 → 3 → 4 → 5 → 6   (right-skewed)
```

> This dry run shows the critical single-child trap. Every node except 6 has only a right child.

---

### 🟢 CALL 1: `minDepth(2)`
- Ask left (null) and right (3).

##### 🟢 CALL 2: `minDepth(null)` ← left of 2 → return **0**

#### 🟢 CALL 3: `minDepth(3)`
- Ask left (null) and right (4).

##### 🟢 CALL 4: `minDepth(null)` ← left of 3 → return **0**

#### 🟢 CALL 5: `minDepth(4)`
- Ask left (null) and right (5).

##### 🟢 CALL 6: `minDepth(null)` ← left of 4 → return **0**

#### 🟢 CALL 7: `minDepth(5)`
- Ask left (null) and right (6).

##### 🟢 CALL 8: `minDepth(null)` ← left of 5 → return **0**

#### 🟢 CALL 9: `minDepth(6)`
###### 🟢 CALL 10: `minDepth(null)` ← left of 6 → return **0**
###### 🟢 CALL 11: `minDepth(null)` ← right of 6 → return **0**
#### ⬅️ Back in CALL 9 (node = 6)
- `left=0, right=0`. `root.left is None`? Yes → return `1 + 0 = 1`
- **CALL 9 returns 1** (node 6 is a leaf ✅)

---

#### ⬅️ Back in CALL 7 (node = 5)
- `left=0` (from null), `right=1` (from node 6)
- `root.left is None`? Yes (5.left = null) → return `1 + right = 1 + 1 = 2`
- **CALL 7 returns 2**

#### ⬅️ Back in CALL 5 (node = 4)
- `left=0, right=2`. `root.left is None`? Yes → return `1 + 2 = 3`
- **CALL 5 returns 3**

#### ⬅️ Back in CALL 3 (node = 3)
- `left=0, right=3`. `root.left is None`? Yes → return `1 + 3 = 4`
- **CALL 3 returns 4**

### ⬅️ Back in CALL 1 (node = 2)
- `left=0` (from null at step 2), `right=4` (from node 3)
- `root.left is None`? Yes (2.left = null) → return `1 + 4 = 5`
- **CALL 1 returns 5** ✅

### Final Answer: **5** ✅

### Summary Table

| Call # | Node | left | right | Condition | Returned |
|--------|------|------|-------|-----------|---------|
| 10 | null (left of 6) | — | — | base | **0** |
| 11 | null (right of 6) | — | — | base | **0** |
| 9 | 6 | 0 | 0 | left is null → 1+0 | **1** (leaf) |
| 8 | null (left of 5) | — | — | base | **0** |
| 7 | 5 | 0 | 1 | left is null → 1+1 | **2** |
| 6 | null (left of 4) | — | — | base | **0** |
| 5 | 4 | 0 | 2 | left is null → 1+2 | **3** |
| 4 | null (left of 3) | — | — | base | **0** |
| 3 | 3 | 0 | 3 | left is null → 1+3 | **4** |
| 2 | null (left of 2) | — | — | base | **0** |
| 1 | 2 | 0 | 4 | left is null → 1+4 | **5 ✅** |

```
2 ──── returns 1 + 4 = 5 ✅
 \
  3 ── returns 1 + 3 = 4
   \
    4 ─ returns 1 + 2 = 3
     \
      5 ─ returns 1 + 1 = 2
       \
        6 ─ returns 1 (leaf)
```

---

## Optimized Solution — BFS (Top-Down / Level-Order Traversal)

### Why BFS is Better

BFS explores the tree **level by level** from the root downward. The first leaf it encounters **must** be at the minimum depth. So it can **return immediately** without exploring the rest of the tree.

In the worst case (skewed tree like Example 2), BFS and DFS both visit all nodes — O(n). But in the average case (balanced tree like Example 1), BFS stops very early.

> [!TIP]
> **Key insight:** "The first leaf you encounter in a level-by-level scan is the nearest leaf to the root." This is why BFS gives us the minimum depth directly.

---

### Algorithm — BFS

```
function minDepth(root):

    BASE CASE:
    1. if root is null → return 0       (empty tree)

    SETUP:
    2. queue ← [(root, depth=1)]        // seed queue: (node, its depth from root)

    BFS LOOP:
    3. while queue is not empty:
           a. (node, depth) ← queue.popLeft()     // take from FRONT (FIFO)
           b. if node.left is null AND node.right is null:
                  return depth                      // FIRST LEAF FOUND → answer!
           c. if node.left is not null:
                  queue.push((node.left, depth+1))  // add left child for next level
           d. if node.right is not null:
                  queue.push((node.right, depth+1)) // add right child for next level
```

**Why does this work?**
- BFS guarantees we process nodes in order of increasing depth (level 1 → level 2 → ...).
- So the very first node we see that satisfies `left == null AND right == null` is the nearest leaf.
- We return immediately — no need to look further.

---

### Code — BFS (Python)

```python
class Solution:
    def minDepth(self, root):
        if root is None:                          # 1. empty tree — depth is 0
            return 0

        queue = [(root, 1)]                       # 2. start BFS with root at depth 1

        while queue:                              # 3. keep going until no nodes remain
            node, depth = queue.pop(0)            # 4. pop from FRONT (index 0) — FIFO order

            if node.left is None and node.right is None:  # 5. both children null → this IS a leaf
                return depth                              # 6. first leaf = minimum depth, return immediately

            if node.left:                         # 7. left child exists → add it to queue with depth+1
                queue.append((node.left,  depth + 1))
            if node.right:                        # 8. right child exists → add it to queue with depth+1
                queue.append((node.right, depth + 1))
```

> 💡 `queue.pop(0)` removes the first element — same FIFO behavior as `deque.popleft()`, just O(n) instead of O(1) per pop. For LeetCode constraints this is perfectly fine and avoids needing an import.

**Wait — doesn't `pop()` remove from the back?**

Yes! `pop()` without arguments removes the **last** element (back). But `pop(0)` takes an **index** — it says "remove the element at index `0`", which is the **front**.

```python
queue = [10, 20, 30]

queue.pop()    # removes 30 (back)  → queue = [10, 20]
queue.pop(0)   # removes 10 (front) → queue = [20]
```

- `pop()` = remove last = **stack behavior** (LIFO — Last In, First Out)
- `pop(0)` = remove first = **queue behavior** (FIFO — First In, First Out)

BFS needs FIFO to process nodes level by level, so we use `pop(0)`.

**What is `[(root, 1)]` — the weird parentheses inside brackets?**

- `(root, 1)` is a **tuple** — a small package that groups two values together: the node and its depth.
- `[...]` is a **list** (our queue). So `[(root, 1)]` means "a list containing one tuple".
- As BFS runs, the list grows: `[(node_A, 2), (node_B, 2), (node_C, 3)]` — each item is a `(node, depth)` pair.
- When we do `node, depth = queue.pop(0)`, Python **unpacks** the tuple — it pulls out the two values and assigns them to `node` and `depth` separately.

```python
# This:
node, depth = queue.pop(0)

# Is the same as writing:
pair = queue.pop(0)       # pair = (some_node, 2)
node  = pair[0]           # some_node
depth = pair[1]           # 2
```

**Line-by-line explanation:**

| Line | What it does | Why |
|------|-------------|-----|
| `if root is None: return 0` | Empty tree has no path and no leaf | Without this, the next line crashes putting `null` in the queue |
| `queue = [(root, 1)]` | Seed the queue with the root at depth 1 | We start at depth 1 because the root itself counts as 1 node |
| `while queue:` | Keep processing until all nodes are explored | The loop ends when we return (at first leaf) or queue empties |
| `node, depth = queue.pop(0)` | Pop from the FRONT (index 0) — FIFO guarantees level-by-level order | Popping from front means shallower nodes always come out first |
| `if node.left is None and node.right is None:` | Check if this node is a leaf | A leaf has no children at all — both must be null |
| `return depth` | First leaf found = minimum depth | Since BFS processes level by level, first leaf = nearest leaf |
| `if node.left: queue.append(...)` | Only add non-null children | Null children are not nodes — no need to explore them |
| `depth + 1` | Each level down adds 1 to the depth | Child is one level deeper than its parent |

---

### Code — BFS (JavaScript)

```javascript
var minDepth = function (root) {
    if (root === null) return 0;                  // 1. empty tree — depth is 0

    const queue = [[root, 1]];                    // 2. start BFS with root at depth 1

    while (queue.length > 0) {                    // 3. keep going until no nodes remain
        const [node, depth] = queue.shift();      // 4. take the FRONT node (FIFO order)

        if (node.left === null && node.right === null) {  // 5. both null → this IS a leaf
            return depth;                                 // 6. first leaf = minimum depth
        }

        if (node.left)  queue.push([node.left,  depth + 1]);  // 7. add left child with depth+1
        if (node.right) queue.push([node.right, depth + 1]);  // 8. add right child with depth+1
    }
};
```

> 💡 `queue.shift()` removes from the front (FIFO). In Python, `deque.popleft()` is O(1). In JS, `array.shift()` is O(n) due to element shifting — acceptable for interviews.

### Time & Space Complexity — Optimized (BFS)

**Time Complexity: O(n) worst case, but often much better**

- **Worst case (skewed tree like Example 2):** Every node has only one child, so the only leaf is at the very bottom. BFS must visit all `n` nodes → O(n).
- **Best/average case (balanced tree like Example 1):** BFS stops at the **first leaf** it finds. In Example 1, BFS only visited **2 nodes** (3 and 9) out of 5. For a large balanced tree, this saves a lot of work compared to DFS which always visits all nodes.

**Space Complexity: O(w)** where `w` = maximum width of the tree

- The queue holds at most **one full level** of nodes at a time.
- The widest level determines peak memory usage.
  - **Balanced tree:** The bottom level can have up to `n/2` nodes → O(n) space.
  - **Skewed tree:** Each level has only 1 node → O(1) space. Very efficient.
- Trade-off: BFS uses more space on wide trees but less on narrow/skewed trees. DFS is the opposite.

---

## Dry Run — BFS (Example 1): `root = [3, 9, 20, null, null, 15, 7]`

**Expected output: 2**

```
            3
           / \
          9  20
             / \
           15   7
```

### Initial State

```
queue = [(3, depth=1)]
```

---

### 🌀 Iteration 1 — Pop node 3

- `node = 3, depth = 1`
- Is node 3 a leaf? Left=9, Right=20. **No.**
- Push left child 9 with depth 2. Push right child 20 with depth 2.

```
queue = [(9, 2), (20, 2)]
```

---

### 🌀 Iteration 2 — Pop node 9

- `node = 9, depth = 2`
- Is node 9 a leaf? Left=null, Right=null. **YES! 🍃**
- **Return depth = 2** ✅

**We stop immediately!** We never even process node 20, 15, or 7. BFS found the nearest leaf at level 2.

### Final Answer: **2** ✅

---

### Step-by-step Table

| Step | Popped | depth | Is Leaf? | Action | Queue after |
|------|--------|-------|----------|--------|-------------|
| 1 | 3 | 1 | No (children: 9, 20) | Push (9,2), (20,2) | `[(9,2), (20,2)]` |
| 2 | 9 | 2 | **YES** (no children) | **Return 2** ✅ | — |

---

## Dry Run — BFS (Example 2): `root = [2, null, 3, null, 4, null, 5, null, 6]`

**Expected output: 5**

```
2 → 3 → 4 → 5 → 6   (right-skewed — every node has only a right child)
```

### Initial State

```
queue = [(2, depth=1)]
```

---

### 🌀 Iteration 1 — Pop node 2

- `node = 2, depth = 1`
- Is leaf? Left=null, Right=3. **No** (has right child).
- Right child exists → push (3, 2). Left is null → skip.

```
queue = [(3, 2)]
```

---

### 🌀 Iteration 2 — Pop node 3

- `node = 3, depth = 2`
- Is leaf? Left=null, Right=4. **No.**
- Push (4, 3).

```
queue = [(4, 3)]
```

---

### 🌀 Iteration 3 — Pop node 4

- `node = 4, depth = 3`
- Is leaf? Left=null, Right=5. **No.**
- Push (5, 4).

```
queue = [(5, 4)]
```

---

### 🌀 Iteration 4 — Pop node 5

- `node = 5, depth = 4`
- Is leaf? Left=null, Right=6. **No.**
- Push (6, 5).

```
queue = [(6, 5)]
```

---

### 🌀 Iteration 5 — Pop node 6

- `node = 6, depth = 5`
- Is leaf? Left=null, Right=null. **YES! 🍃**
- **Return depth = 5** ✅

### Final Answer: **5** ✅

### Step-by-step Table

| Step | Popped | depth | Is Leaf? | Action | Queue after |
|------|--------|-------|----------|--------|-------------|
| 1 | 2 | 1 | No (right=3) | Push (3,2) | `[(3,2)]` |
| 2 | 3 | 2 | No (right=4) | Push (4,3) | `[(4,3)]` |
| 3 | 4 | 3 | No (right=5) | Push (5,4) | `[(5,4)]` |
| 4 | 5 | 4 | No (right=6) | Push (6,5) | `[(6,5)]` |
| 5 | 6 | 5 | **YES** | **Return 5** ✅ | — |

---

---

## Complexity Comparison

Let `n` = number of nodes in the tree, `h` = height of the tree.

| Approach | Time | Space | Notes |
|---|---|---|---|
| **BFS (Optimized)** | O(n) worst, **O(w)** avg stop-early | O(w) queue, `w` = max width | Stops at first leaf — much faster on balanced trees |
| **Recursive DFS (Brute Force)** | O(n) always | O(h) call stack | Visits every node even if shallow leaf found early |

> - `h` = O(log n) for balanced trees, O(n) for skewed trees.
> - `w` = O(n/2) for perfectly balanced trees (wide bottom level).
> - **BFS stop-early advantage:** In Example 1, BFS only visited 2 nodes (3 and 9). DFS visited all 11 call frames. For a large balanced tree, BFS wins significantly in practice.

---

## Edge Cases to Remember

| Input | Tree shape | Expected output |
|---|---|---|
| `root = null` | Empty tree | **0** |
| `root = [1]` | Single node (also a leaf) | **1** |
| `root = [1, 2]` | One left child — 2 is the only leaf | **2** |
| `root = [1, null, 2]` | One right child — 2 is the only leaf | **2** |
| Skewed (Example 2) | Every node has only one child | **n** (must traverse entire tree) |
| `root = [3, 9, 20]` | Balanced — 9 and 20 are leaves | **2** |

---

## Key Takeaways

1. **Minimum depth counts nodes** from root to the **nearest leaf** — not edges.
2. **The core trap:** A node with only one child is NOT a leaf. Using `min(left, right)` without checking null sides gives a wrong answer.
3. **The fix:** If one side is `null`, you are forced to go down the existing side — `return 1 + existing_side_depth`.
4. **BFS is the optimized approach:** It explores level by level and returns immediately at the first leaf. DFS always visits the full tree.
5. **BFS stores depth inside the queue** as `(node, depth)` pairs — no level-size snapshot needed (simpler than max depth BFS).
6. **Recursive DFS** follows the same post-order pattern as Maximum Depth, but with the added single-child check.
7. **Analogy:** Minimum depth = "find the lowest floor in the building where a room has no doors" — BFS finds it level by level without going to higher floors unnecessarily.
