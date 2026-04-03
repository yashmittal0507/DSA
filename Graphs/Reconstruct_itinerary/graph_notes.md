### 1. [Leetcode problem 332 Reconstruct Itinerary](https://leetcode.com/problems/reconstruct-itinerary/description/?envType=problem-list-v2&envId=graph) Hard Problem

![LeetCode 332 Handwritten Notes](./graph_images/leetcode_332_notes.png)

- Given a list of airline tickets `[from, to]`, reconstruct the itinerary starting from **"JFK"**.
- Must use **ALL tickets exactly once**.
- If multiple valid itineraries → return the one with **smallest lexical order**.

- Input: tickets = [["MUC", "LHR"], ["JFK", "MUC"], ["SFO", "SJC"], ["LHR", "SFO"]]
  Output: ["JFK", "MUC", "LHR", "SFO", "SJC"]

---

### 2. Why Not Simple DFS / Greedy?

- **Problem:** Simple DFS may get **STUCK!**
- Example: JFK→A, JFK→B, B→JFK
  - If we greedily pick 'A' first (lexical order), we get stuck at A.
  - We used JFK→A but can't reach B→JFK anymore!
- **Greedy also fails** — if all nodes aren't connected in one direction, greedy won't explore all edges.
- **Key realization:** We need to use ALL **edges** (tickets), not just visit all **nodes**.

---

### Algorithm: Hierholzer's Algorithm (Eulerian Path)

- This problem is a variation of **Eulerian Path** — a path that uses every **edge** exactly once.
- We will use **DFS + Post-Order insertion** to solve this.

**Steps:**
1. **Build adjacency list** from tickets
2. **Sort** each neighbor list **lexicographically** (for smallest lexical order)
3. **DFS from "JFK"** — with a twist:
   - **Remove edge after using it** (shift from sorted list)
   - **Add node to result AFTER all neighbors exhausted** (POST-ORDER)
4. **REVERSE** the result array at the end

**Why post-order?**
- Dead-end nodes get added FIRST → after reverse they come LAST
- This ensures we don't get stuck — dead ends are handled gracefully!

- We **cannot use a visited array** for nodes since the same node can be revisited to explore all edges.
- Instead of tracking visited edges, we **remove edges from the adjacency list** after using them.

For better explanation refer the video solution: https://namastedev.com/learn/namaste-dsa/reconstruct-itinerary

---

## Dry Run — Example 1

### Input: `tickets = [["MUC","LHR"], ["JFK","MUC"], ["SFO","SJC"], ["LHR","SFO"]]`

**Expected Output:** `["JFK", "MUC", "LHR", "SFO", "SJC"]`

![Example 1 Dry Run](./graph_images/leetcode_332_ex1_dryrun.png)

#### Graph:

```mermaid
graph LR
    JFK -->|ticket| MUC
    MUC -->|ticket| LHR
    LHR -->|ticket| SFO
    SFO -->|ticket| SJC
```

#### Step 1: Build adjacencyList (Lines 7-13 of solution.js)

Processing each ticket `[from, to]`:

| Ticket Processed    | adjacencyList State                                         |
|---------------------|-------------------------------------------------------------|
| `["MUC","LHR"]`     | `{ MUC: ["LHR"] }`                                         |
| `["JFK","MUC"]`     | `{ MUC: ["LHR"], JFK: ["MUC"] }`                           |
| `["SFO","SJC"]`     | `{ MUC: ["LHR"], JFK: ["MUC"], SFO: ["SJC"] }`             |
| `["LHR","SFO"]`     | `{ MUC: ["LHR"], JFK: ["MUC"], SFO: ["SJC"], LHR: ["SFO"] }` |

**After sorting (Line 17-19):** Already sorted (each list has single element)

#### Step 2: DFS Traversal — `dfs("JFK")`, `outputPath = []`

