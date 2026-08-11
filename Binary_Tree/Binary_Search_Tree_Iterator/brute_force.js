var BSTIterator = function(root) {
    this.arr = [];
    this.pointer = 0;

    const inorder = (node) => {
        if (node === null) return;
        inorder(node.left);
        this.arr.push(node.val);
        inorder(node.right);
    };

    inorder(root);
};

BSTIterator.prototype.next = function() {
    return this.arr[this.pointer++];
};

BSTIterator.prototype.hasNext = function() {
    return this.pointer < this.arr.length;
};
