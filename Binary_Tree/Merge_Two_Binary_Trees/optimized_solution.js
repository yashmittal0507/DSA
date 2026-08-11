// LeetCode 617: Merge Two Binary Trees
// OPTIMIZED: merge IN PLACE into tree1 (no new tree is built).
//
// Two flavours are provided:
//   1) mergeTrees          -> Recursive, top-down (preferred / cleanest)
//   2) mergeTreesIterative -> Iterative, using an explicit stack

// Definition for a binary tree node (provided by LeetCode):
// function TreeNode(val, left, right) { ... }

// ---------------------------------------------------------------------------
// 1) RECURSIVE (Top-Down) — reuse tree1's nodes, add tree2's values onto them
// ---------------------------------------------------------------------------
var mergeTrees = function (root1, root2) {
    // If tree1 is missing here, the merged result is just tree2's subtree.
    if (root1 === null) return root2;

    // If tree2 is missing here, the merged result is just tree1's subtree.
    if (root2 === null) return root1;

    // Both nodes exist → add tree2's value onto tree1's node (overlap rule).
    root1.val += root2.val;

    // Merge the two left children; attach the result back onto root1's left.
    root1.left = mergeTrees(root1.left, root2.left);

    // Merge the two right children; attach the result back onto root1's right.
    root1.right = mergeTrees(root1.right, root2.right);

    // root1 is now the merged subtree → return it.
    return root1;
};

// ---------------------------------------------------------------------------
// 2) ITERATIVE — same logic, but we drive it with our own stack instead of
//    the recursion call stack. We only ever push pairs where BOTH nodes exist.
// ---------------------------------------------------------------------------
var mergeTreesIterative = function (root1, root2) {
    // Whole-tree edge cases: if one side is empty, return the other side.
    if (root1 === null) return root2;
    if (root2 === null) return root1;

    // Stack holds pairs [n1, n2] where BOTH n1 and n2 are guaranteed non-null.
    const stack = [[root1, root2]];

    while (stack.length > 0) {
        // Take the next overlapping pair to merge.
        const [n1, n2] = stack.pop();

        // Both are non-null here → add the values (overlap rule).
        n1.val += n2.val;

        // --- LEFT child ---
        if (n1.left === null) {
            // Tree1 has no left child → just borrow tree2's whole left subtree.
            n1.left = n2.left;
        } else if (n2.left !== null) {
            // Both have a left child → they overlap, so push them to merge later.
            stack.push([n1.left, n2.left]);
        }
        // (If only n1.left exists, it already stays as-is — nothing to do.)

        // --- RIGHT child ---
        if (n1.right === null) {
            // Tree1 has no right child → borrow tree2's whole right subtree.
            n1.right = n2.right;
        } else if (n2.right !== null) {
            // Both have a right child → push them to merge later.
            stack.push([n1.right, n2.right]);
        }
    }

    // root1 has absorbed everything from root2 → it is the merged tree.
    return root1;
};
