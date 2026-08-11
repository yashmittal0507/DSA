var maxPathSum = function(root) {
    let maxSum = -Infinity;

    const maxGain = (node) => {
        if (node === null) return 0;
        let leftGain = Math.max(0, maxGain(node.left));
        let rightGain = Math.max(0, maxGain(node.right));
        return node.val + Math.max(leftGain, rightGain);
    };

    const traverse = (node) => {
        if (node === null) return;

        let leftGain = Math.max(0, maxGain(node.left));
        let rightGain = Math.max(0, maxGain(node.right));
        let pathSum = node.val + leftGain + rightGain;
        maxSum = Math.max(maxSum, pathSum);

        traverse(node.left);
        traverse(node.right);
    };

    traverse(root);
    return maxSum;
};
