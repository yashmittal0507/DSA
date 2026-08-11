### [Kth Smallest Element in a BST: LeetCode 230](https://leetcode.com/problems/kth-smallest-element-in-a-bst/description/)

---

## Understanding the Problem

Given the `root` of a **Binary Search Tree (BST)** and an integer `k`, return the **kth smallest** value (1-indexed) among all node values in the tree.

**What is a BST?**

A Binary Search Tree has a special property:
- Every node in the **left subtree** has a value **smaller** than the current node
- Every node in the **right subtree** has a value **larger** than the current node

This property holds **recursively** for every node in the tree.

```
        3
       / \
      1   4
       \
        2
```

All values in sorted order: `1, 2, 3, 4`

- k=1 → smallest = **1**
- k=2 → second smallest = **2**
- k=3 → third smallest = **3**

### Key Constraints:
- Number of nodes `n`: `1 <= k <= n <= 10^4`
- Node values: `0 <= Node.val <= 10^4`
- `k` is guaranteed to be valid (always within bounds)

---

## LeetCode Examples Explained

### Example 1: `root = [3,1,4,null,2]`, `k = 1` → Output: `1`

```
    3
   / \
  1   4
   \
    2
```

Sorted order of all values: `[1, 2, 3, 4]`

- 1st smallest = **1** ✅

---

### Example 2: `root = [5,3,6,2,4,null,null,1]`, `k = 3` → Output: `3`

```
        5
       / \
      3   6
     / \
    2   4
   /
  1
```

Sorted order of all values: `[1, 2, 3, 4, 5, 6]`

- 3rd smallest = **3** ✅

---

## Building Intuition Using an Example

Let's think about Example 1:

```
    3
   / \
  1   4
   \
    2
```

**The critical insight about BSTs:**

In a BST, if you traverse in **inorder** (Left → Root → Right), you visit nodes in **ascending sorted order**. This is a fundamental BST property!

Let's trace the inorder traversal:
```
Step 1: Go left from 3 → reach 1
Step 2: Go left from 1 → null (no left child)
Step 3: Visit 1  ← 1st node visited (smallest!)
Step 4: Go right from 1 → reach 2
Step 5: Go left from 2 → null
Step 6: Visit 2  ← 2nd node visited
Step 7: Go right from 2 → null
Step 8: Visit 3  ← 3rd node visited
Step 9: Go right from 3 → reach 4
Step 10: Go left from 4 → null
Step 11: Visit 4  ← 4th node visited
```

Inorder sequence: `1 → 2 → 3 → 4` — this is sorted! ✅

So to find the **kth smallest**, we just need to find the **kth node in the inorder traversal**.

**Brute force:** Collect ALL inorder values into an array → return `array[k-1]`

**Optimized:** Do the inorder traversal but **stop as soon as we've visited k nodes** — no need to continue or store everything.

---

## How did we arrive at the Brute Force approach?

### Step 1: What do we know about BSTs?

Inorder traversal (Left → Root → Right) of a BST gives nodes in **ascending sorted order**. This is the defining property of a BST.

### Step 2: Simplest plan

Collect all values in inorder → we get a sorted array → return the kth element (index `k-1`).

```
inorder traversal → [1, 2, 3, 4, ...]
return array[k-1]         ↑
                          k=1 → index 0 → value 1
```

### Why is this "brute force"?

Even if k=1, we still collect ALL n values into an array. We do unnecessary work — we should be able to stop after finding the kth element.

---

## Brute Force Approach (Inorder Traversal — Collect All)

### Algorithm (Brute Force — Recursive Inorder)

```
function kthSmallest(root, k):
    result = []

    function inorder(node):
        if node is null → return
        inorder(node.left)       ← go left first (smaller values)
        result.push(node.val)    ← visit current node
        inorder(node.right)      ← go right last (larger values)

    inorder(root)
    return result[k - 1]         ← kth element (1-indexed → 0-indexed)
```

### Code — Brute Force (JavaScript, Recursive)

```javascript
var kthSmallest = function(root, k) {
    let result = [];

    function inorder(node) {
        if (node === null) return;
        inorder(node.left);
        result.push(node.val);
        inorder(node.right);
    }

    inorder(root);
    return result[k - 1];
};
```

### Line-by-Line Code Explanation (Brute Force Recursive)

