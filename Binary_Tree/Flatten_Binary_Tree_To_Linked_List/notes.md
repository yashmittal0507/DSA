# Flatten Binary Tree to Linked List

**LeetCode Problem:** [114. Flatten Binary Tree to Linked List](https://leetcode.com/problems/flatten-binary-tree-to-linked-list/description/)

---
## Learning Notes:

-- This is also a tricky problem. The optimized approach is simple to understand but difficult to implement and visualize. So try implementing the solution from the dry run.

## Problem Statement

Given the `root` of a binary tree, flatten the tree into a "linked list":

- The "linked list" should use the same `TreeNode` class where the `right` child pointer points to the next node in the list and the `left` child pointer is always `null`.
- The "linked list" should be in the same order as a **pre-order traversal** of the binary tree.

### Examples

**Example 1:**
```
Input: root = [1,2,5,3,4,null,6]

        1
       / \
      2    5
     / \    \
    3   4    6

Output: [1,null,2,null,3,null,4,null,5,null,6]

    1
     \
      2
       \
        3
         \
          4
           \
            5
             \
              6
```

**Example 2:**
```
Input: root = []
Output: []
```

**Example 3:**
```
Input: root = [0]
Output: [0]
```

### Key Constraints
- Number of nodes: `0` to `2000`
- Node values: `-100` to `100`
- **Follow-up:** Can you flatten the tree **in-place** (O(1) extra space)?

---

## Understanding the Problem

We have a binary tree and we need to **rearrange** it so it looks like a linked list:
- Every node's `left` child should be `null`
- Every node's `right` child should point to the **next node in preorder**
- The result is a "chain" going only to the right

**What is preorder traversal?**
Preorder = **Root → Left → Right**

For our example tree:
```
        1
       / \
      2    5
     / \    \
    3   4    6
```

Preorder: `1 → 2 → 3 → 4 → 5 → 6`

So the flattened tree should chain these nodes in this exact order, all going to the right.

**Important:** We must modify the tree **in-place**. We're not creating new nodes — we're rewiring the existing `left` and `right` pointers.

---

## Building Intuition Using an Example

Let's work through Example 1 to discover the pattern.

```
        1
       / \
      2    5
     / \    \
    3   4    6
```

### What needs to happen?

The preorder is: `1, 2, 3, 4, 5, 6`

We need to rewire the tree so each node points to the next one via `.right`:

```
1 → 2 → 3 → 4 → 5 → 6 → NULL
```

With all `.left` set to `null`.

### The Simplest Idea — Collect and Rewire

The most straightforward approach:
1. **Collect** all nodes in preorder into an array: `[1, 2, 3, 4, 5, 6]`
2. **Rewire** each node: set `left = null`, set `right = next node in array`

```
Step 1 - Collect preorder:
    nodes = [1, 2, 3, 4, 5, 6]

Step 2 - Rewire:
    1.left = null,  1.right = 2
    2.left = null,  2.right = 3
    3.left = null,  3.right = 4
    4.left = null,  4.right = 5
    5.left = null,  5.right = 6
    6.left = null,  6.right = null
```

Done! This is simple and correct.

### Can We Do Better? — The In-Place Idea

The collect-and-rewire approach needs O(n) extra space for the array. Can we avoid it?

Look at the tree again and think about what happens at node `1`:

```
        1
       / \
      2    5
     / \    \
    3   4    6
```

Node 1 has:
- **Left subtree:** `2 → 3, 4` (preorder: 2, 3, 4)
- **Right subtree:** `5 → 6` (preorder: 5, 6)

In the final flattened list, the order is: `1 → [left subtree] → [right subtree]`
Which is: `1 → 2 → 3 → 4 → 5 → 6`

So we need to:
1. **Move the left subtree to the right** (1's right should be 2, not 5)
2. **Attach the old right subtree at the END of the left subtree** (after 4, attach 5)

Let's visualize:

```
Step 1: Find the rightmost node of left subtree
    Left subtree of 1:
        2
       / \
      3   4    ← rightmost node is 4!

Step 2: Connect rightmost node to original right subtree
    4.right = 5 (original right subtree)

Step 3: Move left subtree to right
    1.right = 2 (was 1.left)
    1.left = null

Result after processing node 1:
        1
         \
          2
         / \
        3   4
              \
               5
                \
                 6
```

Now node 1 is fixed! But node 2 still has a left child. So we move to node 2 and repeat the same process.

```
Step 1: Find rightmost node of 2's left subtree → 3 (leaf, so rightmost is 3 itself)
Step 2: 3.right = 4 (2's original right)
Step 3: 2.right = 3, 2.left = null

Result:
        1
         \
          2
           \
            3
             \
              4
               \
                5
                 \
                  6
```

Done! Every node only has a right child now.

**The pattern:** For each node with a left subtree, find the rightmost node of that left subtree, use it as the "bridge" to attach the right subtree, then move the left subtree to the right.

---

## Brute Force Approach (Preorder Collect + Rewire)

### Algorithm

```
1. If root is null, return
2. Do a preorder traversal and collect all nodes in an array
3. Loop through the array:
   - For each node: set left = null
   - For each node (except last): set right = next node in array
```

### Code — Brute Force (JavaScript)

```javascript
var flatten = function(root) {
    if (!root) return;
    
    const nodes = [];
    
    const preorder = (node) => {
        if (!node) return;
        nodes.push(node);
        preorder(node.left);
        preorder(node.right);
    };
    
    preorder(root);
    
    for (let i = 0; i < nodes.length - 1; i++) {
        nodes[i].left = null;
        nodes[i].right = nodes[i + 1];
    }
    
    nodes[nodes.length - 1].left = null;
    nodes[nodes.length - 1].right = null;
};
```

### Line-by-Line Explanation (Brute Force)

| Line | What it does |
|------|-------------|
| `if (!root) return` | Base case: empty tree → nothing to flatten |
| `const nodes = []` | Array to store nodes in preorder |
| `const preorder = (node) => {` | Define a recursive preorder traversal function |
| `if (!node) return` | Base case for recursion: null node → stop |
| `nodes.push(node)` | **Visit** the current node (push the node object itself, not just its value!) |
| `preorder(node.left)` | Recurse into left subtree |
| `preorder(node.right)` | Recurse into right subtree |
| `preorder(root)` | Start the traversal from root → fills `nodes` array |
| `for (let i = 0; i < nodes.length - 1; i++)` | Loop through all nodes except the last one |
| `nodes[i].left = null` | Set left child to null (flattened list has no left children) |
| `nodes[i].right = nodes[i + 1]` | Set right child to the next node in preorder |
| `nodes[nodes.length - 1].left = null` | Last node: set left to null |
| `nodes[nodes.length - 1].right = null` | Last node: set right to null (end of list) |

### Why do we push the node OBJECT, not the value?

We need to **modify** each node's `left` and `right` pointers. If we only stored values, we couldn't rewire the tree. By storing the actual node objects (references), modifying `nodes[i].left` modifies the original tree node.

---

### Dry Run — Brute Force

#### Example 1: `root = [1,2,5,3,4,null,6]`

```
        1
       / \
      2    5
     / \    \
    3   4    6
```

---

**Step 1: Preorder Traversal — Collecting Nodes**

| Call | node | Action | nodes array |
|------|------|--------|-------------|
| preorder(1) | 1 | push(1), go left | [1] |
| preorder(2) | 2 | push(2), go left | [1, 2] |
| preorder(3) | 3 | push(3), go left | [1, 2, 3] |
| preorder(null) | null | return | [1, 2, 3] |
| back to 3 | 3 | go right | [1, 2, 3] |
| preorder(null) | null | return | [1, 2, 3] |
| back to 2 | 2 | go right | [1, 2, 3] |
| preorder(4) | 4 | push(4), go left | [1, 2, 3, 4] |
| preorder(null) | null | return | [1, 2, 3, 4] |
| back to 4 | 4 | go right | [1, 2, 3, 4] |
| preorder(null) | null | return | [1, 2, 3, 4] |
| back to 1 | 1 | go right | [1, 2, 3, 4] |
| preorder(5) | 5 | push(5), go left | [1, 2, 3, 4, 5] |
| preorder(null) | null | return | [1, 2, 3, 4, 5] |
| back to 5 | 5 | go right | [1, 2, 3, 4, 5] |
| preorder(6) | 6 | push(6), go left | [1, 2, 3, 4, 5, 6] |
| preorder(null) | null | return | [1, 2, 3, 4, 5, 6] |
| back to 6 | 6 | go right | [1, 2, 3, 4, 5, 6] |
| preorder(null) | null | return | [1, 2, 3, 4, 5, 6] |

**Result:** `nodes = [1, 2, 3, 4, 5, 6]`

---

**Step 2: Rewiring — Loop**

| i | nodes[i] | nodes[i].left = | nodes[i].right = | Result |
|---|----------|----------------|-----------------|--------|
| 0 | 1 | null | 2 | 1 → 2 |
| 1 | 2 | null | 3 | 1 → 2 → 3 |
| 2 | 3 | null | 4 | 1 → 2 → 3 → 4 |
| 3 | 4 | null | 5 | 1 → 2 → 3 → 4 → 5 |
| 4 | 5 | null | 6 | 1 → 2 → 3 → 4 → 5 → 6 |

**Last node (i=5):** `6.left = null`, `6.right = null`

**Final Result:**
```
1 → 2 → 3 → 4 → 5 → 6 → NULL
```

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
             \
              6
```

✅ Matches expected output!

---

#### Example 2: `root = []`

```
root = null
```

**Execution:**
```javascript
if (!root) return;   // root is null → return immediately
```

Output: `[]` ✅

---

#### Example 3: `root = [0]`

```
root = 0 (single node, no children)
```

**Step 1:** `nodes = [0]`

**Step 2:** Loop doesn't run (`nodes.length - 1 = 0`, so `i < 0` is false)

**Last node:** `0.left = null`, `0.right = null`

Output: `[0]` ✅

---

### Time and Space Complexity (Brute Force)

**Time Complexity: O(n)**

- Preorder traversal visits every node once → O(n)
- Rewiring loop iterates through the array once → O(n)
- Total: O(n) + O(n) = O(n)

**Space Complexity: O(n)**

- `nodes` array stores all n nodes → O(n)
- Recursion stack for preorder: O(h) where h = height of tree
  - Worst case (skewed tree): h = n → O(n)
  - Best case (balanced tree): h = log n → O(log n)
- Total: O(n) array + O(n) recursion = O(n)

**Why is this "brute force"?**

It works perfectly, but uses O(n) extra space for the array. The follow-up asks if we can do it in O(1) space — without storing all nodes.

---

## Optimized Approach (O(1) Space — Morris-like Iterative)

### Starting from the Brute Force — What Can We Improve?

The brute force collects all nodes first, then rewires. Can we **rewire as we go** without storing anything?

### The Key Insight — Revisited

Remember from our intuition section: for each node with a left subtree, we can:
1. Find the **rightmost node** of the left subtree
2. Use it as a "bridge" to attach the right subtree
3. Move the left subtree to the right
4. Set left to null

This modifies the tree **in-place** — no array, no recursion!

### Why Does This Work?

Think about what preorder means: **Root → Left subtree → Right subtree**

So in the flattened list, the order is:
```
[current node] → [entire left subtree flattened] → [entire right subtree flattened]
```

The **rightmost node of the left subtree** is the **last node** visited in the left subtree during preorder. So it naturally connects to the **first node** of the right subtree.

```
        1
       / \
      2    5           Preorder: 1, [2, 3, 4], [5, 6]
     / \    \                      ↑  └─left─┘  └right┘
    3   4    6                   root
```

The rightmost node of left subtree = **4** (go right from 2, reach 4).
4 is the last node in `[2, 3, 4]`, so 4 should connect to 5 (first of right subtree).

### Step-by-Step Visual

```
Original:
        1
       / \
      2    5
     / \    \
    3   4    6

─── Processing node 1 (has left child) ───

Step 1: Find rightmost of left subtree (start at 2, go right → 4)
        Rightmost = 4

Step 2: Bridge: 4.right = 5 (1's right subtree)
        1
       / \
      2    5
     / \    \
    3   4    6
         \
          5 → 6    ← 4 now points to 5

Step 3: Move left to right: 1.right = 2, 1.left = null
        1
         \
          2
         / \
        3   4
             \
              5
               \
                6

─── Move to node 2 (1.right = 2, has left child) ───

Step 1: Find rightmost of left subtree (start at 3, go right → null, so rightmost = 3)
        Rightmost = 3

Step 2: Bridge: 3.right = 4 (2's right subtree)

Step 3: Move left to right: 2.right = 3, 2.left = null
        1
         \
          2
           \
            3
             \
              4
               \
                5
                 \
                  6

─── Move to node 3 (no left child) → skip, move right ───
─── Move to node 4 (no left child) → skip, move right ───
─── Move to node 5 (no left child) → skip, move right ───
─── Move to node 6 (no left child) → skip, move right (null) ───
─── current = null → loop ends ───
```

### Algorithm

```
1. Start with current = root
2. While current is not null:
   a. If current has a left child:
      - Find the rightmost node of the left subtree
      - Set rightmost.right = current.right (bridge to right subtree)
      - Set current.right = current.left (move left subtree to right)
      - Set current.left = null
   b. Move to current.right (next node to process)
3. Done! (no return needed, tree is modified in-place)
```

### Code — Optimized Solution (JavaScript)

```javascript
var flatten = function(root) {
    let current = root;
    
    while (current) {
        if (current.left) {
            let rightmost = current.left;
            while (rightmost.right) {
                rightmost = rightmost.right;
            }
            
            rightmost.right = current.right;
            current.right = current.left;
            current.left = null;
        }
        
        current = current.right;
    }
};
```

### Line-by-Line Explanation (Optimized)

| Line | What it does |
|------|-------------|
| `let current = root` | Start at the root node. `current` walks down the tree |
| `while (current)` | Keep going until we've processed all nodes (current becomes null at the end) |
| `if (current.left)` | Does current node have a left child? If no left child, nothing to do — skip to moving right |
| `let rightmost = current.left` | Start at the left child — we'll walk right from here to find the rightmost node |
| `while (rightmost.right)` | Keep going right until there's no more right child |
| `rightmost = rightmost.right` | Move one step to the right |
| `rightmost.right = current.right` | **Bridge!** Connect the rightmost node of left subtree to the current node's right subtree. This ensures the right subtree isn't lost |
| `current.right = current.left` | **Move!** Move the left subtree to become the right subtree |
| `current.left = null` | **Clean up!** Set left to null (flattened list has no left children) |
| `current = current.right` | Move to the next node. Since we moved the left subtree to the right, `current.right` is now the old left child — exactly what preorder wants (Root → **Left** → Right) |

### Why Does `current = current.right` Follow Preorder?

This is subtle. After we move the left subtree to the right:
- `current.right` = old left child
- So moving to `current.right` means we process the left subtree next
- The right subtree is safely attached at the end of the left subtree (via the bridge)
- So the order is: current → left subtree → right subtree = **preorder!**

If there's no left child:
- `current.right` = original right child
- We just skip to the right subtree (left subtree is empty, so preorder is: current → right)

---

### Dry Run — Optimized Solution

#### Example 1: `root = [1,2,5,3,4,null,6]`

```
        1
       / \
      2    5
     / \    \
    3   4    6
```

---

**Iteration 1: current = Node(1)**

| Step | Action | Details |
|------|--------|---------|
| Check left | `current.left` exists? | Yes (Node 2) |
| Find rightmost | Start at 2, go right | 2 → 4 (4.right is null, stop). **rightmost = 4** |
| Bridge | `rightmost.right = current.right` | `4.right = 5` |
| Move | `current.right = current.left` | `1.right = 2` |
| Clean | `current.left = null` | `1.left = null` |
| Advance | `current = current.right` | `current = 2` |

**Tree after Iteration 1:**
```
    1
     \
      2
     / \
    3   4
         \
          5
           \
            6
```

---

**Iteration 2: current = Node(2)**

| Step | Action | Details |
|------|--------|---------|
| Check left | `current.left` exists? | Yes (Node 3) |
| Find rightmost | Start at 3, go right | 3.right is null, stop. **rightmost = 3** |
| Bridge | `rightmost.right = current.right` | `3.right = 4` |
| Move | `current.right = current.left` | `2.right = 3` |
| Clean | `current.left = null` | `2.left = null` |
| Advance | `current = current.right` | `current = 3` |

**Tree after Iteration 2:**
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
             \
              6
```

---

**Iteration 3: current = Node(3)**

| Step | Action | Details |
|------|--------|---------|
| Check left | `current.left` exists? | No |
| Advance | `current = current.right` | `current = 4` |

---

**Iteration 4: current = Node(4)**

| Step | Action | Details |
|------|--------|---------|
| Check left | `current.left` exists? | No |
| Advance | `current = current.right` | `current = 5` |

---

**Iteration 5: current = Node(5)**

| Step | Action | Details |
|------|--------|---------|
| Check left | `current.left` exists? | No |
| Advance | `current = current.right` | `current = 6` |

---

**Iteration 6: current = Node(6)**

| Step | Action | Details |
|------|--------|---------|
| Check left | `current.left` exists? | No |
| Advance | `current = current.right` | `current = null` |

**Loop ends** — `current` is null.

**Final Result:**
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
             \
              6
```

Output: `[1,null,2,null,3,null,4,null,5,null,6]` ✅ Matches expected output!

---

#### Example 2: `root = []`

```
current = null → while loop never runs
```

Output: `[]` ✅

---

#### Example 3: `root = [0]`

```
current = Node(0)
```

| Step | Action | Details |
|------|--------|---------|
| Check left | `current.left` exists? | No (single node, no children) |
| Advance | `current = current.right` | `current = null` |

**Loop ends.**

Output: `[0]` ✅

---

### Time and Space Complexity (Optimized)

**Time Complexity: O(n)**

At first glance, it might seem like O(n²) because of the nested loops (outer `while` + inner `while` to find rightmost). But let's think carefully:

- The **outer loop** moves `current` to the right on every iteration
- The **inner loop** (finding rightmost) visits nodes in the left subtree

**Key insight:** Each edge in the tree is traversed at most **twice** — once by the outer loop and once by the inner "find rightmost" loop. Since a tree with n nodes has n-1 edges, the total work is at most 2(n-1) = O(n).

**Another way to think about it:** After we flatten the left subtree into the right, those nodes are now on the right-only chain. The inner loop only visits nodes that haven't been flattened yet. So across ALL iterations, the inner loop visits each node at most once.

**Space Complexity: O(1)**

- We only use a few pointer variables: `current`, `rightmost`
- No recursion, no array, no stack, no queue
- We modify the tree in-place
- **This is the key improvement over brute force!**

---

## Comparison Table

| Aspect | Brute Force (Preorder + Array) | Optimized (Morris-like) |
|--------|-------------------------------|------------------------|
| **Technique** | Collect all nodes in preorder, then rewire | For each node, bridge left subtree to right subtree |
| **Traversal** | Recursive preorder + linear array scan | Iterative, walks right |
| **Extra data structure** | Array of n nodes | None |
| **Time complexity** | O(n) | O(n) |
| **Space complexity** | O(n) — array + recursion stack | O(1) — only pointer variables |
| **Code complexity** | Simple, two clear phases | Slightly trickier, but still short |
| **Modifies tree during traversal?** | No (collects first, rewires after) | Yes (rewires as it goes) |
| **Key advantage** | Easy to understand | Meets the O(1) space follow-up |

**Key Insight:** The brute force separates "traversal" and "rewiring" into two phases. The optimized approach combines them — it restructures the tree as it traverses, using the "find rightmost + bridge" trick to avoid needing any extra storage.

---

## Summary

### What We Learned

1. **Preorder = Root → Left → Right** — the flattened list must follow this order
2. **Brute force** is simple: collect nodes in preorder, then rewire pointers
3. **Optimized trick:** For each node with a left subtree, find the rightmost node of the left subtree and use it as a "bridge" to the right subtree
4. The "bridge" works because the rightmost node of the left subtree is the **last node** visited before moving to the right subtree in preorder
5. **O(1) space** is achievable by modifying the tree structure as we traverse it

### Interview Tips

1. Start by explaining the preorder order requirement
2. Mention the brute force (collect + rewire) and its O(n) space
3. Then optimize: "Instead of collecting all nodes, I can restructure the tree as I go"
4. The rightmost node trick is similar to **Morris Traversal** — a well-known technique for O(1) space tree traversal
5. Draw the tree at each step to make it clear
