# Populating Next Right Pointers in Each Node II

**LeetCode Problem:** [117. Populating Next Right Pointers in Each Node II](https://leetcode.com/problems/populating-next-right-pointers-in-each-node-ii/description/)

---

## Learning Notes:

- This problem is a bit tricky. Solve it as many times possible. And always go through dry run to understand it more clearly.

## Problem Statement

Given a binary tree, each node has an extra pointer called `next`. Populate each `next` pointer to point to its **next right node** on the same level. If there is no next right node, the `next` pointer should be set to `NULL`.

Initially, all `next` pointers are set to `NULL`.

**Node Definition:**
```javascript
function Node(val, left, right, next) {
    this.val = val === undefined ? 0 : val;
    this.left = left === undefined ? null : left;
    this.right = right === undefined ? null : right;
    this.next = next === undefined ? null : next;
}
```

### Examples

**Example 1:**
```
Input: root = [1,2,3,4,5,null,7]

        1
       / \
      2    3
     / \    \
    4   5    7

Output: [1,#,2,3,#,4,5,7,#]

        1 → NULL
       / \
      2 →  3 → NULL
     / \    \
    4→  5 →  7 → NULL
```
- `#` in the output represents the end of each level (where `next` is `NULL`)
- Node 2's `next` → Node 3
- Node 4's `next` → Node 5, Node 5's `next` → Node 7

**Example 2:**
```
Input: root = []
Output: []
```

### Key Constraints
- Number of nodes: `0` to `6000`
- Node values: `-100` to `100`
- The tree is **NOT necessarily a perfect binary tree** (nodes can be missing — unlike Problem 116)

---

## Understanding the Problem

Think of the tree as rows of people standing in a line. Each person needs to know **who is standing to their right** on the same row.

```
Level 0:    1                →  1 points to NULL (no one to the right)
Level 1:    2    3           →  2 points to 3, 3 points to NULL
Level 2:    4   5    7       →  4 points to 5, 5 points to 7, 7 points to NULL
```

The tricky part: Node 5 and Node 7 are **not siblings** (they don't share the same parent), but they are on the **same level**, so 5's `next` must still point to 7. We need to connect nodes across different parents!

Also notice: Node 3 has **no left child** — the tree is not perfect. This means we can't assume every node has both children. We must handle missing children carefully.

---

## Building Intuition Using an Example

Let's walk through Example 1 step by step to discover the pattern.

```
        1
       / \
      2    3
     / \    \
    4   5    7
```

### What do we need to do?

We need to go **level by level** and connect all nodes on the same level from left to right:

**Level 0:** Only node `1` → `1.next = NULL`

**Level 1:** Nodes `2` and `3` → `2.next = 3`, `3.next = NULL`

**Level 2:** Nodes `4`, `5`, and `7` → `4.next = 5`, `5.next = 7`, `7.next = NULL`

### How do we traverse level by level?

The most natural way is **BFS (Breadth-First Search)** using a queue! BFS processes nodes level by level, which is exactly what we need.

### BFS Intuition — Step by Step

**Step 1:** Start with root in queue → `queue = [1]`

**Step 2:** Process Level 0
- Pull out all nodes at this level: `[1]`
- Connect them: 1 is alone → `1.next = NULL`
- Add their children to queue: `queue = [2, 3]`

**Step 3:** Process Level 1
- Pull out all nodes at this level: `[2, 3]`
- Connect them: `2.next = 3`, `3.next = NULL`
- Add their children to queue: `queue = [4, 5, 7]`
  - Node 2 has children 4, 5
  - Node 3 has no left child, only right child 7

**Step 4:** Process Level 2
- Pull out all nodes at this level: `[4, 5, 7]`
- Connect them: `4.next = 5`, `5.next = 7`, `7.next = NULL`
- Add their children to queue: `queue = []` (no more children)

**Done!** Queue is empty.

### The Key Pattern

At each level, we know how many nodes are in the queue (that's the level size). We process exactly that many nodes, connecting each one to the next. This naturally handles the "connecting across different parents" problem because the queue has ALL nodes at a level regardless of their parents.

---

## Brute Force Approach (BFS with Queue)

### Why is this "Brute Force"?

It uses **O(n) extra space** for the queue. The follow-up challenge asks us to do it in O(1) space. So while this is a clean and correct solution, it's not space-optimal.

### Algorithm

```
1. If root is null, return null
2. Initialize a queue with root
3. While queue is not empty:
   a. Get the current level size (number of nodes in queue)
   b. Process each node at this level:
      - Dequeue the node
      - If it's NOT the last node in this level, set node.next = front of queue
      - If it IS the last node, node.next stays NULL
      - Add its left and right children to the queue (if they exist)
4. Return root
```

### Code — Brute Force (JavaScript)

```javascript
var connect = function(root) {
    if (!root) return null;
    
    const queue = [root];
    
    while (queue.length > 0) {
        const levelSize = queue.length;
        
        for (let i = 0; i < levelSize; i++) {
            const node = queue.shift();
            
            if (i < levelSize - 1) {
                node.next = queue[0];
            }
            
            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }
    }
    
    return root;
};
```

### Line-by-Line Explanation (Brute Force)

| Line | What it does |
|------|-------------|
| `if (!root) return null` | Base case: empty tree → nothing to connect, return null |
| `const queue = [root]` | Initialize BFS queue with just the root node |
| `while (queue.length > 0)` | Keep processing as long as there are nodes to visit |
| `const levelSize = queue.length` | **Snapshot** the current queue size. This tells us how many nodes are at the current level. We must capture this BEFORE we start adding children! |
| `for (let i = 0; i < levelSize; i++)` | Process exactly `levelSize` nodes (all nodes at this level) |
| `const node = queue.shift()` | Dequeue the front node (FIFO) |
| `if (i < levelSize - 1)` | If this is NOT the last node at this level... |
| `node.next = queue[0]` | ...set its `next` to the node that's now at the front of the queue. This works because the next node at this level is always at the front of the queue (we haven't added its children yet!) |
| `if (node.left) queue.push(node.left)` | Add left child to queue for next level processing (if it exists) |
| `if (node.right) queue.push(node.right)` | Add right child to queue for next level processing (if it exists) |
| `return root` | Return the modified tree |

### Why `queue[0]` gives us the next right node?

This is a subtle but crucial point. Inside the loop, when we process node `i`:
- We've already dequeued nodes `0` through `i` from this level
- We haven't yet dequeued node `i+1` from this level
- Node `i+1` is sitting at `queue[0]` (front of queue)
- Children of nodes `0` through `i-1` are at the **back** of the queue, but node `i`'s children haven't been added yet

So `queue[0]` is guaranteed to be the next node at the **same level**, not a child from the next level!

### But wait — doesn't pushing children inside the loop break `levelSize`?

You might wonder: we're modifying the queue (pushing children) inside the `for` loop, but `levelSize` was calculated outside the loop using `queue.length`. Since arrays are pass-by-reference in JavaScript, doesn't changing the queue affect `levelSize`?

**No!** Because `levelSize` is **not** a reference to `queue.length` — it's a **copy of the number**.

```javascript
const levelSize = queue.length;  // copies the VALUE 2 into levelSize
```

`queue.length` is a **number** (primitive type). In JavaScript, primitives (`number`, `string`, `boolean`, `null`, `undefined`) are **always copied by value**, not by reference. So `levelSize` and `queue.length` become **two completely independent variables**:

```javascript
const queue = [2, 3];
const levelSize = queue.length;  // levelSize = 2 (independent copy)

queue.push(4, 5);               // queue = [2, 3, 4, 5]

console.log(queue.length);      // 4  ← changed
console.log(levelSize);         // 2  ← unchanged!
```

**Quick trace for Level 1:**

| Step | Action | queue | queue.length | levelSize |
|------|--------|-------|-------------|-----------|
| Before loop | `levelSize = queue.length` | [2, 3] | 2 | **2** |
| i=0 | `shift()` → node 2 | [3] | 1 | **2** |
| i=0 | push 4, 5 | [3, 4, 5] | 3 | **2** |
| i=1 | `shift()` → node 3 | [4, 5] | 2 | **2** |
| i=1 | push 7 | [4, 5, 7] | 3 | **2** |
| Loop ends | `i=2`, `2 < 2`? No → stop | [4, 5, 7] | 3 | **2** |

The loop ran exactly **2 times** (for nodes 2 and 3 only). Children 4, 5, 7 stay in the queue for the **next** iteration of the `while` loop.

**TL;DR:**
- `queue` → reference to an array object → **shared**, mutations visible everywhere
- `levelSize = queue.length` → copies the **number** → **independent**, never changes

---

### Dry Run — Brute Force

#### Example 1: `root = [1,2,3,4,5,null,7]`

```
        1
       / \
      2    3
     / \    \
    4   5    7
```

---

**Initial State:**
```
queue = [1]
```

---

**Level 0 — Processing:** `levelSize = 1`

| i | node | i < levelSize - 1? | Action | node.next | Children added | queue after |
|---|------|---------------------|--------|-----------|----------------|-------------|
| 0 | 1 | `0 < 0`? No | Last node at level | NULL (default) | left=2, right=3 | [2, 3] |

**After Level 0:**
```
1 → NULL
queue = [2, 3]
```

---

**Level 1 — Processing:** `levelSize = 2`

| i | node | i < levelSize - 1? | Action | node.next | Children added | queue after |
|---|------|---------------------|--------|-----------|----------------|-------------|
| 0 | 2 | `0 < 1`? Yes | `node.next = queue[0]` | `2.next = 3` | left=4, right=5 | [3, 4, 5] |
| 1 | 3 | `1 < 1`? No | Last node at level | NULL (default) | right=7 (no left!) | [4, 5, 7] |

**After Level 1:**
```
2 → 3 → NULL
queue = [4, 5, 7]
```

**Key moment:** When processing node 2 (i=0), `queue[0]` is node 3 — the next node at the same level. Even though we push children 4 and 5, they go to the **back** of the queue. Node 3 stays at the front.

**Another key moment:** Node 3 has **no left child**. We only push its right child (7). This is why this problem is harder than Problem 116 — we can't assume both children exist.

---

**Level 2 — Processing:** `levelSize = 3`

| i | node | i < levelSize - 1? | Action | node.next | Children added | queue after |
|---|------|---------------------|--------|-----------|----------------|-------------|
| 0 | 4 | `0 < 2`? Yes | `node.next = queue[0]` | `4.next = 5` | none (leaf) | [5, 7] |
| 1 | 5 | `1 < 2`? Yes | `node.next = queue[0]` | `5.next = 7` | none (leaf) | [7] |
| 2 | 7 | `2 < 2`? No | Last node at level | NULL (default) | none (leaf) | [] |

**After Level 2:**
```
4 → 5 → 7 → NULL
queue = []  → loop ends
```

**Key moment:** Node 5's `next` points to Node 7 even though they have **different parents** (5's parent is 2, 7's parent is 3). BFS naturally handles this because both nodes are in the queue at the same level.

---

**Final Result:**
```
        1 → NULL
       / \
      2 →  3 → NULL
     / \    \
    4→  5 →  7 → NULL
```

Output: `[1,#,2,3,#,4,5,7,#]` ✅ Matches expected output!

---

#### Example 2: `root = []`

```
root = null
```

**Execution:**
```javascript
if (!root) return null;   // root is null → return null immediately
```

Output: `[]` ✅ Matches expected output!

---

### Time and Space Complexity (Brute Force)

**Time Complexity: O(n)**

- We visit every node exactly once
- For each node, we do constant work: dequeue, set `next`, enqueue children
- Total: O(n)

**How did we arrive at O(n)?**
- The `while` loop runs once per level
- The inner `for` loop processes every node at that level
- Combined, the inner loop runs exactly `n` times total (once per node)
- Each iteration does O(1) work
- Total: n × O(1) = O(n)

**Space Complexity: O(n)**

- The queue can hold at most all nodes at the widest level
- In the worst case (a complete binary tree), the last level has ~n/2 nodes
- So the queue can hold up to O(n/2) = O(n) nodes
- This is why it's the "brute force" — we use extra space for the queue

**Why O(n) space in the worst case?**
```
Complete binary tree with 7 nodes:
        1
       / \
      2    3
     / \  / \
    4  5 6   7

Last level has 4 nodes (> half of 7)
Queue at level 2: [4, 5, 6, 7] → 4 elements
```

For a tree with n nodes, the last level of a complete tree has roughly n/2 nodes, so the queue needs O(n) space.

---

## Optimized Approach (O(1) Space — Using Next Pointers)

### Starting from the Brute Force — What Can We Improve?

In the brute force, we used a **queue** to traverse each level. The queue is what costs us O(n) space. Can we get rid of it?

Let's think about **what the queue does for us:**
- It tells us which nodes are at the **current level**
- It lets us go through them **one by one, left to right**

Now here's the key question: **is there another way to go through all nodes at a level, left to right, without a queue?**

### The "Aha!" Moment

Look at what we're building! After we process Level 0 and Level 1 in the brute force:

```
Level 0:    1 → NULL            (1.next = NULL)
Level 1:    2 → 3 → NULL        (2.next = 3, 3.next = NULL)
```

**Level 1 is now a linked list!** We can traverse it by following `next` pointers: start at `2`, then `2.next = 3`, then `3.next = NULL` → done!

So **we don't need a queue to traverse Level 1.** We already have `next` pointers connecting all nodes at that level. We can just walk through them like a linked list.

**The big idea:** While walking through Level 1 (using its `next` pointers), we can look at each node's children and connect them to build Level 2's linked list.

```
Walking Level 1:   2 → 3 → NULL
                   ↓ ↓    ↓
Level 2 children:  4  5    7        → connect them: 4 → 5 → 7 → NULL
```

Then we walk Level 2 using its `next` pointers to build Level 3... and so on!

### But How Do We Start? (Level 0 Has No `next` Pointers Yet!)

Level 0 is just the root node `1`. It has no `next` pointer to follow — and it doesn't need one! There's only one node at Level 0, so we just process it directly. Its children (2 and 3) become Level 1.

After that, Level 1 has `next` pointers, so we can traverse it. And so on for every level.

### The Two Problems We Need to Solve

OK so the idea is clear: walk the current level using `next` pointers, and connect the children. But there are two tricky parts:

**Problem 1: Connecting children across different parents**

```
Level 1:    2 → 3 → NULL
           / \    \
Level 2:  4   5    7
```

Node 5 (child of 2) needs to connect to Node 7 (child of 3). They have **different parents**. How do we connect them?

**Problem 2: Some nodes are missing children**

Node 3 has **no left child**. So we can't just do `left.next = right` for every node. We need to skip missing children.

### Solving It — Building a Linked List (The `tail` Pointer)

Both problems have the **same solution**: treat the next level's children as a **linked list we're building from scratch**.

Imagine you're collecting all children from left to right into a chain:

```
Walking Level 1:  Visit node 2 → it has left child 4, right child 5
                  Visit node 3 → it has no left child, right child 7

Children found (in order):  4, 5, 7
Chain them:                 4 → 5 → 7 → NULL
```

To build this chain, we use a **`tail` pointer** — it always points to the **last node we added** to the chain. When we find a new child, we do:

```
tail.next = newChild     // attach new child to end of chain
tail = newChild          // move tail forward
```

Let's trace this:

```
Start:   tail = ???  (nothing yet)

Found child 4:
    tail.next = 4        // attach 4
    tail = 4             // move tail
    Chain so far: ??? → 4

Found child 5:
    tail.next = 5        // attach 5 after 4
    tail = 5             // move tail
    Chain so far: ??? → 4 → 5

Found child 7:
    tail.next = 7        // attach 7 after 5
    tail = 7             // move tail
    Chain so far: ??? → 4 → 5 → 7 → NULL
```

This naturally handles both problems:
- **Cross-parent connections:** 5 (child of 2) connects to 7 (child of 3) because `tail` was at 5 when we found 7
- **Missing children:** We simply skip them. Node 3 has no left child? We don't add anything. Only existing children get chained.

### But Wait — What Does `tail` Start At? (The Dummy Node)

There's a chicken-and-egg problem. Look at the first child we find:

```
Found child 4:
    tail.next = 4        // ← tail.next = 4... but what IS tail right now??
```

Before we find any children, `tail` needs to point to **something** so we can do `tail.next = firstChild`. But there is no "something" yet!

**Solution: Create a fake starting node called `dummy`.**

```javascript
const dummy = new Node(0);   // fake node, value doesn't matter
let tail = dummy;            // tail starts at dummy
```

Now the trace looks like:

```
Start:   dummy → NULL
         tail = dummy

Found child 4:
    tail.next = 4        // dummy.next = 4  ✓  (tail IS dummy right now)
    tail = 4
    Chain: dummy → 4

Found child 5:
    tail.next = 5        // 4.next = 5  ✓
    tail = 5
    Chain: dummy → 4 → 5

Found child 7:
    tail.next = 7        // 5.next = 7  ✓
    tail = 7
    Chain: dummy → 4 → 5 → 7 → NULL
```

**After we're done, `dummy.next` = the first real node at the next level (4)!**

The dummy node is just a helper — a "handle" to hold onto the start of the chain. We don't care about its value. We only care about `dummy.next`, which gives us the first node of the next level.

### Why Not Just Track the First Child Separately?

You might think: "Why not just save the first child in a variable instead of using a dummy?"

You could! But then you need an `if` check every time:

```javascript
// WITHOUT dummy (more complex)
let firstChild = null;
let tail = null;

// For each child found:
if (!firstChild) {
    firstChild = child;    // special case for first child
    tail = child;
} else {
    tail.next = child;     // normal case
    tail = child;
}
```

WITH dummy, the code is simpler — **no `if` needed:**

```javascript
// WITH dummy (simpler)
const dummy = new Node(0);
let tail = dummy;

// For each child found:
tail.next = child;         // works for first child AND all others
tail = tail.next;
```

The dummy eliminates the special case. That's its only purpose.

### A Fresh Dummy for Every Level

One important detail: we create a **brand new dummy** at the start of **every level**, not just once:

```javascript
while (current) {
    const dummy = new Node(0);   // ← brand new dummy for THIS level
    let tail = dummy;            // ← tail starts at this new dummy
    
    // ... walk current level, chain children onto tail ...
    
    current = dummy.next;        // ← grab first child from THIS dummy, move down
}
```

Each dummy is **independent** — a fresh empty starting point for that level's chain:

```
Round 1: dummy₁ = new Node(0) → chains 2, 3   → dummy₁.next = 2    → current = 2
Round 2: dummy₂ = new Node(0) → chains 4, 5, 7 → dummy₂.next = 4    → current = 4
Round 3: dummy₃ = new Node(0) → no children    → dummy₃.next = null  → loop ends
```

Once we grab `dummy.next` to move down, the old dummy is no longer needed and gets garbage collected.

### Putting It All Together — The Full Picture

Here's the complete flow for our example:

```
        1
       / \
      2    3
     / \    \
    4   5    7
```

**Round 1:** Walk Level 0 (just node 1), build Level 1's chain

```
current = 1
Walk: node 1 → has left(2), right(3) → chain: dummy → 2 → 3
Move down: current = dummy.next = 2
Result: Level 1 connected: 2 → 3 → NULL
```

**Round 2:** Walk Level 1 (2 → 3, using next pointers), build Level 2's chain

```
current = 2
Walk: node 2 → has left(4), right(5) → chain: dummy → 4 → 5
      node 3 (via 2.next) → has right(7) → chain: dummy → 4 → 5 → 7
Move down: current = dummy.next = 4
Result: Level 2 connected: 4 → 5 → 7 → NULL
```

**Round 3:** Walk Level 2 (4 → 5 → 7, using next pointers), build Level 3's chain

```
current = 4
Walk: node 4 → no children
      node 5 → no children
      node 7 → no children → chain: dummy → NULL (empty!)
Move down: current = dummy.next = NULL
Outer loop ends!
```

### Algorithm

```
1. If root is null, return null
2. Set current = root (start traversing from root level)
3. While current is not null (there are more levels):
   a. Create a dummy node (starting point for next level's linked list)
   b. Set tail = dummy
   c. Traverse current level using next pointers:
      - For each node in current level:
        - If it has a left child: tail.next = left, advance tail
        - If it has a right child: tail.next = right, advance tail
        - Move to node.next (next node at current level)
   d. Set current = dummy.next (move down to next level's first node)
4. Return root
```

### Code — Optimized Solution (JavaScript)

```javascript
var connect = function(root) {
    if (!root) return null;
    
    let current = root;
    
    while (current) {
        const dummy = new Node(0);
        let tail = dummy;
        
        let node = current;
        while (node) {
            if (node.left) {
                tail.next = node.left;
                tail = tail.next;
            }
            if (node.right) {
                tail.next = node.right;
                tail = tail.next;
            }
            node = node.next;
        }
        
        current = dummy.next;
    }
    
    return root;
};
```

### Line-by-Line Explanation (Optimized)

| Line | What it does |
|------|-------------|
| `if (!root) return null` | Base case: empty tree → nothing to do |
| `let current = root` | `current` points to the **first node of the level we're currently walking**. Start at root (level 0) |
| `while (current)` | Outer loop: one iteration per level. Stops when no children were found (next level is empty) |
| `const dummy = new Node(0)` | Create a **dummy/fake node** — the starting handle for the next level's chain. Its value (0) doesn't matter |
| `let tail = dummy` | `tail` is the end of the chain we're building. Starts at dummy so the first `tail.next = child` works |
| `let node = current` | `node` walks through the **current level** from left to right |
| `while (node)` | Inner loop: visit every node at the current level by following `next` pointers (like traversing a linked list!) |
| `if (node.left)` | Does this node have a left child? |
| `tail.next = node.left` | Yes — attach the left child to the end of the chain |
| `tail = tail.next` | Move `tail` forward to the child we just added |
| `if (node.right)` | Does this node have a right child? |
| `tail.next = node.right` | Yes — attach the right child to the end of the chain |
| `tail = tail.next` | Move `tail` forward |
| `node = node.next` | Move to the next node at this level (following the `next` pointer we built in a previous round) |
| `current = dummy.next` | The chain is complete. `dummy.next` = first real node at the next level. If no children were found, this is `null` and the outer loop stops |
| `return root` | Return the modified tree |

### Summary of Each Pointer's Role

| Pointer | What it does | Analogy |
|---------|-------------|---------|
| `current` | Points to the **first node** of the level we're currently walking | "Which floor am I on?" |
| `node` | Walks through the current level from left to right using `next` pointers | "Which room on this floor am I visiting?" |
| `dummy` | Fake starting node for the next level's chain — we only use `dummy.next` | "A hook on the wall to hang the chain from" |
| `tail` | Points to the **last node** we added to the next level's chain | "Where do I attach the next link in the chain?" |

---

### Dry Run — Optimized Solution

#### Example 1: `root = [1,2,3,4,5,null,7]`

```
        1
       / \
      2    3
     / \    \
    4   5    7
```

---

**Initial State:**
```
current = Node(1)   (root)
```

---

**Outer Loop — Iteration 1: Processing Level 0 (current = Node 1)**

```
dummy = Node(0),  tail = dummy
node = Node(1)    (start of current level)
```

**Inner loop — traversing level 0:**

| node | Has left? | Action | Has right? | Action | node.next |
|------|-----------|--------|------------|--------|-----------|
| 1 | Yes (2) | `tail.next = 2`, `tail = 2` | Yes (3) | `tail.next = 3`, `tail = 3` | NULL → inner loop ends |

**Next level linked list built:**
```
dummy → 2 → 3 → NULL
```

**Move down:** `current = dummy.next = Node(2)`

**State after Iteration 1:**
```
Level 0:  1 → NULL   (1 was alone, next stays NULL)
Level 1:  2 → 3 → NULL   (connected!)
current = Node(2)
```

---

**Outer Loop — Iteration 2: Processing Level 1 (current = Node 2)**

```
dummy = Node(0),  tail = dummy
node = Node(2)    (start of current level)
```

**Inner loop — traversing level 1:**

| node | Has left? | Action | Has right? | Action | node.next |
|------|-----------|--------|------------|--------|-----------|
| 2 | Yes (4) | `tail.next = 4`, `tail = 4` | Yes (5) | `tail.next = 5`, `tail = 5` | Node(3) → continue |
| 3 | No | skip | Yes (7) | `tail.next = 7`, `tail = 7` | NULL → inner loop ends |

**Next level linked list built:**
```
dummy → 4 → 5 → 7 → NULL
```

**Move down:** `current = dummy.next = Node(4)`

**State after Iteration 2:**
```
Level 0:  1 → NULL
Level 1:  2 → 3 → NULL
Level 2:  4 → 5 → 7 → NULL   (connected!)
current = Node(4)
```

**Key moment:** When processing Node 3, it has **no left child**. We simply skip it with `if (node.left)`. Node 5 (from Node 2) is already connected to Node 7 (from Node 3) naturally because `tail` was at Node 5 when we found Node 3's right child.

---

**Outer Loop — Iteration 3: Processing Level 2 (current = Node 4)**

```
dummy = Node(0),  tail = dummy
node = Node(4)    (start of current level)
```

**Inner loop — traversing level 2:**

| node | Has left? | Action | Has right? | Action | node.next |
|------|-----------|--------|------------|--------|-----------|
| 4 | No | skip | No | skip | Node(5) → continue |
| 5 | No | skip | No | skip | Node(7) → continue |
| 7 | No | skip | No | skip | NULL → inner loop ends |

**Next level linked list built:**
```
dummy → NULL   (no children found!)
```

**Move down:** `current = dummy.next = null`

**Outer loop ends** because `current` is now `null`.

---

**Final Result:**
```
        1 → NULL
       / \
      2 →  3 → NULL
     / \    \
    4→  5 →  7 → NULL
```

Output: `[1,#,2,3,#,4,5,7,#]` ✅ Matches expected output!

---

#### Example 2: `root = []`

```
root = null
```

**Execution:**
```javascript
if (!root) return null;   // root is null → return null immediately
```

Output: `[]` ✅ Matches expected output!

---

#### Dry Run — Additional Example: Sparse Tree

Let's trace a trickier tree to see how the algorithm handles missing nodes:

```
        1
       / \
      2    3
     /      \
    4        7
   /
  8
```

---

**Iteration 1: Processing Level 0 (current = Node 1)**

Inner loop:
| node | left? | right? | Action |
|------|-------|--------|--------|
| 1 | Yes (2) | Yes (3) | `tail: dummy → 2 → 3` |

`current = Node(2)` → Level 1: `2 → 3 → NULL`

---

**Iteration 2: Processing Level 1 (current = Node 2)**

Inner loop:
| node | left? | right? | Action |
|------|-------|--------|--------|
| 2 | Yes (4) | No | `tail: dummy → 4` |
| 3 | No | Yes (7) | `tail: dummy → 4 → 7` |

`current = Node(4)` → Level 2: `4 → 7 → NULL`

**Key:** Node 4 (child of 2) connects to Node 7 (child of 3) even though they're not siblings! The `tail` pointer carries across parents.

---

**Iteration 3: Processing Level 2 (current = Node 4)**

Inner loop:
| node | left? | right? | Action |
|------|-------|--------|--------|
| 4 | Yes (8) | No | `tail: dummy → 8` |
| 7 | No | No | skip |

`current = Node(8)` → Level 3: `8 → NULL`

---

**Iteration 4: Processing Level 3 (current = Node 8)**

Inner loop:
| node | left? | right? | Action |
|------|-------|--------|--------|
| 8 | No | No | skip |

`current = null` → outer loop ends

**Final Result:**
```
        1 → NULL
       / \
      2 →  3 → NULL
     /      \
    4   →    7 → NULL
   /
  8 → NULL
```

✅ All nodes correctly connected!

---

### Time and Space Complexity (Optimized)

**Time Complexity: O(n)**

- **Outer loop:** Runs once per level → at most O(h) iterations where h = height
- **Inner loop:** In total across all iterations, visits every node exactly once → O(n)
- Each node is processed with constant work (check children, update pointers)
- Total: O(n)

**How did we arrive at O(n)?**
- Each node is visited exactly once as a `node` in the inner loop (when we traverse its level)
- Each node is connected exactly once as a child (when we process its parent)
- No node is visited more than a constant number of times
- Total work: proportional to number of nodes = O(n)

**Space Complexity: O(1)**

- We only use a constant number of pointers: `current`, `dummy`, `tail`, `node`
- The dummy node is a single node created per level (not stored permanently)
- **No queue, no recursion stack, no HashMap!**
- We reuse the tree's own `next` pointers for traversal

**Why is this O(1) and not O(n)?**
- The BFS approach stores nodes in a queue → O(n) space
- This approach uses the `next` pointers we're building as the traversal mechanism
- We don't need any auxiliary data structure — we're modifying the tree in-place
- The dummy node is just 1 node, recreated each level → O(1)

---

## Comparison Table

| Aspect | Brute Force (BFS) | Optimized (Next Pointers) |
|--------|-------------------|---------------------------|
| **Technique** | Level-order BFS with queue | Use current level's `next` pointers to connect next level |
| **Data structure** | Queue (array) | Dummy node + tail pointer |
| **Traversal** | Queue provides level-order | `next` pointers provide horizontal traversal |
| **Time complexity** | O(n) | O(n) |
| **Space complexity** | O(n) — queue stores up to n/2 nodes | O(1) — only a few pointers |
| **Code complexity** | Simpler, easier to understand | Slightly more complex |
| **Key advantage** | Intuitive, standard BFS pattern | Meets the O(1) space follow-up requirement |

**Key Insight:** Both solutions connect nodes level by level. The brute force uses a **queue** to know which nodes are at the same level. The optimized solution uses the **`next` pointers it already built** at the previous level to traverse horizontally, eliminating the need for a queue entirely.

---

## Summary

### What We Learned

1. **BFS naturally groups nodes by level** — making it easy to connect `next` pointers
2. **The queue trick:** When processing node `i` at a level, `queue[0]` is node `i+1` at the same level (not a child)
3. **The dummy node trick:** A dummy head simplifies building a linked list without tracking the first node separately
4. **Using `next` pointers for traversal:** Once a level is connected, we can traverse it horizontally using `next` pointers — no queue needed
5. **O(1) space is achievable** by leveraging the structure we're building as we go

### Interview Tips

1. Start with the BFS approach — it's intuitive and correct
2. Mention the O(n) space usage of the queue
3. Explain how you can optimize to O(1) space by using the `next` pointers themselves for traversal
4. The dummy node pattern is a common trick for linked list problems — memorize it!
5. Be careful with non-perfect trees: always check `if (node.left)` and `if (node.right)` before accessing children
