### [Sum Root to Leaf Numbers: LeetCode 129](https://leetcode.com/problems/sum-root-to-leaf-numbers/)

---

## Understanding the Problem

We are given the `root` of a binary tree where each node contains a **single digit (0–9)**. Each root-to-leaf path represents a number formed by concatenating the digits along the path.

In simpler words: Start from the root and go to each leaf. The digits you encounter along the way form a number (like reading digits left to right). **Add up all such numbers** from every root-to-leaf path.

> [!IMPORTANT]
> A **leaf** is a node with **no left and no right child**. We only form numbers from root to **leaf** — not to any intermediate node.

---

## LeetCode Examples Explained

### Example 1: `root = [1,2,3]` → Output: `25`

```
      1
     / \
    2   3
```

Root-to-leaf paths:

| Path | Digits | Number formed |
|------|--------|--------------|
| 1 → 2 | 1, 2 | 12 |
| 1 → 3 | 1, 3 | 13 |

**Sum = 12 + 13 = 25**

### Example 2: `root = [4,9,0,5,1]` → Output: `1026`

```
        4
       / \
      9   0
     / \
    5   1
```

Root-to-leaf paths:

| Path | Digits | Number formed |
|------|--------|--------------|
| 4 → 9 → 5 | 4, 9, 5 | 495 |
| 4 → 9 → 1 | 4, 9, 1 | 491 |
| 4 → 0 | 4, 0 | 40 |

**Sum = 495 + 491 + 40 = 1026**

---

## Building Intuition Using Example 2

Let's think step by step using `root = [4,9,0,5,1]`:

```
        4
       / \
      9   0
     / \
    5   1
```

**Step 1: What do we need to do?**

For each root-to-leaf path, form a number from the digits and sum all such numbers.

**Step 2: How do we form a number from digits along a path?**

Think about how numbers work. If we have digits `4, 9, 5`:
- Start with `0`
- See `4`: number = `0 * 10 + 4 = 4`
- See `9`: number = `4 * 10 + 9 = 49`
- See `5`: number = `49 * 10 + 5 = 495`

So at each node: `currentNumber = currentNumber * 10 + node.val`

**Step 3: Let's trace manually — what do we carry as we go deeper?**

```
At root (4): currentNumber = 0 * 10 + 4 = 4. Not a leaf, go deeper.
  Go left to 9:  currentNumber = 4 * 10 + 9 = 49. Not a leaf, go deeper.
    Go left to 5: currentNumber = 49 * 10 + 5 = 495. LEAF! Add 495 to sum.
    Go right to 1: currentNumber = 49 * 10 + 1 = 491. LEAF! Add 491 to sum.
  Go right to 0: currentNumber = 4 * 10 + 0 = 40. LEAF! Add 40 to sum.
```

**Total sum = 495 + 491 + 40 = 1026** ✅

**Step 4: What do we need to carry as we go deeper?**

At each node, we only need the **current number formed so far** on the path from root. We don't need to store the entire path as an array — just the running number!

- At each node: `currentNumber = currentNumber * 10 + node.val`
- At a leaf: add `currentNumber` to the total sum
- At a non-leaf: recurse on children, passing the updated `currentNumber`

**Step 5: This is a top-down DFS!**

We pass `currentNumber` **downward** from parent to child. At each node:
1. Update `currentNumber = currentNumber * 10 + node.val`
2. If leaf → return `currentNumber`
3. If not leaf → return `dfs(left, currentNumber) + dfs(right, currentNumber)`

**This directly gives us our optimized approach!**

But what if instead of building the number incrementally, we collected all root-to-leaf paths as **arrays of digits**, then converted each array to a number at the end? That would give us the brute force approach — **same logic, more work and more space!**

---

---

## Optimized Approach (Recursive — Top-Down DFS carrying currentNumber)

### The Idea

From our intuition above: instead of storing entire paths as arrays, just carry the **running number formed so far** as we DFS. At each leaf, that running number IS the path's number. Sum all such leaf numbers.

### Algorithm (Optimized)