```
dfs('JFK')                                          // Line 32
│ destinations = ['MUC'], length=1 > 0 → enter while
│ ┌─ WHILE iteration 1:
│ │  neighbour = shift() → 'MUC'     adjList.JFK = []
│ │  dfs('MUC')
│ │  │ destinations = ['LHR'], length=1 > 0 → enter while
│ │  │ ┌─ WHILE iteration 1:
│ │  │ │  neighbour = shift() → 'LHR'   adjList.MUC = []
│ │  │ │  dfs('LHR')
│ │  │ │  │ destinations = ['SFO'], length=1 > 0 → enter while
│ │  │ │  │ ┌─ WHILE iteration 1:
│ │  │ │  │ │  neighbour = shift() → 'SFO'  adjList.LHR = []
│ │  │ │  │ │  dfs('SFO')
│ │  │ │  │ │  │ destinations = ['SJC'], length=1 > 0 → enter while
│ │  │ │  │ │  │ ┌─ WHILE iteration 1:
│ │  │ │  │ │  │ │  neighbour = shift() → 'SJC'  adjList.SFO = []
│ │  │ │  │ │  │ │  dfs('SJC')
│ │  │ │  │ │  │ │  │ destinations = [] ← EMPTY! skip while
│ │  │ │  │ │  │ │  │ 🟢 outputPath.push('SJC')  → [SJC]
│ │  │ │  │ │  │ └─ while done (length=0)
│ │  │ │  │ │  │ 🟢 outputPath.push('SFO')  → [SJC, SFO]
│ │  │ │  │ └─ while done (length=0)
│ │  │ │  │ 🟢 outputPath.push('LHR')  → [SJC, SFO, LHR]
│ │  │ └─ while done (length=0)
│ │  │ 🟢 outputPath.push('MUC')  → [SJC, SFO, LHR, MUC]
│ └─ while done (length=0)
│ 🟢 outputPath.push('JFK')  → [SJC, SFO, LHR, MUC, JFK]
```

#### Step 3: `return outputPath.reverse()` (Line 33)

```
[SJC, SFO, LHR, MUC, JFK].reverse() = ["JFK", "MUC", "LHR", "SFO", "SJC"] ✅
```

---

## Dry Run — Example 2 (The TRICKY Case! 🔥)

### Input: `tickets = [["JFK","SFO"], ["JFK","ATL"], ["SFO","ATL"], ["ATL","JFK"], ["ATL","SFO"]]`

**Expected Output:** `["JFK", "ATL", "JFK", "SFO", "ATL", "SFO"]`

#### Why this is tricky:

> Another possible reconstruction is `["JFK","SFO","ATL","JFK","ATL","SFO"]` but it is **larger in lexical order**.
> Simple greedy DFS might get stuck because nodes are **revisited** and edges form **cycles**!

#### Graph (5 edges, 3 nodes):

```mermaid
graph LR
    JFK -->|ticket 1| SFO
    JFK -->|ticket 2| ATL
    SFO -->|ticket 3| ATL
    ATL -->|ticket 4| JFK
    ATL -->|ticket 5| SFO
```

#### Step 1: Build adjacencyList

| Ticket Processed    | adjacencyList State                             |
|---------------------|-------------------------------------------------|
| `["JFK","SFO"]`     | `{ JFK: ["SFO"] }`                              |
| `["JFK","ATL"]`     | `{ JFK: ["SFO","ATL"] }`                        |
| `["SFO","ATL"]`     | `{ JFK: ["SFO","ATL"], SFO: ["ATL"] }`           |
| `["ATL","JFK"]`     | `{ JFK: ["SFO","ATL"], SFO: ["ATL"], ATL: ["JFK"] }` |
| `["ATL","SFO"]`     | `{ JFK: ["SFO","ATL"], SFO: ["ATL"], ATL: ["JFK","SFO"] }` |

**After sorting (Line 17-19):**

| Airport | Neighbors (sorted)  |
|---------|---------------------|
| JFK     | **["ATL", "SFO"]**  |
| SFO     | ["ATL"]             |
| ATL     | **["JFK", "SFO"]**  |

> ⚠️ Notice: JFK and ATL each have **2 outgoing edges**. Sorting puts ATL before SFO, and JFK before SFO.

#### Step 2: DFS Traversal — `dfs("JFK")`, `outputPath = []`

