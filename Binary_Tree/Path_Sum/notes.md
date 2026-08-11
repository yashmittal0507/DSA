### [Path Sum: Leetcode 112](https://leetcode.com/problems/path-sum/description/)

---

## Understanding the Problem

We are given the `root` of a binary tree and an integer `targetSum`. We need to return `true` if there exists a **root-to-leaf path** where the sum of all node values along the path equals `targetSum`.

**Key definitions:**
- **Leaf node** = a node with **no children** (both left and right are `null`).
- **Root-to-leaf path** = a path that starts at the root and ends at a leaf. You cannot stop at an internal node.

> [!IMPORTANT]
> The path MUST end at a **leaf**. A path from root to an internal node does NOT count, even if the sum matches.

---

### LeetCode Examples

**Example 1:** `root = [5,4,8,11,null,13,4,7,2,null,null,null,1]`, `targetSum = 22`

```
            5
           / \
          4   8
         /   / \
        11  13   4
       / \         \
      7   2         1
```

- All root-to-leaf paths:
  - `5 → 4 → 11 → 7` = 27
  - `5 → 4 → 11 → 2` = **22** ✅
  - `5 → 8 → 13` = 26
  - `5 → 8 → 4 → 1` = 18
- Path `5 → 4 → 11 → 2` sums to 22.
- **Expected output: true** ✅

**Example 2:** `root = [1, 2, 3]`, `targetSum = 5`

```
        1
       / \
      2   3
```

- Paths: `1 → 2` = 3, `1 → 3` = 4. Neither equals 5.
- **Expected output: false** ✅

**Example 3:** `root = []`, `targetSum = 0`

- Empty tree — no paths exist at all.
- **Expected output: false** ✅

---

## Building the Intuition from Example

Let's use **Example 1** to figure out the approach step by step.

```
            5
           / \
          4   8
         /   / \
        11  13   4
       / \         \
      7   2         1
```

`targetSum = 22`

**Question:** Is there a root-to-leaf path that sums to 22?

### Thinking step by step (Top-Down)

Imagine you're standing at the root (node `5`). You need to reach a leaf with a total sum of `22`.

- At node `5`: I've "used up" `5` from the target. **Remaining = 22 − 5 = 17.**
- Go left to node `4`: remaining = `17 − 4 = 13`.
- Go to node `11`: remaining = `13 − 11 = 2`.
- Go left to node `7`: remaining = `2 − 7 = −5`. Node `7` is a leaf. Remaining ≠ 0. **This path fails.**
- **Backtrack** to node `11`. Go right to node `2`: remaining = `2 − 2 = 0`. Node `2` is a leaf. **Remaining = 0!** ✅ **Found it!**

**The insight:** At every node, subtract the node's value from the remaining sum. When you reach a leaf, if the remaining sum is exactly `0`, the path is valid.

This is the **optimized approach** — we never store the actual path, we just carry the remaining sum downward.

### What would a brute force approach look like?

Instead of subtracting as we go, we could:
1. **Collect ALL root-to-leaf paths** (store each path as an array of values).
2. **After collecting**, loop through each path and check if its sum equals `targetSum`.

This works but wastes memory storing entire paths and time summing them afterward. The optimized approach avoids both by subtracting on-the-fly.

**Both approaches visit every node recursively in the same order.** The brute force just does extra work (storing + summing paths).

---

---

---

## Brute Force Solution — Recursive DFS (Collect All Paths)

### Intuition

The brute force approach thinks: *"Let me find ALL possible root-to-leaf paths first, then check if any of them sums to targetSum."*

**Building from Example 1:**

```
            5
           / \
          4   8
         /   / \
        11  13   4
       / \         \
      7   2         1
```

- Start at root `5`, build path `[5]`.
- Go left to `4`, path becomes `[5, 4]`.
- Go to `11`, path becomes `[5, 4, 11]`.
- Go left to `7` (leaf), path = `[5, 4, 11, 7]` → **save this path**. Backtrack.
- Go right to `2` (leaf), path = `[5, 4, 11, 2]` → **save this path**. Backtrack.
- ... continue for all branches ...
- Collected paths: `[5,4,11,7]`, `[5,4,11,2]`, `[5,8,13]`, `[5,8,4,1]`
- Now check each: `27`, **`22` ✅**, `26`, `18` → found `22` → return `true`.

### Algorithm — Brute Force (Recursive)

