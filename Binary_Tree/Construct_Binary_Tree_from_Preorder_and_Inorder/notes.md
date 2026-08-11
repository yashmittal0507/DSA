# Construct Binary Tree from Preorder and Inorder Traversal

**LeetCode Problem:** [105. Construct Binary Tree from Preorder and Inorder Traversal](https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/)

---

## Understanding the Problem

You are given two arrays:
- **`preorder`**: Preorder traversal of a binary tree (Root → Left → Right)
- **`inorder`**: Inorder traversal of the same binary tree (Left → Root → Right)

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

- **Preorder (Root → Left → Right):** `[3, 9, 20, 15, 7]`
  - Visit root first, then left subtree, then right subtree
  
- **Inorder (Left → Root → Right):** `[9, 3, 15, 20, 7]`
  - Visit left subtree first, then root, then right subtree

---

## Why Do We Need BOTH Traversals?

**Can we reconstruct the tree from just one traversal?** ❌ NO!

Example: `preorder = [1, 2]`
- Could be: `1 → left child 2`, OR
- Could be: `1 → right child 2`

We can't tell which! But with **both** traversals, we can uniquely identify the tree structure.

---

## Building Intuition Using an Example

Let's work through **Example 1** step by step to understand the pattern:

```
preorder = [3, 9, 20, 15, 7]
inorder  = [9, 3, 15, 20, 7]
```

### Step 1: Find the Root

**Key insight:** The **first element in preorder** is always the root!

```
preorder = [3, 9, 20, 15, 7]
            ↑
          ROOT = 3
```

So we know: **Root node = 3**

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

### Step 3: Split Preorder Array Accordingly

Now we know:
- Left subtree has **1 node** (from inorder: `[9]`)
- Right subtree has **3 nodes** (from inorder: `[15, 20, 7]`)

Split the preorder array (skip the root):

```
preorder = [3, | 9 | 20, 15, 7]
            ↑    ↑    ↑
          ROOT  LEFT  RIGHT
          
Left subtree preorder:  [9]
Right subtree preorder: [20, 15, 7]
```

---

### Step 4: Recursively Build Left and Right Subtrees

Now we have:

**Left subtree:**
- preorder: `[9]`
- inorder: `[9]`
- This is a single node → just create node `9`

**Right subtree:**
- preorder: `[20, 15, 7]`
- inorder: `[15, 20, 7]`
- Apply the same process recursively!

For the right subtree:
- First element in preorder = `20` → **root of right subtree**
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

1. **First element of preorder** = root
2. **Find root in inorder** → splits tree into left and right subtrees
3. **Count elements** in left subtree from inorder
4. **Split preorder** using that count
5. **Recursively** build left and right subtrees

This is the core algorithm!

---

## Brute Force Approach

### Algorithm

```
function buildTree(preorder, inorder):
    if preorder is empty: return null
    
    // Step 1: First element of preorder is root
    rootVal = preorder[0]
    root = new TreeNode(rootVal)
    
    // Step 2: Find root in inorder array (LINEAR SEARCH)
    rootIndex = -1
    for i from 0 to inorder.length - 1:
        if inorder[i] == rootVal:
            rootIndex = i
            break
    
    // Step 3: Split inorder into left and right
    leftInorder  = inorder[0...rootIndex-1]
    rightInorder = inorder[rootIndex+1...end]
    
    // Step 4: Split preorder (skip root, use left subtree size)
    leftSize = leftInorder.length
    leftPreorder  = preorder[1...leftSize]
    rightPreorder = preorder[leftSize+1...end]
    
    // Step 5: Recursively build subtrees
    root.left  = buildTree(leftPreorder, leftInorder)
    root.right = buildTree(rightPreorder, rightInorder)
    
    return root
```

### Why is this "Brute Force"?

- We **search for root in inorder array** using a **linear search** (O(n) per node)
- We **create new subarrays** at each recursion level (extra space)

---

## Optimized Solution (Top-Down Approach)

### Key Optimization

Instead of:
1. ❌ Linear search for root in inorder → Use **HashMap** for O(1) lookup
2. ❌ Creating new subarrays → Use **index pointers** to track ranges

### Algorithm

