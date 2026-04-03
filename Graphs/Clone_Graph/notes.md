### LeetCode:133 [Clone Graph] (https://leetcode.com/problems/clone-graph/description/)


### Breadth First Solution Explanation(BFS)

```js
var cloneGraph = function (root) {
```
- We define a function `cloneGraph` that takes a `root` node (the starting node of the original graph).

---

```js
    if (!root) return null;
```
- **Base case**: If `root` is `null` (empty graph — Example 3), we immediately return `null`. There's nothing to clone.

---

```js
    let queue = [root];
```
- We initialize a **queue** with the `root` node. This queue drives our BFS traversal — we process nodes level by level, starting from the root.

---

```js
    let visited = new Map();
```
- We create a **Map** called `visited`.
- **Why a Map and not a Set?** Because we need to store a **mapping** from each **original node → its cloned copy**. The key is the original node object, and the value is the newly created clone node. This serves two purposes:
  1. **Tracks visited nodes** — prevents infinite loops in cyclic graphs.
  2. **Gives us access to the cloned node** — so we can build the neighbor relationships in the cloned graph.

---

```js
    const clonedGraphRoot = new Node(root.val);
```
- We create the **clone of the root node**. It has the same `val` as the original root, but an empty `neighbors` array (neighbors will be filled during BFS).

---

```js
    visited.set(root, clonedGraphRoot);
```
- We add the original `root` as the key and `clonedGraphRoot` as its value in the `visited` map. This marks the root as visited and links it to its clone.

---

```js
    while (queue.length != 0) {
```
- The **BFS loop** — we keep processing nodes as long as there are nodes in the queue.

---

```js
        let currentNode = queue.shift();
```
- We **dequeue** the first element from the queue (FIFO — First In, First Out). This gives us the next node to process.

---

```js
        for (adjNodes of currentNode.neighbors) {
```
- We iterate over all the **neighbors** (adjacent nodes) of the `currentNode` in the **original** graph.

---

```js
            if (!visited.has(adjNodes)) {
```
- We check: **has this neighbor been visited before?**
  - If **NOT visited** → we need to create a clone for it and add it to the queue.
  - If **already visited** → we skip creating a new clone (but we still need to wire up the neighbor relationship — that happens below).

---

```js
                queue.push(adjNodes);
```
- We **enqueue** this unvisited neighbor so it will be processed in a future iteration of the BFS loop.

---

```js
                visited.set(adjNodes, new Node(adjNodes.val));
```
- We create a **new clone node** for this neighbor (with the same `val`, empty `neighbors`) and store the mapping `originalNode → cloneNode` in the `visited` map.

---

```js
            }
```
- End of the `if (!visited.has(adjNodes))` block. After this point, whether the neighbor was new or already visited, a clone for it **definitely exists** in the `visited` map.

---

```js
            let cloneCurr = visited.get(currentNode);
```
- We retrieve the **cloned version** of the `currentNode` from the `visited` map. We need this to add neighbors to the **cloned** graph.

---

```js
            cloneCurr.neighbors.push(visited.get(adjNodes));
```
- **This is the key line!** We push the **cloned version of the neighbor** into the `cloneCurr`'s neighbors array.
- This builds the **same adjacency relationship** in the cloned graph as exists in the original graph.
- Since `cloneCurr` is a reference to the object stored in the `visited` map, this modification persists — the cloned graph is being built in-place.

---

```js
        }
    }
```
- End of the `for` loop (all neighbors of `currentNode` processed) and end of the `while` loop (all reachable nodes processed).

---

```js
    return clonedGraphRoot;
```
- We return the **cloned root node**. Since all nodes in the cloned graph are connected through their `neighbors` arrays, returning the root gives access to the entire cloned graph.

---

### Depth First Solution Explanation(DFS)

```js
var cloneGraph = function (root) {
```
- We define a function `cloneGraph` that takes a `root` node (the starting node of the original graph).

---

```js
    if (!root) return null;
```
- **Base case**: If `root` is `null` (empty graph — Example 3), we immediately return `null`. Nothing to clone.

---

