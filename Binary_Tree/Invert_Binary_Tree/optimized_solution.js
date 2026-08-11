var invertTree = function(root) {
    // Base case: empty tree or leaf's null child → nothing to invert
    if (root === null) return null;

    // Swap the left and right children of the current node
    const temp = root.left;
    root.left = root.right;
    root.right = temp;

    // Recursively invert the left subtree (which was originally the right subtree)
    invertTree(root.left);

    // Recursively invert the right subtree (which was originally the left subtree)
    invertTree(root.right);

    // Return the root of this inverted subtree
    return root;
};