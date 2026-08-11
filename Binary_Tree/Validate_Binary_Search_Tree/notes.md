### [Validate Binary Search Tree: LeetCode 98](https://leetcode.com/problems/validate-binary-search-tree/description/)

---

## Understanding the Problem

Given the `root` of a binary tree, determine if it is a **valid Binary Search Tree (BST)**.

A valid BST is defined as:

- The **left subtree** of a node contains only nodes with values **strictly less than** the node's value.
- The **right subtree** of a node contains only nodes with values **strictly greater than** the node's value.
- **Both** the left and right subtrees must also be valid BSTs.

**Key word: "strictly"** — duplicate values are NOT allowed in a valid BST.

```
Valid BST:          NOT a valid BST:
    2                   5
   / \                 / \
  1   3               1   4
                         / \
                        3   6
```

The second tree is NOT valid because node `4` is in the **right subtree** of `5`, but `4 < 5` — wait, actually `4` is a right child of `5`? No — `4` is a right child's subtree. Let's look at the actual examples below.

### Key Constraints:
- Number of nodes `n`: `1 <= n <= 10^4`
- Node values: `-2^31 <= Node.val <= 2^31 - 1` (full 32-bit integer range!)

---

## LeetCode Examples Explained

### Example 1: `root = [2,1,3]` → Output: `true`

```
    2
   / \
  1   3
```

- Left child `1 < 2` ✅
- Right child `3 > 2` ✅
- Both leaves are valid BSTs by themselves ✅
- This is a **valid BST** ✅

---

### Example 2: `root = [5,1,4,null,null,3,6]` → Output: `false`

```
        5
       / \
      1   4
         / \
        3   6
```

- At first glance, `1 < 5` and `4`... wait, `4 < 5` but `4` is in the **right subtree** of `5`.
- Right subtree nodes must ALL be **greater than** 5, but node `3` is in the right subtree and `3 < 5`.
- Even more directly: node `4` is the right child of `5`, but `4 < 5` — that alone violates the BST property!
- This is **NOT** a valid BST ❌

---

## Building Intuition Using an Example

Let's think about a **tricky case** that many people get wrong:

```
        5
       / \
      1   6
         / \
        4   7
```

**Naive approach (WRONG):** Just check if each node's left child is smaller and right child is larger.

- Node 5: left=1 (1<5 ✅), right=6 (6>5 ✅)
- Node 6: left=4 (4<6 ✅), right=7 (7>6 ✅)
- Node 1: no children ✅

Naive check says: "Valid BST!" — but that's **WRONG** ❌

**Why?** Node `4` is in the **right subtree of 5**, but `4 < 5`. ALL nodes in the right subtree of 5 must be `> 5`. The BST property is about RANGES, not just parent-child relationships.

**The real insight:** Every node must fall within a valid **range (min, max)**:

```
        5                  range: (-∞, +∞)
       / \
      1   6                1's range: (-∞, 5)    6's range: (5, +∞)
         / \
        4   7              4's range: (5, 6)  ← 4 NOT in (5, 6)! INVALID!
                           7's range: (6, +∞)
```

Node `4` must be in the range `(5, 6)` — meaning it must be `> 5` AND `< 6`. But `4 < 5`, so it fails!

**Brute force approach:** Perform an inorder traversal and check if the result is strictly sorted. If yes → valid BST. If no → not valid.

**Optimized approach:** Pass down `min` and `max` bounds as we recurse. Each node must fall within its valid range.

---

## How did we arrive at the Brute Force approach?

### Step 1: What do we know about BSTs?

An inorder traversal (Left → Root → Right) of a valid BST produces values in **strictly ascending order**. This is a fundamental BST property.

### Step 2: Simplest plan

Perform an inorder traversal → collect all values into an array → check if the array is strictly increasing.

```
Valid BST [2,1,3]:
  Inorder: [1, 2, 3]
  1 < 2 < 3 → strictly increasing → valid ✅

Invalid BST [5,1,4,null,null,3,6]:
  Inorder: [1, 5, 3, 4, 6]
  1 < 5 but 5 > 3 → NOT strictly increasing → invalid ❌
```

