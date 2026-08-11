var diameterOfBinaryTree = function(root) {
    const height = (node) => {
        if (node === null) return 0;
        return 1 + Math.max(height(node.left), height(node.right));
    };

    let maxDiameter = 0;

    const traverse = (node) => {
        if (node === null) return;

        let leftHeight = height(node.left);
        let rightHeight = height(node.right);

        maxDiameter = Math.max(maxDiameter, leftHeight + rightHeight);

        traverse(node.left);
        traverse(node.right);
    };

    traverse(root);
    return maxDiameter;
};