```
function dfs(node, currentNumber):
    if node is null → return 0

    currentNumber = currentNumber * 10 + node.val       // extend the number with this digit

    if node is a leaf (no left, no right):
        return currentNumber                             // this path's number is complete

    leftSum = dfs(node.left, currentNumber)              // sum from left subtree paths
    rightSum = dfs(node.right, currentNumber)            // sum from right subtree paths

    return leftSum + rightSum                            // total sum from this subtree

function sumNumbers(root):
    return dfs(root, 0)                                  // start with number = 0
```

### Code — Optimized (JavaScript)

```javascript
var sumNumbers = function(root) {
    const dfs = (node, currentNumber) => {               // DFS helper carrying the number formed so far
        if (node === null) return 0;                     // base case: null node contributes 0

        currentNumber = currentNumber * 10 + node.val;   // extend number: e.g., 49 * 10 + 5 = 495

        if (node.left === null && node.right === null) { // leaf node: path is complete
            return currentNumber;                        // return this path's number
        }

        const leftSum = dfs(node.left, currentNumber);   // sum of all path numbers in left subtree
        const rightSum = dfs(node.right, currentNumber);  // sum of all path numbers in right subtree

        return leftSum + rightSum;                       // total = left paths + right paths
    };

    return dfs(root, 0);                                 // start DFS with number = 0
};
```

**Line-by-line explanation:**

| Line | What it does |
|------|-------------|
| `const dfs = (node, currentNumber) => {` | DFS helper that carries the **number formed so far** from root to current node |
| `if (node === null) return 0` | Base case: null node contributes nothing to the sum |
| `currentNumber = currentNumber * 10 + node.val` | Extend the running number. Like reading digits left-to-right: if number was `49` and digit is `5`, new number = `495` |
| `if (node.left === null && node.right === null)` | Check if current node is a **leaf** (no children) |
| `return currentNumber` | Leaf reached — this path's number is complete. Return it to be added to the total |
| `const leftSum = dfs(node.left, currentNumber)` | Recurse left — get sum of all path numbers that go through the left subtree |
| `const rightSum = dfs(node.right, currentNumber)` | Recurse right — get sum of all path numbers that go through the right subtree |
| `return leftSum + rightSum` | This subtree's total = sum of left paths + sum of right paths |
| `return dfs(root, 0)` | Start DFS from root with number `0`. First node will compute `0 * 10 + root.val = root.val` |

### Why does `currentNumber` not need backtracking?

`currentNumber` is a **number** (primitive type in JavaScript). When we pass it to `dfs(node.left, currentNumber)`, the child gets its **own copy**. The parent's `currentNumber` is never modified by the child. Primitives are passed by value — each recursive call has its own independent copy.

```
dfs(node=4, currentNumber=0)
  currentNumber = 0 * 10 + 4 = 4
  dfs(node=9, currentNumber=4)       ← child gets a COPY of 4
    currentNumber = 4 * 10 + 9 = 49  ← only changes THIS frame's copy
  ← back here, currentNumber is STILL 4 (parent's copy was never touched)
  dfs(node=0, currentNumber=4)       ← also gets parent's original 4
```

---

## Dry Run (Optimized): Example 1 — `root = [1,2,3]`

Expected answer: `25`

```
      1
     / \
    2   3
```

---

### CALL 1: `dfs(1, 0)`

- Node `1` is NOT null
- `currentNumber = 0 * 10 + 1 = 1`
- Node `1` has children (left=2, right=3) → NOT a leaf
- Recurse: `leftSum = dfs(2, 1)`, `rightSum = dfs(3, 1)`

---

### CALL 2: `dfs(2, 1)` — left child of root

- Node `2` is NOT null
- `currentNumber = 1 * 10 + 2 = 12`
- Node `2` has NO children → **LEAF!**
- **Return `12`**

---

### CALL 3: `dfs(3, 1)` — right child of root

- Node `3` is NOT null
- `currentNumber = 1 * 10 + 3 = 13`
- Node `3` has NO children → **LEAF!**
- **Return `13`**

---

### Back to CALL 1: `dfs(1, 0)`

- `leftSum = 12`, `rightSum = 13`
- **Return `12 + 13 = 25`**

---

### Summary Table

