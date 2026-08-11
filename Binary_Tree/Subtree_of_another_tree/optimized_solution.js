var isSubtree = function(root, subRoot) {
    if (root === null) return false;
    if (isSameTree(root, subRoot)) return true;
    return isSubtree(root.left, subRoot) || isSubtree(root.right, subRoot);
};

var isSameTree = function(s, t) {
    if (s === null && t === null) return true;
    if (s === null || t === null) return false;
    if (s.val !== t.val) return false;
    return isSameTree(s.left, t.left) && isSameTree(s.right, t.right);
};
