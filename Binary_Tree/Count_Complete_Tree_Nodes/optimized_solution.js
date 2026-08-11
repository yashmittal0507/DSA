var countNodes = function (root) {
    if (root === null) return 0;

    let count = 0;
    let stack = [root];

    while (stack.length > 0) {
        let node = stack.pop();

        let leftHeight = 0;
        let rightHeight = 0;
        let left = node;
        let right = node;

        while (left !== null) {
            leftHeight++;
            left = left.left;
        }

        while (right !== null) {
            rightHeight++;
            right = right.right;
        }

        if (leftHeight === rightHeight) {
            count += Math.pow(2, leftHeight) - 1;
        } else {
            count += 1;
            if (node.right) stack.push(node.right);
            if (node.left) stack.push(node.left);
        }
    }

    return count;
};