| Line | What it does |
|------|-------------|
| `let result = []` | Array to collect all node values in sorted order |
| `function inorder(node)` | Inner recursive function performing inorder traversal |
| `if (node === null) return` | Base case: reached a leaf's child (null) — stop recursing |
| `inorder(node.left)` | Recurse left FIRST — left subtree values are all smaller |
| `result.push(node.val)` | Visit the current node (BETWEEN left and right — this is inorder) |
| `inorder(node.right)` | Recurse right LAST — right subtree values are all larger |
| `inorder(root)` | Kick off the traversal from the root |
| `return result[k - 1]` | k is 1-indexed; convert to 0-indexed by subtracting 1 |

---

### Code — Brute Force (JavaScript, Iterative with Stack)

```javascript
var kthSmallest = function(root, k) {
    let result = [];
    let stack = [];
    let node = root;

    while (node !== null || stack.length > 0) {
        while (node !== null) {
            stack.push(node);
            node = node.left;
        }
        node = stack.pop();
        result.push(node.val);
        node = node.right;
    }

    return result[k - 1];
};
```

### Line-by-Line Code Explanation (Brute Force Iterative)

| Line | What it does |
|------|-------------|
| `let result = []` | Stores all inorder values |
| `let stack = []` | Simulates the call stack for iterative DFS |
| `let node = root` | Current node pointer, starts at root |
| `while (node !== null \|\| stack.length > 0)` | Keep going while there's a current node OR nodes waiting in stack |
| `while (node !== null)` | Go as far left as possible — push all left-path nodes onto stack |
| `stack.push(node)` | Remember this node to visit after its left subtree |
| `node = node.left` | Move left |
| `node = stack.pop()` | No more left children — pop the last remembered node (this is the next inorder node) |
| `result.push(node.val)` | Visit this node — add to result |
| `node = node.right` | Move to right subtree (which will be explored in the next outer iteration) |
| `return result[k - 1]` | Return the kth element (1-indexed → 0-indexed) |

---

## Dry Run (Brute Force — Recursive): Example 1 — `root = [3,1,4,null,2]`, `k = 1`

Expected answer: **1**

```
    3
   / \
  1   4
   \
    2
```

`result = []`

---

### CALL: `inorder(3)`

- node=3, not null
- Call `inorder(node.left=1)` first

### CALL: `inorder(1)`

- node=1, not null
- Call `inorder(node.left=null)` → returns immediately (no left child)
- `result.push(1)` → `result = [1]`
- Call `inorder(node.right=2)`

### CALL: `inorder(2)`

- node=2, not null
- Call `inorder(node.left=null)` → returns immediately
- `result.push(2)` → `result = [1, 2]`
- Call `inorder(node.right=null)` → returns immediately

### Back to `inorder(3)`

- Left subtree done. `result.push(3)` → `result = [1, 2, 3]`
- Call `inorder(node.right=4)`

### CALL: `inorder(4)`

- node=4, not null
- Call `inorder(node.left=null)` → returns immediately
- `result.push(4)` → `result = [1, 2, 3, 4]`
- Call `inorder(node.right=null)` → returns immediately

---

`result = [1, 2, 3, 4]`

`return result[k-1] = result[0] = 1` ✅

---

### Summary Table — Example 1 (Brute Force)

| Step | Call | Action | result after |
|------|------|--------|--------------|
| 1 | `inorder(3)` | go left to 1 | `[]` |
| 2 | `inorder(1)` | no left child; push 1 | `[1]` |
| 3 | `inorder(2)` | no left child; push 2 | `[1, 2]` |
| 4 | back to `inorder(1)` | push 3 (root of subtree 3→1) ... wait | |
| 5 | back to `inorder(3)` | push 3 | `[1, 2, 3]` |
| 6 | `inorder(4)` | no left child; push 4 | `[1, 2, 3, 4]` |

`result[k-1] = result[0] = 1` ✅

---

## Dry Run (Brute Force — Recursive): Example 2 — `root = [5,3,6,2,4,null,null,1]`, `k = 3`

Expected answer: **3**

```
        5
       / \
      3   6
     / \
    2   4
   /
  1
```

`result = []`

Inorder traversal visits: `1 → 2 → 3 → 4 → 5 → 6`

| Step | Node visited | result after |
|------|-------------|--------------|
| 1 | 1 | `[1]` |
| 2 | 2 | `[1, 2]` |
| 3 | 3 | `[1, 2, 3]` |
| 4 | 4 | `[1, 2, 3, 4]` |
| 5 | 5 | `[1, 2, 3, 4, 5]` |
| 6 | 6 | `[1, 2, 3, 4, 5, 6]` |

`return result[k-1] = result[2] = 3` ✅

> [!NOTE]
> Even though we found our answer at step 3, the brute force continues and visits all 6 nodes. This is the inefficiency the optimized approach fixes.