```
dfs('JFK')                                                    // Line 32
│ destinations = ['ATL','SFO'], length=2 > 0 → enter while
│ ┌─ WHILE iteration 1:
│ │  neighbour = shift() → 'ATL'     adjList.JFK = ['SFO']
│ │  dfs('ATL')
│ │  │ destinations = ['JFK','SFO'], length=2 > 0 → enter while
│ │  │ ┌─ WHILE iteration 1:
│ │  │ │  neighbour = shift() → 'JFK'   adjList.ATL = ['SFO']
│ │  │ │  dfs('JFK')                      ← JFK again! (revisiting node)
│ │  │ │  │ destinations = ['SFO'], length=1 > 0 → enter while
│ │  │ │  │  (adjList.JFK was ['SFO'] from earlier shift)
│ │  │ │  │ ┌─ WHILE iteration 1:
│ │  │ │  │ │  neighbour = shift() → 'SFO'  adjList.JFK = []
│ │  │ │  │ │  dfs('SFO')
│ │  │ │  │ │  │ destinations = ['ATL'], length=1 > 0 → enter while
│ │  │ │  │ │  │ ┌─ WHILE iteration 1:
│ │  │ │  │ │  │ │  neighbour = shift() → 'ATL'  adjList.SFO = []
│ │  │ │  │ │  │ │  dfs('ATL')                    ← ATL again! (revisiting)
│ │  │ │  │ │  │ │  │ destinations = ['SFO'], length=1 > 0
│ │  │ │  │ │  │ │  │  (adjList.ATL was ['SFO'] from earlier shift)
│ │  │ │  │ │  │ │  │ ┌─ WHILE iteration 1:
│ │  │ │  │ │  │ │  │ │  neighbour = shift() → 'SFO'  adjList.ATL = []
│ │  │ │  │ │  │ │  │ │  dfs('SFO')                    ← SFO again!
│ │  │ │  │ │  │ │  │ │  │ destinations = [] ← EMPTY! skip while
│ │  │ │  │ │  │ │  │ │  │ 🟢 outputPath.push('SFO')  → [SFO]
│ │  │ │  │ │  │ │  │ └─ while done (ATL has no more edges)
│ │  │ │  │ │  │ │  │ 🟢 outputPath.push('ATL')  → [SFO, ATL]
│ │  │ │  │ │  │ └─ while done (SFO has no more edges)
│ │  │ │  │ │  │ 🟢 outputPath.push('SFO')  → [SFO, ATL, SFO]
│ │  │ │  │ └─ while done (JFK has no more edges)
│ │  │ │  │ 🟢 outputPath.push('JFK')  → [SFO, ATL, SFO, JFK]
│ │  │ │
│ │  │ │  ← returns to dfs('ATL') while loop, check: destinations.length?
│ │  │ │    adjList.ATL = [] now → length=0 → exit while
│ │  │ └─ while done
│ │  │ 🟢 outputPath.push('ATL')  → [SFO, ATL, SFO, JFK, ATL]
│ │
│ │  ← returns to dfs('JFK') while loop, check: destinations.length?
│ │    adjList.JFK = [] now → length=0 → exit while
│ └─ while done
│ 🟢 outputPath.push('JFK')  → [SFO, ATL, SFO, JFK, ATL, JFK]
```

#### Step 3: `return outputPath.reverse()` (Line 33)

```
[SFO, ATL, SFO, JFK, ATL, JFK].reverse() = ["JFK", "ATL", "JFK", "SFO", "ATL", "SFO"] ✅
```

#### Why Post-Order Works Here:

The deepest dead-end (`SFO` with no more edges) gets pushed **first**.
As we unwind the recursion, nodes are added in **reverse order** of the actual path.
The final `.reverse()` gives us the correct itinerary!

```
Push order:    SFO → ATL → SFO → JFK → ATL → JFK
After reverse: JFK → ATL → JFK → SFO → ATL → SFO  ✅
```

**Verifying all 5 tickets used exactly once:**
| # | From | To  | ✅ |
|---|------|-----|---|
| 1 | JFK  | ATL | ✓ |
| 2 | ATL  | JFK | ✓ |
| 3 | JFK  | SFO | ✓ |
| 4 | SFO  | ATL | ✓ |
| 5 | ATL  | SFO | ✓ |

---

### Key Observations:
- **Post-order** = add to result AFTER exploring all edges from that node (Line 30)
- **Dead-end nodes** get pushed first → after `.reverse()` they come last
- **`shift()`** removes the first element from sorted adjacency list = removes used edge (Line 26)
- Same node can be **revisited** (JFK, ATL, SFO all visited multiple times in Example 2)
- `destinations` references `adjacencyList[currentNode]` — so `shift()` mutates it, and the `while` loop naturally exits when all edges are exhausted
- **Time:** O(E log E) for sorting edges, **Space:** O(E)

---

## Code Explanation (Line by Line)

```javascript
var findItinerary = function (tickets) {
```
> We receive an array of tickets like `[["JFK","MUC"], ["MUC","LHR"]]`. Each ticket is a `[from, to]` pair.

