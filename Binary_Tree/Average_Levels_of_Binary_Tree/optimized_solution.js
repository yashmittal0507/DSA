/**
 * Average of Levels in Binary Tree - Optimized (BFS Level Order)
 * 
 * Strategy: Use BFS with a queue to process nodes level by level.
 * At each level, compute the average immediately.
 * 
 * Time Complexity: O(n) - visit every node once
 * Space Complexity: O(w) - queue stores widest level
 */

// Definition for a binary tree node
// function TreeNode(val, left, right) {
//     this.val = (val === undefined ? 0 : val);
//     this.left = (left === undefined ? null : left);
//     this.right = (right === undefined ? null : right);
// }

function averageOfLevels(root) {
    // Edge case: if root is null, return empty array
    if (root === null) return [];
    
    // Result array to store averages
    const result = [];
    
    // Initialize queue with root node
    const queue = [root];
    
    // Process level by level
    while (queue.length > 0) {
        // Number of nodes at current level
        const levelSize = queue.length;
        
        // Sum of values at current level
        let levelSum = 0;
        
        // Process all nodes at current level
        for (let i = 0; i < levelSize; i++) {
            // Dequeue the front node
            const node = queue.shift();
            
            // Add its value to the level sum
            levelSum += node.val;
            
            // Enqueue left child if it exists
            if (node.left !== null) {
                queue.push(node.left);
            }
            
            // Enqueue right child if it exists
            if (node.right !== null) {
                queue.push(node.right);
            }
        }
        
        // Compute and store the average for this level
        result.push(levelSum / levelSize);
    }
    
    return result;
}
