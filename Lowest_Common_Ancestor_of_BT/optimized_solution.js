var lowestCommonAncestor = function(root, p, q) {
    // Base case 1: reached null → target not in this branch
    if (!root) return null;

    // Base case 2: current node IS p or q → return it upward
    if (root === p || root === q) return root;

    // Recursively search the left subtree for p or q
    const left = lowestCommonAncestor(root.left, p, q);

    // Recursively search the right subtree for p or q
    const right = lowestCommonAncestor(root.right, p, q);

    // If both subtrees returned non-null → p is in one side, q in the other → current is LCA
    if (left && right) return root;

    // Otherwise, return whichever side found something (or null if neither did)
    return left || right;
};