---

#### Part 1: Build the Adjacency List (Lines 7-13)
```javascript
    let adjacencyList = {};
    for (let [from, to] of tickets) {
        if (!adjacencyList[from]) {
            adjacencyList[from] = []
        }
        adjacencyList[from].push(to);
    }
```
> **What it does:** Creates a "map" where each airport (key) points to a list of airports you can fly to (value).
>
> **In simple words:** "From JFK, where can I go? → ATL and SFO". That's what the adjacency list stores.
>
> **Why `if (!adjacencyList[from])`?** → First time we see an airport, we create an empty array for it. Then we push the destination into that array.

---

#### Part 2: Sort for Lexical Order (Lines 17-19)
```javascript
    for (let nodes in adjacencyList) {
        adjacencyList[nodes].sort();
    }
```
> **What it does:** Sorts each airport's destinations alphabetically.
>
> **Why?** The problem says: *"If multiple valid itineraries, return the one with smallest lexical order."*
> So if JFK can go to `["SFO", "ATL"]`, after sorting it becomes `["ATL", "SFO"]` → we try ATL first.

---

#### Part 3: DFS with Post-Order (Lines 22-31)
```javascript
    let outputPath = [];
    const dfs = (currentNode) => {
        const destinations = adjacencyList[currentNode] || [];
```
> **`destinations`** = the list of airports we can fly to from `currentNode`.
>
> **`|| []`** = if the airport has no outgoing flights (like SJC), use an empty array so we don't get an error.
>
> ⚠️ **Important:** `destinations` is a **reference** to the same array in `adjacencyList`, NOT a copy. So when we `shift()` from it, the original adjacency list also changes!

```javascript
        while (destinations.length) {
            const neighbour = adjacencyList[currentNode]?.shift();
            dfs(neighbour);
        }
```
> **The `while` loop:** Keep flying to destinations as long as there are unused tickets from this airport.
>
> **`shift()`** = Takes out the **first** destination from the sorted list (the smallest lexical one) and **removes it** from the list. This is like "using the ticket and throwing it away" ✈️🗑️
>
> **`dfs(neighbour)`** = Recursively visit the next airport.
>
> **Why `while` and not `for`?** Because `shift()` modifies the array length. A `for` loop would skip elements. The `while` loop keeps checking if there are still unused tickets.

```javascript
        outputPath.push(currentNode);
    }
```
> **Post-order insertion:** We add the airport to the result **AFTER** we've exhausted all flights from it (after the while loop ends).
>
> **In simple words:** "I have no more flights from here, so I'm done — add me to the result."
>
> This is the **key trick**! Dead-end airports get added first, so after reversing, they end up at the end of the itinerary (where they belong).

---

#### Part 4: Start DFS and Reverse (Lines 32-33)
```javascript
    dfs("JFK");
    return outputPath.reverse();
```
> **Start from JFK** (problem requirement).
>
> **Why reverse?** Because post-order adds dead-ends first. The result is built in reverse order, so we flip it at the end to get the correct itinerary.

---

## ❓ Q: What if we DON'T remove edges with `shift()`?

**Question:** What would happen if we used a `for...of` loop instead of `shift()`, without removing edges?

```javascript
// ❌ WRONG approach — without removing edges
for (let neighbour of adjacencyList[currentNode]) {
    dfs(neighbour);
}
```

**Answer: INFINITE LOOP → Stack Overflow! 💥**

Tracing with Example 2's adjacency list:
```
adjacencyList = { JFK: ['ATL','SFO'], ATL: ['JFK','SFO'], SFO: ['ATL'] }
```

```
dfs('JFK')
  → neighbor = 'ATL'  (adjList.JFK still = ['ATL','SFO'] — NOT removed!)
  dfs('ATL')
    → neighbor = 'JFK'  (adjList.ATL still = ['JFK','SFO'] — NOT removed!)
    dfs('JFK')
      → neighbor = 'ATL'  ← SAME edge again! Never removed!
      dfs('ATL')
        → neighbor = 'JFK'  ← SAME edge again!
        dfs('JFK')
          → ...
          🔴 INFINITE RECURSION → Maximum call stack size exceeded!
```

**Why this happens:**
- The graph has **cycles** (JFK → ATL → JFK → ATL → ...)
- Without `shift()`, edges **never get consumed** — they stay forever
- DFS keeps traversing the **same cycle endlessly**
- There's **no `visited` array** to stop it (and we can't use one, since nodes need to be revisited)

