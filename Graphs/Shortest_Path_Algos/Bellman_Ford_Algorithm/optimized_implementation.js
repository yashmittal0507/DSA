// Bellman-Ford Algorithm — Brute Force (Standard)
// Time: O(V × E)  |  Space: O(V)
// Works with negative edge weights. Detects negative cycles.

/**
 * @param {number} V - Number of vertices (0-indexed: 0 to V-1)
 * @param {number[][]} edges - List of edges: [[u, v, weight], ...]
 * @param {number} source - Source vertex
 * @returns {number[] | string} - Shortest distances from source, or "Negative cycle detected"
 */
const bellmanFordBruteForce = (V, edges, source) => {

    // Step 1: Initialize all distances as Infinity, source as 0
    const distances = new Array(V).fill(Infinity);
    distances[source] = 0;

    // Step 2: Relax ALL edges exactly (V - 1) times
    // Why V-1? Because the shortest path from source to any vertex
    // can have at most V-1 edges (V vertices, no repeated vertex).
    for (let i = 0; i < V - 1; i++) {

        // Go through every single edge and try to relax it
        for (const [u, v, weight] of edges) {
            // Only relax if u is reachable (not Infinity)
            // and if going through u gives a shorter path to v
            if (distances[u] !== Infinity && distances[u] + weight < distances[v]) {
                distances[v] = distances[u] + weight;
            }
        }
    }

    // Step 3: Negative cycle detection — run one MORE iteration
    // If any edge can still be relaxed, there's a negative cycle
    for (const [u, v, weight] of edges) {
        if (distances[u] !== Infinity && distances[u] + weight < distances[v]) {
            return "Negative cycle detected";
        }
    }

    return distances;
};