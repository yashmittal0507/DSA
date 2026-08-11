var pathSum = function (root, targetSum) {
    // STEP 1 — This array will store ALL root-to-leaf paths (valid or not)
    const allPaths = [];

    // STEP 2 — Helper function to collect every root-to-leaf path
    function collectPaths(node, currentPath) {
        // STEP 2a — null node means this direction doesn't exist, just return
        if (node === null) return;

        // STEP 2b — Add current node's value to the path we're building
        currentPath.push(node.val);

        // STEP 2c — If this node is a leaf, save a COPY of the current path
        if (node.left === null && node.right === null) {
            allPaths.push([...currentPath]); // spread creates a copy
        }

        // STEP 2d — Recurse into left and right children to explore deeper
        collectPaths(node.left, currentPath);
        collectPaths(node.right, currentPath);

        // STEP 2e — Backtrack: remove current node so path is correct for siblings
        currentPath.pop();
    }

    // STEP 3 — Kick off the path collection from root with empty path
    collectPaths(root, []);

    // STEP 4 — Filter: keep only paths whose sum equals targetSum
    const result = [];
    for (const path of allPaths) {
        let sum = 0;
        for (const val of path) {
            sum += val;
        }
        if (sum === targetSum) {
            result.push(path);
        }
    }

    // STEP 5 — Return matching paths
    return result;
};