| Call | Node | currentNumber | Leaf? | Returns |
|------|------|--------------|-------|---------|
| 1 | 1 | 0→1 | No | leftSum + rightSum = 12 + 13 = **25** |
| 2 | 2 | 1→12 | Yes | **12** |
| 3 | 3 | 1→13 | Yes | **13** |

**Final result: `25`** ✅

---

## Dry Run (Optimized): Example 2 — `root = [4,9,0,5,1]`

Expected answer: `1026`

```
        4
       / \
      9   0
     / \
    5   1
```

---

### CALL 1: `dfs(4, 0)`

- `currentNumber = 0 * 10 + 4 = 4`
- Has children → NOT a leaf
- Recurse: `leftSum = dfs(9, 4)`, `rightSum = dfs(0, 4)`

---

### CALL 2: `dfs(9, 4)` — left child of 4

- `currentNumber = 4 * 10 + 9 = 49`
- Has children (left=5, right=1) → NOT a leaf
- Recurse: `leftSum = dfs(5, 49)`, `rightSum = dfs(1, 49)`

---

### CALL 3: `dfs(5, 49)` — left child of 9

- `currentNumber = 49 * 10 + 5 = 495`
- No children → **LEAF!**
- **Return `495`**

---

### CALL 4: `dfs(1, 49)` — right child of 9

- `currentNumber = 49 * 10 + 1 = 491`
- No children → **LEAF!**
- **Return `491`**

---

### Back to CALL 2: `dfs(9, 4)`

- `leftSum = 495`, `rightSum = 491`
- **Return `495 + 491 = 986`**

---

### CALL 5: `dfs(0, 4)` — right child of 4

- `currentNumber = 4 * 10 + 0 = 40`
- No children → **LEAF!**
- **Return `40`**

---

### Back to CALL 1: `dfs(4, 0)`

- `leftSum = 986`, `rightSum = 40`
- **Return `986 + 40 = 1026`**

---

### Summary Table

| Call | Node | currentNumber | Leaf? | Returns |
|------|------|--------------|-------|---------|
| 1 | 4 | 0→4 | No | 986 + 40 = **1026** |
| 2 | 9 | 4→49 | No | 495 + 491 = **986** |
| 3 | 5 | 49→495 | Yes | **495** |
| 4 | 1 | 49→491 | Yes | **491** |
| 5 | 0 | 4→40 | Yes | **40** |

**Final result: `1026`** ✅

---

### Time and Space Complexity (Optimized)

**Time: O(n)**

- We visit every node **exactly once**.
- At each node we do O(1) work: one multiplication, one addition, one leaf check, and one addition for combining results.
- Total: n nodes × O(1) work per node = **O(n)**.

**Space: O(h)** where h = height of the tree

- The only extra space is the **recursion call stack**. At any point, the deepest recursion goes from root to a leaf, which is `h` levels deep.
- Each stack frame stores just a `currentNumber` (one number) → O(1) per frame.
- Total: h frames × O(1) per frame = **O(h)**.
- **Best case** (balanced tree): h = log(n) → O(log n)
- **Worst case** (skewed tree / linked list): h = n → O(n)

---

## Optimized Approach — Variant (Closure Variable for Sum)

### The Idea

This is the **same top-down DFS** as the optimized approach above, but instead of **returning** the sum from each subtree, we use a **closure variable** (`sum`) declared outside the DFS. When we reach a leaf, we directly add the path's number to `sum`. The DFS doesn't return anything — it just modifies `sum` as a side effect.

### Code — Optimized Variant (JavaScript)

```javascript
var sumNumbers = function(root) {
    let sum = 0;                                             // closure variable — shared across all DFS calls
    const dfs = (node, num) => {                             // DFS helper carrying the number formed so far

        if (!node) {                                         // base case: null node
            sum += 0;                                        // adds nothing (could also just return)
            return;
        }
        num = num * 10 + node.val;                           // extend number with current digit
        if (!node.left && !node.right) {                     // leaf node: path is complete
            sum += num;                                      // add this path's number to the shared sum
        }
        dfs(node.left, num);                                 // explore left subtree
        dfs(node.right, num);                                // explore right subtree

    };
    dfs(root, 0);                                            // start DFS with number = 0
    return sum;                                              // return the accumulated sum
};
```

