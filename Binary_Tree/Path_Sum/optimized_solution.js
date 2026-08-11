// Optimized Solution — Top-Down Recursive (subtract as you go)
var hasPathSum = function (root, targetSum) {
    // STEP 1 — Base case: null node means no path exists here
    if (root === null) return false;

    // STEP 2 — Subtract current node's value from targetSum
    targetSum -= root.val;

    // STEP 3 — If this is a leaf, check if remaining sum is exactly 0
    if (root.left === null && root.right === null) {
        return targetSum === 0;
    }

    // STEP 4 — Not a leaf: check left OR right subtree (short-circuits if left finds it)
    return hasPathSum(root.left, targetSum) || hasPathSum(root.right, targetSum);
};
