// Brute Force — Recursive Inorder (collect all, return kth)
// Time: O(n) | Space: O(n)
var kthSmallestRecursive = function(root, k) {
    let result = [];

    function inorder(node) {
        if (node === null) return;
        inorder(node.left);
        result.push(node.val);
        inorder(node.right);
    }

    inorder(root);
    return result[k - 1];
};

// Brute Force — Iterative Inorder with Stack (collect all, return kth)
// Time: O(n) | Space: O(n)
var kthSmallestIterative = function(root, k) {
    let result = [];
    let stack = [];
    let node = root;

    while (node !== null || stack.length > 0) {
        while (node !== null) {
            stack.push(node);
            node = node.left;
        }
        node = stack.pop();
        result.push(node.val);
        node = node.right;
    }

    return result[k - 1];
};