**The role of `shift()`:**
- `shift()` = **"use the ticket and throw it away"** ✈️🗑️
- Once an edge is shifted out, it's gone from the list
- So the `while (destinations.length)` loop **eventually terminates** when all tickets from that airport are used
- This is how we ensure each ticket is used **exactly once**

> 💡 **Key insight:** `shift()` replaces the traditional `visited` array. Instead of marking *nodes* as visited, we're *consuming edges* (tickets) as we use them.

---

## Dry Run — Example 3 (Why Post-Order is ESSENTIAL 🧠)

### Input: `tickets = [["JFK","A"], ["JFK","B"], ["B","JFK"]]`

**Expected Output:** `["JFK", "B", "JFK", "A"]`

#### Graph (3 edges, 3 nodes):

```mermaid
graph LR
    JFK -->|ticket 1| A
    JFK -->|ticket 2| B
    B -->|ticket 3| JFK
```

> **Why is this the perfect example?**
> JFK has two outgoing edges: JFK→A and JFK→B. After sorting, **A comes before B** lexically. So any approach will try to go to A first. But A is a **dead end** — if we go there first without using the B→JFK→... path, we get stuck with unused tickets!

---

### ❌ Approach 1: Naive DFS (WITHOUT post-order) — FAILS!

In a naive DFS approach, we would add nodes to the result **as we visit them** (pre-order), not after exhausting all edges.

```js
// ❌ Naive DFS — adds nodes to result IMMEDIATELY when visiting
const naiveDfs = (currentNode) => {
    outputPath.push(currentNode);  // ← PRE-ORDER: add BEFORE exploring
    const destinations = adjacencyList[currentNode] || [];
    while (destinations.length) {
        const neighbour = adjacencyList[currentNode]?.shift();
        naiveDfs(neighbour);
    }
}
```

#### Step 1: Build adjacency list & sort

| Ticket | adjacencyList after processing |
|--------|-------------------------------|
| `["JFK","A"]` | `{ JFK: ["A"] }` |
| `["JFK","B"]` | `{ JFK: ["A", "B"] }` |
| `["B","JFK"]` | `{ JFK: ["A", "B"], B: ["JFK"] }` |

**After sorting:** Already sorted (A before B lexically) ✅

```
JFK → ["A", "B"]
B   → ["JFK"]
A   → (no key — will use || [])
```

#### Step 2: Naive DFS trace

```
naiveDfs('JFK')
│ 🔴 outputPath.push('JFK')        → outputPath = [JFK]
│ destinations = ['A', 'B'], length=2 > 0 → enter while
│ ┌─ WHILE iteration 1:
│ │  neighbour = shift() → 'A'      adjList.JFK = ['B']
│ │  naiveDfs('A')
│ │  │ 🔴 outputPath.push('A')      → outputPath = [JFK, A]
│ │  │ destinations = [] ← EMPTY! skip while
│ │  │ (A is a DEAD END — no outgoing flights)
│ │
│ │  ← back to naiveDfs('JFK'), check while: destinations=['B'], length=1 > 0
│ ┌─ WHILE iteration 2:
│ │  neighbour = shift() → 'B'      adjList.JFK = []
│ │  naiveDfs('B')
│ │  │ 🔴 outputPath.push('B')      → outputPath = [JFK, A, B]
│ │  │ destinations = ['JFK'], length=1 > 0 → enter while
│ │  │ ┌─ WHILE iteration 1:
│ │  │ │  neighbour = shift() → 'JFK'  adjList.B = []
│ │  │ │  naiveDfs('JFK')
│ │  │ │  │ 🔴 outputPath.push('JFK')  → outputPath = [JFK, A, B, JFK]
│ │  │ │  │ destinations = [] ← EMPTY! skip while
│ │  │ └─ while done
│ └─ while done
```

#### Naive DFS Result:

```
outputPath = ["JFK", "A", "B", "JFK"]
```

**❌ WRONG!** Let's verify the tickets:

| # | From | To  | ✅/❌ |
|---|------|-----|-------|
| 1 | JFK  | A   | ✓ Used (step JFK→A) |
| 2 | A    | B   | ❌ This ticket doesn't exist! A→B is not a valid ticket! |

