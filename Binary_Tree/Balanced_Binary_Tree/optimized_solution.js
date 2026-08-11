var isBalanced = function(root) {
    const checkHeight = (node) => {
        if (node === null) return 0;

        let leftHeight = checkHeight(node.left);
        if (leftHeight === -1) return -1;   // left subtree unbalanced

        let rightHeight = checkHeight(node.right);
        if (rightHeight === -1) return -1;  // right subtree unbalanced

        if (Math.abs(leftHeight - rightHeight) > 1) return -1;  // current node unbalanced

        return 1 + Math.max(leftHeight, rightHeight);  // return height
    };

    return checkHeight(root) !== -1;
};
