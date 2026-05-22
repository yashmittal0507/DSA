/* detect cycle in a undirected graph 
Given a graph with n vertices and m edges, detect if there is a cycle in the graph.The graph doesn't have any directions
.We can travel to and from a vertice means its a 2 way connection. So find out if that graph has any cycle.
This problem is not on leetcode, it's a general graph problem.
*/

/**
 * @param {string[][]} edges
 * @return {string[]}
 */
var detectCycleInUndirectedGraph = function (edges) {
    // we will first create a adjacency list;
    let graph = {};
    for (let [u, v] of edges) {
        if (!graph[u]) {
            graph[u] = [];
        }
        if (!graph[v]) {
            graph[v] = [];
        }
        graph[u].push(v);
        graph[v].push(u);
    }
    let visited = new Set();
    const rootNode = 0;
    const rootNodeParent = null;
    const dfs = (currentNode, parentNode) => {
        visited.add(currentNode);
        for (let neighbour of graph[currentNode]) {
            if (!visited.has(neighbour)) {
                return dfs(neighbour, currentNode);
            } else if (neighbour !== parentNode) {
                return true; // this means its a parent node
            }
        }
        return false;
    }
    return dfs(rootNode, rootNodeParent);
};

console.log(detectCycleInUndirectedGraph([[0, 1], [1, 2], [2, 0]])); // true 0-1-2-0 forms a cycle
console.log(detectCycleInUndirectedGraph([[0, 1], [1, 2], [2, 3]])); // false no back edge
console.log(detectCycleInUndirectedGraph([[0, 1], [1, 2], [2, 3], [3, 4], [1, 4]])); // true 1-2-3-4-1 forms a cycle