```js
    let stack = [root];
```
- We initialize a **stack** with the `root` node. This is the **key difference from BFS** — instead of a queue, we use a stack. A stack follows **LIFO (Last In, First Out)**, which means we always process the **most recently added** node first, causing the traversal to go **deep** before going wide.

---

```js
    let visited = new Map();
```
- We create a **Map** called `visited`.
- Same purpose as BFS — it maps each **original node → its cloned copy**. This serves two purposes:
  1. **Tracks visited nodes** — prevents infinite loops in cyclic graphs.
  2. **Gives us access to the cloned node** — so we can build neighbor relationships in the cloned graph.

---

```js
    const clonedGraphRoot = new Node(root.val);
```
- We create the **clone of the root node** with the same `val` and an empty `neighbors` array.

---

```js
    visited.set(root, clonedGraphRoot);
```
- We add the original `root` as the key and `clonedGraphRoot` as its value in the `visited` map. This marks root as visited and links it to its clone.

---

```js
    while (stack.length) {
```
- The **DFS loop** — we keep processing nodes as long as there are nodes on the stack. Note: `stack.length` is a truthy check (equivalent to `stack.length != 0`).

---

```js
        let currentNode = stack.pop();
```
- We **pop** the last element from the stack (**LIFO** — Last In, First Out). This is what makes it DFS instead of BFS.
- Compare with BFS: `queue.shift()` removes from the **front** (FIFO), while `stack.pop()` removes from the **back** (LIFO).

---

```js
        for (adjNodes of currentNode.neighbors) {
```
- We iterate over all the **neighbors** (adjacent nodes) of the `currentNode` in the **original** graph.

---

```js
            if (!visited.has(adjNodes)) {
```
- We check: **has this neighbor been visited before?**
  - If **NOT visited** → create a clone, push to stack.
  - If **already visited** → skip cloning (but still wire up the neighbor relationship below).

---

```js
                stack.push(adjNodes);
```
- We **push** this unvisited neighbor onto the stack so it will be processed in a future iteration.

---

```js
                visited.set(adjNodes, new Node(adjNodes.val));
```
- We create a **new clone node** for this neighbor and store the mapping `originalNode → cloneNode` in the `visited` map.

---

```js
            }
```
- End of the `if` block. Whether the neighbor was new or already visited, a clone for it **definitely exists** in the `visited` map now.

---

```js
            let cloneCurr = visited.get(currentNode);
```
- We retrieve the **cloned version** of `currentNode` from the `visited` map.

---

```js
            cloneCurr.neighbors.push(visited.get(adjNodes));
```
- **Key line!** We push the **cloned version of the neighbor** into `cloneCurr`'s neighbors array.
- This builds the **same adjacency relationship** in the cloned graph as in the original graph.

---

```js
        }
    }
```
- End of the `for` loop and the `while` loop.

---

```js
    return clonedGraphRoot;
```
- We return the **cloned root node**, giving access to the entire cloned graph.

---

> **BFS vs DFS — Only Difference:**
> - BFS uses a **queue** → `queue.shift()` (FIFO) → processes nodes **level by level**
> - DFS uses a **stack** → `stack.pop()` (LIFO) → processes nodes **depth first**
>
> The cloning logic (creating clones, wiring neighbors) is **identical**. Only the **traversal order** changes.

---

### BFS Dry Run

---

#### Example 1: `adjList = [[2,4],[1,3],[2,4],[1,3]]`

The graph looks like this:

```
    1 --- 2
    |     |
    4 --- 3
```

Node 1's neighbors: [2, 4]
Node 2's neighbors: [1, 3]
Node 3's neighbors: [2, 4]
Node 4's neighbors: [1, 3]

**Initial State:**

```
root = Node(1)   (root is not null, so we don't return null)
queue = [Node(1)]
visited = { Node(1) → Clone(1) }
clonedGraphRoot = Clone(1)   (neighbors: [])
```

---

**Iteration 1:** `currentNode = Node(1)`, queue after shift: `[]`

Processing neighbors of Node(1): **[Node(2), Node(4)]**

