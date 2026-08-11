function isSameTree(p, q) {
    if (p === null && q === null) {
        return true;
    }
    
    if (p === null || q === null) {
        return false;
    }
    
    if (p.val !== q.val) {
        return false;
    }
    
    const leftSame = isSameTree(p.left, q.left);
    
    const rightSame = isSameTree(p.right, q.right);
    
    return leftSame && rightSame;
}
