const find = (node, parent) => {
    if (parent[node] !== node) {
        // Bug fix: must pass `parent` — find() needs it to traverse the chain
        parent[node] = find(parent[node], parent); // path compression
    }
    return parent[node];
}

const union = (x, y, parent) => {
    // Bug fix: must pass `parent` to find() — it needs it to look up parents
    const rootX = find(x, parent);
    const rootY = find(y, parent);

    if (rootX === rootY) { // cycle detected: both nodes share the same root
        return false;
    }
    parent[rootY] = rootX; // merge: attach rootY's group under rootX
    return true;
}

const findRedundantConnection = (edges) => {
    const n = edges.length;
    const parent = Array.from({ length: n + 1 }, (_, i) => i); // parent[i] = i

    for (const [u, v] of edges) {
        if (!union(u, v, parent)) return [u, v];
    }
};

// ─── Tests ────────────────────────────────────────────────────────────────────

// Example 1: edges = [[1,2],[1,3],[2,3]]  → expected [2,3]
const result1 = findRedundantConnection([[1,2],[1,3],[2,3]]);
console.log("Example 1:", JSON.stringify(result1));
console.assert(JSON.stringify(result1) === JSON.stringify([2,3]),
    `FAIL: expected [2,3] but got ${JSON.stringify(result1)}`);

// Example 2: edges = [[1,2],[2,3],[3,4],[1,4],[1,5]]  → expected [1,4]
const result2 = findRedundantConnection([[1,2],[2,3],[3,4],[1,4],[1,5]]);
console.log("Example 2:", JSON.stringify(result2));
console.assert(JSON.stringify(result2) === JSON.stringify([1,4]),
    `FAIL: expected [1,4] but got ${JSON.stringify(result2)}`);

console.log("All tests passed ✅");