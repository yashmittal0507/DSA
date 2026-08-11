# Minimum Absolute Difference in BST

## Problem Statement
Given the `root` of a Binary Search Tree (BST), return the **minimum absolute difference** between the values of any two different nodes in the tree.

**Example 1:**
```
Input: root = [4,2,6,1,3]
Output: 1

        4
       / \
      2   6
     / \
    1   3
```
Explanation: The minimum absolute difference is `|2 - 1| = 1` (or `|3 - 2| = 1` or `|2 - 3| = 1`).

**Example 2:**
```
Input: root = [1,0,48,null,null,12,49]
Output: 1

        1
       / \
      0   48
         /  \
        12   49
```
Explanation: The minimum absolute difference is `|1 - 0| = 1`.

**Constraints:**
- The number of nodes in the tree is in the range `[2, 10⁴]`
- `0 <= Node.val <= 10⁵`

---

## Understanding the Problem

### What are we asked to do?
We have a **Binary Search Tree (BST)** and we need to find the **smallest difference** (absolute value) between the values of any two different nodes in the tree.

For example, if the tree has nodes with values `[1, 2, 3, 4, 6]`, the absolute differences between consecutive sorted values are:
- |2 - 1| = 1
- |3 - 2| = 1
- |4 - 3| = 1
- |6 - 4| = 2

The minimum is **1**.

### Key Observations
1. This is a **BST** — so the **in-order traversal** gives us nodes in **sorted (ascending) order**.
2. The minimum absolute difference will always be between two **consecutive values** in the sorted order (you can never get a smaller gap by skipping over a number).
3. We don't need to compare every pair — just adjacent elements in sorted order.
4. This means if we do an in-order traversal, we can compare each node with the **previous** node.

---

## Building Intuition with Example

Let's use Example 1: root = [4,2,6,1,3]

```
        4
       / \
      2   6
     / \
    1   3
```

**Step-by-step thinking:**

1. Since this is a BST, the in-order traversal (left → root → right) gives us the values in **sorted order**: `[1, 2, 3, 4, 6]`.

2. Now, the minimum absolute difference must lie between two **consecutive** elements in this sorted list. Why? Because if you pick two non-adjacent elements (say 1 and 4), there are values in between (2 and 3) that are even closer to each other.

3. Let's compute the differences between consecutive values:
   - |2 - 1| = **1**
   - |3 - 2| = **1**
   - |4 - 3| = **1**
   - |6 - 4| = **2**

4. The minimum is **1**.

**Key Insight:** We can either:
- **Brute force:** Collect all values, sort them, then compare consecutive elements.
- **Optimized:** Do an in-order traversal and compare each node with the previously visited node on-the-fly (no need to store all values).

---

## Approach 1: Brute Force (Collect All Values → Sort → Find Min Difference)

### Why is this the "brute force"?
This approach is less efficient because:
1. We first traverse the **entire tree** to collect all values → O(n)
2. Then we **sort** the collected values → O(n log n)
3. Then we scan through to find the minimum difference → O(n)
4. The sorting step adds extra O(n log n) time, which we can avoid by leveraging the BST property directly

### Algorithm
1. Traverse the entire BST (using any traversal — DFS, BFS, etc.) and collect all node values into an array.
2. Sort the array in ascending order.
3. Iterate through the sorted array and compute the difference between each pair of consecutive elements.
4. Track and return the minimum difference.

### Implementation (JavaScript)

```javascript
function getMinimumDifference(root) {
    // Step 1: Collect all node values into an array
    const values = [];

    // DFS helper to collect all values
    function collectValues(node) {
        // Base case: null node
        if (node === null) {
            return;
        }

        // Add current node's value to the array
        values.push(node.val);

        // Recurse left and right
        collectValues(node.left);
        collectValues(node.right);
    }

    // Collect all values from the BST
    collectValues(root);

    // Step 2: Sort the values in ascending order
    values.sort((a, b) => a - b);

    // Step 3: Find the minimum difference between consecutive elements
    let minDiff = Infinity;

    for (let i = 1; i < values.length; i++) {
        // Compute difference between current and previous element
        const diff = values[i] - values[i - 1];

        // Update minimum if this difference is smaller
        minDiff = Math.min(minDiff, diff);
    }

    // Step 4: Return the minimum difference
    return minDiff;
}
```

