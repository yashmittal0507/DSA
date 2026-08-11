### [Count Good Nodes in Binary Tree: LeetCode 1448](https://leetcode.com/problems/count-good-nodes-in-binary-tree/)

---

## Understanding the Problem

We are given the `root` of a binary tree. A node X in the tree is called **"good"** if in the path from root to X there are **no nodes with a value greater than X**.

In simpler words: A node is good if its value is **greater than or equal to the maximum value** of all nodes that appear before it on the path from root to that node.

> [!IMPORTANT]
> The root node is **always** a good node — the path from root to itself contains only itself, so no node can be greater than it.

---

## LeetCode Examples Explained

### Example 1: `root = [3,1,4,3,null,1,5]` → Output: `4`

```
        3
       / \
      1   4
     /   / \
    3   1   5
```

Let's check each node:

| Node | Path from root | Max on path | node.val >= max? | Good? |
|------|---------------|-------------|-----------------|-------|
| 3 (root) | [3] | 3 | 3 >= 3 ✅ | Yes |
| 1 | [3, 1] | 3 | 1 >= 3 ❌ | No |
| 4 | [3, 4] | 4 | 4 >= 4 ✅ | Yes |
| 3 | [3, 1, 3] | 3 | 3 >= 3 ✅ | Yes |
| 1 | [3, 4, 1] | 4 | 1 >= 4 ❌ | No |
| 5 | [3, 4, 5] | 5 | 5 >= 5 ✅ | Yes |

Good nodes: root(3), 4, left-left(3), 5 → **4 good nodes**

### Example 2: `root = [3,3,null,4,2]` → Output: `3`

```
      3
     /
    3
   / \
  4   2
```

| Node | Path from root | Max on path | node.val >= max? | Good? |
|------|---------------|-------------|-----------------|-------|
| 3 (root) | [3] | 3 | 3 >= 3 ✅ | Yes |
| 3 | [3, 3] | 3 | 3 >= 3 ✅ | Yes |
| 4 | [3, 3, 4] | 4 | 4 >= 4 ✅ | Yes |
| 2 | [3, 3, 2] | 3 | 2 >= 3 ❌ | No |

Good nodes: root(3), 3, 4 → **3 good nodes**

### Example 3: `root = [1]` → Output: `1`

```
    1
```

Only the root. Path = [1], max = 1, 1 >= 1 ✅ → **1 good node**

---

## Building Intuition Using Example 1

Let's think step by step using `root = [3,1,4,3,null,1,5]`:

```
        3
       / \
      1   4
     /   / \
    3   1   5
```

**Step 1: What makes a node "good"?**

A node is good if no ancestor on its path from root has a value **strictly greater** than the node. Another way: `node.val >= maximum value seen so far on the path from root`.

**Step 2: Let's trace manually — what info do we need at each node?**

```
At root (3): No ancestors. max so far = -∞.  3 >= -∞ → GOOD ✅, count = 1
  Go left to 1:  max so far = 3.  1 >= 3? NO ❌, count stays 1
    Go left to 3: max so far = 3.  3 >= 3? YES ✅, count = 2
  Go right to 4: max so far = 3.  4 >= 3? YES ✅, count = 3
    Go left to 1: max so far = 4.  1 >= 4? NO ❌, count stays 3
    Go right to 5: max so far = 4.  5 >= 4? YES ✅, count = 4
```

**Step 3: What do we need to carry as we go deeper?**

At each node, we only need the **maximum value seen so far** on the path from root. We don't need the entire path — just the max!

- If `node.val >= maxSoFar` → it's good → also update `maxSoFar` to `node.val`
- If `node.val < maxSoFar` → not good → `maxSoFar` stays the same

**Step 4: This is a top-down DFS!**

We pass `maxSoFar` **downward** from parent to child. At each node:
1. Check if `node.val >= maxSoFar` → if yes, increment count
2. Update `maxSoFar = max(maxSoFar, node.val)` for children
3. Recurse on left and right children

**This directly gives us our optimized approach!**

But what if instead of carrying just the max, we carried the **entire path** as an array and computed the max at each node by scanning the whole array? That would give us the brute force approach — **same logic, more work!**

---

---

## Optimized Approach (Recursive — Top-Down DFS carrying maxSoFar)

### The Idea

From our intuition above: instead of storing the entire path, just carry the **maximum value seen so far** as we DFS. At each node, compare `node.val` with `maxSoFar`. This avoids recomputing the max from an array every time.

