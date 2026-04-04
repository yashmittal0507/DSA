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

- output can be ``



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

### Kahn's Algorithm

- We will use BFS to find the topological sort using Kahns Algorithm.
- Basic fundamental of Kahns algorithm is dependent on indegree of a node. Indegree of a node is the number of incoming edges to that node.
- First we will create a Indegree array to store the indegree of each node.

 `This is for example 1`
```javascript
    
    const indegree = [2, 2, 1, 1, 0, 0];

```
- Now we use Queue for BFS ,so in Queue first we will insert those nodes which have a indegree of 0.

```javascript
    const queue = [4,5];
   ``` 
- Now we will perform BFS. We will take out the first node from the queue which is 4 and add it to ans and explore all its neighbours. So for 4 the neighbours are 0 and 1. We will decrease the indegree of 0 and 1 by 1.

```javascript
    const indegree = [1, 1, 1, 1, 0, 0];
    const queue = [5];
    const currNode =4;
    const ans =[4]
   ``` 
- Now we will remove the next element which is 5 from the queue and add it to ans and explore all its neighbours. So for 5 the neighbours are 0 and 2. We will decrease the indegree of 0 and 2 by 1. 

```javascript
    const indegree = [0, 1, 0, 1, 0, 0];
    const queue = [0,2];// we will push 0 and 2 to the queue because their indegree is 0 now.
    const currNode =5;
    const ans =[4,5]
   ``` 
- Now we have two nodes with indegree 0 which are node 0 and 2. So we can take either 0 or 2 and put them in the queue. Now we will extract node 0 from the queue and add it to ans. Now 0 doesn't have any neighbours so we will move to next element in the queue which is node 2.

```javascript
    const indegree = [0, 1, 0, 1, 0, 0];
    const queue = [2];
    const currNode =0;
    const ans =[4,5,0]
   ``` 


- Now we will extract node 2 from the queue and add it to ans. Now 2 has a neighbour 3. We will decrease the indegree of 3 by 1.

```javascript
    const indegree = [0, 1, 0, 0, 0, 0];
    const queue = [3]; // add 3 to the queue because indegree is 0 now
    const currNode =2;
    const ans =[4,5,0,2]
   ``` 
- Now we will add  3 in the queue because its indegree is 0. And we will extract 3 from the queue and add it to ans. Now 3 has a neighbour 1. We will decrease the indegree of 1 by 1 in the next step.

```javascript
    const indegree = [0, 0, 0, 0, 0, 0];
    const queue = [];
    const currNode =3;
    const ans =[4,5,0,2,3]
   ``` 
 - Now we will add  1 in the queue because its indegree is 0. And we will extract 1 from the queue and add it to ans. Now 1 doesn't have any neighbours and all the nodes are covered so we will return ans.

 ```javascript
    const indegree = [0, 0, 0, 0, 0, 0];
    const queue = [];
    const currNode =1;
    const ans =[4,5,0,2,3,1]. <--- Final answer
   ``` 





**Note: Topological sorting can be applied for disconnected graphs as well so our algorithm should be able to handle disconnected and connected graphs both**

### Video Explanation

https://namastedev.com/learn/namaste-dsa/topological-sort-dfs

---

### Line-by-Line Code Explanation

```javascript
function topologicalSortUsingKahns(graph, noOfNodes) {
```
- **Line 1:** Declares the function that takes the adjacency list (`graph`) and total number of nodes (`noOfNodes`).

```javascript
    let indegree = new Array(noOfNodes).fill(0);
    let ans = [];
```
- **Line 4:** Creates an array of size `noOfNodes`, all initialized to `0`. This will store the **indegree** (number of incoming edges) for each node.
- **Line 5:** Empty array that will store the final topological order.

```javascript
    for (let i = 0; i < noOfNodes; i++) {
        for (let node of graph[i]) {
            indegree[node]++;
        }
    }
```
- **Lines 7-11:** Calculates the indegree of every node. For each node `i`, we look at all its neighbors (nodes it has edges TO). For each such neighbor `node`, we increment `indegree[node]` because there's an incoming edge to `node` from `i`.

```javascript
    let queue = [];
    for (let i = 0; i < indegree.length; i++) {
        if (indegree[i] === 0) {
            queue.push(i);
        }
    }
```
- **Lines 15-20:** Find all nodes with **indegree 0** (no dependencies) and push them into the queue. These are our starting points — they can be processed first since nothing needs to come before them.