### Line-by-Line Explanation

```javascript
function getMinimumDifference(root) {
```
- Define the main function that takes the root of the BST

```javascript
    const values = [];
```
- Create an empty array to store all node values from the BST

```javascript
    function collectValues(node) {
```
- Define a helper DFS function to traverse the tree and collect values
- `node` is the current node being visited

```javascript
        if (node === null) {
            return;
        }
```
- **Base case:** if we've reached a null node (past a leaf), return
- Nothing to collect

```javascript
        values.push(node.val);
```
- Add the current node's value to our collection array

```javascript
        collectValues(node.left);
```
- Recurse into the left subtree to collect all values there

```javascript
        collectValues(node.right);
```
- Recurse into the right subtree to collect all values there

```javascript
    collectValues(root);
```
- Start the collection traversal from the root

```javascript
    values.sort((a, b) => a - b);
```
- Sort the collected values in ascending order
- We use a custom comparator `(a, b) => a - b` because JavaScript's default sort is lexicographic (string-based), not numeric
- After sorting, the minimum difference must be between two consecutive elements

```javascript
    let minDiff = Infinity;
```
- Initialize the minimum difference to `Infinity`
- Any real difference will be smaller than this, so it gets updated on the first comparison

```javascript
    for (let i = 1; i < values.length; i++) {
```
- Loop through the sorted array starting from index 1
- We compare each element with the one before it (index `i - 1`)

```javascript
        const diff = values[i] - values[i - 1];
```
- Compute the difference between the current element and the previous one
- Since the array is sorted in ascending order, `values[i] >= values[i-1]`, so the difference is always non-negative (no need for `Math.abs`)

```javascript
        minDiff = Math.min(minDiff, diff);
```
- Update the minimum difference if this pair's difference is smaller

```javascript
    return minDiff;
```
- Return the minimum absolute difference found

### Dry Run - Example 1: root = [4,2,6,1,3]

```
        4
       / \
      2   6
     / \
    1   3
```

**Step 1: Collect all values (pre-order DFS traversal)**

| Call | node | Action | values |
|------|------|--------|--------|
| 1 | 4 | push(4), go left | [4] |
| 2 | 2 | push(2), go left | [4, 2] |
| 3 | 1 | push(1), go left | [4, 2, 1] |
| 4 | null | return | [4, 2, 1] |
| 3 cont. | 1 | go right | [4, 2, 1] |
| 5 | null | return | [4, 2, 1] |
| 2 cont. | 2 | go right | [4, 2, 1] |
| 6 | 3 | push(3), go left | [4, 2, 1, 3] |
| 7 | null | return | [4, 2, 1, 3] |
| 6 cont. | 3 | go right | [4, 2, 1, 3] |
| 8 | null | return | [4, 2, 1, 3] |
| 1 cont. | 4 | go right | [4, 2, 1, 3] |
| 9 | 6 | push(6), go left | [4, 2, 1, 3, 6] |
| 10 | null | return | [4, 2, 1, 3, 6] |
| 9 cont. | 6 | go right | [4, 2, 1, 3, 6] |
| 11 | null | return | [4, 2, 1, 3, 6] |

values = [4, 2, 1, 3, 6]

**Step 2: Sort the values**
- Before: [4, 2, 1, 3, 6]
- After: [1, 2, 3, 4, 6]

**Step 3: Find minimum difference between consecutive elements**

| i | values[i] | values[i-1] | diff | minDiff |
|---|-----------|-------------|------|---------|
| 1 | 2 | 1 | 1 | min(∞, 1) = **1** |
| 2 | 3 | 2 | 1 | min(1, 1) = **1** |
| 3 | 4 | 3 | 1 | min(1, 1) = **1** |
| 4 | 6 | 4 | 2 | min(1, 2) = **1** |

**Final Result: 1** ✓

### Dry Run - Example 2: root = [1,0,48,null,null,12,49]

```
        1
       / \
      0   48
         /  \
        12   49
```

**Step 1: Collect all values (pre-order DFS traversal)**