### Algorithm (Optimized)

```
function dfs(node, maxSoFar):
    if node is null → return 0

    count = 0
    if node.val >= maxSoFar:
        count = 1                              // this node is good

    maxSoFar = max(maxSoFar, node.val)         // update max for children

    count += dfs(node.left, maxSoFar)          // count good nodes in left subtree
    count += dfs(node.right, maxSoFar)         // count good nodes in right subtree

    return count

function goodNodes(root):
    return dfs(root, -Infinity)                // start with -Infinity so root is always good
```

### Code — Optimized (JavaScript)

```javascript
var goodNodes = function(root) {
    const dfs = (node, maxSoFar) => {               // DFS helper carrying the max value on path from root
        if (node === null) return 0;                 // base case: null node contributes 0 good nodes

        let count = 0;                               // count of good nodes in this subtree
        if (node.val >= maxSoFar) {                  // is current node's value >= all ancestors on the path?
            count = 1;                               // yes — it's a good node, count it
        }

        maxSoFar = Math.max(maxSoFar, node.val);    // update max for children (even if node isn't good, its value matters)

        count += dfs(node.left, maxSoFar);           // add good nodes from left subtree
        count += dfs(node.right, maxSoFar);          // add good nodes from right subtree

        return count;                                // return total good nodes in this subtree
    };

    return dfs(root, -Infinity);                     // start DFS with -Infinity so root is always good
};
```

**Line-by-line explanation:**

| Line | What it does |
|------|-------------|
| `const dfs = (node, maxSoFar) => {` | DFS helper that carries just the **maximum value** seen on the path from root to current node |
| `if (node === null) return 0` | Base case: null node has 0 good nodes |
| `let count = 0` | Initialize good node count for this subtree |
| `if (node.val >= maxSoFar)` | Is this node's value >= the maximum of all ancestors? If yes → it's a good node |
| `count = 1` | This node is good — count it as 1 |
| `maxSoFar = Math.max(maxSoFar, node.val)` | Update the max for children. Even if current node isn't good, its value could be the new max for descendants |
| `count += dfs(node.left, maxSoFar)` | Add good node count from left subtree |
| `count += dfs(node.right, maxSoFar)` | Add good node count from right subtree |
| `return count` | Return total good nodes (this node + left subtree + right subtree) |
| `return dfs(root, -Infinity)` | Start DFS. `-Infinity` ensures root is always good (any value >= -Infinity) |

### Alternative: Using an External Count Variable

Instead of **returning** the count from each recursive call, we can declare `count` **outside** the DFS function and increment it as a side effect:

```javascript
var goodNodes = function(root) {
    let count = 0;                                       // count lives OUTSIDE dfs

    const dfs = (node, maxSoFar) => {                    // dfs now returns nothing (void)
        if (node === null) return;                       // base case: just return, no value needed

        if (node.val >= maxSoFar) {                      // is this node good?
            count++;                                     // directly increment the outer variable
        }

        maxSoFar = Math.max(maxSoFar, node.val);        // update max for children
        dfs(node.left, maxSoFar);                        // recurse left (no need to capture return value)
        dfs(node.right, maxSoFar);                       // recurse right
    };

    dfs(root, -Infinity);                                // kick off DFS
    return count;                                        // return the accumulated count
};
```

**Line-by-line explanation:**