```javascript
    while (queue.length) {
        let currNode = queue.shift();
        ans.push(currNode);
```
- **Lines 28-30:** Main BFS loop. While the queue is not empty:
  - **`queue.shift()`**: Remove the first node from the queue (FIFO order).
  - **`ans.push(currNode)`**: Add it to the answer — this node's position in topological order is now decided.

```javascript
        for (let neighbour of graph[currNode]) {
            indegree[neighbour]--;
            if (indegree[neighbour] === 0) {
                queue.push(neighbour);
            }
        }
    }
```
- **Lines 32-37:** For each neighbor of `currNode`:
  - **Decrement its indegree** by 1 (because we "removed" `currNode` from the graph — one of its incoming edges is gone).
  - **If indegree becomes 0**, all its dependencies are satisfied, so push it into the queue.

```javascript
    return ans;
```
- **Line 39:** Return the `ans` array which now contains all nodes in topological order.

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

**Step 1 — Calculate Indegree:**

| Node | Incoming edges from | Indegree |
|------|---------------------|----------|
| 0 | 4→0, 5→0 | **2** |
| 1 | 3→1, 4→1 | **2** |
| 2 | 5→2 | **1** |
| 3 | 2→3 | **1** |
| 4 | (none) | **0** |
| 5 | (none) | **0** |

`indegree = [2, 2, 1, 1, 0, 0]`

##### 🔍 Dry Run of the Indegree Calculation Loop

```javascript
for (let i = 0; i < noOfNodes; i++) {
    for (let node of graph[i]) {
        indegree[node]++;
    }
}
```

**Initial state:** `indegree = [0, 0, 0, 0, 0, 0]`

| Outer `i` | `graph[i]` (neighbors) | Inner loop — `node` | Action | `indegree` after |
|-----------|------------------------|---------------------|--------|-------------------|
| `i = 0` | `[]` | *(no iterations — empty list)* | — | `[0, 0, 0, 0, 0, 0]` |
| `i = 1` | `[]` | *(no iterations — empty list)* | — | `[0, 0, 0, 0, 0, 0]` |
| `i = 2` | `[3]` | `node = 3` | `indegree[3]++` → 0→**1** | `[0, 0, 0, 1, 0, 0]` |
| `i = 3` | `[1]` | `node = 1` | `indegree[1]++` → 0→**1** | `[0, 1, 0, 1, 0, 0]` |
| `i = 4` | `[0, 1]` | `node = 0` | `indegree[0]++` → 0→**1** | `[1, 1, 0, 1, 0, 0]` |
| | | `node = 1` | `indegree[1]++` → 1→**2** | `[1, 2, 0, 1, 0, 0]` |
| `i = 5` | `[0, 2]` | `node = 0` | `indegree[0]++` → 1→**2** | `[2, 2, 0, 1, 0, 0]` |
| | | `node = 2` | `indegree[2]++` → 0→**1** | `[2, 2, 1, 1, 0, 0]` |

**Final indegree:** `[2, 2, 1, 1, 0, 0]` ✅

**Step 2 — Initialize Queue with indegree 0 nodes:**

`queue = [4, 5]`

**Step 3 — BFS Processing:**

| Iteration | currNode | Explore neighbors | Indegree updates | queue (after) | ans (after) |
|-----------|----------|-------------------|------------------|---------------|-------------|
| 1 | `4` | `graph[4] = [0, 1]` → indegree[0]: 2→1, indegree[1]: 2→1 | `[1, 1, 1, 1, 0, 0]` | `[5]` | `[4]` |
| 2 | `5` | `graph[5] = [0, 2]` → indegree[0]: 1→**0** ✅, indegree[2]: 1→**0** ✅ | `[0, 1, 0, 1, 0, 0]` | `[0, 2]` | `[4, 5]` |
| 3 | `0` | `graph[0] = []` → no neighbors | `[0, 1, 0, 1, 0, 0]` | `[2]` | `[4, 5, 0]` |
| 4 | `2` | `graph[2] = [3]` → indegree[3]: 1→**0** ✅ | `[0, 1, 0, 0, 0, 0]` | `[3]` | `[4, 5, 0, 2]` |
| 5 | `3` | `graph[3] = [1]` → indegree[1]: 1→**0** ✅ | `[0, 0, 0, 0, 0, 0]` | `[1]` | `[4, 5, 0, 2, 3]` |
| 6 | `1` | `graph[1] = []` → no neighbors | `[0, 0, 0, 0, 0, 0]` | `[]` | `[4, 5, 0, 2, 3, 1]` |

Queue is empty → loop ends.

✅ **Output: `[4, 5, 0, 2, 3, 1]`**

> Valid because every node appears before the nodes it points to: `4` before `0,1`; `5` before `0,2`; `2` before `3`; `3` before `1`.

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

