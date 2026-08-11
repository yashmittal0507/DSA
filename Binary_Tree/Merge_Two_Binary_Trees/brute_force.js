// LeetCode 617: Merge Two Binary Trees
// BRUTE FORCE: Recursive — builds a BRAND NEW tree (does not touch the inputs).
//
// Same merging logic as the optimized solution, but every node is freshly
// allocated, so it uses extra O(n) space for the brand-new output tree.

// Definition for a binary tree node (provided by LeetCode):
// function TreeNode(val, left, right) {
//     this.val  = (val  === undefined ? 0    : val);
//     this.left = (left === undefined ? null : left);
//     this.right= (right=== undefined ? null : right);
// }

var mergeTrees = function (root1, root2) {
    // If both nodes are missing, there is nothing to build here → null.
    if (root1 === null && root2 === null) return null;

    // Grab each node's value, treating a missing node as 0 (so it adds nothing).
    const v1 = root1 ? root1.val : 0;
    const v2 = root2 ? root2.val : 0;

    // Create a BRAND NEW node holding the summed value (this is the extra space).
    const merged = new TreeNode(v1 + v2);

    // Recursively build the left child from the two left children.
    merged.left = mergeTrees(root1 ? root1.left : null, root2 ? root2.left : null);

    // Recursively build the right child from the two right children.
    merged.right = mergeTrees(root1 ? root1.right : null, root2 ? root2.right : null);

    // Return the newly built subtree.
    return merged;
};
