### [Path Sum II: Leetcode 113](https://leetcode.com/problems/path-sum-ii/description/)

---

## Understanding the Problem

We are given the `root` of a binary tree and an integer `targetSum`. We need to return **all root-to-leaf paths** where the sum of all node values along the path equals `targetSum`. Each path is returned as an array of node values.

**Key definitions:**
- **Leaf node** = a node with **no children** (both left and right are `null`).
- **Root-to-leaf path** = a path starting at the root and ending at a leaf.
- Unlike Path Sum I (which returns `true`/`false`), here we **return all matching paths** as arrays.

> [!IMPORTANT]
> The path MUST end at a **leaf**. A path from root to an internal node does NOT count, even if the sum matches.

---

### LeetCode Examples

**Example 1:** `root = [5,4,8,11,null,13,4,7,2,null,null,5,1]`, `targetSum = 22`

```
            5
           / \
          4   8
         /   / \
        11  13   4
       / \      / \
      7   2    5   1
```

- All root-to-leaf paths:
  - `5 → 4 → 11 → 7` = 27
  - `5 → 4 → 11 → 2` = **22** ✅
  - `5 → 8 → 13` = 26
  - `5 → 8 → 4 → 5` = **22** ✅
  - `5 → 8 → 4 → 1` = 18
- **Expected output: [[5,4,11,2],[5,8,4,5]]** ✅

**Example 2:** `root = [1,2,3]`, `targetSum = 5`

```
        1
       / \
      2   3
```

- Paths: `1 → 2` = 3, `1 → 3` = 4. Neither equals 5.
- **Expected output: []** ✅

**Example 3:** `root = [1,2]`, `targetSum = 1`

```
        1
       /
      2
```

- Only path: `1 → 2` = 3 ≠ 1.
- Node `1` is NOT a leaf (has left child), so `[1]` is not a valid path.
- **Expected output: []** ✅

---

## Building the Intuition from Example

Let's use **Example 1** to figure out the approach step by step.

```
            5          targetSum = 22
           / \
          4   8
         /   / \
        11  13   4
       / \      / \
      7   2    5   1
```

**Question:** Find ALL root-to-leaf paths that sum to 22.

### Thinking step by step (Top-Down)

Imagine you're standing at the root (node `5`). You need to reach leaves with a total sum of `22`.

- At node `5`: I've "used up" `5` from the target. **Remaining = 22 − 5 = 17.**
- Go left to node `4`: remaining = `17 − 4 = 13`.
- Go to node `11`: remaining = `13 − 11 = 2`.
- Go left to node `7`: remaining = `2 − 7 = −5`. Leaf, remaining ≠ 0. **Path fails.**
- **Backtrack** to node `11`. Go right to node `2`: remaining = `2 − 2 = 0`. Leaf, **remaining = 0!** ✅ **Save path: [5, 4, 11, 2].**
- **Backtrack** all the way to root. Now explore the right subtree.
- At node `8`: remaining = `17 − 8 = 9`.
- Go left to `13` (leaf): remaining = `9 − 13 = −4`. ❌
- Go right to `4`: remaining = `9 − 4 = 5`.
- Go left to `5` (leaf): remaining = `5 − 5 = 0`. ✅ **Save path: [5, 8, 4, 5].**
- Go right to `1` (leaf): remaining = `5 − 1 = 4`. ❌

**Result: [[5, 4, 11, 2], [5, 8, 4, 5]]** — matches the expected output!

**The insight:** At every node, subtract the node's value from the remaining sum. **While going down, keep building the current path.** When you reach a leaf:
- If remaining = 0 → save a copy of the current path to result.
- If remaining ≠ 0 → discard (just backtrack).

After exploring both children, **backtrack** (remove the current node from the path) so the path is correct for sibling branches.

This is the **optimized approach** — we only store valid paths, and we check the sum inline (no extra summing loop).

### What would a brute force approach look like?

Instead of checking the sum inline, we could:
1. **Collect ALL root-to-leaf paths** (store every path, valid or not).
2. **After collecting**, loop through each path, compute its sum, and keep only paths where sum === targetSum.

This does the same traversal but wastes memory storing ALL paths (not just valid ones) and wastes time summing them afterward. The optimized approach avoids both.

**Both approaches visit every node recursively in the same order and use backtracking.** The brute force just does extra work (storing all paths + summing them later).

---
---
---

## Optimized Solution — Top-Down Recursive (Subtract as You Go)

### Intuition

Instead of collecting all paths and filtering later, we **subtract each node's value from targetSum as we go down** and **build the current path simultaneously**. When we reach a leaf:
- If remaining = 0 → valid path, save a copy to result.
- If remaining ≠ 0 → skip, just backtrack.

After exploring both children, **pop the current node from the path** (backtracking).

**Why is this better than brute force?**
- We only save **valid paths** (not all paths).
- No post-processing summing loop — the check happens right at the leaf.
- Same traversal pattern (DFS + backtracking), but without the overhead.

---

### Algorithm — Top-Down Recursive

```
function pathSum(root, targetSum):

    SETUP:
    1. result = []                                  (stores all valid paths)

    HELPER — dfs(node, remaining, currentPath):
    2. if node is null → return                     (dead end)
    3. currentPath.push(node.val)                   (add node to path)
    4. remaining = remaining − node.val             (subtract from remaining)
    5. if node is a leaf AND remaining === 0:
           result.push(copy of currentPath)         (save valid path)
    6. dfs(node.left, remaining, currentPath)       (explore left)
    7. dfs(node.right, remaining, currentPath)      (explore right)
    8. currentPath.pop()                            (BACKTRACK: undo step 3)

    KICK OFF:
    9. dfs(root, targetSum, [])
    10. return result
```

**Why backtracking (step 8)?**
When we finish exploring one branch and move to a sibling, we need to remove the current node from the path. Otherwise, the path would incorrectly contain nodes from a different branch.

---

### Code — Optimized Recursive (JavaScript)

