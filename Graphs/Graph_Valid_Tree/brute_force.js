/**
 * LeetCode 261 - Graph Valid Tree
 * Brute Force: DFS with Cycle Detection + Connectivity Check
 *
 * @param {number} n
 * @param {number[][]} edges
 * @return {boolean}
 */
var validTree = function (n, edges) {
    // Step 1: Build adjacency list
    let graph = {};
    for (let i = 0; i < n; i++) {
        graph[i] = [];
    }
    for (let [u, v] of edges) {
        graph[u].push(v);
        graph[v].push(u);
    }

    // Step 2: DFS with cycle detection
    let visited = new Set();

    const dfs = (node, parent) => {
        visited.add(node);
        for (let neighbor of graph[node]) {
            if (!visited.has(neighbor)) {
                if (dfs(neighbor, node)) return true;
            } else if (neighbor !== parent) {
                return true;
            }
        }
        return false;
    };

    // If cycle exists, not a valid tree
    if (dfs(0, -1)) return false;

    // Step 3: Check if all nodes are connected
    return visited.size === n;
};
