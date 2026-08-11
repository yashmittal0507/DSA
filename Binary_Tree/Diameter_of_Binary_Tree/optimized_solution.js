var diameterOfBinaryTree = function(root) {
    let maxDiameter = 0;

    const height = (node) => {
        if (node === null) return 0;

        let leftHeight = height(node.left);
        let rightHeight = height(node.right);

        maxDiameter = Math.max(maxDiameter, leftHeight + rightHeight);

        return 1 + Math.max(leftHeight, rightHeight);
    };

    height(root);
    return maxDiameter;
};