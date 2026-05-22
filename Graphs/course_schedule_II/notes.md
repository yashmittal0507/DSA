### [Course Schedule II: LeetCode 210](https://leetcode.com/problems/course-schedule-ii/description/)

---

## Understanding the Problem

We are given `numCourses` (labeled `0` to `numCourses - 1`) and a list of `prerequisites` where `prerequisites[i] = [a, b]` means **"to take course `a`, you must first complete course `b`"**.

**Goal:** Return a **valid ordering** of courses so that all prerequisites are satisfied. If impossible (cycle exists), return an **empty array `[]`**.

> **Key Difference from Course Schedule I:**
> - Course Schedule I asks: "**CAN** you finish all courses?" → returns `true/false`
> - Course Schedule II asks: "**IN WHAT ORDER** should you take courses?" → returns the **ordering array**

---

### Examples from LeetCode

**Example 1:** `numCourses = 2, prerequisites = [[1, 0]]`
```
Graph: 0 → 1
Course 0 has no prerequisite, take it first. Then take course 1.
Output: [0, 1] ✅
```

**Example 2:** `numCourses = 4, prerequisites = [[1,0], [2,0], [3,1], [3,2]]`
```
    0
   / \
  v   v
  1   2
   \ /
    v
    3

Output: [0, 1, 2, 3] or [0, 2, 1, 3] ✅ (multiple valid orderings)
```

**Example 3:** `numCourses = 1, prerequisites = []`
```
Just one course, no prerequisites.
Output: [0] ✅
```

---

## 🔄 Comparison: Course Schedule I vs Course Schedule II

| Aspect | Course Schedule I (LC 207) | Course Schedule II (LC 210) |
|--------|---------------------------|----------------------------|
| **Question** | Can you finish all courses? | In what order to take them? |
| **Return type** | `boolean` (true/false) | `int[]` (ordering or empty) |
| **Core problem** | Cycle detection | Topological sort (ordering) |
| **DFS change** | Just detect cycle | Collect nodes in **post-order**, then **reverse** |
| **BFS change** | Count processed nodes | **Record** processed nodes in order |
| **Cycle = ?** | return `false` | return `[]` (empty array) |

### What stays the SAME?
- Graph building (adjacency list) — identical
- Cycle detection logic — identical
- Time & space complexity — identical O(V + E)