**Line-by-line explanation:**

| Line | What it does |
|------|-------------|
| `let sum = 0` | Declare `sum` **outside** the DFS. Since it's in the enclosing scope, all recursive calls can read and write to it (closure) |
| `const dfs = (node, num) => {` | DFS helper. `num` is the number formed so far (same as `currentNumber` in previous approach) |
| `if (!node)` | Base case: if the node is null, do nothing. `!node` is equivalent to `node === null` |
| `sum += 0` | Adds nothing — this line is a no-op. Could be removed, but makes the intent clear |
| `num = num * 10 + node.val` | Extend the running number. Same logic: `49 * 10 + 5 = 495` |
| `if (!node.left && !node.right)` | Check if it's a leaf (no left child AND no right child) |
| `sum += num` | Leaf reached — add the complete path number directly to the closure variable |
| `dfs(node.left, num)` | Recurse left. `num` is a primitive, so child gets its own copy — no backtracking needed |
| `dfs(node.right, num)` | Recurse right |
| `dfs(root, 0)` | Kick off DFS from root with number `0` |
| `return sum` | After DFS finishes, `sum` holds the total of all root-to-leaf numbers |

### How is this different from the previous optimized approach?

| Aspect | Previous Optimized | This Variant |
|--------|-------------------|--------------|
| How sum is collected | Each DFS call **returns** its subtree's sum; parent **adds** left + right | DFS **doesn't return** anything; directly **mutates** a closure variable `sum` |
| Return value of DFS | The sum of all path numbers in that subtree | `undefined` (void) |
| Where addition happens | At every node: `return leftSum + rightSum` | Only at leaves: `sum += num` |
| Complexity | Identical: O(n) time, O(h) space | Identical: O(n) time, O(h) space |

> [!TIP]
> Both approaches are equally valid and have the same complexity. The "return-based" approach is more **functional** (no side effects). The "closure variable" approach is more **imperative** (mutates shared state). Pick whichever feels more natural to you.

---

---

## Brute Force Approach (Recursive — Collect All Paths as Arrays)

### The Idea

Instead of building the number incrementally as we DFS, we collect the **entire path as an array of digits**. When we reach a leaf, we convert the digit array into a number and add it to the total sum. This is the same DFS logic, but we carry an array instead of a single number — more space, and extra conversion work at each leaf.

### Algorithm (Brute Force)

```
allPaths = []                                              // store all root-to-leaf paths

function dfs(node, path):
    if node is null → return

    path.push(node.val)                                    // add current digit to path

    if node is a leaf:
        allPaths.push(copy of path)                        // save this complete path

    dfs(node.left, path)                                   // explore left subtree
    dfs(node.right, path)                                  // explore right subtree

    path.pop()                                             // BACKTRACK: remove current digit

function sumNumbers(root):
    dfs(root, [])

    totalSum = 0
    for each path in allPaths:
        number = convert path digits to number             // e.g., [4,9,5] → 495
        totalSum += number

    return totalSum
```

### Why is this brute force?

| Aspect | Optimized | Brute Force |
|--------|-----------|-------------|
| What we carry | One number (`currentNumber`) | Entire path array |
| When we compute | Incrementally at each node | At the end, after collecting all paths |
| Backtracking needed? | No (primitive passed by value) | Yes (`path.pop()` after recursion) |
| Extra storage | None beyond call stack | All paths stored in `allPaths` array |

### Code — Brute Force (JavaScript)

