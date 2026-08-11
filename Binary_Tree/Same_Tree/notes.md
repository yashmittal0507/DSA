# Same Tree

## Problem Statement
Given the roots of two binary trees `p` and `q`, write a function to check if they are the same or not.

Two binary trees are considered the same if they are structurally identical, and the nodes have the same value.

**Example 1:**
```
Input: p = [1,2,3], q = [1,2,3]
Output: true
```

**Example 2:**
```
Input: p = [1,2], q = [1,null,2]
Output: false
```

**Example 3:**
```
Input: p = [1,2,1], q = [1,1,2]
Output: false
```

---

## Understanding the Problem

### What does "same tree" mean?
Two trees are the same if:
1. **Structure is identical** - nodes are in the same positions
2. **Values are identical** - corresponding nodes have the same values

### Key Observations
- If both trees are empty (null), they are the same
- If one tree is empty and the other is not, they are different
- If both trees have nodes, we need to check:
  - Current node values match
  - Left subtrees are the same
  - Right subtrees are the same

---

## Building Intuition with Example

Let's use Example 1: p = [1,2,3], q = [1,2,3]

```
Tree p:          Tree q:
    1               1
   / \             / \
  2   3           2   3
```

**Step-by-step thinking:**
1. Start at roots: p.val = 1, q.val = 1 ✓ (match)
2. Check left children: p.left.val = 2, q.left.val = 2 ✓ (match)
3. Check right children: p.right.val = 3, q.right.val = 3 ✓ (match)
4. For node 2: both left and right children are null ✓ (match)
5. For node 3: both left and right children are null ✓ (match)

**Conclusion:** Trees are the same!

Now Example 2: p = [1,2], q = [1,null,2]

```
Tree p:          Tree q:
    1               1
   /                 \
  2                   2
```

**Step-by-step thinking:**
1. Start at roots: p.val = 1, q.val = 1 ✓ (match)
2. Check left children: p.left.val = 2, q.left = null ✗ (mismatch!)

**Conclusion:** Trees are different!

**Key Insight:** We can solve this recursively! At each node, check if current nodes match AND left subtrees match AND right subtrees match.

---

## Approach 1: Brute Force (Recursive DFS)

### Algorithm
1. **Base Cases:**
   - If both nodes are null → return true (both empty trees are same)
   - If one is null and other is not → return false (different structure)
   
2. **Recursive Cases:**
   - Check if current node values are equal
   - Recursively check if left subtrees are the same
   - Recursively check if right subtrees are the same
   - Return true only if all three conditions are true

### Implementation (JavaScript)

```javascript
function isSameTree(p, q) {
    // Base case 1: Both nodes are null - trees are same at this point
    if (p === null && q === null) {
        return true;
    }
    
    // Base case 2: One node is null, other is not - trees are different
    if (p === null || q === null) {
        return false;
    }
    
    // Recursive case: Check current values and recurse on children
    // Current nodes must have same value
    if (p.val !== q.val) {
        return false;
    }
    
    // Recursively check left subtree
    const leftSame = isSameTree(p.left, q.left);
    
    // Recursively check right subtree
    const rightSame = isSameTree(p.right, q.right);
    
    // Trees are same only if both subtrees are same
    return leftSame && rightSame;
}
```

### Line-by-Line Explanation

```javascript
function isSameTree(p, q) {
```
- Define function that takes two tree roots as parameters

```javascript
    if (p === null && q === null) {
        return true;
    }
```
- If both nodes are null, we've reached the end of both trees at the same position
- This means the trees are identical at this branch, so return true

```javascript
    if (p === null || q === null) {
        return false;
    }
```
- If only one node is null (but not both, since we checked that above)
- This means one tree has a node where the other doesn't
- Trees have different structures, so return false

```javascript
    if (p.val !== q.val) {
        return false;
    }
```
- Both nodes exist (not null), so check if their values match
- If values are different, trees are not the same, return false

```javascript
    const leftSame = isSameTree(p.left, q.left);
```
- Recursively check if the left subtrees of both nodes are the same
- Store the result in leftSame variable

```javascript
    const rightSame = isSameTree(p.right, q.right);
```
- Recursively check if the right subtrees of both nodes are the same
- Store the result in rightSame variable

```javascript
    return leftSame && rightSame;
```
- Return true only if both left and right subtrees are the same
- If either subtree is different, return false

### Dry Run - Example 1: p = [1,2,3], q = [1,2,3]

```
Tree p:          Tree q:
    1               1
   / \             / \
  2   3           2   3
```

**Call Stack Visualization:**