```
// Preprocessing: Build a map of value → index in inorder
inorderMap = HashMap()
for i from 0 to inorder.length - 1:
    inorderMap[inorder[i]] = i

preIndex = 0  // global pointer for preorder

function build(preStart, preEnd, inStart, inEnd):
    if preStart > preEnd: return null
    
    // Step 1: Get root from preorder
    rootVal = preorder[preIndex]
    preIndex++  // move to next element
    root = new TreeNode(rootVal)
    
    // Step 2: Find root in inorder using HashMap (O(1))
    rootIndex = inorderMap[rootVal]
    
    // Step 3: Calculate left subtree size
    leftSize = rootIndex - inStart
    
    // Step 4: Recursively build left and right subtrees using index ranges
    root.left  = build(preStart, preStart + leftSize - 1, inStart, rootIndex - 1)
    root.right = build(preStart + leftSize, preEnd, rootIndex + 1, inEnd)
    
    return root

return build(0, n-1, 0, n-1)
```

---

## Code — Brute Force (JavaScript)

```javascript
var buildTree = function(preorder, inorder) {
    // Use a pointer to track current position in preorder (same as optimized)
    let preIndex = 0;
    
    // Helper function - same structure as optimized, but with inefficiencies
    const build = (inStart, inEnd) => {
        // Base case: invalid range → no tree
        if (inStart > inEnd) return null;
        
        // Step 1: Get root from current position in preorder
        const rootVal = preorder[preIndex];
        preIndex++;  // move pointer to next element
        const root = new TreeNode(rootVal);
        
        // Step 2: Find root in inorder - LINEAR SEARCH O(n) instead of HashMap O(1)
        let rootIndex = -1;
        for (let i = inStart; i <= inEnd; i++) {
            if (inorder[i] === rootVal) {
                rootIndex = i;
                break;
            }
        }
        
        // Step 3: Recursively build left subtree
        // Left subtree range in inorder: [inStart, rootIndex - 1]
        root.left = build(inStart, rootIndex - 1);
        
        // Step 4: Recursively build right subtree
        // Right subtree range in inorder: [rootIndex + 1, inEnd]
        root.right = build(rootIndex + 1, inEnd);
        
        return root;
    };
    
    // Start building from full range
    return build(0, inorder.length - 1);
};
```

### Line-by-Line Explanation (Brute Force)

| Line | What it does |
|------|-------------|
| `let preIndex = 0` | Global pointer tracking current position in preorder. We process preorder left-to-right (same as optimized) |
| `const build = (inStart, inEnd)` | Helper function. Uses index ranges [inStart, inEnd] in inorder (same structure as optimized) |
| `if (inStart > inEnd) return null` | Base case: invalid range means no nodes to process. Return null |
| `const rootVal = preorder[preIndex]` | Current element in preorder is the root of this subtree |
| `preIndex++` | Move pointer forward. Next recursive call will use next element in preorder |
| `const root = new TreeNode(rootVal)` | Create root node |
| `for (let i = inStart; i <= inEnd; i++)` | **LINEAR SEARCH O(n):** Find where root appears in inorder range. This is the bottleneck! |
| `if (inorder[i] === rootVal)` | Check if current element matches root value |
| `rootIndex = i; break` | Found it! Save index and exit loop |
| `root.left = build(inStart, rootIndex - 1)` | Build left subtree. Its inorder range is [inStart, rootIndex-1] (everything before root) |
| `root.right = build(rootIndex + 1, inEnd)` | Build right subtree. Its inorder range is [rootIndex+1, inEnd] (everything after root) |
| `return root` | Return constructed tree |
| `return build(0, inorder.length - 1)` | Start recursion with full inorder range [0, n-1] |

---

## Side-by-Side Comparison: Brute Force vs Optimized

**The ONLY difference is how we find the root in the inorder array:**

| Aspect | Brute Force | Optimized |
|--------|-------------|-----------|
| **Structure** | ✅ Same - uses `build(inStart, inEnd)` | ✅ Same - uses `build(inStart, inEnd)` |
| **preIndex pointer** | ✅ Same - tracks position in preorder | ✅ Same - tracks position in preorder |
| **Index ranges** | ✅ Same - uses [inStart, inEnd] | ✅ Same - uses [inStart, inEnd] |
| **Finding root in inorder** | ❌ Linear search O(n) | ✅ HashMap lookup O(1) |
| **Extra preprocessing** | ❌ None | ✅ Build HashMap O(n) |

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

## Code — Optimized Solution (JavaScript)