| Step | adjNode | visited.has? | Action | queue | visited |
|------|---------|-------------|--------|-------|---------|
| 1a | Node(2) | ❌ No | Create Clone(2), enqueue Node(2) | [Node(2)] | { Node(1)→Clone(1), Node(2)→Clone(2) } |
| 1b | — | — | `cloneCurr = visited.get(Node(1))` → Clone(1) | — | — |
| 1c | — | — | Clone(1).neighbors.push(Clone(2)) | — | — |
| 1d | Node(4) | ❌ No | Create Clone(4), enqueue Node(4) | [Node(2), Node(4)] | { …, Node(4)→Clone(4) } |
| 1e | — | — | `cloneCurr = visited.get(Node(1))` → Clone(1) | — | — |
| 1f | — | — | Clone(1).neighbors.push(Clone(4)) | — | — |

**After Iteration 1:**
```
Clone(1).neighbors = [Clone(2), Clone(4)]
queue = [Node(2), Node(4)]
```

---

**Iteration 2:** `currentNode = Node(2)`, queue after shift: `[Node(4)]`

Processing neighbors of Node(2): **[Node(1), Node(3)]**

| Step | adjNode | visited.has? | Action | queue | visited |
|------|---------|-------------|--------|-------|---------|
| 2a | Node(1) | ✅ Yes | Skip (already cloned) | [Node(4)] | unchanged |
| 2b | — | — | `cloneCurr = visited.get(Node(2))` → Clone(2) | — | — |
| 2c | — | — | Clone(2).neighbors.push(Clone(1)) | — | — |
| 2d | Node(3) | ❌ No | Create Clone(3), enqueue Node(3) | [Node(4), Node(3)] | { …, Node(3)→Clone(3) } |
| 2e | — | — | `cloneCurr = visited.get(Node(2))` → Clone(2) | — | — |
| 2f | — | — | Clone(2).neighbors.push(Clone(3)) | — | — |

**After Iteration 2:**
```
Clone(2).neighbors = [Clone(1), Clone(3)]
queue = [Node(4), Node(3)]
```

---

**Iteration 3:** `currentNode = Node(4)`, queue after shift: `[Node(3)]`

Processing neighbors of Node(4): **[Node(1), Node(3)]**

| Step | adjNode | visited.has? | Action | queue | visited |
|------|---------|-------------|--------|-------|---------|
| 3a | Node(1) | ✅ Yes | Skip | [Node(3)] | unchanged |
| 3b | — | — | `cloneCurr = visited.get(Node(4))` → Clone(4) | — | — |
| 3c | — | — | Clone(4).neighbors.push(Clone(1)) | — | — |
| 3d | Node(3) | ✅ Yes | Skip (already cloned in Iteration 2) | [Node(3)] | unchanged |
| 3e | — | — | `cloneCurr = visited.get(Node(4))` → Clone(4) | — | — |
| 3f | — | — | Clone(4).neighbors.push(Clone(3)) | — | — |

**After Iteration 3:**
```
Clone(4).neighbors = [Clone(1), Clone(3)]
queue = [Node(3)]
```

---

**Iteration 4:** `currentNode = Node(3)`, queue after shift: `[]`

Processing neighbors of Node(3): **[Node(2), Node(4)]**

| Step | adjNode | visited.has? | Action | queue | visited |
|------|---------|-------------|--------|-------|---------|
| 4a | Node(2) | ✅ Yes | Skip | [] | unchanged |
| 4b | — | — | `cloneCurr = visited.get(Node(3))` → Clone(3) | — | — |
| 4c | — | — | Clone(3).neighbors.push(Clone(2)) | — | — |
| 4d | Node(4) | ✅ Yes | Skip | [] | unchanged |
| 4e | — | — | `cloneCurr = visited.get(Node(3))` → Clone(3) | — | — |
| 4f | — | — | Clone(3).neighbors.push(Clone(4)) | — | — |

**After Iteration 4:**
```
Clone(3).neighbors = [Clone(2), Clone(4)]
queue = []   → loop ends
```

---

**Final Cloned Graph:**

```
    Clone(1) --- Clone(2)
       |            |
    Clone(4) --- Clone(3)
```

```
Clone(1).neighbors = [Clone(2), Clone(4)]
Clone(2).neighbors = [Clone(1), Clone(3)]
Clone(3).neighbors = [Clone(2), Clone(4)]
Clone(4).neighbors = [Clone(1), Clone(3)]
```

