//  Leetcode: 1971 [Find if Path Exists in Graph](https://leetcode.com/problems/find-if-path-exists-in-graph/description/)

/* 
Example 1:


Input: n = 3, edges = [[0,1],[1,2],[2,0]], source = 0, destination = 2
Output: true
Explanation: There are two paths from vertex 0 to vertex 2:
- 0 → 1 → 2
- 0 → 2
Example 2:


Input: n = 6, edges = [[0,1],[0,2],[3,5],[5,4],[4,3]], source = 0, destination = 5
Output: false
Explanation: There is no path from vertex 0 to vertex 5.
 

Constraints:

1 <= n <= 2 * 105
0 <= edges.length <= 2 * 105
edges[i].length == 2
0 <= ui, vi <= n - 1
ui != vi
0 <= source, destination <= n - 1
There are no duplicate edges.
There are no self edges.
*/

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} source
 * @param {number} destination
 * @return {boolean}
 */
// solving using DFS recursive  approach

// Note: We don't need a stack for DFS in recursive approach as recursion by default using call stack.
var validPath = function (nodes, edges, source, destination) {
    let adjacencyMap = {}, visited = new Set();

    // now we will create a adjacencyList for all the nodes
    for (let [node1, node2] of edges) {
        if (!adjacencyMap[node1]) adjacencyMap[node1] = [];
        if (!adjacencyMap[node2]) adjacencyMap[node2] = [];
        adjacencyMap[node1].push(node2);
        adjacencyMap[node2].push(node1);


    }

    const dfs = (currentNode) => {

        if (currentNode === destination) return true
        visited.add(currentNode);

        for (let neighbor of adjacencyMap[currentNode]) {
            if (!visited.has(neighbor)) {
                if (dfs(neighbor)) return true;
            }
        }
        return false
    }

    return dfs(source);



}