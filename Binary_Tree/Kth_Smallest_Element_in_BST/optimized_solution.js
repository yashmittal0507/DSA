// Optimized — Recursive Inorder with Early Termination
// Time: O(H + k) | Space: O(H)  where H = height of tree
var kthSmallestRecursive = function(root, k) {
    let count = 0;
    let result = -1;

    function inorder(node) {
        if (node === null) return;
        if (result !== -1) return;

        inorder(node.left);

        count++;
        if (count === k) {
            result = node.val;
            return;
        }

        inorder(node.right);
    }

    inorder(root);
    return result;
};

// Optimized — Iterative Inorder with Stack + Early Termination
// Time: O(H + k) | Space: O(H)  where H = height of tree
var kthSmallestIterative = function(root, k) {
    let stack = [];
    let node = root;
    let count = 0;

    while (node !== null || stack.length > 0) {
        while (node !== null) {
            stack.push(node);
            node = node.left;
        }
        node = stack.pop();
        count++;
        if (count === k) return node.val;
        node = node.right;
    }

    return -1;
};
