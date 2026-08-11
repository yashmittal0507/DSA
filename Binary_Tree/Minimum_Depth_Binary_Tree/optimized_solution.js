var minDepth = function (root) {
    if (root === null) return 0;                  // edge case: empty tree → depth 0

    const queue = [[root, 1]];                    // seed queue with [node, depth_at_node]

    while (queue.length > 0) {
        const [node, depth] = queue.shift();      // take node from the FRONT (FIFO)

        if (node.left === null && node.right === null) {  // first leaf found = minimum depth
            return depth;
        }

        if (node.left)  queue.push([node.left,  depth + 1]);  // add left child with incremented depth
        if (node.right) queue.push([node.right, depth + 1]);  // add right child with incremented depth
    }
};
