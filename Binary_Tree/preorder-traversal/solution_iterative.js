
class TreeNode {
    constructor(val, left, right) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

// we will use a stack here
const preorderTraversal = (root) => {
    if (root === null || root === undefined) return [];
    const stack = [root];
    const ans = [];
    while (stack.length > 0) {
        const curr = stack.pop();
        ans.push(curr.val);
        if (curr.right) stack.push(curr.right);
        if (curr.left) stack.push(curr.left);
    }
    return ans;
};

if (require.main === module) {
    const node4 = new TreeNode(4);
    const node5 = new TreeNode(5);
    const node2 = new TreeNode(2, node4, node5);
    const node3 = new TreeNode(3);
    const root = new TreeNode(1, node2, node3);

    console.log("Preorder Traversal:", preorderTraversal(root)); // [1, 2, 4, 5, 3]
    console.log("Empty tree:", preorderTraversal(null));         // []
    console.log("Single node:", preorderTraversal(new TreeNode(42))); // [42]
}
