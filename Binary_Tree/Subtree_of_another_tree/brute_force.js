var isSubtree = function(root, subRoot) {
    if (root === null) return false;

    const queue = [root];

    while (queue.length > 0) {
        const node = queue.shift();

        if (isSameTree(node, subRoot)) return true;

        if (node.left) queue.push(node.left);
        if (node.right) queue.push(node.right);
    }

    return false;
};

var isSameTree = function(s, t) {
    if (s === null && t === null) return true;
    if (s === null || t === null) return false;
    if (s.val !== t.val) return false;
    return isSameTree(s.left, t.left) && isSameTree(s.right, t.right);
};
