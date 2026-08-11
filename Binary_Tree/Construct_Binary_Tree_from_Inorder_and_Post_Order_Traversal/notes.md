# Construct Binary Tree from Inorder and Postorder Traversal

**LeetCode Problem:** [106. Construct Binary Tree from Inorder and Postorder Traversal](https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/)

---

## Problem Statement

Given two integer arrays `inorder` and `postorder` where:
- `inorder` is the inorder traversal of a binary tree
- `postorder` is the postorder traversal of the same tree

Construct and return the binary tree.

### Constraints:
- `1 <= inorder.length <= 3000`
- `postorder.length == inorder.length`
- `-3000 <= inorder[i], postorder[i] <= 3000`
- `inorder` and `postorder` consist of **unique** values
- Each value of `postorder` also appears in `inorder`

### Examples:

**Example 1:**
```
Input: inorder = [9,3,15,20,7], postorder = [9,15,7,20,3]
Output: [3,9,20,null,null,15,7]
```
```
        3
       / \
      9  20
        /  \
       15   7
```

**Example 2:**
```
Input: inorder = [-1], postorder = [-1]
Output: [-1]
```

---

## Understanding the Problem

You are given two arrays:
- **`inorder`**: Inorder traversal of a binary tree (Left → Root → Right)
- **`postorder`**: Postorder traversal of the same binary tree (Left → Right → Root)

Your task: **Reconstruct the original binary tree** from these two traversals.

### Key Constraints:
- Both arrays have the **same length** (number of nodes)
- All values in the tree are **unique** (no duplicates)
- Both arrays represent the **same tree**

---

## What are Tree Traversals?

Before solving, let's understand what these traversals mean:

```
        3
       / \
      9  20
        /  \
       15   7
```

- **Inorder (Left → Root → Right):** `[9, 3, 15, 20, 7]`
  - Visit left subtree first, then root, then right subtree

- **Postorder (Left → Right → Root):** `[9, 15, 7, 20, 3]`
  - Visit left subtree first, then right subtree, then root **last**

---

## Why Do We Need BOTH Traversals?

**Can we reconstruct the tree from just one traversal?** No!

Example: `postorder = [1, 2]`
- Could be: `2 → left child 1`, OR
- Could be: `2 → right child 1`

We can't tell which! But with **both** traversals, we can uniquely identify the tree structure.

---

## Building Intuition Using an Example

Let's work through **Example 1** step by step to understand the pattern:

```
inorder   = [9, 3, 15, 20, 7]
postorder = [9, 15, 7, 20, 3]
```

### Step 1: Find the Root

**Key insight:** The **last element in postorder** is always the root!

Why? Because postorder visits: Left → Right → **Root** (root is visited LAST).

```
postorder = [9, 15, 7, 20, 3]
                            ↑
                          ROOT = 3
```

So we know: **Root node = 3**

Compare with the preorder problem where the **first** element is the root. Here it's the **last** element.

---

### Step 2: Divide the Tree into Left and Right Subtrees

Now find `3` in the **inorder** array:

```
inorder = [9, 3, 15, 20, 7]
           ↑  ↑  ↑
         LEFT ROOT RIGHT
```

**Why does this work?**
- Inorder is: Left → Root → Right
- Everything **before** `3` in inorder = **left subtree** → `[9]`
- Everything **after** `3` in inorder = **right subtree** → `[15, 20, 7]`

---

### Step 3: Split Postorder Array Accordingly

Now we know:
- Left subtree has **1 node** (from inorder: `[9]`)
- Right subtree has **3 nodes** (from inorder: `[15, 20, 7]`)

Split the postorder array (exclude the last element which is root):

```
postorder = [9 | 15, 7, 20 | 3]
             ↑    ↑           ↑
           LEFT  RIGHT       ROOT

Left subtree postorder:  [9]
Right subtree postorder: [15, 7, 20]
```

**Why this split?** In postorder (Left → Right → Root), the left subtree's nodes come first, then right subtree's nodes, then root. Since left subtree has 1 node, the first 1 element belongs to left, the next 3 elements belong to right.

