// Optimized — Recursive Range Validation (Min/Max Bounds)
var isValidBST = function(root) {
    function validate(node, min, max) {
        if (node === null) return true;
        if (node.val <= min || node.val >= max) return false;

        return validate(node.left, min, node.val) &&
               validate(node.right, node.val, max);
    }

    return validate(root, -Infinity, Infinity);
};

// Optimized — Iterative with Stack
var isValidBSTIterative = function(root) {
    let stack = [[root, -Infinity, Infinity]];

    while (stack.length > 0) {
        let [node, min, max] = stack.pop();

        if (node === null) continue;
        if (node.val <= min || node.val >= max) return false;

        stack.push([node.left, min, node.val]);
        stack.push([node.right, node.val, max]);
    }

    return true;
};
