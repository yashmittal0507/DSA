### 1. [Leetcode problem 797 All Paths From Source to Target](https://leetcode.com/problems/all-paths-from-source-to-target/description/?envType=problem-list-v2&envId=graph) 

![LeetCode 797 Handwritten Notes](./graph_images/leetcode_797_notes.png)

- This problem looks similar to backtracking. Go to the depth of the node and once we find the final n-1 node, then backtrack from that path.
- It will be solved by **DFS + Recursion + Backtracking**

- In the sample input they have already given the adjacency list.

- Input: graph = [[1,2],[3],[3],[]] <--- This is the adjacency list
  Output: [[0,1,3],[0,2,3]] <--- This is the output
  Explanation: There are two paths: 0 -> 1 -> 3 and 0 -> 2 -> 3.

---


### Dry Run for Input: `graph = [[4,3,1],[3,2,4],[3],[4],[]]`

**Expected Output:** `[[0,4],[0,3,4],[0,1,3,4],[0,1,2,3,4],[0,1,4]]`

#### Graph Visualization & Adjacency List

![Graph Diagram](./graph_images/leetcode_797_dryrun_graph.png)

**Adjacency List:**
| Node | Neighbors |
|------|-----------|
| 0    | [4, 3, 1] |
| 1    | [3, 2, 4] |
| 2    | [3]       |
| 3    | [4]       |
| 4    | [] (TARGET) |

- **Start** = 0, **End** = n-1 = 4
- Since it's a DAG (Directed Acyclic Graph), **no visited array is needed**

---

#### DFS Recursion Tree (Step-by-Step)

![DFS Recursion Tree](./graph_images/leetcode_797_dryrun_dfs_tree.png)

##### Detailed Walkthrough:

**Initial Call:** `dfs(0, [0])` → start = 0, end = 4

**Node 0's neighbors: [4, 3, 1]** — iterate in this order:

1. **neighbor = 4** → push 4, path = `[0, 4]`
   - `dfs(4, [0,4])` → currentNode (4) === end (4) ✅
   - **SAVE path → `[0, 4]`** 🟢
   - return, pop 4, path = `[0]` ← BACKTRACK 🔴

2. **neighbor = 3** → push 3, path = `[0, 3]`
   - `dfs(3, [0,3])` → Node 3's neighbors: [4]
     - **neighbor = 4** → push 4, path = `[0, 3, 4]`
       - `dfs(4, [0,3,4])` → currentNode (4) === end (4) ✅
       - **SAVE path → `[0, 3, 4]`** 🟢
       - return, pop 4, path = `[0, 3]` ← BACKTRACK 🔴
   - pop 3, path = `[0]` ← BACKTRACK 🔴

3. **neighbor = 1** → push 1, path = `[0, 1]`
   - `dfs(1, [0,1])` → Node 1's neighbors: [3, 2, 4]
   
     - **3a. neighbor = 3** → push 3, path = `[0, 1, 3]`
       - `dfs(3, [0,1,3])` → Node 3's neighbors: [4]
         - **neighbor = 4** → push 4, path = `[0, 1, 3, 4]`
           - `dfs(4, [0,1,3,4])` → currentNode (4) === end (4) ✅
           - **SAVE path → `[0, 1, 3, 4]`** 🟢
           - return, pop 4, path = `[0, 1, 3]` ← BACKTRACK 🔴
       - pop 3, path = `[0, 1]` ← BACKTRACK 🔴
     
     - **3b. neighbor = 2** → push 2, path = `[0, 1, 2]`
       - `dfs(2, [0,1,2])` → Node 2's neighbors: [3]
         - **neighbor = 3** → push 3, path = `[0, 1, 2, 3]`
           - `dfs(3, [0,1,2,3])` → Node 3's neighbors: [4]
             - **neighbor = 4** → push 4, path = `[0, 1, 2, 3, 4]`
               - `dfs(4, [0,1,2,3,4])` → currentNode (4) === end (4) ✅
               - **SAVE path → `[0, 1, 2, 3, 4]`** 🟢
               - return, pop 4, path = `[0, 1, 2, 3]` ← BACKTRACK 🔴
           - pop 3, path = `[0, 1, 2]` ← BACKTRACK 🔴
       - pop 2, path = `[0, 1]` ← BACKTRACK 🔴
     
     - **3c. neighbor = 4** → push 4, path = `[0, 1, 4]`
       - `dfs(4, [0,1,4])` → currentNode (4) === end (4) ✅
       - **SAVE path → `[0, 1, 4]`** 🟢
       - return, pop 4, path = `[0, 1]` ← BACKTRACK 🔴
   
   - pop 1, path = `[0]` ← BACKTRACK 🔴

---

#### Final Result:
```
allPaths = [[0,4], [0,3,4], [0,1,3,4], [0,1,2,3,4], [0,1,4]]
```

**Key Observations:**
- The order of paths depends on the order of neighbors in the adjacency list
- `path.push(neighbour)` adds to current path, `path.pop()` removes it (backtracking)
- `allPaths.push([...path])` creates a **copy** of the path (spread operator), otherwise all entries would reference the same array

### Important Findings
 - In most of the problems which involves finding all the paths, `BACKTRACKING` comes into picture.

### Time Complexity

### Space Complexity

