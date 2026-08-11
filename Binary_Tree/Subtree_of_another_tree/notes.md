### [Subtree of Another Tree: LeetCode 572](https://leetcode.com/problems/subtree-of-another-tree/)

---

## Understanding the Problem

We are given the roots of two binary trees: `root` and `subRoot`. We need to return `true` if `subRoot` is a **subtree** of `root`, otherwise return `false`.

**What is a subtree?**

A subtree of a binary tree is a node in that tree **along with ALL of its descendants**. The subtree must be an **exact match** — same shape AND same values at every corresponding position.

> [!IMPORTANT]
> The whole tree `root` is also considered a subtree of itself. And when we pick any node as a "subtree root", we must include ALL of its descendants — we cannot pick only part of the children.

---

## What does "identical subtree" mean?

Two trees are identical if:
1. Both are `null` → identical ✅
2. One is `null` but the other isn't → NOT identical ❌
3. Both have a node → values must match AND left subtrees must be identical AND right subtrees must be identical

---

## LeetCode Examples Explained

### Example 1: `root = [3,4,5,1,2]`, `subRoot = [4,1,2]` → Output: `true`

```
root:              subRoot:
    3                  4
   / \                / \
  4   5              1   2
 / \
1   2
```

The subtree rooted at node `4` in `root` is exactly `4 → {left:1, right:2}` — which is identical to `subRoot`! ✅

### Example 2: `root = [3,4,5,1,2,null,null,null,null,0]`, `subRoot = [4,1,2]` → Output: `false`

```
root:              subRoot:
    3                  4
   / \                / \
  4   5              1   2
 / \
1   2
     \
      0
```

Node `4`'s subtree in `root` is `4 → {left:1, right: 2 → {right:0}}`. But `subRoot` is `4 → {left:1, right:2}` with no extra `0`. The extra `0` node makes them **not identical** ❌.

---

## Building the Intuition

### Walk through Example 1 manually:

```
root:         subRoot:
    3              4
   / \            / \
  4   5          1   2
 / \
1   2
```

**We want to know: does `subRoot` appear anywhere inside `root`?**

**Step 1:** Start at node `3` (root of the whole tree).
- Does the tree starting at `3` look exactly like `subRoot`?
- Root values: `3 ≠ 4` → NO. Try somewhere else.

**Step 2:** Go to node `4` (left child of `3`).
- Does the tree starting at `4` look exactly like `subRoot`?
- `4 = 4` ✅ → check children
- `1 = 1` ✅ (left), `2 = 2` ✅ (right) → check their children
- Node `1`: no children in root, no children in subRoot ✅
- Node `2`: no children in root, no children in subRoot ✅
- → YES! FOUND IT! Return `true`.

**What did we just do?**

We visited each node in `root` one by one and for each asked: **"Is the subtree rooted HERE identical to `subRoot`?"**

This gives us the two-part algorithm:
1. **Traverse `root`** — visit every node
2. **At each node** → call `isSameTree(node, subRoot)` — check if the subtrees are 100% identical
3. If `true` at ANY node → return `true`
4. Checked all nodes, none matched → return `false`

The helper function `isSameTree(a, b)` simply checks if two trees are identical.

---

## Optimized Solution: Top-Down DFS (Recursive)

### Why is this the optimized approach?

The top-down DFS approach mirrors how we naturally think about the problem: start at the root, check if it matches, and if not, "maybe the match is deeper — let me look at my children". This recursion is clean, has built-in early termination, and uses minimal extra memory.

- **Early termination**: the `||` operator short-circuits — as soon as `isSubtree(root.left, subRoot)` returns `true`, we never even call `isSubtree(root.right, subRoot)`.
- **Space efficient**: only the call stack is used (no extra data structures).

### Algorithm (Top-Down DFS)

```
function isSubtree(root, subRoot):
    if root is null → return false            // reached the end, subRoot not found

    if isSameTree(root, subRoot) → return true  // found an identical subtree here!

    // Not here → check left subtree first, then right (|| short-circuits!)
    return isSubtree(root.left, subRoot) OR isSubtree(root.right, subRoot)


function isSameTree(s, t):
    if s is null AND t is null → return true    // both empty → identical
    if s is null OR t is null → return false    // structural mismatch
    if s.val ≠ t.val → return false            // value mismatch

    return isSameTree(s.left, t.left) AND isSameTree(s.right, t.right)
```

