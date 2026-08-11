// Binary Tree Zigzag Level Order Traversal - Brute Force (DFS - Recursive)
// LeetCode #103

// Definition for a binary tree node
// function TreeNode(val, left, right) {
//     this.val = (val === undefined ? 0 : val);
//     this.left = (left === undefined ? null : left);
//     this.right = (right === undefined ? null : right);
// }

/**
 * @param {TreeNode} root
 * @return {number[][]}
 */
function zigzagLevelOrder(root) {
    // Result array: result[i] = array of values at level i
    const result = [];

    // DFS helper function
    function dfs(node, depth) {
        // Base case: if node is null, return
        if (node === null) {
            return;
        }

        // If this is the first node at this depth, create a new sub-array
        if (depth === result.length) {
            result.push([]);
        }

        // Zigzag logic: even levels push to end, odd levels insert at front
        if (depth % 2 === 0) {
            // Even level: left to right → push to end
            result[depth].push(node.val);
        } else {
            // Odd level: right to left → insert at front
            result[depth].unshift(node.val);
        }

        // Recurse on left child first (to maintain tree structure order)
        dfs(node.left, depth + 1);

        // Recurse on right child
        dfs(node.right, depth + 1);
    }

    // Start DFS from root at depth 0
    dfs(root, 0);

    return result;
}