```javascript
var pathSum = function (root, targetSum) {
    // STEP 1 — Result array to store all valid root-to-leaf paths
    const result = [];

    // STEP 2 — Helper function: DFS with backtracking
    function dfs(node, remaining, currentPath) {
        // STEP 2a — null node means this direction doesn't exist, just return
        if (node === null) return;

        // STEP 2b — Add current node's value to the path we're building
        currentPath.push(node.val);

        // STEP 2c — Subtract current node's value from remaining sum
        remaining -= node.val;

        // STEP 2d — If this is a leaf and remaining is exactly 0, save this path
        if (node.left === null && node.right === null && remaining === 0) {
            result.push([...currentPath]); // spread creates a copy
        }

        // STEP 2e — Recurse into left and right children
        dfs(node.left, remaining, currentPath);
        dfs(node.right, remaining, currentPath);

        // STEP 2f — Backtrack: remove current node so path is correct for siblings
        currentPath.pop();
    }

    // STEP 3 — Start DFS from root with full targetSum and empty path
    dfs(root, targetSum, []);

    // STEP 4 — Return all collected valid paths
    return result;
};
```

**Line-by-line explanation:**

| Line | What it does | Why |
|------|-------------|-----|
| `const result = []` | Array to store all valid paths | Final answer returned at the end |
| `if (node === null) return` | Stop recursion at null | Can't go further down |
| `currentPath.push(node.val)` | Add current node to path | Building path top-down |
| `remaining -= node.val` | Subtract node's value | "Consuming" this node's contribution |
| `node.left === null && node.right === null && remaining === 0` | Leaf with remaining = 0? | Only complete valid paths should be saved |
| `result.push([...currentPath])` | Save a **copy** of path | Without copy, backtracking would modify the saved path |
| `dfs(node.left, remaining, currentPath)` | Explore left subtree | DFS goes deep first |
| `dfs(node.right, remaining, currentPath)` | Explore right subtree | Then tries the other side |
| `currentPath.pop()` | **Backtrack** — remove this node | Path must be correct for sibling branches |
| `dfs(root, targetSum, [])` | Start the DFS | Begin at root with full target and empty path |
| `return result` | Return all valid paths | Could be `[]` if no paths match |

> [!IMPORTANT]
> `remaining -= node.val` modifies the **local copy** of `remaining` (numbers are primitives in JS). Each recursive call has its own `remaining`. BUT `currentPath` is an **array (object)**, so it's shared across all calls — that's why we need `pop()` to backtrack.

### Time & Space Complexity — Optimized (Recursive)

#### Time Complexity: O(n × h)

- **Traversal:** We visit each node once → O(n).
- **Path copying:** At each valid leaf, we copy the current path of length up to `h`. In worst case all leaves are valid → up to `n/2` copies × length `h`.
- **Total:** O(n) traversal + O(valid_leaves × h) copying.
- **Worst case** (all leaves valid): O(n × h).
- **Best case** (no valid paths): O(n) — just traversal, no copying.

**But wait — why is "path copying" counted separately from traversal?**

When we pass `currentPath` into a recursive call like `dfs(node.left, remaining, currentPath)`, this is **O(1)** — because arrays in JavaScript are passed by **reference** (a pointer to the same array in memory), not by value. No new array is created. That's why `push()` and `pop()` inside child calls affect the same array the parent sees.

The extra O(h) cost comes specifically from `result.push([...currentPath])`. The spread `[...currentPath]` **iterates through every element** and creates a **brand new independent array**. If `currentPath` has `h` elements, this costs O(h).

**Why can't we just save the reference instead of copying?**

```javascript
// ❌ Without copy — saving reference
result.push(currentPath);
// currentPath = [5, 4, 11, 2] at this point

// Later, backtracking happens...
currentPath.pop(); // → [5, 4, 11]
currentPath.pop(); // → [5, 4]
currentPath.pop(); // → [5]
currentPath.pop(); // → []

// result[0] is the SAME array → it's now [] too! 😱
```

Since `result[0]` and `currentPath` point to the **exact same array in memory**, backtracking (pop) destroys the saved path. Think of it like:
- **Reference** = writing down someone's home address. If they repaint, your view changes too.
- **Copy (`[...currentPath]`)** = taking a photo. The photo stays the same no matter what changes later.

So we **must** copy, and that copy costs O(h) per valid leaf.

| Operation | Cost | Why |
|-----------|------|-----|
| `dfs(node.left, remaining, currentPath)` | O(1) | Passing a **reference** — no array copying |
| `currentPath.push(node.val)` | O(1) | Adding one element |
| `currentPath.pop()` | O(1) | Removing one element |
| `result.push([...currentPath])` | **O(h)** | Creates a **new array** by iterating all `h` elements |

**How did we arrive at the total?** Each node is visited once: O(n). At each valid leaf, copying a path of length `h` costs O(h). A balanced tree has ~n/2 leaves, each with path length ~log(n), giving O(n log n). For a skewed tree, there's only 1 leaf with path length n, so copying costs O(n) → total O(n).

- **Balanced tree:** O(n log n) worst case.
- **Skewed tree:** O(n).

#### Space Complexity: O(h) auxiliary

