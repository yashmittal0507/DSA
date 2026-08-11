### [Sum of Left Leaves: LeetCode 404](https://leetcode.com/problems/sum-of-left-leaves/description/)

---

### Reading Notes:
--- Read and implement both brute force(recursive) and optimized(recursive) solutions.
--- Read iterative solutio only if time permits.



## Understanding the Problem

We are given the `root` of a binary tree. We need to return the **sum of all left leaves**.

**What is a leaf?**
A leaf is a node with **no children** (both `left` and `right` are `null`).

**What is a left leaf?**
A left leaf is a leaf node that is the **left child** of another node.

> [!IMPORTANT]
> A node being on the "left side" of the tree doesn't make it a left leaf. It must specifically be the **left child** of its parent AND have no children itself.

---

## Key Definitions

| Term | Definition |
|------|-----------|
| **Leaf** | A node with no left child AND no right child |
| **Left child** | A node that is connected as the `.left` property of its parent |
| **Left leaf** | A node that is BOTH a leaf AND a left child |

---

## LeetCode Examples Explained

### Example 1: `root = [3, 9, 20, null, null, 15, 7]` → Output: `24`

```
        3
       / \
      9   20
         /  \
        15   7
```

Let's identify each node:

| Node | Is it a leaf? | Is it a left child? | Is it a left leaf? |
|------|--------------|--------------------|--------------------|
| 3 | No (has children 9 and 20) | No (it's the root) | No |
| 9 | Yes (no children) | Yes (left child of 3) | **Yes ✅** |
| 20 | No (has children 15 and 7) | No (right child of 3) | No |
| 15 | Yes (no children) | Yes (left child of 20) | **Yes ✅** |
| 7 | Yes (no children) | No (right child of 20) | No |

Left leaves: **9** and **15** → Sum = 9 + 15 = **24** ✅

---

### Example 2: `root = [1]` → Output: `0`

```
    1
```

- Node `1` is a leaf (no children), but it's the **root** — it's nobody's left child.
- There are **no left leaves** → Sum = **0** ✅

---

## Building Intuition

The challenge in this problem is: **how do we know if a node is a "left child"?**

When we visit a node during traversal, the node itself doesn't "know" whether it's a left child or a right child. That information lives with its **parent**.

This gives us **two natural approaches**:

1. **Tell each node** whether it's a left child by passing a flag down (brute force)
2. **Check from the parent** — when visiting a node, look at its left child and see if that child is a leaf (optimized)

```
Approach 1 (Flag):                    Approach 2 (Parent check):
    3 (isLeft=false)                      At node 3: is 3.left (9) a leaf? YES → add 9
   / \                                    At node 20: is 20.left (15) a leaf? YES → add 15
  9   20
(isLeft=true) (isLeft=false)
  ↓ leaf + isLeft → add!
```

---

## Brute Force Approach (Recursive with Flag)

### The Idea

Pass an extra boolean parameter `isLeft` to each recursive call:
- When going left → pass `isLeft = true`
- When going right → pass `isLeft = false`
- If current node is a **leaf** AND `isLeft` is **true** → it's a left leaf, add its value

### Algorithm

```
function sumOfLeftLeaves(root):
    return helper(root, false)     // root is nobody's left child

function helper(node, isLeft):
    if node is null → return 0

    // If this node is a leaf AND it's a left child → it's a left leaf!
    if node.left is null AND node.right is null:
        if isLeft → return node.val
        else → return 0

    // Not a leaf — continue exploring
    leftSum = helper(node.left, true)      // left child → isLeft = true
    rightSum = helper(node.right, false)   // right child → isLeft = false

    return leftSum + rightSum
```

### Code — Brute Force (JavaScript)

```javascript
var sumOfLeftLeaves = function(root) {
    const helper = (node, isLeft) => {
        if (node === null) return 0;

        if (node.left === null && node.right === null) {
            return isLeft ? node.val : 0;
        }

        let leftSum = helper(node.left, true);
        let rightSum = helper(node.right, false);

        return leftSum + rightSum;
    };

    return helper(root, false);
};
```

### Line-by-Line Code Explanation

| Line | Code | Explanation |
|------|------|-------------|
| 1 | `var sumOfLeftLeaves = function(root)` | Main function takes the root of the tree |
| 2 | `const helper = (node, isLeft) => {` | Helper function that takes the current node AND a boolean flag telling us if this node is a left child |
| 3 | `if (node === null) return 0;` | Base case: if node is null, it contributes 0 to the sum |
| 4-5 | `if (node.left === null && node.right === null)` | Check if current node is a leaf (no children) |
| 6 | `return isLeft ? node.val : 0;` | If it's a leaf AND a left child → return its value. If it's a leaf but NOT a left child (right leaf or root) → return 0 |
| 7 | `let leftSum = helper(node.left, true);` | Recurse into left subtree, passing `true` because the left child IS a left child |
| 8 | `let rightSum = helper(node.right, false);` | Recurse into right subtree, passing `false` because the right child is NOT a left child |
| 9 | `return leftSum + rightSum;` | Return the total sum from both subtrees |
| 10 | `return helper(root, false);` | Start the traversal — root is NOT a left child of anyone, so pass `false` |

### Brute Force — Iterative Version (Using Stack)

```javascript
var sumOfLeftLeaves = function(root) {
    if (root === null) return 0;

    let sum = 0;
    let stack = [[root, false]]; // [node, isLeft]

    while (stack.length > 0) {
        let [node, isLeft] = stack.pop();

        if (node.left === null && node.right === null) {
            if (isLeft) sum += node.val;
            continue;
        }

        if (node.right) stack.push([node.right, false]);
        if (node.left) stack.push([node.left, true]);
    }

    return sum;
};
```

### Line-by-Line Code Explanation (Iterative)

| Line | Code | Explanation |
|------|------|-------------|
| 1 | `if (root === null) return 0;` | Edge case: empty tree has no left leaves |
| 2 | `let sum = 0;` | Variable to accumulate the sum of left leaves |
| 3 | `let stack = [[root, false]];` | Stack stores pairs of `[node, isLeft]`. Root starts with `false` (not a left child) |
| 4 | `while (stack.length > 0)` | Process nodes until the stack is empty |
| 5 | `let [node, isLeft] = stack.pop();` | Pop the top node and its flag from the stack |
| 6-7 | `if (node.left === null && node.right === null)` | Check if current node is a leaf |
| 8 | `if (isLeft) sum += node.val;` | If it's a left leaf, add its value to the sum |
| 9 | `continue;` | Leaf has no children, skip to next node |
| 10 | `if (node.right) stack.push([node.right, false]);` | Push right child with `isLeft = false` |
| 11 | `if (node.left) stack.push([node.left, true]);` | Push left child with `isLeft = true` |
| 12 | `return sum;` | Return the accumulated sum |

---

## Dry Run (Brute Force): Example 1 — `root = [3, 9, 20, null, null, 15, 7]`

Expected answer: **24**

```
        3
       / \
      9   20
         /  \
        15   7
```

---

### 🟢 CALL 1: `helper(3, false)` — start at root

- Node `3` is NOT null ✅
- Is it a leaf? `3.left = 9` (not null) → **Not a leaf**, skip leaf check
- Go left: `helper(9, true)` — 9 is the left child, so `isLeft = true`
- Go right: `helper(20, false)` — 20 is the right child, so `isLeft = false`

---

### 🟢 CALL 2: `helper(9, true)` — left child of root

- Node `9` is NOT null ✅
- Is it a leaf? `9.left = null` AND `9.right = null` → **YES, it's a leaf!**
- Is `isLeft` true? → **YES!** This is a left leaf! 🎯
- → return **9**

---

### 🟢 CALL 3: `helper(20, false)` — right child of root

- Node `20` is NOT null ✅
- Is it a leaf? `20.left = 15` (not null) → **Not a leaf**, skip leaf check
- Go left: `helper(15, true)` — 15 is the left child of 20
- Go right: `helper(7, false)` — 7 is the right child of 20

---

### 🟢 CALL 4: `helper(15, true)` — left child of node 20

- Node `15` is NOT null ✅
- Is it a leaf? `15.left = null` AND `15.right = null` → **YES, it's a leaf!**
- Is `isLeft` true? → **YES!** This is a left leaf! 🎯
- → return **15**

---

### 🟢 CALL 5: `helper(7, false)` — right child of node 20

- Node `7` is NOT null ✅
- Is it a leaf? `7.left = null` AND `7.right = null` → **YES, it's a leaf!**
- Is `isLeft` true? → **NO!** (7 is a right child)
- → return **0**

---

### ⬅️ Back to CALL 3: `helper(20, false)`

- `leftSum = 15` (from node 15)
- `rightSum = 0` (from node 7)
- → return `15 + 0` = **15**

---

### ⬅️ Back to CALL 1: `helper(3, false)`

- `leftSum = 9` (from node 9)
- `rightSum = 15` (from node 20's subtree)
- → return `9 + 15` = **24** ✅

---

### Summary of all calls (Example 1)

| Call | Node | isLeft | Is Leaf? | Left Leaf? | Returns |
|------|------|--------|----------|------------|---------|
| 2 | 9 | true | Yes | **Yes** ✅ | 9 |
| 4 | 15 | true | Yes | **Yes** ✅ | 15 |
| 5 | 7 | false | Yes | No | 0 |
| 3 | 20 | false | No | — | 15 |
| 1 | 3 | false | No | — | **24** |

**Total: 9 + 15 = 24** ✅

---

## Dry Run (Brute Force): Example 2 — `root = [1]`

Expected answer: **0**

```
    1
```

---

### 🟢 CALL 1: `helper(1, false)` — start at root

- Node `1` is NOT null ✅
- Is it a leaf? `1.left = null` AND `1.right = null` → **YES, it's a leaf!**
- Is `isLeft` true? → **NO!** (root is not a left child of anyone)
- → return **0** ✅

---

### Time and Space Complexity (Brute Force)

**Time Complexity: O(n)**
- We visit every node exactly once
- At each node, we do O(1) work (check null, check leaf, add value)
- Total: O(n) where n = number of nodes

**Space Complexity: O(h)** where h = height of tree
- Recursive: the call stack can go as deep as the height of the tree
  - Best case (balanced tree): O(log n)
  - Worst case (skewed tree): O(n)
- Iterative: the stack stores at most O(h) nodes at a time

---

## How did we arrive at the Optimized approach?

The brute force works, but there's a subtle issue: **we're passing extra information (the `isLeft` flag) down the tree.**

Can we avoid this?

**Key Insight**: Instead of telling a node "you are a left child", we can **check from the parent** whether its left child is a leaf.

```
Brute Force thinking:
  "Am I a left leaf?" → Need someone to TELL me I'm a left child (flag)

Optimized thinking:
  "Is my LEFT CHILD a leaf?" → I can check this directly!
```

At each node, we simply ask:
- Does my left child exist?
- Is my left child a leaf (no children)?
- If YES → add my left child's value to the sum

This eliminates the need for any extra parameter!

---

## Optimized Approach (Parent-Level Check)

### Algorithm

```
function sumOfLeftLeaves(node):
    if node is null → return 0

    sum = 0

    // Check if the left child is a leaf
    if node.left is not null:
        if node.left.left is null AND node.left.right is null:
            sum += node.left.val     // Left child is a leaf → add its value
        else:
            sum += sumOfLeftLeaves(node.left)   // Left child is not a leaf → recurse into it

    // Always recurse into right subtree (right child can contain left leaves deeper down)
    sum += sumOfLeftLeaves(node.right)

    return sum
```

### Code — Optimized (JavaScript)

```javascript
var sumOfLeftLeaves = function(root) {
    if (root === null) return 0;

    let sum = 0;

    if (root.left !== null) {
        if (root.left.left === null && root.left.right === null) {
            sum += root.left.val;
        } else {
            sum += sumOfLeftLeaves(root.left);
        }
    }

    sum += sumOfLeftLeaves(root.right);

    return sum;
};
```

### Line-by-Line Code Explanation

| Line | Code | Explanation |
|------|------|-------------|
| 1 | `var sumOfLeftLeaves = function(root)` | Main function takes the root — no helper needed! |
| 2 | `if (root === null) return 0;` | Base case: null node contributes 0 |
| 3 | `let sum = 0;` | Initialize sum for this subtree |
| 4 | `if (root.left !== null)` | Only check left child if it exists |
| 5 | `if (root.left.left === null && root.left.right === null)` | Check if left child is a leaf (no children) |
| 6 | `sum += root.left.val;` | Left child IS a leaf → it's a left leaf! Add its value directly |
| 7 | `else { sum += sumOfLeftLeaves(root.left); }` | Left child is NOT a leaf → it might have left leaves deeper down, so recurse into it |
| 8 | `sum += sumOfLeftLeaves(root.right);` | Always recurse into right subtree — it can contain left leaves deeper down |
| 9 | `return sum;` | Return the total sum found in this subtree |

> [!NOTE]
> **Why do we NOT check if `root.right` is a left leaf?** Because `root.right` is a RIGHT child — even if it's a leaf, it's a **right** leaf, not a left leaf. We only add leaf values from left children.

### Optimized — Iterative Version (Using Stack)

```javascript
var sumOfLeftLeaves = function(root) {
    if (root === null) return 0;

    let sum = 0;
    let stack = [root];

    while (stack.length > 0) {
        let node = stack.pop();

        if (node.left !== null) {
            if (node.left.left === null && node.left.right === null) {
                sum += node.left.val;
            } else {
                stack.push(node.left);
            }
        }

        if (node.right !== null) {
            stack.push(node.right);
        }
    }

    return sum;
};
```

### Line-by-Line Code Explanation (Iterative)

| Line | Code | Explanation |
|------|------|-------------|
| 1 | `if (root === null) return 0;` | Edge case: empty tree |
| 2 | `let sum = 0;` | Accumulator for the sum |
| 3 | `let stack = [root];` | Start with root in the stack — no flag needed! |
| 4 | `while (stack.length > 0)` | Process until stack is empty |
| 5 | `let node = stack.pop();` | Pop the top node |
| 6 | `if (node.left !== null)` | Check if left child exists |
| 7 | `if (node.left.left === null && node.left.right === null)` | Check if left child is a leaf |
| 8 | `sum += node.left.val;` | Left child is a leaf → add to sum (DON'T push it onto stack) |
| 9 | `else { stack.push(node.left); }` | Left child is not a leaf → push it to explore its subtree |
| 10 | `if (node.right !== null) stack.push(node.right);` | Always push right child (it might have left leaves in its subtree) |
| 11 | `return sum;` | Return accumulated sum |

> [!IMPORTANT]
> Notice that when we find a left leaf, we **don't push it onto the stack** — we just add its value and move on. There's no point exploring a leaf node since it has no children.

---

## Dry Run (Optimized): Example 1 — `root = [3, 9, 20, null, null, 15, 7]`

Expected answer: **24**

```
        3
       / \
      9   20
         /  \
        15   7
```

---

### 🟢 CALL 1: `sumOfLeftLeaves(3)` — start at root

- Node `3` is NOT null ✅
- `sum = 0`
- Check left child: `3.left = 9` (exists!)
  - Is node `9` a leaf? `9.left = null` AND `9.right = null` → **YES!**
  - Node `9` is a **left leaf** → `sum += 9` → `sum = 9` 🎯
- Check right child: recurse → `sum += sumOfLeftLeaves(20)`

---

### 🟢 CALL 2: `sumOfLeftLeaves(20)` — right child of root

- Node `20` is NOT null ✅
- `sum = 0`
- Check left child: `20.left = 15` (exists!)
  - Is node `15` a leaf? `15.left = null` AND `15.right = null` → **YES!**
  - Node `15` is a **left leaf** → `sum += 15` → `sum = 15` 🎯
- Check right child: recurse → `sum += sumOfLeftLeaves(7)`

---

### 🟢 CALL 3: `sumOfLeftLeaves(7)` — right child of node 20

- Node `7` is NOT null ✅
- `sum = 0`
- Check left child: `7.left = null` → skip (no left child)
- Check right child: `7.right = null` → recurse → `sumOfLeftLeaves(null)`

---

### 🟢 CALL 4: `sumOfLeftLeaves(null)`

- Node is null → return **0**

---

### ⬅️ Back to CALL 3: `sumOfLeftLeaves(7)`

- `sum = 0 + 0` = **0**
- → return **0**

---

### ⬅️ Back to CALL 2: `sumOfLeftLeaves(20)`

- `sum = 15 + 0` = **15**
- → return **15**

---

### ⬅️ Back to CALL 1: `sumOfLeftLeaves(3)`

- `sum = 9 + 15` = **24**
- → return **24** ✅

---

### Summary of all calls (Example 1)

| Call | Node | Left child | Left child is leaf? | Added to sum | Returns |
|------|------|-----------|--------------------|--------------|---------| 
| 4 | null | — | — | 0 | 0 |
| 3 | 7 | null | — | 0 | 0 |
| 2 | 20 | 15 | **Yes** ✅ | 15 | 15 |
| 1 | 3 | 9 | **Yes** ✅ | 9 | **24** |

**Total: 9 + 15 = 24** ✅

---

## Dry Run (Optimized): Example 2 — `root = [1]`

Expected answer: **0**

```
    1
```

---

### 🟢 CALL 1: `sumOfLeftLeaves(1)` — start at root

- Node `1` is NOT null ✅
- `sum = 0`
- Check left child: `1.left = null` → skip (no left child)
- Check right child: `1.right = null` → recurse → `sumOfLeftLeaves(null)` → returns **0**
- `sum = 0 + 0` = **0**
- → return **0** ✅

---

### Time and Space Complexity (Optimized)

**Time Complexity: O(n)**
- We visit every node exactly once
- At each node, we do O(1) work
- Total: O(n) where n = number of nodes

**Space Complexity: O(h)** where h = height of tree
- Recursive: call stack depth = height of tree
  - Best case (balanced tree): O(log n)
  - Worst case (skewed tree like a linked list): O(n)
- Iterative: stack holds at most O(h) nodes

> [!NOTE]
> Unlike the brute force, the optimized approach doesn't need any extra parameter storage. Each stack frame/stack entry only stores the node itself (no boolean flag), making it slightly more memory-efficient per node.

---

## Comparison Table

| Aspect | Brute Force (Flag) | Optimized (Parent Check) |
|--------|-------------------|------------------------|
| **Approach** | Pass `isLeft` flag to each node | Check from parent if left child is a leaf |
| **Extra parameter?** | Yes (`isLeft` boolean) | No — cleaner function signature |
| **Where check happens** | At the node itself ("Am I a left leaf?") | At the parent ("Is my left child a leaf?") |
| **Time Complexity** | O(n) | O(n) |
| **Space Complexity** | O(h) — call stack + flag | O(h) — call stack only |
| **Code simplicity** | Needs a helper function | Direct — no helper needed |
| **Iterative version** | Stack stores `[node, flag]` pairs | Stack stores just nodes |
| **Best for** | Understanding the problem | Clean production code |

> Both approaches visit every node exactly once and have the same asymptotic complexity. The optimized approach is preferred because it's **cleaner** (no extra parameter) and the **parent-level check** is a common tree pattern worth learning.

---

### Key Takeaway

> When you need to know something about a node's **relationship to its parent** (e.g., "is this a left child?"), you have two options:
> 1. **Pass the info down** from parent to child (extra parameter)
> 2. **Check at the parent** before going to the child (parent-level check)
>
> Option 2 is usually cleaner and is the preferred pattern in tree problems.