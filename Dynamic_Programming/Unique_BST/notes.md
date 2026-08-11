# Unique Binary Search Trees (LeetCode #96)

## What is a Binary Search Tree (BST)?

A **Binary Search Tree** is a binary tree (each node has at most 2 children) with a special ordering rule:

- For any node with value `X`:
  - **All nodes** in the **left subtree** have values **less than** `X`.
  - **All nodes** in the **right subtree** have values **greater than** `X`.

**Example of a valid BST:**
```
        4
       / \
      2   6
     / \ / \
    1  3 5  7
```
- Node 4: left subtree {1,2,3} all < 4, right subtree {5,6,7} all > 4 ✅
- Node 2: left {1} < 2, right {3} > 2 ✅
- Node 6: left {5} < 6, right {7} > 6 ✅

**Example of an INVALID BST:**
```
        4
       / \
      2   6
     / \
    1   5     ← 5 > 4, so it can't be in the LEFT subtree of 4!
```

**Key properties of BSTs:**
| Property | Description |
|----------|-------------|
| Ordering | Left child < Parent < Right child |
| In-order traversal | Always gives sorted order |
| No duplicates | (In standard BSTs) All values are unique |
| Search efficiency | O(log n) average case for balanced BSTs |

---

## Problem Statement

Given an integer `n`, return the **number of structurally unique BSTs** (binary search trees) which has exactly `n` nodes of unique values from `1` to `n`.

### Examples

**Example 1:**
```
Input: n = 3
Output: 5
Explanation: With 3 nodes (values 1, 2, 3), there are 5 unique BST structures:

   1         3       3       2       1
    \       /       /       / \       \
     3     2       1       1   3       2
    /     /         \                   \
   2     1           2                   3
```

**Example 2:**
```
Input: n = 1
Output: 1
```

### Constraints
- `1 <= n <= 19`

---

## Understanding the Problem (Simple Language)

We have numbers from `1` to `n`. We need to arrange ALL of them into a **BST** (following the BST rule: left < root < right). The question is: **how many different shaped trees** can we make?

**Important:** It's the **structure** (shape) that matters, not just the values. Since the values are `1` to `n` and BST rules dictate placement, each unique structure corresponds to exactly one valid BST.

### Let's see with a small example: `n = 3` (values: 1, 2, 3)

**Who can be the root?** Any of the 3 numbers: 1, 2, or 3.

**Case 1: Root = 1**
- Values less than 1: NONE → left subtree is **empty**
- Values greater than 1: {2, 3} → right subtree has **2 nodes**
```
  1               1
   \               \
    3               2
   /                 \
  2                   3
```
That's **2 trees** with root 1.

**Case 2: Root = 2**
- Values less than 2: {1} → left subtree has **1 node**
- Values greater than 2: {3} → right subtree has **1 node**
```
    2
   / \
  1   3
```
That's **1 tree** with root 2.

**Case 3: Root = 3**
- Values less than 3: {1, 2} → left subtree has **2 nodes**
- Values greater than 3: NONE → right subtree is **empty**
```
      3           3
     /           /
    1           2
     \         /
      2       1
```
That's **2 trees** with root 3.

**Total = 2 + 1 + 2 = 5** ✅

---

## Building the Intuition (Step by Step with Example)

Let's think carefully about what pattern we see from the `n = 3` example above.

### Step 1: What's the key observation?

When we pick a root `i` from `{1, 2, ..., n}`:
- Numbers `{1, 2, ..., i-1}` go to the **left subtree** → that's `(i - 1)` nodes
- Numbers `{i+1, i+2, ..., n}` go to the **right subtree** → that's `(n - i)` nodes

And here's the **crucial insight**: the number of BSTs you can form with `k` consecutive numbers **only depends on `k`**, not on which specific numbers they are!

**Why?** Because {1, 2, 3} and {5, 6, 7} both have 3 elements, and structurally they produce the same shapes. The BST property just cares about relative ordering, not absolute values.

### Step 2: Let's verify this insight

Number of BSTs with 2 nodes:
- {1, 2}: root=1 → 1 tree, root=2 → 1 tree → **2 total**
- {2, 3}: root=2 → 1 tree, root=3 → 1 tree → **2 total**

