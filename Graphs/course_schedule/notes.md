### [Course Schedule: LeetCode 207](https://leetcode.com/problems/course-schedule/description/)

---

## Understanding the Problem

We are given `numCourses` (labeled `0` to `numCourses - 1`) and a list of `prerequisites` where `prerequisites[i] = [a, b]` means **"to take course `a`, you must first complete course `b`"**.

**Goal:** Return `true` if it's possible to finish ALL courses, `false` otherwise.

**When is it IMPOSSIBLE?** When there's a **circular dependency** (a cycle).

```
Example: prerequisites = [[1, 0], [0, 1]]
- To take course 1, you need course 0 first
- To take course 0, you need course 1 first
- 🔄 Deadlock! Neither can be taken first → return false
```

### Key Insight: This is a CYCLE DETECTION problem in a Directed Graph

Each `[a, b]` is a directed edge: `b → a` (b must come before a).

- **No cycle → all courses can be finished → return `true`**
- **Cycle exists → impossible → return `false`**

---

### Examples from LeetCode

**Example 1:** `numCourses = 2, prerequisites = [[1, 0]]`
```
Graph: 0 → 1
Course 0 has no prerequisite, take it first.
Then take course 1.
Output: true ✅
```

**Example 2:** `numCourses = 2, prerequisites = [[1, 0], [0, 1]]`
```
Graph: 0 → 1 and 1 → 0
Course 0 needs 1, but course 1 needs 0.
Circular dependency! 🔄
Output: false ❌
```

---

## How did we arrive at the Brute Force approach?

### Step 1: Model the problem as a graph

Each course is a **node**. Each prerequisite `[a, b]` creates a **directed edge** from `b → a`.

Let's take: `numCourses = 4, prerequisites = [[1,0], [2,0], [3,1], [3,2]]`

```
    0
   / \
  v   v
  1   2
   \ /
    v
    3

Reading: 0 must be done before 1 and 2.
         1 and 2 must be done before 3.
No cycle → return true ✅
```

Now take: `numCourses = 3, prerequisites = [[0,1], [1,2], [2,0]]`

```
  0 → 1 → 2
  ↑         |
  └─────────┘

0 needs 1, 1 needs 2, 2 needs 0 → CYCLE! return false ❌
```

### Step 2: How do we detect a cycle in a directed graph?

**Key Question:** When doing DFS, how do we know we've hit a cycle?

> A cycle exists if during DFS, we visit a node **that is already in our current path** (i.e., we came back to where we started from).

This is different from just "already visited". Consider:

```
  0 → 1 → 3
  0 → 2 → 3
```

Node `3` is visited twice (once from path 0→1→3, once from path 0→2→3). But there's **NO cycle**! Node `3` being visited again just means two paths converge — not a cycle.

**A cycle happens only when we revisit a node that is STILL ON OUR CURRENT DFS PATH (recursion stack).**

### Step 3: The Three-State DFS approach