**The problem:** In the result `JFK→A→B→JFK`, the step `A→B` is NOT a valid ticket. A is a dead-end with no outgoing flights. The naive approach **added A to the path too early**, trapping us in a route where we can't use the remaining tickets correctly.

> 🔴 **Root cause:** Pre-order DFS adds nodes to the result **as soon as we visit them**. When we visit the dead-end A first, it gets placed in the middle of the path. But A should be at the **END** of the itinerary since it has no outgoing flights!

---

### ✅ Approach 2: DFS with Post-Order (Hierholzer's Algorithm) — WORKS!

Now let's trace the **actual solution** — nodes are added to `outputPath` **AFTER** all their edges are exhausted.

#### Same adjacency list:

```
JFK → ["A", "B"]   (sorted)
B   → ["JFK"]
A   → (no key — uses || [])
```

#### Step 2: Post-Order DFS trace

```
dfs('JFK')                                              // Line 32
│ destinations = ['A', 'B'], length=2 > 0 → enter while
│ ┌─ WHILE iteration 1:
│ │  neighbour = shift() → 'A'      adjList.JFK = ['B']
│ │  dfs('A')
│ │  │ destinations = [] ← EMPTY! skip while
│ │  │ 🟢 outputPath.push('A')      → outputPath = [A]
│ │  │ (A is a dead end — gets pushed FIRST!)
│ │
│ │  ← back to dfs('JFK'), check while: destinations=['B'], length=1 > 0
│ ┌─ WHILE iteration 2:
│ │  neighbour = shift() → 'B'      adjList.JFK = []
│ │  dfs('B')
│ │  │ destinations = ['JFK'], length=1 > 0 → enter while
│ │  │ ┌─ WHILE iteration 1:
│ │  │ │  neighbour = shift() → 'JFK'  adjList.B = []
│ │  │ │  dfs('JFK')                    ← JFK again! (revisiting)
│ │  │ │  │ destinations = [] ← EMPTY! (all JFK tickets already used)
│ │  │ │  │ 🟢 outputPath.push('JFK')  → outputPath = [A, JFK]
│ │  │ └─ while done (B has no more edges)
│ │  │ 🟢 outputPath.push('B')        → outputPath = [A, JFK, B]
│ └─ while done (JFK has no more edges)
│ 🟢 outputPath.push('JFK')           → outputPath = [A, JFK, B, JFK]
```

#### Step 3: `return outputPath.reverse()` (Line 33)

```
[A, JFK, B, JFK].reverse() = ["JFK", "B", "JFK", "A"]  ✅
```

#### Verifying all 3 tickets used exactly once:

| # | From | To  | ✅ |
|---|------|-----|---|
| 1 | JFK  | B   | ✓ |
| 2 | B    | JFK | ✓ |
| 3 | JFK  | A   | ✓ |

**All 3 tickets used! ✅**

---

### 🔑 The Key Difference: Pre-Order vs Post-Order

```
PRE-ORDER (❌ Naive):   Add to result WHEN you ARRIVE at a node
POST-ORDER (✅ Correct): Add to result WHEN you LEAVE a node (all edges exhausted)
```

#### Side-by-side comparison:

| Event | Pre-Order (❌) outputPath | Post-Order (✅) outputPath |
|-------|--------------------------|----------------------------|
| Visit JFK | [**JFK**] | [] |
| Visit A (dead end) | [JFK, **A**] | [**A**] ← dead end pushed first! |
| Back to JFK, visit B | [JFK, A, **B**] | [A] |
| Visit JFK (from B) | [JFK, A, B, **JFK**] | [A, **JFK**] ← JFK exhausted |
| B exhausted | — | [A, JFK, **B**] |
| JFK exhausted | — | [A, JFK, B, **JFK**] |
| **Final result** | **JFK→A→B→JFK** ❌ | **reverse** → **JFK→B→JFK→A** ✅ |

#### Why post-order + reverse works:

1. **Dead-end nodes** (like A) have zero outgoing edges → they get pushed to `outputPath` **first**
2. After reversing, dead-ends end up at the **END** of the itinerary — exactly where they belong!
3. The starting node (JFK) is the **last** to be pushed → after reversing, it's **first** ✅

> 💡 **Think of it this way:** Post-order says *"Don't record where I am until I'm completely done exploring."* This means dead-ends record themselves immediately, while hub nodes (with many edges) record themselves last. Reversing then puts hubs first and dead-ends last — which is exactly the correct travel order!
