### Example 1
    - Given a adjacency list like below:

    ```javascript
        const adjacencyList = [
            [], // 0 There are no directed edged from node 0
            [], // 1 There are no directed edges from node 1
            [3], // 2 -> 3 There is a directed edge from node 2 to node 3
            [1], // 3 -> 1 There is a directed edge from node 3 to node 1
            [0, 1], // 4 -> 0, 4 -> 1 There is a directed edge from node 4 to node 0 and node 4 to node 1
            [0, 2] // 5 -> 0, 5 -> 2 There is a directed edge from node 5 to node 0 and node 5 to node 2
        ];
    ```

- Lets build a graphical representation of above graph

![Example 1](./connected_graph.jpeg)

- output can be `[5, 4, 2, 3, 1, 0]`


### Example 2

- A disconnected graph

 - Given a adjacency list like below:

    ```javascript
        const adjacencyList = [
            [], // 0 There are no directed edged from node 0
            [], // 1 There are no directed edges from node 1
            [], // 2 There are no directed edges from node 2
            [1], // 3 -> 1 There is a directed edge from node 3 to node 1
            [1], // 4 -> 1 There is a directed edge from node 4 to node 1
            [0, 2] // 5 -> 0, 5 -> 2 There is a directed edge from node 5 to node 0 and node 5 to node 2
        ];
    ```

- Lets build a graphical representation of above graph

![Example 2](./disconnected_graph.png)

- output can be `[5,0,2,3,4,1]` or `[5,4,2,3,1,0]`

### Algorithm

- We will use DFS to find the topological sort.
- Build the solution in reverse order which means first we use DFS for every node and when the recursion will return then we will add the node to the solution.

**Note: Topological sorting can be applied for disconnected graphs as well so our algorithm should be able to handle disconnected and connected graphs both**

### Video Explanation

https://namastedev.com/learn/namaste-dsa/topological-sort-dfs

---

### Line-by-Line Code Explanation

```javascript
function topologicalSort(graph, noOfNodes) {
```
- **Line 1:** Declares the function `topologicalSort` which takes two parameters:
  - `graph` → the adjacency list (array of arrays)
  - `noOfNodes` → total number of nodes in the graph

```javascript
    let ans = [];
```
- **Line 3:** Initializes an empty array `ans` that will store nodes in **post-order** (i.e., a node is pushed here only after ALL its neighbors/descendants have been fully explored). This will later be reversed to get the topological order.

```javascript
    let visited = new Set();
```
- **Line 4:** Creates an empty `Set` called `visited` to keep track of which nodes have already been visited, so we don't visit them again.

```javascript
    const dfs = (currentNode) => {
```
- **Line 6:** Declares the inner DFS (Depth First Search) helper function that takes `currentNode` as parameter.

```javascript
        visited.add(currentNode);
```
- **Line 7:** Immediately marks `currentNode` as visited by adding it to the `visited` set.

```javascript
        for (let neighbor of graph[currentNode]) {
```
- **Line 9:** Iterates over all neighbors of `currentNode`. `graph[currentNode]` gives us the array of nodes that `currentNode` has directed edges to.

```javascript
            if (!visited.has(neighbor)) {
                dfs(neighbor);
            }
```
- **Lines 10-12:** For each neighbor, if it has NOT been visited yet, recursively call `dfs` on that neighbor. This ensures we go as deep as possible before coming back.

```javascript
        ans.push(currentNode);
```
- **Line 14:** **This is the KEY line.** After ALL neighbors of `currentNode` have been fully explored (DFS returned from all of them), we push `currentNode` into `ans`. This is called **post-order insertion** — a node is added only after all nodes it depends on (its descendants) are already processed.

```javascript
    for (let i = 0; i < noOfNodes; i++) {
```
- **Line 17:** The outer loop iterates through every node from `0` to `noOfNodes - 1`. This ensures that even if the graph is **disconnected**, we still visit every node.

```javascript
        if (!visited.has(i)) {
            dfs(i)
        }
```
- **Lines 18-20:** If node `i` has not been visited yet, call `dfs(i)`. If it was already visited (as part of a previous DFS call), skip it.

```javascript
    return ans.reverse();
```
- **Line 22:** The `ans` array was built in post-order (dependencies first, then the node). Reversing it gives us the **topological order** — where each node appears **before** all nodes it has edges to.

---

### Dry Run

---

