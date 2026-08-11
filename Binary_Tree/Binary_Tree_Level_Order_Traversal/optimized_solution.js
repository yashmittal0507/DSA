/**
 * Binary Tree Level Order Traversal - Optimized (BFS Level Order)
 * 
 * Strategy: Use BFS with a queue to process nodes level by level.
 * Snapshot queue size to separate levels, collect values per level.
 * 
 * Time Complexity: O(n) - visit every node once
 * Space Complexity: O(n) - result array + queue
 */

// Definition for a binary tree node
// function TreeNode(val, left, right) {
//     this.val = (val === undefined ? 0 : val);
//     this.left = (left === undefined ? null : left);
//     this.right = (right === undefined ? null : right);
// }

function levelOrder(root) {
    // Edge case: empty tree
    if (root === null) return [];
    
    // Result array to store each level's values
    const result = [];
    
    // Initialize queue with root node
    const queue = [root];
    
    // Process level by level
    while (queue.length > 0) {
        // Snapshot: how many nodes are at this level
        const levelSize = queue.length;
        
        // Array to collect values at this level
        const currentLevel = [];
        
        // Process all nodes at current level
        for (let i = 0; i < levelSize; i++) {
            // Dequeue the front node
            const node = queue.shift();
            
            // Add its value to current level's array
            currentLevel.push(node.val);
            
            // Enqueue left child if it exists
            if (node.left !== null) {
                queue.push(node.left);
            }
            
            // Enqueue right child if it exists
            if (node.right !== null) {
                queue.push(node.right);
            }
        }
        
        // Add this level's values to result
        result.push(currentLevel);
    }
    
    return result;
}