| Call | node | Action | values |
|------|------|--------|--------|
| 1 | 1 | push(1), go left | [1] |
| 2 | 0 | push(0), go left | [1, 0] |
| 3 | null | return | [1, 0] |
| 2 cont. | 0 | go right | [1, 0] |
| 4 | null | return | [1, 0] |
| 1 cont. | 1 | go right | [1, 0] |
| 5 | 48 | push(48), go left | [1, 0, 48] |
| 6 | 12 | push(12), go left | [1, 0, 48, 12] |
| 7 | null | return | [1, 0, 48, 12] |
| 6 cont. | 12 | go right | [1, 0, 48, 12] |
| 8 | null | return | [1, 0, 48, 12] |
| 5 cont. | 48 | go right | [1, 0, 48, 12] |
| 9 | 49 | push(49), go left | [1, 0, 48, 12, 49] |
| 10 | null | return | [1, 0, 48, 12, 49] |
| 9 cont. | 49 | go right | [1, 0, 48, 12, 49] |
| 11 | null | return | [1, 0, 48, 12, 49] |

values = [1, 0, 48, 12, 49]

**Step 2: Sort the values**
- Before: [1, 0, 48, 12, 49]
- After: [0, 1, 12, 48, 49]

**Step 3: Find minimum difference between consecutive elements**

| i | values[i] | values[i-1] | diff | minDiff |
|---|-----------|-------------|------|---------|
| 1 | 1 | 0 | 1 | min(∞, 1) = **1** |
| 2 | 12 | 1 | 11 | min(1, 11) = **1** |
| 3 | 48 | 12 | 36 | min(1, 36) = **1** |
| 4 | 49 | 48 | 1 | min(1, 1) = **1** |

**Final Result: 1** ✓

### Time Complexity: O(n log n)
**Where n = total number of nodes in the tree**

**How did we arrive at this?**
1. **DFS traversal** to collect values: we visit every node exactly once → O(n)
2. **Sorting** the collected values → O(n log n)
3. **Linear scan** to find the minimum difference → O(n)
4. Total: O(n) + O(n log n) + O(n) = **O(n log n)** (sorting dominates)

### Space Complexity: O(n)
**Where n = total number of nodes in the tree**

**How did we arrive at this?**
1. **Values array:** stores all n node values → O(n)
2. **Recursion stack:** in the worst case (skewed tree), recursion goes n levels deep → O(n)
   - For a balanced BST, height = log(n), so stack = O(log n)
3. **Sort:** JavaScript's `.sort()` typically uses O(log n) extra space
4. Total: O(n) for values array + O(n) worst-case stack = **O(n)**

---

## Approach 2: Optimized Solution (In-Order Traversal - Recursive)

### Why is this optimized?
This approach leverages the **BST property** directly:
1. An **in-order traversal** of a BST visits nodes in **ascending sorted order** — no need to collect and sort!
2. We compare each node with the **previous node** during traversal itself — no need to store all values
3. This eliminates the O(n log n) sorting step and reduces extra space to O(1) (excluding recursion stack)
4. Time complexity drops from O(n log n) to **O(n)**

### Algorithm
1. Perform an **in-order traversal** (left → root → right) of the BST.
2. Keep track of the **previously visited node** using a variable `prev`.
3. At each node, if `prev` exists, compute the difference `current.val - prev.val` (always positive since in-order visits in ascending order).
4. Update `minDiff` if this difference is smaller.
5. Update `prev` to the current node.
6. Return `minDiff` after traversal completes.

### Implementation (JavaScript)

```javascript
function getMinimumDifference(root) {
    // Track the previously visited node in in-order traversal
    let prev = null;

    // Track the minimum difference found so far
    let minDiff = Infinity;

    // In-order DFS helper: left → root → right
    function inorder(node) {
        // Base case: null node
        if (node === null) {
            return;
        }

        // Step 1: Recurse into left subtree first (go as small as possible)
        inorder(node.left);

        // Step 2: Process current node (the "visit" step)
        if (prev !== null) {
            // Compute difference with previous node
            const diff = node.val - prev.val;

            // Update minimum difference
            minDiff = Math.min(minDiff, diff);
        }

        // Update prev to current node for the next comparison
        prev = node;

        // Step 3: Recurse into right subtree
        inorder(node.right);
    }

    // Start in-order traversal from the root
    inorder(root);

    return minDiff;
}
```