#### 🔹 Dry Run — Example 1 (Connected Graph)

**Graph (adjacency list):**
```
0 → []
1 → []
2 → [3]
3 → [1]
4 → [0, 1]
5 → [0, 2]
```

**Initial State:** `ans = []`, `visited = {}`

---

**Outer loop starts: `i = 0`**

| Step | Action | visited | ans | Call Stack |
|------|--------|---------|-----|------------|
| 1 | `i=0`, not visited → call `dfs(0)` | `{0}` | `[]` | `dfs(0)` |
| 2 | `graph[0] = []` → no neighbors | `{0}` | `[]` | `dfs(0)` |
| 3 | Push `0` to ans, return | `{0}` | `[0]` | — |

---

**Outer loop: `i = 1`**

| Step | Action | visited | ans | Call Stack |
|------|--------|---------|-----|------------|
| 4 | `i=1`, not visited → call `dfs(1)` | `{0,1}` | `[0]` | `dfs(1)` |
| 5 | `graph[1] = []` → no neighbors | `{0,1}` | `[0]` | `dfs(1)` |
| 6 | Push `1` to ans, return | `{0,1}` | `[0,1]` | — |

---

**Outer loop: `i = 2`**

| Step | Action | visited | ans | Call Stack |
|------|--------|---------|-----|------------|
| 7 | `i=2`, not visited → call `dfs(2)` | `{0,1,2}` | `[0,1]` | `dfs(2)` |
| 8 | `graph[2] = [3]` → neighbor `3` not visited → call `dfs(3)` | `{0,1,2,3}` | `[0,1]` | `dfs(2) → dfs(3)` |
| 9 | `graph[3] = [1]` → neighbor `1` already visited → skip | `{0,1,2,3}` | `[0,1]` | `dfs(2) → dfs(3)` |
| 10 | Push `3` to ans, return from `dfs(3)` | `{0,1,2,3}` | `[0,1,3]` | `dfs(2)` |
| 11 | Back in `dfs(2)`: all neighbors done → Push `2` to ans, return | `{0,1,2,3}` | `[0,1,3,2]` | — |

---

**Outer loop: `i = 3`** → already visited → skip

**Outer loop: `i = 4`**

| Step | Action | visited | ans | Call Stack |
|------|--------|---------|-----|------------|
| 12 | `i=4`, not visited → call `dfs(4)` | `{0,1,2,3,4}` | `[0,1,3,2]` | `dfs(4)` |
| 13 | `graph[4] = [0, 1]` → neighbor `0` already visited → skip | `{0,1,2,3,4}` | `[0,1,3,2]` | `dfs(4)` |
| 14 | neighbor `1` already visited → skip | `{0,1,2,3,4}` | `[0,1,3,2]` | `dfs(4)` |
| 15 | Push `4` to ans, return | `{0,1,2,3,4}` | `[0,1,3,2,4]` | — |

---

**Outer loop: `i = 5`**

| Step | Action | visited | ans | Call Stack |
|------|--------|---------|-----|------------|
| 16 | `i=5`, not visited → call `dfs(5)` | `{0,1,2,3,4,5}` | `[0,1,3,2,4]` | `dfs(5)` |
| 17 | `graph[5] = [0, 2]` → neighbor `0` already visited → skip | `{0,1,2,3,4,5}` | `[0,1,3,2,4]` | `dfs(5)` |
| 18 | neighbor `2` already visited → skip | `{0,1,2,3,4,5}` | `[0,1,3,2,4]` | `dfs(5)` |
| 19 | Push `5` to ans, return | `{0,1,2,3,4,5}` | `[0,1,3,2,4,5]` | — |

---

**Final Step:** `ans.reverse()` → `[0,1,3,2,4,5].reverse()` = **`[5, 4, 2, 3, 1, 0]`**

✅ **Output: `[5, 4, 2, 3, 1, 0]`**

> This is a valid topological ordering: every node appears before the nodes it has edges pointing to. For example, `5` appears before `0` and `2` (since `5→0` and `5→2`), `2` appears before `3` (since `2→3`), etc.

---

#### 🔹 Dry Run — Example 2 (Disconnected Graph)

**Graph (adjacency list):**
```
0 → []
1 → []
2 → []
3 → [1]
4 → [1]
5 → [0, 2]
```

> Notice: Nodes `3` and `4` are not reachable from node `5`. The graph is **disconnected**. The outer `for` loop handles this by checking every node.