| Line | What it does |
|------|-------------|
| `let count = 0` | Declare count **outside** dfs — the inner function "closes over" this variable (closure) |
| `const dfs = (node, maxSoFar) => {` | DFS helper — same params, but now returns **nothing** |
| `if (node === null) return` | Base case: just return (no `return 0` needed since we're not returning counts) |
| `if (node.val >= maxSoFar)` | Check if current node is good |
| `count++` | Directly increment the outer `count` — this works because `dfs` is a closure over `count` |
| `maxSoFar = Math.max(...)` | Update max for children (same as before) |
| `dfs(node.left, maxSoFar)` | Recurse left — no need to add its return value since `count` is updated inside |
| `dfs(node.right, maxSoFar)` | Recurse right |
| `return count` | After DFS finishes, `count` holds the total number of good nodes |

**How is this different from the functional approach above?**

| Aspect | Functional (return count) | External variable |
|--------|--------------------------|-------------------|
| DFS returns | Number (count of good nodes) | Nothing (void) |
| How count grows | Each call returns its subtree count; parent adds them | `count++` mutates outer variable directly |
| Side effects | None — pure function | Yes — mutates `count` |
| Complexity | Same O(n) time, O(h) space | Same O(n) time, O(h) space |

> [!NOTE]
> `count` is a plain `let` variable, not wrapped in an array. This works because `dfs` is defined inside `goodNodes` and **closes over** `count`. The closure gives `dfs` direct access to read and modify `count`. No need for `count = [0]` trick here.

---

### Why does `maxSoFar` not need backtracking?

`maxSoFar` is a **number** (primitive type in JavaScript). When we pass it to `dfs(node.left, maxSoFar)`, the child gets its **own copy**. The parent's `maxSoFar` is never modified. Primitives are passed by value — each recursive call has its own independent copy.

```
dfs(node=3, maxSoFar=-∞)
  maxSoFar = max(-∞, 3) = 3
  dfs(node=1, maxSoFar=3)       ← child gets a COPY of 3
    maxSoFar = max(3, 1) = 3    ← only changes THIS frame's copy
  ← back here, maxSoFar is STILL 3 (parent's copy was never touched)
  dfs(node=4, maxSoFar=3)       ← also gets parent's original 3
```

---

## Dry Run (Optimized): Example 1 — `root = [3,1,4,3,null,1,5]`

Expected answer: `4`

```
        3
       / \
      1   4
     /   / \
    3   1   5
```

---

### 🟢 CALL 1: `dfs(3, -Infinity)`

- Node `3` is NOT null
- `3 >= -Infinity` → **YES, GOOD!** → `count = 1`
- `maxSoFar = max(-Infinity, 3) = 3`
- Recurse left: `dfs(1, 3)`, then right: `dfs(4, 3)`

---

### 🟢 CALL 2: `dfs(1, 3)` — left child of root

- Node `1` is NOT null
- `1 >= 3` → **NO, NOT GOOD** → `count = 0`
- `maxSoFar = max(3, 1) = 3` (unchanged)
- Recurse left: `dfs(3, 3)`, right: `dfs(null, 3)`

---

### 🟢 CALL 3: `dfs(3, 3)` — left child of node 1

- Node `3` is NOT null
- `3 >= 3` → **YES, GOOD!** → `count = 1`
- `maxSoFar = max(3, 3) = 3`
- Recurse left: `dfs(null, 3)` → returns `0`
- Recurse right: `dfs(null, 3)` → returns `0`
- `count = 1 + 0 + 0 = 1`
- **return 1**

---

### 🟢 CALL 4: `dfs(null, 3)` — right child of node 1

- Node is `null` → **return 0**

---

### ⬅️ Back to CALL 2: `dfs(1, 3)`

- Left returned `1`, right returned `0`
- `count = 0 + 1 + 0 = 1`
- **return 1**

---

### 🟢 CALL 5: `dfs(4, 3)` — right child of root

- Node `4` is NOT null
- `4 >= 3` → **YES, GOOD!** → `count = 1`
- `maxSoFar = max(3, 4) = 4`
- Recurse left: `dfs(1, 4)`, right: `dfs(5, 4)`

---

### 🟢 CALL 6: `dfs(1, 4)` — left child of node 4

- Node `1` is NOT null
- `1 >= 4` → **NO, NOT GOOD** → `count = 0`
- `maxSoFar = max(4, 1) = 4`
- Recurse left: `dfs(null, 4)` → returns `0`
- Recurse right: `dfs(null, 4)` → returns `0`
- `count = 0 + 0 + 0 = 0`
- **return 0**

---

### 🟢 CALL 7: `dfs(5, 4)` — right child of node 4

- Node `5` is NOT null
- `5 >= 4` → **YES, GOOD!** → `count = 1`
- `maxSoFar = max(4, 5) = 5`
- Recurse left: `dfs(null, 5)` → returns `0`
- Recurse right: `dfs(null, 5)` → returns `0`
- `count = 1 + 0 + 0 = 1`
- **return 1**

---

### ⬅️ Back to CALL 5: `dfs(4, 3)`

- Left returned `0`, right returned `1`
- `count = 1 + 0 + 1 = 2`
- **return 2**

---

### ⬅️ Back to CALL 1: `dfs(3, -Infinity)`

- Left returned `1`, right returned `2`
- `count = 1 + 1 + 2 = 4`
- **return 4**

---

**Final result: `4`** ✅

### Summary of all calls (Example 1)

| Call | Node | maxSoFar (in) | node >= max? | Good? | Left ret | Right ret | Returns |
|------|------|--------------|-------------|-------|---------|----------|---------|
| 1 | 3 | -∞ | 3 >= -∞ ✅ | Yes | 1 | 2 | **4** |
| 2 | 1 | 3 | 1 >= 3 ❌ | No | 1 | 0 | **1** |
| 3 | 3 | 3 | 3 >= 3 ✅ | Yes | 0 | 0 | **1** |
| 4 | null | 3 | — | — | — | — | **0** |
| 5 | 4 | 3 | 4 >= 3 ✅ | Yes | 0 | 1 | **2** |
| 6 | 1 | 4 | 1 >= 4 ❌ | No | 0 | 0 | **0** |
| 7 | 5 | 4 | 5 >= 4 ✅ | Yes | 0 | 0 | **1** |

---

## Dry Run (Optimized): Example 2 — `root = [3,3,null,4,2]`

Expected answer: `3`

```
      3
     /
    3
   / \
  4   2
```

---

### 🟢 CALL 1: `dfs(3, -Infinity)`

- `3 >= -Infinity` → **GOOD** → `count = 1`
- `maxSoFar = 3`
- Recurse left: `dfs(3, 3)`, right: `dfs(null, 3)`

---

### 🟢 CALL 2: `dfs(3, 3)` — left child of root

- `3 >= 3` → **GOOD** → `count = 1`
- `maxSoFar = 3`
- Recurse left: `dfs(4, 3)`, right: `dfs(2, 3)`

---

### 🟢 CALL 3: `dfs(4, 3)` — left child of node 3

- `4 >= 3` → **GOOD** → `count = 1`
- `maxSoFar = 4`
- Both children null → 0 + 0
- `count = 1`, **return 1**

---

### 🟢 CALL 4: `dfs(2, 3)` — right child of node 3

- `2 >= 3` → **NOT GOOD** → `count = 0`
- `maxSoFar = 3`
- Both children null → 0 + 0
- `count = 0`, **return 0**

---

### ⬅️ Back to CALL 2: left = 1, right = 0 → `count = 1 + 1 + 0 = 2`, **return 2**

### 🟢 CALL 5: `dfs(null, 3)` — right child of root → **return 0**

### ⬅️ Back to CALL 1: left = 2, right = 0 → `count = 1 + 2 + 0 = 3`, **return 3**

**Final result: `3`** ✅

| Call | Node | maxSoFar | Good? | Returns |
|------|------|----------|-------|---------|
| 1 | 3 | -∞ | ✅ | **3** |
| 2 | 3 | 3 | ✅ | **2** |
| 3 | 4 | 3 | ✅ | **1** |
| 4 | 2 | 3 | ❌ | **0** |
| 5 | null | 3 | — | **0** |

---

## Dry Run (Optimized): Example 3 — `root = [1]`

Expected answer: `1`

### 🟢 CALL 1: `dfs(1, -Infinity)`

- `1 >= -Infinity` → **GOOD** → `count = 1`
- Both children null → 0 + 0
- `count = 1`, **return 1**

**Final result: `1`** ✅

---

## Time and Space Complexity (Optimized)

### Time Complexity: **O(n)**

**How did we arrive at this?**

- We visit each of the `n` nodes **exactly once** with DFS → O(n) visits
- At each node, we do **O(1) work**: one comparison (`node.val >= maxSoFar`), one `Math.max`, and addition
- No scanning of arrays, no string copying — just constant-time operations per node
- Total: n nodes × O(1) work each = **O(n)**

### Space Complexity: **O(h)** where h = height of tree

**How did we arrive at this?**

- The only space used is the **recursion call stack**
- The maximum depth of recursion = height of the tree (h)
- Each stack frame stores only `node`, `maxSoFar`, `count` → O(1) per frame
- Total: O(h) frames × O(1) per frame = **O(h)**
- **Worst case** (skewed tree): h = n → **O(n)**
- **Best case** (balanced tree): h = log n → **O(log n)**

---

---

## Brute Force Approach (Recursive — Carrying Entire Path)

### Why is this "brute force"?

The optimized approach carries just the **maximum value**. But what if we carried the **entire path from root to current node** as an array, and computed the maximum at each node by scanning the whole array?

Same core logic, but:
- **More time:** At each node, iterate through the entire path to find max → O(h) per node instead of O(1)
- **More space:** Store the entire path array instead of just one number

### Algorithm (Brute Force)

```
function dfs(node, path, count):
    if node is null → return

    path.push(node.val)                        // add current node to path

    maxInPath = max of all values in path      // scan entire path: O(h) each time!
    if node.val >= maxInPath:
        count[0]++                             // this node is good

    dfs(node.left, path, count)                // explore left
    dfs(node.right, path, count)               // explore right

    path.pop()                                 // backtrack

function goodNodes(root):
    count = [0]
    dfs(root, [], count)
    return count[0]
```

### Code — Brute Force (JavaScript)

```javascript
var goodNodes = function(root) {
    const count = [0];                                   // use array so it's mutable across recursive calls

    const dfs = (node, path) => {                        // DFS helper carrying the ENTIRE path from root
        if (node === null) return;                       // base case: null node, do nothing

        path.push(node.val);                             // add current node's value to the path array

        const maxInPath = Math.max(...path);             // scan the ENTIRE path to find max — O(h) work!

        if (node.val >= maxInPath) {                     // is current node's value >= max of all ancestors?
            count[0]++;                                  // yes — it's a good node, increment count
        }

        dfs(node.left, path);                            // explore left subtree with updated path
        dfs(node.right, path);                           // explore right subtree with updated path

        path.pop();                                      // BACKTRACK: remove current node before returning
    };

    dfs(root, []);                                       // start DFS with empty path
    return count[0];                                     // return the total count of good nodes
};
```

**Line-by-line explanation:**

| Line | What it does |
|------|-------------|
| `const count = [0]` | Wrap count in an array so it's **mutable** across all recursive calls (primitives are passed by value in JS) |
| `const dfs = (node, path) => {` | DFS helper that carries the **entire path** from root to current node as a mutable array |
| `if (node === null) return` | Base case: null node, nothing to do |
| `path.push(node.val)` | Add current node's value to the path — O(1) |
| `const maxInPath = Math.max(...path)` | **This is the expensive part!** Spread the path array and find max. Scans ALL elements → O(h) per call |
| `if (node.val >= maxInPath)` | Same check as optimized — is this node good? |
| `count[0]++` | Good node found — increment |
| `dfs(node.left, path)` | Recurse left — `path` is a mutable array, shared across calls |
| `dfs(node.right, path)` | Recurse right |
| `path.pop()` | **BACKTRACK**: remove current node so parent's path is restored. Needed because `path` is mutable! |

### Why same logic as optimized?

| Step | Brute Force | Optimized |
|------|-------------|-----------|
| Visit each node ✅ | DFS traversal | DFS traversal |
| Check if node.val >= max on path ✅ | `Math.max(...path)` then compare | `node.val >= maxSoFar` |
| Count good nodes ✅ | `count[0]++` | `count = 1` |
| Recurse left and right ✅ | Same | Same |
| **Difference** | Stores **entire path**, computes max by **scanning array** each time | Carries only the **max value**, O(1) comparison |

> [!TIP]
> The brute force does the exact same thing as optimized — it checks if the current node value >= max on path from root. The only difference is **how** it gets the max: scanning an array (slow) vs carrying it directly (fast).

---

## Dry Run (Brute Force): Example 1 — `root = [3,1,4,3,null,1,5]`

Expected answer: `4`

```
        3
       / \
      1   4
     /   / \
    3   1   5
```

**Initial state:** `count = [0]`, `path = []`

---

### 🟢 CALL 1: `dfs(3, path=[])`

- Node `3` is NOT null
- `path.push(3)` → `path = [3]`
- `maxInPath = Math.max(3) = 3` ← scanned 1 element
- `3 >= 3` → **GOOD** → `count = [1]`
- Recurse left: `dfs(1, path)`, right: `dfs(4, path)`

---

### 🟢 CALL 2: `dfs(1, path=[3])`

- Node `1` is NOT null
- `path.push(1)` → `path = [3, 1]`
- `maxInPath = Math.max(3, 1) = 3` ← scanned 2 elements
- `1 >= 3` → **NOT GOOD** → count stays `[1]`
- Recurse left: `dfs(3, path)`, right: `dfs(null, path)`

---

### 🟢 CALL 3: `dfs(3, path=[3, 1])` — left child of node 1

- Node `3` is NOT null
- `path.push(3)` → `path = [3, 1, 3]`
- `maxInPath = Math.max(3, 1, 3) = 3` ← scanned 3 elements
- `3 >= 3` → **GOOD** → `count = [2]`
- Recurse left: `dfs(null, path)` → null, returns
- Recurse right: `dfs(null, path)` → null, returns
- `path.pop()` → `path = [3, 1]` ← BACKTRACK

---

### 🟢 CALL 4: `dfs(null, path=[3, 1])` — right child of node 1

- Node is `null` → **return immediately**

---

### ⬅️ Back to CALL 2: `dfs(1, path=[3, 1])`

- `path.pop()` → `path = [3]` ← BACKTRACK

---

### 🟢 CALL 5: `dfs(4, path=[3])` — right child of root

- Node `4` is NOT null
- `path.push(4)` → `path = [3, 4]`
- `maxInPath = Math.max(3, 4) = 4` ← scanned 2 elements
- `4 >= 4` → **GOOD** → `count = [3]`
- Recurse left: `dfs(1, path)`, right: `dfs(5, path)`

---

### 🟢 CALL 6: `dfs(1, path=[3, 4])` — left child of node 4

- Node `1` is NOT null
- `path.push(1)` → `path = [3, 4, 1]`
- `maxInPath = Math.max(3, 4, 1) = 4` ← scanned 3 elements
- `1 >= 4` → **NOT GOOD** → count stays `[3]`
- Both children null → return
- `path.pop()` → `path = [3, 4]` ← BACKTRACK

---

### 🟢 CALL 7: `dfs(5, path=[3, 4])` — right child of node 4

- Node `5` is NOT null
- `path.push(5)` → `path = [3, 4, 5]`
- `maxInPath = Math.max(3, 4, 5) = 5` ← scanned 3 elements
- `5 >= 5` → **GOOD** → `count = [4]`
- Both children null → return
- `path.pop()` → `path = [3, 4]` ← BACKTRACK

---

### ⬅️ Back to CALL 5:

- `path.pop()` → `path = [3]` ← BACKTRACK

### ⬅️ Back to CALL 1:

- `path.pop()` → `path = []` ← BACKTRACK

---

**Final result: `4`** ✅

### Summary of all calls (Example 1)

| Call | Node | path (after push) | Elements scanned | maxInPath | Good? | count |
|------|------|-------------------|-----------------|-----------|-------|-------|
| 1 | 3 | `[3]` | 1 | 3 | ✅ | 1 |
| 2 | 1 | `[3, 1]` | 2 | 3 | ❌ | 1 |
| 3 | 3 | `[3, 1, 3]` | 3 | 3 | ✅ | 2 |
| 4 | null | — | — | — | — | 2 |
| 5 | 4 | `[3, 4]` | 2 | 4 | ✅ | 3 |
| 6 | 1 | `[3, 4, 1]` | 3 | 4 | ❌ | 3 |
| 7 | 5 | `[3, 4, 5]` | 3 | 5 | ✅ | 4 |

**Notice the "Elements scanned" column:** At each node, we scan the entire path array to find max. Total elements scanned = 1+2+3+2+3+3 = 14. In the optimized approach, we do 0 scanning — we already know the max!

---

## Dry Run (Brute Force): Example 2 — `root = [3,3,null,4,2]`

Expected answer: `3`

```
      3
     /
    3
   / \
  4   2
```

**Initial state:** `count = [0]`, `path = []`

| Call | Node | path (after push) | maxInPath | Good? | count | path (after pop) |
|------|------|-------------------|-----------|-------|-------|-----------------|
| 1 | 3 | `[3]` | 3 | ✅ | 1 | `[]` |
| 2 | 3 | `[3, 3]` | 3 | ✅ | 2 | `[3]` |
| 3 | 4 | `[3, 3, 4]` | 4 | ✅ | 3 | `[3, 3]` |
| 4 | 2 | `[3, 3, 2]` | 3 | ❌ | 3 | `[3, 3]` |
| 5 | null | — | — | — | 3 | — |

**Final result: `3`** ✅

---

## Time and Space Complexity (Brute Force)

### Time Complexity: **O(n × h)** — worst case **O(n²)**

**How did we arrive at this?**

- We visit each of the `n` nodes once with DFS → O(n) visits
- At **each node**, `Math.max(...path)` scans the entire path array to find the max
- Path length at any node = depth of that node = up to `h` (height)
- So at each node, we do O(h) work instead of O(1)
- Total: n nodes × O(h) work each = **O(n × h)**
- **Worst case** (skewed tree): h = n → **O(n²)**
- **Balanced tree**: h = log n → O(n log n)

**Compare with optimized:** Optimized does O(1) per node (just compare with maxSoFar) → O(n) total. Brute force does O(h) per node (scan path) → O(n × h) total.

### Space Complexity: **O(n)**

**How did we arrive at this?**

- The `path` array holds at most `h` elements (one per level from root to current node)
- Recursion stack depth = O(h)
- Worst case (skewed tree): h = n → path has n elements, stack is n deep → **O(n)**
- Balanced tree: h = log n → **O(log n)**

> [!NOTE]
> Both brute force and optimized have O(h) space for the recursion stack. But brute force additionally maintains the `path` array of O(h) elements. While asymptotically the same, the real penalty of brute force is in **time**: O(n × h) vs O(n).

---

---

## Iterative Approach (Stack-Based DFS)

### Why Iterative?

The recursive solutions use the call stack implicitly. The iterative approach uses an **explicit stack** to simulate DFS. This can be useful when:
- You want to avoid stack overflow on very deep trees
- Interviewers ask for an iterative solution

### The Idea

Instead of recursion, we use a stack. Each stack entry stores the **node** and the **maxSoFar** value. We pop from the stack, check if the node is good, then push its children with the updated max.

This mirrors the **optimized** recursive approach — we carry `maxSoFar` (not the entire path).

### Algorithm (Iterative)

```
function goodNodes(root):
    if root is null → return 0

    count = 0
    stack = [(root, -Infinity)]                // stack of (node, maxSoFar)

    while stack is not empty:
        (node, maxSoFar) = stack.pop()

        if node.val >= maxSoFar:
            count++                            // good node!

        newMax = max(maxSoFar, node.val)

        if node.left exists:
            stack.push((node.left, newMax))
        if node.right exists:
            stack.push((node.right, newMax))

    return count
```

### Code — Iterative (JavaScript)

```javascript
var goodNodes = function(root) {
    if (root === null) return 0;                             // edge case: empty tree

    let count = 0;                                           // total good nodes
    const stack = [[root, -Infinity]];                       // stack of [node, maxSoFar]

    while (stack.length > 0) {
        const [node, maxSoFar] = stack.pop();                // pop the top entry

        if (node.val >= maxSoFar) {                          // is this node good?
            count++;                                         // yes — increment count
        }

        const newMax = Math.max(maxSoFar, node.val);         // update max for children

        // push right first so left is processed first (LIFO order)
        if (node.right !== null) {
            stack.push([node.right, newMax]);                 // push right child with updated max
        }
        if (node.left !== null) {
            stack.push([node.left, newMax]);                  // push left child with updated max
        }
    }

    return count;                                            // return total good nodes
};
```

**Line-by-line explanation:**

| Line | What it does |
|------|-------------|
| `if (root === null) return 0` | Edge case: empty tree has 0 good nodes |
| `let count = 0` | Counter for good nodes |
| `const stack = [[root, -Infinity]]` | Initialize stack with root. `-Infinity` ensures root is always good |
| `while (stack.length > 0)` | Process nodes until stack is empty |
| `const [node, maxSoFar] = stack.pop()` | Pop a node and the max value seen on the path from root to this node |
| `if (node.val >= maxSoFar)` | Same check as recursive: is this node good? |
| `count++` | Good node — count it |
| `const newMax = Math.max(maxSoFar, node.val)` | Compute updated max for this node's children |
| `if (node.right !== null) stack.push(...)` | Push right child first (so left is popped first — stack is LIFO) |
| `if (node.left !== null) stack.push(...)` | Push left child |

---

## Dry Run (Iterative): Example 1 — `root = [3,1,4,3,null,1,5]`

Expected answer: `4`

```
        3
       / \
      1   4
     /   / \
    3   1   5
```

**Initial state:** `count = 0`, `stack = [[3, -Infinity]]`

---

### Iteration 1

- **Pop:** `[3, -∞]` → `node = 3`, `maxSoFar = -∞`
- `3 >= -∞` → **GOOD** → `count = 1`
- `newMax = max(-∞, 3) = 3`
- Push right (4): `stack.push([4, 3])`
- Push left (1): `stack.push([1, 3])`
- `stack = [[4, 3], [1, 3]]`

---

### Iteration 2

- **Pop:** `[1, 3]` → `node = 1`, `maxSoFar = 3`
- `1 >= 3` → **NOT GOOD** → count stays `1`
- `newMax = max(3, 1) = 3`
- No right child
- Push left (3): `stack.push([3, 3])`
- `stack = [[4, 3], [3, 3]]`

---

### Iteration 3

- **Pop:** `[3, 3]` → `node = 3`, `maxSoFar = 3`
- `3 >= 3` → **GOOD** → `count = 2`
- `newMax = max(3, 3) = 3`
- No left or right children
- `stack = [[4, 3]]`

---

### Iteration 4

- **Pop:** `[4, 3]` → `node = 4`, `maxSoFar = 3`
- `4 >= 3` → **GOOD** → `count = 3`
- `newMax = max(3, 4) = 4`
- Push right (5): `stack.push([5, 4])`
- Push left (1): `stack.push([1, 4])`
- `stack = [[5, 4], [1, 4]]`

---

### Iteration 5

- **Pop:** `[1, 4]` → `node = 1`, `maxSoFar = 4`
- `1 >= 4` → **NOT GOOD** → count stays `3`
- `newMax = max(4, 1) = 4`
- No children
- `stack = [[5, 4]]`

---

### Iteration 6

- **Pop:** `[5, 4]` → `node = 5`, `maxSoFar = 4`
- `5 >= 4` → **GOOD** → `count = 4`
- `newMax = max(4, 5) = 5`
- No children
- `stack = []`

---

### Stack is empty → exit loop

**Final result: `4`** ✅

### Summary of all iterations (Example 1)

| Iter | Node | maxSoFar | Good? | count | Stack after |
|------|------|----------|-------|-------|-------------|
| 1 | 3 | -∞ | ✅ | 1 | `[[4,3], [1,3]]` |
| 2 | 1 | 3 | ❌ | 1 | `[[4,3], [3,3]]` |
| 3 | 3 | 3 | ✅ | 2 | `[[4,3]]` |
| 4 | 4 | 3 | ✅ | 3 | `[[5,4], [1,4]]` |
| 5 | 1 | 4 | ❌ | 3 | `[[5,4]]` |
| 6 | 5 | 4 | ✅ | 4 | `[]` |

---

## Dry Run (Iterative): Example 2 — `root = [3,3,null,4,2]`

Expected answer: `3`

```
      3
     /
    3
   / \
  4   2
```

**Initial state:** `count = 0`, `stack = [[3, -Infinity]]`

| Iter | Pop | maxSoFar | Good? | count | Push | Stack after |
|------|-----|----------|-------|-------|------|-------------|
| 1 | 3 | -∞ | ✅ | 1 | left=3 | `[[3, 3]]` |
| 2 | 3 | 3 | ✅ | 2 | right=2, left=4 | `[[2, 3], [4, 3]]` |
| 3 | 4 | 3 | ✅ | 3 | none | `[[2, 3]]` |
| 4 | 2 | 3 | ❌ | 3 | none | `[]` |

**Final result: `3`** ✅

---

## Dry Run (Iterative): Example 3 — `root = [1]`

**Initial state:** `count = 0`, `stack = [[1, -Infinity]]`

### Iteration 1

- **Pop:** `[1, -∞]` → `1 >= -∞` → **GOOD** → `count = 1`
- No children → stack empty

**Final result: `1`** ✅

---

### Time and Space Complexity (Iterative)

**Time: O(n)** — Same as optimized recursive. We visit each node once and do O(1) work per node (comparison + max). No array scanning.

**Space: O(n)** — The stack holds at most O(n) entries in the worst case (e.g., a complete binary tree where the widest level has ~n/2 nodes). Each entry stores a node reference and one number → O(1) per entry.

---

---

## Complexity Comparison — All Approaches

| Approach | Time Complexity | Space Complexity | How max is determined |
|---|---|---|---|
| **Optimized (Recursive)** | O(n) | O(h) ≈ O(n) worst | Carries `maxSoFar` — O(1) per node |
| **Brute Force (Recursive)** | O(n × h) ≈ O(n²) worst | O(h) ≈ O(n) worst | Scans entire `path` array — O(h) per node |
| **Iterative (Stack-Based)** | O(n) | O(n) | Carries `maxSoFar` on stack — O(1) per node |

---

## Summary

| Concept | Explanation |
|---|---|
| **Problem** | Count nodes where `node.val >= max value on path from root to node` |
| **Key insight** | We only need the **maximum value** on the path, not the entire path |
| **Optimized** | Top-down DFS passing `maxSoFar` — O(1) comparison per node → O(n) time |
| **Brute Force** | Same DFS but carries entire path array, scans for max at each node → O(n × h) time |
| **Iterative** | Explicit stack with `[node, maxSoFar]` pairs — same O(n) time, avoids recursion |
| **Core difference** | Brute force recomputes max by scanning; optimized carries it directly |
