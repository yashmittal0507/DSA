var pathSum = function (root, targetSum) {
    // STEP 1 — Result array to store all valid root-to-leaf paths
    const result = [];

    // STEP 2 — Helper function: DFS with backtracking
    function dfs(node, remaining, currentPath) {
        // STEP 2a — null node means this direction doesn't exist, just return
        if (node === null) return;

        // STEP 2b — Add current node's value to the path we're building
        currentPath.push(node.val);

        // STEP 2c — Subtract current node's value from remaining sum
        remaining -= node.val;

        // STEP 2d — If this is a leaf and remaining is exactly 0, save this path
        if (node.left === null && node.right === null && remaining === 0) {
            result.push([...currentPath]); // spread creates a copy
        }

        // STEP 2e — Recurse into left and right children
        dfs(node.left, remaining, currentPath);
        dfs(node.right, remaining, currentPath);

        // STEP 2f — Backtrack: remove current node so path is correct for siblings
        currentPath.pop();
    }

    // STEP 3 — Start DFS from root with full targetSum and empty path
    dfs(root, targetSum, []);

    // STEP 4 — Return all collected valid paths
    return result;
};