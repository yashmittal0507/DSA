var maxPathSum = function(root) {
    let maxSum = -Infinity;

    const maxGain = (node) => {
        if (node === null) return 0;

        let leftGain = Math.max(0, maxGain(node.left));
        let rightGain = Math.max(0, maxGain(node.right));

        let currentPathSum = node.val + leftGain + rightGain;
        maxSum = Math.max(maxSum, currentPathSum);

        return node.val + Math.max(leftGain, rightGain);
    };

    maxGain(root);
    return maxSum;
};
