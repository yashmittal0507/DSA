/**
 * Binary Tree Level Order Traversal - Brute Force (DFS Recursive)
 * 
 * Strategy: Use DFS to traverse the tree, tracking depth to place
 * each node's value into the correct level sub-array.
 * 
 * Time Complexity: O(n) - visit every node once
 * Space Complexity: O(n) - result array + recursion stack
 */

// Definition for a binary tree node
// function TreeNode(val, left, right) {
//     this.val = (val === undefined ? 0 : val);
//     this.left = (left === undefined ? null : left);
//     this.right = (right === undefined ? null : right);
// }

function levelOrder(root) {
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
        
        // Add current node's value to the correct level
        result[depth].push(node.val);
        
        // Recurse on left child first (to maintain left-to-right order)
        dfs(node.left, depth + 1);
        
        // Recurse on right child
        dfs(node.right, depth + 1);
    }
    
    // Start DFS from root at depth 0
    dfs(root, 0);
    
    return result;
}
