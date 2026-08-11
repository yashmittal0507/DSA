// LeetCode 785: Is Graph Bipartite?
// BFS-based 2-coloring (Iterative)

var isBipartite = function (graph) {
    const n = graph.length;
    const color = new Array(n).fill(-1); // -1 means uncolored

    for (let i = 0; i < n; i++) {
        if (color[i] !== -1) continue; // already colored, skip

        // Start BFS from node i
        const queue = [i];
        color[i] = 0; // color the starting node with color 0

        while (queue.length > 0) {
            const node = queue.shift();

            for (const neighbor of graph[node]) {
                if (color[neighbor] === -1) {
                    // Neighbor is uncolored — assign opposite color
                    color[neighbor] = 1 - color[node];
                    queue.push(neighbor);
                } else if (color[neighbor] === color[node]) {
                    // Neighbor has same color — NOT bipartite
                    return false;
                }
            }
        }
    }

    return true;
};