```
Call 1: isSameTree(p=1, q=1)
  ├─ p=1, q=1 (both not null)
  ├─ p.val=1, q.val=1 (values match ✓)
  ├─ Call 2: isSameTree(p.left=2, q.left=2)
  │   ├─ p=2, q=2 (both not null)
  │   ├─ p.val=2, q.val=2 (values match ✓)
  │   ├─ Call 3: isSameTree(p.left=null, q.left=null)
  │   │   └─ Both null → return true
  │   ├─ leftSame = true
  │   ├─ Call 4: isSameTree(p.right=null, q.right=null)
  │   │   └─ Both null → return true
  │   ├─ rightSame = true
  │   └─ return true && true = true
  ├─ leftSame = true
  ├─ Call 5: isSameTree(p.right=3, q.right=3)
  │   ├─ p=3, q=3 (both not null)
  │   ├─ p.val=3, q.val=3 (values match ✓)
  │   ├─ Call 6: isSameTree(p.left=null, q.left=null)
  │   │   └─ Both null → return true
  │   ├─ leftSame = true
  │   ├─ Call 7: isSameTree(p.right=null, q.right=null)
  │   │   └─ Both null → return true
  │   ├─ rightSame = true
  │   └─ return true && true = true
  ├─ rightSame = true
  └─ return true && true = true
```

**Final Result: true** ✓

### Dry Run - Example 2: p = [1,2], q = [1,null,2]

```
Tree p:          Tree q:
    1               1
   /                 \
  2                   2
```

**Call Stack Visualization:**

```
Call 1: isSameTree(p=1, q=1)
  ├─ p=1, q=1 (both not null)
  ├─ p.val=1, q.val=1 (values match ✓)
  ├─ Call 2: isSameTree(p.left=2, q.left=null)
  │   ├─ p=2, q=null (one is null, one is not)
  │   └─ return false ✗
  ├─ leftSame = false
  └─ return false (no need to check right since left already failed)
```

**Final Result: false** ✓

### Dry Run - Example 3: p = [1,2,1], q = [1,1,2]

```
Tree p:          Tree q:
    1               1
   / \             / \
  2   1           1   2
```

**Call Stack Visualization:**

```
Call 1: isSameTree(p=1, q=1)
  ├─ p=1, q=1 (both not null)
  ├─ p.val=1, q.val=1 (values match ✓)
  ├─ Call 2: isSameTree(p.left=2, q.left=1)
  │   ├─ p=2, q=1 (both not null)
  │   ├─ p.val=2, q.val=1 (values DON'T match ✗)
  │   └─ return false
  ├─ leftSame = false
  └─ return false (no need to check right since left already failed)
```

**Final Result: false** ✓

### Time Complexity: O(min(n, m))
**Where n = number of nodes in tree p, m = number of nodes in tree q**

**Explanation:**
- We visit each node in both trees at most once
- In the worst case (when trees are identical), we visit all nodes in both trees
- If trees are identical and have n nodes each, we visit n nodes
- If trees differ, we stop early when we find the first mismatch
- The algorithm visits at most min(n, m) nodes because if one tree is smaller, we'll detect the difference when we reach the end of the smaller tree

**Why min(n, m)?**
- If tree p has 5 nodes and tree q has 3 nodes, we'll detect the difference by the time we've checked 3 nodes (when q runs out of nodes)
- We can't visit more nodes than the smaller tree has

### Space Complexity: O(min(h₁, h₂))
**Where h₁ = height of tree p, h₂ = height of tree q**

**Explanation:**
- Space is used by the recursive call stack
- The maximum depth of recursion equals the height of the tree
- In the worst case, we recurse down to the leaf level
- If one tree is shorter, recursion stops at that tree's height
- For a balanced tree: height = log(n), so space = O(log n)
- For a skewed tree: height = n, so space = O(n)

**Why min(h₁, h₂)?**
- If tree p has height 10 and tree q has height 5, we'll detect the difference by depth 5
- The recursion can't go deeper than the shorter tree's height

---

## Approach 2: Optimized Solution (Top-Down Recursive - Cleaner Code)

### Algorithm
Same as brute force, but with more concise code. The logic is identical, just written more elegantly.

### Implementation (JavaScript)

```javascript
function isSameTree(p, q) {
    // Base case: both null - same tree
    if (p === null && q === null) return true;
    
    // Base case: one null, one not - different trees
    if (p === null || q === null) return false;
    
    // Recursive case: check value and both subtrees in one return
    return p.val === q.val && 
           isSameTree(p.left, q.left) && 
           isSameTree(p.right, q.right);
}
```

### Line-by-Line Explanation

```javascript
function isSameTree(p, q) {
```
- Define function that takes two tree roots as parameters