```javascript
var sumNumbers = function(root) {
    const allPaths = [];                                     // stores all root-to-leaf paths

    const dfs = (node, path) => {                            // DFS helper carrying the path array
        if (node === null) return;                           // base case: null node, do nothing

        path.push(node.val);                                 // add this node's digit to current path

        if (node.left === null && node.right === null) {     // leaf node: path is complete
            allPaths.push([...path]);                        // save a COPY of the path (spread operator)
        }

        dfs(node.left, path);                                // explore left subtree
        dfs(node.right, path);                               // explore right subtree

        path.pop();                                          // BACKTRACK: remove this digit before returning to parent
    };

    dfs(root, []);                                           // start DFS with empty path

    let totalSum = 0;                                        // accumulate the final answer
    for (const path of allPaths) {                           // iterate over all collected paths
        let number = 0;                                      // convert digit array to number
        for (const digit of path) {                          // for each digit in the path
            number = number * 10 + digit;                    // build number: [4,9,5] → 4 → 49 → 495
        }
        totalSum += number;                                  // add this path's number to total
    }

    return totalSum;                                         // return the sum of all root-to-leaf numbers
};
```

**Line-by-line explanation:**

| Line | What it does |
|------|-------------|
| `const allPaths = []` | Array to collect all root-to-leaf paths. Each path is an array of digits |
| `const dfs = (node, path) => {` | DFS helper that carries the **entire path** as an array of digits |
| `if (node === null) return` | Base case: null node — nothing to do |
| `path.push(node.val)` | Add current node's digit to the path array |
| `if (node.left === null && node.right === null)` | Check if current node is a **leaf** |
| `allPaths.push([...path])` | Leaf reached — save a **copy** of the path. We use `[...path]` because `path` is mutated later by `pop()` |
| `dfs(node.left, path)` | Recurse into left subtree, carrying the same path array |
| `dfs(node.right, path)` | Recurse into right subtree |
| `path.pop()` | **Backtrack**: remove the last digit. This undoes the `push` so the parent sees the path as it was before this node was added |
| `dfs(root, [])` | Start DFS from root with an empty path |
| `let totalSum = 0` | Accumulator for the final answer |
| `for (const path of allPaths)` | Loop over each collected path |
| `number = number * 10 + digit` | Convert digit array to number: `[4,9,5]` → `4` → `49` → `495` |
| `totalSum += number` | Add this path's number to the running total |

### Why does `path` need backtracking but `currentNumber` (optimized) does not?

`path` is an **array** (object type). Arrays are **passed by reference** in JavaScript — parent and child share the **same array**. If the child pushes a digit, the parent sees it too. So we must `pop()` after returning to undo the child's changes.

`currentNumber` is a **number** (primitive). Primitives are **passed by value** — each call gets its own copy. No backtracking needed.

```
path = [4]
dfs(node=9, path)        ← child gets the SAME array reference
  path.push(9)           ← path is now [4, 9] — parent would see this!
  ...
  path.pop()             ← path back to [4] — undo for parent
← parent's path is [4] again (because pop restored it)
```

---

## Dry Run (Brute Force): Example 1 — `root = [1,2,3]`

Expected answer: `25`

```
      1
     / \
    2   3
```

**Initial state:** `allPaths = []`, `path = []`

---

### CALL 1: `dfs(1, [])`

- `path.push(1)` → `path = [1]`
- Node `1` has children → NOT a leaf
- Recurse left: `dfs(2, [1])`

---

### CALL 2: `dfs(2, [1])` — left child of root

- `path.push(2)` → `path = [1, 2]`
- Node `2` has NO children → **LEAF!**
- `allPaths.push([...path])` → `allPaths = [[1, 2]]`
- `dfs(null, [1, 2])` → returns (left child null)
- `dfs(null, [1, 2])` → returns (right child null)
- `path.pop()` → `path = [1]` (backtrack)

---

### Back to CALL 1 — recurse right: `dfs(3, [1])`

### CALL 3: `dfs(3, [1])` — right child of root

- `path.push(3)` → `path = [1, 3]`
- Node `3` has NO children → **LEAF!**
- `allPaths.push([...path])` → `allPaths = [[1, 2], [1, 3]]`
- `dfs(null, [1, 3])` → returns (left child null)
- `dfs(null, [1, 3])` → returns (right child null)
- `path.pop()` → `path = [1]` (backtrack)

---

### Back to CALL 1

- `path.pop()` → `path = []` (backtrack)

---

### Convert paths to numbers

| Path | Conversion | Number |
|------|-----------|--------|
| [1, 2] | 0→1→12 | 12 |
| [1, 3] | 0→1→13 | 13 |