```javascript
var buildTree = function(preorder, inorder) {
    // Optimization 1: Build HashMap for O(1) lookup of inorder indices
    const inorderMap = new Map();
    for (let i = 0; i < inorder.length; i++) {
        inorderMap.set(inorder[i], i);  // value → index mapping
    }
    
    // Optimization 2: Use a pointer instead of slicing preorder array
    let preIndex = 0;  // tracks current position in preorder array
    
    // Helper function using index ranges instead of creating subarrays
    const build = (inStart, inEnd) => {
        // Base case: invalid range → no tree
        if (inStart > inEnd) return null;
        
        // Step 1: Get root from current position in preorder
        const rootVal = preorder[preIndex];
        preIndex++;  // move pointer to next element for next recursive call
        const root = new TreeNode(rootVal);
        
        // Step 2: Find root in inorder using HashMap - O(1) instead of O(n)!
        const rootIndex = inorderMap.get(rootVal);
        
        // Step 3: Recursively build left subtree
        // Left subtree range in inorder: [inStart, rootIndex - 1]
        root.left = build(inStart, rootIndex - 1);
        
        // Step 4: Recursively build right subtree
        // Right subtree range in inorder: [rootIndex + 1, inEnd]
        root.right = build(rootIndex + 1, inEnd);
        
        return root;
    };
    
    // Start building from full range
    return build(0, inorder.length - 1);
};
```

### Line-by-Line Explanation (Optimized)

| Line | What it does |
|------|-------------|
| `const inorderMap = new Map()` | Create a HashMap to store value → index mapping for inorder array |
| `for (let i = 0; i < inorder.length; i++)` | Iterate through inorder array once |
| `inorderMap.set(inorder[i], i)` | Store mapping: `inorder[i]` (value) → `i` (index). This allows O(1) lookup later! |
| `let preIndex = 0` | Global pointer tracking current position in preorder. We process preorder left-to-right |
| `const build = (inStart, inEnd)` | Helper function. Instead of slicing arrays, we use index ranges [inStart, inEnd] in inorder |
| `if (inStart > inEnd) return null` | Base case: invalid range means no nodes to process. Return null |
| `const rootVal = preorder[preIndex]` | Current element in preorder is the root of this subtree |
| `preIndex++` | **IMPORTANT:** Move pointer forward. Next recursive call will use next element in preorder |
| `const root = new TreeNode(rootVal)` | Create root node |
| `const rootIndex = inorderMap.get(rootVal)` | **O(1) LOOKUP:** Find root's position in inorder using HashMap (vs O(n) linear search) |
| `root.left = build(inStart, rootIndex - 1)` | Build left subtree. Its inorder range is [inStart, rootIndex-1] (everything before root) |
| `root.right = build(rootIndex + 1, inEnd)` | Build right subtree. Its inorder range is [rootIndex+1, inEnd] (everything after root) |
| `return root` | Return constructed tree |
| `return build(0, inorder.length - 1)` | Start recursion with full inorder range [0, n-1] |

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
preorder = [1, 2, 3, 4, 5]
inorder  = [5, 4, 3, 2, 1]

Tree structure:
    1
     \
      2
       \
        3
         \
          4
           \
            5
```

At each node, we search for it in the current inorder range:

| Node | Searching in range | Range size | Comparisons (worst case) |
|------|-------------------|------------|--------------------------|
| 1 | `inorder[0...4]` = `[5,4,3,2,1]` | 5 | 5 (found at end) |
| 2 | `inorder[0...3]` = `[5,4,3,2]` | 4 | 4 (found at end) |
| 3 | `inorder[0...2]` = `[5,4,3]` | 3 | 3 (found at end) |
| 4 | `inorder[0...1]` = `[5,4]` | 2 | 2 (found at end) |
| 5 | `inorder[0...0]` = `[5]` | 1 | 1 (found immediately) |

**Total comparisons:** 5 + 4 + 3 + 2 + 1 = **15 comparisons**

This follows the arithmetic series formula:
```
Total = n + (n-1) + (n-2) + ... + 1
      = n(n+1)/2
      = (n² + n)/2
      = O(n²)  [dropping constants and lower-order terms]