```
function hasPathSum(root, targetSum):

    BASE CASE:
    1. if root is null → return false         (empty tree, no paths)

    SETUP:
    2. allPaths = []                           (will store all root-to-leaf paths)

    HELPER — collectPaths(node, currentPath):
    3. if node is null → return                (dead end, nothing to add)
    4. currentPath.push(node.val)              (add this node to the path)
    5. if node is a leaf:
           allPaths.push(copy of currentPath)  (save complete path)
    6. collectPaths(node.left, currentPath)    (explore left)
    7. collectPaths(node.right, currentPath)   (explore right)
    8. currentPath.pop()                       (BACKTRACK: undo step 4)

    COLLECT:
    9. collectPaths(root, [])                  (start from root with empty path)

    CHECK:
    10. for each path in allPaths:
            if sum(path) === targetSum → return true
    11. return false                           (no path matched)
```

**Why backtracking (step 8)?**
When we finish exploring one branch and move to a sibling, we need to remove the current node from the path. Otherwise, the path would incorrectly contain nodes from a different branch.

---

### Code — Brute Force (JavaScript)

```javascript
var hasPathSum = function (root, targetSum) {
    // STEP 1 — Edge case: empty tree has no paths at all
    if (root === null) return false;

    // STEP 2 — This array will store ALL root-to-leaf paths
    const allPaths = [];

    // STEP 3 — Helper function to collect every root-to-leaf path
    function collectPaths(node, currentPath) {
        // STEP 3a — null node means this direction doesn't exist, just return
        if (node === null) return;

        // STEP 3b — Add current node's value to the path we're building
        currentPath.push(node.val);

        // STEP 3c — If this node is a leaf (no children), save a COPY of the current path
        if (node.left === null && node.right === null) {
            allPaths.push([...currentPath]); // spread creates a copy
        }

        // STEP 3d — Recurse into left and right children to explore deeper
        collectPaths(node.left, currentPath);
        collectPaths(node.right, currentPath);

        // STEP 3e — Backtrack: remove the current node so the path is correct for sibling branches
        currentPath.pop();
    }

    // STEP 4 — Kick off the path collection from the root with an empty path
    collectPaths(root, []);

    // STEP 5 — Check each collected path: does its sum equal targetSum?
    for (const path of allPaths) {
        let sum = 0;
        for (const val of path) {
            sum += val;
        }
        if (sum === targetSum) return true; // found a matching path
    }

    // STEP 6 — No path matched
    return false;
};
```

**Line-by-line explanation:**

| Line | What it does | Why |
|------|-------------|-----|
| `if (root === null) return false` | Empty tree → no paths → false | Guard against null input |
| `const allPaths = []` | Array to store all collected paths | We'll check sums later |
| `if (node === null) return` | Stop recursion at null children | Can't go further |
| `currentPath.push(node.val)` | Add current node to path being built | Building the path top-down |
| `if (node.left === null && node.right === null)` | Check if leaf | Only complete paths (root-to-leaf) count |
| `allPaths.push([...currentPath])` | Save a **copy** of path | Without copy, backtracking would modify the saved path too |
| `collectPaths(node.left, currentPath)` | Explore left subtree | DFS goes deep first |
| `collectPaths(node.right, currentPath)` | Explore right subtree | Then tries the other side |
| `currentPath.pop()` | **Backtrack** — remove this node | Path must be correct when we return to parent |
| `for (const path of allPaths)` | Loop through all collected paths | Check each one's sum |
| `if (sum === targetSum) return true` | Found a match! | Short-circuit: no need to check remaining paths |
| `return false` | No path summed to targetSum | All paths checked, none matched |

### Time & Space Complexity — Brute Force

#### First, the confusion: "isn't visiting every node just O(n)?"

Yes — *visiting* the nodes is O(n). But this brute force does **extra work beyond visiting**: at every leaf it **copies the whole path** from root down to that leaf into a list, and later it **adds up** each stored path. Copying and summing a path of length `h` is *not* free — it costs `h` operations. That extra factor of `h` is what pushes it from O(n) to O(n × h).

#### Build it from an example

Take a small balanced tree:

```
        1
       / \
      2   3
     / \   \
    4   5   6      ← 3 leaves: 4, 5, 6
```

The brute force produces these root-to-leaf paths:

```
[1, 2, 4]
[1, 2, 5]
[1, 3, 6]
```

Now count the actual operations:

**1. Copying the paths.** Each path has length `h` (= 3, the height). To *store* `[1,2,4]` you copy 3 numbers; same for the other two. So:

```
work = (number of leaves) × (length of each path) = leaves × h
```

**2. Summing the paths.** To check `1+2+4`, `1+2+5`, `1+3+6`, you again touch every element of every path → another `leaves × h`.

**Why "leaves × h" becomes "n × h":** in a tree the number of leaves can be up to about **n/2** (in a full binary tree, roughly half the nodes are leaves). So `leaves × h ≈ (n/2) × h`, and Big-O drops the constant `1/2` → **O(n × h)**.

#### Time Complexity: O(n × h)

- **Traversal:** We visit every node once → O(n).
- **Path copying:** At each leaf, we copy the current path. A path can be up to `h` nodes long (height of tree). There can be up to `n/2` leaves → copying costs O(leaves × h).
- **Sum checking:** After collection, we sum each path. Again O(leaves × h).
- **Total:** O(n) for traversal + O(leaves × h) for copying + O(leaves × h) for summing = **O(n × h)** (the `n × h` term dominates the lone `n`).
- **Balanced tree:** h ≈ log(n) → O(n log n).
- **Skewed tree:** h = n → O(n²).

**Space Complexity: O(n × h)**

- **allPaths storage:** Up to `n/2` leaves, each path up to length `h` → O(n × h) to store all paths.
- **Call stack:** O(h) for recursion depth.
- **currentPath array:** O(h) at most.
- **Dominant term:** O(n × h) for the stored paths.
- **Balanced tree:** O(n log n) space.
- **Skewed tree:** O(n²) space.

> **Why is this worse than the optimized?** We're storing entire paths (arrays of numbers) instead of just carrying a single number (remaining sum) through recursion.

---

## Dry Run — Brute Force: Example 1

`root = [5,4,8,11,null,13,4,7,2,null,null,null,1]`, `targetSum = 22`

```
            5
           / \
          4   8
         /   / \
        11  13   4
       / \         \
      7   2         1
```

> [!TIP]
> **How to read:** We trace the `collectPaths` function. Watch `currentPath` grow (going down) and shrink (backtracking up).

---

### 🟢 CALL 1: `collectPaths(node=5, path=[])`

- node=5, not null. Push 5 → `path = [5]`.
- Is 5 a leaf? No (has children 4 and 8). Don't save.
- Recurse left → node 4.

---

#### 🟢 CALL 2: `collectPaths(node=4, path=[5])`

- Push 4 → `path = [5, 4]`.
- Is 4 a leaf? No (has child 11). Don't save.
- Recurse left → node 11.

---

##### 🟢 CALL 3: `collectPaths(node=11, path=[5, 4])`

- Push 11 → `path = [5, 4, 11]`.
- Is 11 a leaf? No (has children 7 and 2). Don't save.
- Recurse left → node 7.

---

###### 🟢 CALL 4: `collectPaths(node=7, path=[5, 4, 11])`

- Push 7 → `path = [5, 4, 11, 7]`.
- Is 7 a leaf? Yes! **Save path → allPaths = [[5, 4, 11, 7]]**.
- Recurse left → null → return immediately.
- Recurse right → null → return immediately.
- **Backtrack:** pop 7 → `path = [5, 4, 11]`.

---

##### ⬅️ Back in CALL 3 (node=11)

- Recurse right → node 2.

###### 🟢 CALL 5: `collectPaths(node=2, path=[5, 4, 11])`

- Push 2 → `path = [5, 4, 11, 2]`.
- Is 2 a leaf? Yes! **Save path → allPaths = [[5,4,11,7], [5,4,11,2]]**.
- Recurse left/right → null → return.
- **Backtrack:** pop 2 → `path = [5, 4, 11]`.

---

##### ⬅️ Back in CALL 3 (node=11)

- Both children done. **Backtrack:** pop 11 → `path = [5, 4]`.

#### ⬅️ Back in CALL 2 (node=4)

- node 4 has no right child (null). Recurse right → null → return.
- **Backtrack:** pop 4 → `path = [5]`.

### ⬅️ Back in CALL 1 (node=5)

- Left subtree done. Now recurse right → node 8.

---

#### 🟢 CALL 6: `collectPaths(node=8, path=[5])`

- Push 8 → `path = [5, 8]`.
- Is 8 a leaf? No. Recurse left → node 13.