### What CHANGES?
- **DFS:** After marking a node COMPLETED, **push it to a result list**. At the end, **reverse the list**. That's your topological order.
- **BFS (Kahn's):** Instead of just counting `processedCount`, **push each dequeued course into a result array**. That array IS the topological order.

> **💡 If you understood Course Schedule I, you already know 90% of Course Schedule II. The only addition is: COLLECT THE ORDER.**

---

## How did we arrive at the Brute Force approach?

### Step 1: Model as a graph (same as Course Schedule I)

Each course is a **node**. Each `[a, b]` creates edge `b → a`.

Let's take: `numCourses = 4, prerequisites = [[1,0], [2,0], [3,1], [3,2]]`

```
    0
   / \
  v   v
  1   2
   \ /
    v
    3
```

We need to find an order where every course comes AFTER its prerequisites. This is called **Topological Sort**.

### Step 2: How does DFS give us the ordering?

Let's think through the example above by hand:

```
Start DFS from node 0:
  0 → go to 1
       1 → go to 3
            3 → no unvisited neighbors → 3 is DONE → add 3 to result
       back to 1 → 1 is DONE → add 1 to result
  back to 0 → go to 2
       2 → go to 3 (already completed, skip)
       2 is DONE → add 2 to result
  0 is DONE → add 0 to result

Result (post-order): [3, 1, 2, 0]
Reversed: [0, 2, 1, 3] ← Valid topological order! ✅
```

**Why reverse?** In DFS, a node is added AFTER all its dependents are added. So the deepest nodes (with most dependencies) appear first. Reversing gives us the correct prerequisite-first order.

### Step 3: Same 3-state cycle detection as Course Schedule I

We still need the 3 states:
1. **UNVISITED (0):** Not started
2. **IN_PROGRESS (1):** On current DFS path (cycle detection)
3. **COMPLETED (2):** Fully processed

If we hit an IN_PROGRESS node → **CYCLE** → return `[]`.

---

## Algorithm (Brute Force — DFS Topological Sort)

> Same as Course Schedule I's DFS, but we ADD each completed node to a result list and REVERSE at the end.

```
1. Build adjacency list from prerequisites
2. Create state array (0 = unvisited, 1 = in_progress, 2 = completed)
3. Create empty result list
4. For each course (0 to numCourses-1):
     If UNVISITED → run DFS
     If DFS detects cycle → return []

5. REVERSE the result list → return it

DFS(node):
   Mark node as IN_PROGRESS (1)
   For each neighbor:
       If IN_PROGRESS → CYCLE! return true
       If UNVISITED → if DFS(neighbor) has cycle → return true
   Mark node as COMPLETED (2)
   ADD node to result list    ← THIS IS THE NEW LINE vs Course Schedule I
   return false
```

---

## Brute Force Code (Python)

```python
def findOrder(numCourses, prerequisites):
    # Step 1: Build adjacency list
    # adj_list[i] = courses you can take AFTER completing course i
    adj_list = [[] for _ in range(numCourses)]
    for course, prereq in prerequisites:
        # prereq must be done before course, so edge: prereq → course
        adj_list[prereq].append(course)

    # Step 2: State array — 0: unvisited, 1: in_progress, 2: completed
    state = [0] * numCourses

    # Step 3: Result list to collect topological order (post-order)
    result = []

    # DFS: returns True if CYCLE detected
    def has_cycle(node):
        # Mark as currently exploring (on our DFS path)
        state[node] = 1

        # Visit all neighbors
        for neighbor in adj_list[node]:
            # If neighbor is on current path → CYCLE!
            if state[neighbor] == 1:
                return True
            # If neighbor is unvisited → explore it
            if state[neighbor] == 0:
                if has_cycle(neighbor):
                    return True
            # If state == 2 (completed) → skip, already safe

        # All neighbors done, no cycle from this node
        state[node] = 2
        # ⭐ NEW vs Course Schedule I: add to result in POST-ORDER
        result.append(node)
        return False

    # Step 4: Run DFS from every unvisited course
    for i in range(numCourses):
        if state[i] == 0:
            if has_cycle(i):
                return []  # Cycle found → impossible → return empty

    # Step 5: Reverse post-order = topological order
    result.reverse()
    return result
```

### Line-by-line explanation:

| Line | Explanation |
|------|-------------|
| `adj_list = [[] for _ in range(numCourses)]` | Create empty adjacency list for each course |
| `adj_list[prereq].append(course)` | Edge from prereq → course (prereq must come first) |
| `state = [0] * numCourses` | All courses start as unvisited (0) |
| `result = []` | Will store courses in post-order (reversed later) |
| `state[node] = 1` | Mark as "currently exploring" — on our DFS path |
| `if state[neighbor] == 1: return True` | Neighbor is on current path → cycle detected! |
| `if state[neighbor] == 0: if has_cycle(neighbor)` | Neighbor unvisited → explore it, propagate cycle if found |
| `state[node] = 2` | Done exploring all descendants, mark complete |
| `result.append(node)` | ⭐ Add to result AFTER all descendants — this is post-order |
| `return False` | No cycle found from this node |
| `if has_cycle(i): return []` | Any cycle → return empty array |
| `result.reverse()` | Reverse post-order → topological order |

## Brute Force Code (JavaScript)

```javascript
var findOrder = function(numCourses, prerequisites) {
    // Step 1: Build adjacency list
    const adjList = Array.from({ length: numCourses }, () => []);
    for (const [course, prereq] of prerequisites) {
        adjList[prereq].push(course);
    }

    // Step 2: State array — 0: unvisited, 1: in_progress, 2: completed
    const state = new Array(numCourses).fill(0);

    // Step 3: Result list (post-order, reversed at end)
    const result = [];

    // DFS: returns true if CYCLE detected
    const hasCycle = (node) => {
        state[node] = 1; // Mark as in_progress

        for (const neighbor of adjList[node]) {
            if (state[neighbor] === 1) return true;  // Cycle!
            if (state[neighbor] === 0) {
                if (hasCycle(neighbor)) return true;
            }
        }

        state[node] = 2; // Mark as completed
        result.push(node); // ⭐ Post-order: add AFTER all descendants
        return false;
    };

    // Step 4: DFS from every unvisited course
    for (let i = 0; i < numCourses; i++) {
        if (state[i] === 0) {
            if (hasCycle(i)) return []; // Cycle → return empty
        }
    }

    // Step 5: Reverse post-order = topological order
    return result.reverse();
};
```

---

## Dry Run (Brute Force — DFS): Example 1 — `numCourses = 2, prerequisites = [[1, 0]]`

Expected answer: **[0, 1]**

### Setup

```
Adjacency List:
  0 → [1]    (course 0 is prereq for course 1)
  1 → []     (course 1 has no dependents)

State: [0, 0]   (both unvisited)
Result: []
```

---

### 🟢 Main Loop: i = 0

- `state[0] === 0` (unvisited) → Start DFS from node 0.

### 🟢 CALL 1: `hasCycle(0)`

- **Mark node 0 as IN_PROGRESS:** `state = [1, 0]`
- **Neighbors of 0:** `[1]`

#### 👉 Check neighbor 1:
- `state[1] === 0` (unvisited) → recurse into `hasCycle(1)`

### 🟢 CALL 2: `hasCycle(1)`

- **Mark node 1 as IN_PROGRESS:** `state = [1, 1]`
- **Neighbors of 1:** `[]` (empty)
- No neighbors → no cycle from node 1
- **Mark node 1 as COMPLETED:** `state = [1, 2]`
- ⭐ **Append node 1 to result:** `result = [1]`
- → return **false**

### ⬅️ Back to CALL 1: `hasCycle(0)`

- Neighbor 1 returned false → no cycle
- No more neighbors
- **Mark node 0 as COMPLETED:** `state = [2, 2]`
- ⭐ **Append node 0 to result:** `result = [1, 0]`
- → return **false**

---

### 🟢 Main Loop: i = 1

- `state[1] === 2` (completed) → **SKIP**

---

### ✅ No cycle. Reverse result: `[1, 0]` → **`[0, 1]`** ✅

| Step | Action | state | result | 
|------|--------|-------|--------|
| 1 | DFS node 0, mark IN_PROGRESS | `[1, 0]` | `[]` |
| 2 | Visit neighbor 1, mark IN_PROGRESS | `[1, 1]` | `[]` |
| 3 | Node 1 has no neighbors, COMPLETED, add to result | `[1, 2]` | `[1]` |
| 4 | Back to node 0, COMPLETED, add to result | `[2, 2]` | `[1, 0]` |
| 5 | Reverse result | — | **`[0, 1]`** ✅ |

> **💡 Notice:** Node 1 (the deepest) gets added FIRST (post-order). After reversing, node 0 (the prerequisite) comes first — exactly what we want!

---

## Dry Run (Brute Force — DFS): Example 2 — `numCourses = 4, prerequisites = [[1,0],[2,0],[3,1],[3,2]]`

Expected answer: **[0, 1, 2, 3]** or **[0, 2, 1, 3]**

### Setup

```
Adjacency List:
  0 → [1, 2]   (0 is prereq for 1 and 2)
  1 → [3]      (1 is prereq for 3)
  2 → [3]      (2 is prereq for 3)
  3 → []

State: [0, 0, 0, 0]
Result: []

Visual:
    0
   / \
  v   v
  1   2
   \ /
    v
    3
```

---

### 🟢 Main Loop: i = 0

- `state[0] === 0` → Start DFS from node 0.

### 🟢 CALL 1: `hasCycle(0)`

- **Mark 0 as IN_PROGRESS:** `state = [1, 0, 0, 0]`
- **Neighbors of 0:** `[1, 2]`

#### 👉 Check neighbor 1 (i=0 in neighbors list):
- `state[1] === 0` → recurse

### 🟢 CALL 2: `hasCycle(1)`

- **Mark 1 as IN_PROGRESS:** `state = [1, 1, 0, 0]`
- **Neighbors of 1:** `[3]`

#### 👉 Check neighbor 3:
- `state[3] === 0` → recurse

### 🟢 CALL 3: `hasCycle(3)`

- **Mark 3 as IN_PROGRESS:** `state = [1, 1, 0, 1]`
- **Neighbors of 3:** `[]` (empty)
- No neighbors → no cycle
- **Mark 3 as COMPLETED:** `state = [1, 1, 0, 2]`
- ⭐ **Append 3 to result:** `result = [3]`
- → return **false**

### ⬅️ Back to CALL 2: `hasCycle(1)`

- Neighbor 3 returned false
- No more neighbors for node 1
- **Mark 1 as COMPLETED:** `state = [1, 2, 0, 2]`
- ⭐ **Append 1 to result:** `result = [3, 1]`
- → return **false**

### ⬅️ Back to CALL 1: `hasCycle(0)`

- Neighbor 1 done. Continue loop:

#### 👉 Check neighbor 2:
- `state[2] === 0` → recurse

### 🟢 CALL 4: `hasCycle(2)`

- **Mark 2 as IN_PROGRESS:** `state = [1, 2, 1, 2]`
- **Neighbors of 2:** `[3]`

#### 👉 Check neighbor 3:
- `state[3] === 2` (COMPLETED) → **SKIP** (already safe, no need to re-explore)

- No more neighbors
- **Mark 2 as COMPLETED:** `state = [1, 2, 2, 2]`
- ⭐ **Append 2 to result:** `result = [3, 1, 2]`
- → return **false**

### ⬅️ Back to CALL 1: `hasCycle(0)`

- All neighbors done
- **Mark 0 as COMPLETED:** `state = [2, 2, 2, 2]`
- ⭐ **Append 0 to result:** `result = [3, 1, 2, 0]`
- → return **false**

---

### 🟢 Main Loop: i = 1, 2, 3

- All are COMPLETED → **SKIP**

---

### ✅ No cycle. Reverse result: `[3, 1, 2, 0]` → **`[0, 2, 1, 3]`** ✅

| Step | Action | state | result |
|------|--------|-------|--------|
| 1 | DFS(0), mark IN_PROGRESS | `[1,0,0,0]` | `[]` |
| 2 | DFS(1), mark IN_PROGRESS | `[1,1,0,0]` | `[]` |
| 3 | DFS(3), mark IN_PROGRESS | `[1,1,0,1]` | `[]` |
| 4 | Node 3: no neighbors, COMPLETED, add | `[1,1,0,2]` | `[3]` |
| 5 | Node 1: COMPLETED, add | `[1,2,0,2]` | `[3,1]` |
| 6 | DFS(2), mark IN_PROGRESS | `[1,2,1,2]` | `[3,1]` |
| 7 | Node 2: neighbor 3 is COMPLETED→skip, add 2 | `[1,2,2,2]` | `[3,1,2]` |
| 8 | Node 0: COMPLETED, add | `[2,2,2,2]` | `[3,1,2,0]` |
| 9 | Reverse | — | **`[0,2,1,3]`** ✅ |

> **💡 Key:** Node 3 (most dependencies) was added first. Node 0 (no prerequisites) was added last. Reversing gives the correct order!

---

## Dry Run (Brute Force — DFS): Example 3 (Cycle) — `numCourses = 2, prerequisites = [[1,0],[0,1]]`

Expected answer: **[]** (cycle → impossible)

### Setup

```
Adjacency List:
  0 → [1]
  1 → [0]

State: [0, 0]
Result: []

Visual: 0 ⇄ 1 (cycle!)
```

---

### 🟢 CALL 1: `hasCycle(0)`

- **Mark 0 as IN_PROGRESS:** `state = [1, 0]`
- **Neighbors of 0:** `[1]`

#### 👉 Check neighbor 1:
- `state[1] === 0` → recurse

### 🟢 CALL 2: `hasCycle(1)`

- **Mark 1 as IN_PROGRESS:** `state = [1, 1]`
- **Neighbors of 1:** `[0]`

#### 👉 Check neighbor 0:
- **`state[0] === 1` (IN_PROGRESS) → 🔴 CYCLE DETECTED!**
- → return **true**

### ⬅️ Propagate up → return **true** → **return `[]`** ❌

| Step | Action | state | Result |
|------|--------|-------|--------|
| 1 | DFS(0), IN_PROGRESS | `[1, 0]` | — |
| 2 | DFS(1), IN_PROGRESS | `[1, 1]` | — |
| 3 | Node 1 checks neighbor 0 → IN_PROGRESS → 🔴 CYCLE | `[1, 1]` | — |
| **Final** | Cycle detected | — | **`[]`** ❌ |

---

## Optimized Approach: BFS — Kahn's Algorithm (Topological Sort)

### Why look for another approach?

The DFS works, but Kahn's Algorithm is **more intuitive** and naturally produces the ordering **without needing to reverse**.

**Core Idea (same as Course Schedule I):**
> Which courses can you take RIGHT NOW? The ones with **zero prerequisites**! Take those, then check what new courses become available.

### What changes from Course Schedule I?

In Course Schedule I, we just counted `processedCount` and checked if it equals `numCourses`.

In Course Schedule II, we **record each dequeued course** into a result array. That array IS the topological order — no reversing needed!

| | Course Schedule I (BFS) | Course Schedule II (BFS) |
|---|---|---|
| **Queue processing** | `processedCount++` | `result.push(current)` |
| **Final check** | `return processedCount === numCourses` | `return result.length === numCourses ? result : []` |

---

## Algorithm (Optimized — Kahn's BFS)

```
1. Build adjacency list from prerequisites
2. Compute in-degree for each course
3. Add all courses with in-degree 0 to queue
4. Create empty result array

5. While queue is not empty:
     Dequeue a course
     ADD it to result array    ← THIS IS THE KEY ADDITION
     For each neighbor:
         Decrease neighbor's in-degree by 1
         If in-degree becomes 0 → add to queue

6. If result.length === numCourses → return result
   Else → return [] (cycle exists)
```

---

## Optimized Code (Python)

```python
from collections import deque

def findOrder(numCourses, prerequisites):
    # Step 1: Build adjacency list
    # adj_list[i] = courses you can take AFTER completing course i
    adj_list = [[] for _ in range(numCourses)]

    # Step 2: Compute in-degree (number of prerequisites for each course)
    in_degree = [0] * numCourses

    for course, prereq in prerequisites:
        # prereq → course (prereq must be done before course)
        adj_list[prereq].append(course)
        # course has one more prerequisite
        in_degree[course] += 1

    # Step 3: Queue all courses with 0 prerequisites
    queue = deque()
    for i in range(numCourses):
        if in_degree[i] == 0:
            queue.append(i)

    # Step 4: BFS — process courses and BUILD THE ORDER
    result = []  # ⭐ This is the topological order

    while queue:
        # Take a course with no remaining prerequisites
        current = queue.popleft()
        # ⭐ Add to result — this course can be taken now
        result.append(current)

        # For each course that depends on current
        for neighbor in adj_list[current]:
            # One prerequisite fulfilled
            in_degree[neighbor] -= 1
            # If ALL prerequisites fulfilled → can be taken
            if in_degree[neighbor] == 0:
                queue.append(neighbor)

    # Step 5: If we processed all courses → valid order
    # If not → cycle exists → return empty
    if len(result) == numCourses:
        return result
    else:
        return []
```

### Line-by-line explanation:

| Line | Explanation |
|------|-------------|
| `adj_list = [[] for _ in range(numCourses)]` | Empty adjacency list for each course |
| `in_degree = [0] * numCourses` | Track how many prerequisites each course has |
| `adj_list[prereq].append(course)` | Edge: prereq → course |
| `in_degree[course] += 1` | Course has one more incoming edge |
| `if in_degree[i] == 0: queue.append(i)` | Courses with no prereqs can be taken first |
| `result = []` | ⭐ Will hold the topological ordering |
| `current = queue.popleft()` | Take next course with 0 remaining prereqs |
| `result.append(current)` | ⭐ Record this course in the order (NEW vs CS1) |
| `in_degree[neighbor] -= 1` | Fulfill one prerequisite for dependent course |
| `if in_degree[neighbor] == 0: queue.append(neighbor)` | All prereqs done → course is now available |
| `if len(result) == numCourses: return result` | All courses processed → valid order |
| `else: return []` | Some courses stuck in cycle → impossible |

## Optimized Code (JavaScript)

```javascript
var findOrder = function(numCourses, prerequisites) {
    // Step 1: Build adjacency list
    const adjList = Array.from({ length: numCourses }, () => []);
    // Step 2: Compute in-degree
    const inDegree = new Array(numCourses).fill(0);

    for (const [course, prereq] of prerequisites) {
        adjList[prereq].push(course);
        inDegree[course]++;
    }

    // Step 3: Queue all courses with 0 prerequisites
    const queue = [];
    for (let i = 0; i < numCourses; i++) {
        if (inDegree[i] === 0) queue.push(i);
    }

    // Step 4: BFS — build the ordering
    const result = []; // ⭐ Topological order

    while (queue.length > 0) {
        const current = queue.shift();
        result.push(current); // ⭐ Record course in order

        for (const neighbor of adjList[current]) {
            inDegree[neighbor]--;
            if (inDegree[neighbor] === 0) queue.push(neighbor);
        }
    }

    // Step 5: Check if all courses were processed
    return result.length === numCourses ? result : [];
};
```

---

## Dry Run (Optimized — BFS): Example 1 — `numCourses = 2, prerequisites = [[1, 0]]`

Expected answer: **[0, 1]**

### Setup

```
Adjacency List:
  0 → [1]
  1 → []

In-degree: [0, 1]
            ↑  ↑
            0  1

Course 0 has 0 prereqs → goes into queue
Course 1 has 1 prereq  → NOT in queue yet

Queue: [0]
Result: []
```

---

### 🔄 BFS Iteration 1

- **Dequeue:** course `0`
- ⭐ **Add to result:** `result = [0]`
- **Neighbors of 0:** `[1]`

#### 👉 Process neighbor 1:
- `inDegree[1]--` → `inDegree[1] = 1 - 1 = 0`
- `inDegree[1] === 0` → **Add course 1 to queue**

```
After iteration 1:
  In-degree: [0, 0]
  Queue: [1]
  Result: [0]
```

---

### 🔄 BFS Iteration 2

- **Dequeue:** course `1`
- ⭐ **Add to result:** `result = [0, 1]`
- **Neighbors of 1:** `[]` (empty)

```
After iteration 2:
  Queue: []  (empty)
  Result: [0, 1]
```

---

### ✅ `result.length (2) === numCourses (2)` → Return **`[0, 1]`** ✅

| Iteration | Dequeue | In-degree after | Queue after | Result |
|-----------|---------|-----------------|-------------|--------|
| Setup | — | `[0, 1]` | `[0]` | `[]` |
| 1 | 0 | `[0, 0]` | `[1]` | `[0]` |
| 2 | 1 | `[0, 0]` | `[]` | `[0, 1]` |
| **Final** | — | — | — | **`[0, 1]`** ✅ |

---

## Dry Run (Optimized — BFS): Example 2 — `numCourses = 4, prerequisites = [[1,0],[2,0],[3,1],[3,2]]`

Expected answer: **[0, 1, 2, 3]** or **[0, 2, 1, 3]**

### Setup

```
Adjacency List:
  0 → [1, 2]
  1 → [3]
  2 → [3]
  3 → []

In-degree: [0, 1, 1, 2]
            ↑  ↑  ↑  ↑
            0  1  2  3

Course 0 has 0 prereqs → queue
Courses 1, 2, 3 have prereqs → NOT in queue

Queue: [0]
Result: []

Visual:
    0  (in-degree 0) ← start here
   / \
  v   v
  1   2  (in-degree 1 each)
   \ /
    v
    3    (in-degree 2)
```

---

### 🔄 BFS Iteration 1

- **Dequeue:** course `0`
- ⭐ **Add to result:** `result = [0]`
- **Neighbors of 0:** `[1, 2]`

#### 👉 Process neighbor 1:
- `inDegree[1]--` → `inDegree[1] = 1 - 1 = 0`
- `inDegree[1] === 0` → **Add course 1 to queue**

#### 👉 Process neighbor 2:
- `inDegree[2]--` → `inDegree[2] = 1 - 1 = 0`
- `inDegree[2] === 0` → **Add course 2 to queue**

```
After iteration 1:
  In-degree: [0, 0, 0, 2]
  Queue: [1, 2]
  Result: [0]
```

---

### 🔄 BFS Iteration 2

- **Dequeue:** course `1`
- ⭐ **Add to result:** `result = [0, 1]`
- **Neighbors of 1:** `[3]`

#### 👉 Process neighbor 3:
- `inDegree[3]--` → `inDegree[3] = 2 - 1 = 1`
- `inDegree[3] !== 0` → **NOT added to queue** (still has 1 unfulfilled prereq: course 2)

```
After iteration 2:
  In-degree: [0, 0, 0, 1]
  Queue: [2]
  Result: [0, 1]
```

---

### 🔄 BFS Iteration 3

- **Dequeue:** course `2`
- ⭐ **Add to result:** `result = [0, 1, 2]`
- **Neighbors of 2:** `[3]`

#### 👉 Process neighbor 3:
- `inDegree[3]--` → `inDegree[3] = 1 - 1 = 0`
- `inDegree[3] === 0` → **Add course 3 to queue** (both prereqs 1 and 2 done!)

```
After iteration 3:
  In-degree: [0, 0, 0, 0]
  Queue: [3]
  Result: [0, 1, 2]
```

---

### 🔄 BFS Iteration 4

- **Dequeue:** course `3`
- ⭐ **Add to result:** `result = [0, 1, 2, 3]`
- **Neighbors of 3:** `[]` (empty)

```
After iteration 4:
  Queue: []  (empty)
  Result: [0, 1, 2, 3]
```

---

### ✅ `result.length (4) === numCourses (4)` → Return **`[0, 1, 2, 3]`** ✅

| Iteration | Dequeue | In-degree after | Queue after | Result |
|-----------|---------|-----------------|-------------|--------|
| Setup | — | `[0,1,1,2]` | `[0]` | `[]` |
| 1 | 0 | `[0,0,0,2]` | `[1,2]` | `[0]` |
| 2 | 1 | `[0,0,0,1]` | `[2]` | `[0,1]` |
| 3 | 2 | `[0,0,0,0]` | `[3]` | `[0,1,2]` |
| 4 | 3 | `[0,0,0,0]` | `[]` | `[0,1,2,3]` |
| **Final** | — | — | — | **`[0,1,2,3]`** ✅ |

> **💡 Notice:** Course 3 wasn't added to the queue until BOTH its prerequisites (1 and 2) were processed. The in-degree mechanism ensures this automatically!

---

## Dry Run (Optimized — BFS): Example 3 (Cycle) — `numCourses = 2, prerequisites = [[1,0],[0,1]]`

Expected answer: **[]** (cycle → impossible)

### Setup

```
Adjacency List:
  0 → [1]
  1 → [0]

In-degree: [1, 1]
            ↑  ↑
            0  1

Both courses have 1 prereq → NEITHER goes into queue!

Queue: []  ← EMPTY from the start!
Result: []
```

---

### 🔄 BFS: Queue is ALREADY EMPTY

- The while loop **never executes**
- `result` stays empty

---

### ❌ `result.length (0) !== numCourses (2)` → Return **`[]`** ❌

> **💡 Why?** In a cycle, every node has at least 1 incoming edge. Their in-degree NEVER reaches 0, so they NEVER enter the queue. Since we can't process them all, we know a cycle exists.

| Iteration | Dequeue | In-degree | Queue | Result |
|-----------|---------|-----------|-------|--------|
| Setup | — | `[1, 1]` | `[]` | `[]` |
| **Final** | — | `[1, 1]` | `[]` | **`[]`** ❌ |

---

## Summary: What's NEW in Course Schedule II vs Course Schedule I

### DFS Changes (just 2 lines different):

```diff
  # After marking node as COMPLETED:
  state[node] = 2
+ result.append(node)        # ← NEW: collect post-order
  return False

  # At the end:
- return True                 # CS1: just return boolean
+ result.reverse()            # ← NEW: reverse post-order
+ return result               # CS2: return the ordering
```

### BFS Changes (just 2 lines different):

```diff
  current = queue.popleft()
- processed_count += 1        # CS1: just count
+ result.append(current)      # ← NEW: record the order

  # At the end:
- return processed_count == numCourses     # CS1: boolean
+ return result if len(result) == numCourses else []  # CS2: ordering or empty
```

---

## Complexity Comparison

| Approach | Time Complexity | Space Complexity |
|----------|----------------|-----------------|
| DFS (Topological Sort) | O(V + E) | O(V + E) — adj list + state + call stack + result |
| **BFS (Kahn's Algorithm)** | **O(V + E)** | **O(V + E)** — adj list + in-degree + queue + result |

> Where `V` = numCourses, `E` = number of prerequisites.

Both have identical complexity. Choose based on preference:
- **DFS** — more natural for recursive thinkers, but requires reversing
- **BFS (Kahn's)** — more intuitive ("take what's available"), no reversing, no recursion stack overflow risk

---

### Video explanation:

    https://namastedev.com/learn/namaste-dsa/course-schedule-ii