---

## Time and Space Complexity (Brute Force)

### Time Complexity: O(n)

**Why O(n)?**
- We perform a full inorder traversal → every node is visited exactly once
- Total: n nodes × O(1) work = **O(n)**
- Even if k=1, we still traverse the entire tree before returning

### Space Complexity: O(n)

**Why O(n)?**
- The `result` array stores all n node values → **O(n)**
- The recursive call stack can go as deep as the tree height h → **O(h)** additional space
- Overall: **O(n)** (dominated by the result array)

---

---

## Optimized Approach: Inorder Traversal with Early Termination

### Why can the Brute Force be improved?

The brute force collects ALL inorder values even if we only need the kth one. If k is small (e.g., k=1), we're doing a lot of unnecessary work. We should **stop the moment we find our answer**.

### Building Intuition — Step by Step

#### Step 1: We still use inorder traversal

The inorder traversal of a BST gives sorted order. That's the key insight we keep.

#### Step 2: Add a counter

Instead of storing values, we count how many nodes we've visited in inorder. The kth node we visit is our answer.

```
count = 0
result = -1

Inorder:
  visit node 1 → count = 1 → k=1? YES! → result = 1 → STOP
```

#### Step 3: Stop early

Once `count === k`, we have our answer. No need to continue the traversal.

```
        5
       / \
      3   6
     / \
    2   4
   /
  1

Inorder: 1 → 2 → 3 → 4 → 5 → 6

k=3:
  visit 1 → count=1 (not 3 yet)
  visit 2 → count=2 (not 3 yet)
  visit 3 → count=3 → FOUND! result=3 → STOP
```

We visited only 3 nodes instead of all 6. 🎯

---

### Algorithm (Optimized — Recursive with Early Stop)

```
function kthSmallest(root, k):
    count = 0
    result = -1

    function inorder(node):
        if node is null → return
        if result !== -1 → return   ← already found, stop recursing

        inorder(node.left)          ← go left (smaller values first)

        count++                     ← we've visited one more node in sorted order
        if count === k:
            result = node.val       ← this is our answer!
            return

        inorder(node.right)         ← go right (only if answer not found yet)

    inorder(root)
    return result
```

### Code — Optimized (JavaScript, Recursive)

```javascript
var kthSmallest = function(root, k) {
    let count = 0;
    let result = -1;

    function inorder(node) {
        if (node === null) return;
        if (result !== -1) return;

        inorder(node.left);

        count++;
        if (count === k) {
            result = node.val;
            return;
        }

        inorder(node.right);
    }

    inorder(root);
    return result;
};
```

### Line-by-Line Code Explanation (Optimized Recursive)

| Line | What it does |
|------|-------------|
| `let count = 0` | Tracks how many nodes we've visited in inorder so far |
| `let result = -1` | Stores the answer; -1 means "not found yet" (all values ≥ 0 per constraints) |
| `function inorder(node)` | Inner recursive function for inorder traversal |
| `if (node === null) return` | Base case: null node — stop |
| `if (result !== -1) return` | **Early termination:** answer already found — don't recurse further |
| `inorder(node.left)` | Go left first — visit smaller values before current |
| `count++` | We just "visited" this node in sorted order — increment counter |
| `if (count === k)` | Is this the kth node we've visited? |
| `result = node.val` | Yes! This is the kth smallest — save it |
| `return` | Stop — no need to continue |
| `inorder(node.right)` | Go right only if answer not yet found |
| `inorder(root)` | Start traversal from root |
| `return result` | Return the found answer |

---

### Code — Optimized (JavaScript, Iterative with Stack + Early Termination)

```javascript
var kthSmallest = function(root, k) {
    let stack = [];
    let node = root;
    let count = 0;

    while (node !== null || stack.length > 0) {
        while (node !== null) {
            stack.push(node);
            node = node.left;
        }
        node = stack.pop();
        count++;
        if (count === k) return node.val;
        node = node.right;
    }

    return -1;
};
```

### Line-by-Line Code Explanation (Optimized Iterative)

| Line | What it does |
|------|-------------|
| `let stack = []` | Simulates the call stack for iterative inorder traversal |
| `let node = root` | Current node pointer |
| `let count = 0` | How many nodes visited in inorder so far |
| `while (node !== null \|\| stack.length > 0)` | Continue while there's a node to process or backtracking nodes in stack |
| `while (node !== null)` | Push all left-path nodes: go as far left as possible |
| `stack.push(node); node = node.left` | Remember current node, move left |
| `node = stack.pop()` | Backtrack: this is the next smallest unvisited node |
| `count++` | Visit this node — it's the `count`th smallest |
| `if (count === k) return node.val` | **Early termination:** found the kth node — return immediately |
| `node = node.right` | Move to right subtree for next iteration |
| `return -1` | Should never reach here given valid k constraint |