```

**Why not O(n)?**

Common confusion: "We visit each node once, so shouldn't it be O(n)?"

**Answer:** 
- Yes, we visit n nodes ✓
- BUT at each node, we perform O(n) work (linear search in worst case)
- It's like having a nested loop: outer loop runs n times, inner loop runs up to n times
- **Total:** O(n) × O(n) = **O(n²)**

---

**Space Complexity: O(n)**

- **Recursion stack:** O(h) where h = height of tree
  - **Best case (balanced tree):** h = log n → O(log n)
  - **Worst case (skewed tree):** h = n → O(n)
- **No extra data structures:** We only use a few variables (`preIndex`, `rootIndex`, `rootVal`, `root`)
- **No array slicing:** We use index pointers `[inStart, inEnd]` instead of creating new arrays
- **Total:** O(h) = **O(n)** in worst case

**Why does tree height affect recursion stack depth?**

The recursion stack depth equals the **maximum depth of nested function calls**, which equals the **height of the tree**.

**Balanced Tree (height = log n):**
```
        1
       / \
      2   3
     / \ / \
    4  5 6  7

Height = 3 levels
For n=7 nodes: log₂(7) ≈ 3
```
- The deepest path from root to leaf has **3 nodes** (e.g., 1→2→4)
- Maximum recursion depth = **3 calls** on the stack
- Space: **O(log n)**

**Skewed Tree (height = n):**
```
    1
     \
      2
       \
        3
         \
          4
           \
            5

Height = 5 levels
For n=5 nodes: height = 5
```
- The path from root to leaf has **all 5 nodes** (1→2→3→4→5)
- Maximum recursion depth = **5 calls** on the stack (one for each node)
- Space: **O(n)**

**Key Insight:** 
- **Balanced tree:** Each level doubles the nodes → height grows logarithmically → O(log n) stack depth
- **Skewed tree:** Each level adds only 1 node → height equals number of nodes → O(n) stack depth

**Key Point:** Our brute force has the **same space complexity** as the optimized solution! Both use O(n) space. The difference is purely in **time complexity** (O(n²) vs O(n)).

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

**Detailed explanation:**
- We process each of the n nodes exactly once
- For each node, we do constant time work (HashMap lookup, node creation)
- No nested loops, no linear searches
- Linear time!

**Space Complexity: O(n)**

- **HashMap:** Stores n entries (value → index) → O(n)
- **Recursion stack:** O(h) where h = height
  - Best case (balanced tree): h = log n → O(log n)
  - Worst case (skewed tree): h = n → O(n)
- **No subarrays created!** We use index pointers instead
- **Total: O(n) HashMap + O(n) recursion = O(n)**

**Why recursion stack is O(h)?**

Same as brute force - the stack depth equals the height of the tree:
- **Balanced tree:** Height = log n → deepest path has log n nodes → O(log n) stack frames
- **Skewed tree:** Height = n → deepest path has n nodes → O(n) stack frames

See the detailed explanation in the Brute Force section above for visual examples.

---

## Dry Run — Brute Force

### Example 1: `preorder = [3,9,20,15,7]`, `inorder = [9,3,15,20,7]`

Expected output:
```
        3
       / \
      9  20
        /  \
       15   7
