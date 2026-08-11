var minDepth = function (root) {

    // STEP 1 — Base case: null node doesn't exist, contributes 0
    if (root === null) return 0;

    // STEP 2 — Ask left subtree: "what is the min depth starting from you?"
    const leftDepth  = minDepth(root.left);

    // STEP 3 — Ask right subtree: "what is the min depth starting from you?"
    const rightDepth = minDepth(root.right);

    // STEP 4 — Left child missing: null is NOT a leaf, must go right
    if (root.left === null) return 1 + rightDepth;  // 1 = count current node

    // STEP 5 — Right child missing: null is NOT a leaf, must go left
    if (root.right === null) return 1 + leftDepth;  // 1 = count current node

    // STEP 6 — Both children exist: take the shorter path to a leaf
    return 1 + Math.min(leftDepth, rightDepth);
};
