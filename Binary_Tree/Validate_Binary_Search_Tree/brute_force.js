// Brute Force — Recursive Inorder (Collect all values, then check if sorted)
var isValidBST = function(root) {
    let result = [];

    function inorder(node) {
        if (node === null) return;
        inorder(node.left);
        result.push(node.val);
        inorder(node.right);
    }

    inorder(root);

    for (let i = 1; i < result.length; i++) {
        if (result[i] <= result[i - 1]) return false;
    }

    return true;
};

// Brute Force — Iterative Inorder with Stack
var isValidBSTIterative = function(root) {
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

    for (let i = 1; i < result.length; i++) {
        if (result[i] <= result[i - 1]) return false;
    }

    return true;
};