> Nodes `3` and `4` are not reachable from node `5`. The graph is **disconnected**. Kahn's algorithm handles this naturally because it processes ALL nodes with indegree 0, regardless of connectivity.

**Step 1 — Calculate Indegree:**

| Node | Incoming edges from | Indegree |
|------|---------------------|----------|
| 0 | 5→0 | **1** |
| 1 | 3→1, 4→1 | **2** |
| 2 | 5→2 | **1** |
| 3 | (none) | **0** |
| 4 | (none) | **0** |
| 5 | (none) | **0** |

`indegree = [1, 2, 1, 0, 0, 0]`

##### 🔍 Dry Run of the Indegree Calculation Loop

```javascript
for (let i = 0; i < noOfNodes; i++) {
    for (let node of graph[i]) {
        indegree[node]++;
    }
}
```

**Initial state:** `indegree = [0, 0, 0, 0, 0, 0]`

| Outer `i` | `graph[i]` (neighbors) | Inner loop — `node` | Action | `indegree` after |
|-----------|------------------------|---------------------|--------|-------------------|
| `i = 0` | `[]` | *(no iterations — empty list)* | — | `[0, 0, 0, 0, 0, 0]` |
| `i = 1` | `[]` | *(no iterations — empty list)* | — | `[0, 0, 0, 0, 0, 0]` |
| `i = 2` | `[]` | *(no iterations — empty list)* | — | `[0, 0, 0, 0, 0, 0]` |
| `i = 3` | `[1]` | `node = 1` | `indegree[1]++` → 0→**1** | `[0, 1, 0, 0, 0, 0]` |
| `i = 4` | `[1]` | `node = 1` | `indegree[1]++` → 1→**2** | `[0, 2, 0, 0, 0, 0]` |
| `i = 5` | `[0, 2]` | `node = 0` | `indegree[0]++` → 0→**1** | `[1, 2, 0, 0, 0, 0]` |
| | | `node = 2` | `indegree[2]++` → 0→**1** | `[1, 2, 1, 0, 0, 0]` |

**Final indegree:** `[1, 2, 1, 0, 0, 0]` ✅

**Step 2 — Initialize Queue with indegree 0 nodes:**

`queue = [3, 4, 5]`

**Step 3 — BFS Processing:**

| Iteration | currNode | Explore neighbors | Indegree updates | queue (after) | ans (after) |
|-----------|----------|-------------------|------------------|---------------|-------------|
| 1 | `3` | `graph[3] = [1]` → indegree[1]: 2→1 | `[1, 1, 1, 0, 0, 0]` | `[4, 5]` | `[3]` |
| 2 | `4` | `graph[4] = [1]` → indegree[1]: 1→**0** ✅ | `[1, 0, 1, 0, 0, 0]` | `[5, 1]` | `[3, 4]` |
| 3 | `5` | `graph[5] = [0, 2]` → indegree[0]: 1→**0** ✅, indegree[2]: 1→**0** ✅ | `[0, 0, 0, 0, 0, 0]` | `[1, 0, 2]` | `[3, 4, 5]` |
| 4 | `1` | `graph[1] = []` → no neighbors | `[0, 0, 0, 0, 0, 0]` | `[0, 2]` | `[3, 4, 5, 1]` |
| 5 | `0` | `graph[0] = []` → no neighbors | `[0, 0, 0, 0, 0, 0]` | `[2]` | `[3, 4, 5, 1, 0]` |
| 6 | `2` | `graph[2] = []` → no neighbors | `[0, 0, 0, 0, 0, 0]` | `[]` | `[3, 4, 5, 1, 0, 2]` |

Queue is empty → loop ends.

✅ **Output: `[3, 4, 5, 1, 0, 2]`**

> Valid because: `3` before `1` (edge `3→1`), `4` before `1` (edge `4→1`), `5` before `0` and `2` (edges `5→0`, `5→2`). All dependencies satisfied.

---

### Key Takeaways

1. **Kahn's vs DFS Topological Sort:** Kahn's uses BFS + indegree counting (iterative), while DFS uses post-order + reverse (recursive). Both produce valid topological orders but may give different results.

2. **Cycle Detection bonus:** If `ans.length < noOfNodes` at the end, the graph has a **cycle** (some nodes never reached indegree 0).

3. **Time Complexity:** `O(V + E)` — each node and edge is processed once.

4. **Space Complexity:** `O(V)` — for the `indegree` array, `queue`, and `ans` array.



### Finding Cycle in a Directed acyclic graph using Kahn Algorithm

- see this [solution](./cycle_detection.js)