##### 🟢 CALL 7: `collectPaths(node=13, path=[5, 8])`

- Push 13 → `path = [5, 8, 13]`.
- Is 13 a leaf? Yes! **Save path → allPaths = [[5,4,11,7], [5,4,11,2], [5,8,13]]**.
- Recurse left/right → null → return.
- **Backtrack:** pop 13 → `path = [5, 8]`.

#### ⬅️ Back in CALL 6 (node=8)

- Recurse right → node 4 (the right child of 8).

##### 🟢 CALL 8: `collectPaths(node=4, path=[5, 8])`

- Push 4 → `path = [5, 8, 4]`.
- Is 4 a leaf? No (has right child 1). Recurse left → null → return.
- Recurse right → node 1.

###### 🟢 CALL 9: `collectPaths(node=1, path=[5, 8, 4])`

- Push 1 → `path = [5, 8, 4, 1]`.
- Is 1 a leaf? Yes! **Save path → allPaths = [[5,4,11,7], [5,4,11,2], [5,8,13], [5,8,4,1]]**.
- Recurse left/right → null → return.
- **Backtrack:** pop 1 → `path = [5, 8, 4]`.

##### ⬅️ Back in CALL 8: **Backtrack:** pop 4 → `path = [5, 8]`.

#### ⬅️ Back in CALL 6: **Backtrack:** pop 8 → `path = [5]`.

### ⬅️ Back in CALL 1: **Backtrack:** pop 5 → `path = []`. Collection done!

---

### Phase 2 — Check sums

| Path | Sum | = 22? |
|------|-----|-------|
| `[5, 4, 11, 7]` | 5+4+11+7 = **27** | No |
| `[5, 4, 11, 2]` | 5+4+11+2 = **22** | **Yes ✅** |

**Return `true`** — we found a match at the second path!

(We stop checking early because of short-circuit.)

### Final Answer: **true** ✅

---

## Dry Run — Brute Force: Example 2

`root = [1, 2, 3]`, `targetSum = 5`

```
        1
       / \
      2   3
```

### Collection Phase

| Call | Node | Path after push | Leaf? | Saved? | Path after backtrack |
|------|------|-----------------|-------|--------|---------------------|
| 1 | 1 | `[1]` | No | — | (continues) |
| 2 | 2 | `[1, 2]` | Yes | `[1, 2]` saved | pop → `[1]` |
| 3 | 3 | `[1, 3]` | Yes | `[1, 3]` saved | pop → `[1]` |
| back | 1 | — | — | — | pop → `[]` |

**allPaths = [[1, 2], [1, 3]]**

### Check Phase

| Path | Sum | = 5? |
|------|-----|------|
| `[1, 2]` | 3 | No |
| `[1, 3]` | 4 | No |

**Return `false`** ✅

---

---

---

## Optimized Solution — Top-Down Recursive (Subtract as You Go)

### Intuition

Instead of collecting paths and summing later, we **subtract each node's value from targetSum as we go down**. When we reach a leaf, if the remaining sum is `0`, the path is valid.

**Building from Example 1:**

```
            5          targetSum = 22
           / \
          4   8
         /   / \
        11  13   4
       / \         \
      7   2         1
```

- At node `5`: remaining = 22 − 5 = **17**
- At node `4`: remaining = 17 − 4 = **13**
- At node `11`: remaining = 13 − 11 = **2**
- At node `7` (leaf): remaining = 2 − 7 = **−5** ≠ 0 → ❌
- At node `2` (leaf): remaining = 2 − 2 = **0** = 0 → ✅ **Found!**

**Why is this better than brute force?**
- No path arrays stored — just a single number (`remaining`) passed through recursion.
- No post-processing — the check happens right at the leaf.
- Same traversal pattern (DFS), but without the overhead.

---

### Algorithm — Top-Down Recursive

```
function hasPathSum(node, targetSum):

    BASE CASE:
    1. if node is null → return false            (no path through null)

    SUBTRACT:
    2. targetSum = targetSum − node.val           (subtract current node's value)

    LEAF CHECK:
    3. if node is a leaf (no left AND no right child):
           return targetSum === 0                 (remaining = 0 means path sums correctly)

    RECURSE:
    4. return hasPathSum(node.left, targetSum) OR hasPathSum(node.right, targetSum)
       // if EITHER subtree finds a valid path, return true
```