---

### Step 4: Recursively Build Left and Right Subtrees

Now we have:

**Left subtree:**
- inorder: `[9]`
- postorder: `[9]`
- This is a single node → just create node `9`

**Right subtree:**
- inorder: `[15, 20, 7]`
- postorder: `[15, 7, 20]`
- Apply the same process recursively!

For the right subtree:
- Last element in postorder = `20` → **root of right subtree**
- Find `20` in inorder `[15, 20, 7]`:
  - Left of `20`: `[15]` → left child
  - Right of `20`: `[7]` → right child

Final tree:
```
        3
       / \
      9  20
        /  \
       15   7
```

---

## The Pattern We Discovered

1. **Last element of postorder** = root
2. **Find root in inorder** → splits tree into left and right subtrees
3. **Count elements** in left subtree from inorder
4. **Split postorder** using that count
5. **Recursively** build left and right subtrees

### Preorder vs Postorder — Key Difference

| Aspect | Preorder + Inorder | Postorder + Inorder |
|--------|-------------------|---------------------|
| **Root location** | **First** element of preorder | **Last** element of postorder |
| **Traversal order** | Root → Left → Right | Left → Right → Root |
| **Pointer direction** | Forward (left to right) | **Backward** (right to left) |
| **Build order** | Left subtree first, then right | **Right subtree first, then left** |

**Why build right subtree first with postorder?**

When we process postorder from right to left, the order becomes: Root → Right → Left. So after processing the root, the **next** element is from the **right subtree**, not the left. We must build right first to consume elements in the correct order.

---

## Brute Force Approach

### Algorithm

```
function buildTree(inorder, postorder):
    postIndex = postorder.length - 1  // start from the END
    
    function build(inStart, inEnd):
        if inStart > inEnd: return null
        
        // Step 1: Last element of postorder (going backwards) is root
        rootVal = postorder[postIndex]
        postIndex--  // move backwards
        root = new TreeNode(rootVal)
        
        // Step 2: Find root in inorder array (LINEAR SEARCH)
        rootIndex = -1
        for i from inStart to inEnd:
            if inorder[i] == rootVal:
                rootIndex = i
                break
        
        // Step 3: Build RIGHT subtree FIRST, then LEFT
        // (because we're reading postorder backwards: Root → Right → Left)
        root.right = build(rootIndex + 1, inEnd)
        root.left  = build(inStart, rootIndex - 1)
        
        return root
    
    return build(0, n-1)
```

### Why is this "Brute Force"?

- We **search for root in inorder array** using a **linear search** (O(n) per node)
- The optimized version replaces this with a HashMap for O(1) lookup

---

## Code — Brute Force (JavaScript)

```javascript
var buildTree = function(inorder, postorder) {
    let postIndex = postorder.length - 1;
    
    const build = (inStart, inEnd) => {
        if (inStart > inEnd) return null;
        
        const rootVal = postorder[postIndex];
        postIndex--;
        const root = new TreeNode(rootVal);
        
        let rootIndex = -1;
        for (let i = inStart; i <= inEnd; i++) {
            if (inorder[i] === rootVal) {
                rootIndex = i;
                break;
            }
        }
        
        root.right = build(rootIndex + 1, inEnd);
        root.left = build(inStart, rootIndex - 1);
        
        return root;
    };
    
    return build(0, inorder.length - 1);
};
```

### Line-by-Line Explanation (Brute Force)

