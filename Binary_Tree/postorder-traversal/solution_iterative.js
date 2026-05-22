
class TreeNode {
    constructor(val, left, right) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}


// Implementation 1
// We are implementing iteration using 2 stacks
const postOrderIterativeTraversal = (root) => {
    let ans = [];
    let stack1 = [root];
    let stack2 = [];
    /* We will pop out a node from s1 and push it into stack2 and its children in stack1.
    We will repeat the process until stack 1 becomes completely empty
    */
    while (stack1.length) {
        const currNode = stack1.pop();
        if (!currNode) continue;// we will skip the next steps if the curr node is null
        stack2.push(currNode.val);
        stack1.push(currNode.left);
        stack1.push(currNode.right);
    }

    return stack2.reverse();

}

// Implemention 2 using a single stack
/* Here we will first process the node on the left and then will peek
on the left instead of popping it out from the stack and first check its right subtree
and process the right subtree by pushing the right node in the answer
*/
const postOrderIterativeTraversalUsingSingleStack = (root) => {
    //We will take a pointer to the root node which is curr to traverse the left subtree
    let currNode = root;
    let stack = [];
    let lastVistedNode = null;
    let ans = []

    while (stack.length || currNode) {
        while (currNode) {
            stack.push(currNode);
            currNode = currNode.left;
        }
        // Now we will peek on the last element pushed onto stack to find its right node
        let peekNode = stack[stack.length - 1];
        /* this condition is to check if the right subtree exists and we haven't already traversed it
        by checking the lastVisited node which we have pushed into answer */
        if (peekNode?.right && peekNode.right !== lastVistedNode) {
            currNode = peekNode.right;

        }
        else {
            ans.push(peekNode?.val);
            lastVistedNode = stack.pop();

        }
    }
    return ans
}





const node4 = new TreeNode(4);
const node5 = new TreeNode(5);
const node2 = new TreeNode(2, node4, node5);
const node3 = new TreeNode(3);
const root = new TreeNode(1, node2, node3);

console.log("postOrderIterativeTraversalUsingSingleStack Traversal:", postOrderIterativeTraversalUsingSingleStack(root)); // [4, 5, 2, 3, 1]
console.log("Empty tree:", postOrderIterativeTraversalUsingSingleStack(null));         // []
console.log("Single node:", postOrderIterativeTraversalUsingSingleStack(new TreeNode(42))); // [42]