**Why `OR` (||)?**
We only need **one** valid path. If the left subtree finds one, we're done (short-circuit — don't even check right). If left fails, try right.

---

### Code — Optimized Recursive (JavaScript)

```javascript
var hasPathSum = function (root, targetSum) {
    // STEP 1 — Base case: null node means no path exists here
    if (root === null) return false;

    // STEP 2 — Subtract current node's value from targetSum
    targetSum -= root.val;

    // STEP 3 — If this is a leaf, check if remaining sum is exactly 0
    if (root.left === null && root.right === null) {
        return targetSum === 0;
    }

    // STEP 4 — Not a leaf: check left OR right subtree (short-circuits if left finds it)
    return hasPathSum(root.left, targetSum) || hasPathSum(root.right, targetSum);
};
```

**Line-by-line explanation:**

| Line | What it does | Why |
|------|-------------|-----|
| `if (root === null) return false` | Null → no path exists | Stops recursion at dead ends. Also handles empty tree. |
| `targetSum -= root.val` | Subtract current node's value | We "consume" this node's contribution to the path sum |
| `if (root.left === null && root.right === null)` | Check if leaf | Only at a leaf can we verify the full path sum |
| `return targetSum === 0` | Remaining = 0 means path is valid | All values along the path summed to the original targetSum |
| `return hasPathSum(root.left, targetSum) \|\| ...` | Try left, then right | `\|\|` short-circuits: if left returns true, right is never called |

> [!IMPORTANT]
> `targetSum -= root.val` modifies the **local copy** of `targetSum` (since numbers are primitives in JS). So when the right subtree is checked, it uses the correctly subtracted value. This is NOT a mutation problem — each function call has its own `targetSum`.

### Time & Space Complexity — Optimized (Recursive)

**Time Complexity: O(n)**

- We visit each node **at most once**.
- At each node, we do O(1) work: one subtraction, one comparison, one return.
- **No extra loops for summing paths** — the subtraction happens inline.
- Total: **O(n)** — strictly better than brute force's O(n × h).

**How did we arrive at this?** In brute force, we had O(n) traversal PLUS O(leaves × h) for copying and summing paths. Here, we eliminated the copying and summing entirely. Each node does constant work → O(n).

**Space Complexity: O(h)** where `h` = height of the tree

- The only space used is the **recursion call stack**.
- The deepest the stack gets = height of the tree.
  - **Balanced tree:** h ≈ log(n) → **O(log n)** space.
  - **Skewed tree:** h = n → **O(n)** space.
- **No path arrays, no allPaths storage** — just the stack frames.

**How did we arrive at this?** Brute force stored all paths: O(n × h) space. Here, we only have the call stack (O(h)) and one number per frame (targetSum). No extra data structures.

---

## Dry Run — Optimized Recursive: Example 1

`root = [5,4,8,11,null,13,4,7,2,null,null,null,1]`, `targetSum = 22`

```
            5
           / \
          4   8
         /   / \
        11  13   4
       / \         \
      7   2         1
```

> [!TIP]
> Watch `targetSum` shrink as we go down. At each leaf, we check if it reached `0`.

---

### 🟢 CALL 1: `hasPathSum(node=5, targetSum=22)`

- node=5, not null.
- `targetSum = 22 − 5 = 17`.
- Is 5 a leaf? No. Recurse left.

---

#### 🟢 CALL 2: `hasPathSum(node=4, targetSum=17)`

- `targetSum = 17 − 4 = 13`.
- Is 4 a leaf? No. Recurse left.

---

##### 🟢 CALL 3: `hasPathSum(node=11, targetSum=13)`

- `targetSum = 13 − 11 = 2`.
- Is 11 a leaf? No. Recurse left.

---

###### 🟢 CALL 4: `hasPathSum(node=7, targetSum=2)`

- `targetSum = 2 − 7 = −5`.
- Is 7 a leaf? **Yes** (no children).
- `targetSum === 0`? −5 ≠ 0 → **return false**.

---

##### ⬅️ Back in CALL 3 (node=11)

- Left returned `false`. Try right (because of `||`).

###### 🟢 CALL 5: `hasPathSum(node=2, targetSum=2)`

- `targetSum = 2 − 2 = 0`.
- Is 2 a leaf? **Yes** (no children).
- `targetSum === 0`? 0 === 0 → **return true** ✅

---

##### ⬅️ Back in CALL 3 (node=11)

- `false || true` = **true**. Return `true`.

