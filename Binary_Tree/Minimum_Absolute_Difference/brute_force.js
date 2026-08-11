// Minimum Absolute Difference in BST - Brute Force
// Strategy: Collect all values → Sort → Find min difference between consecutive elements
// Time: O(n log n) | Space: O(n)

function getMinimumDifference(root) {
    // Step 1: Collect all node values into an array
    const values = [];

    // DFS helper to collect all values
    function collectValues(node) {
        // Base case: null node
        if (node === null) {
            return;
        }

        // Add current node's value to the array
        values.push(node.val);

        // Recurse left and right
        collectValues(node.left);
        collectValues(node.right);
    }

    // Collect all values from the BST
    collectValues(root);

    // Step 2: Sort the values in ascending order
    values.sort((a, b) => a - b);

    // Step 3: Find the minimum difference between consecutive elements
    let minDiff = Infinity;

    for (let i = 1; i < values.length; i++) {
        // Compute difference between current and previous element
        const diff = values[i] - values[i - 1];

        // Update minimum if this difference is smaller
        minDiff = Math.min(minDiff, diff);
    }

    // Step 4: Return the minimum difference
    return minDiff;
}
