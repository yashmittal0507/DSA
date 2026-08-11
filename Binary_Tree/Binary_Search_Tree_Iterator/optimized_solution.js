var BSTIterator = function(root) {
    this.stack = [];
    this.pushAllLeft(root);
};

BSTIterator.prototype.pushAllLeft = function(node) {
    while (node !== null) {
        this.stack.push(node);
        node = node.left;
    }
};

BSTIterator.prototype.next = function() {
    const node = this.stack.pop();
    this.pushAllLeft(node.right);
    return node.val;
};

BSTIterator.prototype.hasNext = function() {
    return this.stack.length > 0;
};
