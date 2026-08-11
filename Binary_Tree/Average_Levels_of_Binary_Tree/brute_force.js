/**
 * Average of Levels in Binary Tree - Brute Force (DFS Recursive)
 * 
 * Strategy: Use DFS to traverse the tree, tracking sums and counts
 * at each depth level. After traversal, compute averages.
 * 
 * Time Complexity: O(n) - visit every node once
 * Space Complexity: O(n) - recursion stack for skewed trees
 */

// Definition for a binary tree node
// function TreeNode(val, left, right) {
//     this.val = (val === undefined ? 0 : val);
//     this.left = (left === undefined ? null : left);
//     this.right = (right === undefined ? null : right);
// }

function averageOfLevels(root) {
    // Arrays to store sum and count at each level
    const sums = [];
    const counts = [];
    
    // DFS helper function
    function dfs(node, depth) {
        // Base case: if node is null, return
        if (node === null) {
            return;
        }
        
        // If this is a new depth we haven't seen yet, initialize arrays
        if (depth === sums.length) {
            sums.push(0);
            counts.push(0);
        }
        
        // Add current node's value to the sum at this depth
        sums[depth] += node.val;
        
        // Increment the count at this depth
        counts[depth] += 1;
        
        // Recurse on left child (go one level deeper)
        dfs(node.left, depth + 1);
        
        // Recurse on right child (go one level deeper)
        dfs(node.right, depth + 1);
    }
    
    // Start DFS from root at depth 0
    dfs(root, 0);
    
    // Calculate averages from sums and counts
    const result = [];
    for (let i = 0; i < sums.length; i++) {
        result.push(sums[i] / counts[i]);
    }
    
    return result;
}