Same count! ✅ So we only need to know **how many nodes**, not **which nodes**.

### Step 3: Let's define a function

Let `numTrees(n)` = number of unique BSTs with `n` nodes.

From our example:
- `numTrees(0) = 1` → there's exactly 1 way to have no subtree (null) — needed for multiplication
- `numTrees(1) = 1` → only one tree: just the single node
- `numTrees(2) = 2` → we verified above
- `numTrees(3) = 5` → we computed above

### Step 4: Building the recurrence from the example

For `n = 3`, when we pick each root `i`:

| Root `i` | Left subtree nodes | Right subtree nodes | Left count × Right count |
|----------|-------------------|---------------------|--------------------------|
| 1 | 0 nodes → numTrees(0) = 1 | 2 nodes → numTrees(2) = 2 | 1 × 2 = **2** |
| 2 | 1 node → numTrees(1) = 1 | 1 node → numTrees(1) = 1 | 1 × 1 = **1** |
| 3 | 2 nodes → numTrees(2) = 2 | 0 nodes → numTrees(0) = 1 | 2 × 1 = **2** |
| | | | **Total = 5** ✅ |

### 🍦 Why Multiply? (Beginner-Friendly Explanation)

You might be wondering: **"Why do we MULTIPLY left count and right count instead of adding them?"** Great question! Let's understand with a simple real-life example.

**Ice Cream Analogy:**

Imagine you go to an ice cream shop. They offer:
- **3 flavors** of ice cream: Vanilla, Chocolate, Strawberry
- **2 toppings**: Sprinkles, Nuts

How many DIFFERENT ice cream combinations can you make?

```
Vanilla + Sprinkles    Vanilla + Nuts
Chocolate + Sprinkles  Chocolate + Nuts
Strawberry + Sprinkles Strawberry + Nuts
```

That's `3 × 2 = 6` different combinations — NOT `3 + 2 = 5`!

**Why multiply?** Because for EACH flavor (3 choices), you can pair it with EACH topping (2 choices). The choices are **independent** — picking vanilla doesn't stop you from also picking sprinkles or nuts.

### 🌳 Now Apply This to BSTs

When the root is `i`, the tree looks like this:

```
        i  (root)
       / \
   [LEFT] [RIGHT]
   subtree subtree
```

