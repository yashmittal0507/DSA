# Binary Search Tree Iterator

**LeetCode Problem:** [173. Binary Search Tree Iterator](https://leetcode.com/problems/binary-search-tree-iterator/description/)

---

## Problem Statement

Implement the `BSTIterator` class that represents an iterator over the **in-order traversal** of a binary search tree (BST):

- **`BSTIterator(TreeNode root)`** — Initializes the iterator with the `root` of a BST. The pointer is initialized to a non-existent number smaller than any element in the BST.
- **`boolean hasNext()`** — Returns `true` if there exists a number in the traversal to the right of the pointer, otherwise returns `false`.
- **`int next()`** — Moves the pointer to the right, then returns the number at the pointer.

Notice that by initializing the pointer to a non-existent smallest number, the first call to `next()` will return the **smallest** element in the BST.

You may assume that `next()` calls will always be valid — that is, there will be at least one next number when `next()` is called.

### Constraints:
- The number of nodes in the tree is in the range `[1, 10^5]`
- `0 <= Node.val <= 10^6`
- At most `10^5` calls will be made to `hasNext` and `next`

### Follow up:
Could you implement `next()` and `hasNext()` to run in **average O(1) time** and use **O(h)** memory, where `h` is the height of the tree?

### Examples:

**Example 1:**

```
Input:
["BSTIterator", "next", "next", "hasNext", "next", "hasNext", "next", "hasNext", "next", "hasNext"]
[[[7, 3, 15, null, null, 9, 20]], [], [], [], [], [], [], [], [], []]

Output:
[null, 3, 7, true, 9, true, 15, true, 20, false]
```

```
        7
       / \
      3   15
         /  \
        9   20
```

**In-order traversal:** `[3, 7, 9, 15, 20]`

**Explanation:**
```
BSTIterator bSTIterator = new BSTIterator([7, 3, 15, null, null, 9, 20]);
bSTIterator.next();    // return 3
bSTIterator.next();    // return 7
bSTIterator.hasNext(); // return True
bSTIterator.next();    // return 9
bSTIterator.hasNext(); // return True
bSTIterator.next();    // return 15
bSTIterator.hasNext(); // return True
bSTIterator.next();    // return 20
bSTIterator.hasNext(); // return False
```

---

## Understanding the Problem

We're asked to build a **class** that lets you iterate through a BST's elements **in sorted order** (in-order traversal), one element at a time.

Think of it like a **bookmark** in a sorted list:
- `next()` = "give me the next smallest number I haven't seen yet"
- `hasNext()` = "are there any more numbers left?"

### Why is this useful?

Instead of computing the **entire** in-order traversal upfront (which uses O(n) memory), we want to produce elements **on demand** — like a lazy iterator. This is especially useful for huge trees where you might only need the first few elements.

### What is In-order Traversal of a BST?

In a BST, in-order traversal (Left → Root → Right) gives elements in **sorted ascending order**.

```
        7
       / \
      3   15
         /  \
        9   20

In-order: 3 → 7 → 9 → 15 → 20 (sorted!)
```

So our iterator must produce: `3, 7, 9, 15, 20` — one at a time.

---

## Building Intuition Using an Example

Let's think about how we'd manually iterate through this BST:

```
        7
       / \
      3   15
         /  \
        9   20
```

### The simplest idea (Brute Force thinking)

**"Just flatten the entire tree into a sorted array first, then iterate through the array."**

```
Step 1: Do in-order traversal → [3, 7, 9, 15, 20]
Step 2: Use a pointer starting at index 0
Step 3: next() → return arr[pointer], pointer++
Step 4: hasNext() → pointer < arr.length?
```

This works perfectly! But it uses **O(n)** extra space because we store ALL elements upfront. What if the tree has millions of nodes but we only need the first 5? We've wasted memory.

### The smarter idea (Optimized thinking)

**"What if we could pause the in-order traversal and resume it later?"**

In a recursive in-order traversal, we:
1. Go as far left as possible
2. Process the node
3. Move to the right child, then go left again

We can simulate this using a **stack**:

```
Start: Push all left nodes from root onto stack
Stack: [7, 3]     (3 is on top — the smallest!)

next() → Pop 3. Node 3 has no right child. Done.
Stack: [7]

next() → Pop 7. Node 7 has right child 15. Push all left nodes from 15.
         15 has left child 9. Push 15, then push 9.
Stack: [15, 9]

next() → Pop 9. Node 9 has no right child. Done.
Stack: [15]

next() → Pop 15. Node 15 has right child 20. Push all left nodes from 20.
         20 has no left child. Just push 20.
Stack: [20]

next() → Pop 20. Node 20 has no right child. Done.
Stack: []

hasNext() → Stack is empty → false
```

This uses only **O(h)** space (stack never holds more than the height of the tree)!

---

## How did we arrive at the Brute Force approach?

### Step 1: What does the iterator need to do?

Return elements in **sorted order**, one at a time. In a BST, sorted order = in-order traversal.

### Step 2: Simplest way to get sorted order?

Do the **entire in-order traversal** first, store everything in an array, and use an index pointer.

### Step 3: Why is this "brute force"?

Because we eagerly compute **everything upfront** even if we might not need all elements. It uses O(n) space to store the entire traversal.

---

## Brute Force Approach

### Why is it "brute force"?

We **flatten the entire BST** into a sorted array during construction. This means:
- We use **O(n) extra space** to store all nodes
- We do **O(n) work upfront** even if the user only calls `next()` a few times
- `next()` and `hasNext()` are O(1), but the **constructor** does all the heavy lifting

### Algorithm (Brute Force)

```
class BSTIterator:
    constructor(root):
        this.arr = []           // store in-order traversal
        this.pointer = 0        // current position
        inorder(root)           // flatten tree into arr

    inorder(node):
        if node is null: return
        inorder(node.left)      // go left
        arr.push(node.val)      // process current
        inorder(node.right)     // go right

    next():
        val = arr[pointer]
        pointer++
        return val

    hasNext():
        return pointer < arr.length
```

### Code — Brute Force (JavaScript)

```javascript
var BSTIterator = function(root) {
    this.arr = [];
    this.pointer = 0;

    const inorder = (node) => {
        if (node === null) return;
        inorder(node.left);
        this.arr.push(node.val);
        inorder(node.right);
    };

    inorder(root);
};

BSTIterator.prototype.next = function() {
    return this.arr[this.pointer++];
};

BSTIterator.prototype.hasNext = function() {
    return this.pointer < this.arr.length;
};
```

### Line-by-Line Code Explanation (Brute Force)

| Line | What it does |
|------|-------------|
| `this.arr = []` | Initialize an empty array to store the in-order traversal result |
| `this.pointer = 0` | Initialize a pointer at index 0 — points to the next element to return |
| `const inorder = (node) => {` | Define a helper function for recursive in-order traversal |
| `if (node === null) return` | Base case: if node doesn't exist, stop recursing |
| `inorder(node.left)` | Recurse into the left subtree first (Left step of in-order) |
| `this.arr.push(node.val)` | Process current node — add its value to the array (Root step of in-order) |
| `inorder(node.right)` | Recurse into the right subtree (Right step of in-order) |
| `inorder(root)` | Kick off the in-order traversal starting from the root |
| `return this.arr[this.pointer++]` | Return the element at current pointer, then increment pointer for next call |
| `return this.pointer < this.arr.length` | If pointer hasn't gone past the end of the array, there are more elements |

---

## Dry Run (Brute Force): Example 1

```
        7
       / \
      3   15
         /  \
        9   20
```

### Constructor: `new BSTIterator(root)`

**Goal:** Build the in-order traversal array.

**Recursive in-order traversal:**

| Call | Node | Action | `arr` after |
|------|------|--------|-------------|
| `inorder(7)` | 7 | Go left → `inorder(3)` | — |
| `inorder(3)` | 3 | Go left → `inorder(null)` → return | — |
| `inorder(3)` | 3 | Push `3` | `[3]` |
| `inorder(3)` | 3 | Go right → `inorder(null)` → return | `[3]` |
| Back to `inorder(7)` | 7 | Push `7` | `[3, 7]` |
| `inorder(7)` | 7 | Go right → `inorder(15)` | — |
| `inorder(15)` | 15 | Go left → `inorder(9)` | — |
| `inorder(9)` | 9 | Go left → `inorder(null)` → return | — |
| `inorder(9)` | 9 | Push `9` | `[3, 7, 9]` |
| `inorder(9)` | 9 | Go right → `inorder(null)` → return | `[3, 7, 9]` |
| Back to `inorder(15)` | 15 | Push `15` | `[3, 7, 9, 15]` |
| `inorder(15)` | 15 | Go right → `inorder(20)` | — |
| `inorder(20)` | 20 | Go left → `inorder(null)` → return | — |
| `inorder(20)` | 20 | Push `20` | `[3, 7, 9, 15, 20]` |
| `inorder(20)` | 20 | Go right → `inorder(null)` → return | `[3, 7, 9, 15, 20]` |

**After constructor:** `arr = [3, 7, 9, 15, 20]`, `pointer = 0`

---

### Method Calls

| Call # | Method | `pointer` before | Action | Returns | `pointer` after |
|--------|--------|-----------------|--------|---------|----------------|
| 1 | `next()` | 0 | `arr[0] = 3`, pointer++ | **3** | 1 |
| 2 | `next()` | 1 | `arr[1] = 7`, pointer++ | **7** | 2 |
| 3 | `hasNext()` | 2 | `2 < 5`? | **true** | 2 |
| 4 | `next()` | 2 | `arr[2] = 9`, pointer++ | **9** | 3 |
| 5 | `hasNext()` | 3 | `3 < 5`? | **true** | 3 |
| 6 | `next()` | 3 | `arr[3] = 15`, pointer++ | **15** | 4 |
| 7 | `hasNext()` | 4 | `4 < 5`? | **true** | 4 |
| 8 | `next()` | 4 | `arr[4] = 20`, pointer++ | **20** | 5 |
| 9 | `hasNext()` | 5 | `5 < 5`? | **false** | 5 |

**Output:** `[null, 3, 7, true, 9, true, 15, true, 20, false]` ✅ **Matches expected!**

---

### Time and Space Complexity (Brute Force)

**Time Complexity:**
- **Constructor:** O(n) — we visit every node once during in-order traversal
- **`next()`:** O(1) — just array access and pointer increment
- **`hasNext()`:** O(1) — just a comparison

**Space Complexity: O(n)**
- We store the **entire** in-order traversal in an array → O(n)
- Recursion stack during construction → O(h) where h = height
- **Total:** O(n) dominates

**Why is this wasteful?**
- If the tree has 1 million nodes but we only call `next()` 5 times, we still store all 1 million values
- The follow-up asks for O(h) memory — we need a smarter approach!

---

---

## Optimized Approach: Controlled Recursion with Stack

### Why is the brute force slow on space?

The brute force stores ALL elements upfront. But the iterator is meant to be **lazy** — produce elements one at a time, on demand.

**The key insight:** In-order traversal naturally visits nodes in sorted order. If we could **pause** the traversal after each node and **resume** it when `next()` is called, we wouldn't need to store everything.

### How does a stack help?

A recursive in-order traversal uses the **call stack** implicitly. We can make this explicit with our own stack:

1. **"Go as far left as possible"** = push all left children onto the stack
2. **"Process current node"** = pop from stack → this is `next()`
3. **"Move to right child"** = after popping, push all left children of the right child

The stack always holds the **path from root to the current position's ancestor** — at most **h** nodes (height of the tree).

### Algorithm (Optimized)

```
class BSTIterator:
    constructor(root):
        this.stack = []
        pushAllLeft(root)       // push root and all its left descendants

    pushAllLeft(node):
        while node is not null:
            stack.push(node)
            node = node.left     // keep going left

    next():
        node = stack.pop()       // smallest unvisited node
        pushAllLeft(node.right)  // prepare for next calls
        return node.val

    hasNext():
        return stack.length > 0
```

### Why does this work?

Think about what the stack represents at any moment:

```
        7
       / \
      3   15
         /  \
        9   20

Initial stack (push all left from root):
Push 7, then go left → push 3, then go left → null, stop
Stack: [7, 3]  (3 is on top = smallest)
```

- The **top of the stack** is always the **next smallest unvisited node**
- After we pop a node, its **right subtree** might have smaller unvisited nodes, so we push all left children of its right child
- This simulates exactly what recursion does, but we control the pace!

### Code — Optimized (JavaScript)

```javascript
var BSTIterator = function(root) {
    this.stack = [];
    this.pushAllLeft(root);
};

BSTIterator.prototype.pushAllLeft = function(node) {
    while (node !== null) {
        this.stack.push(node);
        node = node.left;
    }
};

BSTIterator.prototype.next = function() {
    const node = this.stack.pop();
    this.pushAllLeft(node.right);
    return node.val;
};

BSTIterator.prototype.hasNext = function() {
    return this.stack.length > 0;
};
```

### Line-by-Line Code Explanation (Optimized)

| Line | What it does |
|------|-------------|
| `this.stack = []` | Initialize an empty stack to track nodes we still need to visit |
| `this.pushAllLeft(root)` | Push the root and all its left descendants onto the stack. This sets up the stack so the **smallest node** (leftmost) is on top |
| `while (node !== null)` | Keep going left until we hit null |
| `this.stack.push(node)` | Push the current node onto the stack — we'll process it later |
| `node = node.left` | Move to the left child — we want to reach the leftmost (smallest) node first |
| `const node = this.stack.pop()` | Pop the top node — this is the **next smallest** unvisited node in the BST |
| `this.pushAllLeft(node.right)` | The popped node's right subtree might contain the next elements. Push all left descendants of the right child to maintain the invariant |
| `return node.val` | Return the value of the popped node |
| `return this.stack.length > 0` | If stack is non-empty, there are more nodes to visit |

---

## Dry Run (Optimized): Example 1

```
        7
       / \
      3   15
         /  \
        9   20
```

### Constructor: `new BSTIterator(root)`

**`pushAllLeft(7)`:**

| Iteration | `node` | Action | Stack (top → bottom) |
|-----------|--------|--------|---------------------|
| 1 | 7 | Push 7, go left | `[7]` |
| 2 | 3 | Push 3, go left | `[7, 3]` |
| 3 | null | Stop | `[7, 3]` |

**After constructor:** Stack = `[7, 3]` (3 is on top — the smallest element!)

---

### Call 1: `next()` → should return **3**

| Step | Action | Details |
|------|--------|---------|
| Pop | `node = stack.pop()` | `node = 3`, Stack = `[7]` |
| Push right's lefts | `pushAllLeft(3.right)` | `3.right = null` → nothing pushed |
| Return | `return 3` | **Returns 3** ✅ |

**Stack after:** `[7]`

---

### Call 2: `next()` → should return **7**

| Step | Action | Details |
|------|--------|---------|
| Pop | `node = stack.pop()` | `node = 7`, Stack = `[]` |
| Push right's lefts | `pushAllLeft(7.right)` | `7.right = 15` → push 15 and its lefts |

**`pushAllLeft(15)`:**

| Iteration | `node` | Action | Stack |
|-----------|--------|--------|-------|
| 1 | 15 | Push 15, go left | `[15]` |
| 2 | 9 | Push 9, go left | `[15, 9]` |
| 3 | null | Stop | `[15, 9]` |

| Return | `return 7` | **Returns 7** ✅ |

**Stack after:** `[15, 9]`

---

### Call 3: `hasNext()` → should return **true**

| Step | Action | Details |
|------|--------|---------|
| Check | `stack.length > 0` | `2 > 0`? **true** ✅ |

---

### Call 4: `next()` → should return **9**

| Step | Action | Details |
|------|--------|---------|
| Pop | `node = stack.pop()` | `node = 9`, Stack = `[15]` |
| Push right's lefts | `pushAllLeft(9.right)` | `9.right = null` → nothing pushed |
| Return | `return 9` | **Returns 9** ✅ |

**Stack after:** `[15]`

---

### Call 5: `hasNext()` → should return **true**

| Step | Action | Details |
|------|--------|---------|
| Check | `stack.length > 0` | `1 > 0`? **true** ✅ |

---

### Call 6: `next()` → should return **15**

| Step | Action | Details |
|------|--------|---------|
| Pop | `node = stack.pop()` | `node = 15`, Stack = `[]` |
| Push right's lefts | `pushAllLeft(15.right)` | `15.right = 20` → push 20 and its lefts |

**`pushAllLeft(20)`:**

| Iteration | `node` | Action | Stack |
|-----------|--------|--------|-------|
| 1 | 20 | Push 20, go left | `[20]` |
| 2 | null | Stop | `[20]` |

| Return | `return 15` | **Returns 15** ✅ |

**Stack after:** `[20]`

---

### Call 7: `hasNext()` → should return **true**

| Step | Action | Details |
|------|--------|---------|
| Check | `stack.length > 0` | `1 > 0`? **true** ✅ |

---

### Call 8: `next()` → should return **20**

| Step | Action | Details |
|------|--------|---------|
| Pop | `node = stack.pop()` | `node = 20`, Stack = `[]` |
| Push right's lefts | `pushAllLeft(20.right)` | `20.right = null` → nothing pushed |
| Return | `return 20` | **Returns 20** ✅ |

**Stack after:** `[]`

---

### Call 9: `hasNext()` → should return **false**

| Step | Action | Details |
|------|--------|---------|
| Check | `stack.length > 0` | `0 > 0`? **false** ✅ |

---

### Full Output Trace

| Call | Method | Returns | Stack after |
|------|--------|---------|-------------|
| Constructor | `BSTIterator(root)` | `null` | `[7, 3]` |
| 1 | `next()` | **3** | `[7]` |
| 2 | `next()` | **7** | `[15, 9]` |
| 3 | `hasNext()` | **true** | `[15, 9]` |
| 4 | `next()` | **9** | `[15]` |
| 5 | `hasNext()` | **true** | `[15]` |
| 6 | `next()` | **15** | `[20]` |
| 7 | `hasNext()` | **true** | `[20]` |
| 8 | `next()` | **20** | `[]` |
| 9 | `hasNext()` | **false** | `[]` |

**Output:** `[null, 3, 7, true, 9, true, 15, true, 20, false]` ✅ **Matches expected!**

---

### Why the stack never exceeds O(h) in size

Let's trace the **maximum stack size** at each moment:

```
        7           height = 2
       / \
      3   15
         /  \
        9   20
```

| Moment | Stack contents | Size | Comment |
|--------|---------------|------|---------|
| After constructor | `[7, 3]` | 2 | Path from root to leftmost |
| After pop 3 | `[7]` | 1 | |
| After pop 7, push 15→9 | `[15, 9]` | 2 | New path from 15 to its leftmost |
| After pop 9 | `[15]` | 1 | |
| After pop 15, push 20 | `[20]` | 1 | |
| After pop 20 | `[]` | 0 | Done |

**Maximum stack size = 2 = height of tree!**

The stack holds at most one **root-to-leaf path segment** at any time. In a balanced tree with n nodes, height h = log(n), so the stack uses only O(log n) space.

---

### Time and Space Complexity (Optimized)

**Time Complexity:**
- **Constructor:** O(h) — we push at most h nodes (the leftmost path)
- **`next()`:** **Amortized O(1)** — explained below
- **`hasNext()`:** O(1) — just check stack size

**Why is `next()` amortized O(1)?**

Each node in the tree is pushed onto the stack **exactly once** and popped **exactly once** across ALL `next()` calls:

- **Total pushes across all calls:** n (every node gets pushed once)
- **Total pops across all calls:** n (every node gets popped once)
- **Total `next()` calls:** n (one per node)
- **Average work per `next()` call:** (n pushes + n pops) / n calls = **O(1)**

Even though a single `next()` might push multiple nodes (when moving to a right subtree), it's "paying forward" for future calls that will be O(1).

> [!TIP]
> **Amortized O(1)** means that while individual calls might take O(h) in the worst case, when you average over ALL calls, each one takes O(1). Think of it like a prepaid card — some calls "deposit" work for future calls.

**Space Complexity: O(h)**
- The stack holds at most **h** nodes at any time (one path from root to a leaf)
- **Best case (balanced tree):** h = log n → O(log n)
- **Worst case (skewed tree):** h = n → O(n)

---

## Why is the Optimized Approach Better?

| Aspect | Brute Force | Optimized (Stack) |
|--------|-------------|-------------------|
| **Constructor** | O(n) — traverses entire tree | O(h) — only pushes leftmost path |
| **`next()`** | O(1) | Amortized O(1) |
| **`hasNext()`** | O(1) | O(1) |
| **Space** | O(n) — stores all elements | **O(h)** — only stores one path |
| **Lazy?** | No — computes everything upfront | **Yes** — produces elements on demand |

The optimized approach is better because:
1. It uses **O(h) space** instead of O(n) — huge savings for balanced trees (O(log n) vs O(n))
2. It's **lazy** — if you only need the first few elements, you don't traverse the entire tree
3. It satisfies the **follow-up requirement** of O(1) average time and O(h) space

---

## Complexity Comparison

| Aspect | Brute Force | Optimized (Stack) |
|--------|-------------|-------------------|
| **Constructor Time** | O(n) | O(h) |
| **`next()` Time** | O(1) | Amortized O(1) |
| **`hasNext()` Time** | O(1) | O(1) |
| **Space** | O(n) | O(h) |
| **Eager vs Lazy** | Eager (all upfront) | Lazy (on demand) |

> Where `n` = total number of nodes, `h` = height of the tree.
> For a balanced BST: h = O(log n). For a skewed BST: h = O(n).

---

## Summary

| Concept | Explanation |
|---------|-------------|
| **Problem** | Iterate through BST elements in sorted (in-order) order, one at a time |
| **Brute Force** | Flatten entire tree into sorted array upfront, use pointer → O(n) space |
| **Optimized** | Use stack to simulate in-order traversal on demand → O(h) space |
| **Key trick** | `pushAllLeft()` — always push leftmost path to keep smallest on top of stack |
| **Amortized O(1)** | Each node is pushed/popped exactly once across all `next()` calls |
| **When to use which** | Brute force if you need random access; stack approach for true iteration |