**totalSum = 12 + 13 = 25** ✅

---

## Dry Run (Brute Force): Example 2 — `root = [4,9,0,5,1]`

Expected answer: `1026`

```
        4
       / \
      9   0
     / \
    5   1
```

**Initial state:** `allPaths = []`, `path = []`

---

### CALL 1: `dfs(4, [])`

- `path.push(4)` → `path = [4]`
- Node `4` has children → NOT a leaf
- Recurse left: `dfs(9, [4])`

---

### CALL 2: `dfs(9, [4])`

- `path.push(9)` → `path = [4, 9]`
- Node `9` has children → NOT a leaf
- Recurse left: `dfs(5, [4, 9])`

---

### CALL 3: `dfs(5, [4, 9])`

- `path.push(5)` → `path = [4, 9, 5]`
- Node `5` has NO children → **LEAF!**
- `allPaths.push([...path])` → `allPaths = [[4, 9, 5]]`
- Left and right are null → return from both
- `path.pop()` → `path = [4, 9]` (backtrack)

---

### Back to CALL 2 — recurse right: `dfs(1, [4, 9])`

### CALL 4: `dfs(1, [4, 9])`

- `path.push(1)` → `path = [4, 9, 1]`
- Node `1` has NO children → **LEAF!**
- `allPaths.push([...path])` → `allPaths = [[4, 9, 5], [4, 9, 1]]`
- Left and right are null → return from both
- `path.pop()` → `path = [4, 9]` (backtrack)

---

### Back to CALL 2

- `path.pop()` → `path = [4]` (backtrack)

---

### Back to CALL 1 — recurse right: `dfs(0, [4])`

### CALL 5: `dfs(0, [4])`

- `path.push(0)` → `path = [4, 0]`
- Node `0` has NO children → **LEAF!**
- `allPaths.push([...path])` → `allPaths = [[4, 9, 5], [4, 9, 1], [4, 0]]`
- Left and right are null → return from both
- `path.pop()` → `path = [4]` (backtrack)

---

### Back to CALL 1

- `path.pop()` → `path = []` (backtrack)

---

### Convert paths to numbers

| Path | Conversion | Number |
|------|-----------|--------|
| [4, 9, 5] | 0→4→49→495 | 495 |
| [4, 9, 1] | 0→4→49→491 | 491 |
| [4, 0] | 0→4→40 | 40 |

**totalSum = 495 + 491 + 40 = 1026** ✅

---

### Time and Space Complexity (Brute Force)

**Time: O(n × h)** where h = height of the tree

- We visit every node once during DFS → O(n).
- At each **leaf**, we copy the path array using `[...path]`. The path length is at most `h` (height of tree). There can be up to `n/2` leaves (in a balanced tree). So copying all paths costs O(leaves × h).
- After DFS, we convert each path to a number. Each conversion scans the path → O(h) per path.
- Total conversion: O(leaves × h) ≈ O(n × h) in the worst case.
- **Worst case** (skewed tree): h = n → **O(n²)**
- **Best case** (balanced tree): h = log n → O(n log n)
- Compare with optimized O(n) — the extra cost comes from copying and scanning path arrays.

**Space: O(n × h)**

- `path` array: O(h) at any time.
- `allPaths` stores all root-to-leaf paths. In the worst case (balanced tree), there are ~n/2 leaves, each with a path of length ~log(n). Total storage: O(n × log n). In a skewed tree, there's 1 leaf with path of length n → O(n). So overall **O(n × h)**.
- Recursion stack: O(h).
- Total: **O(n × h)** dominated by stored paths.

---

---

## Iterative Approach (Stack-Based DFS)

### Why Iterative?

The recursive solutions use the call stack implicitly. The iterative approach uses an **explicit stack** to simulate DFS. This can be useful when:
- You want to avoid stack overflow on very deep trees
- Interviewers ask for an iterative solution

### The Idea

Instead of recursion, we use a stack. Each stack entry stores the **node** and the **currentNumber** formed so far. We pop from the stack, compute the updated number, and if it's a leaf we add to the sum. Otherwise, push children with the updated number.