| Line | What it does |
|------|-------------|
| `let postIndex = postorder.length - 1` | Pointer starting at the **end** of postorder. We process postorder right-to-left (reverse of preorder's left-to-right) |
| `const build = (inStart, inEnd)` | Helper function. Uses index ranges [inStart, inEnd] in inorder |
| `if (inStart > inEnd) return null` | Base case: invalid range means no nodes to process. Return null |
| `const rootVal = postorder[postIndex]` | Current element (from right end) in postorder is the root of this subtree |
| `postIndex--` | Move pointer **backward**. Next recursive call will use the previous element in postorder |
| `const root = new TreeNode(rootVal)` | Create root node |
| `for (let i = inStart; i <= inEnd; i++)` | **LINEAR SEARCH O(n):** Find where root appears in inorder range. This is the bottleneck! |
| `if (inorder[i] === rootVal)` | Check if current element matches root value |
| `rootIndex = i; break` | Found it! Save index and exit loop |
| `root.right = build(rootIndex + 1, inEnd)` | Build **right subtree FIRST**. Its inorder range is [rootIndex+1, inEnd] (everything after root) |
| `root.left = build(inStart, rootIndex - 1)` | Build left subtree **second**. Its inorder range is [inStart, rootIndex-1] (everything before root) |
| `return root` | Return constructed tree |
| `return build(0, inorder.length - 1)` | Start recursion with full inorder range [0, n-1] |

**Why right before left?** When reading postorder backwards, the order is Root → Right → Left. After we take the root, the **next** element belongs to the right subtree. If we built left first, we'd consume right subtree elements for the left subtree — wrong!

---

## Optimized Solution

### Key Optimization

Instead of:
1. Linear search for root in inorder → Use **HashMap** for O(1) lookup

### Algorithm

```
// Preprocessing: Build a map of value → index in inorder
inorderMap = HashMap()
for i from 0 to inorder.length - 1:
    inorderMap[inorder[i]] = i

postIndex = postorder.length - 1  // start from the END

function build(inStart, inEnd):
    if inStart > inEnd: return null
    
    // Step 1: Get root from postorder (going backwards)
    rootVal = postorder[postIndex]
    postIndex--
    root = new TreeNode(rootVal)
    
    // Step 2: Find root in inorder using HashMap (O(1))
    rootIndex = inorderMap[rootVal]
    
    // Step 3: Build RIGHT subtree first, then LEFT
    root.right = build(rootIndex + 1, inEnd)
    root.left  = build(inStart, rootIndex - 1)
    
    return root

return build(0, n-1)
```

---

## Code — Optimized Solution (JavaScript)

```javascript
var buildTree = function(inorder, postorder) {
    const inorderMap = new Map();
    for (let i = 0; i < inorder.length; i++) {
        inorderMap.set(inorder[i], i);
    }
    
    let postIndex = postorder.length - 1;
    
    const build = (inStart, inEnd) => {
        if (inStart > inEnd) return null;
        
        const rootVal = postorder[postIndex];
        postIndex--;
        const root = new TreeNode(rootVal);
        
        const rootIndex = inorderMap.get(rootVal);
        
        root.right = build(rootIndex + 1, inEnd);
        root.left = build(inStart, rootIndex - 1);
        
        return root;
    };
    
    return build(0, inorder.length - 1);
};
```

### Line-by-Line Explanation (Optimized)

| Line | What it does |
|------|-------------|
| `const inorderMap = new Map()` | Create a HashMap to store value → index mapping for inorder array |
| `for (let i = 0; i < inorder.length; i++)` | Iterate through inorder array once |
| `inorderMap.set(inorder[i], i)` | Store mapping: `inorder[i]` (value) → `i` (index). This allows O(1) lookup later! |
| `let postIndex = postorder.length - 1` | Pointer starting at the **end** of postorder. We process right-to-left |
| `const build = (inStart, inEnd)` | Helper function. Uses index ranges [inStart, inEnd] in inorder |
| `if (inStart > inEnd) return null` | Base case: invalid range means no nodes to process. Return null |
| `const rootVal = postorder[postIndex]` | Current element (from right end) in postorder is the root of this subtree |
| `postIndex--` | Move pointer **backward**. Next recursive call will use the previous element |
| `const root = new TreeNode(rootVal)` | Create root node |
| `const rootIndex = inorderMap.get(rootVal)` | **O(1) LOOKUP:** Find root's position in inorder using HashMap (vs O(n) linear search) |
| `root.right = build(rootIndex + 1, inEnd)` | Build **right subtree FIRST**. Its inorder range is [rootIndex+1, inEnd] |
| `root.left = build(inStart, rootIndex - 1)` | Build left subtree second. Its inorder range is [inStart, rootIndex-1] |
| `return root` | Return constructed tree |
| `return build(0, inorder.length - 1)` | Start recursion with full inorder range [0, n-1] |

---

## Side-by-Side Comparison: Brute Force vs Optimized

**The ONLY difference is how we find the root in the inorder array:**

| Aspect | Brute Force | Optimized |
|--------|-------------|-----------|
| **Structure** | Same - uses `build(inStart, inEnd)` | Same - uses `build(inStart, inEnd)` |
| **postIndex pointer** | Same - tracks position in postorder (backward) | Same - tracks position in postorder (backward) |
| **Index ranges** | Same - uses [inStart, inEnd] | Same - uses [inStart, inEnd] |
| **Build order** | Same - right first, then left | Same - right first, then left |
| **Finding root in inorder** | Linear search O(n) | HashMap lookup O(1) |
| **Extra preprocessing** | None | Build HashMap O(n) |

**Visual comparison:**

```javascript
// BRUTE FORCE - Linear search
let rootIndex = -1;
for (let i = inStart; i <= inEnd; i++) {  // O(n) per node
    if (inorder[i] === rootVal) {
        rootIndex = i;
        break;
    }
}

// OPTIMIZED - HashMap lookup
const rootIndex = inorderMap.get(rootVal);  // O(1) per node
```

**That's it!** Everything else is identical. The optimized version just replaces the O(n) loop with an O(1) HashMap lookup.

---

## Dry Run — Brute Force

### Example 1: `inorder = [9,3,15,20,7]`, `postorder = [9,15,7,20,3]`

Expected output:
```
        3
       / \
      9  20
        /  \
       15   7
```

Initial state: `postIndex = 4`

---

#### **Call 1: `build(inStart=0, inEnd=4)` — Full tree**

| Step | Action | Values |
|------|--------|--------|
| Base case | `inStart > inEnd`? | `0 > 4`? No → continue |
| Get root | `rootVal = postorder[4]` | `rootVal = 3` |
| Decrement | `postIndex--` | `postIndex = 3` |
| Create node | `root = new TreeNode(3)` | `root = TreeNode(3)` |
| **Find root in inorder** | Linear search for `3` in `inorder[0..4]` = `[9,3,15,20,7]` | |
| - i=0 | `inorder[0] === 3`? | `9 === 3`? No |
| - i=1 | `inorder[1] === 3`? | `3 === 3`? **YES!** |
| - Found | `rootIndex = 1`, break | `rootIndex = 1` |
| Recurse **right** | `root.right = build(2, 4)` | → **Call 2** |

---

#### **Call 2: `build(inStart=2, inEnd=4)` — Right subtree of 3**

| Step | Action | Values |
|------|--------|--------|
| Base case | `inStart > inEnd`? | `2 > 4`? No → continue |
| Get root | `rootVal = postorder[3]` | `rootVal = 20` |
| Decrement | `postIndex--` | `postIndex = 2` |
| Create node | `root = new TreeNode(20)` | `root = TreeNode(20)` |
| **Find root in inorder** | Linear search for `20` in `inorder[2..4]` = `[15,20,7]` | |
| - i=2 | `inorder[2] === 20`? | `15 === 20`? No |
| - i=3 | `inorder[3] === 20`? | `20 === 20`? **YES!** |
| - Found | `rootIndex = 3`, break | `rootIndex = 3` |
| Recurse **right** | `root.right = build(4, 4)` | → **Call 3** |

---

#### **Call 3: `build(inStart=4, inEnd=4)` — Right child of 20**

| Step | Action | Values |
|------|--------|--------|
| Base case | `inStart > inEnd`? | `4 > 4`? No → continue |
| Get root | `rootVal = postorder[2]` | `rootVal = 7` |
| Decrement | `postIndex--` | `postIndex = 1` |
| Create node | `root = new TreeNode(7)` | `root = TreeNode(7)` |
| **Find root in inorder** | Linear search for `7` in `inorder[4..4]` = `[7]` | |
| - i=4 | `inorder[4] === 7`? | `7 === 7`? **YES!** |
| - Found | `rootIndex = 4` | `rootIndex = 4` |
| Recurse right | `root.right = build(5, 4)` | `5 > 4`? YES → returns `null` |
| Recurse left | `root.left = build(4, 3)` | `4 > 3`? YES → returns `null` |
| Return | `return TreeNode(7)` | Node with no children |

**Returns to Call 2:** `root.right = TreeNode(7)`

---

#### **Back to Call 2: Continue building node 20**

| Step | Action | Values |
|------|--------|--------|
| Recurse **left** | `root.left = build(2, 2)` | → **Call 4** |

---

#### **Call 4: `build(inStart=2, inEnd=2)` — Left child of 20**

| Step | Action | Values |
|------|--------|--------|
| Base case | `inStart > inEnd`? | `2 > 2`? No → continue |
| Get root | `rootVal = postorder[1]` | `rootVal = 15` |
| Decrement | `postIndex--` | `postIndex = 0` |
| Create node | `root = new TreeNode(15)` | `root = TreeNode(15)` |
| **Find root in inorder** | Linear search for `15` in `inorder[2..2]` = `[15]` | |
| - i=2 | `inorder[2] === 15`? | `15 === 15`? **YES!** |
| - Found | `rootIndex = 2` | `rootIndex = 2` |
| Recurse right | `root.right = build(3, 2)` | `3 > 2`? YES → returns `null` |
| Recurse left | `root.left = build(2, 1)` | `2 > 1`? YES → returns `null` |
| Return | `return TreeNode(15)` | Node with no children |

**Returns to Call 2:** `root.left = TreeNode(15)`

---

#### **Call 2 Complete: Return node 20**

```
TreeNode(20)
├── left: TreeNode(15)
└── right: TreeNode(7)
```

**Returns to Call 1:** `root.right = TreeNode(20)` with its children

---

#### **Back to Call 1: Continue building root 3**

| Step | Action | Values |
|------|--------|--------|
| Recurse **left** | `root.left = build(0, 0)` | → **Call 5** |

---

#### **Call 5: `build(inStart=0, inEnd=0)` — Left child of 3**

| Step | Action | Values |
|------|--------|--------|
| Base case | `inStart > inEnd`? | `0 > 0`? No → continue |
| Get root | `rootVal = postorder[0]` | `rootVal = 9` |
| Decrement | `postIndex--` | `postIndex = -1` (done!) |
| Create node | `root = new TreeNode(9)` | `root = TreeNode(9)` |
| **Find root in inorder** | Linear search for `9` in `inorder[0..0]` = `[9]` | |
| - i=0 | `inorder[0] === 9`? | `9 === 9`? **YES!** |
| - Found | `rootIndex = 0` | `rootIndex = 0` |
| Recurse right | `root.right = build(1, 0)` | `1 > 0`? YES → returns `null` |
| Recurse left | `root.left = build(0, -1)` | `0 > -1`? YES → returns `null` |
| Return | `return TreeNode(9)` | Node with no children |

**Returns to Call 1:** `root.left = TreeNode(9)`

---

#### **Call 1 Complete: Return final tree**

```
TreeNode(3)
├── left: TreeNode(9)
└── right: TreeNode(20)
           ├── left: TreeNode(15)
           └── right: TreeNode(7)
```

**Final tree structure:**
```
        3
       / \
      9  20
        /  \
       15   7
```

**Matches expected output!**

---

### Example 2: `inorder = [-1]`, `postorder = [-1]`

Initial state: `postIndex = 0`

#### **Call 1: `build(inStart=0, inEnd=0)`**

| Step | Action | Values |
|------|--------|--------|
| Base case | `inStart > inEnd`? | `0 > 0`? No → continue |
| Get root | `rootVal = postorder[0]` | `rootVal = -1` |
| Decrement | `postIndex--` | `postIndex = -1` |
| Create node | `root = new TreeNode(-1)` | `root = TreeNode(-1)` |
| Find root | Linear search for `-1` in `[-1]` | `rootIndex = 0` |
| Recurse right | `root.right = build(1, 0)` | `1 > 0`? YES → `null` |
| Recurse left | `root.left = build(0, -1)` | `0 > -1`? YES → `null` |
| Return | `return TreeNode(-1)` | Single node |

**Output:** `[-1]` **Matches expected output!**

---

## Dry Run — Optimized Solution

### Example 1: `inorder = [9,3,15,20,7]`, `postorder = [9,15,7,20,3]`

---

#### **Preprocessing: Build HashMap**

```javascript
inorderMap = {
  9  → 0,
  3  → 1,
  15 → 2,
  20 → 3,
  7  → 4
}
```

Initialize: `postIndex = 4`

---

#### **Call 1: `build(inStart=0, inEnd=4)` — Full tree**

| Step | Action | Values |
|------|--------|--------|
| Base case | `inStart > inEnd`? | `0 > 4`? No → continue |
| Get root | `rootVal = postorder[4]` | `rootVal = 3` |
| Decrement | `postIndex--` | `postIndex = 3` |
| Create node | `root = new TreeNode(3)` | `root = TreeNode(3)` |
| **Find in map** | `rootIndex = inorderMap.get(3)` | `rootIndex = 1` (O(1)!) |
| Recurse **right** | `root.right = build(2, 4)` | → **Call 2** |

---

#### **Call 2: `build(inStart=2, inEnd=4)` — Right subtree of 3**

| Step | Action | Values |
|------|--------|--------|
| Base case | `inStart > inEnd`? | `2 > 4`? No → continue |
| Get root | `rootVal = postorder[3]` | `rootVal = 20` |
| Decrement | `postIndex--` | `postIndex = 2` |
| Create node | `root = new TreeNode(20)` | `root = TreeNode(20)` |
| **Find in map** | `rootIndex = inorderMap.get(20)` | `rootIndex = 3` |
| Recurse **right** | `root.right = build(4, 4)` | → **Call 3** |

---

#### **Call 3: `build(inStart=4, inEnd=4)` — Right child of 20**

| Step | Action | Values |
|------|--------|--------|
| Base case | `inStart > inEnd`? | `4 > 4`? No → continue |
| Get root | `rootVal = postorder[2]` | `rootVal = 7` |
| Decrement | `postIndex--` | `postIndex = 1` |
| Create node | `root = new TreeNode(7)` | `root = TreeNode(7)` |
| **Find in map** | `rootIndex = inorderMap.get(7)` | `rootIndex = 4` |
| Recurse right | `root.right = build(5, 4)` | `5 > 4`? YES → returns `null` |
| Recurse left | `root.left = build(4, 3)` | `4 > 3`? YES → returns `null` |
| Return | `return TreeNode(7)` | Node with no children |

**Returns to Call 2:** `root.right = TreeNode(7)`

---

#### **Back to Call 2: Continue building node 20**

| Step | Action | Values |
|------|--------|--------|
| Recurse **left** | `root.left = build(2, 2)` | → **Call 4** |

---

#### **Call 4: `build(inStart=2, inEnd=2)` — Left child of 20**

| Step | Action | Values |
|------|--------|--------|
| Base case | `inStart > inEnd`? | `2 > 2`? No → continue |
| Get root | `rootVal = postorder[1]` | `rootVal = 15` |
| Decrement | `postIndex--` | `postIndex = 0` |
| Create node | `root = new TreeNode(15)` | `root = TreeNode(15)` |
| **Find in map** | `rootIndex = inorderMap.get(15)` | `rootIndex = 2` |
| Recurse right | `root.right = build(3, 2)` | `3 > 2`? YES → returns `null` |
| Recurse left | `root.left = build(2, 1)` | `2 > 1`? YES → returns `null` |
| Return | `return TreeNode(15)` | Node with no children |

**Returns to Call 2:** `root.left = TreeNode(15)`

---

#### **Call 2 Complete: Return node 20**

```
TreeNode(20)
├── left: TreeNode(15)
└── right: TreeNode(7)
```

**Returns to Call 1:** `root.right = TreeNode(20)` with its children

**Current postIndex:** `0`

---

#### **Back to Call 1: Continue building root 3**

| Step | Action | Values |
|------|--------|--------|
| Recurse **left** | `root.left = build(0, 0)` | → **Call 5** |

---

#### **Call 5: `build(inStart=0, inEnd=0)` — Left child of 3**

| Step | Action | Values |
|------|--------|--------|
| Base case | `inStart > inEnd`? | `0 > 0`? No → continue |
| Get root | `rootVal = postorder[0]` | `rootVal = 9` |
| Decrement | `postIndex--` | `postIndex = -1` (done!) |
| Create node | `root = new TreeNode(9)` | `root = TreeNode(9)` |
| **Find in map** | `rootIndex = inorderMap.get(9)` | `rootIndex = 0` |
| Recurse right | `root.right = build(1, 0)` | `1 > 0`? YES → returns `null` |
| Recurse left | `root.left = build(0, -1)` | `0 > -1`? YES → returns `null` |
| Return | `return TreeNode(9)` | Node with no children |

**Returns to Call 1:** `root.left = TreeNode(9)`

---

#### **Call 1 Complete: Return final tree**

```
TreeNode(3)
├── left: TreeNode(9)
└── right: TreeNode(20)
           ├── left: TreeNode(15)
           └── right: TreeNode(7)
```

**Final tree structure:**
```
        3
       / \
      9  20
        /  \
       15   7
```

**Matches expected output!**

---

### Example 2: `inorder = [-1]`, `postorder = [-1]`

**Preprocessing:** `inorderMap = { -1 → 0 }`, `postIndex = 0`

#### **Call 1: `build(inStart=0, inEnd=0)`**

| Step | Action | Values |
|------|--------|--------|
| Base case | `0 > 0`? | No → continue |
| Get root | `postorder[0]` | `rootVal = -1`, `postIndex = -1` |
| Find in map | `inorderMap.get(-1)` | `rootIndex = 0` |
| Right | `build(1, 0)` | `1 > 0` → `null` |
| Left | `build(0, -1)` | `0 > -1` → `null` |
| Return | `TreeNode(-1)` | Single node |

**Output:** `[-1]` **Matches expected output!**

---

## Time and Space Complexity

### Brute Force

**Time Complexity: O(n²)**

**Why O(n²)?**
- We visit each node once → **n nodes**
- At **each node**, we do a **linear search** in the inorder array → **O(n) in worst case**
- **Total work** = (number of nodes) × (work per node) = **n × O(n) = O(n²)**

**Detailed breakdown using worst case (skewed tree):**

```
inorder   = [1, 2, 3, 4, 5]
postorder = [1, 2, 3, 4, 5]

Tree structure (left-skewed):
            5
           /
          4
         /
        3
       /
      2
     /
    1
```

At each node, we search for it in the current inorder range:

| Node | Searching in range | Range size | Comparisons (worst case) |
|------|-------------------|------------|--------------------------|
| 5 | `inorder[0...4]` = `[1,2,3,4,5]` | 5 | 5 (found at end) |
| 4 | `inorder[0...3]` = `[1,2,3,4]` | 4 | 4 (found at end) |
| 3 | `inorder[0...2]` = `[1,2,3]` | 3 | 3 (found at end) |
| 2 | `inorder[0...1]` = `[1,2]` | 2 | 2 (found at end) |
| 1 | `inorder[0...0]` = `[1]` | 1 | 1 (found immediately) |

**Total comparisons:** 5 + 4 + 3 + 2 + 1 = **15 comparisons**

This follows the arithmetic series formula:
```
Total = n + (n-1) + (n-2) + ... + 1
      = n(n+1)/2
      = (n² + n)/2
      = O(n²)  [dropping constants and lower-order terms]
```

---

**Space Complexity: O(n)**

- **Recursion stack:** O(h) where h = height of tree
  - **Best case (balanced tree):** h = log n → O(log n)
  - **Worst case (skewed tree):** h = n → O(n)
- **No extra data structures:** We only use a few variables (`postIndex`, `rootIndex`, `rootVal`, `root`)
- **No array slicing:** We use index pointers `[inStart, inEnd]` instead of creating new arrays
- **Total:** O(h) = **O(n)** in worst case

---

### Optimized Solution

**Time Complexity: O(n)**

- **Preprocessing:** Build HashMap → O(n)
- **Recursion:** Visit each node exactly once → O(n)
- **Per node work:**
  - HashMap lookup → O(1)
  - Create node → O(1)
  - No array slicing!
- **Total: O(n) + O(n) = O(n)**

**Space Complexity: O(n)**

- **HashMap:** Stores n entries (value → index) → O(n)
- **Recursion stack:** O(h) where h = height
  - Best case (balanced tree): h = log n → O(log n)
  - Worst case (skewed tree): h = n → O(n)
- **Total: O(n) HashMap + O(n) recursion = O(n)**

---

## Key Differences: Brute Force vs Optimized

| Aspect | Brute Force | Optimized |
|--------|-------------|-----------|
| **Code structure** | Same recursive pattern | Same recursive pattern |
| **Index ranges** | Same - uses [inStart, inEnd] | Same - uses [inStart, inEnd] |
| **Finding root in inorder** | Linear search O(n) per node | HashMap lookup O(1) per node |
| **Preprocessing** | None | Build HashMap once - O(n) |
| **Time complexity** | O(n²) - due to linear search | O(n) - HashMap makes it linear |
| **Space complexity** | O(n) - recursion stack only | O(n) - HashMap + recursion stack |

**Key Insight:** Both solutions use the **exact same algorithm and structure**. The ONLY difference is **one line of code**:

```javascript
// Brute Force - 5 lines
let rootIndex = -1;
for (let i = inStart; i <= inEnd; i++) {
    if (inorder[i] === rootVal) {
        rootIndex = i;
        break;
    }
}

// Optimized - 1 line (after preprocessing)
const rootIndex = inorderMap.get(rootVal);
```

This single change transforms O(n²) → O(n) time complexity!

---

## Comparison with Preorder + Inorder Problem (LC 105)

| Aspect | Preorder + Inorder (LC 105) | Postorder + Inorder (LC 106) |
|--------|---------------------------|------------------------------|
| **Root from** | First element of preorder | Last element of postorder |
| **Pointer** | `preIndex` starts at `0`, goes **forward** | `postIndex` starts at `n-1`, goes **backward** |
| **Build order** | Left subtree first, then right | **Right subtree first, then left** |
| **Traversal order** | Root → Left → Right | Left → Right → Root (reversed: Root → Right → Left) |
| **Algorithm** | Identical structure | Identical structure |
| **Complexity** | Same (O(n²) brute / O(n) optimized) | Same (O(n²) brute / O(n) optimized) |

---

## Summary

### What We Learned

1. **Postorder's last element** is always the root (vs preorder's first element)
2. **Inorder splits** the tree into left and right subtrees (same as preorder problem)
3. We process postorder **backwards** (right to left), so we build **right subtree first**
4. **Both approaches** use the exact same recursive structure with index ranges
5. **The ONLY difference:** Brute force uses linear search O(n), optimized uses HashMap O(1)
6. This single optimization changes time complexity from O(n²) to O(n)

### Interview Tips

1. Always explain the **intuition** using an example first
2. Start with brute force, then optimize
3. If you've solved LC 105 (preorder + inorder), mention the **mirror relationship** — just reverse the pointer direction and build order