/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {number[]}
 */
var preorderTraversal = function (root) {
    let ans = [];
    // preorder means root,left,right

    function traversal(tree) {
        if (!tree) return;

        ans.push(tree?.val)

        traversal(tree.left);
        traversal(tree.right);


    }

    traversal(root);
    return ans

};