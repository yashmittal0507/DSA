# Symmetric Tree

## Problem Statement
Given the root of a binary tree, check whether it is a mirror of itself (i.e., symmetric around its center).

**Example 1:**
```
    1
   / \
  2   2
 / \ / \
3  4 4  3
```
Output: true

**Example 2:**
```
    1
   / \
  2   2
   \   \
   3    3
```
Output: false

---

## Understanding the Problem

A tree is symmetric if:
1. The left subtree is a mirror reflection of the right subtree
2. This means:
   - The root's left child value = root's right child value
   - The left child's left subtree mirrors the right child's right subtree
   - The left child's right subtree mirrors the right child's left subtree

**Key Insight:** We need to compare two trees simultaneously - the left and right subtrees of the root.

---

## Building Intuition with Example

Let's use Example 1 to build our approach:
```
    1
   / \
  2   2
 / \ / \
3  4 4  3
```

**Step-by-step thinking:**
1. Start at root (1). We need to check if left subtree (rooted at left 2) mirrors right subtree (rooted at right 2)
2. For symmetry, we compare:
   - Left's left child (3) with Right's right child (3) ✓
   - Left's right child (4) with Right's left child (4) ✓
3. Notice the pattern: we're comparing nodes in a "mirror" fashion
4. This suggests we need TWO pointers moving in opposite directions

**Why it works:**
- For a tree to be symmetric, when we go LEFT on one side, we must go RIGHT on the other side
- When we go RIGHT on one side, we must go LEFT on the other side
- Values at mirror positions must be equal

---

## Approach 1: Recursive (Top-Down)

### Algorithm
1. Create a helper function that takes two nodes (left and right)
2. Base cases:
   - If both nodes are null → symmetric (return true)
   - If one is null and other isn't → not symmetric (return false)
   - If values are different → not symmetric (return false)
3. Recursively check:
   - left's left child with right's right child
   - left's right child with right's left child
4. Both recursive calls must return true for symmetry

### Brute Force Solution (Recursive)

**Approach:** Check every node pair recursively without any optimization.

```javascript
var isSymmetric = function(root) {
    // If tree is empty, it's symmetric
    if (root === null) return true;
    
    // Helper function to check if two trees are mirrors
    function isMirror(left, right) {
        // Both nodes are null - symmetric at this level
        if (left === null && right === null) return true;
        
        // One node is null, other isn't - not symmetric
        if (left === null || right === null) return false;
        
        // Values don't match - not symmetric
        if (left.val !== right.val) return false;
        
        // Recursively check:
        // 1. left's left with right's right
        // 2. left's right with right's left
        // Both must be true for symmetry
        return isMirror(left.left, right.right) && isMirror(left.right, right.left);
    }
    
    // Start checking from root's left and right children
    return isMirror(root.left, root.right);
};
```

**Line-by-line Explanation:**

- **Line 2:** Check if the tree is empty. An empty tree is considered symmetric.
- **Line 5:** Define a helper function `isMirror` that takes two nodes to compare.
- **Line 7:** Base case 1: If both nodes are null, they are mirrors of each other (both empty).
- **Line 10:** Base case 2: If only one node is null, they cannot be mirrors.
- **Line 13:** Base case 3: If the values of the two nodes are different, they are not mirrors.
- **Line 19:** Recursive case: Check if left's left subtree mirrors right's right subtree AND left's right subtree mirrors right's left subtree.
- **Line 23:** Start the comparison with root's left and right children.

**Time Complexity:** O(n)
- We visit each node exactly once
- n = total number of nodes in the tree
- Each node is compared once in the recursion

**Space Complexity:** O(h)
- h = height of the tree
- Space is used by the recursion call stack
- In worst case (skewed tree): O(n)
- In best case (balanced tree): O(log n)
- We store function calls on the stack for each level of the tree

---

### Dry Run (Recursive Brute Force) - Example 1

**Input Tree:**
```
    1
   / \
  2   2
 / \ / \
3  4 4  3
```

**Execution Trace:**