We need **3 states** for each node:
1. **UNVISITED (0):** Haven't started processing this node yet
2. **IN_PROGRESS (1):** Currently being processed (it's on our current DFS path / recursion stack)
3. **COMPLETED (2):** Fully processed, all descendants checked, no cycle found from this node

**Cycle detection rule:**
- If we reach a node that is `IN_PROGRESS` → **CYCLE FOUND!** (we came back to a node on our current path)
- If we reach a node that is `COMPLETED` → **Safe**, we already verified no cycle from here, skip it.

---

## Algorithm (Brute Force — DFS Cycle Detection)

> **Note:** This IS the standard DFS approach. We call it "brute force" relative to the BFS/Kahn's approach which is more elegant. Both are O(V+E).

```
1. Build an adjacency list from the prerequisites
2. Create a state array for each node (0 = unvisited, 1 = in_progress, 2 = completed)
3. For each course (0 to numCourses-1):
     If the course is UNVISITED:
         Run DFS from it
         If DFS detects a cycle → return false
4. If no cycle found → return true

DFS(node):
   Mark node as IN_PROGRESS (1)
   For each neighbor of node:
       If neighbor is IN_PROGRESS → CYCLE! return true (has cycle)
       If neighbor is UNVISITED:
           If DFS(neighbor) finds a cycle → return true
       (If neighbor is COMPLETED → skip, already safe)
   Mark node as COMPLETED (2)
   return false (no cycle from this node)
```

### Why do we loop through ALL courses in step 3?

Because the graph might be **disconnected**. Some courses might not be reachable from others.

```
Example: numCourses = 4, prerequisites = [[1,0], [3,2]]
Graph: 0 → 1    2 → 3  (two separate components)
If we only start DFS from course 0, we'd never check courses 2 and 3!
```

---

## Brute Force Code (JavaScript)

```javascript
var canFinish = function(numCourses, prerequisites) {
    // Step 1: Build adjacency list
    // adjList[i] = list of courses that depend on course i (courses you can take AFTER course i)
    const adjList = Array.from({ length: numCourses }, () => []);
    for (const [course, prereq] of prerequisites) {
        // prereq must be done before course, so edge: prereq → course
        adjList[prereq].push(course);
    }

    // Step 2: State array — 0: unvisited, 1: in_progress (on current path), 2: completed
    const state = new Array(numCourses).fill(0);

    // DFS function: returns true if a CYCLE is detected
    const hasCycle = (node) => {
        // Mark this node as "currently being explored" (on our DFS path)
        state[node] = 1;

        // Explore all neighbors (courses that depend on this course)
        for (const neighbor of adjList[node]) {
            // If neighbor is IN_PROGRESS → we've come back to a node on our current path → CYCLE!
            if (state[neighbor] === 1) return true;

            // If neighbor is UNVISITED → explore it
            if (state[neighbor] === 0) {
                // If exploring the neighbor finds a cycle, propagate the result up
                if (hasCycle(neighbor)) return true;
            }
            // If state[neighbor] === 2 (COMPLETED) → skip it, already verified safe
        }

        // All neighbors explored, no cycle found from this node
        // Mark as COMPLETED so we don't re-explore it later
        state[node] = 2;
        return false; // No cycle
    };

    // Step 3: Try DFS from every unvisited course (handles disconnected graphs)
    for (let i = 0; i < numCourses; i++) {
        // Only start DFS from unvisited nodes
        if (state[i] === 0) {
            // If any DFS finds a cycle, we can't finish all courses
            if (hasCycle(i)) return false;
        }
    }

    // Step 4: No cycle found anywhere → all courses can be finished
    return true;
};
```

## Brute Force Code (Python)

```python
def canFinish(numCourses, prerequisites):
    # Step 1: Build adjacency list
    # adj_list[i] = list of courses that depend on course i
    adj_list = [[] for _ in range(numCourses)]
    for course, prereq in prerequisites:
        # prereq must be done before course, so edge: prereq → course
        adj_list[prereq].append(course)

    # Step 2: State array — 0: unvisited, 1: in_progress, 2: completed
    state = [0] * numCourses

    # DFS function: returns True if a CYCLE is detected
    def has_cycle(node):
        # Mark as currently being explored
        state[node] = 1

        # Check all neighbors
        for neighbor in adj_list[node]:
            # Neighbor is on current path → CYCLE!
            if state[neighbor] == 1:
                return True
            # Neighbor is unvisited → explore it
            if state[neighbor] == 0:
                if has_cycle(neighbor):
                    return True
            # If state[neighbor] == 2 → skip (already safe)

        # Done exploring, mark as completed
        state[node] = 2
        return False

    # Step 3: Check all courses (handles disconnected graphs)
    for i in range(numCourses):
        if state[i] == 0:
            if has_cycle(i):
                return False

    # No cycle found
    return True
```

---

## Dry Run (Brute Force): Example 1 — `numCourses = 2, prerequisites = [[1, 0]]`

Expected answer: **true** (no cycle)

### Setup

```
Adjacency List:
  0 → [1]    (course 0 is a prereq for course 1)
  1 → []     (course 1 has no dependents)

State: [0, 0]   (both unvisited)
        ↑  ↑
        0  1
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
- **Neighbors of 1:** `[]` (empty — no outgoing edges)
- No neighbors to check → **no cycle from node 1**
- **Mark node 1 as COMPLETED:** `state = [1, 2]`
- → return **false** (no cycle)

### ⬅️ Back to CALL 1: `hasCycle(0)`

- Neighbor 1 returned `false` → no cycle through that path
- No more neighbors for node 0
- **Mark node 0 as COMPLETED:** `state = [2, 2]`
- → return **false** (no cycle)

---

### 🟢 Main Loop: i = 1

- `state[1] === 2` (completed) → **SKIP** (already fully explored)

---

### ✅ Main loop finished. No cycle found. Return **true**.

| Step | Action | state array | Result |
|------|--------|-------------|--------|
| 1 | Start DFS from node 0 | `[1, 0]` | — |
| 2 | Visit neighbor 1, start DFS | `[1, 1]` | — |
| 3 | Node 1 has no neighbors, mark COMPLETED | `[1, 2]` | No cycle |
| 4 | Back to node 0, mark COMPLETED | `[2, 2]` | No cycle |
| 5 | Node 1 already completed, skip | `[2, 2]` | — |
| **Final** | All nodes processed | `[2, 2]` | **true** ✅ |

---

## Dry Run (Brute Force): Example 2 — `numCourses = 2, prerequisites = [[1, 0], [0, 1]]`

Expected answer: **false** (cycle exists)

### Setup

```
Adjacency List:
  0 → [1]    (course 0 is prereq for course 1)
  1 → [0]    (course 1 is prereq for course 0)

State: [0, 0]   (both unvisited)

Visual:  0 ⇄ 1  (cycle!)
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
- **Neighbors of 1:** `[0]`

#### 👉 Check neighbor 0:
- **`state[0] === 1` (IN_PROGRESS) → 🔴 CYCLE DETECTED!**
- Node 0 is still on our current DFS path (0 → 1 → back to 0)
- → return **true** (cycle found!)

### ⬅️ Back to CALL 1: `hasCycle(0)`

- Neighbor 1 returned `true` → **propagate cycle detection up**
- → return **true**

---

### 🟢 Main Loop receives `true` → return **false** (cannot finish all courses)

| Step | Action | state array | Result |
|------|--------|-------------|--------|
| 1 | Start DFS from node 0, mark IN_PROGRESS | `[1, 0]` | — |
| 2 | Visit neighbor 1, mark IN_PROGRESS | `[1, 1]` | — |
| 3 | Node 1 checks neighbor 0 → state is 1 (IN_PROGRESS) | `[1, 1]` | 🔴 **CYCLE!** |
| 4 | Cycle propagated back up | — | return true |
| **Final** | Cycle found | — | **false** ❌ |

> **💡 Key Moment:** At Step 3, node 1 tries to visit node 0. Node 0's state is `1` (IN_PROGRESS), meaning it's on our current DFS path. Going from 0→1→0 creates a cycle, so we return `true` (has cycle) immediately.

---

## Optimized Approach: BFS — Kahn's Algorithm (Topological Sort)

### Why look for another approach?

The DFS approach works perfectly, but there's an **equally efficient and arguably more intuitive** approach using BFS called **Kahn's Algorithm**.

**Core Idea from real life:**
> Imagine you're a student planning your semester. Which courses can you take RIGHT NOW? The ones with **zero prerequisites**! Take those first, then check what new courses become available.

### Building the intuition with an example

`numCourses = 4, prerequisites = [[1,0], [2,0], [3,1], [3,2]]`

```
    0          in-degree: 0 has 0 prereqs
   / \                    1 has 1 prereq (needs 0)
  v   v                   2 has 1 prereq (needs 0)
  1   2                   3 has 2 prereqs (needs 1 and 2)
   \ /
    v
    3
```

**Step-by-step thinking:**
1. Which courses can I take now? **Course 0** (0 prerequisites) → take it!
2. After finishing course 0, update: courses 1 and 2 lose a prereq each → both now have 0 prereqs
3. Take courses 1 and 2
4. After finishing 1 and 2, course 3 loses both prereqs → now has 0 prereqs
5. Take course 3
6. **All 4 courses taken! ✅**

**What if there's a cycle?**

`numCourses = 3, prerequisites = [[0,1], [1,2], [2,0]]`

```
  0 → 1 → 2 → 0  (cycle!)
  
  in-degree: 0 has 1 prereq (needs 2)
             1 has 1 prereq (needs 0)
             2 has 1 prereq (needs 1)
```

1. Which courses can I take now? **NONE** — every course has at least 1 prereq!
2. We're stuck. We can never start. **0 courses taken out of 3 → return false ❌**

> **💡 Key Insight:** In a cycle, every node in the cycle has at least 1 incoming edge from within the cycle. So their in-degree **never reaches 0**, and they can never be processed. If we can't process all nodes, a cycle must exist!

### What is "in-degree"?

**In-degree** of a node = the **number of incoming edges** = the number of prerequisites for that course.

```
prerequisites = [[1,0], [2,0], [3,1], [3,2]]

Edge: 0→1 means course 1 gets +1 incoming edge
Edge: 0→2 means course 2 gets +1 incoming edge
Edge: 1→3 means course 3 gets +1 incoming edge
Edge: 2→3 means course 3 gets +1 incoming edge

in-degree array: [0, 1, 1, 2]
                  ↑  ↑  ↑  ↑
                  0  1  2  3
```

---

## Algorithm (Optimized — Kahn's BFS)

```
1. Build an adjacency list from prerequisites
2. Compute in-degree for each course
3. Add all courses with in-degree 0 to a queue (these have no prerequisites)
4. Initialize processedCount = 0

5. While queue is not empty:
     Dequeue a course
     processedCount++
     For each neighbor (course that depends on this one):
         Decrease neighbor's in-degree by 1
         If neighbor's in-degree becomes 0 → add to queue

6. Return processedCount === numCourses
   (If we processed all courses, no cycle exists)
```

---

## Optimized Code (JavaScript)

```javascript
var canFinish = function(numCourses, prerequisites) {
    // Step 1: Build adjacency list
    // adjList[i] = list of courses you can take AFTER completing course i
    const adjList = Array.from({ length: numCourses }, () => []);

    // Step 2: Compute in-degree (number of prerequisites for each course)
    const inDegree = new Array(numCourses).fill(0);

    for (const [course, prereq] of prerequisites) {
        // prereq → course (prereq must be done before course)
        adjList[prereq].push(course);
        // course has one more incoming edge (one more prerequisite)
        inDegree[course]++;
    }

    // Step 3: Add all courses with 0 prerequisites to the queue
    // These are the courses we can take RIGHT NOW
    const queue = [];
    for (let i = 0; i < numCourses; i++) {
        if (inDegree[i] === 0) {
            queue.push(i);
        }
    }

    // Step 4: Process courses using BFS
    let processedCount = 0; // tracks how many courses we've been able to "take"

    while (queue.length > 0) {
        // Take a course that has no remaining prerequisites
        const current = queue.shift();
        // We've successfully "taken" this course
        processedCount++;

        // For each course that depends on the current course
        for (const neighbor of adjList[current]) {
            // One of its prerequisites is now fulfilled, reduce in-degree
            inDegree[neighbor]--;
            // If ALL prerequisites are now fulfilled, this course can be taken
            if (inDegree[neighbor] === 0) {
                queue.push(neighbor);
            }
        }
    }

    // Step 5: If we processed all courses, no cycle exists
    // If processedCount < numCourses, some courses are stuck in a cycle
    return processedCount === numCourses;
};
```

## Optimized Code (Python)

```python
from collections import deque

def canFinish(numCourses, prerequisites):
    # Step 1: Build adjacency list
    adj_list = [[] for _ in range(numCourses)]
    # Step 2: Compute in-degree
    in_degree = [0] * numCourses

    for course, prereq in prerequisites:
        adj_list[prereq].append(course)
        in_degree[course] += 1

    # Step 3: Queue all courses with 0 prerequisites
    queue = deque()
    for i in range(numCourses):
        if in_degree[i] == 0:
            queue.append(i)

    # Step 4: BFS processing
    processed_count = 0

    while queue:
        current = queue.popleft()
        processed_count += 1

        for neighbor in adj_list[current]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                queue.append(neighbor)

    # Step 5: Check if all courses were processed
    return processed_count == numCourses
```

---

## Dry Run (Optimized — Kahn's BFS): Example 1 — `numCourses = 2, prerequisites = [[1, 0]]`

Expected answer: **true**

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
processedCount = 0
```

---

### 🔄 BFS Iteration 1

- **Dequeue:** course `0`
- **processedCount:** 0 → **1**
- **Neighbors of 0:** `[1]`

#### 👉 Process neighbor 1:
- `inDegree[1]--` → `inDegree[1] = 1 - 1 = 0`
- `inDegree[1] === 0` → **course 1 has no more prereqs! Add to queue**

```
State after iteration 1:
  In-degree: [0, 0]
  Queue: [1]
  processedCount = 1
```

---

### 🔄 BFS Iteration 2

- **Dequeue:** course `1`
- **processedCount:** 1 → **2**
- **Neighbors of 1:** `[]` (empty)
- No neighbors to process

```
State after iteration 2:
  Queue: []  (empty)
  processedCount = 2
```

---

### ✅ Queue is empty. Check: `processedCount (2) === numCourses (2)` → **true** ✅

| Iteration | Dequeue | processedCount | In-degree after | Queue after |
|-----------|---------|----------------|-----------------|-------------|
| Setup | — | 0 | `[0, 1]` | `[0]` |
| 1 | 0 | 1 | `[0, 0]` | `[1]` |
| 2 | 1 | 2 | `[0, 0]` | `[]` |
| **Final** | — | **2 === 2** | — | **true** ✅ |

---

## Dry Run (Optimized — Kahn's BFS): Example 2 — `numCourses = 2, prerequisites = [[1, 0], [0, 1]]`

Expected answer: **false** (cycle exists)

### Setup

```
Adjacency List:
  0 → [1]    (0 is prereq for 1)
  1 → [0]    (1 is prereq for 0)

In-degree: [1, 1]
            ↑  ↑
            0  1

Course 0 has 1 prereq → NOT in queue
Course 1 has 1 prereq → NOT in queue

Queue: []  ← EMPTY! No course has 0 prerequisites!
processedCount = 0
```

---

### 🔄 BFS: Queue is ALREADY EMPTY

- The while loop **never executes** because the queue starts empty
- `processedCount` stays at **0**

---

### ❌ Check: `processedCount (0) === numCourses (2)` → **false** ❌

> **💡 Why did this work?** In a cycle, every node has at least 1 incoming edge from within the cycle. So their in-degree is always ≥ 1, meaning they NEVER enter the queue. If we can't process all nodes, a cycle must exist.

| Iteration | Dequeue | processedCount | In-degree | Queue |
|-----------|---------|----------------|-----------|-------|
| Setup | — | 0 | `[1, 1]` | `[]` |
| **Final** | — | **0 ≠ 2** | `[1, 1]` | **false** ❌ |

---

## Complexity Comparison

| Approach | Time Complexity | Space Complexity |
|----------|----------------|-----------------|
| DFS (Cycle Detection) | O(V + E) | O(V + E) — adjacency list + state array + call stack |
| **BFS (Kahn's Algorithm)** | **O(V + E)** | **O(V + E)** — adjacency list + in-degree array + queue |

> Where `V` = numCourses, `E` = number of prerequisites.

Both approaches have the **same time and space complexity**. The choice between them is a matter of preference:
- **DFS** is more natural if you think recursively
- **BFS (Kahn's)** is more intuitive ("take courses with no prereqs first") and avoids recursion stack overflow

---

### Video explanation:

    https://namastedev.com/learn/namaste-dsa/course-schedule
