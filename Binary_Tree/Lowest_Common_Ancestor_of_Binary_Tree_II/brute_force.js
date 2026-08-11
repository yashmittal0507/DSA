var lowestCommonAncestor = function(root, p, q) {
    // Helper: find path from root to target using DFS with backtracking
    const findPath = (node, target, path) => {
        // Base case: null node → target not here
        if (!node) return false;

        // Add current node to the path
        path.push(node);

        // If current node IS the target, we found it!
        if (node === target) return true;

        // Try finding target in left subtree, then right subtree
        if (findPath(node.left, target, path) || findPath(node.right, target, path)) {
            return true;   // target found in one of the subtrees
        }

        // Target not found in either subtree → backtrack (remove current node)
        path.pop();
        return false;
    };

    // Step 1: Find path from root to p
    const pathP = [];
    const foundP = findPath(root, p, pathP);

    // Step 2: Find path from root to q
    const pathQ = [];
    const foundQ = findPath(root, q, pathQ);

    // KEY DIFFERENCE from LCA I: if either node doesn't exist, return null
    if (!foundP || !foundQ) return null;

    // Step 3: Compare both paths to find the last common node
    let lca = null;
    for (let i = 0; i < Math.min(pathP.length, pathQ.length); i++) {
        if (pathP[i] === pathQ[i]) {
            lca = pathP[i];   // update LCA to last matching node
        } else {
            break;            // paths diverged
        }
    }
    return lca;
};