> [!IMPORTANT]
> **Why is there no `if s.val === t.val → return true` line?**
>
> Because matching values at ONE node does NOT mean the entire trees are identical. We must verify ALL descendants too.
>
> ```
> s:       t:
>   2        2       ← values match (2 === 2)
>  / \        \
> 1   3        3     ← but left children differ! (node 1 vs null)
> ```
>
> If we returned `true` when `s.val === t.val`, we'd wrongly say these trees are identical!
>
> **The logic is elimination-based:**
> - We only return `false` early (when we **spot a difference**)
> - We never return `true` early — `true` only comes from the base case (`both null`) and bubbles up through ALL the `&&` checks
> - Every single node pair must pass for the final result to be `true`

> [!IMPORTANT]
> **Why `isSubtree(root.left, subRoot)` and NOT `isSameTree(root.left, subRoot)` on the last line?**
>
> `isSameTree(root.left, subRoot)` only checks if the **immediate child** is identical to subRoot. If it's not, it gives up.
> `isSubtree(root.left, subRoot)` checks the child AND keeps **searching deeper** — grandchildren, great-grandchildren, etc.
>
> ```
> root:              subRoot:
>       1                2
>      /                / \
>     3                4   5
>    /
>   2        ← match is 2 levels deep!
>  / \
> 4   5
> ```
>
> - `isSameTree(3, subRoot)` → `3 ≠ 2` → **false** → stops here, never finds node `2` deeper ❌
> - `isSubtree(3, subRoot)` → `isSameTree(3,2)` = false → then calls `isSubtree(2, subRoot)` → finds it! ✅
>
> **`isSameTree` = "are these two trees identical?"** (single comparison)
> **`isSubtree` = "search this entire tree for a match"** (keeps looking deeper)
>
> **Dry run comparing both approaches on this tree:**
>
> ```
> root:              subRoot:
>       1                2
>      /                / \
>     3                4   5
>    /
>   2
>  / \
> 4   5
> ```
>
> ---
>
> **❌ WRONG approach: using `isSameTree` on the last line**
>
> ```
> isSubtree(1, subRoot):
>   isSameTree(1, 2) → 1 ≠ 2 → false
>   Now we call: isSameTree(root.left=3, subRoot) || isSameTree(root.right=null, subRoot)
>
>   isSameTree(3, 2):
>     3 ≠ 2 → return false         ← STOPS! Never looks at node 3's children!
>
>   isSameTree(null, 2):
>     s is null, t is not → return false
>
>   false || false = false
>
> Final answer: false ❌ (WRONG — node 2 with children 4,5 EXISTS but was never checked!)
> ```
>
> **✅ CORRECT approach: using `isSubtree` on the last line**
>
> ```
> isSubtree(1, subRoot):
>   isSameTree(1, 2) → 1 ≠ 2 → false
>   Now we call: isSubtree(root.left=3, subRoot) || isSubtree(root.right=null, subRoot)
>
>   isSubtree(3, subRoot):
>     isSameTree(3, 2) → 3 ≠ 2 → false
>     Now we call: isSubtree(3.left=2, subRoot) || isSubtree(3.right=null, subRoot)
>                  ↑ keeps searching deeper!
>
>     isSubtree(2, subRoot):
>       isSameTree(2, 2):
>         2 = 2 ✅ → check children
>         isSameTree(4, 4) → 4=4 ✅, null/null ✅ → true
>         isSameTree(5, 5) → 5=5 ✅, null/null ✅ → true
>         → return true ✅
>       return true ✅    ← FOUND IT!
>
>     true || (never checked) = true   ← short-circuit
>   isSubtree(3) = true
>
>   true || (never checked) = true     ← short-circuit
>
> Final answer: true ✅ (CORRECT — isSubtree kept digging until it found node 2!)
> ```

### Code — Optimized (JavaScript)

```javascript
var isSubtree = function(root, subRoot) {
    // Base case: if root is null, there's no tree left to search in
    if (root === null) return false;

    // Check if the subtree rooted at the current node is identical to subRoot
    if (isSameTree(root, subRoot)) return true;

    // Not found here — search in the left subtree first, then right
    // '||' short-circuits: if left returns true, right is never checked
    return isSubtree(root.left, subRoot) || isSubtree(root.right, subRoot);
};

var isSameTree = function(s, t) {
    // Both null → we've matched all the way to the leaves → identical ✅
    if (s === null && t === null) return true;

    // One side has a node while the other is null → structural mismatch ❌
    if (s === null || t === null) return false;

    // Both exist but hold different values → not identical ❌
    if (s.val !== t.val) return false;

    // Values match at this node → verify both children pairs recursively
    return isSameTree(s.left, t.left) && isSameTree(s.right, t.right);
};
```