This mirrors the **optimized** recursive approach — we carry `currentNumber` (not the entire path).

### Algorithm (Iterative)

```
function sumNumbers(root):
    if root is null → return 0

    totalSum = 0
    stack = [(root, 0)]                                  // stack of (node, currentNumber)

    while stack is not empty:
        (node, currentNumber) = stack.pop()

        currentNumber = currentNumber * 10 + node.val    // extend the number

        if node is a leaf:
            totalSum += currentNumber                    // add this path's number

        if node.right exists:
            stack.push((node.right, currentNumber))
        if node.left exists:
            stack.push((node.left, currentNumber))

    return totalSum
```

### Code — Iterative (JavaScript)

```javascript
var sumNumbers = function(root) {
    if (root === null) return 0;                              // edge case: empty tree

    let totalSum = 0;                                         // accumulate the final answer
    const stack = [[root, 0]];                                // stack of [node, currentNumber]

    while (stack.length > 0) {
        const [node, prevNumber] = stack.pop();               // pop the top entry

        const currentNumber = prevNumber * 10 + node.val;     // extend number with this digit

        if (node.left === null && node.right === null) {      // leaf node: path is complete
            totalSum += currentNumber;                        // add this path's number to total
        }

        // push right first so left is processed first (LIFO order)
        if (node.right !== null) {
            stack.push([node.right, currentNumber]);          // push right child with updated number
        }
        if (node.left !== null) {
            stack.push([node.left, currentNumber]);           // push left child with updated number
        }
    }

    return totalSum;                                          // return the sum of all root-to-leaf numbers
};
```

**Line-by-line explanation:**

| Line | What it does |
|------|-------------|
| `if (root === null) return 0` | Edge case: empty tree has sum 0 |
| `let totalSum = 0` | Accumulator for final answer |
| `const stack = [[root, 0]]` | Initialize stack with root and number `0`. First node will compute `0 * 10 + root.val` |
| `while (stack.length > 0)` | Process nodes until stack is empty |
| `const [node, prevNumber] = stack.pop()` | Pop a node and the number formed on the path **before** this node |
| `const currentNumber = prevNumber * 10 + node.val` | Extend number with current digit |
| `if (node.left === null && node.right === null)` | Check if it's a leaf |
| `totalSum += currentNumber` | Leaf — add this complete path number to total |
| `if (node.right !== null) stack.push(...)` | Push right child first (so left is popped first — stack is LIFO) |
| `if (node.left !== null) stack.push(...)` | Push left child |

---

## Dry Run (Iterative): Example 1 — `root = [1,2,3]`

Expected answer: `25`

```
      1
     / \
    2   3
```

**Initial state:** `totalSum = 0`, `stack = [[1, 0]]`

---

### Iteration 1

- **Pop:** `[1, 0]` → `node = 1`, `prevNumber = 0`
- `currentNumber = 0 * 10 + 1 = 1`
- Node `1` has children → NOT a leaf
- Push right (3): `stack.push([3, 1])`
- Push left (2): `stack.push([2, 1])`
- `totalSum = 0`, `stack = [[3, 1], [2, 1]]`

---

### Iteration 2

- **Pop:** `[2, 1]` → `node = 2`, `prevNumber = 1`
- `currentNumber = 1 * 10 + 2 = 12`
- Node `2` has NO children → **LEAF!** → `totalSum = 0 + 12 = 12`
- No children to push
- `totalSum = 12`, `stack = [[3, 1]]`

---

### Iteration 3

- **Pop:** `[3, 1]` → `node = 3`, `prevNumber = 1`
- `currentNumber = 1 * 10 + 3 = 13`
- Node `3` has NO children → **LEAF!** → `totalSum = 12 + 13 = 25`
- No children to push
- `totalSum = 25`, `stack = []`

---

### Stack is empty → exit loop

### Summary Table

| Iter | Node | prevNumber | currentNumber | Leaf? | totalSum | Stack after |
|------|------|-----------|--------------|-------|----------|-------------|
| 1 | 1 | 0 | 1 | No | 0 | `[[3,1], [2,1]]` |
| 2 | 2 | 1 | 12 | Yes | 12 | `[[3,1]]` |
| 3 | 3 | 1 | 13 | Yes | 25 | `[]` |