#### ⬅️ Back in CALL 2 (node=4)

- Left returned `true`. `||` short-circuits — **don't check right**. Return `true`.

### ⬅️ Back in CALL 1 (node=5)

- Left returned `true`. `||` short-circuits — **don't check right subtree (node 8) at all!** Return `true`.

### Final Answer: **true** ✅

**Notice:** The optimized solution **never visited nodes 8, 13, 4(right), 1** because `||` short-circuited once a valid path was found!

---

### Summary Table

| Call | Node | targetSum before | After subtract | Leaf? | Result |
|------|------|-----------------|---------------|-------|--------|
| 1 | 5 | 22 | 17 | No | recurse |
| 2 | 4 | 17 | 13 | No | recurse |
| 3 | 11 | 13 | 2 | No | recurse |
| 4 | 7 | 2 | −5 | Yes | **false** |
| 5 | 2 | 2 | 0 | Yes | **true ✅** |
| 3 | 11 | — | — | — | false \|\| true = **true** |
| 2 | 4 | — | — | — | true (short-circuit) |
| 1 | 5 | — | — | — | true (short-circuit) |

### Visualizing the remaining sum flowing down

```
            5   (22 − 5 = 17)
           /
          4     (17 − 4 = 13)
         /
        11      (13 − 11 = 2)
       / \
      7   2
  (2−7=−5) (2−2=0 ✅)
   false    true
```

---

## Dry Run — Optimized Recursive: Example 2

`root = [1, 2, 3]`, `targetSum = 5`

```
        1
       / \
      2   3
```

### 🟢 CALL 1: `hasPathSum(node=1, targetSum=5)`

- `targetSum = 5 − 1 = 4`. Not a leaf. Recurse left.

#### 🟢 CALL 2: `hasPathSum(node=2, targetSum=4)`

- `targetSum = 4 − 2 = 2`. Is 2 a leaf? **Yes**. `2 === 0`? No → **return false**.

### ⬅️ Back in CALL 1

- Left returned false. Try right.

#### 🟢 CALL 3: `hasPathSum(node=3, targetSum=4)`

- `targetSum = 4 − 3 = 1`. Is 3 a leaf? **Yes**. `1 === 0`? No → **return false**.

### ⬅️ Back in CALL 1

- `false || false` = **false**. Return `false`.

### Final Answer: **false** ✅

| Call | Node | targetSum | After subtract | Leaf? | Result |
|------|------|-----------|---------------|-------|--------|
| 1 | 1 | 5 | 4 | No | recurse |
| 2 | 2 | 4 | 2 | Yes | **false** |
| 3 | 3 | 4 | 1 | Yes | **false** |
| 1 | 1 | — | — | — | false \|\| false = **false** |

---

---

---

## Iterative Solution — Stack-Based DFS

### Intuition

Same logic as the optimized recursive solution, but instead of using the call stack (recursion), we manage our own **explicit stack**. We push `(node, remainingSum)` pairs onto the stack.

This avoids potential stack overflow on very deep trees.

**The idea is identical to the recursive approach:**
- At each node, subtract its value from the remaining sum.
- If we reach a leaf with remaining = 0, return true.

---

### Algorithm — Iterative DFS

```
function hasPathSum(root, targetSum):

    1. if root is null → return false

    2. stack = [(root, targetSum − root.val)]   // start with root, already subtracted

    3. while stack is not empty:
           a. (node, remaining) = stack.pop()    // take the most recently added
           b. if node is a leaf AND remaining === 0:
                  return true                     // found valid path!
           c. if node.right exists:
                  stack.push((node.right, remaining − node.right.val))
           d. if node.left exists:
                  stack.push((node.left, remaining − node.left.val))

    4. return false                              // exhausted all paths, none matched
```

---

### Code — Iterative DFS (JavaScript)

```javascript
var hasPathSum = function (root, targetSum) {
    // STEP 1 — Edge case: empty tree has no paths
    if (root === null) return false;

    // STEP 2 — Initialize stack with root; subtract root's value immediately
    const stack = [[root, targetSum - root.val]];

    // STEP 3 — Process nodes until stack is empty
    while (stack.length > 0) {
        // STEP 3a — Pop the top element (most recently added node)
        const [node, remaining] = stack.pop();

        // STEP 3b — If this is a leaf and remaining is 0, we found a valid path
        if (node.left === null && node.right === null && remaining === 0) {
            return true;
        }

        // STEP 3c — Push right child with updated remaining sum
        if (node.right) {
            stack.push([node.right, remaining - node.right.val]);
        }

        // STEP 3d — Push left child with updated remaining sum
        // (pushed AFTER right so left is processed first — mimics recursion order)
        if (node.left) {
            stack.push([node.left, remaining - node.left.val]);
        }
    }

    // STEP 4 — No valid path found
    return false;
};
```