### Code — Optimized (Python)

```python
def isSubtree(root, subRoot):
    # Base case: empty root tree cannot contain subRoot
    if root is None:
        return False

    # If the tree rooted at current node is identical to subRoot, we're done
    if isSameTree(root, subRoot):
        return True

    # Otherwise search deeper in left and right subtrees
    return isSubtree(root.left, subRoot) or isSubtree(root.right, subRoot)


def isSameTree(s, t):
    # Both null → identical at this point
    if s is None and t is None:
        return True

    # One null, one not → structural mismatch
    if s is None or t is None:
        return False

    # Values differ → not identical
    if s.val != t.val:
        return False

    # Values match → check both subtrees
    return isSameTree(s.left, t.left) and isSameTree(s.right, t.right)
```

---

## Dry Run (Optimized Top-Down DFS): Example 1

### `root = [3,4,5,1,2]`, `subRoot = [4,1,2]` → Expected: `true`

```
root:              subRoot:
    3                  4
   / \                / \
  4   5              1   2
 / \
1   2
```

---

### 🟢 CALL 1: `isSubtree(3, subRoot)`

- Node `3` is NOT null → proceed
- Check `isSameTree(3, subRoot_root=4)`:
  - Both non-null ✅
  - `3 ≠ 4` ❌ → return **false** immediately
- `isSameTree` = false → go deeper
- Try left: call `isSubtree(4, subRoot)` ...

---

### 🟢 CALL 2: `isSubtree(4, subRoot)`

- Node `4` is NOT null → proceed
- Check `isSameTree(4, subRoot_root=4)`:

  #### Level 1: `isSameTree(node_4, subRoot_4)`:
  - `4 = 4` ✅ → check children

  #### Level 2 (left): `isSameTree(node_1, subRoot_1)`:
  - `1 = 1` ✅ → check children

  #### Level 3: `isSameTree(null, null)` (left of 1):
  - Both null → **true** ✅

  #### Level 3: `isSameTree(null, null)` (right of 1):
  - Both null → **true** ✅

  - Node `1` matches fully ✅

  #### Level 2 (right): `isSameTree(node_2, subRoot_2)`:
  - `2 = 2` ✅ → check children

  #### Level 3: `isSameTree(null, null)` (left of 2):
  - Both null → **true** ✅

  #### Level 3: `isSameTree(null, null)` (right of 2):
  - Both null → **true** ✅

  - Node `2` matches fully ✅

- `isSameTree(4, subRoot)` = **true** ✅ → return **true** immediately!
- (Due to `||` short-circuit, `isSubtree(root.right = 5, subRoot)` is **NEVER called!**)

---

### ⬅️ Back to CALL 1: `isSubtree(3, subRoot)`

- Left call returned **true** → via `||` we return **true** without checking right subtree (node `5`)

**Final answer: `true`** ✅

---

### Calls made (Example 1):

```
isSubtree(3)   → isSameTree(3,4) = false → try left
  isSubtree(4) → isSameTree(4,4) = TRUE ✅ → return true immediately!

isSubtree(5) was NEVER called! (|| short-circuit saved work)
```

---

## Dry Run (Optimized Top-Down DFS): Example 2

### `root = [3,4,5,1,2,null,null,null,null,0]`, `subRoot = [4,1,2]` → Expected: `false`

```
root:              subRoot:
    3                  4
   / \                / \
  4   5              1   2
 / \
1   2
     \
      0
```

---

### 🟢 CALL 1: `isSubtree(3, subRoot)`

- `isSameTree(3, 4)` → `3 ≠ 4` → **false** ❌
- Try left: `isSubtree(4, subRoot)` ...

---

### 🟢 CALL 2: `isSubtree(4, subRoot)`

- Check `isSameTree(4, subRoot_4)`:
  - `4 = 4` ✅
  - Left: `isSameTree(1, 1)` → `1=1` ✅, both children null ✅ → **true**
  - Right: `isSameTree(2, 2)`:
    - `2 = 2` ✅
    - Left of 2: `isSameTree(null, null)` → **true** ✅
    - Right of 2: `isSameTree(node_0, null)` → one null, one NOT null → **false** ❌
  - → **false** ❌ (the extra `0` node causes mismatch)