**Initial State:** `ans = []`, `visited = {}`

---

**Outer loop starts: `i = 0`**

| Step | Action | visited | ans | Call Stack |
|------|--------|---------|-----|------------|
| 1 | `i=0`, not visited → call `dfs(0)` | `{0}` | `[]` | `dfs(0)` |
| 2 | `graph[0] = []` → no neighbors | `{0}` | `[]` | `dfs(0)` |
| 3 | Push `0` to ans, return | `{0}` | `[0]` | — |

---

**Outer loop: `i = 1`**

| Step | Action | visited | ans | Call Stack |
|------|--------|---------|-----|------------|
| 4 | `i=1`, not visited → call `dfs(1)` | `{0,1}` | `[0]` | `dfs(1)` |
| 5 | `graph[1] = []` → no neighbors | `{0,1}` | `[0]` | `dfs(1)` |
| 6 | Push `1` to ans, return | `{0,1}` | `[0,1]` | — |

---

**Outer loop: `i = 2`**

| Step | Action | visited | ans | Call Stack |
|------|--------|---------|-----|------------|
| 7 | `i=2`, not visited → call `dfs(2)` | `{0,1,2}` | `[0,1]` | `dfs(2)` |
| 8 | `graph[2] = []` → no neighbors | `{0,1,2}` | `[0,1]` | `dfs(2)` |
| 9 | Push `2` to ans, return | `{0,1,2}` | `[0,1,2]` | — |

---

**Outer loop: `i = 3`**

| Step | Action | visited | ans | Call Stack |
|------|--------|---------|-----|------------|
| 10 | `i=3`, not visited → call `dfs(3)` | `{0,1,2,3}` | `[0,1,2]` | `dfs(3)` |
| 11 | `graph[3] = [1]` → neighbor `1` already visited → skip | `{0,1,2,3}` | `[0,1,2]` | `dfs(3)` |
| 12 | Push `3` to ans, return | `{0,1,2,3}` | `[0,1,2,3]` | — |

---

**Outer loop: `i = 4`**

| Step | Action | visited | ans | Call Stack |
|------|--------|---------|-----|------------|
| 13 | `i=4`, not visited → call `dfs(4)` | `{0,1,2,3,4}` | `[0,1,2,3]` | `dfs(4)` |
| 14 | `graph[4] = [1]` → neighbor `1` already visited → skip | `{0,1,2,3,4}` | `[0,1,2,3]` | `dfs(4)` |
| 15 | Push `4` to ans, return | `{0,1,2,3,4}` | `[0,1,2,3,4]` | — |

---

**Outer loop: `i = 5`**

| Step | Action | visited | ans | Call Stack |
|------|--------|---------|-----|------------|
| 16 | `i=5`, not visited → call `dfs(5)` | `{0,1,2,3,4,5}` | `[0,1,2,3,4]` | `dfs(5)` |
| 17 | `graph[5] = [0, 2]` → neighbor `0` already visited → skip | `{0,1,2,3,4,5}` | `[0,1,2,3,4]` | `dfs(5)` |
| 18 | neighbor `2` already visited → skip | `{0,1,2,3,4,5}` | `[0,1,2,3,4]` | `dfs(5)` |
| 19 | Push `5` to ans, return | `{0,1,2,3,4,5}` | `[0,1,2,3,4,5]` | — |

---

**Final Step:** `ans.reverse()` → `[0,1,2,3,4,5].reverse()` = **`[5, 4, 3, 2, 1, 0]`**

✅ **Output: `[5, 4, 3, 2, 1, 0]`**

> This is valid because: `5` comes before `0` and `2` (edges `5→0`, `5→2`), `3` comes before `1` (edge `3→1`), `4` comes before `1` (edge `4→1`). All dependencies are satisfied.

---

### Key Takeaways

1. **Post-order push + reverse = topological order.** By pushing a node to `ans` only AFTER all its descendants are fully explored, we build the order bottom-up. Reversing converts it to top-down (topological order).

2. **The outer `for` loop** (lines 17-21) ensures every node is covered, even in **disconnected graphs**. Without it, nodes not reachable from the starting node would be missed.

3. **Time Complexity:** `O(V + E)` — every node and edge is visited once.

4. **Space Complexity:** `O(V)` — for the `visited` set, `ans` array, and recursion call stack.