**Line-by-line explanation:**

| Line | What it does | Why |
|------|-------------|-----|
| `if (root === null) return false` | Empty tree guard | No nodes = no paths |
| `[[root, targetSum - root.val]]` | Seed stack with root and its remaining sum | We subtract root's value immediately so the pattern is consistent |
| `while (stack.length > 0)` | Keep going until all paths explored | Stack empty = all nodes processed |
| `const [node, remaining] = stack.pop()` | Pop most recent node (DFS order) | `pop()` gives LIFO = depth-first |
| `node.left === null && node.right === null && remaining === 0` | Leaf with remaining = 0 | All three conditions must be true for a valid path |
| `stack.push([node.right, remaining - node.right.val])` | Push right child | Subtract right child's value before pushing |
| `stack.push([node.left, remaining - node.left.val])` | Push left child **after** right | Stack is LIFO, so left (pushed last) will be popped first → same order as recursion |
| `return false` | No path matched | All paths exhausted |

> **Why push right before left?** The stack is LIFO (Last In, First Out). If we push right first, then left, the left child will be on top of the stack and popped first. This mimics the natural left-before-right order of recursion.

### Time & Space Complexity — Iterative DFS

**Time Complexity: O(n)**

- Same as the recursive approach — each node is visited at most once.
- At each node: O(1) work (pop, compare, push).
- Total: **O(n)**.

**Space Complexity: O(h)** where `h` = height of the tree

- The stack holds at most one path's worth of nodes at a time.
- Maximum stack size = height of the tree.
  - **Balanced tree:** O(log n).
  - **Skewed tree:** O(n).
- Same as recursive approach, but we avoid the system call stack overhead.

---

## Dry Run — Iterative DFS: Example 1

`root = [5,4,8,11,null,13,4,7,2,null,null,null,1]`, `targetSum = 22`

```
            5
           / \
          4   8
         /   / \
        11  13   4
       / \         \
      7   2         1
```

### Initial State

```
stack = [(5, 22−5)] = [(5, 17)]
```

---

### 🌀 Iteration 1 — Pop (5, 17)

- node=5, remaining=17. Leaf? No.
- Push right child 8: remaining = 17 − 8 = 9 → push `(8, 9)`.
- Push left child 4: remaining = 17 − 4 = 13 → push `(4, 13)`.

```
stack = [(8, 9), (4, 13)]     ← (4,13) is on top
```

---

### 🌀 Iteration 2 — Pop (4, 13)

- node=4, remaining=13. Leaf? No.
- Right child of 4 = null → skip.
- Push left child 11: remaining = 13 − 11 = 2 → push `(11, 2)`.

```
stack = [(8, 9), (11, 2)]     ← (11,2) is on top
```

---

### 🌀 Iteration 3 — Pop (11, 2)

- node=11, remaining=2. Leaf? No.
- Push right child 2: remaining = 2 − 2 = 0 → push `(2, 0)`.
- Push left child 7: remaining = 2 − 7 = −5 → push `(7, −5)`.

```
stack = [(8, 9), (2, 0), (7, −5)]     ← (7,−5) is on top
```

---

### 🌀 Iteration 4 — Pop (7, −5)

- node=7, remaining=−5. Leaf? **Yes**. remaining === 0? −5 ≠ 0 → **not a valid path**.

```
stack = [(8, 9), (2, 0)]     ← (2,0) is on top
```

---

### 🌀 Iteration 5 — Pop (2, 0)

- node=2, remaining=0. Leaf? **Yes**. remaining === 0? **0 === 0 → return true!** ✅

### Final Answer: **true** ✅

**We never processed node 8 and its subtree — the stack still had `(8, 9)` but we returned early!**

---

### Step-by-step Table