- `isSameTree` = false → go deeper into node `4`'s subtree
- Try left: `isSubtree(1, subRoot)` ...

---

### 🟢 CALL 3: `isSubtree(1, subRoot)`

- `isSameTree(1, 4)` → `1 ≠ 4` → **false** ❌
- `isSubtree(null, subRoot)` → **false** (no left child)
- `isSubtree(null, subRoot)` → **false** (no right child)
- Return **false**

---

### ⬅️ Back to CALL 2: left = false → try right: `isSubtree(2, subRoot)`

---

### 🟢 CALL 4: `isSubtree(2, subRoot)`

- `isSameTree(2, 4)` → `2 ≠ 4` → **false** ❌
- `isSubtree(null, subRoot)` → **false** (no left child of 2)
- `isSubtree(0, subRoot)`:
  - `isSameTree(0, 4)` → `0 ≠ 4` → **false** ❌
  - No children → both return false
  - Return **false**
- Return **false**

---

### ⬅️ Back to CALL 2: left=false, right=false → `isSubtree(4, subRoot)` = **false**

---

### ⬅️ Back to CALL 1: left = false → try right: `isSubtree(5, subRoot)`

---

### 🟢 CALL 5: `isSubtree(5, subRoot)`

- `isSameTree(5, 4)` → `5 ≠ 4` → **false** ❌
- No children on node `5` → both null checks return **false**
- Return **false**

---

### ⬅️ Back to CALL 1: left=false, right=false → return **false**

**Final answer: `false`** ❌

---

### Summary table (Example 2):

| Call | Node visited | `isSameTree` result | Mismatch reason |
|------|-------------|---------------------|-----------------|
| 1 | 3 | false | `3 ≠ 4` |
| 2 | 4 | false | Right child of `2`: node `0` vs `null` |
| 3 | 1 | false | `1 ≠ 4` |
| 4 | 2 | false | `2 ≠ 4` |
| (inside 4) | 0 | false | `0 ≠ 4` |
| 5 | 5 | false | `5 ≠ 4` |

No node in `root` produced `isSameTree = true` → **false** ❌

---

## Complexity Analysis: Optimized Top-Down DFS

**Time Complexity: O(m × n)**
- `m` = nodes in `root`, `n` = nodes in `subRoot`
- `isSubtree` visits up to every node in `root` → `m` calls in the worst case
- Each `isSameTree` call traverses up to all of `subRoot` → O(n) per call
- Worst case total: **O(m × n)**

**Space Complexity: O(m)**
- The `isSubtree` recursion call stack is as deep as the height of `root`
- Worst case (completely skewed tree like a linked list): height = m → **O(m)**
- Best case (perfectly balanced): height = log(m) → **O(log m)**
- `isSameTree` adds up to O(n) additional stack depth

---

---

## Brute Force: BFS Iterative Approach

### Why is BFS the "brute force" here?

The BFS approach is more mechanical — it uses an explicit queue to collect and process nodes level by level. Unlike the DFS which naturally merges traversal with tree structure, BFS requires extra memory for the queue.

| | Top-Down DFS (Optimized) | BFS (Brute Force) |
|---|---|---|
| **Traversal method** | Recursive call stack | Explicit queue data structure |
| **Early termination** | Natural via `||` short-circuit | Explicit `return true` on match |
| **Extra memory** | O(h) call stack (h = height) | O(m) queue for all nodes |
| **Code style** | Clean, mirrors tree structure | Imperative, manual bookkeeping |

### Algorithm (BFS Brute Force)

```
function isSubtree(root, subRoot):
    if root is null → return false

    queue = [root]

    while queue is not empty:
        node = queue.dequeue()

        if isSameTree(node, subRoot) → return true   // found it!

        if node.left exists → queue.enqueue(node.left)
        if node.right exists → queue.enqueue(node.right)

    return false      // all nodes checked, no match


function isSameTree(s, t):       // same helper as before
    if s is null AND t is null → return true
    if s is null OR t is null → return false
    if s.val ≠ t.val → return false
    return isSameTree(s.left, t.left) AND isSameTree(s.right, t.right)
```

### Code — Brute Force (JavaScript)

