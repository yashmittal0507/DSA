// Brute Force — Collect ALL root-to-leaf paths, then check if any path sums to targetSum
var hasPathSum = function (root, targetSum) {
    // STEP 1 — Edge case: empty tree has no paths at all
    if (root === null) return false;

    // STEP 2 — This array will store ALL root-to-leaf paths
    const allPaths = [];

    // STEP 3 — Helper function to collect every root-to-leaf path
    function collectPaths(node, currentPath) {
        // STEP 3a — null node means this direction doesn't exist, just return
        if (node === null) return;

        // STEP 3b — Add current node's value to the path we're building
        currentPath.push(node.val);

        // STEP 3c — If this node is a leaf (no children), save a COPY of the current path
        if (node.left === null && node.right === null) {
            allPaths.push([...currentPath]); // spread creates a copy
        }

        // STEP 3d — Recurse into left and right children to explore deeper
        collectPaths(node.left, currentPath);
        collectPaths(node.right, currentPath);

        // STEP 3e — Backtrack: remove the current node so the path is correct for sibling branches
        currentPath.pop();
    }

    // STEP 4 — Kick off the path collection from the root with an empty path
    collectPaths(root, []);

    // STEP 5 — Check each collected path: does its sum equal targetSum?
    for (const path of allPaths) {
        let sum = 0;
        for (const val of path) {
            sum += val;
        }
        if (sum === targetSum) return true; // found a matching path
    }

    // STEP 6 — No path matched
    return false;
};