```
Call 1: isSymmetric(root=1)
  - root is not null
  - Call isMirror(root.left=2, root.right=2)

Call 2: isMirror(left=2, right=2)
  - left is not null, right is not null
  - left.val (2) === right.val (2) ✓
  - Call isMirror(left.left=3, right.right=3) [Call 3]
  - Call isMirror(left.right=4, right.left=4) [Call 4]
  - Return: Call 3 result && Call 4 result

Call 3: isMirror(left=3, right=3)
  - left is not null, right is not null
  - left.val (3) === right.val (3) ✓
  - Call isMirror(left.left=null, right.right=null) [Call 5]
  - Call isMirror(left.right=null, right.left=null) [Call 6]
  - Return: Call 5 result && Call 6 result

Call 5: isMirror(left=null, right=null)
  - Both are null
  - Return: true

Call 6: isMirror(left=null, right=null)
  - Both are null
  - Return: true

Back to Call 3:
  - Return: true && true = true

Call 4: isMirror(left=4, right=4)
  - left is not null, right is not null
  - left.val (4) === right.val (4) ✓
  - Call isMirror(left.left=null, right.right=null) [Call 7]
  - Call isMirror(left.right=null, right.left=null) [Call 8]
  - Return: Call 7 result && Call 8 result

Call 7: isMirror(left=null, right=null)
  - Both are null
  - Return: true

Call 8: isMirror(left=null, right=null)
  - Both are null
  - Return: true

Back to Call 4:
  - Return: true && true = true

Back to Call 2:
  - Return: true && true = true

Back to Call 1:
  - Return: true

Final Output: true
```

---

### Dry Run (Recursive Brute Force) - Example 2

**Input Tree:**
```
    1
   / \
  2   2
   \   \
   3    3
```

**Execution Trace:**

```
Call 1: isSymmetric(root=1)
  - root is not null
  - Call isMirror(root.left=2, root.right=2)

Call 2: isMirror(left=2, right=2)
  - left is not null, right is not null
  - left.val (2) === right.val (2) ✓
  - Call isMirror(left.left=null, right.right=3) [Call 3]
  - (We'll evaluate Call 3 first)

Call 3: isMirror(left=null, right=3)
  - left is null, but right is not null
  - Return: false

Back to Call 2:
  - First recursive call returned false
  - Due to && operator, no need to evaluate second call
  - Return: false

Back to Call 1:
  - Return: false

Final Output: false
```

**Why it failed:** The left child of left 2 is null, but the right child of right 2 is 3. They don't mirror each other.

---

## Optimized Solution (Recursive - Top-Down)

**Key Optimization:** The brute force solution is already optimal for the recursive approach. However, we can make it slightly cleaner by combining conditions.

```javascript
var isSymmetric = function(root) {
    // Helper function to check mirror property
    function isMirror(left, right) {
        // Both null - symmetric
        if (!left && !right) return true;
        
        // One null or values different - not symmetric
        if (!left || !right || left.val !== right.val) return false;
        
        // Check mirror: left's left with right's right, left's right with right's left
        return isMirror(left.left, right.right) && isMirror(left.right, right.left);
    }
    
    // Start comparison from root's children
    return isMirror(root?.left, root?.right);
};
```

**Line-by-line Explanation:**

- **Line 3:** Define helper function to check if two subtrees are mirrors.
- **Line 5:** If both nodes are null, they are symmetric (base case).
- **Line 8:** Combined condition: if one is null OR values are different, return false. This combines three checks in one line.
- **Line 11:** Recursively check the mirror property: left's left with right's right AND left's right with right's left.
- **Line 15:** Use optional chaining (?.) to safely access left and right children even if root is null.

**Time Complexity:** O(n)
- Same as brute force
- We visit each node exactly once
- n = total number of nodes

**Space Complexity:** O(h)
- Same as brute force
- h = height of tree (recursion stack depth)
- Worst case: O(n) for skewed tree
- Best case: O(log n) for balanced tree

**Why this is "optimized":**
- Fewer lines of code (more concise)
- Combined null checks reduce redundant comparisons
- Early termination with combined OR condition
- Same time/space complexity but cleaner implementation

---

### Dry Run (Optimized Recursive) - Example 1

**Input Tree:**
```
    1
   / \
  2   2
 / \ / \
3  4 4  3
```