```javascript
var isSubtree = function(root, subRoot) {
    // Empty tree cannot contain any subtree
    if (root === null) return false;

    // Use a queue to process nodes level by level (BFS — FIFO order)
    const queue = [root];

    while (queue.length > 0) {
        // Dequeue the front node (FIFO — first in, first out)
        const node = queue.shift();

        // Check if the subtree rooted at this node is identical to subRoot
        if (isSameTree(node, subRoot)) return true;

        // Enqueue left child to be checked in a future iteration
        if (node.left) queue.push(node.left);

        // Enqueue right child to be checked in a future iteration
        if (node.right) queue.push(node.right);
    }

    // Exhausted all nodes without finding a match
    return false;
};

var isSameTree = function(s, t) {
    // Both null → reached the end of both trees simultaneously → identical ✅
    if (s === null && t === null) return true;

    // One has a node where the other has null → structural mismatch ❌
    if (s === null || t === null) return false;

    // Current node values differ → not identical ❌
    if (s.val !== t.val) return false;

    // Values match → check that BOTH children pairs are also identical
    return isSameTree(s.left, t.left) && isSameTree(s.right, t.right);
};
```

### Code — Brute Force (Python)

```python
from collections import deque

def isSubtree(root, subRoot):
    # Empty root cannot contain subRoot
    if root is None:
        return False

    # deque gives O(1) popleft (vs list which is O(n) for pop(0))
    queue = deque([root])

    while queue:
        # Remove leftmost node (FIFO order = BFS)
        node = queue.popleft()

        # If this node's subtree matches subRoot exactly, we're done
        if isSameTree(node, subRoot):
            return True

        # Add left child to queue to process later
        if node.left:
            queue.append(node.left)

        # Add right child to queue to process later
        if node.right:
            queue.append(node.right)

    # All nodes visited, no match found
    return False


def isSameTree(s, t):
    # Both null → identical trees at this point
    if s is None and t is None:
        return True

    # One has a node, other is null → different structure
    if s is None or t is None:
        return False

    # Values don't match
    if s.val != t.val:
        return False

    # Both values match → recursively check children
    return isSameTree(s.left, t.left) and isSameTree(s.right, t.right)
```

---

## Dry Run (Brute Force BFS): Example 1

### `root = [3,4,5,1,2]`, `subRoot = [4,1,2]` → Expected: `true`

```
root:              subRoot:
    3                  4
   / \                / \
  4   5              1   2
 / \
1   2
```

Initial state: `queue = [3]`

---

### 🔄 Iteration 1: Dequeue node `3`

| Step | Detail |
|------|--------|
| Queue before | `[3]` |
| Dequeue | `3` |
| Queue after | `[]` |
| `isSameTree(3, subRoot_4)` | `3 ≠ 4` → **false** ❌ |
| Add children | left=4 ✅, right=5 ✅ |
| Queue after adding | `[4, 5]` |

---

### 🔄 Iteration 2: Dequeue node `4`

| Step | Detail |
|------|--------|
| Queue before | `[4, 5]` |
| Dequeue | `4` |
| Queue after | `[5]` |
| `isSameTree(4, subRoot_4)` | See below |

`isSameTree(4, 4)` trace:
- `4 = 4` ✅ → check children
- `isSameTree(1, 1)` → `1=1` ✅ → children both null → **true** ✅
- `isSameTree(2, 2)` → `2=2` ✅ → children both null → **true** ✅
- → **true** ✅

- `isSameTree` returned **true** → **immediately return `true`!**
- Queue `[5]` is never processed — early exit!

**Final answer: `true`** ✅

---

## Dry Run (Brute Force BFS): Example 2

### `root = [3,4,5,1,2,null,null,null,null,0]`, `subRoot = [4,1,2]` → Expected: `false`

```
root:              subRoot:
    3                  4
   / \                / \
  4   5              1   2
 / \
1   2
     \
      0
```

Initial state: `queue = [3]`

---

### 🔄 Iteration 1: Dequeue node `3`

| State | Value |
|-------|-------|
| Dequeued | `3` |
| `isSameTree(3, 4)` | `3 ≠ 4` → **false** ❌ |
| Add children | 4, 5 |
| Queue | `[4, 5]` |

---

### 🔄 Iteration 2: Dequeue node `4`