### Why is this "brute force"?

- We traverse the entire tree AND store all values in an array → O(n) extra space.
- Then we do a second pass through the array to check if it's sorted → extra O(n) time.
- The optimized approach validates in a single pass with O(h) space (just the recursion stack).

---

## Brute Force Approach (Inorder Traversal — Check if Sorted)

### Algorithm (Brute Force — Recursive Inorder)

```
function isValidBST(root):
    result = []

    function inorder(node):
        if node is null → return
        inorder(node.left)          ← go left first (smaller values)
        result.push(node.val)       ← visit current node
        inorder(node.right)         ← go right (larger values)

    inorder(root)

    // Check if result is strictly increasing
    for i from 1 to result.length - 1:
        if result[i] <= result[i-1] → return false

    return true
```

### Code — Brute Force (JavaScript, Recursive)

```javascript
var isValidBST = function(root) {
    let result = [];

    function inorder(node) {
        if (node === null) return;
        inorder(node.left);
        result.push(node.val);
        inorder(node.right);
    }

    inorder(root);

    for (let i = 1; i < result.length; i++) {
        if (result[i] <= result[i - 1]) return false;
    }

    return true;
};
```

### Line-by-Line Code Explanation (Brute Force Recursive)

| Line | What it does |
|------|-------------|
| `let result = []` | Array to collect all node values in inorder (sorted order for valid BSTs) |
| `function inorder(node)` | Inner recursive function performing inorder traversal |
| `if (node === null) return` | Base case: reached a null node (leaf's child) — stop recursing |
| `inorder(node.left)` | Recurse left FIRST — left subtree values should be smaller |
| `result.push(node.val)` | Visit the current node — add value to our result array |
| `inorder(node.right)` | Recurse right LAST — right subtree values should be larger |
| `inorder(root)` | Kick off the traversal from the root |
| `for (let i = 1; ...)` | Loop through result array starting from index 1 |
| `if (result[i] <= result[i - 1])` | If current value is ≤ previous value, it's NOT strictly increasing |
| `return false` | Not sorted → not a valid BST |
| `return true` | All values are strictly increasing → valid BST |

---

### Code — Brute Force (JavaScript, Iterative with Stack)

```javascript
var isValidBST = function(root) {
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

    for (let i = 1; i < result.length; i++) {
        if (result[i] <= result[i - 1]) return false;
    }

    return true;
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
| `node = stack.pop()` | No more left children — pop the last remembered node (next inorder node) |
| `result.push(node.val)` | Visit this node — add value to result |
| `node = node.right` | Move to right subtree (explored in next outer iteration) |
| `for (let i = 1; ...)` | Check if result array is strictly increasing |
| `if (result[i] <= result[i - 1]) return false` | Found a violation — not a valid BST |
| `return true` | All values strictly increasing — valid BST |

---

## Dry Run (Brute Force — Recursive): Example 1 — `root = [2,1,3]` → Output: `true`

```
    2
   / \
  1   3
```

`result = []`

---

### CALL: `inorder(2)`

- node=2, not null
- Call `inorder(node.left=1)`

### CALL: `inorder(1)`

- node=1, not null
- Call `inorder(node.left=null)` → returns immediately (no left child)
- `result.push(1)` → `result = [1]`
- Call `inorder(node.right=null)` → returns immediately (no right child)

### Back to `inorder(2)`

- Left subtree done. `result.push(2)` → `result = [1, 2]`
- Call `inorder(node.right=3)`

### CALL: `inorder(3)`

- node=3, not null
- Call `inorder(node.left=null)` → returns immediately
- `result.push(3)` → `result = [1, 2, 3]`
- Call `inorder(node.right=null)` → returns immediately

---

`result = [1, 2, 3]`

**Check if strictly increasing:**

| i | result[i] | result[i-1] | result[i] > result[i-1]? |
|---|-----------|-------------|--------------------------|
| 1 | 2 | 1 | 2 > 1 ✅ |
| 2 | 3 | 2 | 3 > 2 ✅ |

All checks pass → `return true` ✅

---

### Summary Table — Example 1 (Brute Force)

| Step | Call | Action | result after |
|------|------|--------|--------------|
| 1 | `inorder(2)` | go left to 1 | `[]` |
| 2 | `inorder(1)` | no left; push 1; no right | `[1]` |
| 3 | back to `inorder(2)` | push 2; go right to 3 | `[1, 2]` |
| 4 | `inorder(3)` | no left; push 3; no right | `[1, 2, 3]` |

`[1, 2, 3]` is strictly increasing → `true` ✅

---

## Dry Run (Brute Force — Recursive): Example 2 — `root = [5,1,4,null,null,3,6]` → Output: `false`

```
        5
       / \
      1   4
         / \
        3   6
```

`result = []`

---

### CALL: `inorder(5)`

- node=5, not null
- Call `inorder(node.left=1)`

### CALL: `inorder(1)`

- node=1, not null
- Call `inorder(node.left=null)` → returns immediately
- `result.push(1)` → `result = [1]`
- Call `inorder(node.right=null)` → returns immediately

### Back to `inorder(5)`

- Left subtree done. `result.push(5)` → `result = [1, 5]`
- Call `inorder(node.right=4)`

### CALL: `inorder(4)`

- node=4, not null
- Call `inorder(node.left=3)`

### CALL: `inorder(3)`

- node=3, not null
- Call `inorder(node.left=null)` → returns immediately
- `result.push(3)` → `result = [1, 5, 3]`
- Call `inorder(node.right=null)` → returns immediately

### Back to `inorder(4)`

- Left subtree done. `result.push(4)` → `result = [1, 5, 3, 4]`
- Call `inorder(node.right=6)`

### CALL: `inorder(6)`

- node=6, not null
- Call `inorder(node.left=null)` → returns immediately
- `result.push(6)` → `result = [1, 5, 3, 4, 6]`
- Call `inorder(node.right=null)` → returns immediately

---

`result = [1, 5, 3, 4, 6]`

**Check if strictly increasing:**

| i | result[i] | result[i-1] | result[i] > result[i-1]? |
|---|-----------|-------------|--------------------------|
| 1 | 5 | 1 | 5 > 1 ✅ |
| 2 | 3 | 5 | 3 > 5 ❌ **FAIL!** |

`3 <= 5` → `return false` ❌

The inorder traversal gives `[1, 5, 3, 4, 6]` which is NOT sorted, confirming this is NOT a valid BST.

---

## Time and Space Complexity (Brute Force)

### Time Complexity: O(n)

**Why O(n)?**
- We perform a full inorder traversal → every node is visited exactly once → **O(n)**
- Then we loop through the result array once to check sorting → **O(n)**
- Total: O(n) + O(n) = **O(n)**

### Space Complexity: O(n)

**Why O(n)?**
- The `result` array stores all n node values → **O(n)**
- The recursive call stack can go as deep as the tree height h → **O(h)** additional space
- Overall: **O(n)** (dominated by the result array)

---

---

## Optimized Approach: Range-Based Validation (Min/Max Bounds)

### Why can the Brute Force be improved?

The brute force has two issues:
1. **Extra space:** We store ALL values in an array — O(n) space
2. **Two passes:** First traverse, then check if sorted

The optimized approach validates in a **single recursive pass** using **no extra data structure** — just passing down valid range bounds.

### Building Intuition — Step by Step

#### Step 1: What makes a BST valid?

Every node must fall within a valid **range**. This range is determined by its ancestors.

#### Step 2: How do ranges work?

```
        5                  range: (-∞, +∞)      any value is ok for root
       / \
      1   6                1's range: (-∞, 5)    must be < 5
                           6's range: (5, +∞)    must be > 5
```

When we go **left** from a node, the node's value becomes the new **upper bound**.
When we go **right** from a node, the node's value becomes the new **lower bound**.

#### Step 3: Trace through Example 2

```
        5                  range: (-∞, +∞)     5 is in (-∞, +∞)? YES ✅
       / \
      1   4                1's range: (-∞, 5)   1 is in (-∞, 5)? YES ✅
                           4's range: (5, +∞)   4 is in (5, +∞)? NO ❌ (4 < 5!)
```

We catch the violation immediately at node `4` — it's in the right subtree of `5`, so it must be `> 5`, but `4 < 5`. **Invalid!**

#### Step 4: Why is this better?

- **No extra array** — we just pass down two numbers (min, max)
- **Can short-circuit** — we return `false` immediately on first violation
- **Single pass** — validate while traversing

---

### Algorithm (Optimized — Recursive Range Validation)

```
function isValidBST(root):
    return validate(root, -Infinity, +Infinity)

function validate(node, min, max):
    if node is null → return true            ← empty tree is valid
    if node.val <= min → return false        ← violates lower bound
    if node.val >= max → return false        ← violates upper bound

    // Left subtree: all values must be < node.val
    // Right subtree: all values must be > node.val
    return validate(node.left, min, node.val) AND
           validate(node.right, node.val, max)
```

### Code — Optimized (JavaScript, Recursive)

```javascript
var isValidBST = function(root) {
    function validate(node, min, max) {
        if (node === null) return true;
        if (node.val <= min || node.val >= max) return false;

        return validate(node.left, min, node.val) &&
               validate(node.right, node.val, max);
    }

    return validate(root, -Infinity, Infinity);
};
```

### Line-by-Line Code Explanation (Optimized Recursive)

| Line | What it does |
|------|-------------|
| `function validate(node, min, max)` | Helper function: checks if `node` is valid within the range `(min, max)` |
| `if (node === null) return true` | Base case: an empty tree is always a valid BST |
| `if (node.val <= min \|\| node.val >= max)` | If node's value violates its range bounds (must be strictly within) |
| `return false` | Range violation → not a valid BST |
| `validate(node.left, min, node.val)` | Go left: the left child's max becomes the current node's value (must be < current) |
| `validate(node.right, node.val, max)` | Go right: the right child's min becomes the current node's value (must be > current) |
| `&&` | Both subtrees must be valid for the whole tree to be valid |
| `return validate(root, -Infinity, Infinity)` | Start with the widest possible range — root can be any value |

> [!NOTE]
> We use `-Infinity` and `Infinity` as initial bounds because the problem states node values can be any 32-bit integer (`-2^31` to `2^31 - 1`). Using `-Infinity/Infinity` safely covers all possible values.

### But why (-∞, +∞) for the root? Shouldn't the root be between its children?

This is a very common confusion. Let's break it down.

**The range is NOT "what value the node should have" — it's "what values are ALLOWED at this position."**

**Who decides the range?** → The node's **ancestors** (parents, grandparents), NOT its children.

The root has **no ancestors** — nobody above it is restricting what value it can be. So the root can be **any value at all** → that's why the range is `(-∞, +∞)`.

**Why can't we use `node.left` to `node.right` as the range?**

When we **first arrive** at the root, we haven't looked at its children yet. We're asking: "Is this node allowed to exist here?" The root is at the very top — no ancestor told it "you must be between X and Y." So any value is fine.

**The ranges TIGHTEN as we go down — ancestors create restrictions for descendants:**

```
        10               range: (-∞, +∞)  ← no ancestors, anything goes
       /  \
      5    15             5's range: (-∞, 10)  ← must be < parent 10
                          15's range: (10, +∞) ← must be > parent 10
     / \
    3   7                 3's range: (-∞, 5)   ← must be < 5 AND < 10
                          7's range: (5, 10)   ← must be > 5 AND < 10
```

Notice how **7's range is (5, 10)** — the `5` comes from its parent, and the `10` comes from its grandparent. Each level narrows the allowed range further.

**Think of it like a funnel:**

```
Root:     (------------ any value ------------)    (-∞, +∞)
Level 1:  (--- less than root ---)(--- more than root ---)
Level 2:  (-- even narrower --)(-- even narrower --)
```

> [!IMPORTANT]
> The algorithm works **top-down** — we pass constraints from parent to child. Thinking "root should be between its children" is **bottom-up** thinking (you'd need to visit children first to know their values). In recursion, we visit the **parent first**, then go to children, so we pass constraints **downward**.

### But why return `true` for a null node?

A null node means "there's nothing here," and **nothing can't violate any rules**.

**Concrete example:**

```
    5
   /
  3
```

Node `3` has no children. When we recurse:

```
validate(3, -∞, 5)        ← 3 is valid ✅
  validate(null, -∞, 3)   ← left child is null... what should we return?
  validate(null, 3, 5)    ← right child is null... what should we return?
```

If we returned `false` for null, then **every leaf node would be invalid** — because every leaf's children are null, and `false && false = false` would propagate up. The entire tree would always be invalid!

**The logic:** The question at each node is "Does this subtree violate the BST property?" A null subtree is an **empty tree** — zero nodes means **zero chances to violate** the property. So an empty tree is **vacuously valid**. It's like asking: "Are all students in this empty classroom passing?" — Yes, trivially, because there are no students to fail.

**What would happen if we returned `false` instead?**

```
validate(5, -∞, +∞)
  validate(3, -∞, 5)
    validate(null, -∞, 3) → false  ← leaf has no left child = "invalid"??
    validate(null, 3, 5)  → false  ← leaf has no right child = "invalid"??
  → false && false = false         ← node 3 is "invalid"??
→ false                            ← entire tree is "invalid"??
```

Every tree would return `false` — clearly wrong. So `null → true` is the correct base case.

---

### Code — Optimized (JavaScript, Iterative with Stack)

```javascript
var isValidBST = function(root) {
    let stack = [[root, -Infinity, Infinity]];

    while (stack.length > 0) {
        let [node, min, max] = stack.pop();

        if (node === null) continue;
        if (node.val <= min || node.val >= max) return false;

        stack.push([node.left, min, node.val]);
        stack.push([node.right, node.val, max]);
    }

    return true;
};
```

### Line-by-Line Code Explanation (Optimized Iterative)

| Line | What it does |
|------|-------------|
| `let stack = [[root, -Infinity, Infinity]]` | Initialize stack with root node and widest possible range |
| `while (stack.length > 0)` | Process nodes until stack is empty |
| `let [node, min, max] = stack.pop()` | Pop the next node with its valid range |
| `if (node === null) continue` | Skip null nodes (equivalent to returning true in recursion) |
| `if (node.val <= min \|\| node.val >= max)` | Check if node violates its range |
| `return false` | Violation found — tree is not a valid BST |
| `stack.push([node.left, min, node.val])` | Add left child with updated upper bound (must be < current node) |
| `stack.push([node.right, node.val, max])` | Add right child with updated lower bound (must be > current node) |
| `return true` | All nodes checked, no violations → valid BST |

---

## Dry Run (Optimized — Recursive): Example 1 — `root = [2,1,3]` → Output: `true`

```
    2
   / \
  1   3
```

---

### CALL: `validate(2, -∞, +∞)`

- node=2, not null
- Is `2 <= -∞` or `2 >= +∞`? NO → value is within range ✅
- Call `validate(node.left=1, -∞, 2)` AND `validate(node.right=3, 2, +∞)`

### CALL: `validate(1, -∞, 2)`

- node=1, not null
- Is `1 <= -∞` or `1 >= 2`? NO → value is within range ✅
- Call `validate(null, -∞, 1)` → returns `true` (null node)
- Call `validate(null, 1, 2)` → returns `true` (null node)
- Returns `true && true` = `true` ✅

### CALL: `validate(3, 2, +∞)`

- node=3, not null
- Is `3 <= 2` or `3 >= +∞`? NO → value is within range ✅
- Call `validate(null, 2, 3)` → returns `true` (null node)
- Call `validate(null, 3, +∞)` → returns `true` (null node)
- Returns `true && true` = `true` ✅

### Back to `validate(2, -∞, +∞)`

- Left returned `true`, Right returned `true`
- Returns `true && true` = `true` ✅

---

### Summary Table — Example 1 (Optimized)

| Call | node | Range (min, max) | In range? | Result |
|------|------|-------------------|-----------|--------|
| `validate(2, -∞, +∞)` | 2 | (-∞, +∞) | 2 is valid ✅ | recurse both |
| `validate(1, -∞, 2)` | 1 | (-∞, 2) | 1 is valid ✅ | `true` |
| `validate(3, 2, +∞)` | 3 | (2, +∞) | 3 is valid ✅ | `true` |

Final: `true` ✅

---

## Dry Run (Optimized — Recursive): Example 2 — `root = [5,1,4,null,null,3,6]` → Output: `false`

```
        5
       / \
      1   4
         / \
        3   6
```

---

### CALL: `validate(5, -∞, +∞)`

- node=5, not null
- Is `5 <= -∞` or `5 >= +∞`? NO → value is within range ✅
- Call `validate(node.left=1, -∞, 5)` AND `validate(node.right=4, 5, +∞)`

### CALL: `validate(1, -∞, 5)`

- node=1, not null
- Is `1 <= -∞` or `1 >= 5`? NO → value is within range ✅
- Call `validate(null, -∞, 1)` → returns `true`
- Call `validate(null, 1, 5)` → returns `true`
- Returns `true` ✅

### CALL: `validate(4, 5, +∞)`

- node=4, not null
- Is `4 <= 5`? **YES!** `4 <= 5` → **VIOLATION!** ❌
- Returns `false` ❌

### Back to `validate(5, -∞, +∞)`

- Left returned `true`, Right returned `false`
- Returns `true && false` = `false` ❌

---

### Summary Table — Example 2 (Optimized)

| Call | node | Range (min, max) | In range? | Result |
|------|------|-------------------|-----------|--------|
| `validate(5, -∞, +∞)` | 5 | (-∞, +∞) | 5 is valid ✅ | recurse both |
| `validate(1, -∞, 5)` | 1 | (-∞, 5) | 1 is valid ✅ | `true` |
| `validate(4, 5, +∞)` | 4 | (5, +∞) | **4 ≤ 5 ❌** | `false` |

Node `4` is in the right subtree of `5`, so it must be `> 5`. But `4 < 5` — **caught instantly!**

> [!NOTE]
> The optimized approach caught the violation at node `4` without needing to visit nodes `3` and `6`. The `&&` operator short-circuits: since the right subtree returned `false`, the whole tree is invalid.

Final: `false` ❌

---

## Time and Space Complexity (Optimized)

### Time Complexity: O(n)

**Why O(n)?**
- In the **worst case** (a valid BST), we visit every node exactly once
- Each visit does O(1) work (just a comparison)
- Total: n nodes × O(1) = **O(n)**

**In practice**, for invalid BSTs, we often short-circuit and return early (like we did in Example 2 where we stopped after 3 nodes instead of 5).

### Space Complexity: O(h)

**Why O(h)?**
- We only use the **recursive call stack** — no extra data structure!
- The maximum depth of recursion = height of the tree = h
- For a **balanced tree**: h = log n → **O(log n)**
- For a **skewed tree** (worst case): h = n → **O(n)**
- **No extra array** — this is the key improvement over brute force's O(n)

---

## Complexity Comparison — All Approaches

| Approach | Time Complexity | Space Complexity | Notes |
|---|---|---|---|
| Brute Force (Inorder → check sorted) | O(n) | O(n) | Stores all n values in result array + two passes |
| **Optimized (Range-based validation)** | **O(n)** | **O(h)** | No extra array, single pass, can short-circuit |

> Where `n` = total nodes, `h` = height of tree
> - Balanced BST: h = log n
> - Skewed BST: h = n

### Why is O(h) space better than O(n)?

| Scenario | n | h | Brute Force Space | Optimized Space |
|----------|---|---|-------------------|-----------------|
| Balanced tree | 1000 | 10 | O(1000) — store all values | O(10) — just recursion stack |
| Perfect tree | 1,000,000 | 20 | O(1,000,000) | O(20) |
| Skewed tree | 1000 | 1000 | O(1000) | O(1000) — same (worst case) |

The optimized approach shines for **balanced trees** where the height is much smaller than the total number of nodes. It also avoids building any extra data structure — we validate in-place during traversal.
