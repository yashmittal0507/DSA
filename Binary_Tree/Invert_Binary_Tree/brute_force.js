var invertTree = function(root) {
    // Edge case: empty tree
    if (root === null) return null;

    // Initialize queue with the root node
    const queue = [root];

    // Process nodes level by level
    while (queue.length > 0) {
        // Take the next node from the front of the queue
        const node = queue.shift();

        // Swap its left and right children
        const temp = node.left;
        node.left = node.right;
        node.right = temp;

        // If the (new) left child exists, add it to the queue for later processing
        if (node.left) queue.push(node.left);

        // If the (new) right child exists, add it to the queue for later processing
        if (node.right) queue.push(node.right);
    }

    // Return the root of the now-inverted tree
    return root;
};