---

## Dry Run (Optimized — Recursive): Example 1 — `root = [3,1,4,null,2]`, `k = 1`

Expected answer: **1**

```
    3
   / \
  1   4
   \
    2
```

`count = 0`, `result = -1`

---

### CALL: `inorder(3)`

- node=3, not null; result=-1 so continue
- Call `inorder(node.left=1)`

### CALL: `inorder(1)`

- node=1, not null; result=-1 so continue
- Call `inorder(node.left=null)` → returns immediately
- `count++` → `count = 1`
- `count === k` (1 === 1)? **YES** → `result = 1` → return

### Back to `inorder(3)` after returning from left subtree

- `result !== -1` → **return immediately** (early termination!)

---

`result = 1`
`return 1` ✅

Only **2 nodes** were visited (node 1 visited inorder, but we returned early from node 3 before pushing 3). The traversal stopped well before visiting all 4 nodes!

---

## Dry Run (Optimized — Recursive): Example 2 — `root = [5,3,6,2,4,null,null,1]`, `k = 3`

Expected answer: **3**

```
        5
       / \
      3   6
     / \
    2   4
   /
  1
```

`count = 0`, `result = -1`

---

| Step | Call | Action | count | result |
|------|------|--------|-------|--------|
| 1 | `inorder(5)` | go left to 3 | 0 | -1 |
| 2 | `inorder(3)` | go left to 2 | 0 | -1 |
| 3 | `inorder(2)` | go left to 1 | 0 | -1 |
| 4 | `inorder(1)` | no left child; count++ | 1 | -1 |
| 5 | count=1, k=3? NO | go right of 1 (null) | 1 | -1 |
| 6 | back to `inorder(2)` | count++ | 2 | -1 |
| 7 | count=2, k=3? NO | go right of 2 (null, no right child) | 2 | -1 |
| 8 | back to `inorder(3)` | count++ | 3 | -1 |
| 9 | count=3, k=3? **YES** | result=3, return | 3 | **3** |
| 10 | back to `inorder(5)` | result !== -1 → **return early** | 3 | 3 |

---

`return result = 3` ✅

We found the answer after visiting only **3 nodes** (inorder: 1, 2, 3) and **immediately stopped** — we never visited 4, 5, or 6.

---

## Time and Space Complexity (Optimized)

### Time Complexity: O(H + k)

**Why O(H + k)?**
- `H` = height of the tree
- We first go all the way down to the leftmost node (smallest) — this takes **O(H)** steps
- Then we visit exactly **k nodes** in inorder before stopping — this takes **O(k)** steps
- Total: **O(H + k)**

**For a balanced BST:** H = log n → **O(log n + k)**
**For a skewed BST (worst case):** H = n → **O(n)** (e.g., if k = n and tree is sorted ascending)

Compared to brute force's O(n), the optimized approach is faster when k is small relative to n.

### Space Complexity: O(H)

**Why O(H)?**
- We only use the **recursive call stack** (no result array!)
- The maximum depth of recursion = height of the tree = H
- For a balanced tree: H = log n → **O(log n)**
- For a skewed tree: H = n → **O(n)**
- **No extra array** — space is O(H) vs brute force's O(n)

---

## Complexity Comparison — All Approaches

| Approach | Time Complexity | Space Complexity | Notes |
|---|---|---|---|
| Brute Force (Collect all inorder values) | O(n) | O(n) | Stores all n values in result array |
| **Optimized (Inorder + Early Stop)** | **O(H + k)** | **O(H)** | Stops as soon as kth node found |

> Where `n` = total nodes, `H` = height of tree, `k` = the input parameter
> - Balanced BST: H = log n
> - Skewed BST: H = n

### Why is O(H + k) better than O(n)?

| Scenario | n | k | Brute Force | Optimized |
|----------|---|---|-------------|-----------|
| Balanced BST, k=1 | 1000 | 1 | Visit all 1000 nodes | Visit ~10 nodes (log 1000 + 1) |
| Balanced BST, k=5 | 1000 | 5 | Visit all 1000 nodes | Visit ~15 nodes (log 1000 + 5) |
| Skewed BST, k=n | 1000 | 1000 | Visit all 1000 nodes | Visit all 1000 nodes (same) |

The optimized approach shines most when **k is small** and the tree is **reasonably balanced**.
