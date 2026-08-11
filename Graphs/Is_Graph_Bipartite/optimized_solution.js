// LeetCode 785: Is Graph Bipartite?
// DFS-based 2-coloring (Recursive)

var isBipartite = function (graph) {
    const n = graph.length;
    const color = new Array(n).fill(-1); // -1 means uncolored

    function dfs(node, c) {
        color[node] = c; // color the current node

        for (const neighbor of graph[node]) {
            if (color[neighbor] === -1) {
                // Neighbor is uncolored — recurse with opposite color
                if (!dfs(neighbor, 1 - c)) return false;
            } else if (color[neighbor] === c) {
                // Neighbor has same color — NOT bipartite
                return false;
            }
        }

        return true; // all neighbors colored successfully
    }

    for (let i = 0; i < n; i++) {
        if (color[i] === -1) {
            if (!dfs(i, 0)) return false;
        }
    }

    return true;
};
