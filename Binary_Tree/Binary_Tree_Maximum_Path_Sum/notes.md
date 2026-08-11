### [Binary Tree Maximum Path Sum: LeetCode 124](https://leetcode.com/problems/binary-tree-maximum-path-sum/description/)

---

## Understanding the Problem

We are given the `root` of a binary tree. We need to find the **maximum path sum** of any **non-empty** path in the tree.

**What is a "path"?**

A path is a sequence of nodes where each pair of adjacent nodes has a **parent-child** edge between them. A path:
- Can start and end at **any node** (doesn't have to start/end at the root or a leaf)
- Can go **up and then down** through a node (like an inverted "V" shape)
- Must contain **at least one node**
- **Cannot revisit** the same node twice

> [!IMPORTANT]
> The path does NOT need to pass through the root! It can be entirely in a subtree. Also, node values can be **negative**, so sometimes it's better to **skip** a subtree entirely.

### Key Constraints:
- Number of nodes: `[1, 3 × 10⁴]`
- Node values: `[-1000, 1000]`

---

## LeetCode Examples Explained

### Example 1: `root = [1, 2, 3]` → Output: `6`

```
    1
   / \
  2   3
```

All possible paths and their sums:

| Path | Sum |
|------|-----|
| `[1]` | 1 |
| `[2]` | 2 |
| `[3]` | 3 |
| `[2, 1]` | 3 |
| `[1, 3]` | 4 |
| `[2, 1, 3]` | **6** ← maximum! |

The path `2 → 1 → 3` gives the maximum sum of **6**. Notice how this path goes **up** from `2` to `1`, then **down** to `3` — forming an inverted "V" with node `1` as the turning point.

---

### Example 2: `root = [-10, 9, 20, null, null, 15, 7]` → Output: `42`

```
     -10
     / \
    9   20
       / \
      15   7
```

Some notable paths:

| Path | Sum |
|------|-----|
| `[9]` | 9 |
| `[15]` | 15 |
| `[20]` | 20 |
| `[15, 20, 7]` | **42** ← maximum! |
| `[9, -10, 20, 15]` | 34 |
| `[9, -10, 20, 7]` | 26 |

The path `15 → 20 → 7` gives the maximum sum of **42**. Notice that this path does NOT include the root `-10` — including the negative root would reduce the sum!

---

## Building Intuition Using an Example

Let's think about how to find the maximum path sum step by step, using Example 2:

```
     -10
     / \
    9   20
       / \
      15   7
```

### Key Observation 1: Every path has a "highest node"

Any path in a tree has a **topmost node** — the node where the path "bends" or "turns." This is the node that is closest to the root among all nodes in the path.

```
Path: 15 → 20 → 7

      20     ← highest node (turning point)
     / \
    15   7   ← path goes down left AND right from node 20
```

### Key Observation 2: At the turning point, the path splits into at most TWO sides

At the highest node, the path can:
1. Go down into the **left** subtree (or not)
2. Go down into the **right** subtree (or not)
3. But it can only go **straight down** on each side (no zig-zagging)

So the maximum path sum **through a given node** = `node.val + best downward path on left + best downward path on right`

### Key Observation 3: We can skip negative contributions

If the best downward path from a subtree is **negative**, we're better off NOT including that subtree at all (treat its contribution as 0).

```
     -10           For node -10:
     / \            - Best gain going down left = max(0, 9) = 9
    9   20          - Best gain going down right = max(0, 35) = 35
       / \          - Path through -10 = -10 + 9 + 35 = 34
      15   7        

But for node 20:
- Best gain going down left = max(0, 15) = 15
- Best gain going down right = max(0, 7) = 7
- Path through 20 = 20 + 15 + 7 = 42 ← BETTER!
```

### Key Observation 4: We need a "maxGain" helper

For each node, we need to know: **"What is the maximum sum I can gain by going downward from this node?"**

This is different from the path sum! The maxGain can only go in ONE direction (left OR right), because the parent needs to extend the path further up.

```
maxGain(20):
  - Going left: 20 + 15 = 35
  - Going right: 20 + 7 = 27
  - maxGain = max(35, 27) = 35

We return 35 to the parent (-10), because the parent can only 
use ONE arm from node 20, not both.
```

### The Algorithm Emerges

For **every node** in the tree:
1. Compute `maxGain` from left child (the best single-arm path going down left)
2. Compute `maxGain` from right child (the best single-arm path going down right)
3. The **path through this node** = `node.val + leftGain + rightGain`
4. Track the **global maximum** across all nodes

The answer is the maximum path sum found across all nodes.

---

## How did we arrive at the Brute Force approach?

### Step 1: What do we need?

For each node, we need the **maximum gain going downward** from its left and right children. This tells us the best "arm" we can extend on each side.

### Step 2: Write a `maxGain` function

```
function maxGain(node):
    if node is null → return 0
    leftGain  = max(0, maxGain(node.left))     // skip if negative
    rightGain = max(0, maxGain(node.right))    // skip if negative
    return node.val + max(leftGain, rightGain)  // go down ONE side only
```

### Step 3: The Brute Force idea

For **every node** in the tree:
1. Call `maxGain(node.left)` to get the best left arm
2. Call `maxGain(node.right)` to get the best right arm
3. Compute `pathSum = node.val + leftGain + rightGain`
4. Update global max

This is brute force because we call `maxGain()` separately for every node, causing **redundant** subtree traversals — the same nodes get visited over and over!

### Wait — why does `maxGain` pick ONE side, but `pathSum` uses BOTH sides?

This is a common point of confusion. They answer **two different questions:**

| | `maxGain` (Step 2) | `pathSum` (Step 3) |
|---|---|---|
| **Question it answers** | "If my parent wants to use me in their path, what's the best I can offer?" | "What's the best path that bends at me?" |
| **Formula** | `node + max(left, right)` — pick ONE arm | `node + left + right` — use BOTH arms |
| **Who uses the result?** | The **parent** node uses this value | We compare this against the **global maximum** |

**Think of it like a road:**

```
        Parent
       /
      5          ← You are node 5
     / \
    3   8        ← Your two children
```

**`maxGain(5)` — What can you offer to your parent?**

Your parent wants to build a path **through** you. But a path is a straight line — it can't fork. So your parent can only go through you and then down ONE of your children:

```
    Parent → 5 → 8     ✅ Valid path (straight line)
    Parent → 5 → 3     ✅ Valid path (straight line)
    Parent → 5 → 3
                 AND    ❌ INVALID! Path can't fork!
             5 → 8
```

So you tell your parent: "The best I can offer is `5 + max(3, 8) = 13`" (you pick the better arm).

**`pathSum` at node 5 — What if the path bends HERE?**

If node `5` is the **topmost node** (turning point) of the path, then the path goes down BOTH sides. No parent is involved — the path starts at `3`, goes up to `5`, then down to `8`:

```
    3 → 5 → 8     ✅ Valid path! (inverted V with 5 at the top)
    pathSum = 3 + 5 + 8 = 16
```

This is allowed because node `5` is the **highest point** — the path doesn't need to go any higher.

### But wait — if `pathSum` already uses both arms, why do we need `maxGain` at all?

Because **node 5 is not alone in the tree. It has a parent.** And the parent needs `maxGain` to compute **its own** `pathSum`.

Let's see what happens with a bigger tree:

```
        10         ← Parent of 5
       /
      5
     / \
    3   8
```

**At node 5, two things happen:**

**Thing 1: We check if node 5 is the best turning point**
- `pathSum = 3 + 5 + 8 = 16` → compare with global max ✅
- This uses BOTH arms. Done. We've checked node 5's best "inverted V" path.

**Thing 2: We tell our parent what we can offer**
- Parent `10` wants to build **its own** path. It needs to know: "What's the best path I can get going down through node 5?"
- Can we send `16` (both arms) to parent? **NO!** Because that would create:

```
    10 → 5 → 3
              AND     ❌ This is a FORK, not a path!
         5 → 8
```

- We can only send ONE arm: `maxGain(5) = 5 + max(3, 8) = 13`
- Now parent `10` can build its path: `10 + 13 = 23` (path: `8 → 5 → 10`)

**Thing 3: Parent 10 checks its own turning point**
- `pathSum at 10 = 10 + maxGain(left=5) + maxGain(right=...)`
- This is node 10's own "inverted V" check.

**See the chain?** Each node:
1. **Uses** `maxGain` from its children to compute its own `pathSum` (both arms → candidate answer)
2. **Returns** `maxGain` to its parent (one arm → so parent can compute ITS pathSum)

```
Node 3: has no children → maxGain = 3, pathSum = 3
Node 8: has no children → maxGain = 8, pathSum = 8
Node 5: USES maxGain(3) and maxGain(8) → pathSum = 3+5+8 = 16
         RETURNS maxGain = 5+8 = 13 to parent
Node 10: USES maxGain(5)=13 → pathSum = 10+13+... 
          RETURNS maxGain = 10+13 = 23 to its parent
```

> [!IMPORTANT]
> **`pathSum` is the ANSWER candidate** — "what's the best path if I'm the top?"
> **`maxGain` is a TOOL for the parent** — "what can I contribute to my parent's path?"
> 
> Without `maxGain`, the parent node has no way to know what the best downward path through its child is. The whole algorithm breaks.

---

## Brute Force Approach

### Why is it "brute force"?

For **each node**, we call `maxGain()` which traverses the entire subtree below it. Then we move to the next node and call `maxGain()` again — **re-traversing nodes we already visited!**

```
     -10         ← traverse(-10): calls maxGain(9) AND maxGain(20→15,7)
     / \            then traverse(9) and traverse(20)
    9   20       ← traverse(20): calls maxGain(15) and maxGain(7) AGAIN!
       / \          These were already computed inside traverse(-10)!
      15   7     ← same nodes visited MULTIPLE times
```

### Algorithm (Brute Force)

```
maxSum = -Infinity

function maxGain(node):
    if node is null → return 0
    leftGain  = max(0, maxGain(node.left))
    rightGain = max(0, maxGain(node.right))
    return node.val + max(leftGain, rightGain)

function traverse(node):
    if node is null → return

    leftGain  = max(0, maxGain(node.left))
    rightGain = max(0, maxGain(node.right))
    pathSum   = node.val + leftGain + rightGain
    maxSum    = max(maxSum, pathSum)

    traverse(node.left)
    traverse(node.right)

traverse(root)
return maxSum
```

**Why two functions?**
- `maxGain(node)` → returns the best **single-arm** path going downward (for the parent to use)
- `traverse(node)` → visits every node, computes the **two-arm** path through it, and updates the global max

### Code — Brute Force (JavaScript)

```javascript
var maxPathSum = function(root) {
    let maxSum = -Infinity;

    const maxGain = (node) => {
        if (node === null) return 0;
        let leftGain = Math.max(0, maxGain(node.left));
        let rightGain = Math.max(0, maxGain(node.right));
        return node.val + Math.max(leftGain, rightGain);
    };

    const traverse = (node) => {
        if (node === null) return;

        let leftGain = Math.max(0, maxGain(node.left));
        let rightGain = Math.max(0, maxGain(node.right));
        let pathSum = node.val + leftGain + rightGain;
        maxSum = Math.max(maxSum, pathSum);

        traverse(node.left);
        traverse(node.right);
    };

    traverse(root);
    return maxSum;
};
```

### Line-by-Line Code Explanation (Brute Force)

| Line | What it does |
|------|-------------|
| `let maxSum = -Infinity` | Initialize global max to negative infinity so any path sum will be larger |
| `const maxGain = (node) => {` | Helper function: returns the maximum sum of a path starting at `node` and going **downward** (one direction only) |
| `if (node === null) return 0` | Base case: null node contributes 0 to the path |
| `let leftGain = Math.max(0, maxGain(node.left))` | Best gain going down-left. If negative, we skip it (use 0 instead) |
| `let rightGain = Math.max(0, maxGain(node.right))` | Best gain going down-right. If negative, we skip it (use 0 instead) |
| `return node.val + Math.max(leftGain, rightGain)` | Return node's value plus the **better** of the two sides. We pick only ONE side because the parent needs to extend the path further |
| `const traverse = (node) => {` | Main function: visits every node and considers it as the "turning point" |
| `if (node === null) return` | Base case: nothing to do for null |
| `let leftGain = Math.max(0, maxGain(node.left))` | Compute best left arm by calling `maxGain` on left child — **this traverses the entire left subtree!** |
| `let rightGain = Math.max(0, maxGain(node.right))` | Compute best right arm by calling `maxGain` on right child — **traverses entire right subtree!** |
| `let pathSum = node.val + leftGain + rightGain` | Maximum path sum using BOTH arms through this node (the inverted "V" path) |
| `maxSum = Math.max(maxSum, pathSum)` | Update global maximum if this path is the best so far |
| `traverse(node.left)` | Recursively check all nodes in the left subtree as potential turning points |
| `traverse(node.right)` | Recursively check all nodes in the right subtree as potential turning points |
| `traverse(root)` | Start the traversal from the root |
| `return maxSum` | Return the global maximum path sum found |

---

## Dry Run (Brute Force): Example 1 — `root = [1, 2, 3]`

Expected answer: **6**

```
    1
   / \
  2   3
```

---

### 🟢 CALL: `traverse(1)` — checking the root

**Step 1: Compute `maxGain(1's left child)` = `maxGain(2)`**

- `maxGain(2)`:
  - `maxGain(null)` → 0, `maxGain(null)` → 0
  - `leftGain = max(0, 0) = 0`, `rightGain = max(0, 0) = 0`
  - return `2 + max(0, 0)` = **2**

**Step 2: Compute `maxGain(1's right child)` = `maxGain(3)`**

- `maxGain(3)`:
  - `maxGain(null)` → 0, `maxGain(null)` → 0
  - `leftGain = max(0, 0) = 0`, `rightGain = max(0, 0) = 0`
  - return `3 + max(0, 0)` = **3**

**Step 3: Compute path through node 1**

- `leftGain = max(0, 2) = 2`
- `rightGain = max(0, 3) = 3`
- `pathSum = 1 + 2 + 3 = 6`
- `maxSum = max(-∞, 6) = 6`

---

### 🟢 CALL: `traverse(2)` — checking left child

**Step 1: `maxGain(null)` = 0, `maxGain(null)` = 0**

- `leftGain = 0`, `rightGain = 0`
- `pathSum = 2 + 0 + 0 = 2`
- `maxSum = max(6, 2) = 6` (no change)

---

### 🟢 CALL: `traverse(3)` — checking right child

**Step 1: `maxGain(null)` = 0, `maxGain(null)` = 0**

- `leftGain = 0`, `rightGain = 0`
- `pathSum = 3 + 0 + 0 = 3`
- `maxSum = max(6, 3) = 6` (no change)

---

**Final answer: `maxSum = 6`** ✅

### 🔴 The wasted work in brute force

| Function call | Nodes visited by `maxGain` |
|---|---|
| `traverse(1)` calls `maxGain(2)` and `maxGain(3)` | visits 2, 3 → **2 nodes** |
| `traverse(2)` calls `maxGain(null)` twice | **0 nodes** |
| `traverse(3)` calls `maxGain(null)` twice | **0 nodes** |

Small tree so waste is minimal, but for larger trees it compounds to O(n²).

---

## Dry Run (Brute Force): Example 2 — `root = [-10, 9, 20, null, null, 15, 7]`

Expected answer: **42**

```
     -10
     / \
    9   20
       / \
      15   7
```

---

### 🟢 CALL: `traverse(-10)` — checking the root

**Computing `maxGain(9)`:**
- `maxGain(null)` → 0, `maxGain(null)` → 0
- return `9 + max(0, 0)` = **9**

**Computing `maxGain(20)`:**
- `maxGain(15)`:
  - `maxGain(null)` → 0, `maxGain(null)` → 0
  - return `15 + max(0, 0)` = **15**
- `maxGain(7)`:
  - `maxGain(null)` → 0, `maxGain(null)` → 0
  - return `7 + max(0, 0)` = **7**
- `leftGain = max(0, 15) = 15`, `rightGain = max(0, 7) = 7`
- return `20 + max(15, 7)` = **35**

**Path through node -10:**
- `leftGain = max(0, 9) = 9`
- `rightGain = max(0, 35) = 35`
- `pathSum = -10 + 9 + 35 = 34`
- `maxSum = max(-∞, 34) = 34`

---

### 🟢 CALL: `traverse(9)` — checking left child

- `maxGain(null)` = 0, `maxGain(null)` = 0
- `pathSum = 9 + 0 + 0 = 9`
- `maxSum = max(34, 9) = 34` (no change)

---

### 🟢 CALL: `traverse(20)` — checking right child

**Computing `maxGain(15)` AGAIN:** ⚠️ **(already computed above — wasted work!)**
- return **15**

**Computing `maxGain(7)` AGAIN:** ⚠️ **(already computed above — wasted work!)**
- return **7**

**Path through node 20:**
- `leftGain = max(0, 15) = 15`
- `rightGain = max(0, 7) = 7`
- `pathSum = 20 + 15 + 7 = 42`
- `maxSum = max(34, 42) = 42` ✅ **New maximum!**

---

### 🟢 CALL: `traverse(15)` — leaf node

- `pathSum = 15 + 0 + 0 = 15`
- `maxSum = max(42, 15) = 42` (no change)

---

### 🟢 CALL: `traverse(7)` — leaf node

- `pathSum = 7 + 0 + 0 = 7`
- `maxSum = max(42, 7) = 42` (no change)

---

**Final answer: `maxSum = 42`** ✅

### 🔴 Wasted work summary

| Function call | Nodes visited by `maxGain` |
|---|---|
| `traverse(-10)` calls `maxGain` | visits 9, 20, 15, 7 → **4 nodes** |
| `traverse(9)` calls `maxGain` | **0 nodes** (null children) |
| `traverse(20)` calls `maxGain` | visits 15, 7 → **2 nodes** (already visited above!) |
| `traverse(15)` calls `maxGain` | **0 nodes** |
| `traverse(7)` calls `maxGain` | **0 nodes** |

**Total `maxGain` visits: 6** for a tree of 5 nodes. Nodes 15 and 7 were visited twice!

---

## Time and Space Complexity (Brute Force)

### Time Complexity: O(n²)

**Why O(n²)?**
- `traverse()` visits every node → **n nodes**
- At each node, `maxGain()` traverses the subtree below → **up to O(n) per call**
- Total work = n × O(n) = **O(n²)**

**Worst case (skewed tree):**

```
    1
     \
      2
       \
        3
         \
          4
```

| `traverse` call | `maxGain` traverses | Nodes visited |
|---|---|---|
| `traverse(1)` | 2→3→4 | 3 |
| `traverse(2)` | 3→4 | 2 |
| `traverse(3)` | 4 | 1 |
| `traverse(4)` | (null) | 0 |

Total = 3 + 2 + 1 + 0 = **6** = n(n-1)/2 = **O(n²)**

### Space Complexity: O(n)

- **Recursion stack:** O(h) where h = height of tree
  - Balanced tree: h = log n → O(log n)
  - Skewed tree: h = n → O(n)
- **No extra data structures**
- **Total: O(n)** in worst case

---

---

## Optimized Approach: Single-Pass DFS (Bottom-Up)

### Why is the brute force slow?

In brute force, `traverse()` visits every node and calls `maxGain()` at each one. But `maxGain()` traverses the subtree below — causing the same nodes to be visited repeatedly.

| Approach | What happens at each node |
|---|---|
| **Brute Force** | `traverse` visits node + `maxGain` traverses its subtree separately → O(n) per node |
| **Optimized** | Compute maxGain AND update global max **at the same time** → O(1) per node |

### The Key Insight

Instead of computing `maxGain` and updating the global max **separately**, we can do **both at the same time** in a single DFS:

1. Recursively get `maxGain` from left child
2. Recursively get `maxGain` from right child
3. **While we have both values**, compute the path through this node and update the global max
4. Return the single-arm `maxGain` to the parent

**The trick:** The `maxGain` function already visits every node bottom-up. We simply **add one line** to update the global max at each node — no extra traversal needed!

### Algorithm (Optimized — Single Pass)

```
maxSum = -Infinity

function maxGain(node):
    if node is null → return 0

    leftGain  = max(0, maxGain(node.left))
    rightGain = max(0, maxGain(node.right))

    // KEY LINE: update global max with path through this node
    currentPathSum = node.val + leftGain + rightGain
    maxSum = max(maxSum, currentPathSum)

    // Return single-arm gain to parent
    return node.val + max(leftGain, rightGain)

maxGain(root)
return maxSum
```

> [!TIP]
> **The difference from brute force:** In brute force, we had two separate functions (`traverse` + `maxGain`). In the optimized version, we merge them into ONE function that does both jobs simultaneously. Each node is visited exactly once!

### Why is this better?

- We visit **each node exactly once** — no repeated `maxGain` calculations
- At each node we do O(1) work (a few comparisons and additions)
- Total: **O(n)** instead of O(n²)

### Code — Optimized (JavaScript)

```javascript
var maxPathSum = function(root) {
    let maxSum = -Infinity;

    const maxGain = (node) => {
        if (node === null) return 0;

        let leftGain = Math.max(0, maxGain(node.left));
        let rightGain = Math.max(0, maxGain(node.right));

        let currentPathSum = node.val + leftGain + rightGain;
        maxSum = Math.max(maxSum, currentPathSum);

        return node.val + Math.max(leftGain, rightGain);
    };

    maxGain(root);
    return maxSum;
};
```

### Line-by-Line Code Explanation (Optimized)

| Line | What it does |
|------|-------------|
| `let maxSum = -Infinity` | Initialize global max to negative infinity so any path sum will be larger |
| `const maxGain = (node) => {` | Single function that computes max downward gain AND updates global max |
| `if (node === null) return 0` | Base case: null node contributes 0 gain |
| `let leftGain = Math.max(0, maxGain(node.left))` | Recursively get the best gain going down-left. If negative, skip it (use 0). **This also updates maxSum for all nodes in the left subtree!** |
| `let rightGain = Math.max(0, maxGain(node.right))` | Recursively get the best gain going down-right. If negative, skip it (use 0). **This also updates maxSum for all nodes in the right subtree!** |
| `let currentPathSum = node.val + leftGain + rightGain` | The maximum path sum using BOTH arms through this node (the inverted "V" path) |
| `maxSum = Math.max(maxSum, currentPathSum)` | **KEY LINE:** Update global max if this "bending" path is the best so far. This is the line that makes the optimized approach work — we check the path at every node during the same traversal! |
| `return node.val + Math.max(leftGain, rightGain)` | Return only the **single-arm** gain to the parent. The parent can only extend the path in ONE direction from this node, so we return the better of the two sides |
| `maxGain(root)` | Start the single-pass DFS from root |
| `return maxSum` | Return the global maximum path sum found |

### Why do we return `node.val + max(leftGain, rightGain)` instead of `node.val + leftGain + rightGain`?

This is a critical distinction:

```
        1          Path through node 1 using BOTH arms: 2 → 1 → 3 (sum = 6)
       / \         This is checked for global max ✅
      2   3
```

But when node `1`'s parent wants to use node `1` in its path, the path can only go **straight through** — it can't branch:

```
        0
       /
      1          If we returned 1+2+3=6 to node 0, the path would be:
     / \         0 → 1 → 2 AND 0 → 1 → 3 (this branches! not a valid path!)
    2   3
```

A valid path must be a **sequence** (no branching). So we can only pick ONE arm:
- `1 + max(2, 3) = 4` → path `3 → 1` goes up to parent → `3 → 1 → 0`

---

## Dry Run (Optimized): Example 1 — `root = [1, 2, 3]`

Expected answer: **6**

```
    1
   / \
  2   3
```

`maxSum = -∞`

---

### 🟢 CALL 1: `maxGain(1)` — start at root

- Node `1` is NOT null
- Go left → need `maxGain(2)`

---

### 🟢 CALL 2: `maxGain(2)` — left child of root

- Node `2` is NOT null
- Go left → `maxGain(null)` → returns **0**
- `leftGain = max(0, 0) = 0`
- Go right → `maxGain(null)` → returns **0**
- `rightGain = max(0, 0) = 0`
- `currentPathSum = 2 + 0 + 0 = 2`
- `maxSum = max(-∞, 2) = 2`
- return `2 + max(0, 0)` = **2**

---

### ⬅️ Back to CALL 1: `maxGain(1)`

- `leftGain = max(0, 2) = 2` ✅
- Go right → need `maxGain(3)`

---

### 🟢 CALL 3: `maxGain(3)` — right child of root

- Node `3` is NOT null
- Go left → `maxGain(null)` → returns **0**
- `leftGain = max(0, 0) = 0`
- Go right → `maxGain(null)` → returns **0**
- `rightGain = max(0, 0) = 0`
- `currentPathSum = 3 + 0 + 0 = 3`
- `maxSum = max(2, 3) = 3`
- return `3 + max(0, 0)` = **3**

---

### ⬅️ Back to CALL 1: `maxGain(1)`

- `leftGain = 2` (from node 2)
- `rightGain = max(0, 3) = 3` (from node 3)
- `currentPathSum = 1 + 2 + 3 = 6`
- `maxSum = max(3, 6) = 6` ✅ **New maximum!**
- return `1 + max(2, 3)` = **4** (returned to caller, but we don't use it)

---

### Final: `maxSum = 6` ✅

### Summary of all calls (Example 1)

| Call | Node | leftGain | rightGain | currentPathSum | maxSum after | Returns |
|------|------|----------|-----------|----------------|--------------|---------|
| 2 | 2 | 0 | 0 | 2 | 2 | 2 |
| 3 | 3 | 0 | 0 | 3 | 3 | 3 |
| 1 | 1 | 2 | 3 | 6 | **6** | 4 |

**Total nodes visited: 3** (each node exactly once!) vs potentially more in brute force.

---

## Dry Run (Optimized): Example 2 — `root = [-10, 9, 20, null, null, 15, 7]`

Expected answer: **42**

```
     -10
     / \
    9   20
       / \
      15   7
```

`maxSum = -∞`

---

### 🟢 CALL 1: `maxGain(-10)` — start at root

- Node `-10` is NOT null
- Go left → need `maxGain(9)`

---

### 🟢 CALL 2: `maxGain(9)` — left child of root

- Node `9` is NOT null
- Go left → `maxGain(null)` → 0
- `leftGain = max(0, 0) = 0`
- Go right → `maxGain(null)` → 0
- `rightGain = max(0, 0) = 0`
- `currentPathSum = 9 + 0 + 0 = 9`
- `maxSum = max(-∞, 9) = 9`
- return `9 + max(0, 0)` = **9**

---

### ⬅️ Back to CALL 1: `maxGain(-10)`

- `leftGain = max(0, 9) = 9` ✅
- Go right → need `maxGain(20)`

---

### 🟢 CALL 3: `maxGain(20)` — right child of root

- Node `20` is NOT null
- Go left → need `maxGain(15)`

---

### 🟢 CALL 4: `maxGain(15)` — left child of 20

- Node `15` is NOT null
- Go left → `maxGain(null)` → 0
- `leftGain = max(0, 0) = 0`
- Go right → `maxGain(null)` → 0
- `rightGain = max(0, 0) = 0`
- `currentPathSum = 15 + 0 + 0 = 15`
- `maxSum = max(9, 15) = 15`
- return `15 + max(0, 0)` = **15**

---

### ⬅️ Back to CALL 3: `maxGain(20)`

- `leftGain = max(0, 15) = 15` ✅
- Go right → need `maxGain(7)`

---

### 🟢 CALL 5: `maxGain(7)` — right child of 20

- Node `7` is NOT null
- Go left → `maxGain(null)` → 0
- `leftGain = max(0, 0) = 0`
- Go right → `maxGain(null)` → 0
- `rightGain = max(0, 0) = 0`
- `currentPathSum = 7 + 0 + 0 = 7`
- `maxSum = max(15, 7) = 15` (no change)
- return `7 + max(0, 0)` = **7**

---

### ⬅️ Back to CALL 3: `maxGain(20)`

- `leftGain = 15` (from node 15)
- `rightGain = max(0, 7) = 7` (from node 7)
- `currentPathSum = 20 + 15 + 7 = 42`
- `maxSum = max(15, 42) = 42` ✅ **New maximum!**
- return `20 + max(15, 7)` = **35**

---

### ⬅️ Back to CALL 1: `maxGain(-10)`

- `leftGain = 9` (from node 9)
- `rightGain = max(0, 35) = 35` (from node 20)
- `currentPathSum = -10 + 9 + 35 = 34`
- `maxSum = max(42, 34) = 42` (no change — 42 is still the best!)
- return `-10 + max(9, 35)` = **25** (returned to caller, but unused)

---

### Final: `maxSum = 42` ✅

### Summary of all calls (Example 2)

| Call | Node | leftGain | rightGain | currentPathSum | maxSum after | Returns |
|------|------|----------|-----------|----------------|--------------|---------|
| 2 | 9 | 0 | 0 | 9 | 9 | 9 |
| 4 | 15 | 0 | 0 | 15 | 15 | 15 |
| 5 | 7 | 0 | 0 | 7 | 15 | 7 |
| 3 | **20** | **15** | **7** | **42** | **42** | 35 |
| 1 | -10 | 9 | 35 | 34 | 42 | 25 |

**Total nodes visited: 5** (each node exactly once!)

> 💡 Notice how node `20` produced the maximum path `15 → 20 → 7 = 42`. The root `-10` couldn't beat it because its negative value dragged the sum down to 34. The optimized approach found this in a single pass!

---

## Dry Run (Optimized): Example 3 — `pathSum` vs `maxGain` at every node

The previous dry runs showed the full call stack. This one focuses **only** on how `currentPathSum` (both arms) and `return` (one arm) differ at each node — and why.

```
      1
     / \
    4   5
   / \
  2   3
```

`maxSum = -∞`

---

**Node 2 (leaf):**

| What | Formula | Value | Why |
|------|---------|-------|-----|
| leftGain | `max(0, maxGain(null))` | 0 | No left child |
| rightGain | `max(0, maxGain(null))` | 0 | No right child |
| **pathSum** | `2 + 0 + 0` | **2** | "Best path if I'm the top" → compare with `maxSum` |
| **return (maxGain)** | `2 + max(0, 0)` | **2** | "Best I can offer to my parent (node 4)" |

Here pathSum = maxGain = **2** (same, because there's only one arm — no choice to make).

`maxSum = max(-∞, 2) = 2`

---

**Node 3 (leaf):**

| What | Formula | Value | Why |
|------|---------|-------|-----|
| leftGain | `max(0, maxGain(null))` | 0 | No left child |
| rightGain | `max(0, maxGain(null))` | 0 | No right child |
| **pathSum** | `3 + 0 + 0` | **3** | "Best path if I'm the top" → compare with `maxSum` |
| **return (maxGain)** | `3 + max(0, 0)` | **3** | "Best I can offer to my parent (node 4)" |

Again pathSum = maxGain = **3** (leaf node, same reason).

`maxSum = max(2, 3) = 3`

---

**Node 4 (has two children) — ⭐ THIS IS WHERE THE DIFFERENCE MATTERS:**

| What | Formula | Value | Why |
|------|---------|-------|-----|
| leftGain | `max(0, return from node 2)` | 2 | Node 2 returned 2 |
| rightGain | `max(0, return from node 3)` | 3 | Node 3 returned 3 |
| **pathSum** | `4 + 2 + 3` | **9** | BOTH arms! Path = `2 → 4 → 3` (inverted V, node 4 is the top) |
| **return (maxGain)** | `4 + max(2, 3)` | **7** | ONE arm only! Returns `4 + 3 = 7` (picks right arm, drops left) |

**pathSum (9) ≠ return (7)** — Here's why:

```
pathSum = 9 answers: "What if node 4 is the TURNING POINT?"
Path: 2 → 4 → 3  (uses both arms, valid inverted V)
We compare 9 against maxSum ✅

return = 7 answers: "What can node 4 offer to its parent (node 1)?"
Path for parent: ... → 1 → 4 → 3  (parent goes through 4 and down the BETTER arm)
```

Why can't we return 9 to the parent? Because that would mean:

```
    1 → 4 → 2
             AND    ❌ FORK! Not a valid path!
        4 → 3
```

A path can't split into two directions. So we DROP the weaker arm (2) and only offer `4 + 3 = 7`.

`maxSum = max(3, 9) = 9`

---

**Node 5 (leaf, right child of root):**

| What | Formula | Value | Why |
|------|---------|-------|-----|
| **pathSum** | `5 + 0 + 0` | **5** | Just itself |
| **return (maxGain)** | `5 + max(0, 0)` | **5** | Offers 5 to parent (node 1) |

`maxSum = max(9, 5) = 9` (no change)

---

**Node 1 (root) — uses maxGain from children:**

| What | Formula | Value | Why |
|------|---------|-------|-----|
| leftGain | `max(0, return from node 4)` | **7** | Node 4 returned 7 (NOT 9!) |
| rightGain | `max(0, return from node 5)` | 5 | Node 5 returned 5 |
| **pathSum** | `1 + 7 + 5` | **13** | BOTH arms! Path = `3 → 4 → 1 → 5` |
| **return (maxGain)** | `1 + max(7, 5)` | **8** | ONE arm (for parent, but root has no parent) |

`maxSum = max(9, 13) = 13`

---

**Final answer: `maxSum = 13`** (path: `3 → 4 → 1 → 5`)

### Summary table — pathSum vs return at every node

| Node | leftGain | rightGain | pathSum (BOTH arms) | return/maxGain (ONE arm) | Same? |
|------|----------|-----------|---------------------|--------------------------|-------|
| 2 | 0 | 0 | 2 | 2 | ✅ Yes (leaf) |
| 3 | 0 | 0 | 3 | 3 | ✅ Yes (leaf) |
| **4** | **2** | **3** | **9** | **7** | **❌ No!** |
| 5 | 0 | 0 | 5 | 5 | ✅ Yes (leaf) |
| **1** | **7** | **5** | **13** | **8** | **❌ No!** |

> [!NOTE]
> **They only differ when a node has gains from BOTH sides (both leftGain > 0 and rightGain > 0).**
> - `pathSum` uses BOTH → bigger number → we check it against global max
> - `return` picks ONE → smaller number → this is what the parent receives
> 
> **At leaf nodes** (no children), both values are always the same because there's nothing to choose between.
> 
> **At internal nodes with two positive children**, pathSum > return because pathSum includes both arms while return drops the weaker arm.

---

## Time and Space Complexity (Optimized)

### Time Complexity: O(n)

**Why O(n)?**
- Single DFS traversal visits each node **exactly once**
- At each node, we do O(1) work: two comparisons, two additions, one max update
- Total: n nodes × O(1) work = **O(n)**

**Comparison with brute force:**

| | Brute Force | Optimized |
|---|---|---|
| Node visits | Each node visited multiple times | Each node visited exactly once |
| Per-node work | O(n) — `maxGain` traverses subtree | O(1) — just arithmetic |
| Total | O(n²) | **O(n)** |

### Space Complexity: O(n)

- **Recursion stack:** O(h) where h = height of tree
  - Balanced tree: h = log n → O(log n)
  - Skewed tree: h = n → O(n)
- **No extra data structures** — just one global variable `maxSum`
- **Total: O(n)** in worst case (skewed tree)

---

## Complexity Comparison — All Approaches

| Approach | Time Complexity | Space Complexity |
|---|---|---|
| Brute Force (traverse + separate maxGain) | O(n²) | O(n) |
| **Optimized (Single-Pass DFS)** | **O(n)** | **O(n)** |

> Where `n` = total number of nodes in the tree.

**Why brute force is O(n²):**
- `traverse()` visits every node → O(n) calls
- Each call computes `maxGain()` → traverses the subtree → up to O(n) per call
- Worst case (skewed tree): n + (n-1) + (n-2) + ... + 1 = **O(n²)**

**Why optimized is O(n):**
- Single DFS traversal visits each node **exactly once**
- At each node, we do O(1) work (arithmetic + max comparison)
- Total: **O(n)**

---

### Summary: The Core Idea

| Concept | Explanation |
|---|---|
| **Problem** | Find the maximum sum path in a binary tree (path can start/end anywhere) |
| **Key insight** | Every path has a "highest node" where it bends. At that node, path = node + left arm + right arm |
| **maxGain** | Maximum sum going **downward** from a node (single arm). Skip negative subtrees with `max(0, ...)` |
| **Return vs Update** | Return single-arm gain to parent, but **update global max** with two-arm path |
| **Brute Force** | Two separate functions: `traverse` visits every node + `maxGain` traverses subtree → O(n²) |
| **Optimized** | Merge into one function: compute maxGain AND update global max simultaneously → O(n) |
| **Key difference** | Brute force has redundant subtree traversals; optimized visits each node exactly once |