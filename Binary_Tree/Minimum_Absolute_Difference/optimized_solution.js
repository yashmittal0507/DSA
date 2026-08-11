// Minimum Absolute Difference in BST - Optimized (In-Order Traversal)
// Strategy: In-order traversal gives sorted order in BST → compare each node with previous
// Time: O(n) | Space: O(h)

function getMinimumDifference(root) {
    // Track the previously visited node in in-order traversal
    let prev = null;

    // Track the minimum difference found so far
    let minDiff = Infinity;

    // In-order DFS helper: left → root → right
    function inorder(node) {
        // Base case: null node
        if (node === null) {
            return;
        }

        // Step 1: Recurse into left subtree first (go as small as possible)
        inorder(node.left);

        // Step 2: Process current node (the "visit" step)
        if (prev !== null) {
            // Compute difference with previous node
            const diff = node.val - prev.val;

            // Update minimum difference
            minDiff = Math.min(minDiff, diff);
        }

        // Update prev to current node for the next comparison
        prev = node;

        // Step 3: Recurse into right subtree
        inorder(node.right);
    }

    // Start in-order traversal from the root
    inorder(root);

    return minDiff;
}
