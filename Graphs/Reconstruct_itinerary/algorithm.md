# Algorithm: Reconstruct Itinerary (LeetCode 332)

## Core Idea in One Line

> **DFS + Post-Order insertion + Reverse** — visit edges greedily in sorted order, push nodes to result AFTER all their edges are exhausted, then reverse the result.

---

## Why This Approach?

| Problem Constraint | What It Means |
|---|---|
| Use **ALL tickets exactly once** | This is an **Eulerian Path** problem (use every **edge** once) |
| If multiple answers → **smallest lexical order** | Sort neighbours and always pick the smallest first |
| Nodes **can be revisited** | Can't use a `visited` array for nodes |
| Graph can have **cycles** | Naive greedy DFS will get stuck or loop infinitely |

**Key Insight:** Dead-end airports should come at the **END** of the itinerary. Post-order ensures dead-ends get pushed to result **first**, and reversing at the end puts them last — exactly where they belong.

---

## Algorithm Steps (Directly Translatable to Code)

### Step 1: Build Adjacency List

```
Create an empty object/map → adjacencyList

For each ticket [from, to] in tickets:
    If adjacencyList does NOT have key `from`:
        adjacencyList[from] = empty array
    Push `to` into adjacencyList[from]
```

> **Data structure:** `{ "JFK": ["MUC", "ATL"], "ATL": ["SFO"] }`

---

### Step 2: Sort Each Neighbour List

```
For each key in adjacencyList:
    Sort its array alphabetically (ascending)
```

> **Why:** This guarantees when we pick the first element, it's always the lexicographically smallest option.

---

### Step 3: DFS with Post-Order (The Core Logic)

```
Create an empty array → outputPath

Define dfs(currentNode):

    1. Get destinations = adjacencyList[currentNode]
       (If key doesn't exist, treat as empty array)

    2. WHILE destinations has elements:
         a. Remove the FIRST element from destinations → call it neighbour
            (This "uses up" that ticket — the edge is consumed)
         b. Recursively call dfs(neighbour)

    3. AFTER the while loop ends (all edges from currentNode are exhausted):
         Push currentNode into outputPath     ← THIS IS POST-ORDER
```

#### ⚠️ Three Critical Details:

1. **Use `while` loop, NOT `for` loop** — because we are removing elements from the array inside the loop. A `for` loop would skip elements.

2. **Remove the FIRST element** (shift/pop from front) — since the array is sorted, the first element is always the smallest. Removing it = "consuming the ticket".

3. **Push to outputPath AFTER the while loop** — this is the post-order magic. The node is recorded only when it has NO remaining outgoing edges.

---

### Step 4: Start DFS and Reverse

```
Call dfs("JFK")         ← always start from JFK (problem requirement)

Return outputPath.reverse()
```

> **Why reverse?** Post-order pushes dead-ends first and the start node last. Reversing gives us the correct travel order: start → ... → dead-end.

---

## Complete Pseudocode (Copy-Paste Ready)

```
function findItinerary(tickets):

    // Step 1: Build adjacency list
    adjacencyList = {}
    for each [from, to] in tickets:
        if from NOT in adjacencyList:
            adjacencyList[from] = []
        adjacencyList[from].push(to)

    // Step 2: Sort neighbours
    for each key in adjacencyList:
        sort adjacencyList[key] alphabetically

    // Step 3: DFS with post-order
    outputPath = []

    function dfs(currentNode):
        destinations = adjacencyList[currentNode] OR []
        while destinations.length > 0:
            neighbour = remove first element from adjacencyList[currentNode]
            dfs(neighbour)
        outputPath.push(currentNode)    // post-order

    // Step 4: Run and reverse
    dfs("JFK")
    return outputPath.reverse()
```

---

## Quick Mental Model 🧠

Think of it as: **"Don't write down where you are until you're completely stuck (no more flights). Then backtrack and keep writing."**

```
Post-order push order:  dead_end → ... → ... → start
After reverse:          start → ... → ... → dead_end  ✅
```

---

## Complexity

| | Value |
|---|---|
| **Time** | O(E log E) — sorting the edges |
| **Space** | O(E) — adjacency list + recursion stack |

Where E = number of tickets (edges).