| Iter | Popped | remaining | Leaf? | remaining=0? | Action | Stack after |
|------|--------|-----------|-------|-------------|--------|-------------|
| 1 | (5, 17) | 17 | No | — | Push (8,9), (4,13) | `[(8,9), (4,13)]` |
| 2 | (4, 13) | 13 | No | — | Push (11,2) | `[(8,9), (11,2)]` |
| 3 | (11, 2) | 2 | No | — | Push (2,0), (7,−5) | `[(8,9), (2,0), (7,−5)]` |
| 4 | (7, −5) | −5 | Yes | No | Skip | `[(8,9), (2,0)]` |
| 5 | (2, 0) | 0 | Yes | **Yes** | **Return true** ✅ | — |

---

## Dry Run — Iterative DFS: Example 2

`root = [1, 2, 3]`, `targetSum = 5`

```
        1
       / \
      2   3
```

### Initial State

```
stack = [(1, 5−1)] = [(1, 4)]
```

---

### 🌀 Iteration 1 — Pop (1, 4)

- node=1, remaining=4. Leaf? No.
- Push right child 3: remaining = 4 − 3 = 1 → push `(3, 1)`.
- Push left child 2: remaining = 4 − 2 = 2 → push `(2, 2)`.

```
stack = [(3, 1), (2, 2)]
```

---

### 🌀 Iteration 2 — Pop (2, 2)

- node=2, remaining=2. Leaf? **Yes**. remaining === 0? 2 ≠ 0 → **not valid**.

```
stack = [(3, 1)]
```

---

### 🌀 Iteration 3 — Pop (3, 1)

- node=3, remaining=1. Leaf? **Yes**. remaining === 0? 1 ≠ 0 → **not valid**.

```
stack = []     ← empty
```

---

### Stack is empty → exit loop → **return false** ✅

| Iter | Popped | remaining | Leaf? | remaining=0? | Stack after |
|------|--------|-----------|-------|-------------|-------------|
| 1 | (1, 4) | 4 | No | — | `[(3,1), (2,2)]` |
| 2 | (2, 2) | 2 | Yes | No | `[(3,1)]` |
| 3 | (3, 1) | 1 | Yes | No | `[]` |

### Final Answer: **false** ✅

---

---

## Complexity Comparison

Let `n` = number of nodes, `h` = height of tree.

| Approach | Time | Space | Notes |
|---|---|---|---|
| **Brute Force (Collect Paths)** | O(n × h) | O(n × h) | Stores all paths, sums them afterward. Most overhead. |
| **Optimized Recursive (Top-Down)** | O(n) | O(h) call stack | Subtracts on-the-fly. Cleanest code. Can short-circuit via `\|\|`. |
| **Iterative DFS (Stack)** | O(n) | O(h) explicit stack | Same logic as recursive, avoids call stack overflow on deep trees. |

> - **Balanced tree:** h ≈ log(n). Both optimized approaches use O(log n) space.
> - **Skewed tree:** h = n. All approaches use O(n) space (brute force uses O(n²) for path storage).
> - **Short-circuit advantage:** Both the recursive `||` and iterative approach can stop early when a valid path is found. Brute force always visits ALL nodes before checking.

---

## Edge Cases to Remember

| Input | Expected | Why |
|---|---|---|
| `root = null, targetSum = 0` | **false** | Empty tree has no paths — not even a zero-length path |
| `root = [1], targetSum = 1` | **true** | Single node is also a leaf; 1 === 1 |
| `root = [1], targetSum = 2` | **false** | Single leaf, sum = 1 ≠ 2 |
| `root = [1, 2], targetSum = 1` | **false** | Node 1 is NOT a leaf (has left child). Path 1→2 sums to 3. |
| Negative values in tree | Works fine | Subtraction handles negatives naturally |

---

## Key Takeaways

1. **Path Sum = root-to-leaf only.** The path must end at a leaf (node with no children). Stopping at an internal node doesn't count.
2. **The subtract trick:** Instead of storing the path and summing at the end, subtract each node's value from `targetSum` as you go down. At a leaf, check if `remaining === 0`.
3. **Brute force collects all paths** → O(n × h) time and space. Optimized subtracts on-the-fly → O(n) time, O(h) space.
4. **`||` short-circuits:** In the recursive approach, `left || right` stops early if the left subtree already found a valid path.
5. **Iterative DFS** uses an explicit stack with `(node, remaining)` pairs — same logic, no recursion overhead.
6. **Push right before left** in iterative DFS so that left is popped first (LIFO), matching natural recursion order.
7. **null returns false**, not "found a path with sum 0". This is critical for the empty tree case (`root = null, targetSum = 0` → false).