**Output:** `[[2,4],[1,3],[2,4],[1,3]]` ✅ Matches expected output!

---

#### Example 2: `adjList = [[]]`

The graph has a **single node** with val = 1 and **no neighbors**.

**Initial State:**

```
root = Node(1)   (root is not null)
queue = [Node(1)]
visited = { Node(1) → Clone(1) }
clonedGraphRoot = Clone(1)   (neighbors: [])
```

---

**Iteration 1:** `currentNode = Node(1)`, queue after shift: `[]`

Processing neighbors of Node(1): **[]** (empty — no neighbors!)

- The `for` loop body **never executes** because `currentNode.neighbors` is an empty array.

**After Iteration 1:**
```
Clone(1).neighbors = []
queue = []   → loop ends
```

---

**Return:** `clonedGraphRoot` = Clone(1) with neighbors `[]`

**Output:** `[[]]` ✅ Matches expected output!

---

#### Example 3: `adjList = []`

The graph is **completely empty** — there are no nodes at all.

```
root = null
```

**Execution:**

```js
if (!root) return null;   // root is null → !null is true → return null immediately
```

The function **returns `null`** without entering BFS at all.

**Output:** `[]` ✅ Matches expected output!

---

### DFS Dry Run

---

#### Example 1: `adjList = [[2,4],[1,3],[2,4],[1,3]]`

The graph looks like this:

```
    1 --- 2
    |     |
    4 --- 3
```

Node 1's neighbors: [2, 4]
Node 2's neighbors: [1, 3]
Node 3's neighbors: [2, 4]
Node 4's neighbors: [1, 3]

**Initial State:**

```
root = Node(1)   (root is not null, so we don't return null)
stack = [Node(1)]
visited = { Node(1) → Clone(1) }
clonedGraphRoot = Clone(1)   (neighbors: [])
```

---

**Iteration 1:** `currentNode = stack.pop()` → **Node(1)**, stack after pop: `[]`

Processing neighbors of Node(1): **[Node(2), Node(4)]**

| Step | adjNode | visited.has? | Action | stack | visited |
|------|---------|-------------|--------|-------|---------| 
| 1a | Node(2) | ❌ No | Create Clone(2), push Node(2) to stack | [Node(2)] | { Node(1)→Clone(1), Node(2)→Clone(2) } |
| 1b | — | — | `cloneCurr = visited.get(Node(1))` → Clone(1) | — | — |
| 1c | — | — | Clone(1).neighbors.push(Clone(2)) | — | — |
| 1d | Node(4) | ❌ No | Create Clone(4), push Node(4) to stack | [Node(2), Node(4)] | { …, Node(4)→Clone(4) } |
| 1e | — | — | `cloneCurr = visited.get(Node(1))` → Clone(1) | — | — |
| 1f | — | — | Clone(1).neighbors.push(Clone(4)) | — | — |

**After Iteration 1:**
```
Clone(1).neighbors = [Clone(2), Clone(4)]
stack = [Node(2), Node(4)]
```

---