**Final result: `25`** ✅

---

## Dry Run (Iterative): Example 2 — `root = [4,9,0,5,1]`

Expected answer: `1026`

```
        4
       / \
      9   0
     / \
    5   1
```

**Initial state:** `totalSum = 0`, `stack = [[4, 0]]`

---

### Iteration 1

- **Pop:** `[4, 0]` → `currentNumber = 0 * 10 + 4 = 4`
- Has children → NOT a leaf
- Push right (0): `stack.push([0, 4])`
- Push left (9): `stack.push([9, 4])`
- `totalSum = 0`, `stack = [[0, 4], [9, 4]]`

---

### Iteration 2

- **Pop:** `[9, 4]` → `currentNumber = 4 * 10 + 9 = 49`
- Has children → NOT a leaf
- Push right (1): `stack.push([1, 49])`
- Push left (5): `stack.push([5, 49])`
- `totalSum = 0`, `stack = [[0, 4], [1, 49], [5, 49]]`

---

### Iteration 3

- **Pop:** `[5, 49]` → `currentNumber = 49 * 10 + 5 = 495`
- No children → **LEAF!** → `totalSum = 0 + 495 = 495`
- `stack = [[0, 4], [1, 49]]`

---

### Iteration 4

- **Pop:** `[1, 49]` → `currentNumber = 49 * 10 + 1 = 491`
- No children → **LEAF!** → `totalSum = 495 + 491 = 986`
- `stack = [[0, 4]]`

---

### Iteration 5

- **Pop:** `[0, 4]` → `currentNumber = 4 * 10 + 0 = 40`
- No children → **LEAF!** → `totalSum = 986 + 40 = 1026`
- `stack = []`

---

### Stack is empty → exit loop

### Summary Table

| Iter | Node | prevNumber | currentNumber | Leaf? | totalSum | Stack after |
|------|------|-----------|--------------|-------|----------|-------------|
| 1 | 4 | 0 | 4 | No | 0 | `[[0,4], [9,4]]` |
| 2 | 9 | 4 | 49 | No | 0 | `[[0,4], [1,49], [5,49]]` |
| 3 | 5 | 49 | 495 | Yes | 495 | `[[0,4], [1,49]]` |
| 4 | 1 | 49 | 491 | Yes | 986 | `[[0,4]]` |
| 5 | 0 | 4 | 40 | Yes | 1026 | `[]` |

**Final result: `1026`** ✅

---

### Time and Space Complexity (Iterative)

**Time: O(n)** — Same as optimized recursive. We visit each node once and do O(1) work per node (one multiplication, one addition, one leaf check). No array scanning.

**Space: O(n)** — The stack holds at most O(n) entries in the worst case (e.g., a complete binary tree where the widest level has ~n/2 nodes). Each entry stores a node reference and one number → O(1) per entry.

---

---

## Complexity Comparison — All Approaches

| Approach | Time Complexity | Space Complexity | How number is built |
|---|---|---|---|
| **Optimized (Recursive)** | O(n) | O(h) ≈ O(n) worst | Carries `currentNumber` — O(1) per node |
| **Brute Force (Recursive)** | O(n × h) ≈ O(n²) worst | O(n × h) | Collects path arrays, converts at end |
| **Iterative (Stack-Based)** | O(n) | O(n) | Carries `currentNumber` on stack — O(1) per node |

---

## Summary

| Concept | Explanation |
|---|---|
| **Problem** | Sum all numbers formed by root-to-leaf paths where each node is a digit |
| **Key insight** | Build the number incrementally: `currentNumber = currentNumber * 10 + node.val` |
| **Optimized** | Top-down DFS passing `currentNumber` — O(1) work per node → O(n) time |
| **Brute Force** | Same DFS but collects entire path arrays, converts to numbers at end → O(n × h) time |
| **Iterative** | Explicit stack with `[node, currentNumber]` pairs — same O(n) time, avoids recursion |
| **Core difference** | Brute force stores and converts paths; optimized builds numbers on the fly |