```javascript
    if (p === null && q === null) return true;
```
- If both nodes are null, we've reached the end of both trees at the same position
- Trees are identical at this branch, return true

```javascript
    if (p === null || q === null) return false;
```
- If only one node is null (one tree has a node, the other doesn't)
- Trees have different structures, return false

```javascript
    return p.val === q.val && 
           isSameTree(p.left, q.left) && 
           isSameTree(p.right, q.right);
```
- Check three conditions simultaneously using AND operator:
  1. `p.val === q.val` - current node values must match
  2. `isSameTree(p.left, q.left)` - left subtrees must be the same
  3. `isSameTree(p.right, q.right)` - right subtrees must be the same
- Return true only if ALL three conditions are true
- Due to short-circuit evaluation, if any condition fails, remaining checks are skipped

### Dry Run - Example 1: p = [1,2,3], q = [1,2,3]

```
Tree p:          Tree q:
    1               1
   / \             / \
  2   3           2   3
```

**Detailed Iteration:**

**Iteration 1:** isSameTree(p=1, q=1)
- Check: p === null && q === null? → false (both are nodes)
- Check: p === null || q === null? → false (neither is null)
- Evaluate: p.val === q.val → 1 === 1 → true ✓
- Need to check: isSameTree(p.left=2, q.left=2)

**Iteration 2:** isSameTree(p=2, q=2)
- Check: p === null && q === null? → false (both are nodes)
- Check: p === null || q === null? → false (neither is null)
- Evaluate: p.val === q.val → 2 === 2 → true ✓
- Need to check: isSameTree(p.left=null, q.left=null)

**Iteration 3:** isSameTree(p=null, q=null)
- Check: p === null && q === null? → true ✓
- Return: true
- Back to Iteration 2

**Iteration 2 (continued):**
- Left subtree result: true ✓
- Need to check: isSameTree(p.right=null, q.right=null)

**Iteration 4:** isSameTree(p=null, q=null)
- Check: p === null && q === null? → true ✓
- Return: true
- Back to Iteration 2

**Iteration 2 (final):**
- p.val === q.val → true
- Left subtree → true
- Right subtree → true
- Return: true && true && true = true
- Back to Iteration 1

**Iteration 1 (continued):**
- Left subtree result: true ✓
- Need to check: isSameTree(p.right=3, q.right=3)

**Iteration 5:** isSameTree(p=3, q=3)
- Check: p === null && q === null? → false
- Check: p === null || q === null? → false
- Evaluate: p.val === q.val → 3 === 3 → true ✓
- Need to check: isSameTree(p.left=null, q.left=null)

**Iteration 6:** isSameTree(p=null, q=null)
- Check: p === null && q === null? → true ✓
- Return: true
- Back to Iteration 5

**Iteration 5 (continued):**
- Left subtree result: true ✓
- Need to check: isSameTree(p.right=null, q.right=null)

**Iteration 7:** isSameTree(p=null, q=null)
- Check: p === null && q === null? → true ✓
- Return: true
- Back to Iteration 5

**Iteration 5 (final):**
- p.val === q.val → true
- Left subtree → true
- Right subtree → true
- Return: true && true && true = true
- Back to Iteration 1

**Iteration 1 (final):**
- p.val === q.val → true
- Left subtree → true
- Right subtree → true
- Return: true && true && true = true

**Final Result: true** ✓

### Dry Run - Example 2: p = [1,2], q = [1,null,2]

```
Tree p:          Tree q:
    1               1
   /                 \
  2                   2
```

**Detailed Iteration:**

**Iteration 1:** isSameTree(p=1, q=1)
- Check: p === null && q === null? → false (both are nodes)
- Check: p === null || q === null? → false (neither is null)
- Evaluate: p.val === q.val → 1 === 1 → true ✓
- Need to check: isSameTree(p.left=2, q.left=null)

**Iteration 2:** isSameTree(p=2, q=null)
- Check: p === null && q === null? → false (p is node, q is null)
- Check: p === null || q === null? → true (q is null) ✗
- Return: false
- Back to Iteration 1

**Iteration 1 (final):**
- p.val === q.val → true
- Left subtree → false ✗
- Due to short-circuit AND, right subtree is not checked
- Return: true && false = false

**Final Result: false** ✓

### Dry Run - Example 3: p = [1,2,1], q = [1,1,2]

```
Tree p:          Tree q:
    1               1
   / \             / \
  2   1           1   2
```

**Detailed Iteration:**

**Iteration 1:** isSameTree(p=1, q=1)
- Check: p === null && q === null? → false (both are nodes)
- Check: p === null || q === null? → false (neither is null)
- Evaluate: p.val === q.val → 1 === 1 → true ✓
- Need to check: isSameTree(p.left=2, q.left=1)

**Iteration 2:** isSameTree(p=2, q=1)
- Check: p === null && q === null? → false (both are nodes)
- Check: p === null || q === null? → false (neither is null)
- Evaluate: p.val === q.val → 2 === 1 → false ✗
- Due to short-circuit AND, subtrees are not checked
- Return: false
- Back to Iteration 1

**Iteration 1 (final):**
- p.val === q.val → true
- Left subtree → false ✗
- Due to short-circuit AND, right subtree is not checked
- Return: true && false = false

**Final Result: false** ✓

### Time Complexity: O(min(n, m))
**Where n = number of nodes in tree p, m = number of nodes in tree q**

**Explanation:**
- Same as brute force approach
- We visit each node at most once
- In the best case (early mismatch), we visit very few nodes
- In the worst case (identical trees), we visit all nodes
- The algorithm terminates as soon as it finds a mismatch or reaches the end of the smaller tree

**How we arrived at this complexity:**
1. Each recursive call processes one node from each tree
2. We make at most one call per node in the smaller tree
3. If trees have n and m nodes, we process at most min(n, m) nodes
4. Each node is visited exactly once → O(min(n, m))

### Space Complexity: O(min(h₁, h₂))
**Where h₁ = height of tree p, h₂ = height of tree q**

**Explanation:**
- Same as brute force approach
- Space is determined by the recursive call stack depth
- Maximum recursion depth equals the height of the shorter tree
- Each recursive call adds one frame to the call stack
- When we reach a mismatch or the end of the shorter tree, recursion stops

**How we arrived at this complexity:**
1. Recursion depth = how deep we go into the tree
2. We can only go as deep as the shorter tree allows
3. Maximum depth = min(h₁, h₂)
4. Each call uses O(1) space → Total = O(min(h₁, h₂))

---

## Key Differences Between Brute Force and Optimized

1. **Code Style:**
   - Brute force: More verbose, stores intermediate results in variables
   - Optimized: More concise, uses single return statement with AND operator

2. **Readability:**
   - Brute force: Easier for beginners to understand step-by-step
   - Optimized: More elegant but requires understanding of short-circuit evaluation

3. **Performance:**
   - Both have identical time and space complexity
   - Optimized may be slightly faster due to short-circuit evaluation
   - No significant performance difference in practice

4. **When to use:**
   - Brute force: When learning or debugging, clearer logic flow
   - Optimized: In production code, cleaner and more professional

---

## Additional Notes on Lowest Common Ancestor in Binary Tree II

### Problem Context
The Lowest Common Ancestor (LCA) in Binary Tree II is an extension of the classic LCA problem where:
- Nodes might not exist in the tree
- We need to verify that both nodes actually exist before finding their LCA

### Key Differences from LCA in BST
1. **BST LCA:** Can use BST property (left < root < right) to navigate
2. **Binary Tree LCA:** Must search entire tree, can't use value comparisons

### Approach for LCA in Binary Tree II

**Algorithm:**
1. First, verify both nodes p and q exist in the tree
2. If both exist, find their LCA using standard DFS approach
3. Return null if either node doesn't exist

**Why verification is needed:**
- In regular LCA, we assume both nodes exist
- In LCA II, nodes might not exist, so we must check first
- Without verification, we might return incorrect results

**Implementation Strategy:**
```javascript
function lowestCommonAncestor(root, p, q) {
    // Step 1: Check if both nodes exist
    let pExists = findNode(root, p);
    let qExists = findNode(root, q);
    
    // Step 2: If either doesn't exist, return null
    if (!pExists || !qExists) return null;
    
    // Step 3: Find LCA using standard approach
    return findLCA(root, p, q);
}
```

**Key Insight:**
- The verification step adds an extra tree traversal
- Time complexity becomes O(2n) = O(n) where n is number of nodes
- This ensures correctness when nodes might not exist in the tree

**Comparison:**
- **LCA I:** Assumes nodes exist, single traversal
- **LCA II:** Verifies existence, two traversals (verification + LCA finding)

---

## Summary

### Same Tree Problem
- **Core Concept:** Recursively compare structure and values
- **Base Cases:** Handle null nodes carefully
- **Recursive Logic:** Current node + left subtree + right subtree must all match
- **Time:** O(min(n, m)) - visit each node once
- **Space:** O(min(h₁, h₂)) - recursion stack depth

### Best Practices
1. Always handle null cases first
2. Use short-circuit evaluation for efficiency
3. Understand recursion call stack for debugging
4. Both solutions are valid; choose based on readability needs