**Iteration 2:** `currentNode = stack.pop()` → **Node(4)** ⬅️ _(LIFO! Node(4) was pushed last, so it's popped first — this is why DFS goes deep!)_, stack after pop: `[Node(2)]`

Processing neighbors of Node(4): **[Node(1), Node(3)]**

| Step | adjNode | visited.has? | Action | stack | visited |
|------|---------|-------------|--------|-------|---------|
| 2a | Node(1) | ✅ Yes | Skip (already cloned) | [Node(2)] | unchanged |
| 2b | — | — | `cloneCurr = visited.get(Node(4))` → Clone(4) | — | — |
| 2c | — | — | Clone(4).neighbors.push(Clone(1)) | — | — |
| 2d | Node(3) | ❌ No | Create Clone(3), push Node(3) to stack | [Node(2), Node(3)] | { …, Node(3)→Clone(3) } |
| 2e | — | — | `cloneCurr = visited.get(Node(4))` → Clone(4) | — | — |
| 2f | — | — | Clone(4).neighbors.push(Clone(3)) | — | — |

**After Iteration 2:**
```
Clone(4).neighbors = [Clone(1), Clone(3)]
stack = [Node(2), Node(3)]
```

---

**Iteration 3:** `currentNode = stack.pop()` → **Node(3)** ⬅️ _(Again LIFO — we keep going deeper!)_, stack after pop: `[Node(2)]`

Processing neighbors of Node(3): **[Node(2), Node(4)]**

| Step | adjNode | visited.has? | Action | stack | visited |
|------|---------|-------------|--------|-------|---------|
| 3a | Node(2) | ✅ Yes | Skip (already cloned in Iteration 1) | [Node(2)] | unchanged |
| 3b | — | — | `cloneCurr = visited.get(Node(3))` → Clone(3) | — | — |
| 3c | — | — | Clone(3).neighbors.push(Clone(2)) | — | — |
| 3d | Node(4) | ✅ Yes | Skip (already cloned) | [Node(2)] | unchanged |
| 3e | — | — | `cloneCurr = visited.get(Node(3))` → Clone(3) | — | — |
| 3f | — | — | Clone(3).neighbors.push(Clone(4)) | — | — |

**After Iteration 3:**
```
Clone(3).neighbors = [Clone(2), Clone(4)]
stack = [Node(2)]
```

---

**Iteration 4:** `currentNode = stack.pop()` → **Node(2)**, stack after pop: `[]`

Processing neighbors of Node(2): **[Node(1), Node(3)]**

| Step | adjNode | visited.has? | Action | stack | visited |
|------|---------|-------------|--------|-------|---------|
| 4a | Node(1) | ✅ Yes | Skip | [] | unchanged |
| 4b | — | — | `cloneCurr = visited.get(Node(2))` → Clone(2) | — | — |
| 4c | — | — | Clone(2).neighbors.push(Clone(1)) | — | — |
| 4d | Node(3) | ✅ Yes | Skip | [] | unchanged |
| 4e | — | — | `cloneCurr = visited.get(Node(2))` → Clone(2) | — | — |
| 4f | — | — | Clone(2).neighbors.push(Clone(3)) | — | — |

**After Iteration 4:**
```
Clone(2).neighbors = [Clone(1), Clone(3)]
stack = []   → loop ends
```

---

**DFS Traversal Order: 1 → 4 → 3 → 2** (went deep first!)

Compare with BFS Traversal Order: 1 → 2 → 4 → 3 (went level by level)

**Final Cloned Graph:**

```
    Clone(1) --- Clone(2)
       |            |
    Clone(4) --- Clone(3)
```

```
Clone(1).neighbors = [Clone(2), Clone(4)]
Clone(2).neighbors = [Clone(1), Clone(3)]
Clone(3).neighbors = [Clone(2), Clone(4)]
Clone(4).neighbors = [Clone(1), Clone(3)]
```

**Output:** `[[2,4],[1,3],[2,4],[1,3]]` ✅ Matches expected output!

> **Note:** Even though DFS and BFS visit nodes in a **different order**, the final cloned graph is **identical** because every node's neighbors are wired up the same way regardless of traversal order.

---

#### Example 2: `adjList = [[]]`

The graph has a **single node** with val = 1 and **no neighbors**.

**Initial State:**

```
root = Node(1)   (root is not null)
stack = [Node(1)]
visited = { Node(1) → Clone(1) }
clonedGraphRoot = Clone(1)   (neighbors: [])
```

---

**Iteration 1:** `currentNode = stack.pop()` → **Node(1)**, stack after pop: `[]`

Processing neighbors of Node(1): **[]** (empty — no neighbors!)

- The `for` loop body **never executes** because `currentNode.neighbors` is an empty array.

**After Iteration 1:**
```
Clone(1).neighbors = []
stack = []   → loop ends
```

---

**Return:** `clonedGraphRoot` = Clone(1) with neighbors `[]`

**Output:** `[[]]` ✅ Matches expected output!

---

#### Example 3: `adjList = []`

The graph is **completely empty** — there are no nodes at all.

```
root = null
```

**Execution:**

```js
if (!root) return null;   // root is null → !null is true → return null immediately
```

The function **returns `null`** without entering DFS at all.

**Output:** `[]` ✅ Matches expected output!