**Execution Trace:**

```
Call 1: isSymmetric(root=1)
  - Call isMirror(root.left=2, root.right=2)

Call 2: isMirror(left=2, right=2)
  - left=2, right=2 (both not null)
  - left.val (2) === right.val (2) ✓
  - Proceed to recursive calls
  - Call isMirror(2.left=3, 2.right=3) [Call 3]
  - Call isMirror(2.right=4, 2.left=4) [Call 4]

Call 3: isMirror(left=3, right=3)
  - left=3, right=3 (both not null)
  - left.val (3) === right.val (3) ✓
  - Call isMirror(3.left=null, 3.right=null) [Call 5]
  - Call isMirror(3.right=null, 3.left=null) [Call 6]

Call 5: isMirror(left=null, right=null)
  - Both null → Return true

Call 6: isMirror(left=null, right=null)
  - Both null → Return true

Back to Call 3: true && true = true

Call 4: isMirror(left=4, right=4)
  - left=4, right=4 (both not null)
  - left.val (4) === right.val (4) ✓
  - Call isMirror(4.left=null, 4.right=null) [Call 7]
  - Call isMirror(4.right=null, 4.left=null) [Call 8]

Call 7: isMirror(left=null, right=null)
  - Both null → Return true

Call 8: isMirror(left=null, right=null)
  - Both null → Return true

Back to Call 4: true && true = true

Back to Call 2: true && true = true

Back to Call 1: Return true

Final Output: true
```

---

### Dry Run (Optimized Recursive) - Example 2

**Input Tree:**
```
    1
   / \
  2   2
   \   \
   3    3
```

**Execution Trace:**

```
Call 1: isSymmetric(root=1)
  - Call isMirror(root.left=2, root.right=2)

Call 2: isMirror(left=2, right=2)
  - left=2, right=2 (both not null)
  - left.val (2) === right.val (2) ✓
  - Call isMirror(2.left=null, 2.right=3) [Call 3]

Call 3: isMirror(left=null, right=3)
  - left is null, right is not null
  - Condition: !left || !right evaluates to true
  - Return false immediately

Back to Call 2:
  - First recursive call returned false
  - Due to && operator, result is false
  - Return false

Back to Call 1: Return false

Final Output: false
```

**Explanation:** At Call 3, we detect asymmetry immediately because left child of left 2 is null while right child of right 2 is 3.

---

## Approach 2: Iterative (Using Queue - BFS)

### Algorithm
1. Use a queue to store pairs of nodes to compare
2. Initially add root's left and right children
3. While queue is not empty:
   - Dequeue two nodes
   - Check if they are mirrors (same value, null checks)
   - Enqueue their children in mirror order:
     - left's left with right's right
     - left's right with right's left
4. If all checks pass, tree is symmetric

### Brute Force Solution (Iterative)

**Approach:** Use BFS with a queue to check symmetry level by level.

```javascript
var isSymmetric = function(root) {
    // Empty tree is symmetric
    if (root === null) return true;
    
    // Initialize queue with root's children
    const queue = [];
    queue.push(root.left);
    queue.push(root.right);
    
    // Process pairs of nodes
    while (queue.length > 0) {
        // Dequeue two nodes to compare
        const left = queue.shift();
        const right = queue.shift();
        
        // Both null - continue to next pair
        if (left === null && right === null) continue;
        
        // One null or values different - not symmetric
        if (left === null || right === null) return false;
        if (left.val !== right.val) return false;
        
        // Enqueue children in mirror order
        // left's left should mirror right's right
        queue.push(left.left);
        queue.push(right.right);
        
        // left's right should mirror right's left
        queue.push(left.right);
        queue.push(right.left);
    }
    
    // All checks passed
    return true;
};
```

**Line-by-line Explanation:**

- **Line 2:** Check if tree is empty. Empty tree is symmetric.
- **Line 6-8:** Initialize queue and add root's left and right children as the first pair to compare.
- **Line 11:** Process pairs of nodes until queue is empty.
- **Line 13-14:** Dequeue two nodes at a time (they form a pair to compare).
- **Line 17:** If both nodes are null, they are symmetric at this position, continue to next pair.
- **Line 20:** If only one is null, asymmetric - return false.
- **Line 21:** If values are different, asymmetric - return false.
- **Line 25-26:** Enqueue left's left child with right's right child (they should mirror).
- **Line 29-30:** Enqueue left's right child with right's left child (they should mirror).
- **Line 34:** If we've processed all pairs without finding asymmetry, return true.