| State | Value |
|-------|-------|
| Dequeued | `4` |
| `isSameTree(4, 4)` | `4=4` ✅, `isSameTree(1,1)` → true ✅, `isSameTree(2,2)`: `isSameTree(0, null)` → **false** ❌ → overall **false** ❌ |
| Why false? | Node `2` in root has right child `0`, but subRoot's node `2` has no right child |
| Add children | 1, 2 |
| Queue | `[5, 1, 2]` |

---

### 🔄 Iteration 3: Dequeue node `5`

| State | Value |
|-------|-------|
| Dequeued | `5` |
| `isSameTree(5, 4)` | `5 ≠ 4` → **false** ❌ |
| Add children | none (node 5 has no children) |
| Queue | `[1, 2]` |

---

### 🔄 Iteration 4: Dequeue node `1`

| State | Value |
|-------|-------|
| Dequeued | `1` |
| `isSameTree(1, 4)` | `1 ≠ 4` → **false** ❌ |
| Add children | none (node 1 is a leaf) |
| Queue | `[2]` |

---

### 🔄 Iteration 5: Dequeue node `2`

| State | Value |
|-------|-------|
| Dequeued | `2` |
| `isSameTree(2, 4)` | `2 ≠ 4` → **false** ❌ |
| Add children | right child = `0` |
| Queue | `[0]` |

---

### 🔄 Iteration 6: Dequeue node `0`

| State | Value |
|-------|-------|
| Dequeued | `0` |
| `isSameTree(0, 4)` | `0 ≠ 4` → **false** ❌ |
| Add children | none (leaf) |
| Queue | `[]` → loop ends |

**Final answer: `false`** ❌

---

### Summary table (Example 2, BFS):

| Iteration | Node Dequeued | `isSameTree`? | Mismatch reason | Queue after |
|-----------|---------------|---------------|-----------------|-------------|
| 1 | 3 | false | `3 ≠ 4` | `[4, 5]` |
| 2 | 4 | false | Right child of `2`: `0` vs `null` | `[5, 1, 2]` |
| 3 | 5 | false | `5 ≠ 4` | `[1, 2]` |
| 4 | 1 | false | `1 ≠ 4` | `[2]` |
| 5 | 2 | false | `2 ≠ 4` | `[0]` |
| 6 | 0 | false | `0 ≠ 4` | `[]` |

Queue emptied with no match → **false** ❌

---

## Complexity Analysis: Brute Force BFS

**Time Complexity: O(m × n)**
- `m` = nodes in `root`, `n` = nodes in `subRoot`
- BFS processes every node in `root` → up to `m` iterations
- Each iteration calls `isSameTree` which does up to O(n) work
- Total: **O(m × n)**

**Space Complexity: O(m + n)**
- BFS queue can hold up to O(m) nodes at peak (for a wide/complete tree, the bottom level alone can have m/2 nodes)
- `isSameTree` uses a recursive call stack up to O(n) deep (for skewed `subRoot`)
- Total: **O(m + n)**

---

## Complexity Comparison

| Approach | Time Complexity | Space Complexity | Notes |
|---|---|---|---|
| **Optimized (Top-Down DFS)** | O(m × n) | O(m) worst, O(log m) balanced | Natural early exit via `\|\|` |
| **Brute Force (BFS)** | O(m × n) | O(m + n) | Extra queue uses more memory |

> Where `m` = nodes in `root`, `n` = nodes in `subRoot`

**Why both are O(m × n):**
- We potentially check every one of the `m` nodes in `root`
- For each node, `isSameTree` traverses up to all `n` nodes of `subRoot`
- Result: up to `m × n` total node comparisons in the worst case

**Key space difference:**
- **DFS**: Only needs the recursion call stack, which is as deep as the tree's height — O(log m) for balanced, O(m) worst case
- **BFS**: Needs an explicit queue that holds all nodes at the widest level — can be O(m) even for balanced trees

---

### Summary: Core Idea

| Concept | Explanation |
|---|---|
| **Problem** | Does `subRoot` appear as an exact structural match at any node in `root`? |
| **Key helper** | `isSameTree(a, b)` — checks if two trees are 100% identical |
| **Top-Down DFS** | Recursive: check current node with `isSameTree`, if no, recurse on children |
| **BFS (Brute Force)** | Iterative: level-by-level queue, check each node with `isSameTree` |
| **Why O(m×n)** | `m` nodes to check in `root` × O(n) per `isSameTree` comparison |
| **DFS space advantage** | Only call stack (height) vs queue (all nodes at widest level) |