- **Call stack:** O(h) for recursion depth.
- **currentPath array:** At most `h` elements.
- **result array:** Not counted as auxiliary (it's the required output).
- **Balanced tree:** O(log n).
- **Skewed tree:** O(n).

**How did we arrive at this?** The recursion goes as deep as the tree height. At each level, we store one node in `currentPath` and one stack frame. Both are bounded by `h`.

---

## Dry Run — Optimized Recursive: Example 1

`root = [5,4,8,11,null,13,4,7,2,null,null,5,1]`, `targetSum = 22`

```
            5
           / \
          4   8
         /   / \
        11  13   4
       / \      / \
      7   2    5   1
```

> [!TIP]
> Watch `remaining` shrink as we go down and `currentPath` grow. At each leaf, check if remaining = 0.

---

### 🟢 CALL 1: `dfs(node=5, remaining=22, path=[])`

- node=5, not null. Push 5 → `path = [5]`.
- `remaining = 22 − 5 = 17`.
- Is 5 a leaf? No (has children 4 and 8). Don't save.
- Recurse left → node 4.

---

#### 🟢 CALL 2: `dfs(node=4, remaining=17, path=[5])`

- Push 4 → `path = [5, 4]`.
- `remaining = 17 − 4 = 13`.
- Is 4 a leaf? No (has child 11). Don't save.
- Recurse left → node 11.

---

##### 🟢 CALL 3: `dfs(node=11, remaining=13, path=[5, 4])`

- Push 11 → `path = [5, 4, 11]`.
- `remaining = 13 − 11 = 2`.
- Is 11 a leaf? No (has children 7 and 2). Don't save.
- Recurse left → node 7.

---

###### 🟢 CALL 4: `dfs(node=7, remaining=2, path=[5, 4, 11])`

- Push 7 → `path = [5, 4, 11, 7]`.
- `remaining = 2 − 7 = −5`.
- Is 7 a leaf? **Yes**. remaining === 0? −5 ≠ 0 → **don't save**.
- Recurse left → null → return. Recurse right → null → return.
- **Backtrack:** pop 7 → `path = [5, 4, 11]`.

---

##### ⬅️ Back in CALL 3 (node=11)

- Left returned. Now recurse right → node 2.

###### 🟢 CALL 5: `dfs(node=2, remaining=2, path=[5, 4, 11])`

- Push 2 → `path = [5, 4, 11, 2]`.
- `remaining = 2 − 2 = 0`.
- Is 2 a leaf? **Yes**. remaining === 0? **0 === 0 → save path!**
- **result = [[5, 4, 11, 2]]** ✅
- Recurse left/right → null → return.
- **Backtrack:** pop 2 → `path = [5, 4, 11]`.

---

##### ⬅️ Back in CALL 3 (node=11)

- Both children done. **Backtrack:** pop 11 → `path = [5, 4]`.

#### ⬅️ Back in CALL 2 (node=4)

- node 4 has no right child. Recurse right → null → return.
- **Backtrack:** pop 4 → `path = [5]`.

### ⬅️ Back in CALL 1 (node=5)

- Left subtree done. Now recurse right → node 8.

---

#### 🟢 CALL 6: `dfs(node=8, remaining=17, path=[5])`

- Push 8 → `path = [5, 8]`.
- `remaining = 17 − 8 = 9`.
- Is 8 a leaf? No. Recurse left → node 13.

##### 🟢 CALL 7: `dfs(node=13, remaining=9, path=[5, 8])`

- Push 13 → `path = [5, 8, 13]`.
- `remaining = 9 − 13 = −4`.
- Is 13 a leaf? **Yes**. remaining === 0? −4 ≠ 0 → **don't save**.
- Recurse left/right → null → return.
- **Backtrack:** pop 13 → `path = [5, 8]`.

#### ⬅️ Back in CALL 6 (node=8)

- Recurse right → node 4 (right child of 8).

##### 🟢 CALL 8: `dfs(node=4, remaining=9, path=[5, 8])`

- Push 4 → `path = [5, 8, 4]`.
- `remaining = 9 − 4 = 5`.
- Is 4 a leaf? No (has children 5 and 1). Recurse left → node 5.

###### 🟢 CALL 9: `dfs(node=5, remaining=5, path=[5, 8, 4])`

- Push 5 → `path = [5, 8, 4, 5]`.
- `remaining = 5 − 5 = 0`.
- Is 5 a leaf? **Yes**. remaining === 0? **0 === 0 → save path!**
- **result = [[5, 4, 11, 2], [5, 8, 4, 5]]** ✅
- Recurse left/right → null → return.
- **Backtrack:** pop 5 → `path = [5, 8, 4]`.

##### ⬅️ Back in CALL 8 (node=4)

- Recurse right → node 1.

###### 🟢 CALL 10: `dfs(node=1, remaining=5, path=[5, 8, 4])`

- Push 1 → `path = [5, 8, 4, 1]`.
- `remaining = 5 − 1 = 4`.
- Is 1 a leaf? **Yes**. remaining === 0? 4 ≠ 0 → **don't save**.
- Recurse left/right → null → return.
- **Backtrack:** pop 1 → `path = [5, 8, 4]`.

##### ⬅️ Back in CALL 8: **Backtrack:** pop 4 → `path = [5, 8]`.

#### ⬅️ Back in CALL 6: **Backtrack:** pop 8 → `path = [5]`.

### ⬅️ Back in CALL 1: **Backtrack:** pop 5 → `path = []`. DFS complete!

---

### Summary Table

| Call | Node | remaining before | After subtract | Leaf? | remaining=0? | Action |
|------|------|-----------------|---------------|-------|-------------|--------|
| 1 | 5 | 22 | 17 | No | — | recurse |
| 2 | 4 | 17 | 13 | No | — | recurse |
| 3 | 11 | 13 | 2 | No | — | recurse |
| 4 | 7 | 2 | −5 | Yes | No | skip |
| 5 | 2 | 2 | 0 | Yes | **Yes** | **save [5,4,11,2]** ✅ |
| 6 | 8 | 17 | 9 | No | — | recurse |
| 7 | 13 | 9 | −4 | Yes | No | skip |
| 8 | 4 | 9 | 5 | No | — | recurse |
| 9 | 5 | 5 | 0 | Yes | **Yes** | **save [5,8,4,5]** ✅ |
| 10 | 1 | 5 | 4 | Yes | No | skip |

### Visualizing the remaining sum flowing down

```
              5   (22−5=17)
             / \
            4   8   (17−4=13) (17−8=9)
           /   / \
         11  13   4   (13−11=2) (9−13=−4 ❌) (9−4=5)
        / \      / \
       7   2    5   1
   (−5 ❌)(0 ✅)(0 ✅)(4 ❌)
```

### Final Answer: **[[5,4,11,2],[5,8,4,5]]** ✅

---

## Dry Run — Optimized Recursive: Example 2

`root = [1,2,3]`, `targetSum = 5`

```
        1
       / \
      2   3
```

### 🟢 CALL 1: `dfs(node=1, remaining=5, path=[])`

- Push 1 → `path = [1]`. `remaining = 5 − 1 = 4`. Not a leaf. Recurse left.

#### 🟢 CALL 2: `dfs(node=2, remaining=4, path=[1])`

- Push 2 → `path = [1, 2]`. `remaining = 4 − 2 = 2`.
- Is 2 a leaf? **Yes**. `2 === 0`? No → **don't save**.
- Recurse left/right → null → return. Backtrack: pop 2 → `path = [1]`.

### ⬅️ Back in CALL 1 — Recurse right.

#### 🟢 CALL 3: `dfs(node=3, remaining=4, path=[1])`

- Push 3 → `path = [1, 3]`. `remaining = 4 − 3 = 1`.
- Is 3 a leaf? **Yes**. `1 === 0`? No → **don't save**.
- Backtrack: pop 3 → `path = [1]`.

### ⬅️ Back in CALL 1. Backtrack: pop 1 → `path = []`. Done!

| Call | Node | remaining | After subtract | Leaf? | remaining=0? |
|------|------|-----------|---------------|-------|-------------|
| 1 | 1 | 5 | 4 | No | — |
| 2 | 2 | 4 | 2 | Yes | No |
| 3 | 3 | 4 | 1 | Yes | No |

### Final Answer: **[]** ✅ (no valid paths)

---

## Dry Run — Optimized Recursive: Example 3

`root = [1,2]`, `targetSum = 1`

```
        1
       /
      2
```

### 🟢 CALL 1: `dfs(node=1, remaining=1, path=[])`

- Push 1 → `path = [1]`. `remaining = 1 − 1 = 0`.
- Is 1 a leaf? **No** (has left child 2). Even though remaining=0, we don't save — **must be a leaf!**
- Recurse left → node 2.

#### 🟢 CALL 2: `dfs(node=2, remaining=0, path=[1])`

- Push 2 → `path = [1, 2]`. `remaining = 0 − 2 = −2`.
- Is 2 a leaf? **Yes**. `−2 === 0`? No → **don't save**.
- Backtrack: pop 2 → `path = [1]`.

### ⬅️ Back in CALL 1. Recurse right → null → return. Backtrack: pop 1 → `path = []`.

### Final Answer: **[]** ✅

**Key takeaway from Example 3:** Node 1 has remaining=0, but it's NOT a leaf (has left child). So we cannot save `[1]` as a valid path. The path MUST end at a leaf.

---
---
---

## Brute Force Solution — Recursive DFS (Collect All Paths, Then Filter)

### Intuition

The brute force approach thinks: *"Let me find ALL possible root-to-leaf paths first, then check which ones sum to targetSum."*

**How is this different from the optimized approach?**
Both use the same DFS traversal with backtracking. The difference:
- **Optimized:** Checks `remaining === 0` at each leaf → only saves valid paths. No extra summing step.
- **Brute force:** Saves EVERY path at every leaf (valid or not) → after traversal, loops through all paths, computes each sum, and filters.

The brute force does **extra work**: it stores ALL paths (wasting memory) and sums them all afterward (wasting time).

**Building from Example 1:**

```
            5
           / \
          4   8
         /   / \
        11  13   4
       / \      / \
      7   2    5   1
```

- Traverse the tree, save every root-to-leaf path:
  - `[5,4,11,7]`, `[5,4,11,2]`, `[5,8,13]`, `[5,8,4,5]`, `[5,8,4,1]`
- Now loop through each and compute the sum:
  - `27`, **`22` ✅**, `26`, **`22` ✅**, `18`
- Keep only paths with sum = 22 → `[[5,4,11,2], [5,8,4,5]]`

---

### Algorithm — Brute Force (Recursive)

```
function pathSum(root, targetSum):

    SETUP:
    1. allPaths = []                               (stores ALL root-to-leaf paths)

    HELPER — collectPaths(node, currentPath):
    2. if node is null → return                    (dead end)
    3. currentPath.push(node.val)                  (add node to path)
    4. if node is a leaf:
           allPaths.push(copy of currentPath)      (save every leaf path)
    5. collectPaths(node.left, currentPath)         (explore left)
    6. collectPaths(node.right, currentPath)        (explore right)
    7. currentPath.pop()                           (BACKTRACK: undo step 3)

    COLLECT:
    8. collectPaths(root, [])                      (start from root)

    FILTER:
    9. result = []
    10. for each path in allPaths:
            if sum(path) === targetSum:
                result.push(path)                  (keep only matching paths)
    11. return result
```

---

### Code — Brute Force (JavaScript)

```javascript
var pathSum = function (root, targetSum) {
    // STEP 1 — This array will store ALL root-to-leaf paths (valid or not)
    const allPaths = [];

    // STEP 2 — Helper function to collect every root-to-leaf path
    function collectPaths(node, currentPath) {
        // STEP 2a — null node means this direction doesn't exist, just return
        if (node === null) return;

        // STEP 2b — Add current node's value to the path we're building
        currentPath.push(node.val);

        // STEP 2c — If this node is a leaf, save a COPY of the current path
        if (node.left === null && node.right === null) {
            allPaths.push([...currentPath]); // spread creates a copy
        }

        // STEP 2d — Recurse into left and right children to explore deeper
        collectPaths(node.left, currentPath);
        collectPaths(node.right, currentPath);

        // STEP 2e — Backtrack: remove current node so path is correct for siblings
        currentPath.pop();
    }

    // STEP 3 — Kick off the path collection from root with empty path
    collectPaths(root, []);

    // STEP 4 — Filter: keep only paths whose sum equals targetSum
    const result = [];
    for (const path of allPaths) {
        let sum = 0;
        for (const val of path) {
            sum += val;
        }
        if (sum === targetSum) {
            result.push(path);
        }
    }

    // STEP 5 — Return matching paths
    return result;
};
```

**Line-by-line explanation:**

| Line | What it does | Why |
|------|-------------|-----|
| `const allPaths = []` | Array to store ALL paths | We'll filter later |
| `if (node === null) return` | Stop recursion at null | Can't go further |
| `currentPath.push(node.val)` | Add current node to path | Building path top-down |
| `if (node.left === null && node.right === null)` | Check if leaf | Save path at every leaf (not just valid ones) |
| `allPaths.push([...currentPath])` | Save a **copy** of path | Without copy, backtracking modifies saved path |
| `collectPaths(node.left, currentPath)` | Explore left subtree | DFS goes deep first |
| `collectPaths(node.right, currentPath)` | Explore right subtree | Then tries other side |
| `currentPath.pop()` | **Backtrack** — remove this node | Path must be correct for siblings |
| `collectPaths(root, [])` | Start collection | Begin at root with empty path |
| `for (const path of allPaths)` | Loop through ALL collected paths | Check each one's sum |
| `sum += val` | Compute path sum | Adding up all values in this path |
| `if (sum === targetSum)` | Does sum match? | If yes, this is a valid path |
| `result.push(path)` | Keep this path | Add to final answer |
| `return result` | Return matching paths | Could be empty `[]` |

### Time & Space Complexity — Brute Force

#### Time Complexity: O(n × h)

**How did we arrive at this?**

Take a small balanced tree to count operations:

```
        1
       / \
      2   3
     / \   \
    4   5   6      ← 3 leaves
```

The brute force does three types of work:

**1. Traversal:** Visit every node once → O(n). Same as optimized.

**2. Copying ALL paths:** At EVERY leaf, we do `allPaths.push([...currentPath])`. The spread `[...currentPath]` creates a brand new array by iterating every element — this costs O(h) per leaf (same reason as explained in the optimized section: passing the array is O(1) by reference, but `[...]` must iterate and copy each element):
- Path `[1,2,4]` → copy 3 values → O(3)
- Path `[1,2,5]` → copy 3 values → O(3)
- Path `[1,3,6]` → copy 3 values → O(3)
- Total copying = leaves × h ≈ (n/2) × h → **O(n × h)**

**3. Summing ALL paths:** After collection, sum every path:
- Sum `[1,2,4]` → 3 additions
- Sum `[1,2,5]` → 3 additions
- Sum `[1,3,6]` → 3 additions
- Total summing = leaves × h ≈ (n/2) × h → **O(n × h)**

**Total:** O(n) + O(n × h) + O(n × h) = **O(n × h)**

**Compare to optimized:** Optimized is O(n) when no paths are valid (no copying needed). Brute force is ALWAYS O(n × h) because it copies and sums ALL paths regardless.

- **Balanced tree:** h ≈ log(n) → **O(n log n)** always.
- **Skewed tree:** h = n, but only 1 leaf → O(n) (the `n × h` with 1 leaf = 1 × n = n).

#### Space Complexity: O(n × h)

- **allPaths storage:** Up to `n/2` leaves, each path up to length `h` → O(n × h).
- **Call stack:** O(h) for recursion depth.
- **currentPath array:** O(h) at most.
- **Dominant term:** O(n × h) for allPaths — this is the key difference from optimized.

**Compare to optimized:** Optimized uses O(h) auxiliary space. Brute force uses O(n × h) because it stores ALL paths, not just valid ones.

- **Balanced tree:** O(n log n) space.
- **Skewed tree:** O(n) space (only 1 path of length n).

> **Why is this worse?** We store entire path arrays for EVERY leaf, then loop through them again. The optimized approach only stores valid paths and checks inline — no wasted storage.

---

## Dry Run — Brute Force: Example 1

`root = [5,4,8,11,null,13,4,7,2,null,null,5,1]`, `targetSum = 22`

```
            5
           / \
          4   8
         /   / \
        11  13   4
       / \      / \
      7   2    5   1
```

> [!TIP]
> **Phase 1 (Collection):** We trace `collectPaths`. Watch `currentPath` grow (going down) and shrink (backtracking). Every leaf saves a path copy.
> **Phase 2 (Filtering):** We sum each collected path and keep matches.

---

### Phase 1 — Collecting ALL paths

#### 🟢 CALL 1: `collectPaths(node=5, path=[])`

- Push 5 → `path = [5]`.
- Is 5 a leaf? No. Recurse left → node 4.

---

##### 🟢 CALL 2: `collectPaths(node=4, path=[5])`

- Push 4 → `path = [5, 4]`.
- Is 4 a leaf? No. Recurse left → node 11.

---

###### 🟢 CALL 3: `collectPaths(node=11, path=[5, 4])`

- Push 11 → `path = [5, 4, 11]`.
- Is 11 a leaf? No. Recurse left → node 7.

---

####### 🟢 CALL 4: `collectPaths(node=7, path=[5, 4, 11])`

- Push 7 → `path = [5, 4, 11, 7]`.
- Is 7 a leaf? **Yes!** Save path → **allPaths = [[5, 4, 11, 7]]**.
- Recurse left → null → return. Recurse right → null → return.
- **Backtrack:** pop 7 → `path = [5, 4, 11]`.

---

###### ⬅️ Back in CALL 3 (node=11) — Recurse right → node 2.

####### 🟢 CALL 5: `collectPaths(node=2, path=[5, 4, 11])`

- Push 2 → `path = [5, 4, 11, 2]`.
- Is 2 a leaf? **Yes!** Save path → **allPaths = [[5,4,11,7], [5,4,11,2]]**.
- Recurse left/right → null → return.
- **Backtrack:** pop 2 → `path = [5, 4, 11]`.

---

###### ⬅️ Back in CALL 3: **Backtrack:** pop 11 → `path = [5, 4]`.

##### ⬅️ Back in CALL 2: Recurse right → null → return. **Backtrack:** pop 4 → `path = [5]`.

#### ⬅️ Back in CALL 1: Left done. Recurse right → node 8.

---

##### 🟢 CALL 6: `collectPaths(node=8, path=[5])`

- Push 8 → `path = [5, 8]`.
- Is 8 a leaf? No. Recurse left → node 13.

###### 🟢 CALL 7: `collectPaths(node=13, path=[5, 8])`

- Push 13 → `path = [5, 8, 13]`.
- Is 13 a leaf? **Yes!** Save → **allPaths = [[5,4,11,7], [5,4,11,2], [5,8,13]]**.
- Recurse left/right → null → return.
- **Backtrack:** pop 13 → `path = [5, 8]`.

##### ⬅️ Back in CALL 6: Recurse right → node 4.

###### 🟢 CALL 8: `collectPaths(node=4, path=[5, 8])`

- Push 4 → `path = [5, 8, 4]`.
- Is 4 a leaf? No. Recurse left → node 5.

####### 🟢 CALL 9: `collectPaths(node=5, path=[5, 8, 4])`

- Push 5 → `path = [5, 8, 4, 5]`.
- Is 5 a leaf? **Yes!** Save → **allPaths = [[5,4,11,7], [5,4,11,2], [5,8,13], [5,8,4,5]]**.
- Recurse left/right → null → return.
- **Backtrack:** pop 5 → `path = [5, 8, 4]`.

###### ⬅️ Back in CALL 8: Recurse right → node 1.

####### 🟢 CALL 10: `collectPaths(node=1, path=[5, 8, 4])`

- Push 1 → `path = [5, 8, 4, 1]`.
- Is 1 a leaf? **Yes!** Save → **allPaths = [[5,4,11,7], [5,4,11,2], [5,8,13], [5,8,4,5], [5,8,4,1]]**.
- Recurse left/right → null → return.
- **Backtrack:** pop 1 → `path = [5, 8, 4]`.

###### ⬅️ Back in CALL 8: **Backtrack:** pop 4 → `path = [5, 8]`.

##### ⬅️ Back in CALL 6: **Backtrack:** pop 8 → `path = [5]`.

#### ⬅️ Back in CALL 1: **Backtrack:** pop 5 → `path = []`. Collection done!

---

### Phase 2 — Filter paths by sum

**allPaths = [[5,4,11,7], [5,4,11,2], [5,8,13], [5,8,4,5], [5,8,4,1]]**

| Path | Sum computation | Sum | = 22? | Keep? |
|------|----------------|-----|-------|-------|
| `[5, 4, 11, 7]` | 5+4+11+7 | **27** | No | ❌ |
| `[5, 4, 11, 2]` | 5+4+11+2 | **22** | **Yes** | ✅ |
| `[5, 8, 13]` | 5+8+13 | **26** | No | ❌ |
| `[5, 8, 4, 5]` | 5+8+4+5 | **22** | **Yes** | ✅ |
| `[5, 8, 4, 1]` | 5+8+4+1 | **18** | No | ❌ |

**result = [[5, 4, 11, 2], [5, 8, 4, 5]]**

### Final Answer: **[[5,4,11,2],[5,8,4,5]]** ✅

**Notice the extra work compared to optimized:** We stored 5 paths (all of them), then summed all 5. The optimized approach only stored 2 paths (the valid ones) and never needed a summing loop.

---

## Dry Run — Brute Force: Example 2

`root = [1,2,3]`, `targetSum = 5`

```
        1
       / \
      2   3
```

### Phase 1 — Collection

| Call | Node | Path after push | Leaf? | Saved? | Path after backtrack |
|------|------|-----------------|-------|--------|---------------------|
| 1 | 1 | `[1]` | No | — | (continues) |
| 2 | 2 | `[1, 2]` | Yes | `[1, 2]` saved | pop → `[1]` |
| 3 | 3 | `[1, 3]` | Yes | `[1, 3]` saved | pop → `[1]` |
| back | 1 | — | — | — | pop → `[]` |

**allPaths = [[1, 2], [1, 3]]**

### Phase 2 — Filter

| Path | Sum | = 5? |
|------|-----|------|
| `[1, 2]` | 3 | No |
| `[1, 3]` | 4 | No |

**result = []**

### Final Answer: **[]** ✅

---
---
---

## Iterative Solution — Stack-Based DFS

### Intuition

Same logic as the optimized recursive solution, but instead of using the call stack (recursion), we manage our own **explicit stack**. Each stack entry stores `[node, remainingSum, pathSoFar]`.

This avoids potential stack overflow on very deep trees.

**The idea is identical to the recursive approach:**
- At each node, subtract its value from remaining (already done when pushing to stack).
- If we reach a leaf with remaining = 0, save the path.
- Instead of backtracking with `pop()`, each stack entry carries its own **copy** of the path built so far.

---

### Algorithm — Iterative DFS

```
function pathSum(root, targetSum):

    1. if root is null → return []

    2. result = []
    3. stack = [(root, targetSum − root.val, [root.val])]

    4. while stack is not empty:
           a. (node, remaining, path) = stack.pop()
           b. if node is a leaf AND remaining === 0:
                  result.push(path)
           c. if node.right exists:
                  stack.push((node.right, remaining − node.right.val, [...path, node.right.val]))
           d. if node.left exists:
                  stack.push((node.left, remaining − node.left.val, [...path, node.left.val]))

    5. return result
```

---

### Code — Iterative DFS (JavaScript)

```javascript
var pathSum = function (root, targetSum) {
    // STEP 1 — Edge case: empty tree has no paths
    if (root === null) return [];

    // STEP 2 — Result array and explicit stack
    const result = [];
    // Each stack entry: [node, remaining, pathSoFar]
    const stack = [[root, targetSum - root.val, [root.val]]];

    // STEP 3 — Process nodes until stack is empty
    while (stack.length > 0) {
        // STEP 3a — Pop the top element
        const [node, remaining, path] = stack.pop();

        // STEP 3b — If leaf and remaining is 0, save this path
        if (node.left === null && node.right === null && remaining === 0) {
            result.push(path);
        }

        // STEP 3c — Push right child with updated remaining and extended path
        if (node.right) {
            stack.push([node.right, remaining - node.right.val, [...path, node.right.val]]);
        }

        // STEP 3d — Push left child (after right, so left is popped first)
        if (node.left) {
            stack.push([node.left, remaining - node.left.val, [...path, node.left.val]]);
        }
    }

    // STEP 4 — Return all valid paths
    return result;
};
```

**Line-by-line explanation:**

| Line | What it does | Why |
|------|-------------|-----|
| `if (root === null) return []` | Empty tree guard | No nodes = no paths |
| `const result = []` | Stores valid paths | Final answer |
| `[[root, targetSum - root.val, [root.val]]]` | Seed stack with root | Subtract root's value, start path with root |
| `while (stack.length > 0)` | Keep going until all paths explored | Stack empty = done |
| `const [node, remaining, path] = stack.pop()` | Pop top entry | `pop()` gives LIFO = depth-first |
| `node.left === null && node.right === null && remaining === 0` | Leaf with remaining=0 | All three conditions needed for valid path |
| `result.push(path)` | Save this valid path | No need to copy — each stack entry has its own path |
| `stack.push([node.right, remaining - node.right.val, [...path, node.right.val]])` | Push right child | Spread `...path` creates a new array with right child appended |
| `stack.push([node.left, remaining - node.left.val, [...path, node.left.val]])` | Push left child **after** right | LIFO: left (pushed last) is popped first → left-first order |
| `return result` | Return all valid paths | Could be `[]` |

> **Why push right before left?** The stack is LIFO (Last In, First Out). If we push right first, then left, the left child will be on top and popped first. This mimics the left-before-right order of recursion.

> **Why does each entry carry its own path copy?** In recursion, we share one `currentPath` and backtrack with `pop()`. With an explicit stack, there's no easy way to backtrack. So each stack entry carries its own copy of the path. This uses more space but avoids the complexity of tracking backtracking state.

### Time & Space Complexity — Iterative DFS

#### Time Complexity: O(n × h)

- **Traversal:** Each node is popped from the stack once → O(n).
- **Path copying:** At each push, we copy the current path (`[...path, val]`). Path length is up to `h`. We push at most `n` times → O(n × h).
- **Total:** **O(n × h)**.

**How did we arrive at this?** Every time we push a child onto the stack, we create a new path array by spreading the parent's path. Spreading an array of length `h` costs O(h). We do this for each node → O(n × h).

- **Balanced tree:** O(n log n).
- **Skewed tree:** O(n²) (each of the n nodes copies a path of length up to n).

#### Space Complexity: O(n × h)

- **Stack:** Holds at most O(n) entries in worst case (all nodes). Each entry stores a path of up to length `h`.
- **Total stack space:** O(n × h).
- **Balanced tree:** O(n log n).
- **Skewed tree:** O(n²).

**Compare to recursive:** The recursive approach shares one `currentPath` array and backtracks → O(h) auxiliary. The iterative approach stores a separate path copy per stack entry → O(n × h). The iterative approach trades space for simplicity (no backtracking logic).

---

## Dry Run — Iterative DFS: Example 1

`root = [5,4,8,11,null,13,4,7,2,null,null,5,1]`, `targetSum = 22`

```
            5
           / \
          4   8
         /   / \
        11  13   4
       / \      / \
      7   2    5   1
```

### Initial State

```
stack = [(5, 22−5, [5])] = [(5, 17, [5])]
result = []
```

---

### 🌀 Iteration 1 — Pop (5, 17, [5])

- node=5, remaining=17. Leaf? No.
- Push right child 8: remaining = 17−8 = 9, path = [5,8] → push `(8, 9, [5,8])`.
- Push left child 4: remaining = 17−4 = 13, path = [5,4] → push `(4, 13, [5,4])`.

```
stack = [(8, 9, [5,8]), (4, 13, [5,4])]     ← (4,13,[5,4]) on top
```

---

### 🌀 Iteration 2 — Pop (4, 13, [5,4])

- node=4, remaining=13. Leaf? No.
- Right child of 4 = null → skip.
- Push left child 11: remaining = 13−11 = 2, path = [5,4,11] → push `(11, 2, [5,4,11])`.

```
stack = [(8, 9, [5,8]), (11, 2, [5,4,11])]
```

---

### 🌀 Iteration 3 — Pop (11, 2, [5,4,11])

- node=11, remaining=2. Leaf? No.
- Push right child 2: remaining = 2−2 = 0, path = [5,4,11,2] → push `(2, 0, [5,4,11,2])`.
- Push left child 7: remaining = 2−7 = −5, path = [5,4,11,7] → push `(7, −5, [5,4,11,7])`.

```
stack = [(8, 9, [5,8]), (2, 0, [5,4,11,2]), (7, −5, [5,4,11,7])]
```

---

### 🌀 Iteration 4 — Pop (7, −5, [5,4,11,7])

- node=7, remaining=−5. Leaf? **Yes**. remaining===0? −5 ≠ 0 → **not valid**.

```
stack = [(8, 9, [5,8]), (2, 0, [5,4,11,2])]
```

---

### 🌀 Iteration 5 — Pop (2, 0, [5,4,11,2])

- node=2, remaining=0. Leaf? **Yes**. remaining===0? **0 === 0 → save path!**
- **result = [[5, 4, 11, 2]]** ✅

```
stack = [(8, 9, [5,8])]
```

---

### 🌀 Iteration 6 — Pop (8, 9, [5,8])

- node=8, remaining=9. Leaf? No.
- Push right child 4: remaining = 9−4 = 5, path = [5,8,4] → push `(4, 5, [5,8,4])`.
- Push left child 13: remaining = 9−13 = −4, path = [5,8,13] → push `(13, −4, [5,8,13])`.

```
stack = [(4, 5, [5,8,4]), (13, −4, [5,8,13])]
```

---

### 🌀 Iteration 7 — Pop (13, −4, [5,8,13])

- node=13, remaining=−4. Leaf? **Yes**. remaining===0? No → **not valid**.

```
stack = [(4, 5, [5,8,4])]
```

---

### 🌀 Iteration 8 — Pop (4, 5, [5,8,4])

- node=4, remaining=5. Leaf? No.
- Push right child 1: remaining = 5−1 = 4, path = [5,8,4,1] → push `(1, 4, [5,8,4,1])`.
- Push left child 5: remaining = 5−5 = 0, path = [5,8,4,5] → push `(5, 0, [5,8,4,5])`.

```
stack = [(1, 4, [5,8,4,1]), (5, 0, [5,8,4,5])]
```

---

### 🌀 Iteration 9 — Pop (5, 0, [5,8,4,5])

- node=5, remaining=0. Leaf? **Yes**. remaining===0? **0 === 0 → save path!**
- **result = [[5, 4, 11, 2], [5, 8, 4, 5]]** ✅

```
stack = [(1, 4, [5,8,4,1])]
```

---

### 🌀 Iteration 10 — Pop (1, 4, [5,8,4,1])

- node=1, remaining=4. Leaf? **Yes**. remaining===0? 4 ≠ 0 → **not valid**.

```
stack = []     ← empty
```

---

### Stack empty → exit loop.

### Step-by-step Table

| Iter | Popped | remaining | Leaf? | remaining=0? | Action | Stack size after |
|------|--------|-----------|-------|-------------|--------|-----------------|
| 1 | (5, 17) | 17 | No | — | Push (8,9), (4,13) | 2 |
| 2 | (4, 13) | 13 | No | — | Push (11,2) | 2 |
| 3 | (11, 2) | 2 | No | — | Push (2,0), (7,−5) | 3 |
| 4 | (7, −5) | −5 | Yes | No | Skip | 2 |
| 5 | (2, 0) | 0 | Yes | **Yes** | **Save [5,4,11,2]** ✅ | 1 |
| 6 | (8, 9) | 9 | No | — | Push (4,5), (13,−4) | 2 |
| 7 | (13, −4) | −4 | Yes | No | Skip | 1 |
| 8 | (4, 5) | 5 | No | — | Push (1,4), (5,0) | 2 |
| 9 | (5, 0) | 0 | Yes | **Yes** | **Save [5,8,4,5]** ✅ | 1 |
| 10 | (1, 4) | 4 | Yes | No | Skip | 0 |

### Final Answer: **[[5,4,11,2],[5,8,4,5]]** ✅

---

## Dry Run — Iterative DFS: Example 2

`root = [1,2,3]`, `targetSum = 5`

```
        1
       / \
      2   3
```

### Initial State

```
stack = [(1, 5−1, [1])] = [(1, 4, [1])]
result = []
```

---

### 🌀 Iteration 1 — Pop (1, 4, [1])

- node=1, remaining=4. Leaf? No.
- Push right child 3: remaining = 4−3 = 1, path = [1,3] → push `(3, 1, [1,3])`.
- Push left child 2: remaining = 4−2 = 2, path = [1,2] → push `(2, 2, [1,2])`.

```
stack = [(3, 1, [1,3]), (2, 2, [1,2])]
```

---

### 🌀 Iteration 2 — Pop (2, 2, [1,2])

- node=2, remaining=2. Leaf? **Yes**. remaining===0? 2 ≠ 0 → **not valid**.

```
stack = [(3, 1, [1,3])]
```

---

### 🌀 Iteration 3 — Pop (3, 1, [1,3])

- node=3, remaining=1. Leaf? **Yes**. remaining===0? 1 ≠ 0 → **not valid**.

```
stack = []     ← empty
```

---

### Stack empty → exit loop → **return []** ✅

| Iter | Popped | remaining | Leaf? | remaining=0? | Stack after |
|------|--------|-----------|-------|-------------|-------------|
| 1 | (1, 4) | 4 | No | — | `[(3,1), (2,2)]` |
| 2 | (2, 2) | 2 | Yes | No | `[(3,1)]` |
| 3 | (3, 1) | 1 | Yes | No | `[]` |

### Final Answer: **[]** ✅

---
---
---

## Complexity Comparison

Let `n` = number of nodes, `h` = height of tree.

| Approach | Time | Space (auxiliary) | Notes |
|---|---|---|---|
| **Optimized Recursive (Top-Down)** | O(n × h) worst, O(n) best | O(h) | Subtracts on-the-fly. Only copies valid paths. Cleanest code. |
| **Brute Force (Collect + Filter)** | O(n × h) always | O(n × h) | Stores ALL paths, sums them afterward. Always pays copying + summing cost. |
| **Iterative DFS (Stack)** | O(n × h) | O(n × h) | Each stack entry carries its own path copy. No recursion stack overflow risk. |

> - **Balanced tree:** h ≈ log(n). Optimized recursive uses O(log n) auxiliary space.
> - **Skewed tree:** h = n. All approaches degrade, but optimized recursive still uses only O(n) auxiliary.
> - **Key insight:** For this problem (return all paths), even the optimized approach is O(n × h) in the worst case for time (when all paths are valid and must be copied). The difference is in **space** and **average case**: optimized recursive uses O(h) auxiliary vs O(n × h) for the other two.

---

## Edge Cases to Remember

| Input | Expected | Why |
|---|---|---|
| `root = null, targetSum = 0` | `[]` | Empty tree has no paths |
| `root = [1], targetSum = 1` | `[[1]]` | Single node is a leaf; 1 === 1 |
| `root = [1], targetSum = 2` | `[]` | Single leaf, sum = 1 ≠ 2 |
| `root = [1, 2], targetSum = 1` | `[]` | Node 1 is NOT a leaf (has child). Path 1→2 = 3 ≠ 1 |
| Negative values | Works fine | Subtraction handles negatives naturally |
| Multiple valid paths | Returns all of them | Unlike Path Sum I which stops at first match |

---

## Key Takeaways

1. **Path Sum II extends Path Sum I:** Instead of returning `true`/`false`, we return all matching paths as arrays.
2. **The subtract trick still works:** Subtract each node's value from `targetSum` as you go down. At a leaf, check if remaining = 0.
3. **Backtracking is essential:** Since `currentPath` is shared (it's an array/object), we must `pop()` after exploring children to keep the path correct.
4. **Copy before saving:** `result.push([...currentPath])` — always spread/copy the path, or backtracking will modify your saved paths.
5. **Optimized vs Brute Force:** Same DFS traversal. Optimized checks sum inline and only saves valid paths. Brute force saves all paths and filters afterward → wastes memory + time.
6. **Iterative DFS** uses an explicit stack with `(node, remaining, path)` entries. Each entry carries its own path copy (no backtracking needed, but more space).
7. **No short-circuiting in Path Sum II:** Unlike Path Sum I where we can stop at the first match, here we MUST explore the entire tree to find ALL valid paths.