**Time Complexity:** O(n)
- We visit each node exactly once
- Each node is enqueued and dequeued once
- n = total number of nodes in the tree

**Space Complexity:** O(w)
- w = maximum width of the tree
- In worst case (complete binary tree), the last level has n/2 nodes
- So space complexity is O(n) in worst case
- The queue stores nodes level by level
- At any point, queue contains at most all nodes of one level

---

### Dry Run (Iterative Brute Force) - Example 1

**Input Tree:**
```
    1
   / \
  2   2
 / \ / \
3  4 4  3
```

**Execution Trace:**

```
Initialization:
  queue = [2(left), 2(right)]

Iteration 1:
  Dequeue: left=2, right=2
  - Both not null ✓
  - left.val (2) === right.val (2) ✓
  - Enqueue: left.left=3, right.right=3
  - Enqueue: left.right=4, right.left=4
  queue = [3, 3, 4, 4]

Iteration 2:
  Dequeue: left=3, right=3
  - Both not null ✓
  - left.val (3) === right.val (3) ✓
  - Enqueue: left.left=null, right.right=null
  - Enqueue: left.right=null, right.left=null
  queue = [4, 4, null, null, null, null]

Iteration 3:
  Dequeue: left=4, right=4
  - Both not null ✓
  - left.val (4) === right.val (4) ✓
  - Enqueue: left.left=null, right.right=null
  - Enqueue: left.right=null, right.left=null
  queue = [null, null, null, null, null, null, null, null]

Iteration 4:
  Dequeue: left=null, right=null
  - Both null, continue
  queue = [null, null, null, null, null, null]

Iteration 5:
  Dequeue: left=null, right=null
  - Both null, continue
  queue = [null, null, null, null]

Iteration 6:
  Dequeue: left=null, right=null
  - Both null, continue
  queue = [null, null]

Iteration 7:
  Dequeue: left=null, right=null
  - Both null, continue
  queue = []

Queue is empty, all checks passed
Return: true
```

---

### Dry Run (Iterative Brute Force) - Example 2

**Input Tree:**
```
    1
   / \
  2   2
   \   \
   3    3
```

**Execution Trace:**

```
Initialization:
  queue = [2(left), 2(right)]

Iteration 1:
  Dequeue: left=2, right=2
  - Both not null ✓
  - left.val (2) === right.val (2) ✓
  - Enqueue: left.left=null, right.right=3
  - Enqueue: left.right=3, right.left=null
  queue = [null, 3, 3, null]

Iteration 2:
  Dequeue: left=null, right=3
  - left is null, right is not null
  - Return: false

Final Output: false
```

**Explanation:** In iteration 2, we dequeue null and 3. Since one is null and the other isn't, the tree is not symmetric.

---

## Optimized Solution (Iterative)

**Key Optimization:** Combine null checks and use more concise logic.

```javascript
var isSymmetric = function(root) {
    // Use queue for BFS traversal
    const queue = [root?.left, root?.right];
    
    while (queue.length > 0) {
        // Dequeue pair of nodes
        const left = queue.shift();
        const right = queue.shift();
        
        // Both null - symmetric at this position
        if (!left && !right) continue;
        
        // One null or values different - not symmetric
        if (!left || !right || left.val !== right.val) return false;
        
        // Enqueue children in mirror order
        queue.push(left.left, right.right, left.right, right.left);
    }
    
    return true;
};
```

**Line-by-line Explanation:**

- **Line 3:** Initialize queue with root's children using optional chaining (handles null root).
- **Line 5:** Process pairs until queue is empty.
- **Line 7-8:** Dequeue two nodes to compare.
- **Line 11:** If both are null, they're symmetric at this position, continue.
- **Line 14:** Combined check: if one is null OR values differ, return false immediately.
- **Line 17:** Enqueue all four children in one line in mirror order: (left.left, right.right), (left.right, right.left).
- **Line 20:** All pairs checked successfully, return true.

