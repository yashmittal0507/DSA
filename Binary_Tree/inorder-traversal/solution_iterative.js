

class TreeNode {
    constructor(val, left, right) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

const inOrderTraversal = (root) => {
    if (!root) return []

    const stack = [];
    let currNode = root;
    let ans = []

    while (stack.length || currNode) {
        // we will first traverse the left subtree entirely
        while (currNode) {
            stack.push(currNode);
            currNode = currNode.left;
        }
        currNode = stack.pop();// this is basically we are popping the root node
        ans.push(currNode.val);
        //now we will traverse the right
        currNode = currNode.right;

    }
    return ans

}

const node4 = new TreeNode(4);
const node5 = new TreeNode(5);
const node2 = new TreeNode(2, node4, node5);
const node3 = new TreeNode(3);
const root = new TreeNode(1, node2, node3);

console.log("inOrderTraversal Traversal:", inOrderTraversal(root)); // [4, 2, 5, 1, 3]
console.log("Empty tree:", inOrderTraversal(null));         // []
console.log("Single node:", inOrderTraversal(new TreeNode(42))); // [42]