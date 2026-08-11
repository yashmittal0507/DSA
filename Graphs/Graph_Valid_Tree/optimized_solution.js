/**
 * LeetCode 261 - Graph Valid Tree
 * Optimized: Union-Find (DSU) with Path Compression + Union by Rank
 *
 * @param {number} n
 * @param {number[][]} edges
 * @return {boolean}
 */
var validTree = function (n, edges) {
    // Quick check: a tree with n nodes must have exactly n-1 edges
    if (edges.length !== n - 1) return false;

    let parent = Array.from({ length: n }, (_, i) => i);
    let rank = new Array(n).fill(0);

    const find = (x) => {
        if (parent[x] !== x) {
            parent[x] = find(parent[x]); // path compression
        }
        return parent[x];
    };

    const union = (x, y) => {
        let rootX = find(x);
        let rootY = find(y);
        if (rootX === rootY) return false; // cycle detected
        // union by rank
        if (rank[rootX] < rank[rootY]) {
            parent[rootX] = rootY;
        } else if (rank[rootX] > rank[rootY]) {
            parent[rootY] = rootX;
        } else {
            parent[rootY] = rootX;
            rank[rootX]++;
        }
        return true;
    };

    for (let [u, v] of edges) {
        if (!union(u, v)) return false;
    }

    return true;
};
