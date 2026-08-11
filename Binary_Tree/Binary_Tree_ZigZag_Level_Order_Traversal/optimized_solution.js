// Binary Tree Zigzag Level Order Traversal - Optimized (BFS with Reverse)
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
    // Edge case: empty tree
    if (root === null) return [];

    // Result array to store each level's values
    const result = [];

    // Initialize queue with root node
    const queue = [root];

    // Direction flag: true = left-to-right, false = right-to-left
    let leftToRight = true;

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

        // Zigzag: reverse the level if direction is right-to-left
        if (!leftToRight) {
            currentLevel.reverse();
        }

        // Add this level's values to result
        result.push(currentLevel);

        // Toggle direction for the next level
        leftToRight = !leftToRight;
    }

    return result;
}