**Important Note: Why `continue` instead of `return true` at Line 11?**

When we encounter two null nodes (`!left && !right`), it means **that particular pair** is symmetric, but we **cannot return true immediately** because:

1. **`continue`** - Skips to the next iteration, checking the **next pair** in the queue
2. **`return true`** - Would **exit the entire function**, incorrectly claiming the whole tree is symmetric

**Example showing why this matters:**
```
    1
   / \
  2   2
 /     \
3       3
```

Execution trace:
```
Iteration 1: Dequeue (2, 2)
  - Values match ✓
  - Push: [null, null, 3, 3]

Iteration 2: Dequeue (null, null)
  - Both null
  - If we "return true" → WRONG! We haven't checked (3, 3) yet
  - With "continue" → Moves to next iteration ✓

Iteration 3: Dequeue (3, 3)
  - Values match ✓
  - Continues checking...
```

The `return true` at the end only executes **after the while loop completes**, meaning we've successfully verified **every single pair** in the queue without finding asymmetry.

**Time Complexity:** O(n)
- Same as brute force
- Visit each node exactly once
- n = total number of nodes

**Space Complexity:** O(w)
- Same as brute force
- w = maximum width of tree
- Worst case: O(n) for complete binary tree
- Queue stores nodes level by level

**Why this is "optimized":**
- More concise code
- Combined conditions reduce redundant checks
- Single push operation for all children
- Same complexity but cleaner implementation

---

### Dry Run (Optimized Iterative) - Example 1

**Input Tree:**
```
    1
   / \
  2   2
 / \ / \
3  4 4  3
```

**Execution Trace:**

```
Initialization:
  queue = [2(left), 2(right)]

Iteration 1:
  Dequeue: left=2, right=2
  - Both not null, values equal (2 === 2) ✓
  - Push: [3, 3, 4, 4]
  queue = [3, 3, 4, 4]

Iteration 2:
  Dequeue: left=3, right=3
  - Both not null, values equal (3 === 3) ✓
  - Push: [null, null, null, null]
  queue = [4, 4, null, null, null, null]

Iteration 3:
  Dequeue: left=4, right=4
  - Both not null, values equal (4 === 4) ✓
  - Push: [null, null, null, null]
  queue = [null, null, null, null, null, null, null, null]

Iteration 4:
  Dequeue: left=null, right=null
  - Both null, continue
  queue = [null, null, null, null, null, null]

Iteration 5:
  Dequeue: left=null, right=null
  - Both null, continue
  queue = [null, null, null, null]

Iteration 6:
  Dequeue: left=null, right=null
  - Both null, continue
  queue = [null, null]

Iteration 7:
  Dequeue: left=null, right=null
  - Both null, continue
  queue = []

Queue empty, return true
```

---

### Dry Run (Optimized Iterative) - Example 2

**Input Tree:**
```
    1
   / \
  2   2
   \   \
   3    3
```

**Execution Trace:**

```
Initialization:
  queue = [2(left), 2(right)]

Iteration 1:
  Dequeue: left=2, right=2
  - Both not null, values equal (2 === 2) ✓
  - Push: [null, 3, 3, null]
  queue = [null, 3, 3, null]

Iteration 2:
  Dequeue: left=null, right=3
  - Condition: !left || !right evaluates to true
  - Return false immediately

Final Output: false
```

**Explanation:** Asymmetry detected when comparing null with 3.

---

## Summary

### When to Use Each Approach:

1. **Recursive (Top-Down):**
   - Cleaner, more intuitive code
   - Natural fit for tree problems
   - Good for interviews (easier to explain)
   - Cons: Stack overflow risk for very deep trees

2. **Iterative (BFS):**
   - No recursion stack overflow risk
   - Better for very deep trees
   - Explicit control over traversal
   - Cons: Slightly more code, less intuitive

### Key Takeaways:
- Both approaches have same time complexity O(n)
- Recursive uses O(h) space (height), Iterative uses O(w) space (width)
- The core idea is comparing nodes in "mirror" positions
- Always check: null conditions, value equality, and mirror structure