```

---

#### **Call 1: `buildTree([3,9,20,15,7], [9,3,15,20,7])`**

| Step | Action | Values |
|------|--------|--------|
| Base case | `preorder.length === 0`? | No (length = 5) → continue |
| Get root | `rootVal = preorder[0]` | `rootVal = 3` |
| Create node | `root = new TreeNode(3)` | `root = TreeNode(3)` |
| **Find root in inorder** | Linear search for `3` in `[9,3,15,20,7]` | |
| - i=0 | `inorder[0] === 3`? | `9 === 3`? No |
| - i=1 | `inorder[1] === 3`? | `3 === 3`? **YES!** |
| - Found | `rootIndex = 1`, break | `rootIndex = 1` |
| Split inorder | `leftInorder = inorder.slice(0, 1)` | `leftInorder = [9]` |
| | `rightInorder = inorder.slice(2)` | `rightInorder = [15,20,7]` |
| Calculate size | `leftSize = leftInorder.length` | `leftSize = 1` |
| Split preorder | `leftPreorder = preorder.slice(1, 2)` | `leftPreorder = [9]` |
| | `rightPreorder = preorder.slice(2)` | `rightPreorder = [20,15,7]` |
| Recurse left | `root.left = buildTree([9], [9])` | → **Call 2** |

---

#### **Call 2: `buildTree([9], [9])` — Building left child of 3**

| Step | Action | Values |
|------|--------|--------|
| Base case | `preorder.length === 0`? | No (length = 1) → continue |
| Get root | `rootVal = preorder[0]` | `rootVal = 9` |
| Create node | `root = new TreeNode(9)` | `root = TreeNode(9)` |
| **Find root in inorder** | Linear search for `9` in `[9]` | |
| - i=0 | `inorder[0] === 9`? | `9 === 9`? **YES!** |
| - Found | `rootIndex = 0`, break | `rootIndex = 0` |
| Split inorder | `leftInorder = inorder.slice(0, 0)` | `leftInorder = []` (empty) |
| | `rightInorder = inorder.slice(1)` | `rightInorder = []` (empty) |
| Calculate size | `leftSize = 0` | `leftSize = 0` |
| Split preorder | `leftPreorder = preorder.slice(1, 1)` | `leftPreorder = []` |
| | `rightPreorder = preorder.slice(1)` | `rightPreorder = []` |
| Recurse left | `root.left = buildTree([], [])` | → **Call 3** |

---

#### **Call 3: `buildTree([], [])` — Left child of 9**

| Step | Action | Values |
|------|--------|--------|
| Base case | `preorder.length === 0`? | **YES!** |
| Return | `return null` | `null` |

**Returns to Call 2:** `root.left = null`

---

#### **Back to Call 2: Continue building node 9**

| Step | Action | Values |
|------|--------|--------|
| Recurse right | `root.right = buildTree([], [])` | → **Call 4** |

---

#### **Call 4: `buildTree([], [])` — Right child of 9**

| Step | Action | Values |
|------|--------|--------|
| Base case | `preorder.length === 0`? | **YES!** |
| Return | `return null` | `null` |

**Returns to Call 2:** `root.right = null`

---

#### **Call 2 Complete: Return node 9**

```
TreeNode(9)
├── left: null
└── right: null
```

**Returns to Call 1:** `root.left = TreeNode(9)`

---

#### **Back to Call 1: Continue building root 3**

| Step | Action | Values |
|------|--------|--------|
| Recurse right | `root.right = buildTree([20,15,7], [15,20,7])` | → **Call 5** |

---

#### **Call 5: `buildTree([20,15,7], [15,20,7])` — Building right child of 3**

| Step | Action | Values |
|------|--------|--------|
| Base case | `preorder.length === 0`? | No (length = 3) → continue |
| Get root | `rootVal = preorder[0]` | `rootVal = 20` |
| Create node | `root = new TreeNode(20)` | `root = TreeNode(20)` |
| **Find root in inorder** | Linear search for `20` in `[15,20,7]` | |
| - i=0 | `inorder[0] === 20`? | `15 === 20`? No |
| - i=1 | `inorder[1] === 20`? | `20 === 20`? **YES!** |
| - Found | `rootIndex = 1`, break | `rootIndex = 1` |
| Split inorder | `leftInorder = inorder.slice(0, 1)` | `leftInorder = [15]` |
| | `rightInorder = inorder.slice(2)` | `rightInorder = [7]` |
| Calculate size | `leftSize = 1` | `leftSize = 1` |
| Split preorder | `leftPreorder = preorder.slice(1, 2)` | `leftPreorder = [15]` |
| | `rightPreorder = preorder.slice(2)` | `rightPreorder = [7]` |
| Recurse left | `root.left = buildTree([15], [15])` | → **Call 6** |

---

#### **Call 6: `buildTree([15], [15])` — Left child of 20**

| Step | Action | Values |
|------|--------|--------|
| Base case | `preorder.length === 0`? | No (length = 1) → continue |
| Get root | `rootVal = preorder[0]` | `rootVal = 15` |
| Create node | `root = new TreeNode(15)` | `root = TreeNode(15)` |
| **Find root in inorder** | Linear search for `15` in `[15]` | |
| - i=0 | `inorder[0] === 15`? | `15 === 15`? **YES!** |
| - Found | `rootIndex = 0` | `rootIndex = 0` |
| Split inorder | `leftInorder = []`, `rightInorder = []` | Both empty |
| Split preorder | `leftPreorder = []`, `rightPreorder = []` | Both empty |
| Recurse left | `root.left = buildTree([], [])` | Returns `null` |
| Recurse right | `root.right = buildTree([], [])` | Returns `null` |
| Return | `return TreeNode(15)` | Node with no children |

**Returns to Call 5:** `root.left = TreeNode(15)`

---

#### **Back to Call 5: Continue building node 20**

| Step | Action | Values |
|------|--------|--------|
| Recurse right | `root.right = buildTree([7], [7])` | → **Call 7** |

---

#### **Call 7: `buildTree([7], [7])` — Right child of 20**

| Step | Action | Values |
|------|--------|--------|
| Base case | `preorder.length === 0`? | No (length = 1) → continue |
| Get root | `rootVal = preorder[0]` | `rootVal = 7` |
| Create node | `root = new TreeNode(7)` | `root = TreeNode(7)` |
| **Find root in inorder** | Linear search for `7` in `[7]` | |
| - i=0 | `inorder[0] === 7`? | `7 === 7`? **YES!** |
| - Found | `rootIndex = 0` | `rootIndex = 0` |
| Split inorder | `leftInorder = []`, `rightInorder = []` | Both empty |
| Split preorder | `leftPreorder = []`, `rightPreorder = []` | Both empty |
| Recurse left | `root.left = buildTree([], [])` | Returns `null` |
| Recurse right | `root.right = buildTree([], [])` | Returns `null` |
| Return | `return TreeNode(7)` | Node with no children |

**Returns to Call 5:** `root.right = TreeNode(7)`

---

#### **Call 5 Complete: Return node 20**

```
TreeNode(20)
├── left: TreeNode(15)
└── right: TreeNode(7)
```

**Returns to Call 1:** `root.right = TreeNode(20)` with its children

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

✅ **Matches expected output!**

---

## Dry Run — Optimized Solution

### Example 1: `preorder = [3,9,20,15,7]`, `inorder = [9,3,15,20,7]`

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

Initialize: `preIndex = 0`

---

#### **Call 1: `build(inStart=0, inEnd=4)` — Full tree**

| Step | Action | Values |
|------|--------|--------|
| Base case | `inStart > inEnd`? | `0 > 4`? No → continue |
| Get root | `rootVal = preorder[preIndex]` | `preorder[0] = 3` |
| Increment | `preIndex++` | `preIndex = 1` |
| Create node | `root = new TreeNode(3)` | `root = TreeNode(3)` |
| **Find in map** | `rootIndex = inorderMap.get(3)` | `rootIndex = 1` (O(1)!) |
| Recurse left | `root.left = build(0, 0)` | inorder range: [0, 0] → **Call 2** |

---

#### **Call 2: `build(inStart=0, inEnd=0)` — Left subtree of 3**

| Step | Action | Values |
|------|--------|--------|
| Base case | `inStart > inEnd`? | `0 > 0`? No → continue |
| Get root | `rootVal = preorder[preIndex]` | `preorder[1] = 9` |
| Increment | `preIndex++` | `preIndex = 2` |
| Create node | `root = new TreeNode(9)` | `root = TreeNode(9)` |
| **Find in map** | `rootIndex = inorderMap.get(9)` | `rootIndex = 0` |
| Recurse left | `root.left = build(0, -1)` | inorder range: [0, -1] → **Call 3** |

---

#### **Call 3: `build(inStart=0, inEnd=-1)` — Left child of 9**

| Step | Action | Values |
|------|--------|--------|
| Base case | `inStart > inEnd`? | `0 > -1`? **YES!** |
| Return | `return null` | `null` |

**Returns to Call 2:** `root.left = null`

---

#### **Back to Call 2: Continue building node 9**

| Step | Action | Values |
|------|--------|--------|
| Recurse right | `root.right = build(1, 0)` | inorder range: [1, 0] → **Call 4** |

---

#### **Call 4: `build(inStart=1, inEnd=0)` — Right child of 9**

| Step | Action | Values |
|------|--------|--------|
| Base case | `inStart > inEnd`? | `1 > 0`? **YES!** |
| Return | `return null` | `null` |

**Returns to Call 2:** `root.right = null`

---

#### **Call 2 Complete: Return node 9**

```
TreeNode(9)
├── left: null
└── right: null
```

**Returns to Call 1:** `root.left = TreeNode(9)`

**Current preIndex:** `2`

---

#### **Back to Call 1: Continue building root 3**

| Step | Action | Values |
|------|--------|--------|
| Recurse right | `root.right = build(2, 4)` | inorder range: [2, 4] → **Call 5** |

---

#### **Call 5: `build(inStart=2, inEnd=4)` — Right subtree of 3**

| Step | Action | Values |
|------|--------|--------|
| Base case | `inStart > inEnd`? | `2 > 4`? No → continue |
| Get root | `rootVal = preorder[preIndex]` | `preorder[2] = 20` |
| Increment | `preIndex++` | `preIndex = 3` |
| Create node | `root = new TreeNode(20)` | `root = TreeNode(20)` |
| **Find in map** | `rootIndex = inorderMap.get(20)` | `rootIndex = 3` |
| Recurse left | `root.left = build(2, 2)` | inorder range: [2, 2] → **Call 6** |

---

#### **Call 6: `build(inStart=2, inEnd=2)` — Left child of 20**

| Step | Action | Values |
|------|--------|--------|
| Base case | `inStart > inEnd`? | `2 > 2`? No → continue |
| Get root | `rootVal = preorder[preIndex]` | `preorder[3] = 15` |
| Increment | `preIndex++` | `preIndex = 4` |
| Create node | `root = new TreeNode(15)` | `root = TreeNode(15)` |
| **Find in map** | `rootIndex = inorderMap.get(15)` | `rootIndex = 2` |
| Recurse left | `root.left = build(2, 1)` | `2 > 1`? YES → returns `null` |
| Recurse right | `root.right = build(3, 2)` | `3 > 2`? YES → returns `null` |
| Return | `return TreeNode(15)` | Node with no children |

**Returns to Call 5:** `root.left = TreeNode(15)`

**Current preIndex:** `4`

---

#### **Back to Call 5: Continue building node 20**

| Step | Action | Values |
|------|--------|--------|
| Recurse right | `root.right = build(4, 4)` | inorder range: [4, 4] → **Call 7** |

---

#### **Call 7: `build(inStart=4, inEnd=4)` — Right child of 20**

| Step | Action | Values |
|------|--------|--------|
| Base case | `inStart > inEnd`? | `4 > 4`? No → continue |
| Get root | `rootVal = preorder[preIndex]` | `preorder[4] = 7` |
| Increment | `preIndex++` | `preIndex = 5` (done!) |
| Create node | `root = new TreeNode(7)` | `root = TreeNode(7)` |
| **Find in map** | `rootIndex = inorderMap.get(7)` | `rootIndex = 4` |
| Recurse left | `root.left = build(4, 3)` | `4 > 3`? YES → returns `null` |
| Recurse right | `root.right = build(5, 4)` | `5 > 4`? YES → returns `null` |
| Return | `return TreeNode(7)` | Node with no children |

**Returns to Call 5:** `root.right = TreeNode(7)`

---

#### **Call 5 Complete: Return node 20**

```
TreeNode(20)
├── left: TreeNode(15)
└── right: TreeNode(7)
```

**Returns to Call 1:** `root.right = TreeNode(20)` with its children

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

✅ **Matches expected output!**

---

## Key Differences: Brute Force vs Optimized

| Aspect | Brute Force | Optimized |
|--------|-------------|-----------|
| **Code structure** | ✅ Identical - same recursive pattern | ✅ Identical - same recursive pattern |
| **Index ranges** | ✅ Same - uses [inStart, inEnd] | ✅ Same - uses [inStart, inEnd] |
| **Finding root in inorder** | ❌ Linear search O(n) per node | ✅ HashMap lookup O(1) per node |
| **Preprocessing** | ❌ None | ✅ Build HashMap once - O(n) |
| **Time complexity** | ❌ O(n²) - due to linear search | ✅ O(n) - HashMap makes it linear |
| **Space complexity** | ✅ O(n) - recursion stack only | ✅ O(n) - HashMap + recursion stack |
| **Code lines** | Fewer (no HashMap setup) | Few more (HashMap setup) |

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

## Summary

### What We Learned

1. **Preorder's first element** is always the root
2. **Inorder splits** the tree into left and right subtrees
3. **Both approaches** use the exact same recursive structure with index ranges
4. **The ONLY difference:** Brute force uses linear search O(n), optimized uses HashMap O(1)
5. This single optimization changes time complexity from O(n²) to O(n)

### When to Use Which?

- **Brute Force:** Good for learning, interviews (if asked to start simple)
- **Optimized:** Production code, when performance matters

### Interview Tips

1. Always explain the **intuition** using an example first
2. Start with brute force, then optimize
3. Mention the **key insight**: preorder gives root, inorder splits tree
4. Draw the tree while explaining!

---