### Line-by-Line Explanation

```javascript
function getMinimumDifference(root) {
```
- Define the main function that takes the root of the BST

```javascript
    let prev = null;
```
- Initialize a variable to track the **previously visited node** in in-order traversal
- Starts as `null` because we haven't visited any node yet
- This is defined outside the helper so it persists across all recursive calls

```javascript
    let minDiff = Infinity;
```
- Initialize the minimum difference to `Infinity`
- Any real difference will be smaller, so it gets updated on the first valid comparison

```javascript
    function inorder(node) {
```
- Define a helper function for in-order DFS traversal
- In-order means: visit left subtree → process current node → visit right subtree
- In a BST, this visits nodes in **ascending sorted order**

```javascript
        if (node === null) {
            return;
        }
```
- **Base case:** if we've reached a null node (past a leaf), return
- Nothing to process

```javascript
        inorder(node.left);
```
- **Step 1:** Recurse into the left subtree first
- This ensures we visit smaller values before the current node
- This is what makes in-order give us sorted order in a BST

```javascript
        if (prev !== null) {
            const diff = node.val - prev.val;
            minDiff = Math.min(minDiff, diff);
        }
```
- **Step 2:** Process the current node (the "visit" step)
- If `prev` is not null (we've visited at least one node before), compute the difference
- `node.val - prev.val` is always ≥ 0 because in-order traversal visits in ascending order, so `node.val ≥ prev.val`
- Update `minDiff` if this difference is smaller

```javascript
        prev = node;
```
- Update `prev` to the current node
- The **next** node visited in in-order will compare itself against this node

```javascript
        inorder(node.right);
```
- **Step 3:** Recurse into the right subtree
- This visits larger values after the current node

```javascript
    inorder(root);
```
- Start the in-order traversal from the root

```javascript
    return minDiff;
```
- Return the minimum absolute difference found during the traversal

### 🤔 Why do we compute the diff AFTER `node.left` but BEFORE `node.right`?

This is a common doubt! Let's break it down carefully.

**The short answer:** Because that's exactly what makes it **in-order** traversal. The "visit" step (where we compute the diff) must sit **between** the left and right recursive calls. Moving it elsewhere would break the sorted-order guarantee that we rely on.

**Let's understand with an example:**

```
        4
       / \
      2   6
     / \
    1   3
```

In-order traversal visits nodes in this order: **1 → 2 → 3 → 4 → 6** (sorted!).

The key idea is: `prev` always holds the **most recently visited node** in sorted order. So when we "visit" a node (compute diff), `prev` is the node that comes **immediately before it** in the sorted sequence.

**What happens in our correct code (compute diff BETWEEN left and right):**

```
inorder(node.left);       ← First, finish ALL of left subtree
                            (this sets prev to the largest value in left subtree)
// COMPUTE DIFF HERE      ← Now prev = immediate predecessor in sorted order ✅
prev = node;              ← Update prev to current node
inorder(node.right);      ← Then, process right subtree
```

When we visit node `4`:
- `inorder(node.left)` has already visited `1 → 2 → 3`, so `prev = node(3)`
- We compare: `4 - 3 = 1` ← **Correct!** 3 is the immediate predecessor of 4 in sorted order

**What would go WRONG if we computed diff AFTER both left and right?**

```
inorder(node.left);
inorder(node.right);
// COMPUTE DIFF HERE  ← ❌ WRONG POSITION
prev = node;
```

When we visit node `4`:
- `inorder(node.left)` visits `1 → 2 → 3`, sets `prev = node(3)`
- `inorder(node.right)` visits `6`, sets `prev = node(6)` ← prev is now WRONG!
- We compare: `4 - 6 = -2` ← **Nonsense!** We're comparing 4 with a node that comes AFTER it

This completely breaks because:
1. `prev` no longer holds the **immediate predecessor** — it holds some node from the right subtree
2. The differences become meaningless (can even be negative)
3. We'd be comparing nodes that are **not adjacent** in sorted order

**Think of it like a conveyor belt:**

Imagine the sorted values `[1, 2, 3, 4, 6]` moving on a conveyor belt, one at a time:
```
prev=null → see 1 → (no prev, skip)  → prev=1
prev=1    → see 2 → diff=2-1=1       → prev=2
prev=2    → see 3 → diff=3-2=1       → prev=3
prev=3    → see 4 → diff=4-3=1       → prev=4
prev=4    → see 6 → diff=6-4=2       → prev=6
```

Each node is compared with the one **right before** it. The position of the diff computation (after left, before right) is what ensures this "one at a time, in sorted order" behavior.

**Summary:**
| Placement | What `prev` holds | Correct? |
|-----------|-------------------|----------|
| After `node.left`, before `node.right` | Immediate predecessor in sorted order | ✅ Yes |
| After both `node.left` and `node.right` | Some node from right subtree (or deeper) | ❌ No |
| Before both `node.left` and `node.right` | Some node from a completely different part of the tree | ❌ No |

The in-order position (left → **visit** → right) is the only correct placement because it guarantees `prev` holds the **immediately preceding value** in sorted order at the moment of comparison.

### Dry Run - Example 1: root = [4,2,6,1,3]

```
        4
       / \
      2   6
     / \
    1   3
```

**In-order traversal visits nodes in this order: 1 → 2 → 3 → 4 → 6**

**Initial State:**
- prev = null
- minDiff = Infinity

---

**Call 1:** inorder(node=4)
- node=4 is not null ✓
- Go left: inorder(node=2)

  **Call 2:** inorder(node=2)
  - node=2 is not null ✓
  - Go left: inorder(node=1)

    **Call 3:** inorder(node=1)
    - node=1 is not null ✓
    - Go left: inorder(node=null) → return (base case)
    - **Visit node=1:** prev is null → skip comparison
    - Update prev = node(1)
    - Go right: inorder(node=null) → return (base case)
    - **State:** prev = node(1), minDiff = Infinity

  **Call 2 (continued):** Back at node=2
  - **Visit node=2:** prev = node(1), prev is not null ✓
    - diff = 2 - 1 = **1**
    - minDiff = min(Infinity, 1) = **1**
  - Update prev = node(2)
  - Go right: inorder(node=3)

    **Call 4:** inorder(node=3)
    - node=3 is not null ✓
    - Go left: inorder(node=null) → return (base case)
    - **Visit node=3:** prev = node(2), prev is not null ✓
      - diff = 3 - 2 = **1**
      - minDiff = min(1, 1) = **1**
    - Update prev = node(3)
    - Go right: inorder(node=null) → return (base case)
    - **State:** prev = node(3), minDiff = 1

**Call 1 (continued):** Back at node=4
- **Visit node=4:** prev = node(3), prev is not null ✓
  - diff = 4 - 3 = **1**
  - minDiff = min(1, 1) = **1**
- Update prev = node(4)
- Go right: inorder(node=6)

  **Call 5:** inorder(node=6)
  - node=6 is not null ✓
  - Go left: inorder(node=null) → return (base case)
  - **Visit node=6:** prev = node(4), prev is not null ✓
    - diff = 6 - 4 = **2**
    - minDiff = min(1, 2) = **1**
  - Update prev = node(6)
  - Go right: inorder(node=null) → return (base case)
  - **State:** prev = node(6), minDiff = 1

---

**Summary of in-order comparisons:**

| Node Visited | prev.val | diff | minDiff |
|:---:|:---:|:---:|:---:|
| 1 | null | — | ∞ |
| 2 | 1 | 1 | **1** |
| 3 | 2 | 1 | **1** |
| 4 | 3 | 1 | **1** |
| 6 | 4 | 2 | **1** |

**Final Result: 1** ✓

### Dry Run - Example 2: root = [1,0,48,null,null,12,49]

```
        1
       / \
      0   48
         /  \
        12   49
```

**In-order traversal visits nodes in this order: 0 → 1 → 12 → 48 → 49**

**Initial State:**
- prev = null
- minDiff = Infinity

---

**Call 1:** inorder(node=1)
- Go left: inorder(node=0)

  **Call 2:** inorder(node=0)
  - Go left: inorder(null) → return
  - **Visit node=0:** prev is null → skip
  - Update prev = node(0)
  - Go right: inorder(null) → return
  - **State:** prev = node(0), minDiff = Infinity

**Call 1 (continued):** Back at node=1
- **Visit node=1:** prev = node(0), prev is not null ✓
  - diff = 1 - 0 = **1**
  - minDiff = min(Infinity, 1) = **1**
- Update prev = node(1)
- Go right: inorder(node=48)

  **Call 3:** inorder(node=48)
  - Go left: inorder(node=12)

    **Call 4:** inorder(node=12)
    - Go left: inorder(null) → return
    - **Visit node=12:** prev = node(1), prev is not null ✓
      - diff = 12 - 1 = **11**
      - minDiff = min(1, 11) = **1**
    - Update prev = node(12)
    - Go right: inorder(null) → return
    - **State:** prev = node(12), minDiff = 1

  **Call 3 (continued):** Back at node=48
  - **Visit node=48:** prev = node(12), prev is not null ✓
    - diff = 48 - 12 = **36**
    - minDiff = min(1, 36) = **1**
  - Update prev = node(48)
  - Go right: inorder(node=49)

    **Call 5:** inorder(node=49)
    - Go left: inorder(null) → return
    - **Visit node=49:** prev = node(48), prev is not null ✓
      - diff = 49 - 48 = **1**
      - minDiff = min(1, 1) = **1**
    - Update prev = node(49)
    - Go right: inorder(null) → return
    - **State:** prev = node(49), minDiff = 1

---

**Summary of in-order comparisons:**

| Node Visited | prev.val | diff | minDiff |
|:---:|:---:|:---:|:---:|
| 0 | null | — | ∞ |
| 1 | 0 | 1 | **1** |
| 12 | 1 | 11 | **1** |
| 48 | 12 | 36 | **1** |
| 49 | 48 | 1 | **1** |

**Final Result: 1** ✓

### Time Complexity: O(n)
**Where n = total number of nodes in the tree**

**How did we arrive at this?**
1. We perform an in-order traversal that visits every node exactly once → O(n)
2. At each node, we do O(1) work: one subtraction, one comparison, one assignment
3. No sorting step needed — the BST property guarantees in-order gives sorted values
4. Total: n × O(1) = **O(n)**

### Space Complexity: O(h)
**Where h = height of the tree**

**How did we arrive at this?**
1. **Recursion stack:** The maximum depth of the recursion stack equals the height of the tree
   - **Balanced BST:** h = log(n) → O(log n)
   - **Skewed BST (worst case):** h = n → O(n)
2. **Extra variables:** `prev` and `minDiff` → O(1)
3. **No extra array** to store values (unlike brute force)
4. Total: **O(h)** — which is O(log n) for balanced trees, O(n) worst case

---

## Comparison Table

| Aspect | Brute Force (Collect + Sort) | Optimized (In-Order Traversal) |
|--------|------------------------------|-------------------------------|
| **Strategy** | Collect all values, sort, scan for min diff | In-order traversal, compare with previous on-the-fly |
| **Approach** | DFS + Sort + Linear Scan | Recursive In-Order DFS |
| **Leverages BST property?** | No — treats it as a generic tree | Yes — in-order gives sorted order |
| **Extra data structure** | Array of all values | Just two variables (prev, minDiff) |
| **Time Complexity** | O(n log n) — sorting dominates | **O(n)** — single traversal |
| **Space Complexity** | O(n) — values array | **O(h)** — recursion stack only |
| **Number of passes** | 3 (collect → sort → scan) | 1 (single traversal) |
| **When to use** | When you don't notice it's a BST | **Preferred** — optimal for BSTs |

---

## Summary

- **Core Concept:** In a BST, in-order traversal visits nodes in **sorted order** — the minimum difference must be between two consecutive values.
- **In-order traversal is the key** — it leverages the BST structure to avoid sorting.
- **Key trick:** Track the `prev` node during in-order traversal and compare each node's value with `prev.val`.
- **Time:** O(n) for optimized — every node is visited once. O(n log n) for brute force due to sorting.
- **Space:** O(h) for optimized (recursion stack). O(n) for brute force (values array).
- **Recommended approach:** In-order traversal — cleaner, faster, and uses the BST property elegantly.
