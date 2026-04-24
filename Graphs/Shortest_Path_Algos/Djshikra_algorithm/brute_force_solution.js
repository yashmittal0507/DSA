// Dijkstra's Algorithm — Shortest Distance from source to all nodes
// Works on: Weighted graphs with NON-NEGATIVE edge weights

const dijkstra = (graph, source) => {
    const n = graph.length;

    // Step 1: Initialize distances to Infinity, source to 0
    const distance = new Array(n).fill(Infinity);
    distance[source] = 0;

    // Step 2: Visited set to track finalized nodes
    const visited = new Array(n).fill(false);

    // Step 3: Repeat for all nodes
    for (let i = 0; i < n; i++) {
        // Step 3a: Pick the unvisited node with the smallest distance
        let minDist = Infinity;
        let u = -1;
        for (let j = 0; j < n; j++) {
            if (!visited[j] && distance[j] < minDist) {
                minDist = distance[j];
                u = j;
            }
        }

        // If no reachable unvisited node found, break
        if (u === -1) break;

        // Step 3b: Mark this node as visited (finalized)
        visited[u] = true;

        // Step 3c: Relax all neighbours of u
        for (let [neighbour, weight] of graph[u]) {
            if (!visited[neighbour] && distance[u] + weight < distance[neighbour]) {
                distance[neighbour] = distance[u] + weight;
            }
        }
    }

    return distance;
};

// ---------- Example Usage ----------

// Adjacency list: graph[node] = [[neighbour, weight], ...]
const graph = [
    [[1, 4], [2, 1]],        // Node 0 → Node 1 (weight 4), Node 2 (weight 1)
    [[3, 1]],                 // Node 1 → Node 3 (weight 1)
    [[1, 2], [3, 5]],        // Node 2 → Node 1 (weight 2), Node 3 (weight 5)
    [[4, 3]],                 // Node 3 → Node 4 (weight 3)
    []                        // Node 4 → (no outgoing edges)
];

console.log(dijkstra(graph, 0));
// Output: [0, 3, 1, 4, 7]