The left subtree and right subtree are **completely independent**:
- The left subtree has its own possible shapes (let's call this `L` shapes)
- The right subtree has its own possible shapes (let's call this `R` shapes)
- For EACH shape of left subtree, the right subtree can be ANY of its `R` shapes
- So total trees with root `i` = `L × R`

**Concrete Example:** For `n = 3`, when root = 3:
- Left subtree has 2 nodes {1, 2} → can have **2 shapes** (Shape A, Shape B)
- Right subtree has 0 nodes → only **1 "shape"** (nothing/null)

```
Shape A for left:    Shape B for left:
     1                    2
      \                  /
       2                1

Pairing with right (null):

Tree 1: root=3, left=Shape A, right=null    Tree 2: root=3, left=Shape B, right=null
       3                                            3
      /                                            /
     1                                            2
      \                                          /
       2                                        1
```

`2 left shapes × 1 right shape = 2 unique trees` ✅

If we ADDED instead: `2 + 1 = 3`, but there are only 2 trees! So multiplication is correct.

### ➕ So Where Do We ADD Then?

Good question! We use BOTH multiplication AND addition in this problem. Here's the simple rule:

- **MULTIPLY** when two things happen **TOGETHER** (left subtree AND right subtree exist together in one tree)
- **ADD** when you have **SEPARATE CASES** that don't happen together (root = 1, OR root = 2, OR root = 3 — only one root at a time)

**Where we ADD in this problem:**

For `n = 3`, the root can be 1, 2, or 3. These are **separate cases** — a tree has only ONE root, not all three at once. So we count each case separately and **add** them up:

```
Total trees = (Trees with root 1) + (Trees with root 2) + (Trees with root 3)
            = (1 × 2)             + (1 × 1)             + (2 × 1)
            =    2                +    1                +    2
            = 5 ✅
```

**Simple way to remember:**
- Inside each case: left AND right go together → **multiply** (×)
- Between different cases: it's either this case OR that case → **add** (+)

That's why the final formula has BOTH operations:
```
numTrees(n) = numTrees(0)×numTrees(n-1)   ← case: root = 1
            + numTrees(1)×numTrees(n-2)   ← case: root = 2
            + numTrees(2)×numTrees(n-3)   ← case: root = 3
            + ...                          ← and so on for all roots
```

### Step 5: The Recurrence Relation

```
numTrees(n) = Σ (for i = 1 to n) numTrees(i - 1) × numTrees(n - i)
```

Where:
- `i` is the root value
- `numTrees(i - 1)` = number of unique left subtrees (i-1 nodes smaller than root)
- `numTrees(n - i)` = number of unique right subtrees (n-i nodes larger than root)

**Base cases:**
- `numTrees(0) = 1` → empty tree counts as one structure
- `numTrees(1) = 1` → single node, one structure

### 🔑 Wait — Why is `numTrees(0) = 1` and not `0`?

**This is the most confusing part! Let's understand it slowly, step by step.**

#### First, let's clarify the confusion

When you hear "0 nodes", you might think: *"0 nodes means NO tree exists, so the count should be 0, right?"*

**That intuition is WRONG here, and here's why:** We're NOT asking *"Is there a tree?"* — we're asking *"How many ways can this subtree slot look?"*

#### 🥡 The Empty Lunchbox Analogy

Imagine your mom packs your lunchbox. She asks: *"How many ways can your lunchbox look?"*

- If you have **1 sandwich**: There's **1 way** (lunchbox has 1 sandwich)
- If you have **2 sandwiches**: There might be **2 ways** (arranged side by side, or stacked)
- If you have **0 sandwiches** (empty lunchbox): How many ways? 

It's **1 way** — the empty lunchbox! There's only ONE way for it to be empty. It's not 0 ways (that would mean "no lunchbox exists at all").

**Key idea:** "Empty" is itself a valid state, and there's exactly **1 way** to be empty.

#### 🎯 Applying this to BSTs

Look at this tree where root = 1:
```
  1
   \
    2
     \
      3
```

The root `1` has:
- **Left child slot**: EMPTY (null) — this slot exists, it's just filled with "nothing"
- **Right child slot**: filled with a subtree containing 2 and 3

The left slot being "empty" is **one specific configuration**. There's exactly **1 way** for it to be empty. So we count it as 1.

#### 🧮 What goes wrong if `numTrees(0) = 0`?

Let's pretend `numTrees(0) = 0` and see what breaks.

For `n = 3` with root = 1:
- Left subtree has 0 nodes → `numTrees(0)` = ?
- Right subtree has 2 nodes → `numTrees(2) = 2`
- Trees with root 1 = `numTrees(0) × numTrees(2)`

**If `numTrees(0) = 0`:** `0 × 2 = 0` → "There are ZERO trees with root 1" ❌

But wait! We can clearly DRAW 2 trees with root 1:
```
  1           1
   \           \
    3           2
   /             \
  2               3
```

So `numTrees(0) = 0` gives us the WRONG answer. We need `numTrees(0) = 1` so that `1 × 2 = 2` (the correct answer).

#### 💡 The Real Meaning of `numTrees(0) = 1`

Don't think of it as: *"An empty tree is a valid BST"* ❌

Think of it as: *"There is exactly 1 way for a subtree slot to be empty/null"* ✅

It's like a **placeholder value**. We need it to be `1` (not `0`) because multiplying by `1` keeps the count unchanged — which is exactly what we want when one side of the tree has no nodes.

#### 🔢 Math Connection

This is similar to other "empty case = 1" rules in math:
- `0! = 1` (factorial of zero is 1, not 0)
- The product of nothing = 1 (called the "empty product")
- `x⁰ = 1` (any number to the power 0 is 1)

These all exist because they make formulas work correctly when applied to "empty" cases. Same idea here!

#### ✅ Verification with All 3 Roots (for n = 3)

| Root | Left nodes | Right nodes | Calculation | Trees |
|------|-----------|-------------|-------------|-------|
| 1 | 0 (empty) | 2 | `1 × 2` | 2 ✅ |
| 2 | 1 | 1 | `1 × 1` | 1 ✅ |
| 3 | 2 | 0 (empty) | `2 × 1` | 2 ✅ |

Notice how root=1 and root=3 both rely on `numTrees(0) = 1` to give the correct answer. If we used `0`, both would become `0`, and we'd get a total of `0 + 1 + 0 = 1` instead of `5`. ❌

**Bottom line:** `numTrees(0) = 1` is a **counting convention** that says *"empty = 1 way"*, and it makes our multiplication formula work correctly when a subtree has no nodes.

### Step 6: Verify the recurrence for n = 4

```
numTrees(4) = numTrees(0)×numTrees(3) + numTrees(1)×numTrees(2) + numTrees(2)×numTrees(1) + numTrees(3)×numTrees(0)
            = 1×5 + 1×2 + 2×1 + 5×1
            = 5 + 2 + 2 + 5
            = 14
```

This is correct! (These are the Catalan numbers: 1, 1, 2, 5, 14, 42, ...)

---

## Approach 1: Brute Force (Simple Recursion)

### Algorithm

1. Define `numTrees(n)` = number of unique BSTs with `n` nodes.
2. **Base case:** If `n <= 1`, return 1 (empty tree or single node = 1 tree).
3. **Recursive case:** Try each value `i` from 1 to n as the root:
   - Left subtree has `i - 1` nodes → `numTrees(i - 1)` ways
   - Right subtree has `n - i` nodes → `numTrees(n - i)` ways
   - Multiply them (independent choices) and add to total.
4. Return total count.

### Code (JavaScript)

```javascript
/**
 * @param {number} n
 * @return {number}
 */
var numTrees = function (n) {

    const solve = (nodesCount) => {

        //baseCase
        // 0 nodes → 1 way for a subtree to be absent (null), needed for multiplication
        // 1 node → only 1 possible tree (the single node itself)
        if (nodesCount <= 1) {
            return 1
        }

        // Variable to accumulate the total count of unique BSTs
        let totalTrees = 0;

        // Try each value i (from 1 to nodesCount) as the ROOT of the BST
        for (let i = 1; i <= nodesCount; i++) {

            // When i is the root:
            // Left subtree contains values {1, 2, ..., i-1} → (i - 1) nodes
            let noOfLeftSubtree = solve(i - 1);

            // Right subtree contains values {i+1, i+2, ..., nodesCount} → (nodesCount - i) nodes
            let noOfRightSubtree = solve(nodesCount - i);

            // Each combination of (left shape, right shape) makes a unique tree
            // Multiplication principle: independent choices multiply
            totalTrees += noOfLeftSubtree * noOfRightSubtree;

        }
        return totalTrees
    }
    return solve(n)

};
```

### Line-by-Line Explanation

| Line | Code | Explanation |
|------|------|-------------|
| 1 | `var numTrees = function (n)` | Main function takes `n` — the number of nodes |
| 2 | `const solve = (nodesCount) => {` | Inner recursive helper. `nodesCount` = how many nodes to form a BST with |
| 3 | `if (nodesCount <= 1) { return 1 }` | Base case: 0 nodes → 1 way to be null (for multiplication); 1 node → only 1 tree |
| 4 | `let totalTrees = 0` | Initialize counter to sum up all possible BSTs for this `nodesCount` |
| 5 | `for (let i = 1; i <= nodesCount; i++)` | Try each value from 1 to nodesCount as the root |
| 6 | `let noOfLeftSubtree = solve(i - 1)` | Recursively count BSTs from `(i-1)` nodes that go in the left subtree |
| 7 | `let noOfRightSubtree = solve(nodesCount - i)` | Recursively count BSTs from `(nodesCount-i)` nodes that go in the right subtree |
| 8 | `totalTrees += noOfLeftSubtree * noOfRightSubtree` | Add the product (each left shape pairs with each right shape independently) |
| 9 | `return totalTrees` | Return the total count of unique BSTs for this nodesCount |
| 10 | `return solve(n)` | Start recursion with the full `n` nodes |

### Time & Space Complexity (Brute Force)

- **Time:** O(3^n) — The recurrence is the Catalan number recurrence, which without memoization leads to exponential time (each call branches into n sub-calls, with heavy overlap)
- **Space:** O(n) — Recursion stack depth is at most n levels deep

---

### Dry Run: Brute Force — Example 1 (n = 3)

```
n = 3 → values are {1, 2, 3}
```

**Full Recursion Tree:**

We start with `solve(3)`.

```
solve(3):  [nodesCount = 3]
  Base case? 3 > 1, so NO.
  totalTrees = 0

  Loop i = 1 to 3:

  ── i = 1 (root = 1):
  │   noOfLeftSubtree = solve(1 - 1) = solve(0)
  │     → nodesCount=0 ≤ 1, base case → return 1
  │   noOfLeftSubtree = 1
  │
  │   noOfRightSubtree = solve(3 - 1) = solve(2)
  │     → nodesCount=2, 2 > 1, not base case
  │     totalTrees = 0
  │
  │     ── i = 1 (root = 1):
  │     │   noOfLeftSubtree = solve(0) → base case → 1
  │     │   noOfRightSubtree = solve(1) → base case → 1
  │     │   totalTrees += 1 × 1 = 1
  │     │   totalTrees = 1
  │     │
  │     ── i = 2 (root = 2):
  │     │   noOfLeftSubtree = solve(1) → base case → 1
  │     │   noOfRightSubtree = solve(0) → base case → 1
  │     │   totalTrees += 1 × 1 = 1
  │     │   totalTrees = 2
  │
  │     → solve(2) returns 2
  │   noOfRightSubtree = 2
  │
  │   totalTrees += 1 × 2 = 2
  │   totalTrees = 2
  │
  ── i = 2 (root = 2):
  │   noOfLeftSubtree = solve(2 - 1) = solve(1)
  │     → nodesCount=1 ≤ 1, base case → return 1
  │   noOfLeftSubtree = 1
  │
  │   noOfRightSubtree = solve(3 - 2) = solve(1)
  │     → nodesCount=1 ≤ 1, base case → return 1
  │   noOfRightSubtree = 1
  │
  │   totalTrees += 1 × 1 = 1
  │   totalTrees = 3
  │
  ── i = 3 (root = 3):
  │   noOfLeftSubtree = solve(3 - 1) = solve(2)
  │     → Already computed above, but brute force recomputes it!
  │     totalTrees_inner = 0
  │
  │     ── i = 1: noOfLeftSubtree=solve(0)=1, noOfRightSubtree=solve(1)=1 → 1×1=1
  │     ── i = 2: noOfLeftSubtree=solve(1)=1, noOfRightSubtree=solve(0)=1 → 1×1=1
  │     totalTrees_inner = 2
  │
  │     → solve(2) returns 2  ← RECOMPUTED! (OVERLAPPING SUBPROBLEM!)
  │   noOfLeftSubtree = 2
  │
  │   noOfRightSubtree = solve(3 - 3) = solve(0)
  │     → nodesCount=0 ≤ 1, base case → return 1
  │   noOfRightSubtree = 1
  │
  │   totalTrees += 2 × 1 = 2
  │   totalTrees = 5

→ solve(3) returns 5 ✅
```

**Summary table of all calls:**

| Call | solve(nodesCount) | Root i values tried | Computed as | Result |
|------|-------------------|--------------------|----|--------|
| 1 | `solve(3)` | i=1,2,3 | 1×2 + 1×1 + 2×1 | **5** |
| 2 | `solve(0)` | — | base case | **1** |
| 3 | `solve(2)` | i=1,2 | 1×1 + 1×1 | **2** (1st computation) |
| 4 | `solve(0)` | — | base case | **1** |
| 5 | `solve(1)` | — | base case | **1** |
| 6 | `solve(1)` | — | base case | **1** |
| 7 | `solve(0)` | — | base case | **1** |
| 8 | `solve(1)` | — | base case | **1** |
| 9 | `solve(1)` | — | base case | **1** |
| 10 | `solve(2)` | i=1,2 | 1×1 + 1×1 | **2** (RECOMPUTED! 🔴) |
| 11 | `solve(0)` | — | base case | **1** |
| 12 | `solve(1)` | — | base case | **1** |
| 13 | `solve(1)` | — | base case | **1** |
| 14 | `solve(0)` | — | base case | **1** |
| 15 | `solve(0)` | — | base case | **1** |

> **Notice:** `solve(2)` was computed **twice** (calls #3 and #10) with the same result! `solve(0)` and `solve(1)` were called many times too. This is the classic **overlapping subproblems** pattern → memoization will help!

---

### Dry Run: Brute Force — Example 2 (n = 1)

```
n = 1 → values are {1}
```

```
solve(1):  [nodesCount = 1]
  Base case? nodesCount=1, 1 ≤ 1 → YES
  return 1 ✅
```

> With just 1 node, there's exactly **1 BST** — the single node itself. ✅

---

## Approach 2: Top-Down DP (Memoization) — Optimized Recursion

### Why Memoize?

In the brute force dry run, we saw that `numTrees(2)` was computed **twice**, and for larger `n`, this redundancy grows exponentially. `numTrees(n)` only depends on `n` — a single parameter — so there are only `n + 1` unique subproblems (for values 0 through n). Without memoization, we recompute them over and over.

Memoization stores the result the **first time** we compute `numTrees(k)`, and every subsequent call with the same `k` just looks up the stored answer in O(1).

### Algorithm

1. Same recursion as brute force.
2. Create a `memo` array of size `n + 1` initialized to `-1` (meaning "not yet computed").
3. **Before computing**, check if `memo[n] !== -1` → if yes, return stored result.
4. **After computing**, store the result in `memo[n]`.

### Code (JavaScript)

```javascript
// Function to count structurally unique BSTs using Top-Down DP (Memoization)
// Parameter: n = number of nodes (values from 1 to n)
var numTrees = function(n) {

    // Create a memo array of size (n+1), filled with -1
    // memo[k] = number of unique BSTs with k nodes (-1 = not yet computed)
    // We need indices 0 to n, so size is n+1
    let memo = new Array(n + 1).fill(-1);

    // Helper function: returns the number of unique BSTs with 'num' nodes
    function solve(num) {

        // BASE CASE: 0 nodes → 1 way to be null (needed for multiplication)
        // 1 node → only 1 possible tree (the single node itself)
        if (num <= 1) return 1;

        // MEMO CHECK: If already computed, return cached result immediately
        // This is the KEY optimization — avoids redundant recursion
        if (memo[num] !== -1) return memo[num];

        // Variable to accumulate the total count of unique BSTs
        let total = 0;

        // Try each value i (from 1 to num) as the ROOT
        for (let i = 1; i <= num; i++) {

            // Left subtree has (i - 1) nodes → count unique BSTs for it
            let leftCount = solve(i - 1);

            // Right subtree has (num - i) nodes → count unique BSTs for it
            let rightCount = solve(num - i);

            // Multiply: each left shape × each right shape = unique combination
            total += leftCount * rightCount;
        }

        // STORE the result in memo before returning
        // Future calls with same 'num' will skip all recursion
        memo[num] = total;
        return memo[num];
    }

    // Start the recursion with n nodes
    return solve(n);
};
```

### Line-by-Line Explanation

| Line | Code | Explanation |
|------|------|-------------|
| 1 | `var numTrees = function(n)` | Main function takes `n` — total number of nodes |
| 2 | `let memo = new Array(n + 1).fill(-1)` | Create memo array for values 0 to n, all set to -1 (not computed). `memo[k]` will store the answer for k nodes. |
| 3 | `function solve(num)` | Recursive helper that returns the number of unique BSTs with `num` nodes |
| 4 | `if (num <= 1) return 1` | Base case: 0 nodes → 1 way to be null; 1 node → 1 tree |
| 5 | `if (memo[num] !== -1) return memo[num]` | **Memo check:** if we've already computed this, return cached result instantly. This prevents re-exploring the entire sub-tree. |
| 6 | `let total = 0` | Initialize counter for this subproblem |
| 7 | `for (let i = 1; i <= num; i++)` | Try each node as root (from 1 to num) |
| 8 | `let leftCount = solve(i - 1)` | Recursively count BSTs for the left subtree (i-1 nodes) |
| 9 | `let rightCount = solve(num - i)` | Recursively count BSTs for the right subtree (num-i nodes) |
| 10 | `total += leftCount * rightCount` | Add the product — each left shape pairs independently with each right shape |
| 11 | `memo[num] = total` | **Store** result in memo. Any future call to `solve(num)` returns this in O(1). |
| 12 | `return memo[num]` | Return the stored result |
| 13 | `return solve(n)` | Start recursion with the full n nodes |

### Time & Space Complexity (Top-Down)

**Time: O(n²)**

1. How many unique subproblems? `num` ranges from 0 to n → **n + 1** unique subproblems.
2. Each subproblem is computed **only once** (subsequent calls hit memo → O(1)).
3. Each computation does a loop of up to `n` iterations.
4. Total = (n + 1) × O(n) = **O(n²)**.

**Space: O(n)**

- Memo array: n + 1 entries → O(n)
- Recursion stack: at most n levels deep → O(n)
- Total: **O(n)**

---

### Dry Run: Top-Down (Memoization) — Example 1 (n = 3)

```
n = 3

Initial memo array (size 4, indices 0 to 3), all -1:
Index:    0    1    2    3
memo:  [ -1,  -1,  -1,  -1 ]
```

**Call-by-call trace:**

```
Call solve(3): [num = 3]
  Base case? 3 > 1 → NO
  Memo check? memo[3] = -1 → NOT cached, compute
  total = 0

  ── i = 1 (root = 1):
  │   leftCount = solve(0)
  │     → Base case: num=0 ≤ 1 → return 1
  │   leftCount = 1
  │
  │   rightCount = solve(2)
  │     │
  │     Call solve(2): [num = 2]
  │       Base case? 2 > 1 → NO
  │       Memo check? memo[2] = -1 → NOT cached, compute
  │       total = 0
  │
  │       ── i = 1 (root = 1):
  │       │   leftCount = solve(0) → base case → 1
  │       │   rightCount = solve(1) → base case → 1
  │       │   total += 1 × 1 = 1
  │       │   total = 1
  │       │
  │       ── i = 2 (root = 2):
  │       │   leftCount = solve(1) → base case → 1
  │       │   rightCount = solve(0) → base case → 1
  │       │   total += 1 × 1 = 1
  │       │   total = 2
  │
  │       memo[2] = 2
  │       ┌──────────────────────────────────┐
  │       │ Memo updated:                    │
  │       │ Index:   0    1    2    3         │
  │       │ memo: [ -1,  -1,   2,  -1 ] ← NEW │
  │       └──────────────────────────────────┘
  │       return 2
  │
  │   rightCount = 2
  │   total += 1 × 2 = 2
  │   total = 2
  │
  ── i = 2 (root = 2):
  │   leftCount = solve(1)
  │     → Base case: num=1 ≤ 1 → return 1
  │   leftCount = 1
  │
  │   rightCount = solve(1)
  │     → Base case: num=1 ≤ 1 → return 1
  │   rightCount = 1
  │
  │   total += 1 × 1 = 1
  │   total = 3
  │
  ── i = 3 (root = 3):
  │   leftCount = solve(2)
  │     → Memo check: memo[2] = 2 → ALREADY COMPUTED! ⚡ Return 2 immediately
  │   leftCount = 2
  │
  │   rightCount = solve(0)
  │     → Base case: num=0 ≤ 1 → return 1
  │   rightCount = 1
  │
  │   total += 2 × 1 = 2
  │   total = 5

  memo[3] = 5
  ┌──────────────────────────────────┐
  │ Final memo table:                │
  │ Index:   0    1    2    3        │
  │ memo: [ -1,  -1,   2,   5 ]     │
  │                                  │
  │ Note: memo[0] and memo[1] are   │
  │ never stored because they hit   │
  │ the base case before the memo   │
  │ check.                          │
  └──────────────────────────────────┘
  return 5 ✅
```

**Summary table of all calls:**

| Call # | solve(num) | Memo Hit? | Root i values tried | Computed as | Result | Memo Update |
|--------|-----------|-----------|--------------------|----|--------|-------------|
| 1 | `solve(3)` | No (-1) | i=1,2,3 | 1×2 + 1×1 + 2×1 | **5** | memo[3]=5 |
| 2 | `solve(0)` | — | base case | n ≤ 1 | **1** | — |
| 3 | `solve(2)` | No (-1) | i=1,2 | 1×1 + 1×1 | **2** | memo[2]=2 |
| 4 | `solve(0)` | — | base case | n ≤ 1 | **1** | — |
| 5 | `solve(1)` | — | base case | n ≤ 1 | **1** | — |
| 6 | `solve(1)` | — | base case | n ≤ 1 | **1** | — |
| 7 | `solve(0)` | — | base case | n ≤ 1 | **1** | — |
| 8 | `solve(1)` | — | base case | n ≤ 1 | **1** | — |
| 9 | `solve(1)` | — | base case | n ≤ 1 | **1** | — |
| 10 | `solve(2)` | **YES ⚡** | cached | — | **2** | — |
| 11 | `solve(0)` | — | base case | n ≤ 1 | **1** | — |

> **Key observations:**
> - Call #10 (`solve(2)`) hit the memo cache ⚡ — saved us from recomputing the entire subtree!
> - Only **2 unique states** were actually computed and stored (memo[2] and memo[3]). Base cases (0 and 1) return directly without memo storage.
> - The answer `memo[3] = 5` tells us there are 5 structurally unique BSTs with 3 nodes.

---

### Dry Run: Top-Down (Memoization) — Example 2 (n = 1)

```
n = 1

Initial memo array (size 2, indices 0 to 1):
Index:    0    1
memo:  [ -1,  -1 ]
```

```
Call solve(1): [num = 1]
  Base case? num=1 ≤ 1 → YES
  return 1 ✅
```

> With 1 node, the base case fires immediately. Only **1 BST** exists — the single node itself. ✅
> The memo array is never even used (base case returns before memo check).

---

## Reading the Memo Table — What does each cell mean?

```
Final memo table for n = 3:
Index:   0    1    2    3
memo: [ -1,  -1,   2,   5 ]
```

**How to read:**
- `memo[2] = 2`: There are **2** structurally unique BSTs with 2 nodes
- `memo[3] = 5`: There are **5** structurally unique BSTs with 3 nodes (this is our answer!)
- `memo[0] = -1` and `memo[1] = -1`: These were never stored because the base case handles them before the memo check — their values are 1.

---

## Key Takeaways

### 1. Core Insight
The number of BSTs with `n` nodes = sum over all possible roots `i` of `(BSTs with i-1 nodes) × (BSTs with n-i nodes)`.

### 2. Why Multiply?
Left and right subtrees are **independent**. Each left shape can pair with each right shape to form a unique tree → **multiplication principle**.

### 3. Why `numTrees(0) = 1`?
It does **NOT** mean "an empty tree is a valid BST". It means **"there is 1 way for a subtree to be absent (null)"**. Setting it to 0 would incorrectly zero out any tree where a root has a null left or right child (because `0 × anything = 0`).

### 4. Connection to Catalan Numbers
This recurrence produces the famous **Catalan numbers**: 1, 1, 2, 5, 14, 42, 132, ...

The nth Catalan number counts many things in combinatorics: BSTs, valid parentheses, mountain ranges, etc.

### 5. Comparison

| | Brute Force | Top-Down DP |
|---|---|---|
| **Time** | O(3^n) — exponential | O(n²) — polynomial |
| **Space** | O(n) — recursion stack | O(n) — memo + stack |
| **Repeated work?** | Yes — same states computed many times | No — each state computed once |
| **For n=19?** | Slow (millions of calls) | Fast (≈ 361 operations) |
